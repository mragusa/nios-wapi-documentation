import fs from "node:fs/promises";
import https from "node:https";
import { createHash, randomUUID } from "node:crypto";
import { fileURLToPath } from "node:url";
import { createTransport } from "./live-validate-lab.mjs";
import { config as labConfig } from "./live-assess-wapi214.mjs";

export const SNAPSHOT_SHA = "82e5b96bcdf9bbd2ef659db96394772132ada9ff57f7e91f0f0aedf9fc13b998";
const ROOT = new URL("../test-results/lab-validation/", import.meta.url);
const SOURCE = new URL("cp-live214-expanded-root-inventory.json", ROOT);
const HOST = "10.113.21.86";
const ID = /^[a-z0-9_]+(?::[a-z0-9_]+)*$/;
const denied = id => /threatprotection|restart/i.test(id);
const record = v => v !== null && typeof v === "object" && !Array.isArray(v);
const hash = v => createHash("sha256").update(v).digest("hex");
const reject = () => { throw Error("validation-rejected"); };
const sealedPlans = new WeakSet();

// Validate every entry before selecting a batch. The seal binds the entire
// provenance and disposition inventory, not a caller-supplied list of routes.
export function plan(bytes, { offset = 0, limit = 16 } = {}) {
  if (!Number.isSafeInteger(offset) || offset < 0 || !Number.isInteger(limit) || limit < 1 || limit > 32) reject();
  if (hash(bytes) !== SNAPSHOT_SHA) reject();
  let root;
  try { root = JSON.parse(bytes); } catch { reject(); }
  if (!record(root) || root.target !== HOST || root.wapiVersion !== "2.14" ||
      root.source !== "authenticated-root-schema-GET" || root.httpStatus !== 200 ||
      root.mutations !== 0 || !Array.isArray(root.objects) || !root.objects.length ||
      root.objects.length > 512) reject();
  const seen = new Set(), allowed = [];
  for (const item of root.objects) {
    if (!record(item) || typeof item.object !== "string" || item.object.length > 160 ||
        !ID.test(item.object) || seen.has(item.object) ||
        !["explicitly-blocked-no-probes", "unreviewed-no-object-execution"].includes(item.disposition) ||
        item.fieldCoverage !== "not-probed") reject();
    seen.add(item.object);
    if (item.disposition !== "explicitly-blocked-no-probes" && !denied(item.object)) allowed.push(item.object);
  }
  allowed.sort();
  if (offset > allowed.length) reject();
  const batch = Object.freeze({ snapshotSHA: SNAPSHOT_SHA, offset, limit, inventoryCount: seen.size,
    allowedCount: allowed.length, excludedCount: seen.size - allowed.length,
    objects: Object.freeze(allowed.slice(offset, offset + limit)) });
  sealedPlans.add(batch);
  return batch;
}

const TYPES = new Set(["string", "bool", "boolean", "int", "integer", "uint", "long", "float",
  "double", "enum", "object", "struct", "reference", "list", "array", "date", "datetime",
  "timestamp", "ipv4addr", "ipv6addr", "address", "unsigned", "bytes"]);
function types(value) {
  const values = typeof value === "string" ? [value] : value;
  return Array.isArray(values) && values.length <= 32 && values.every(v => TYPES.has(v))
    ? { status: "observed", names: [...new Set(values)] } : { status: "unknown" };
}

// Top-level descriptors only: never copy defaults, descriptions, nested fields,
// function metadata, configuration values, or arbitrary type strings.
export function project(value, object) {
  if (!record(value) || value.type !== object || !Array.isArray(value.fields) ||
      value.fields.length > 8192) reject();
  const seen = new Set();
  const fields = value.fields.map(field => {
    if (!record(field) || typeof field.name !== "string" ||
        !/^[a-zA-Z_][a-zA-Z0-9_]{0,159}$/.test(field.name) || seen.has(field.name)) reject();
    seen.add(field.name);
    const out = { name: field.name, type: types(field.type),
      supports: typeof field.supports === "string" && /^[rwus]{0,4}$/.test(field.supports)
        ? { status: "observed", names: [...new Set(field.supports)] } : { status: "unknown" },
      searchOperators: typeof field.searchable_by === "string" && /^[=!:~<>]{0,16}$/.test(field.searchable_by)
        ? { status: "observed", names: [...new Set(field.searchable_by)] } : { status: "unknown" } };
    if (Object.hasOwn(field, "enum_values")) {
      if (!Array.isArray(field.enum_values) || field.enum_values.length > 4096 ||
          !field.enum_values.every(v => typeof v === "string" && v.length <= 1024)) reject();
      out.enum = { count: field.enum_values.length, sha256: hash(JSON.stringify(field.enum_values)) };
    }
    return out;
  });
  return { scope: "top-level-schema-metadata-only-not-field-behavior", fieldCount: fields.length, fields };
}

