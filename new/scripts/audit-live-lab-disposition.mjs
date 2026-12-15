import * as fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { HOST, VERSION, OUTPUT, validateManifest, createTransport, assertSafeOutput } from "./live-validate-lab.mjs";
import { assertLockRoot, withLabWriterLock } from "./lab-writer-lock.mjs";

const fail = code => { throw Object.assign(new Error(code), { code }); };
const safeCode = error => /^[A-Z_]{1,64}$/.test(error?.code ?? "") ? error.code : "AUDIT_FAILED";
const validId = id => typeof id === "string" && /^[a-z0-9]{8,32}$/.test(id);
const MANIFEST_LIMIT = 64;
const types = new Set(["zone_auth", "zone_rp", "record:a", "record:aaaa", "record:cname", "record:mx", "record:txt", "record:srv", "record:caa", "record:host", "record:rpz:cname", "record:rpz:a"]);

// Independently rejects mutation even when the underlying transport is injected.
export function getOnlyTransport(transport) {
  return (route, method = "GET", data) => {
    if (method !== "GET" || data !== undefined) fail("METHOD_NOT_ALLOWED");
    return transport(route, "GET");
  };
}

function plan(manifests) {
  if (!Array.isArray(manifests) || manifests.length > MANIFEST_LIMIT) fail("MANIFEST_LIMIT");
  const identities = new Map(), runs = new Set();
  let total = 0;
  for (const m of manifests) {
    validateManifest(m);
    if (runs.has(m.runId)) fail("DUPLICATE_RUN_ID");
    runs.add(m.runId);
    for (const e of m.entries) {
      if (!types.has(e.type)) fail("TYPE_NOT_ALLOWED");
      if (++total > 256) fail("IDENTITY_LIMIT");
      const key = JSON.stringify([e.type, e.name, m.view]);
      const previous = identities.get(key);
      if (previous && previous.owner !== m.owner) fail("OWNERSHIP_CONFLICT");
      if (!previous) identities.set(key, { type: e.type, name: e.name, view: m.view,
        owner: m.owner, runId: m.runId });
    }
  }
  return [...identities.values()];
}

// Absence is only a fresh observation, never a cleanup certificate or transaction guarantee.
export async function audit({ manifests, transport, mode = "dry-run" }) {
  if (!["dry-run", "run"].includes(mode)) fail("INVALID_MODE");
  const identities = plan(manifests); // Validate the entire set before any request.
  const runs = manifests.map(m => ({ runId: m.runId, identities: m.entries.length,
    absent: 0, present: 0, unresolved: m.entries.filter(e => e.unresolved).length,
    disposition: "PLANNED", code: "VALIDATED" }));
  const report = { disposition: "PLANNED", code: "VALIDATED", requests: 0, runs };
  if (mode === "dry-run") return report;
  const get = getOnlyTransport(transport);
  for (const e of identities) {
    const field = e.type.startsWith("zone_") ? "fqdn" : "name";
    const params = new URLSearchParams({ [field]: e.name, view: e.view,
      _max_results: "2", _return_fields: `${field},view,comment` });
    let response, rows;
    try {
      report.requests++;
      response = await get(`/wapi/${VERSION}/${e.type}?${params}`, "GET");
      if (response?.statusCode !== 200) fail("HTTP_ERROR");
      if (typeof response.body !== "string" || Buffer.byteLength(response.body) > 1048576)
        fail("INVALID_RESPONSE");
      try { rows = JSON.parse(response.body); } catch { fail("INVALID_JSON"); }
      if (!Array.isArray(rows) || rows.length > 1) fail("INVALID_OR_MULTIPLE_RESULTS");
      if (rows.length) {
        const row = rows[0];
        if (!row || typeof row !== "object" || Array.isArray(row) ||
            row[field] !== e.name || row.view !== e.view) fail("FOREIGN_IDENTITY");
        if (row.comment !== e.owner) fail("OWNERSHIP_MISMATCH");
        if (typeof row._ref !== "string" || !row._ref.startsWith(`${e.type}/`) ||
            !/^[A-Za-z0-9_:./-]+$/.test(row._ref) || row._ref.includes(".."))
          fail("INVALID_REFERENCE");
      }
    } catch (error) {
      report.disposition = "BLOCKED";
      report.code = safeCode(error);
      for (const run of runs) { run.disposition = "BLOCKED"; run.code = report.code; }
      return report;
    }
    const run = runs.find(r => r.runId === e.runId);
    run[rows.length ? "present" : "absent"]++;
  }
  for (const run of runs) {
    run.disposition = run.present || run.unresolved ? "BLOCKED" : "OBSERVED_ABSENT";
    run.code = run.present ? "OWNED_PRESENT" : run.unresolved ? "UNRESOLVED_MANIFEST" : "FRESH_OBSERVATION_ONLY";
  }
  report.disposition = runs.some(r => r.disposition === "BLOCKED") ? "BLOCKED" : "OBSERVED_ABSENT";
  report.code = report.disposition === "BLOCKED" ? "RETAINED_OR_UNRESOLVED" : "FRESH_OBSERVATION_ONLY";
  return report;
}

