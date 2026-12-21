import fs from "node:fs/promises";
import { constants } from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { inventory } from "./audit-live-lab-disposition.mjs";

export const sourceRoot = "new/test-results";
export const excludedNamespace = "evidence-inventory";
export const privatePath = `${sourceRoot}/${excludedNamespace}/available-files.json`;
export const summaryPath = "LIVE_LAB_EVIDENCE_INVENTORY.json";
const scriptPath = "new/scripts/inventory-available-evidence.mjs";
const registers = ["LIVE_LAB_RUN_LEDGER.json", "LIVE_LAB_FIELD_ATTEMPTS.json", "LIVE_LAB_EXTRA_ARTIFACTS.json"];
export const serialize = x => `${JSON.stringify(x, null, 2)}\n`;
const digest = x => createHash("sha256").update(x).digest("hex");
const insist = (ok, message) => { if (!ok) throw new Error(message); };
const order = (a, b) => a < b ? -1 : a > b ? 1 : 0;

// Reject symlinks in every path component, including source/output ancestors.
export async function guarded(root, relative) {
  insist(typeof relative === "string" && relative.length > 0 && !path.isAbsolute(relative) &&
    relative.split("/").every(p => p && p !== "." && p !== ".."), "Unsafe relative path");
  let current = path.resolve(root);
  insist(!(await fs.lstat(current)).isSymbolicLink(), "Symlink root");
  for (const component of relative.split("/")) {
    current = path.join(current, component);
    insist(!(await fs.lstat(current)).isSymbolicLink(), "Symlink component");
  }
  return current;
}
const signature = s => [s.dev, s.ino, s.size, s.mtimeNs, s.ctimeNs].join(":");
export async function hashFile(root, relative) {
  const filename = await guarded(root, relative);
  const handle = await fs.open(filename, constants.O_RDONLY | constants.O_NOFOLLOW);
  try {
    const before = await handle.stat({ bigint: true });
    insist(before.isFile(), "Not a regular file");
    const hash = createHash("sha256");
    for await (const chunk of handle.createReadStream({ autoClose: false })) hash.update(chunk);
    const after = await handle.stat({ bigint: true });
    const linked = await fs.lstat(filename, { bigint: true });
    insist(signature(before) === signature(after) && signature(after) === signature(linked), "File changed during hashing");
    return { size: Number(before.size), sha256: hash.digest("hex") };
  } finally { await handle.close(); }
}
export function classify(relative) {
  const parts = relative.split("/");
  if (parts.some(p => ["node_modules", "target", "build", "dist", ".cache", "__pycache__", ".pytest_cache"].includes(p))) return "build-cache";
  if (parts[0] === "live-lab") return "live-lab-artifact";
  if (/^pass\d/.test(parts[0])) return "pass-artifact";
  return "other-artifact";
}
export async function scan(root) {
  const files = [], symlinks = [], specialFiles = [];
  async function walk(relative = "") {
    const directory = relative ? await guarded(root, relative) : root;
    insist((await fs.lstat(directory)).isDirectory() && !(await fs.lstat(directory)).isSymbolicLink(), "Unsafe directory");
    for (const name of (await fs.readdir(directory)).sort(order)) {
      const p = relative ? `${relative}/${name}` : name;
      if (p === excludedNamespace) continue;
      const stat = await fs.lstat(path.join(root, p));
      if (stat.isSymbolicLink()) { symlinks.push(p); continue; }
      if (stat.isDirectory()) await walk(p);
      else if (stat.isFile()) files.push({ path: p, ...await hashFile(root, p),
        extension: extension(p), class: classify(p), attemptIdentity: null, version: null,
        method: null, outcome: null, producerAttribution: "unknown" });
      else specialFiles.push(p);
    }
  }
  await walk();
  files.sort((a, b) => order(a.path, b.path));
  return { schemaVersion: 1, sourceRoot, exclusion: { namespace: `${sourceRoot}/${excludedNamespace}/`,
    reason: "Inventory output namespace only; not source evidence" },
    membership: "Sealed discovery path list; later files remain unaccounted until another reviewed --write. --check verifies membership only.",
    files, symlinks: symlinks.sort(order), specialFiles: specialFiles.sort(order) };
}
function extension(p) {
  const ext = path.extname(p).toLowerCase();
  // Do not leak arbitrary generated suffixes into the public summary.
  return [".json", ".jsonl", ".log", ".nuon", ".txt", ".md", ".html", ".xml", ".csv", ".js", ".mjs",
    ".ts", ".py", ".go", ".rs", ".o", ".a", ".so", ".d", ".rlib", ".rmeta", ".bin", ".gz", ".zip",
    ".wasm", ".css", ".map", ".toml", ".lock", ".yaml", ".yml"].includes(ext) ? ext : ext ? "other" : "none";
}
export async function verifyMembership(root, manifest) {
  validateSnapshot(manifest);
  const seen = new Set();
  for (const f of manifest.files) {
    insist(!seen.has(f.path) && f.path.split("/")[0] !== excludedNamespace, "Invalid snapshot membership");
    seen.add(f.path);
    const actual = await hashFile(root, f.path);
    insist(actual.size === f.size && actual.sha256 === f.sha256, "Snapshot file mismatch");
  }
  for (const p of manifest.symlinks) {
    const parent = path.posix.dirname(p);
    const directory = parent === "." ? root : await guarded(root, parent);
    insist((await fs.lstat(path.join(directory, path.posix.basename(p)))).isSymbolicLink(), "Snapshot symlink mismatch");
  }
}
export function validateSnapshot(m) {
  insist(m?.schemaVersion === 1 && m.sourceRoot === sourceRoot &&
    m.exclusion?.namespace === `${sourceRoot}/${excludedNamespace}/` &&
    typeof m.membership === "string" && Array.isArray(m.files) &&
    Array.isArray(m.symlinks) && Array.isArray(m.specialFiles), "Invalid snapshot structure");
  const seen = new Set();
  function member(p) {
    insist(typeof p === "string" && p.length > 0 && !path.isAbsolute(p) &&
      p.split("/").every(c => c && c !== "." && c !== "..") &&
      p.split("/")[0] !== excludedNamespace && !seen.has(p), "Invalid snapshot path");
    seen.add(p);
  }
  let previous = "";
  for (const f of m.files) {
    insist(f && typeof f === "object", "Invalid snapshot file");
    member(f.path);
    insist(order(previous, f.path) < 0 && Number.isSafeInteger(f.size) && f.size >= 0 &&
      /^[a-f0-9]{64}$/.test(f.sha256) && f.class === classify(f.path) &&
      f.extension === extension(f.path) && f.attemptIdentity === null && f.version === null &&
      f.method === null && f.outcome === null && f.producerAttribution === "unknown", "Invalid snapshot metadata");
    previous = f.path;
  }
  for (const list of [m.symlinks, m.specialFiles]) {
    previous = "";
    for (const p of list) { member(p); insist(order(previous, p) < 0, "Invalid snapshot ordering"); previous = p; }
  }
}

