import https from "node:https";
import { readFile, lstat } from "node:fs/promises";
import { createArtifactStore } from "./lab-artifact-store.mjs";
import { withLabWriterLock, assertLockRoot } from "./lab-writer-lock.mjs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const HOST = "10.113.21.86";
export const VERSION = "v2.14";
export const OUTPUT = fileURLToPath(new URL("../test-results/live-lab/", import.meta.url));
const TYPES = ["view", "zone_auth", "record:a", "record:host", "zone_rp", "record:rpz:cname", "allrpzrecords"];
const COPY_TYPES = ["view", "zone_auth", "record:a", "record:aaaa", "record:cname"];
const RPZ_COPY_TYPES = ["view", "zone_rp", "record:rpz:cname", "record:rpz:a"];
const SCENARIOS = ["standard", "authoritative-copy", "rpz-copy"];
const HOST_FIELDS = "name,view,comment,disable,ipv4addrs.ipv4addr,ipv4addrs.configure_for_dhcp,ipv6addrs.ipv6addr,ipv6addrs.configure_for_dhcp";
const MAX = 16;
const newRunId = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
const validStatus = (s) => Number.isInteger(s) && s >= 100 && s <= 599;
const validText = (s) => typeof s === "string" && s.length > 0 && s.length <= 256 &&
  !/[\u0000-\u001f\u007f]/.test(s);
const fail = (code) => { throw Object.assign(new Error(code), { code }); };
const safe = (error) => /^[A-Z_]+$/.test(error?.code || "") ? error.code : "VALIDATION_FAILED";
const fields = (type) => type === "zone_rp" ? "fqdn,view,comment,disable,rpz_policy,rpz_type" :
  type === "record:host" ? HOST_FIELDS :
  type === "zone_auth" ? "fqdn,view,comment,disable" :
  type === "record:rpz:a" ? "name,view,comment,ipv4addr,rp_zone" :
  type === "record:a" ? "name,view,comment,ipv4addr" :
  type === "record:aaaa" ? "name,view,comment,ipv6addr" :
  type === "record:cname" ? "name,view,comment,canonical" : "name,view,comment,canonical,rp_zone";
const query = (values) => Object.entries(values).map(([k, v]) =>
  `${encodeURIComponent(k)}=${encodeURIComponent(v)}`).join("&");
function copyErrorSummary(body) {
  const summary = { format: "opaque", knownFieldsMentioned: [], reasonHints: [] };
  if (typeof body !== "string" || Buffer.byteLength(body) > 1048576) return summary;
  let value;
  try { value = JSON.parse(body); } catch { /* Never persist arbitrary response text. */ }
  let text = body;
  if (value && typeof value === "object" && !Array.isArray(value)) {
    summary.format = "json-object";
    const code = value.code;
    if (typeof code === "string" && /^[A-Za-z0-9_.:-]{1,96}$/.test(code))
      summary.safeCode = code;
    text = ["Error", "text"].map(key => typeof value[key] === "string" ? value[key] : "").join(" ");
  }
  summary.knownFieldsMentioned = [
    "select_records", "destination_zone", "dest_view", "dest_zone", "clear_destination_first", "replace_existing_records"
  ].filter(field => new RegExp(`\\b${field}\\b`, "i").test(text));
  const hints = {
    reference: /\b(?:reference|references|_ref)\b/i,
    object: /\bobjects?\b/i, zone: /\bzones?\b/i, fqdn: /\bfqdn\b/i,
    zoneView: /\b(?:zoneview|zone_view|zone view)\b/i, view: /\bviews?\b/i,
    not_found: /\b(?:not found|does not exist|unknown object)\b/i,
    invalid: /\binvalid\b/i, expected: /\bexpected\b/i, required: /\brequired\b/i,
    string: /\bstrings?\b/i, array: /\barrays?\b/i, list: /\blists?\b/i,
    not_supported: /\b(?:not supported|unsupported)\b/i,
    duplicate: /\b(?:duplicate|already exists)\b/i,
    primary: /\bprimary\b/i, member: /\bmembers?\b/i, license: /\blicen[cs](?:e|ed|ing)\b/i
  };
  summary.reasonHints = Object.entries(hints).filter(([, pattern]) => pattern.test(text)).map(([hint]) => hint);
  return summary;
}
export function expectedSubset(actual, expected) {
  if (Array.isArray(expected)) return Array.isArray(actual) && actual.length === expected.length &&
    expected.every((item, index) => expectedSubset(actual[index], item));
  if (expected !== null && typeof expected === "object")
    return actual !== null && typeof actual === "object" && !Array.isArray(actual) &&
      Object.entries(expected).every(([key, value]) => expectedSubset(actual[key], value));
  return actual === expected;
}

export function createTransport(config, request = https.request) {
  return (route, method = "GET", data) => new Promise((resolve, reject) => {
    let req, settled = false;
    const finish = (error, value) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      error ? reject(error) : resolve(value);
    };
    const abort = (code) => {
      finish(Object.assign(new Error(code), { code }));
      req?.destroy();
    };
    const timer = setTimeout(() => abort("TIMEOUT"), 15000);
    try {
      const body = data === undefined ? undefined : JSON.stringify(data);
      req = request({ hostname: config.host, path: route, method,
        rejectUnauthorized: !config.allowInsecureTls,
        headers: { Accept: "application/json", "Content-Type": "application/json",
          ...(body === undefined ? {} : { "Content-Length": Buffer.byteLength(body) }),
          Authorization: `Basic ${Buffer.from(`${config.username}:${config.password}`).toString("base64")}` }
      }, (res) => {
        let bytes = 0;
        const chunks = [];
        res.on("data", (chunk) => {
          bytes += Buffer.byteLength(chunk);
          if (bytes > 1048576) { abort("RESPONSE_TOO_LARGE"); res.destroy(); }
          else chunks.push(Buffer.from(chunk));
        });
        res.on("error", () => abort("NETWORK_ERROR"));
        res.on("aborted", () => abort("RESPONSE_ABORTED"));
        res.on("end", () => finish(null, {
          statusCode: res.statusCode, body: Buffer.concat(chunks).toString("utf8")
        }));
      });
      req.on("error", () => abort("NETWORK_ERROR"));
      req.end(body);
    } catch { abort("NETWORK_ERROR"); }
  });
}

export function context(runId) {
  if (!/^[a-z0-9]{8,32}$/.test(runId)) fail("INVALID_RUN_ID");
  return { runId, version: VERSION, target: "disposable-lab",
    owner: `wapi-lab-owner:${runId}`, entries: [] };
}