export async function inventory(root = OUTPUT, ops = fs) {
  await assertLockRoot(root, ops);
  const directories = [];
  for (const name of await ops.readdir(root)) {
    if (name === ".writer.lock") continue;
    if (!validId(name)) fail("INVALID_RUN_DIRECTORY");
    const directory = path.join(root, name);
    const stat = await ops.lstat(directory);
    if (stat.isSymbolicLink() || !stat.isDirectory()) fail("INVALID_RUN_DIRECTORY");
    directories.push(name);
    if (directories.length > MANIFEST_LIMIT) fail("MANIFEST_LIMIT");
  }
  const manifests = [];
  for (const name of directories.sort()) {
    const filename = path.join(root, name, "recovery.json");
    await assertLockRoot(path.dirname(filename), ops);
    const stat = await ops.lstat(filename);
    if (stat.isSymbolicLink() || !stat.isFile() || stat.size > 1048576) fail("INVALID_MANIFEST_FILE");
    let manifest;
    try { manifest = JSON.parse(await ops.readFile(filename, "utf8")); }
    catch { fail("INVALID_MANIFEST_FILE"); }
    if (manifest?.runId !== name) fail("RUN_ID_MISMATCH");
    manifests.push(manifest);
  }
  plan(manifests);
  return manifests;
}

export async function main(args = process.argv.slice(2), env = process.env) {
  if (args.length > 1 || (args.length && !["--run", "--dry-run"].includes(args[0])))
    fail("INVALID_ARGUMENTS");
  const mode = args[0] === "--run" ? "run" : "dry-run";
  if ((env.WAPI_HOST && env.WAPI_HOST !== HOST) ||
      (env.WAPI_VERSION && env.WAPI_VERSION !== VERSION)) fail("TARGET_NOT_ALLOWLISTED");
  if (mode === "run" && (env.WAPI_HOST !== HOST || env.WAPI_VERSION !== VERSION))
    fail("TARGET_REQUIRED");
  if (mode === "run" && (!env.WAPI_USERNAME || !env.WAPI_PASSWORD)) fail("CREDENTIALS_REQUIRED");
  await assertSafeOutput(OUTPUT);
  const report = await withLabWriterLock(OUTPUT, async () => {
    const manifests = await inventory();
    const transport = mode === "run" ? createTransport({ host: HOST,
      username: env.WAPI_USERNAME, password: env.WAPI_PASSWORD,
      allowInsecureTls: env.WAPI_ALLOW_INSECURE_TLS === "1" }) : undefined;
    const result = await audit({ manifests, transport, mode });
    Object.assign(result, { timestamp: new Date().toISOString(), target: HOST,
      wapiVersion: VERSION, mode, tlsVerification: env.WAPI_ALLOW_INSECURE_TLS !== "1" });
    const directory = fileURLToPath(new URL("../test-results/lab-validation/", import.meta.url));
    await assertLockRoot(directory);
    await fs.mkdir(directory, { recursive: true });
    await assertLockRoot(directory);
    const filename = path.join(directory, `disposition-${Date.now()}-${process.pid}-${Math.random().toString(36).slice(2)}.json`);
    const handle = await fs.open(filename, "wx", 0o600);
    try { await handle.writeFile(JSON.stringify(result, null, 2)); } finally { await handle.close(); }
    return result;
  });
  console.log(JSON.stringify(report));
  if (report.disposition === "BLOCKED") process.exitCode = 1;
  return report;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url))
  main().catch(error => { console.error(safeCode(error)); process.exitCode = 1; });