// Preserve exact old bytes before replacing the active snapshot. This is not a
// transaction or a power-loss durability guarantee.
export async function writePrivateSnapshot(root, manifest) {
  validateSnapshot(manifest);
  async function directory(relative) {
    try { await fs.mkdir(path.join(root, relative), { mode: 0o700 }); }
    catch (e) { if (e.code !== "EEXIST") throw e; }
    const p = await guarded(root, relative);
    insist((await fs.stat(p)).isDirectory(), "Invalid private directory");
    await fs.chmod(p, 0o700);
    return p;
  }
  const output = await directory(excludedNamespace);
  const archives = await directory(`${excludedNamespace}/snapshots`);
  async function archive(bytes) {
    const relative = `${excludedNamespace}/snapshots/${digest(bytes)}.json`;
    const filename = path.join(archives, `${digest(bytes)}.json`);
    let handle;
    try {
      handle = await fs.open(filename, constants.O_WRONLY | constants.O_CREAT | constants.O_EXCL | constants.O_NOFOLLOW, 0o600);
    } catch (e) {
      if (e.code !== "EEXIST") throw e;
      const existing = await guarded(root, relative);
      insist(((await fs.stat(existing)).mode & 0o777) === 0o600, "Archive permissions");
      insist((await hashFile(root, relative)).sha256 === digest(bytes), "Archive content conflict");
      return;
    }
    try { await handle.writeFile(bytes); } finally { await handle.close(); }
  }
  const activeRelative = `${excludedNamespace}/available-files.json`;
  let old;
  try {
    await guarded(root, activeRelative);
    const handle = await fs.open(path.join(output, "available-files.json"), constants.O_RDONLY | constants.O_NOFOLLOW);
    try { insist((await handle.stat()).isFile(), "Invalid active snapshot"); old = await handle.readFile(); }
    finally { await handle.close(); }
  } catch (e) { if (e.code !== "ENOENT") throw e; }
  if (old !== undefined) await archive(old);
  const bytes = Buffer.from(serialize(manifest));
  await archive(bytes);
  const handle = await fs.open(path.join(output, "available-files.json"),
    constants.O_WRONLY | constants.O_CREAT | constants.O_TRUNC | constants.O_NOFOLLOW, 0o600);
  try { await handle.chmod(0o600); await handle.writeFile(bytes); } finally { await handle.close(); }
}
async function context(repository, manifest) {
  const sources = [];
  const loaded = [];
  for (const p of [...registers, scriptPath]) {
    const binding = await hashFile(repository, p);
    sources.push({ path: p, ...binding });
    if (registers.includes(p)) loaded.push(JSON.parse(await fs.readFile(await guarded(repository, p), "utf8")));
  }
  const [ledger, field, extra] = loaded;
  const known = new Map();
  function bind(p, sha256, role, runId = null) {
    insist(p.startsWith(`${sourceRoot}/`), "Invalid registered path");
    const relative = p.slice(sourceRoot.length + 1);
    const f = manifest.files.find(f => f.path === relative);
    insist(f && f.sha256 === sha256, "Registered source binding mismatch");
    if (!known.has(p)) known.set(p, { path: p, sha256, roles: [], runId });
    const entry = known.get(p);
    insist(entry.sha256 === sha256, "Conflicting registered binding");
    if (!entry.roles.includes(role)) entry.roles.push(role);
  }
  // Legacy ledger hashes remain frozen; current journal bindings come from the
  // selected attempts' hash-bound cohort, not a rewritten legacy register.
  for (const r of ledger.runs) {
    bind(r.journal.path, r.journal.sha256, "manifest-authority", r.runId);
    if (r.latestAdvisoryResult?.sha256) bind(r.latestAdvisoryResult.path, r.latestAdvisoryResult.sha256, "advisory", r.runId);
  }
  for (const s of field.sources) if (s.sourcePath.startsWith(`${sourceRoot}/`))
    bind(s.sourcePath, s.sha256, s.sourcePath.endsWith("/recovery.json") ? "manifest-authority" :
      s.sourcePath.endsWith("/result.json") ? "advisory" : "known-attempt-reference");
  for (const a of extra.artifacts) bind(a.file.path, a.file.sha256, "supplemental");
  const manifests = await inventory(await guarded(repository, `${sourceRoot}/live-lab`));
  const ids = new Set([...ledger.runs.map(r => r.runId), ...field.attempts.flatMap(a => a.runId ? [a.runId] : [])]);
  insist(manifests.length === ids.size && manifests.every(m => ids.has(m.runId)), "Known cohort mismatch");
  return { sources, knownPhysicalPathAssociations: [...known.values()].sort((a,b) => order(a.path,b.path)),
    knownRuns: { historicalLedger: ledger.runs.length, additionalSelectedRuns: ids.size - ledger.runs.length,
      distinct: ids.size, currentOfflineValidatedJournals: manifests.length,
      currentOfflineValidatedEntries: manifests.reduce((n,m) => n + m.entries.length, 0),
      selectedAttempts: field.attempts.length, blockedSelectedAttemptsWithoutFixtures: field.attempts.filter(a => a.fixturesCreated === 0).length,
      supplementalArtifacts: extra.artifacts.length,
      interpretation: "Selected attempts overlap existing history; sources are not attempts. Offline validation is not a fresh live absence observation. Legacy register bytes and hashes remain frozen." } };
}
export function summarize(manifest) {
  const byClass = {}, byExtension = {}, hashes = new Map();
  for (const f of manifest.files) {
    for (const [table, key] of [[byClass, f.class], [byExtension, f.extension]]) {
      table[key] ??= { files: 0, bytes: 0 }; table[key].files++; table[key].bytes += f.size;
    }
    hashes.set(f.sha256, (hashes.get(f.sha256) ?? 0) + 1);
  }
  return { schemaVersion: 1, sourceRoot, exclusion: manifest.exclusion, membership: manifest.membership,
    completeWithinSnapshotFileScope: true, completeAttemptHistory: false,
    gaps: ["Unrecorded, overwritten, interrupted and counter-only claimed attempts remain unknown.",
      "Later files are outside the sealed snapshot; --check does not rediscover them.",
      "Identical bytes, including empty files, do not establish a shared or separate attempt.",
      "Unknown artifacts are metadata only: attempt identity, version, methods and outcomes remain unknown; producer attribution unknown.",
      "Symlinks are enumerated privately without following; special files are not read."],
    files: manifest.files.length, bytes: manifest.files.reduce((n,f) => n+f.size,0),
    skippedSymlinks: manifest.symlinks.length, skippedSpecialFiles: manifest.specialFiles.length,
    byClass, byExtension, pathListSha256: digest(serialize(manifest.files.map(f => f.path))),
    uniqueContentHashes: hashes.size, duplicateContentGroups: [...hashes.values()].filter(n => n > 1).length,
    pathsInDuplicateContentGroups: [...hashes.values()].filter(n => n > 1).reduce((a,b) => a+b,0) };
}
export async function generate(repository, mode = "--check") {
  insist(["--write", "--check"].includes(mode), "Use --write or --check");
  const root = await guarded(repository, sourceRoot);
  let manifest;
  if (mode === "--write") {
    manifest = await scan(root);
  } else {
    const filename = await guarded(repository, privatePath);
    insist(((await fs.stat(path.dirname(filename))).mode & 0o777) === 0o700, "Private directory permissions");
    insist(((await fs.stat(filename)).mode & 0o777) === 0o600, "Private manifest permissions");
    manifest = JSON.parse(await fs.readFile(filename, "utf8"));
    insist(manifest.sourceRoot === sourceRoot && manifest.exclusion.namespace === `${sourceRoot}/${excludedNamespace}/`, "Invalid snapshot scope");
    await verifyMembership(root, manifest);
  }
  const summary = { ...summarize(manifest), ...await context(repository, manifest),
    privateManifestSha256: digest(serialize(manifest)) };
  const bytes = serialize(summary);
  if (mode === "--write") {
    await writePrivateSnapshot(root, manifest);
    const publicHandle = await fs.open(path.join(repository, summaryPath),
      constants.O_WRONLY | constants.O_CREAT | constants.O_TRUNC | constants.O_NOFOLLOW, 0o644);
    try { await publicHandle.writeFile(bytes); } finally { await publicHandle.close(); }
  } else insist(await fs.readFile(await guarded(repository, summaryPath), "utf8") === bytes, "Summary mismatch");
  return { files: summary.files, bytes: summary.bytes, knownRuns: summary.knownRuns };
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  generate(path.resolve(fileURLToPath(new URL("../..", import.meta.url))), process.argv[2] ?? "--check")
    .then(result => console.log(JSON.stringify(result)))
    .catch(() => { console.error("Evidence inventory failed; inspect local inputs without disclosing raw evidence."); process.exitCode = 1; });
}
