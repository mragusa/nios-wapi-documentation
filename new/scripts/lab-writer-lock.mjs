import * as fs from "node:fs/promises";
import path from "node:path";

const fail = code => { throw Object.assign(new Error(code), { code }); };
export async function assertLockRoot(root, ops = fs) {
  for (let current = path.resolve(root); ; current = path.dirname(current)) {
    try {
      const entry = await ops.lstat(current);
      if (entry.isSymbolicLink() || !entry.isDirectory()) fail("LOCK_ROOT_REFUSED");
    } catch (error) { if (error.code !== "ENOENT") throw error; }
    if (path.dirname(current) === current) break;
  }
}

// Cooperative CLI serialization only, not distributed/platform locking. An
// adversarial replacement between inspection and unlink is not prevented.
export async function withLabWriterLock(root, action, {
  ops = fs, checkRoot = assertLockRoot, report = () => {}
} = {}) {
  let handle, identity;
  const marker = path.join(root, ".writer.lock");
  try {
    await checkRoot(root, ops);
    await ops.mkdir(root, { recursive: true });
    await checkRoot(root, ops);
    handle = await ops.open(marker, "wx", 0o666);
  } catch (error) {
    fail(error.code === "EEXIST" ? "WRITER_LOCK_HELD" : "WRITER_LOCK_ACQUIRE_FAILED");
  }
  try {
    identity = await handle.stat();
    if (!identity.isFile()) fail("WRITER_LOCK_INIT_FAILED");
  } catch {
    try { await handle.close(); } catch {
      try { report("WRITER_LOCK_RELEASE_UNCERTAIN"); } catch {}
    }
    fail("WRITER_LOCK_INIT_FAILED"); // Fail closed: never speculate about ownership.
  }
  let result, primary, rejected = false, uncertain = false;
  try { result = await action(); }
  catch (error) { primary = error; rejected = true; }
  try {
    const entry = await ops.lstat(marker);
    if (!entry.isFile() || entry.isSymbolicLink() ||
        entry.dev !== identity.dev || entry.ino !== identity.ino)
      uncertain = true;
    else await ops.unlink(marker);
  } catch { uncertain = true; }
  finally {
    try { await handle.close(); } catch { uncertain = true; }
  }
  if (uncertain) {
    // Diagnostics are bounded code-only and must not mask a primary rejection.
    try {
      if (!rejected && ["failed", "blocked", "inconclusive"].includes(result?.status))
        report(`WRITER_ACTION_${result.status.toUpperCase()}`);
      report("WRITER_LOCK_RELEASE_UNCERTAIN");
    } catch {}
  }
  if (rejected) throw primary;
  if (uncertain) fail("WRITER_LOCK_RELEASE_UNCERTAIN");
  return result;
}
