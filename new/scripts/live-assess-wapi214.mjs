import https from "node:https";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { readSnapshot } from "./compare-appliance-snapshot.mjs";
import { loadSources } from "./official-wapi-source.mjs";

export const OBJECTS = Object.freeze(["bfdtemplate", "sharednetwork", "record:host", "authpolicy", "network", "ipv6network", "dtc:lbdn",
  "threatprotection:statistics", "hsm:safenetgroup", "hsm:thalesgroup", "record:dtclbdn", "request"]);
export const MAX_BYTES = 2 * 1024 * 1024;
export const TIMEOUT = 15_000;
const route = object => `/wapi/v2.14/${object}?_schema=1&_schema_version=2`;
const routes = new Set(["", ...OBJECTS].map(route));
export const DATA_PROBES = ["record:a?_max_results=1", "record:a?_max_results=1&_return_as_object=1&_paging=1",
  "record:a?_return_fields=name,ipv4addr,view&_max_results=1"];
for (const probe of DATA_PROBES) routes.add(`/wapi/v2.14/${probe}`);
const token = value => typeof value === "string" && /^[a-zA-Z0-9_.: -]{1,160}$/.test(value);
const record = value => value !== null && typeof value === "object" && !Array.isArray(value);
const keys = value => record(value) ? Object.keys(value).filter(token).sort() : [];
const tokens = value => Array.isArray(value) && value.every(token);

export function config(env) {
  if (env.WAPI_HOST !== "10.113.21.86" || !env.WAPI_USERNAME || !env.WAPI_PASSWORD ||
      (env.WAPI_VERSION && env.WAPI_VERSION !== "v2.14"))
    throw new Error("Require lab WAPI_HOST=10.113.21.86, WAPI_USERNAME, WAPI_PASSWORD and version v2.14.");
  return { host: env.WAPI_HOST, username: env.WAPI_USERNAME, password: env.WAPI_PASSWORD,
    insecure: env.WAPI_ALLOW_INSECURE_TLS === "1" };
}

// Never return headers, request errors, raw bodies, or arbitrary response values.
export function getSchema(settings, object, { request = https.request, timeout = TIMEOUT, maxBytes = MAX_BYTES } = {}) {
  const dataProbe = DATA_PROBES.includes(object);
  if (dataProbe) maxBytes = Math.min(maxBytes, 1024 * 1024);
  const pathname = dataProbe ? `/wapi/v2.14/${object}` : route(object);
  if (!routes.has(pathname) || settings.host !== "10.113.21.86") throw new Error("Outside schema GET allowlist");
  return new Promise(resolve => {
    let req, timer, done = false, httpStatus = null, bytes = 0;
    const finish = (outcome, data) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      resolve({ outcome, httpStatus, bytes, ...(data === undefined ? {} : { data }) });
    };
    timer = setTimeout(() => { finish("timeout"); req?.destroy(); }, timeout);
    try {
      req = request({ hostname: settings.host, port: 443, path: pathname, method: "GET",
        rejectUnauthorized: !settings.insecure, agent: false,
        headers: { Accept: "application/json", Authorization: `Basic ${Buffer.from(`${settings.username}:${settings.password}`).toString("base64")}` } }, response => {
        httpStatus = response.statusCode ?? null;
        if (httpStatus !== 200 && !dataProbe) { finish("http-error"); response.destroy(); return; }
        const chunks = [];
        response.on("data", chunk => {
          if (done) return;
          bytes += Buffer.byteLength(chunk);
          if (bytes > maxBytes) { finish("response-too-large"); response.destroy(); req.destroy(); return; }
          chunks.push(Buffer.from(chunk));
        });
        response.on("error", () => finish("response-error"));
        response.on("aborted", () => finish("response-aborted"));
        response.on("end", () => {
          if (done) return;
          try {
            const parsed = JSON.parse(Buffer.concat(chunks).toString("utf8"));
            finish(httpStatus === 200 ? "json-ok" : "http-error", dataProbe ? dataSummary(parsed) : parsed);
          }
          catch { finish("invalid-json"); }
        });
      });
      req.on("error", () => finish("network-error"));
      req.end();
    } catch { finish("network-error"); }
  });
}

export function dataSummary(value) {
  return { jsonKind: Array.isArray(value) ? "array" : value === null ? "null" : typeof value,
    ...(Array.isArray(value) ? { count: value.length } :
      record(value) && Array.isArray(value.result) ? { count: value.result.length } : {}),
    // Symbolic server codes only, never Error/text/message or record values.
    ...(record(value) && typeof value.code === "string" && /^[A-Za-z][A-Za-z0-9_.]{0,79}$/.test(value.code)
      ? { errorCode: value.code } : {}) };
}