// Shared with read-only disposition audits; validation never contacts the appliance.
export function validateManifest(m) {
  const expected = context(m?.runId);
  const profile = m.profile ?? "standard";
  if (!["standard", "canary"].includes(profile)) fail("INVALID_PROFILE");
  const scenario = m.scenario ?? "standard";
  if (m.canaryCase !== undefined && (!["srv", "srv-selection-fields", "caa", "aaaa-ttl", "mx-exchanger"].includes(m.canaryCase) || profile !== "canary" || scenario !== "standard"))
    fail("INVALID_CANARY_CASE");
  if (profile === "canary" && scenario !== "standard") fail("INVALID_PROFILE");
  if (!SCENARIOS.includes(scenario)) fail("INVALID_SCENARIO");
  if (m.version !== VERSION || m.target !== expected.target || m.owner !== expected.owner ||
      !validText(m.view) || !Array.isArray(m.entries) || m.entries.length > (scenario === "standard" ? 6 : 7))
    fail("INVALID_MANIFEST");
  const auth = `wapi-qa-${m.runId}.invalid`, rpz = `wapi-rpz-${m.runId}.invalid`;
  const src = `wapi-copy-src-${m.runId}.invalid`, dst = `wapi-copy-dst-${m.runId}.invalid`;
  const rpSrc = `wapi-rpz-copy-src-${m.runId}.invalid`, rpDst = `wapi-rpz-copy-dst-${m.runId}.invalid`;
  const rpIdentities = [`zone_rp|${rpSrc}`, `zone_rp|${rpDst}`,
    `record:rpz:cname|alpha.${rpSrc}`, `record:rpz:a|beta.${rpSrc}`,
    `record:rpz:cname|keep.${rpDst}`, `record:rpz:cname|alpha.${rpDst}`, `record:rpz:a|beta.${rpDst}`];
  const identities = new Set(m.canaryCase === "mx-exchanger" ? [`zone_auth|${auth}`, `record:a|alpha.${auth}`, `record:a|beta.${auth}`, `record:mx|delta.${auth}`] : m.canaryCase === "aaaa-ttl" ? [`zone_auth|${auth}`, `record:aaaa|beta.${auth}`] : m.canaryCase === "caa" ? [`zone_auth|${auth}`, `record:caa|owner-policy.${auth}`] : ["srv", "srv-selection-fields"].includes(m.canaryCase) ? [`zone_auth|${auth}`, `record:a|alpha.${auth}`, `record:srv|_wapi._tcp.service.${auth}`] : profile === "canary" ? [`zone_auth|${auth}`, `record:a|alpha.${auth}`, `record:aaaa|beta.${auth}`, `record:cname|gamma.${auth}`, `record:mx|delta.${auth}`, `record:txt|epsilon.${auth}`] : scenario === "rpz-copy" ? rpIdentities : scenario === "authoritative-copy" ? [
    `zone_auth|${src}`, `zone_auth|${dst}`, `record:a|alpha.${src}`,
    `record:aaaa|beta.${src}`, `record:cname|keep.${dst}`,
    `record:a|alpha.${dst}`, `record:aaaa|beta.${dst}`
  ] : [`zone_auth|${auth}`, `zone_rp|${rpz}`,
    `record:a|alpha.${auth}`, `record:a|beta.${auth}`, `record:host|host.${auth}`,
    `record:rpz:cname|trigger.${rpz}`]);
  for (const e of m.entries) {
    if (e.unresolved !== undefined && e.unresolved !== true) fail("INVALID_MANIFEST");
    if (!identities.delete(`${e.type}|${e.name}`) ||
        (e.ref !== undefined && !validRef(e.type, e.ref))) fail("INVALID_MANIFEST");
  }
}
function validRef(type, ref) {
  return typeof ref === "string" && ref.startsWith(`${type}/`) &&
    /^[A-Za-z0-9_:./%-]+$/.test(ref) && !ref.includes("..") && !ref.includes("%");
}

export function preflightLab(env, mode, transport) {
  if (env.WAPI_HOST !== HOST) fail("HOST_NOT_ALLOWLISTED");
  if (env.WAPI_VERSION && env.WAPI_VERSION !== VERSION) fail("VERSION_NOT_ALLOWLISTED");
  if (!["dry-run", "run", "recover"].includes(mode)) fail("INVALID_MODE");
  if (mode === "dry-run") return;
  if (env.WAPI_LAB_MUTATION !== "1") fail("MUTATION_OPT_IN_REQUIRED");
  if (!transport && (!env.WAPI_USERNAME || !env.WAPI_PASSWORD)) fail("CREDENTIALS_REQUIRED");
}

