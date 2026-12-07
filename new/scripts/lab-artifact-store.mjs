import * as fs from "node:fs/promises";
import path from "node:path";

let serial = 0;
const refuse = (code) => { throw Object.assign(new Error(code), { code }); };

// Per-file replacement only: no pair transaction, concurrency or durability guarantee.
// ACLs and other inode metadata are not preserved.
export function createArtifactStore(directory, assertSafeOutput, ops = fs) {
  async function replace(filename, value) {
    const target = path.join(directory, filename);
    let handle, temporary, owned = false;
    try {
      await assertSafeOutput(directory);
      let previous;
      try { previous = await ops.lstat(target); }
      catch (error) { if (error.code !== "ENOENT") throw error; }
      if (previous && (!previous.isFile() || previous.isSymbolicLink()))
        refuse("NONREGULAR_OUTPUT_REFUSED");
      if (previous && (previous.mode & 0o7000)) refuse("SPECIAL_OUTPUT_MODE_REFUSED");
      temporary = path.join(directory,
        `.${filename}.${Date.now()}.${process.pid}.${++serial}.${Math.random().toString(36).slice(2)}.tmp`);
      handle = await ops.open(temporary, "wx", 0o666);
      owned = true;
      const created = await handle.stat();
      if (previous && (previous.uid !== created.uid || previous.gid !== created.gid))
        refuse("OUTPUT_OWNER_MISMATCH");
      if (previous) await handle.chmod(previous.mode & 0o777);
      await handle.writeFile(JSON.stringify(value, null, 2));
      await handle.close();
      handle = undefined;
      await assertSafeOutput(directory);
      await ops.rename(temporary, target);
      owned = false;
    } finally {
      // Preserve the primary failure, including failed close/publication.
      if (handle) { try { await handle.close(); } catch {} }
      if (owned) { try { await ops.unlink(temporary); } catch {} }
    }
  }
  return async (manifest, result) => {
    await assertSafeOutput(directory);
    await ops.mkdir(directory, { recursive: true });
    await replace("recovery.json", manifest);
    await replace("result.json", result);
  };
}