export function settings(env) {
  if (env.WAPI_ALLOW_INSECURE_TLS !== undefined && !["0", "1"].includes(env.WAPI_ALLOW_INSECURE_TLS)) reject();
  const cfg = labConfig(env);
  if ([cfg.username, cfg.password].some(v => typeof v !== "string" || /[\x00-\x1f\x7f]/.test(v))) reject();
  return cfg;
}

// No method/body parameter is exposed. Even the injected request receives only
// a fixed HTTPS host/port and GET. The reused transport bounds time and bytes.
export function schemaReader(cfg, batch, request = https.request) {
  if (cfg.host !== HOST || typeof cfg.insecure !== "boolean" || !sealedPlans.has(batch)) reject();
  const routes = new Set(batch.objects.map(object => {
    if (!ID.test(object) || denied(object)) reject();
    return `/wapi/v2.14/${object}?_schema=1&_schema_version=2`;
  }));
  const transport = createTransport({ host: HOST, username: cfg.username, password: cfg.password,
    allowInsecureTls: cfg.insecure }, (options, callback) => {
    if (!routes.has(options.path) || options.method !== "GET") reject();
    return request({ ...options, hostname: HOST, port: 443, method: "GET", agent: false }, callback);
  });
  return route => {
    if (!routes.has(route)) reject();
    return transport(route, "GET");
  };
}

export async function runBatch({ bytes, offset = 0, limit = 16, cfg, read, now = () => new Date().toISOString() }) {
  const batch = plan(bytes, { offset, limit });
  if (cfg?.host !== HOST || typeof cfg.insecure !== "boolean") reject();
  const get = read ?? schemaReader(cfg, batch);
  const report = { timestamp: now(), target: HOST, wapiVersion: "2.14",
    tlsVerification: !cfg.insecure, tlsException: cfg.insecure ? "explicit-target-only" : "none",
    snapshotSHA: batch.snapshotSHA, offset, limit, requested: batch.objects.length, completed: 0,
    scope: "top-level-schema-metadata-only-not-field-behavior", mutations: 0,
    outcome: "complete", objects: [] };
  for (const object of batch.objects) {
    let result, metadata, outcome = "schema-observed", httpStatus = null;
    try {
      result = await get(`/wapi/v2.14/${object}?_schema=1&_schema_version=2`);
      httpStatus = Number.isInteger(result?.statusCode) && result.statusCode >= 100 && result.statusCode <= 599
        ? result.statusCode : null;
      if (httpStatus !== 200) outcome = "http-error";
      else if (typeof result.body !== "string" || Buffer.byteLength(result.body) > 1048576) outcome = "response-rejected";
      else {
        let parsed;
        try { parsed = JSON.parse(result.body); } catch { outcome = "invalid-json"; }
        if (outcome === "schema-observed") {
          try { metadata = project(parsed, object); } catch { outcome = "metadata-rejected"; }
        }
      }
    } catch (error) {
      const codes = { TIMEOUT: "timeout", RESPONSE_TOO_LARGE: "response-too-large",
        NETWORK_ERROR: "network-error", RESPONSE_ABORTED: "response-aborted" };
      outcome = Object.hasOwn(codes, error?.code) ? codes[error.code] : "request-failed";
    }
    report.objects.push({ object, httpStatus, outcome, ...(metadata ? { metadata } : {}) });
    if (outcome !== "schema-observed") { report.outcome = "blocked"; break; }
    report.completed++;
  }
  report.attempted = report.objects.length;
  return report;
}

export function parseArgs(args) {
  const result = { run: false, offset: 0, limit: 16 }, seen = new Set();
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (seen.has(arg)) reject();
    seen.add(arg);
    if (arg === "--run") result.run = true;
    else if (arg === "--offset" || arg === "--limit") {
      if (!/^(0|[1-9][0-9]*)$/.test(args[i + 1] ?? "")) reject();
      result[arg.slice(2)] = Number(args[++i]);
    } else reject();
  }
  return result;
}

export async function main(args = process.argv.slice(2), env = process.env) {
  const options = parseArgs(args), bytes = await fs.readFile(SOURCE);
  const batch = plan(bytes, options);
  if (!options.run) {
    console.log(JSON.stringify({ outcome: "dry-run", requested: batch.objects.length,
      offset: batch.offset, limit: batch.limit, excluded: batch.excludedCount, snapshotSHA: SNAPSHOT_SHA }));
    return;
  }
  const cfg = settings(env);
  // Reserve exclusive evidence storage before the first request; no overwrite.
  const output = new URL(`schema-inventory-${Date.now()}-${randomUUID()}.json`, ROOT);
  const handle = await fs.open(output, "wx", 0o600);
  try {
    const report = await runBatch({ bytes, ...options, cfg });
    await handle.writeFile(`${JSON.stringify(report, null, 2)}\n`);
    console.log(JSON.stringify({ outcome: report.outcome, requested: report.requested,
      attempted: report.attempted, completed: report.completed }));
    if (report.outcome !== "complete") process.exitCode = 1;
  } finally { await handle.close(); }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch(() => { console.log(JSON.stringify({ outcome: "blocked", code: "validation-or-storage-rejected" })); process.exitCode = 1; });
}