// Shape follows the local index.html schema-v2 examples. Unknown shapes retain
// key names only, never guessed absence or free-form documentation/defaults.
export function projectSchema(value, depth = 0) {
  if (!record(value) || depth > 12) return { status: "unparsed", keys: keys(value) };
  const output = { status: "parsed", keys: keys(value) };
  for (const key of ["name", "type", "wapi_primitive"]) {
    if (token(value[key]) || tokens(value[key])) output[key] = value[key];
  }
  for (const key of ["is_array", "standard_field", "supports_inline_funccall"])
    if (typeof value[key] === "boolean") output[key] = value[key];
  if (typeof value.supports === "string" && /^[swur]*$/.test(value.supports)) output.supports = value.supports;
  if (typeof value.searchable_by === "string" && /^[=!:~<>]*$/.test(value.searchable_by)) output.searchable_by = value.searchable_by;
  for (const key of ["restrictions", "cloud_additional_restrictions", "enum_values"])
    if (tokens(value[key])) output[key] = value[key];
    else if (Object.hasOwn(value, key)) output[`${key}Status`] = "unparsed";
  for (const key of ["fields", "input_fields", "output_fields"]) {
    if (Array.isArray(value[key])) {
      output[key] = value[key].map(field => projectSchema(field, depth + 1));
      if (output[key].some(field => !field.name || field.status !== "parsed")) output.status = "partial";
    } else if (Object.hasOwn(value, key)) { output[`${key}Status`] = "unparsed"; output.status = "partial"; }
  }
  if (Object.hasOwn(value, "schema")) output.schema = projectSchema(value.schema, depth + 1);
  if (!Object.hasOwn(value, "fields") && depth === 0) output.status = "unparsed";
  return output;
}

export function inventoryDiff(advertised, expected) {
  const actual = [...new Set(advertised)].sort(), wanted = [...new Set(expected)].sort();
  return { advertisedOnly: actual.filter(n => !wanted.includes(n)), sourceOnly: wanted.filter(n => !actual.includes(n)) };
}

export async function assess(settings, { htmlObjects, officialObjects, sourceFields = {}, paginationDocumented = false,
  probe = getSchema, now = () => new Date().toISOString() }) {
  const report = { timestamp: now(), host: settings.host, version: "v2.14",
    tlsVerification: !settings.insecure, scope: "Bounded schema and record-read summaries; not full validation.",
    probes: [], failures: 0 };
  const root = await probe(settings, "");
  const { data, ...rootOutcome } = root;
  const advertised = root.outcome === "json-ok" && record(data) && tokens(data.supported_objects) ? [...new Set(data.supported_objects)].sort() : null;
  const versionConfirmed = data?.requested_version === "2.14";
  report.probes.push({ object: "(root)", ...rootOutcome, schemaStatus: advertised && versionConfirmed ? "parsed" : "unparsed",
    keys: keys(data), versionConfirmed });
  if (!advertised || !versionConfirmed) report.failures++;
  report.inventory = advertised ? { advertised, counts: { advertised: advertised.length, html: htmlObjects.length, official: officialObjects.length },
    versusHtml: inventoryDiff(advertised, htmlObjects), versusOfficial: inventoryDiff(advertised, officialObjects) } : { status: "unparsed" };
  for (const object of OBJECTS) {
    // Unadvertised is evidence, not a failed request. Never infer endpoint absence.
    if (advertised && !advertised.includes(object)) {
      report.probes.push({ object, outcome: "skipped-unadvertised", failure: false,
        interpretation: "Not advertised; lifecycle removal not confirmed." }); continue;
    }
    const { data: schema, ...outcome } = await probe(settings, object);
    const projection = outcome.outcome === "json-ok" ? projectSchema(schema) : null;
    const fieldNames = projection?.fields?.map(f => f.name);
    const recognized = projection?.status === "parsed" && schema.type === object && Array.isArray(fieldNames);
    const failure = outcome.outcome !== "json-ok" || !recognized;
    if (failure) report.failures++;
    report.probes.push({ object, ...outcome, failure, ...(projection ? { schema: projection,
      sourceFieldExistence: Object.fromEntries((sourceFields[object] || []).map(name => [name,
        recognized ? fieldNames.includes(name) ? "present" : "absent" : "unknown-unparsed"])) } : {}) });
  }
  for (const object of DATA_PROBES) {
    if (object.includes("_paging") && !paginationDocumented) {
      report.probes.push({ object, outcome: "skipped-pagination-not-documented", failure: false }); continue;
    }
    const result = await probe(settings, object);
    const failure = result.outcome !== "json-ok";
    if (failure) report.failures++;
    report.probes.push({ object, ...result, failure });
  }
  report.counts = { attempted: report.probes.filter(p => !p.outcome.startsWith("skipped")).length,
    skipped: report.probes.filter(p => p.outcome.startsWith("skipped")).length, failures: report.failures };
  return report;
}

async function main() {
  const settings = config(process.env);
  if (settings.insecure) console.warn("Warning: TLS certificate verification disabled explicitly for scoped lab schema evidence.");
  const root = fileURLToPath(new URL("../../", import.meta.url));
  const snapshot = await readSnapshot(path.join(root, "current/10.113.21.86/wapidoc"));
  const official = await loadSources();
  const index = await fs.readFile(path.join(root, "current/10.113.21.86/wapidoc/index.html"), "utf8");
  const report = await assess(settings, { htmlObjects: Object.keys(snapshot.objects),
    paginationDocumented: ["_paging", "_return_as_object", "_max_results"].every(arg => index.includes(`<strong>${arg}</strong>`)),
    officialObjects: official.sources.flatMap(source => source.index.objects),
    sourceFields: Object.fromEntries(OBJECTS.map(object => [object,
      Object.keys(snapshot.objects[object]?.fields || {}).filter(n => n.startsWith("fields:")).map(n => n.slice(7))])) });
  const output = path.join(root, "new/test-results/live-wapi214/result.json");
  await fs.mkdir(path.dirname(output), { recursive: true });
  await fs.writeFile(output, `${JSON.stringify(report, null, 2)}\n`);
  console.log(`Schema evidence written; failures: ${report.failures}. Not full validation.`);
  if (report.failures) process.exitCode = 1;
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url))
  main().catch(() => { console.error("Schema assessment failed; check lab environment and local source availability. No response or credentials logged."); process.exitCode = 1; });
