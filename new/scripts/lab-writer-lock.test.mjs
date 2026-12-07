import test from "node:test";
import assert from "node:assert/strict";
import * as fs from "node:fs/promises";
import path from "node:path";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { withLabWriterLock } from "./lab-writer-lock.mjs";

const temp = "/private/var/folders/6y/ndp9mb5927d8nkh9blv96vfh0000gp/T/opencode";
async function root(t) {
  const directory = await fs.mkdtemp(path.join(temp, "writer-lock-"));
  t.after(() => fs.rm(directory, { recursive: true, force: true }));
  return directory;
}
test("global contention blocks independent actions and releases on rejection", async t => {
  const directory = await root(t), primary = new Error("primary");
  await assert.rejects(withLabWriterLock(directory, async () => {
    await assert.rejects(withLabWriterLock(directory, () => assert.fail()), { code: "WRITER_LOCK_HELD" });
    throw primary;
  }), e => e === primary);
  await withLabWriterLock(directory, async () => {});
});
test("existing files, directories and symlinks remain untouched", async t => {
  for (const kind of ["file", "directory", "symlink"]) {
    const directory = await root(t), marker = path.join(directory, ".writer.lock");
    if (kind === "file") await fs.writeFile(marker, "existing");
    if (kind === "directory") await fs.mkdir(marker);
    if (kind === "symlink") await fs.symlink("missing-target", marker);
    const before = await fs.lstat(marker);
    await assert.rejects(withLabWriterLock(directory, () => assert.fail()), { code: "WRITER_LOCK_HELD" });
    assert.equal((await fs.lstat(marker)).ino, before.ino);
  }
});
test("missing and replaced markers fail closed", async t => {
  for (const replacement of [false, true]) {
    const directory = await root(t), marker = path.join(directory, ".writer.lock");
    await assert.rejects(withLabWriterLock(directory, async () => {
      await fs.rename(marker, path.join(directory, "original"));
      if (replacement) await fs.writeFile(marker, "replacement");
    }), { code: "WRITER_LOCK_RELEASE_UNCERTAIN" });
    if (replacement) assert.equal(await fs.readFile(marker, "utf8"), "replacement");
  }
});
test("stat, unlink and close faults preserve primary identity and code-only evidence", async t => {
  for (const fault of ["stat", "lstat", "unlink", "close"]) {
    const directory = await root(t), primary = new Error("sensitive primary"), evidence = [];
    const ops = { ...fs,
      open: async (...args) => {
        const handle = await fs.open(...args);
        return {
          stat: async () => { if (fault === "stat") throw primary; return handle.stat(); },
          close: async () => { await handle.close(); if (fault === "close") throw primary; }
        };
      },
      lstat: async target => {
        if (fault === "lstat" && target.endsWith(".writer.lock")) throw primary;
        return fs.lstat(target);
      },
      unlink: async target => { if (fault === "unlink") throw primary; return fs.unlink(target); }
    };
    await assert.rejects(withLabWriterLock(directory, () => { throw primary; },
      { ops, report: code => evidence.push(code) }),
    e => fault === "stat" ? e.code === "WRITER_LOCK_INIT_FAILED" : e === primary);
    assert.deepEqual(evidence, fault === "stat" ? [] : ["WRITER_LOCK_RELEASE_UNCERTAIN"]);
    if (fault === "stat") assert.ok((await fs.lstat(path.join(directory, ".writer.lock"))).isFile());
  }
});
test("independent processes contend; killed owner leaves a blocking marker", { timeout: 10000 }, async t => {
  const directory = await fs.mkdtemp(path.join(temp, "writer-lock-child-"));
  let child, closed;
  t.after(async () => {
    if (child && child.exitCode === null && child.signalCode === null) child.kill("SIGKILL");
    if (closed) await closed;
    await fs.rm(directory, { recursive: true, force: true });
  });
  const module = new URL("./lab-writer-lock.mjs", import.meta.url).href;
  child = spawn(process.execPath, ["--input-type=module", "-e",
    `import {withLabWriterLock} from ${JSON.stringify(module)};
     await withLabWriterLock(${JSON.stringify(directory)}, async () => {
       process.stdout.write("held\\n"); await new Promise(() => { setInterval(() => {}, 1000); });
     });`], { stdio: ["ignore", "pipe", "pipe"] });
  closed = once(child, "close");
  let barrier = "";
  for await (const chunk of child.stdout) {
    barrier += chunk.toString("utf8");
    if (barrier.includes("\n")) break;
  }
  assert.equal(barrier, "held\n");
  await assert.rejects(withLabWriterLock(directory, () => assert.fail()), { code: "WRITER_LOCK_HELD" });
  child.kill("SIGKILL");
  await closed;
  await assert.rejects(withLabWriterLock(directory, () => assert.fail()), { code: "WRITER_LOCK_HELD" });
});

test("release uncertainty rejects returned results and retains bounded outcome evidence", async t => {
  for (const status of ["passed", "failed", "blocked", "inconclusive"]) {
    const directory = await root(t), evidence = [];
    await assert.rejects(withLabWriterLock(directory, async () => {
      await fs.unlink(path.join(directory, ".writer.lock"));
      return { status };
    }, { report: code => evidence.push(code) }), { code: "WRITER_LOCK_RELEASE_UNCERTAIN" });
    assert.deepEqual(evidence, [
      ...(status === "passed" ? [] : [`WRITER_ACTION_${status.toUpperCase()}`]),
      "WRITER_LOCK_RELEASE_UNCERTAIN"
    ]);
    assert.ok(evidence.every(code => /^[A-Z_]+$/.test(code)));
  }
  const directory = await root(t), primary = new Error("synthetic primary");
  await assert.rejects(withLabWriterLock(directory, async () => {
    await fs.unlink(path.join(directory, ".writer.lock"));
    throw primary;
  }, { report: () => { throw new Error("report fault"); } }), error => error === primary);
});

test("unsafe root ancestors refuse before mkdir, marker creation or action", async t => {
  const directory = await root(t);
  const target = path.join(directory, "target");
  await fs.mkdir(target);
  const link = path.join(directory, "link"), file = path.join(directory, "file");
  await fs.symlink(target, link);
  await fs.writeFile(file, "unchanged");
  for (const unsafe of [link, `${link}/`, path.join(link, "child"), path.join(file, "child")]) {
    await assert.rejects(withLabWriterLock(unsafe, () => assert.fail(), {
      ops: { ...fs, mkdir: () => assert.fail("mkdir reached"), open: () => assert.fail("open reached") }
    }), { code: "WRITER_LOCK_ACQUIRE_FAILED" });
  }
  assert.deepEqual(await fs.readdir(target), []);
  assert.equal(await fs.readFile(file, "utf8"), "unchanged");
});
