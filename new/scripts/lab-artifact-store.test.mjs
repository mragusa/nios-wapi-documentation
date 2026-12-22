import test from "node:test";
import assert from "node:assert/strict";
import * as fs from "node:fs/promises";
import path from "node:path";
import { fork } from "node:child_process";
import { createArtifactStore } from "./lab-artifact-store.mjs";

const base = "/private/var/folders/6y/ndp9mb5927d8nkh9blv96vfh0000gp/T/opencode";
const old = { old: true }, next = { next: "é" };
const bytes = value => JSON.stringify(value, null, 2);
async function setup(t) {
  const dir = await fs.mkdtemp(path.join(base, "artifact-store-"));
  t.after(() => fs.rm(dir, { recursive: true, force: true }));
  for (const file of ["recovery.json", "result.json"])
    await fs.writeFile(path.join(dir, file), bytes(old));
  return dir;
}
const read = (dir, file = "recovery.json") => fs.readFile(path.join(dir, file), "utf8");
const fault = () => Object.assign(new Error("injected"), { code: "INJECTED" });
const safe = async () => {};

test("exact bytes for initial creation and replacement; unique sibling names", async t => {
  const dir = await setup(t), names = [];
  await fs.unlink(path.join(dir, "recovery.json"));
  const store = createArtifactStore(dir, safe, { ...fs, open: async (name, ...args) => {
    names.push(name); assert.equal(args[0], "wx"); return fs.open(name, ...args);
  } });
  await store(next, next);
  await store(old, next);
  assert.equal(await read(dir), bytes(old));
  assert.equal(await read(dir, "result.json"), bytes(next));
  assert.equal(new Set(names).size, 4);
  assert.ok(names.every(name => path.dirname(name) === dir));
  assert.deepEqual((await fs.readdir(dir)).sort(), ["recovery.json", "result.json"]);
});

for (const phase of ["exclusive", "write", "close", "rename", "cleanup"]) {
  test(`${phase} failure preserves complete old target and primary error`, async t => {
    const dir = await setup(t), error = fault();
    const foreign = path.join(dir, "unrelated");
    await fs.writeFile(foreign, "foreign");
    let renames = 0;
    const ops = { ...fs,
      open: async (name, ...args) => {
        if (phase === "exclusive") {
          await fs.writeFile(name, "foreign-temp");
          return fs.open(name, ...args);
        }
        const h = await fs.open(name, ...args);
        return {
          stat: () => h.stat(), chmod: mode => h.chmod(mode),
          writeFile: async data => {
            if (["write", "cleanup"].includes(phase)) { await h.writeFile("{"); throw error; }
            await h.writeFile(data);
          },
          close: async () => { await h.close(); if (phase === "close") throw error; },
        };
      },
      rename: async () => { renames++; throw error; },
      unlink: async name => { if (phase === "cleanup") throw fault(); await fs.unlink(name); },
    };
    await assert.rejects(createArtifactStore(dir, safe, ops)(next, next),
      e => phase === "exclusive" ? e.code === "EEXIST" : e === error);
    assert.equal(await read(dir), bytes(old));
    assert.equal(await read(dir, "result.json"), bytes(old));
    assert.equal(await fs.readFile(foreign, "utf8"), "foreign");
    assert.equal(renames, phase === "rename" ? 1 : 0);
    if (phase === "exclusive") {
      const temporary = (await fs.readdir(dir)).find(name => name.endsWith(".tmp"));
      assert.equal(await fs.readFile(path.join(dir, temporary), "utf8"), "foreign-temp");
    }
  });
}

test("second publication failure leaves new recovery and old result, both valid", async t => {
  const dir = await setup(t);
  const error = fault();
  await assert.rejects(createArtifactStore(dir, safe, { ...fs, rename: async (src, dst) => {
    if (dst.endsWith("result.json")) throw error;
    await fs.rename(src, dst);
  } })(next, next), e => e === error);
  assert.deepEqual(JSON.parse(await read(dir)), next);
  assert.deepEqual(JSON.parse(await read(dir, "result.json")), old);
});

