import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { createHash } from "node:crypto";
import { scan, summarize, verifyMembership, guarded, hashFile, serialize, writePrivateSnapshot, validateSnapshot } from "./inventory-available-evidence.mjs";

async function fixture(t) {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "evidence-inventory-test-"));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  return root;
}
test("stable ordering, duplicate bytes are not attempts; unknown JSON is never interpreted", async t => {
  const root = await fixture(t);
  await fs.writeFile(path.join(root, "z.json"), '{"version":"v2.14","runId":"not-authority"}');
  await fs.writeFile(path.join(root, "a.log"), "");
  await fs.writeFile(path.join(root, "b.nuon"), "");
  await fs.mkdir(path.join(root, "target"));
  await fs.writeFile(path.join(root, "target", "blob"), "build");
  await fs.mkdir(path.join(root, "evidence-inventory"));
  await fs.writeFile(path.join(root, "evidence-inventory", "output"), "excluded");
  const m = await scan(root);
  assert.equal(serialize(m), serialize(await scan(root)));
  assert.deepEqual(m.files.map(f => f.path), ["a.log", "b.nuon", "target/blob", "z.json"]);
  assert.equal(m.files[2].class, "build-cache");
  for (const f of m.files) {
    assert.equal(f.attemptIdentity, null); assert.equal(f.version, null);
    assert.equal(f.method, null); assert.equal(f.outcome, null);
  }
  const s = summarize(m);
  assert.equal(s.duplicateContentGroups, 1);
  assert.equal(s.pathsInDuplicateContentGroups, 2);
  assert.equal(s.completeAttemptHistory, false);
  assert.equal(s.completeWithinSnapshotFileScope, true);
  assert.ok(!serialize(s).includes("z.json"));
});
test("sealed membership accepts later files but rejects changed or missing members", async t => {
  const root = await fixture(t);
  await fs.writeFile(path.join(root, "a"), "one");
  const m = await scan(root);
  await fs.writeFile(path.join(root, "later"), "not in snapshot");
  await verifyMembership(root, m);
  await fs.writeFile(path.join(root, "a"), "two");
  await assert.rejects(verifyMembership(root, m), /mismatch/);
  await fs.unlink(path.join(root, "a"));
  await assert.rejects(verifyMembership(root, m));
});
test("symlink escape is enumerated and never followed; traversal rejected", async t => {
  const root = await fixture(t);
  await fs.symlink(os.tmpdir(), path.join(root, "escape"));
  const m = await scan(root);
  assert.deepEqual(m.symlinks, ["escape"]); assert.equal(m.files.length, 0);
  await assert.rejects(guarded(root, "../outside"), /Unsafe/);
  await assert.rejects(hashFile(root, "escape/anything"), /Symlink/);
  await assert.rejects(guarded(root, "/absolute"), /Unsafe/);
  await verifyMembership(root, m);
});
test("member replaced by symlink fails verification", async t => {
  const root = await fixture(t);
  await fs.writeFile(path.join(root, "a"), "original");
  const m = await scan(root);
  await fs.unlink(path.join(root, "a"));
  await fs.symlink("elsewhere", path.join(root, "a"));
  await assert.rejects(verifyMembership(root, m), /Symlink/);
});
const sha = bytes => createHash("sha256").update(bytes).digest("hex");
test("repeat writes retain exact old snapshots in exclusive private archives", async t => {
  const root = await fixture(t);
  await fs.writeFile(path.join(root, "a"), "old");
  const first = await scan(root), old = serialize(first);
  await writePrivateSnapshot(root, first);
  await fs.writeFile(path.join(root, "a"), "new");
  const second = await scan(root), fresh = serialize(second);
  await writePrivateSnapshot(root, second);
  await writePrivateSnapshot(root, second);
  const dir = path.join(root, "evidence-inventory");
  assert.equal(await fs.readFile(path.join(dir, "available-files.json"), "utf8"), fresh);
  for (const bytes of [old, fresh]) {
    const p = path.join(dir, "snapshots", `${sha(bytes)}.json`);
    assert.equal(await fs.readFile(p, "utf8"), bytes);
    assert.equal((await fs.stat(p)).mode & 0o777, 0o600);
  }
  assert.equal((await fs.stat(path.join(dir, "snapshots"))).mode & 0o777, 0o700);
});
test("archive conflicts fail before active replacement and never overwrite archives", async t => {
  const root = await fixture(t);
  await fs.writeFile(path.join(root, "a"), "old");
  const first = await scan(root), old = serialize(first);
  await writePrivateSnapshot(root, first);
  const archive = path.join(root, "evidence-inventory", "snapshots", `${sha(old)}.json`);
  await fs.writeFile(archive, "conflict");
  await fs.writeFile(path.join(root, "a"), "new");
  await assert.rejects(writePrivateSnapshot(root, await scan(root)), /conflict/);
  assert.equal(await fs.readFile(archive, "utf8"), "conflict");
  assert.equal(await fs.readFile(path.join(root, "evidence-inventory", "available-files.json"), "utf8"), old);
});
test("archive and active symlinks are rejected", async t => {
  const root = await fixture(t);
  const m = await scan(root), bytes = serialize(m);
  await writePrivateSnapshot(root, m);
  const dir = path.join(root, "evidence-inventory");
  const archive = path.join(dir, "snapshots", `${sha(bytes)}.json`);
  await fs.unlink(archive);
  await fs.symlink("../available-files.json", archive);
  await assert.rejects(writePrivateSnapshot(root, m), /Symlink/);
  await fs.unlink(archive);
  await fs.unlink(path.join(dir, "available-files.json"));
  await fs.symlink("missing", path.join(dir, "available-files.json"));
  await assert.rejects(writePrivateSnapshot(root, m), /Symlink/);
});
test("malformed snapshot metadata cannot support a completeness claim", async t => {
  const root = await fixture(t);
  await fs.writeFile(path.join(root, "a.json"), "{}");
  const original = await scan(root);
  for (const change of [
    m => { m.files = null; }, m => { m.files[0].size = -1; },
    m => { m.files[0].sha256 = "invalid"; }, m => { m.files[0].version = "v2.14"; },
    m => { m.files[0].attemptIdentity = "invented"; }, m => { m.files[0].path = "../escape"; }
  ]) {
    const m = structuredClone(original); change(m);
    assert.throws(() => validateSnapshot(m), /Invalid/);
    await assert.rejects(verifyMembership(root, m), /Invalid/);
  }
});