// Direct callers retain their own coordination responsibility.
export async function runLab({ env = process.env, transport, runId = newRunId(),
  mode = "dry-run", scenario = "standard", profile, canaryCase, transportKind, manifest, persist = async () => {} } = {}) {
  if (transportKind !== undefined && !["python", "go", "rust", "curl", "bash"].includes(transportKind)) fail("INVALID_TRANSPORT");
  if (transportKind !== undefined && transport !== undefined) fail("TRANSPORT_CONFLICT");
  if (canaryCase !== undefined && !["srv", "srv-selection-fields", "caa", "aaaa-ttl", "mx-exchanger"].includes(canaryCase)) fail("INVALID_CANARY_CASE");
  if (mode === "recover" && canaryCase !== undefined && canaryCase !== manifest?.canaryCase)
    fail("CANARY_CASE_MISMATCH");
  if (mode === "recover") canaryCase = manifest?.canaryCase;
  if (mode === "recover" && profile !== undefined && profile !== (manifest?.profile ?? "standard"))
    fail("PROFILE_MISMATCH");
  profile = mode === "recover" ? manifest?.profile ?? "standard" : profile ?? "standard";
  if (!["standard", "canary"].includes(profile) || (profile === "canary" && scenario !== "standard"))
    fail("INVALID_PROFILE");
  if (mode === "recover") scenario = manifest?.scenario ?? "standard";
  if (!SCENARIOS.includes(scenario)) fail("INVALID_SCENARIO");
  if (canaryCase !== undefined && (!["srv", "srv-selection-fields", "caa", "aaaa-ttl", "mx-exchanger"].includes(canaryCase) || profile !== "canary" || scenario !== "standard"))
    fail("INVALID_CANARY_CASE");
  if (transportKind !== undefined && (profile !== "canary" ||
      !(canaryCase === "caa" || (["python", "go", "rust", "curl", "bash"].includes(transportKind) && canaryCase === "srv")) || scenario !== "standard"))
    fail("INVALID_TRANSPORT");
  const result = { status: "dry-run", scope: "owned record CRUD and regex only; no DNS enforcement",
    checks: [], cleanup: "not-needed", tlsVerification: env.WAPI_ALLOW_INSECURE_TLS !== "1",
    audit: [], plan: [
      { object: "zone_auth", methods: ["POST", "GET", "DELETE"], count: 1 },
      { object: "record:a", methods: ["POST", "GET", "PUT", "DELETE"], count: 2 },
      { object: "record:host", methods: ["POST", "GET", "PUT", "DELETE"], count: 1 },
      { object: "zone_rp", methods: ["POST", "GET", "DELETE"], count: 1 },
      { object: "record:rpz:cname", methods: ["POST", "GET", "PUT", "DELETE"], count: 1 },
      { object: "allrpzrecords", methods: ["GET"], count: 1 }
    ] };
  if (scenario !== "standard") {
    result.scope = "disabled owned authoritative fixtures; copy selection experiment only";
    result.copyObservations = [];
    result.plan = {
      objects: [{ object: "zone_auth", count: 2 }, { object: "record:a", count: 2 },
        { object: "record:aaaa", count: 2 }, { object: "record:cname", count: 1 }],
      maximumLiveObjects: 7, maximumManifestEntries: 7,
      validationRequestCap: 128, cleanupRequestCap: 32,
      selectCases: ["A", ["A"], ["A", "AAAA"]],
      clear_destination_first: false, replace_existing_records: false
    };
  }
  if (scenario === "rpz-copy") {
    result.scope = "disabled owned RPZ fixtures; same-view copy selection experiment only";
    result.plan.objects = [{ object: "zone_rp", count: 2 }, { object: "record:rpz:cname", count: 3 },
      { object: "record:rpz:a", count: 2 }];
    result.plan.selectCases = ["SubstituteCName", ["SubstituteCName"], ["SubstituteCName", "SubstituteARecord"]];
    result.plan.destinationRepresentation = { dest_view: "current-view-name", dest_zone: "owned-zone-fqdn", sameViewOnly: true };
  }
  result.profile = profile;
  if (profile === "canary") {
    result.scope = "one disabled owned .invalid authoritative zone, one A, one AAAA, one CNAME, one MX and one TXT record only";
    result.plan = [
      { object: "zone_auth", methods: ["POST", "GET", "DELETE"], count: 1 },
      { object: "record:a", methods: ["POST", "GET", "PUT", "DELETE"], count: 1 },
      { object: "record:aaaa", methods: ["POST", "GET", "PUT", "DELETE"], count: 1 },
      { object: "record:cname", methods: ["POST", "GET", "PUT", "DELETE"], count: 1 },
      { object: "record:mx", methods: ["POST", "GET", "PUT", "DELETE"], count: 1 },
      { object: "record:txt", methods: ["POST", "GET", "PUT", "DELETE"], count: 1 }
    ];
  }
  if (["srv", "srv-selection-fields"].includes(canaryCase)) {
    result.canaryCase = canaryCase;
    result.scope = canaryCase === "srv-selection-fields" ? "one disabled owned .invalid authoritative zone, one A and one SRV; stored API readback only, not DNS selection/distribution or service availability" : "one disabled owned .invalid authoritative zone, one A and one SRV record only";
    result.plan = [
      { object: "zone_auth", methods: ["POST", "GET", "DELETE"], count: 1 },
      { object: "record:a", methods: ["POST", "GET", "DELETE"], count: 1 },
      { object: "record:srv", methods: ["POST", "GET", "PUT", "DELETE"], count: 1 }
    ];
  }
  if (canaryCase === "caa") {
    result.canaryCase = canaryCase;
    result.scope = "one disabled owned .invalid authoritative zone and one disabled CAA record; create/read/delete only";
    result.plan = [
      { object: "zone_auth", methods: ["POST", "GET", "DELETE"], count: 1 },
      { object: "record:caa", methods: ["POST", "GET", "DELETE"], count: 1 }
    ];
  }
  if (canaryCase === "aaaa-ttl") {
    result.canaryCase = canaryCase;
    result.scope = "one disabled owned .invalid authoritative zone and one AAAA record; paired TTL/use_ttl stored-value readback only";
    result.plan = [
      { object: "zone_auth", methods: ["POST", "GET", "DELETE"], count: 1 },
      { object: "record:aaaa", methods: ["POST", "GET", "PUT", "DELETE"], count: 1 }
    ];
  }
  if (canaryCase === "mx-exchanger") {
    result.canaryCase = canaryCase;
    result.scope = "one disabled owned .invalid authoritative zone, two fixture A targets and one MX; exchanger stored-value readback only, no DNS or mail delivery/selection claim";
    result.plan = [
      { object: "zone_auth", methods: ["POST", "GET", "DELETE"], count: 1 },
      { object: "record:a", methods: ["POST", "GET", "DELETE"], count: 2 },
      { object: "record:mx", methods: ["POST", "GET", "PUT", "DELETE"], count: 1 }
    ];
  }
  if (transportKind !== undefined) result.transport = transportKind;
  preflightLab(env, mode, transport);
  if (mode === "dry-run") return result;
  let closeTransport;
  try {
  if (!transport && transportKind === undefined) {
    transport = createTransport({ host: HOST, username: env.WAPI_USERNAME,
      password: env.WAPI_PASSWORD, allowInsecureTls: env.WAPI_ALLOW_INSECURE_TLS === "1" });
  }
  const m = mode === "recover" ? manifest : context(runId);
  if (mode !== "recover" && profile !== "standard") m.profile = profile;
  if (mode !== "recover" && canaryCase !== undefined) m.canaryCase = canaryCase;
  if (mode !== "recover" && scenario !== "standard") m.scenario = scenario;
  if (mode === "recover") validateManifest(m);
  if (transportKind === "python") {
    const { createPythonTransport } = await import("./live-lab-python-transport.mjs");
    transport = createPythonTransport({ env, mode, runId: m.runId,
      view: mode === "recover" ? m.view : env.WAPI_LAB_VIEW || "default",
      ...(m.canaryCase === "srv" ? { canaryCase: m.canaryCase } : {}) });
  }
  if (transportKind === "go") {
    const { createGoTransport } = await import("./live-lab-go-transport.mjs");
    const resource = await createGoTransport({ env, mode, runId: m.runId,
      view: mode === "recover" ? m.view : env.WAPI_LAB_VIEW || "default",
      ...(m.canaryCase === "srv" ? { canaryCase: m.canaryCase } : {}) });
    closeTransport = resource.close;
    transport = resource.transport;
  }
  if (transportKind === "rust") {
    const { createRustTransport } = await import("./live-lab-rust-transport.mjs");
    const resource = await createRustTransport({ env, mode, runId: m.runId,
      view: mode === "recover" ? m.view : env.WAPI_LAB_VIEW || "default",
      ...(m.canaryCase === "srv" ? { canaryCase: m.canaryCase } : {}) });
    closeTransport = resource.close;
    transport = resource.transport;
  }
  if (transportKind === "curl" || transportKind === "bash") {
    const { createCurlTransport } = await import("./live-lab-curl-transport.mjs");
    const resource = await createCurlTransport({ env, mode, runId: m.runId,
      view: mode === "recover" ? m.view : env.WAPI_LAB_VIEW || "default", language: transportKind,
      ...(m.canaryCase === "srv" ? { canaryCase: m.canaryCase } : {}) });
    closeTransport = resource.close;
    transport = resource.transport;
  }
  const recoveryAuthority = new Set(mode === "recover" ? m.entries : []);
  let phase = "validation", phaseCount = 0;
  async function request(route, object, method, data, operation) {
    // Separate cleanup reserve: validation cannot consume cleanup's 32 requests.
    if (phaseCount >= (phase === "cleanup" ? 32 : scenario === "standard" ? 64 : 128)) fail("REQUEST_BUDGET_EXCEEDED");
    phaseCount++;
    const audit = { object, method, phase, operation, status: null };
    result.audit.push(audit);
    try {
      const r = await transport(route, method, data);
      if (!validStatus(r.statusCode)) fail("INVALID_HTTP_STATUS");
      audit.status = r.statusCode;
      if (r.statusCode < 200 || r.statusCode > 299) audit.error = "HTTP_ERROR";
      return r;
    } catch (error) { audit.error = safe(error); throw error; }
  }
  const projection = type => canaryCase === "aaaa-ttl" && type === "record:aaaa" ?
    "name,view,comment,ipv6addr,ttl,use_ttl" : profile === "canary" && type === "record:mx" ?
    "name,view,comment,mail_exchanger,preference" : profile === "canary" && type === "record:txt" ?
      "name,view,comment,text" : profile === "canary" && ["srv", "srv-selection-fields"].includes(canaryCase) && type === "record:srv" ?
        "name,view,comment,target,port,priority,weight" : profile === "canary" && canaryCase === "caa" && type === "record:caa" ?
          "name,view,comment,disable,ca_flag,ca_tag,ca_value" : fields(type);
  async function call(type, method = "GET", params = {}, data, ref) {
    if ((![...TYPES, ...COPY_TYPES, ...RPZ_COPY_TYPES].includes(type) &&
        !(profile === "canary" && ["record:mx", "record:txt"].includes(type)) &&
        !(profile === "canary" && ["srv", "srv-selection-fields"].includes(canaryCase) && type === "record:srv") &&
        !(profile === "canary" && canaryCase === "caa" && type === "record:caa")) || !["GET", "POST", "PUT", "DELETE"].includes(method) ||
        (type === "record:caa" && method === "PUT") ||
        (["view", "allrpzrecords"].includes(type) && (method !== "GET" || ref)) ||
        (ref && !validRef(type, ref))) fail("ROUTE_NOT_ALLOWED");
    const route = `/wapi/${VERSION}/${ref || type}?${query(params)}`;
    const r = await request(route, type, method, data,
      ref ? "owned-reference" : method === "POST" ? "create-owned" : "collection");
    if (typeof r.body !== "string" || Buffer.byteLength(r.body) > 1048576) fail("INVALID_RESPONSE");
    return r;
  }
  function decode(r) {
    if (!validStatus(r.statusCode)) fail("INVALID_HTTP_STATUS");
    if (typeof r.body !== "string" || Buffer.byteLength(r.body) > 1048576) fail("INVALID_RESPONSE");
    if (r.statusCode < 200 || r.statusCode > 299) {
      // Inspect only bounded internal text; never retain or print appliance bodies.
      const prerequisite = /(?:primary|member|recursion|licen[cs]e)/i.test(r.body) &&
        /(?:required|requires|missing|not configured|not licensed|at least one|must|no primary)/i.test(r.body);
      throw Object.assign(new Error("HTTP_ERROR"), { code: "HTTP_ERROR",
        prerequisite, status: r.statusCode });
    }
    try { return JSON.parse(r.body); } catch { fail("INVALID_JSON"); }
  }
  async function list(type, params) {
    const value = decode(await call(type, "GET", { ...params, _max_results: MAX,
      _return_fields: type === "allrpzrecords" ? "name,view,zone,comment,type,record" : projection(type) }));
    if (!Array.isArray(value) || value.length >= MAX) fail("INVALID_OR_TRUNCATED_COLLECTION");
    return value;
  }
  const identity = (e) => ({ [e.type.startsWith("zone_") ? "fqdn" : "name"]: e.name, view: m.view });
  const ownedSearch = (e) => ({ ...identity(e), comment: m.owner });
  function checkOwned(e, value, compareRef = true) {
    const key = e.type.startsWith("zone_") ? "fqdn" : "name";
    if (!value || value[key] !== e.name || value.view !== m.view || value.comment !== m.owner ||
        (compareRef && e.ref && value._ref !== e.ref)) fail("OWNERSHIP_MISMATCH");
    if (!validRef(e.type, value._ref)) fail("INVALID_REFERENCE");
    return value;
  }
  async function readOwned(e) {
    return checkOwned(e, decode(await call(e.type, "GET",
      { _return_fields: projection(e.type) + (profile === "canary" && e.type === "record:a" ? ",ttl,use_ttl" : "") }, undefined, e.ref)));
  }
  async function save() { await persist(m, result); }
  // Persist uncertainty before dispatch; absence alone cannot reconcile a lost response.
  async function mutate(e, action, cleanupAuthority = false) {
    if (profile !== "canary") {
      const value = await action();
      await save();
      return value;
    }
    const previouslyUnresolved = e.unresolved === true;
    e.unresolved = true;
    try { await save(); }
    catch (error) {
      if (!cleanupAuthority) throw error;
      result.cleanup = "failed";
      result.reason = "PERSISTENCE_FAILED";
      result.disposition = "human-reconciliation-required";
    }
    let value;
    try { value = await action(); }
    catch (error) {
      if (error.code === "HTTP_ERROR" && error.status >= 400 && error.status < 500) {
        if (!previouslyUnresolved) delete e.unresolved;
        await save();
      }
      throw error;
    }
    if (!previouslyUnresolved) delete e.unresolved;
    try { await save(); }
    catch (error) { e.unresolved = true; throw error; }
    return value;
  }
  function normalizeRef(type, value, code) {
    const ref = typeof value === "string" ? value :
      value !== null && typeof value === "object" && !Array.isArray(value) ? value._ref : undefined;
    if (!validRef(type, ref)) fail(code);
    return ref;
  }
  async function create(type, name, extra) {
    const e = { type, name };
    if ((await list(type, identity(e))).length) fail("EXISTING_IDENTITY");
    // Persist intent before POST: a lost response must remain recoverable.
    m.entries.push(e);
    await save();
    recoveryAuthority.add(e);
    await mutate(e, async () => {
      const r = await call(type, "POST", {}, { ...identity(e), comment: m.owner, ...extra });
      e.ref = normalizeRef(type, decode(r), "AMBIGUOUS_CREATE");
    });
    const actual = await readOwned(e);
    for (const [key, value] of Object.entries(extra))
      if (!expectedSubset(actual[key], value)) fail("CREATE_MISMATCH");
    return e;
  }
  async function update(e, changes) {
    await readOwned(e);
    await mutate(e, async () => {
      const ref = normalizeRef(e.type, decode(await call(e.type, "PUT", {}, changes, e.ref)), "AMBIGUOUS_UPDATE");
      // A returned reference is not cleanup authority until its identity is verified.
      // Keep the known reference and sticky uncertainty if this verification fails.
      if (profile === "canary" && ref !== e.ref) {
        // A failed verification GET is not a definite rejection of the preceding PUT.
        let value;
        try {
          value = decode(await call(e.type, "GET",
            { _return_fields: projection(e.type) }, undefined, ref));
        } catch { fail("AMBIGUOUS_UPDATE"); }
        checkOwned(e, value, false);
      }
      e.ref = ref;
    });
    const actual = await readOwned(e);
    for (const [k, v] of Object.entries(changes))
      if (!expectedSubset(actual[k], v)) fail("UPDATE_MISMATCH");
  }
  async function hostObservations(e, expected, phase) {
    result.hostShapeObservations ||= [];
    const owned = await readOwned(e);
    if (!expectedSubset(owned, expected)) fail("HOST_CONTENT_MISMATCH");
    function observe(value, projection, method, observationPhase) {
      for (const field of ["ipv4addrs", "ipv6addrs"]) {
        const items = value[field], addressKey = field === "ipv4addrs" ? "ipv4addr" : "ipv6addr";
        if (!Array.isArray(items) || items.length !== 1) fail("HOST_ARRAY_SHAPE_MISMATCH");
        const item = items[0], object = item !== null && typeof item === "object" && !Array.isArray(item);
        if (!object && !validRef(`record:host_${addressKey}`, item)) fail("HOST_ITEM_SHAPE_MISMATCH");
        if (object && ((addressKey in item && item[addressKey] !== expected[field][0][addressKey]) ||
            ("configure_for_dhcp" in item && item.configure_for_dhcp !== false)))
          fail("HOST_CONTENT_MISMATCH");
        result.hostShapeObservations.push({ field, phase: observationPhase, mutation: phase, projection, method,
          itemsRepresentation: object ? "objects" : "reference-strings", arrayLength: 1,
          itemKeys: object ? Object.keys(item).sort().slice(0, 32) : [],
          expectedValuesVerified: object && item[addressKey] === expected[field][0][addressKey],
          DHCPflagsVerified: object && item.configure_for_dhcp === false });
      }
    }
    observe(expected, "request", phase === "create" ? "POST" : "PUT", `${phase}-request`);
    for (const [projection, returnFields] of [
      ["default", undefined], ["explicit", "name,view,comment,ipv4addrs,ipv6addrs"],
      ["nested", HOST_FIELDS]
    ]) {
      const value = decode(await call(e.type, "GET", returnFields ? { _return_fields: returnFields } : {},
        undefined, e.ref));
      if (projection === "default") {
        if (value._ref !== e.ref || value.name !== e.name || value.view !== m.view ||
            !validText(value.uuid)) fail("HOST_BASE_FIELDS_MISMATCH");
      } else checkOwned(e, value);
      if (projection === "nested" && !expectedSubset(value, expected)) fail("HOST_CONTENT_MISMATCH");
      observe(value, projection, "GET", `${projection}-read`);
      // phase identifies the accepted mutation whose projections are observed.
      for (const observation of result.hostShapeObservations.slice(-2)) observation.mutation = phase;
    }
    if (!expectedSubset(await readOwned(e), expected)) fail("HOST_CONTENT_MISMATCH");
  }
  const parentZone = e => ["srv", "srv-selection-fields"].includes(canaryCase) && e.type === "record:srv" &&
    e.name === `_wapi._tcp.service.wapi-qa-${m.runId}.invalid` ?
    `wapi-qa-${m.runId}.invalid` : e.name.split(".").slice(1).join(".");
  async function cleanup() {
    const unresolved = new Set(m.entries.filter(e => e.unresolved));
    phase = "cleanup";
    phaseCount = 0;
    result.cleanup = "passed";
    const blockedZones = new Set();
    const unresolvedZones = new Set();
    const ordered = [...m.entries].reverse().sort((a, b) =>
      Number(a.type.startsWith("zone_")) - Number(b.type.startsWith("zone_")));
    for (const e of ordered) {
      try {
        if (profile === "canary" && !recoveryAuthority.has(e)) fail("RECOVERY_AUTHORITY_UNPUBLISHED");
        if (e.type.startsWith("zone_") && blockedZones.has(e.name))
          fail(unresolvedZones.has(e.name) ? "CHILD_MUTATION_UNRESOLVED" : "CHILD_CLEANUP_FAILED");
        let response = e.ref ? await call(e.type, "GET",
          { _return_fields: projection(e.type) }, undefined, e.ref) : undefined;
        // Only a missing reference or explicit 404 permits identity reconciliation.
        if (!e.ref || response.statusCode === 404) {
          const found = await list(e.type, ownedSearch(e));
          if (found.length > 1) fail("AMBIGUOUS_OWNERSHIP");
          response = undefined;
          if (found.length) {
            e.ref = checkOwned(e, found[0], false)._ref;
            try { await save(); }
            catch (error) {
              if (profile !== "canary") throw error;
              result.cleanup = "failed";
              result.reason = "PERSISTENCE_FAILED";
              result.disposition = "human-reconciliation-required";
            }
            response = await call(e.type, "GET",
              { _return_fields: projection(e.type) }, undefined, e.ref);
          }
        }
        if (response) {
          checkOwned(e, decode(response));
          if (profile === "canary") {
            // Existing persisted exact intent plus the ownership GET above authorizes
            // cleanup even if a new journal publication is unavailable.
            await mutate(e, async () => { decode(await call(e.type, "DELETE", {}, undefined, e.ref)); }, true);
          } else decode(await call(e.type, "DELETE", {}, undefined, e.ref));
        }
        if ((await list(e.type, identity(e))).length) fail("CLEANUP_NOT_ABSENT");
      } catch (error) {
        if (e.unresolved) unresolved.add(e);
        if (!e.type.startsWith("zone_"))
          blockedZones.add(parentZone(e));
        result.cleanup = "failed";
        result.checks.push({ check: "cleanup", type: e.type, reason: safe(error) });
      }
      if (unresolved.has(e)) e.unresolved = true;
      if (profile === "canary" && e.unresolved && !e.type.startsWith("zone_")) {
        const parent = parentZone(e);
        blockedZones.add(parent);
        unresolvedZones.add(parent);
      }
      try { await save(); }
      catch {
        if (!e.type.startsWith("zone_")) blockedZones.add(parentZone(e));
        result.cleanup = "failed"; result.reason = "PERSISTENCE_FAILED";
      }
    }
    if (m.entries.some(e => e.unresolved)) {
      if (result.cleanup !== "failed") result.cleanup = "unresolved";
      result.disposition = "human-reconciliation-required";
    }
  }
  async function copyScenario() {
    const rpz = scenario === "rpz-copy";
    const zoneType = rpz ? "zone_rp" : "zone_auth";
    const firstType = rpz ? "record:rpz:cname" : "record:a";
    const secondType = rpz ? "record:rpz:a" : "record:aaaa";
    const srcName = `wapi-${rpz ? "rpz-" : ""}copy-src-${m.runId}.invalid`;
    const dstName = `wapi-${rpz ? "rpz-" : ""}copy-dst-${m.runId}.invalid`;
    const flags = rpz ? { disable: true, rpz_type: "LOCAL", rpz_policy: "GIVEN" } : { disable: true };
    const firstData = rpz ? { canonical: "copy-target.invalid" } : { ipv4addr: "192.0.2.40" };
    const secondData = rpz ? { ipv4addr: "192.0.2.50" } : { ipv6addr: "2001:db8::40" };
    const src = await create(zoneType, srcName, flags);
    const dst = await create(zoneType, dstName, flags);
    const a = await create(firstType, `alpha.${srcName}`, { ...firstData, ...(rpz ? { rp_zone: srcName } : {}) });
    const aaaa = await create(secondType, `beta.${srcName}`, { ...secondData, ...(rpz ? { rp_zone: srcName } : {}) });
    const keep = await create(rpz ? "record:rpz:cname" : "record:cname", `keep.${dstName}`,
      { canonical: "keep-target.invalid", ...(rpz ? { rp_zone: dstName } : {}) });
    const copies = [{ type: firstType, name: `alpha.${dstName}` },
      { type: secondType, name: `beta.${dstName}` }];
    async function fixtures() {
      for (const zone of [src, dst])
        if (!expectedSubset(await readOwned(zone), flags)) fail("ZONE_NOT_DISABLED");
      for (const [entry, expected] of [[a, firstData], [aaaa, secondData], [keep, { canonical: "keep-target.invalid" }]])
        if (!expectedSubset(await readOwned(entry), { ...expected,
          ...(rpz ? { rp_zone: entry === keep ? dstName : srcName } : {}) })) fail("COPY_FIXTURE_MISMATCH");
    }
    for (const selection of result.plan.selectCases) {
      await fixtures();
      for (const e of copies)
        if ((await list(e.type, identity(e))).length) fail("EXISTING_IDENTITY");
      for (const e of copies) if (!m.entries.includes(e)) m.entries.push(e);
      await save();
      const observation = { scenario, function: rpz ? "copy_rpz_records" : "copyzonerecords",
        name: Array.isArray(selection) ? selection.join("+") : selection,
        shape: Array.isArray(selection) ? "array" : "string", status: "failed", semanticVerified: false };
      result.copyObservations.push(observation);
      // This is deliberately not a general WAPI function dispatcher.
      if (src.name !== srcName || dst.name !== dstName ||
          !validText(m.view) || !validRef(zoneType, src.ref) || !validRef(zoneType, dst.ref))
        fail("COPY_NOT_ALLOWED");
      let response, error;
      try {
        response = await request(`/wapi/${VERSION}/${src.ref}?_function=${rpz ? "copy_rpz_records" : "copyzonerecords"}`,
          zoneType, "POST", { ...(rpz ? { dest_view: m.view, dest_zone: dst.name } : { destination_zone: dst.ref }), clear_destination_first: false,
            replace_existing_records: false, select_records: selection }, "copy-owned-records");
        observation.httpStatus = response.statusCode;
        observation.status = response.statusCode >= 200 && response.statusCode < 300 ? "accepted" :
          response.statusCode >= 400 && response.statusCode < 500 ? "rejected" : "failed";
        if (response.statusCode < 200 || response.statusCode >= 300)
          observation.errorSummary = copyErrorSummary(response.body);
      } catch (caught) { error = caught; }
      const prerequisiteBlocked = response?.statusCode >= 400 && response.statusCode < 500 &&
        typeof response.body === "string" && Buffer.byteLength(response.body) <= 1048576 &&
        ((/(?:function|primary|member|licen[cs]e)/i.test(response.body) &&
        /(?:unavailable|unsupported|not supported|not configured|required|not licensed)/i.test(response.body)) ||
        (rpz && /same[\s_-]*(?:dns[\s_-]*)?view/i.test(response.body) &&
          /(?:not allowed|not supported|cannot|must not|different)/i.test(response.body)));
      // Inspect both exact identities even after an HTTP error or lost response.
      const found = [];
      let adoptionError;
      for (const e of copies) {
        try {
          const rows = await list(e.type, identity(e));
          if (rows.length > 1) fail("AMBIGUOUS_OWNERSHIP");
          found.push(rows.length === 1);
          if (rows.length) {
            e.ref = checkOwned(e, rows[0], false)._ref;
            await save();
            const value = await readOwned(e);
            if (!expectedSubset(value, { ...(e === copies[0] ? firstData : secondData),
              ...(rpz ? { rp_zone: dstName } : {}) })) fail("COPY_CONTENT_MISMATCH");
          }
        } catch (caught) { adoptionError ||= caught; found.push(false); }
      }
      if (adoptionError) throw adoptionError;
      await fixtures();
      const semantic = found[0] && found[1] === (Array.isArray(selection) && selection.length === 2);
      observation.semanticVerified = observation.status === "accepted" && semantic;
      // Reset only the two known, freshly owned children, including partial 4xx writes.
      for (let i = 0; i < copies.length; i++) {
        const e = copies[i];
        if (found[i]) {
          await readOwned(e);
          decode(await call(e.type, "DELETE", {}, undefined, e.ref));
        }
        if ((await list(e.type, identity(e))).length) fail("COPY_RESET_NOT_ABSENT");
      }
      if (error) throw error;
      if (prerequisiteBlocked) fail("COPY_PREREQUISITE_BLOCKED");
      if (observation.status === "failed") fail("COPY_FUNCTION_FAILED");
      if (observation.status === "accepted" && !semantic) fail("COPY_SELECTION_MISMATCH");
    }
    result.status = result.copyObservations.some(o => o.status === "accepted") ? "passed" : "inconclusive";
  }
  try {
    const schemaResponse = await request(`/wapi/${VERSION}/?_schema=1&_schema_version=2`,
      "root", "GET", undefined, "schema-preflight");
    const schema = decode(schemaResponse);
    if (String(schema.requested_version).replace(/^v/, "") !== "2.14") fail("VERSION_MISMATCH");
    const supported = new Set((schema.supported_objects || []).map(x =>
      typeof x === "string" ? x : x.name || x.object || x.type));
    if ((canaryCase === "mx-exchanger" ? ["view", "zone_auth", "record:a", "record:mx"] : canaryCase === "aaaa-ttl" ? ["view", "zone_auth", "record:aaaa"] : canaryCase === "caa" ? ["view", "zone_auth", "record:caa"] : ["srv", "srv-selection-fields"].includes(canaryCase) ? ["view", "zone_auth", "record:a", "record:srv"] : profile === "canary" ? ["view", "zone_auth", "record:a", "record:aaaa", "record:cname", "record:mx", "record:txt"] : scenario === "standard" ? TYPES : scenario === "rpz-copy" ? RPZ_COPY_TYPES : COPY_TYPES).some(t => !supported.has(t))) fail("UNSUPPORTED_PREREQUISITE");
    if (mode === "recover") { result.status = "passed"; }
    else {
      const views = decode(await call("view", "GET", { _max_results: MAX, _return_fields: "name" }));
      if (!Array.isArray(views) || views.length >= MAX) fail("AMBIGUOUS_VIEW");
      const candidates = views.filter(v => v.name === (env.WAPI_LAB_VIEW || "default"));
      if (candidates.length !== 1 || !validText(candidates[0].name)) fail("AMBIGUOUS_VIEW");
      m.view = candidates[0].name;
      await save();
      if (canaryCase === "mx-exchanger") {
        const auth = `wapi-qa-${m.runId}.invalid`;
        const zone = await create("zone_auth", auth, { disable: true });
        // Chosen fixture dependencies, not a source-mandated MX requirement.
        await create("record:a", `alpha.${auth}`, { ipv4addr: "192.0.2.10" });
        await create("record:a", `beta.${auth}`, { ipv4addr: "192.0.2.11" });
        const mx = await create("record:mx", `delta.${auth}`, { mail_exchanger: `alpha.${auth}`, preference: 10 });
        await update(mx, { mail_exchanger: `beta.${auth}` });
        if (!expectedSubset(await readOwned(mx), { mail_exchanger: `beta.${auth}`, preference: 10 }))
          fail("UPDATE_MISMATCH");
        if ((await readOwned(zone)).disable !== true) fail("ZONE_NOT_DISABLED");
        result.status = "passed";
      } else if (canaryCase === "aaaa-ttl") {
        const auth = `wapi-qa-${m.runId}.invalid`;
        const zone = await create("zone_auth", auth, { disable: true });
        const expected = { ipv6addr: "2001:db8::10" };
        const beta = await create("record:aaaa", `beta.${auth}`, expected);
        await update(beta, { ttl: 300, use_ttl: true });
        if (!expectedSubset(await readOwned(beta), { ...expected, ttl: 300, use_ttl: true }))
          fail("UPDATE_MISMATCH");
        if ((await readOwned(zone)).disable !== true) fail("ZONE_NOT_DISABLED");
        result.status = "passed";
      } else if (canaryCase === "caa") {
        const auth = `wapi-qa-${m.runId}.invalid`;
        const zone = await create("zone_auth", auth, { disable: true });
        const expected = { ca_flag: 0, ca_tag: "issue", ca_value: ";", disable: true };
        const caa = await create("record:caa", `owner-policy.${auth}`, expected);
        if (!expectedSubset(await readOwned(caa), expected)) fail("CREATE_MISMATCH");
        if ((await readOwned(zone)).disable !== true) fail("ZONE_NOT_DISABLED");
        result.status = "passed";
      } else if (canaryCase === "srv-selection-fields") {
        const auth = `wapi-qa-${m.runId}.invalid`;
        const zone = await create("zone_auth", auth, { disable: true });
        await create("record:a", `alpha.${auth}`, { ipv4addr: "192.0.2.10" });
        const expected = { target: `alpha.${auth}`, port: 8443, priority: 10, weight: 20 };
        const srv = await create("record:srv", `_wapi._tcp.service.${auth}`, expected);
        await update(srv, { priority: 30 });
        if (!expectedSubset(await readOwned(srv), { ...expected, priority: 30 })) fail("UPDATE_MISMATCH");
        await update(srv, { weight: 40 });
        if (!expectedSubset(await readOwned(srv), { ...expected, priority: 30, weight: 40 })) fail("UPDATE_MISMATCH");
        if ((await readOwned(zone)).disable !== true) fail("ZONE_NOT_DISABLED");
        result.status = "passed";
      } else if (canaryCase === "srv") {
        const auth = `wapi-qa-${m.runId}.invalid`;
        const zone = await create("zone_auth", auth, { disable: true });
        await create("record:a", `alpha.${auth}`, { ipv4addr: "192.0.2.10" });
        const expected = { target: `alpha.${auth}`, port: 8443, priority: 10, weight: 20 };
        const srv = await create("record:srv", `_wapi._tcp.service.${auth}`, expected);
        await update(srv, { port: 9443 });
        if (!expectedSubset(await readOwned(srv), { ...expected, port: 9443 })) fail("UPDATE_MISMATCH");
        if ((await readOwned(zone)).disable !== true) fail("ZONE_NOT_DISABLED");
        result.status = "passed";
      } else if (profile === "canary") {
        // WAPI 2.14 local zone_auth.html#disable documents Bool, create default False.
        const auth = `wapi-qa-${m.runId}.invalid`;
        const zone = await create("zone_auth", auth, { disable: true });
        const alpha = await create("record:a", `alpha.${auth}`, { ipv4addr: "192.0.2.10" });
        await update(alpha, { ipv4addr: "192.0.2.11" });
        await update(alpha, { ttl: 300, use_ttl: true });
        const beta = await create("record:aaaa", `beta.${auth}`, { ipv6addr: "2001:db8::10" });
        await update(beta, { ipv6addr: "2001:db8::11" });
        const gamma = await create("record:cname", `gamma.${auth}`, { canonical: `alpha.${auth}` });
        await update(gamma, { canonical: `beta.${auth}` });
        const delta = await create("record:mx", `delta.${auth}`, { mail_exchanger: `alpha.${auth}`, preference: 10 });
        await update(delta, { preference: 20 });
        const epsilon = await create("record:txt", `epsilon.${auth}`, { text: "wapi-owned-canary-v1" });
        await update(epsilon, { text: "wapi-owned-canary-v2" });
        if ((await readOwned(zone)).disable !== true) fail("ZONE_NOT_DISABLED");
        result.status = "passed";
      } else if (scenario !== "standard") {
        await copyScenario();
      } else {
      const auth = `wapi-qa-${m.runId}.invalid`, rpz = `wapi-rpz-${m.runId}.invalid`;
      await create("zone_auth", auth, { disable: true });
      const alpha = await create("record:a", `alpha.${auth}`, { ipv4addr: "192.0.2.10" });
      const beta = await create("record:a", `beta.${auth}`, { ipv4addr: "192.0.2.11" });
      for (const [e, ip] of [[alpha, "192.0.2.10"], [beta, "192.0.2.11"]])
        if ((await readOwned(e)).ipv4addr !== ip) fail("CREATE_MISMATCH");
      await update(alpha, { ipv4addr: "192.0.2.12" });
      const escaped = auth.replaceAll(".", "\\.");
      const cases = [
        ["exact", "name", alpha.name, [alpha.name]],
        ["prefix", "name~", `^alpha\\.${escaped}$`, [alpha.name]],
        ["substring", "name~", m.runId, [alpha.name, beta.name]],
        ["alternation", "name~", `^(alpha|beta)\\.${escaped}$`, [alpha.name, beta.name]],
        ["casefold", "name~:", `^ALPHA\\.${escaped.toUpperCase()}$`, [alpha.name]],
        ["comment", "comment~", `^wapi-lab-owner:${m.runId}$`, [alpha.name, beta.name]],
        ["no-match", "name~", "^absent$", []]
      ];
      for (const [check, key, pattern, expected] of cases) {
        const rows = await list("record:a", { view: m.view, comment: m.owner, [key]: pattern });
        if (JSON.stringify(rows.map(r => checkOwned(
          r.name === alpha.name ? alpha : beta, r).name).sort()) !== JSON.stringify(expected.sort()))
          fail("REGEX_MISMATCH");
        result.checks.push({ check, pattern, status: "passed" });
      }
      const negatedPattern = `^alpha\\.${escaped}$`;
      const negated = await call("record:a", "GET", {
        view: m.view, comment: m.owner, "name!~": negatedPattern, _max_results: MAX });
      if (!validStatus(negated.statusCode) || negated.statusCode < 400 || negated.statusCode >= 500)
        fail("UNSUPPORTED_NEGATED_REGEX_NOT_REJECTED");
      result.checks.push({ check: "unsupported-negated-regex", pattern: negatedPattern,
        status: "passed", support: false, outcome: "rejected", httpStatus: negated.statusCode });
      const invalid = await call("record:a", "GET", {
        view: m.view, comment: m.owner, "name~": "[", _max_results: MAX });
      if (!validStatus(invalid.statusCode) || invalid.statusCode < 400 || invalid.statusCode >= 500)
        fail("INVALID_REGEX_NOT_REJECTED");
      result.checks.push({ check: "invalid-regex", pattern: "[", status: "passed",
        httpStatus: invalid.statusCode });
      result.checks.push({ check: "authoritative-crud-and-regex", status: "passed" });
      const addresses = (suffix) => ({
        ipv4addrs: [{ ipv4addr: `192.0.2.${suffix}`, configure_for_dhcp: false }],
        ipv6addrs: [{ ipv6addr: `2001:db8::${suffix}`, configure_for_dhcp: false }]
      });
      const host = await create("record:host", `host.${auth}`, { disable: true, ...addresses(30) });
      await hostObservations(host, addresses(30), "create");
      await update(host, addresses(31));
      await hostObservations(host, addresses(31), "update");
      result.checks.push({ check: "host-address-shape-observations", status: "passed",
        scope: "owned fixture evidence only; unresolved serialization contexts not fully validated" });
      try { await create("zone_rp", rpz, { disable: true, rpz_policy: "GIVEN", rpz_type: "LOCAL" }); }
      catch (error) {
        if (error.code === "HTTP_ERROR" && error.prerequisite && error.status >= 400 && error.status < 500)
          fail("RPZ_PREREQUISITE_BLOCKED");
        throw error;
      }
      const cname = await create("record:rpz:cname", `trigger.${rpz}`,
        { rp_zone: rpz, canonical: "first.invalid" });
      if ((await readOwned(cname)).canonical !== "first.invalid") fail("CREATE_MISMATCH");
      await update(cname, { canonical: "second.invalid" });
      const collection = await list("allrpzrecords", { zone: rpz, view: m.view });
      if (collection.length !== 1 || !validText(collection[0].name) ||
          collection[0].view !== m.view || collection[0].comment !== m.owner ||
          collection[0].zone !== rpz || collection[0].type !== "record:rpz:cname")
        fail("RPZ_COLLECTION_MISMATCH");
      const association = collection[0].record;
      if (normalizeRef(cname.type, association, "RPZ_COLLECTION_MISMATCH") !== cname.ref)
        fail("RPZ_COLLECTION_MISMATCH");
      const associationRepresentation = typeof association === "string" ? "reference-string" : "expanded-object";
      if (associationRepresentation === "expanded-object") {
        checkOwned(cname, association);
        if (association.canonical !== "second.invalid" ||
            (association.rp_zone !== undefined && association.rp_zone !== rpz))
          fail("RPZ_COLLECTION_MISMATCH");
      }
      if ((await readOwned(cname)).canonical !== "second.invalid") fail("UPDATE_MISMATCH");
      const nameMatchesRecord = collection[0].name === cname.name;
      result.checks.push({ check: "rpz-crud-and-aggregate", status: "passed",
        associationMatches: true, associationRepresentation, nameMatchesRecord,
        nameRepresentation: nameMatchesRecord ? "same" :
          collection[0].name === cname.name.slice(0, -(rpz.length + 1)) ? "relative" : "different" });
      result.status = "passed";
      }
    }
  } catch (error) {
    result.status = ["RPZ_PREREQUISITE_BLOCKED", "COPY_PREREQUISITE_BLOCKED"].includes(error.code) ||
      (scenario !== "standard" && error.code === "UNSUPPORTED_PREREQUISITE") ||
      (scenario === "rpz-copy" && error.code === "HTTP_ERROR" && error.prerequisite &&
        error.status >= 400 && error.status < 500) ? "blocked" : "failed";
    result.reason = safe(error);
  } finally {
    // No deletes before root schema/version validation succeeds.
    if (m.entries.length && (mode !== "recover" || result.status === "passed")) await cleanup();
    if (["failed", "unresolved"].includes(result.cleanup)) result.status = "failed";
    await save();
  }
  return result;
  } finally {
    if (closeTransport) await closeTransport();
  }
}