test("new modes follow umask; replacement restores old bits after open", async t => {
  const dir = await setup(t);
  await fs.chmod(path.join(dir, "recovery.json"), 0o640);
  await fs.unlink(path.join(dir, "result.json"));
  const mask = process.umask();
  await createArtifactStore(dir, safe)(next, next);
  assert.equal((await fs.stat(path.join(dir, "recovery.json"))).mode & 0o777, 0o640);
  assert.equal((await fs.stat(path.join(dir, "result.json"))).mode & 0o777, 0o666 & ~mask);
  // Simulate a restrictive umask at creation without changing the test process umask.
  await fs.chmod(path.join(dir, "recovery.json"), 0o664);
  await createArtifactStore(dir, safe, { ...fs, open: (name, flags) => fs.open(name, flags, 0o600) })(next, next);
  assert.equal((await fs.stat(path.join(dir, "recovery.json"))).mode & 0o777, 0o664);
});

for (const kind of ["symlink", "directory", "owner", "group", "special", "safety"]) {
  test(`refuses ${kind} before publication`, async t => {
    const dir = await setup(t);
    const target = path.join(dir, "recovery.json");
    if (kind === "symlink" || kind === "directory") {
      await fs.unlink(target);
      if (kind === "symlink") await fs.symlink(path.join(dir, "result.json"), target);
      else await fs.mkdir(target);
    }
    let checks = 0;
    const guard = async () => { if (kind === "safety" && ++checks === 3) throw fault(); };
    const ops = { ...fs, lstat: async name => {
      const s = await fs.lstat(name);
      if (kind === "owner") return Object.assign(s, { uid: s.uid + 1 });
      if (kind === "group") return Object.assign(s, { gid: s.gid + 1 });
      if (kind === "special") return Object.assign(s, { mode: s.mode | 0o4000 });
      return s;
    }, rename: async () => assert.fail("must not publish") };
    await assert.rejects(createArtifactStore(dir, guard, ops)(next, next));
    assert.equal(await read(dir, "result.json"), bytes(old));
  });
}

test("owned child SIGKILL before rename leaves old complete file and ignored orphan", { timeout: 10_000 }, async t => {
  let child, closed;
  const dir = await setup({ after: remove => t.after(async () => {
    if (child) {
      if (child.exitCode === null && child.signalCode === null) child.kill("SIGKILL");
      await closed;
    }
    await remove();
  }) });
  const moduleURL = new URL("./lab-artifact-store.mjs", import.meta.url).href;
  const code = `import * as fs from 'node:fs/promises';
    import { createArtifactStore } from ${JSON.stringify(moduleURL)};
    // Keep the IPC barrier referenced until the parent deliberately kills us.
    process.on('message', () => {});
    await createArtifactStore(process.argv[1], async()=>{}, {
      ...fs, rename: async()=>{ process.send('before-rename'); await new Promise(()=>{}); }
    })({ next: true }, { next: true });`;
  child = fork("-e", [code, dir], { execArgv: ["--input-type=module"], silent: true });
  closed = new Promise(resolve => child.once("close", resolve));
  const message = await new Promise((resolve, reject) => {
    child.once("message", resolve);
    child.once("error", reject);
    child.once("exit", () => reject(new Error("child exited before barrier")));
  });
  assert.equal(message, "before-rename");
  const exited = new Promise(resolve => child.once("exit", (code, signal) => resolve({ code, signal })));
  // An unresolved Promise alone must not let the child exit before the kill.
  await new Promise(resolve => setTimeout(resolve, 30));
  assert.equal(child.exitCode, null);
  assert.equal(child.signalCode, null);
  assert.equal(child.kill("SIGKILL"), true);
  assert.equal((await exited).signal, "SIGKILL");
  assert.equal(await read(dir), bytes(old));
  const orphan = (await fs.readdir(dir)).find(name => name.endsWith(".tmp"));
  assert.deepEqual(JSON.parse(await fs.readFile(path.join(dir, orphan), "utf8")), { next: true });
  await createArtifactStore(dir, safe)(next, next);
  assert.equal(await read(dir), bytes(next));
  assert.ok((await fs.readdir(dir)).includes(orphan));
});