export async function assertSafeOutput(directory, stat = lstat) {
  if (!directory.startsWith(OUTPUT)) fail("INVALID_OUTPUT_PATH");
  for (let current = directory; ; current = path.dirname(current)) {
    try { if ((await stat(current)).isSymbolicLink()) fail("OUTPUT_SYMLINK_REFUSED"); }
    catch (error) { if (error.code !== "ENOENT") throw error; }
    if (path.dirname(current) === current) break;
  }
  for (const filename of ["recovery.json", "result.json"]) {
    try { if (!(await stat(path.join(directory, filename))).isFile()) fail("NONREGULAR_OUTPUT_REFUSED"); }
    catch (error) { if (error.code !== "ENOENT") throw error; }
  }
}

export async function main(args = process.argv.slice(2), env = process.env, dependencies) {
  let profile, canaryCase, transportKind;
  const transportArgs = args.filter(arg => arg.startsWith("--transport="));
  if (transportArgs.length) {
    if (transportArgs.length !== 1 || !["--transport=python", "--transport=go", "--transport=rust", "--transport=curl", "--transport=bash"].includes(transportArgs[0])) fail("INVALID_TRANSPORT");
    transportKind = transportArgs[0].slice("--transport=".length);
    args = args.filter(arg => arg !== transportArgs[0]);
  }
  const caseArgs = args.filter(arg => arg.startsWith("--canary-case="));
  if (caseArgs.length) {
    if (caseArgs.length !== 1 || !["--canary-case=srv", "--canary-case=srv-selection-fields", "--canary-case=caa", "--canary-case=aaaa-ttl", "--canary-case=mx-exchanger"].includes(caseArgs[0])) fail("INVALID_CANARY_CASE");
    canaryCase = caseArgs[0].slice("--canary-case=".length);
    args = args.filter(arg => arg !== caseArgs[0]);
  }
  const profileArgs = args.filter(arg => arg.startsWith("--profile="));
  if (profileArgs.length) {
    if (profileArgs.length !== 1 || !["--profile=canary", "--profile=standard"].includes(profileArgs[0]))
      fail("INVALID_PROFILE");
    profile = profileArgs[0].slice("--profile=".length);
    args = args.filter(arg => arg !== profileArgs[0]);
  }
  const mode = args.length === 0 || args[0] === "--dry-run" ? "dry-run" :
    ["--copy-dry-run", "--rpz-copy-dry-run"].includes(args[0]) ? "dry-run" :
    ["--run", "--copy-run", "--rpz-copy-run"].includes(args[0]) ? "run" : args[0] === "--recover" ? "recover" : "invalid";
  const scenario = ["--rpz-copy-run", "--rpz-copy-dry-run"].includes(args[0]) ? "rpz-copy" :
    ["--copy-run", "--copy-dry-run"].includes(args[0]) ? "authoritative-copy" : "standard";
  if (canaryCase !== undefined && (scenario !== "standard" ||
      (mode !== "recover" ? profile !== "canary" : profile !== undefined && profile !== "canary")))
    fail("INVALID_CANARY_CASE");
  if (transportKind !== undefined && (scenario !== "standard" ||
      (mode !== "recover" ? profile !== "canary" ||
        !(canaryCase === "caa" || (["python", "go", "rust", "curl", "bash"].includes(transportKind) && canaryCase === "srv")) :
        (profile !== undefined && profile !== "canary") || (canaryCase !== undefined &&
          !(canaryCase === "caa" || (["python", "go", "rust", "curl", "bash"].includes(transportKind) && canaryCase === "srv"))))))
    fail("INVALID_TRANSPORT");
  if (args.length > (mode === "recover" ? 2 : 1)) fail("INVALID_ARGUMENTS");
  let runId = newRunId();
  if (mode === "recover") {
    runId = args[1];
    context(runId);
  }
  preflightLab(env, mode);
  let root = OUTPUT, runner = runLab, readManifest = readFile, check = assertSafeOutput;
  if (dependencies) {
    const temporary = "/private/var/folders/6y/ndp9mb5927d8nkh9blv96vfh0000gp/T/opencode/";
    root = dependencies.outputRoot;
    if (typeof root !== "string" || !path.resolve(root).startsWith(temporary) ||
        path.resolve(root) !== root || typeof dependencies.runner !== "function")
      fail("INVALID_TEST_DEPENDENCIES");
    runner = dependencies.runner;
    readManifest = dependencies.readManifest ?? readFile;
    check = async directory => { await assertLockRoot(directory); };
  }
  const action = async () => {
    let manifest;
    const directory = path.join(root, runId);
    await check(directory);
    if (mode === "recover") {
      manifest = JSON.parse(await readManifest(path.join(directory, "recovery.json"), "utf8"));
      if (manifest.runId !== runId) fail("INVALID_MANIFEST");
      validateManifest(manifest);
    }
    if (profile !== undefined && mode === "recover" && profile !== (manifest.profile ?? "standard"))
      fail("PROFILE_MISMATCH");
    if (canaryCase !== undefined && mode === "recover" && canaryCase !== manifest.canaryCase)
      fail("CANARY_CASE_MISMATCH");
    if (transportKind !== undefined && mode === "recover" && ((manifest.profile ?? "standard") !== "canary" ||
        !(manifest.canaryCase === "caa" || (["python", "go", "rust", "curl", "bash"].includes(transportKind) && manifest.canaryCase === "srv")) ||
        (manifest.scenario ?? "standard") !== "standard"))
      fail("INVALID_TRANSPORT");
    return runner({ mode, scenario, profile, ...(canaryCase === undefined ? {} : { canaryCase }),
      ...(transportKind === undefined ? {} : { transportKind }), env, runId, manifest,
      persist: createArtifactStore(directory, check) });
  };
  const result = mode === "dry-run" ? await runner({ mode, scenario, profile, ...(canaryCase === undefined ? {} : { canaryCase }),
    ...(transportKind === undefined ? {} : { transportKind }), env, runId }) :
    await withLabWriterLock(root, action, { report: code => console.error(code) });
  console.log(JSON.stringify(result));
  if (["failed", "blocked", "inconclusive"].includes(result.status)) process.exitCode = 1;
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url))
  main().catch(error => { console.error(safe(error)); process.exitCode = 1; });
