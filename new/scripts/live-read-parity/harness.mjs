#!/usr/bin/env node
// Private child pipes contain untrusted response bytes, never terminal/artifact output.
// Only normalized allowlisted summaries leave this module.
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { resolve, dirname } from "node:path";
import { mkdir } from "node:fs/promises";

export const ROOT = dirname(fileURLToPath(import.meta.url));
export const BUILD_ROOT = resolve(ROOT, "../../test-results/live-read-parity");
export const HOST = "10.113.21.86";
export const VERSION = "2.14";
export const CAP = 1024 * 1024;
export const LANGUAGES = ["curl", "bash", "python", "powershell", "go", "rust"];
const DEADLINE = 15_000;
const RUNTIMES = { curl: "curl", bash: "bash", python: "python3", powershell: "pwsh", go: "go", rust: "cargo" };

export function config(env) {
  if (env.WAPI_HOST !== HOST || (env.WAPI_VERSION && env.WAPI_VERSION !== VERSION)) throw Error("configuration-rejected");
  if (!env.WAPI_USERNAME || !env.WAPI_PASSWORD || /[\r\n\0]/.test(env.WAPI_USERNAME + env.WAPI_PASSWORD)
    || env.WAPI_USERNAME.includes(":")) throw Error("credentials-rejected");
  const view = env.WAPI_LAB_VIEW || "default";
  if (Buffer.byteLength(view, "utf8") > 256 || /[\0-\x1f\x7f]/.test(view)) throw Error("view-rejected");
  if (env.WAPI_ALLOW_INSECURE_TLS && !["0", "1"].includes(env.WAPI_ALLOW_INSECURE_TLS)) throw Error("tls-option-rejected");
  return { view, insecure: env.WAPI_ALLOW_INSECURE_TLS === "1" };
}

export function routes(view) {
  return [
    "/wapi/v2.14/?_schema=1&_schema_version=2",
    `/wapi/v2.14/view?name=${encodeURIComponent(view)}&_max_results=2&_return_fields=name`,
    `/wapi/v2.14/view?name=${encodeURIComponent(view)}&_max_results=2&_return_fields=name,is_default`,
    `/wapi/v2.14/view?name=${encodeURIComponent(view)}&is_default=true&_max_results=2&_return_fields=name,is_default`,
    `/wapi/v2.14/view?name=${encodeURIComponent(view)}&is_default=false&_max_results=2&_return_fields=name,is_default`,
    `/wapi/v2.14/view?name=${encodeURIComponent(view)}&_max_results=2&_return_fields=name,max_cache_ttl,use_max_cache_ttl`,
    "/wapi/v2.14/networkview?is_default=true&_max_results=2&_return_fields=is_default",
    "/wapi/v2.14/networkview?is_default=true&_max_results=2&_return_fields=is_default,associated_dns_views",
  ];
}

export function safeEnv(env, request = undefined) {
  if (request !== undefined) checkIndex(request);
  const out = {};
  for (const key of ["PATH", "HOME", "TMPDIR", "SystemRoot", "SSL_CERT_FILE", "SSL_CERT_DIR"]) {
    if (env[key]) out[key] = env[key];
  }
  if (request !== undefined) {
    config(env);
    for (const key of ["WAPI_HOST", "WAPI_VERSION", "WAPI_USERNAME", "WAPI_PASSWORD", "WAPI_LAB_VIEW", "WAPI_ALLOW_INSECURE_TLS"]) {
      if (env[key] !== undefined) out[key] = env[key];
    }
    out.WAPI_READ_INDEX = String(request);
  }
  return out;
}

// Deliberately no exception text, child stderr, body snippets, field names, or view names.
export function summarize(bytes, index, view) {
  checkIndex(index);
  const split = bytes.lastIndexOf(10);
  if (split < 0 || bytes.length > CAP + 5) throw Error("response-invalid");
  const statusText = bytes.subarray(split + 1).toString("ascii");
  if (!/^[1-5][0-9]{2}$/.test(statusText)) throw Error("status-invalid");
  const status = Number(statusText);
  if (status !== 200) throw Error("http-status-rejected");
  let value;
  try { value = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes.subarray(0, split))); }
  catch { throw Error("json-invalid"); }
  const base = { method: "GET", route: index >= 6 ? "/wapi/v2.14/networkview" : index === 0 ? "/wapi/v2.14/" : "/wapi/v2.14/view",
    query: index >= 6 ? { is_default: "true", _max_results: "2", _return_fields: index === 7 ? "is_default,associated_dns_views" : "is_default" } : index === 0 ? { _schema: "1", _schema_version: "2" }
      : { name: "<configured-view>", ...([3, 4].includes(index) ? { is_default: String(index === 3) } : {}),
        _max_results: "2", _return_fields: index === 5 ? "name,max_cache_ttl,use_max_cache_ttl" : index >= 2 ? "name,is_default" : "name" }, status, version: VERSION };
  if (index === 0) {
    // Root schema object lists/field names are intentionally never returned.
    if (!value || Array.isArray(value) || typeof value !== "object"
      || value.requested_version !== VERSION
      || !Array.isArray(value.supported_objects) || !value.supported_objects.every(x => typeof x === "string")) {
      throw Error("schema-shape-rejected");
    }
    return { ...base, jsonKind: "object", schema: "root-v2", fieldKeyShape: "required-schema-keys-present",
      supportedVersionMatched: true, objectCount: value.supported_objects.length };
  }
  if (index === 7) {
    // Present string array required by this candidate; omission is not a server noncompliance claim.
    if (!Array.isArray(value) || value.length !== 1 || !value[0] || typeof value[0] !== "object"
      || Array.isArray(value[0]) || value[0].is_default !== true
      || !Array.isArray(value[0].associated_dns_views)
      || !value[0].associated_dns_views.every(x => typeof x === "string")
      || !Object.keys(value[0]).every(k => ["is_default", "associated_dns_views", "_ref"].includes(k))) throw Error("networkview-shape-rejected");
    return { ...base, jsonKind: "array", count: 1, isDefault: true,
      associatedDnsViewCount: value[0].associated_dns_views.length,
      fieldKeyShape: "boolean-is_default-and-string-array-associated_dns_views-with-optional-ref" };
  }
  if (index === 6) {
    if (!Array.isArray(value) || value.length !== 1 || !value[0] || typeof value[0] !== "object"
      || Array.isArray(value[0]) || value[0].is_default !== true
      || !Object.keys(value[0]).every(k => ["is_default", "_ref"].includes(k))) throw Error("networkview-shape-rejected");
    return { ...base, jsonKind: "array", count: 1, isDefault: true,
      fieldKeyShape: "boolean-is_default-with-optional-ref" };
  }
  if (index === 5) {
    // Guard decoded numeric semantics only, not raw JSON number notation.
    if (!Array.isArray(value) || value.length !== 1 || !value.every(x => x && typeof x === "object"
      && !Array.isArray(x) && x.name === view
      && Number.isFinite(x.max_cache_ttl) && Number.isInteger(x.max_cache_ttl)
      && x.max_cache_ttl >= 0 && x.max_cache_ttl <= 4294967295
      && typeof x.use_max_cache_ttl === "boolean"
      && Object.keys(x).every(k => ["name", "max_cache_ttl", "use_max_cache_ttl", "_ref"].includes(k)))) {
      throw Error("view-shape-rejected");
    }
    return { ...base, jsonKind: "array", count: 1,
      fieldKeyShape: "name-and-uint-max_cache_ttl-and-boolean-use_max_cache_ttl-with-optional-ref",
      exactViewMatched: true, maxCacheTtl: value[0].max_cache_ttl, useMaxCacheTtl: value[0].use_max_cache_ttl };
  }
  if (index >= 2) {
    if (!Array.isArray(value) || (index === 2 ? value.length !== 1 : value.length > 1) || !value.every(x => x && typeof x === "object"
       && !Array.isArray(x) && x.name === view && typeof x.is_default === "boolean"
       && (index === 2 || x.is_default === (index === 3))
       && Object.keys(x).every(k => ["name", "is_default", "_ref"].includes(k)))) throw Error("view-shape-rejected");
    return { ...base, jsonKind: "array", count: value.length,
      fieldKeyShape: value.length ? "name-and-boolean-is_default-with-optional-ref" : "empty-array",
      exactViewMatched: value.length > 0, ...(value.length ? { isDefault: value[0].is_default } : {}) };
  }
  if (!Array.isArray(value) || value.length !== 1 || !value.every(x => x && typeof x === "object"
    && !Array.isArray(x) && x.name === view && Object.keys(x).every(k => k === "name" || k === "_ref"))) {
    throw Error("view-shape-rejected");
  }
  return { ...base, jsonKind: "array", count: value.length, fieldKeyShape: "name-with-optional-ref", exactViewMatched: true };
}

export function boundedProcess(command, args, { env, input = "", timeout = DEADLINE, cap = CAP + 5, cwd = ROOT } = {}) {
  return new Promise(resolveResult => {
    let child, chunks = [], size = 0, stderrSize = 0, failure, timer;
    const finish = code => {
      clearTimeout(timer);
      resolveResult(failure ? { ok: false, error: failure } : code !== 0
        ? { ok: false, error: "child-failed" } : { ok: true, bytes: Buffer.concat(chunks) });
    };
    try { child = spawn(command, args, { cwd, env, stdio: ["pipe", "pipe", "pipe"], detached: true }); }
    catch { resolveResult({ ok: false, error: "runtime-unavailable" }); return; }
    const stop = reason => {
      failure ||= reason;
      try { process.kill(-child.pid, "SIGKILL"); } catch { child.kill("SIGKILL"); }
    };
    timer = setTimeout(() => stop("deadline-exceeded"), Math.max(1, timeout));
    child.on("error", () => { failure = "runtime-unavailable"; });
    child.stdout.on("data", chunk => {
      size += chunk.length;
      if (size > cap) stop("body-cap-exceeded"); else chunks.push(chunk);
    });
    child.stderr.on("data", chunk => { stderrSize += chunk.length; if (stderrSize > 8192) stop("stderr-cap-exceeded"); });
    child.stdin.on("error", () => {});
    child.on("close", finish);
    child.stdin.end(input);
  });
}

function curlInput(env, index) {
  const cfg = config(env);
  const quote = s => `"${s.replaceAll("\\", "\\\\").replaceAll('"', '\\"')}"`;
  return `url = ${quote(`https://${HOST}${routes(cfg.view)[index]}`)}\nuser = ${quote(`${env.WAPI_USERNAME}:${env.WAPI_PASSWORD}`)}\n${cfg.insecure ? "insecure\n" : ""}`;
}

export function invocation(language, env, index) {
  checkIndex(index);
  if (language === "curl" || language === "bash") {
    const args = ["--disable", "--config", "-", "--silent", "--request", "GET", "--proto", "=https",
      "--proxy", "", "--noproxy", "*", "--max-time", "15", "--connect-timeout", "15",
      "--max-filesize", String(CAP), "--write-out", "\n%{http_code}"];
    return language === "curl" ? { command: "curl", args, input: curlInput(env, index) }
      : { command: "bash", args: [resolve(ROOT, "curl-read.sh"), ...args], input: curlInput(env, index) };
  }
  const specs = {
    python: ["python3", ["-B", resolve(ROOT, "native-python.py")]],
    powershell: ["pwsh", ["-NoLogo", "-NoProfile", "-NonInteractive", "-File", resolve(ROOT, "native-powershell.ps1")]],
    go: [resolve(BUILD_ROOT, "read-go"), []],
    rust: [resolve(BUILD_ROOT, "rust-target/debug/read-parity"), []],
  };
  const [command, args] = specs[language];
  return { command, args };
}

export async function prepare(env = process.env, run = boundedProcess) {
  await mkdir(BUILD_ROOT, { recursive: true });
  const safe = safeEnv(env);
  const results = {};
  for (const language of LANGUAGES) {
    const result = await run(RUNTIMES[language], language === "powershell" ? ["-NoProfile", "-Command", "exit 0"]
      : language === "go" ? ["version"] : ["--version"],
      { env: safe, cap: 65536, timeout: 10000 });
    results[language] = result.ok ? "installed-not-validated" : "blocked-runtime";
    if (language === "curl" && result.ok) {
      const version = /^curl (\d+)\.(\d+)\./.exec(result.bytes.toString("ascii"));
      if (!version || Number(version[1]) < 8 || (Number(version[1]) === 8 && Number(version[2]) < 4)) {
        results.curl = results.bash = "blocked-curl-body-cap-version";
      }
    }
  }
  if (results.curl.startsWith("blocked")) results.bash = "blocked-shared-curl-transport";
  // Both native compilations finish before the first possible HTTP request.
  for (const [language, command, args, cwd, extra] of [
    ["go", "go", ["build", "-o", resolve(BUILD_ROOT, "read-go"), "native-go.go"], ROOT,
      { GOPROXY: "off", GOSUMDB: "off", GOTOOLCHAIN: "local", GO111MODULE: "off", GOENV: "off" }],
    ["rust", "cargo", ["build", "--offline", "--locked"], resolve(ROOT, "native-rust"),
      { CARGO_NET_OFFLINE: "true", CARGO_TARGET_DIR: resolve(BUILD_ROOT, "rust-target") }],
  ]) {
    if (results[language] === "blocked-runtime") continue;
    const result = await run(command, args, { cwd, env: { ...safe, ...extra }, timeout: 120000, cap: 65536 });
    results[language] = result.ok ? "compiled-direct-transport" : "blocked-offline-compile";
  }
  return results;
}

function checkIndex(index) {
  if (![0, 1, 2, 3, 4, 5, 6, 7].includes(index)) throw Error("request-index-rejected");
}

function caseIndices(readCase) {
  if (readCase === "baseline") return [0, 1];
  if (readCase === "view-scalar") return [2];
  if (readCase === "view-boolean-search") return [2, 3, 4];
  if (readCase === "view-cache-ttl") return [5];
  if (readCase === "networkview-default") return [6];
  if (readCase === "networkview-dns-views") return [7];
  throw Error("case-rejected");
}

export async function runLanguage(language, env, run = boundedProcess, readCase = "baseline") {
  const indices = caseIndices(readCase);
  const cfg = config(env), started = Date.now(), requests = [];
  for (const index of indices) {
    const remaining = DEADLINE - (Date.now() - started);
    if (remaining <= 0) return { language, outcome: "failed", error: "deadline-exceeded", requests };
    const spec = invocation(language, env, index);
    const result = await run(spec.command, spec.args, { ...spec, env: safeEnv(env, index), timeout: remaining });
    if (!result.ok) return { language, outcome: "failed", error: result.error, requests };
    try {
      const summary = summarize(result.bytes, index, cfg.view);
      requests.push(summary);
      // Pair consistency is shared harness logic, not independent native evidence.
      if (readCase === "view-boolean-search" && index >= 3
        && summary.count !== Number(requests[0].isDefault === (index === 3))) throw Error("view-filter-contradiction");
    }
    catch (error) { return { language, outcome: "failed", error: error.message, requests }; }
  }
  return { language, outcome: "passed", requests };
}

async function main() {
  const args = process.argv.slice(2);
  let execute = false, readCase = "baseline", caseSeen = false;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--run" && !execute) execute = true;
    else if (args[i] === "--case" && !caseSeen && ["view-scalar", "view-boolean-search", "view-cache-ttl", "networkview-default", "networkview-dns-views"].includes(args[i + 1])) {
      caseSeen = true; readCase = args[++i];
    } else throw Error("arguments-rejected");
  }
  if (!execute) {
    console.log(JSON.stringify({ mode: "dry-run", languages: LANGUAGES, host: HOST, version: VERSION,
      ...(caseSeen ? { case: readCase } : {}),
      methods: ["GET"], requestsPerLanguage: caseIndices(readCase).length, deadlineMs: DEADLINE, bodyCap: CAP,
      ...(readCase === "view-boolean-search" ? { totalRequests: 18, candidateProbe: "Boolean URI spellings not specified by local source docs; stop on HTTP error without fallback" } : {}),
      ...(readCase === "view-cache-ttl" ? { totalRequests: 6 } : {}),
      ...(readCase === "networkview-default" ? { totalRequests: 6, candidateProbe: "Lowercase true URI spelling is an acceptance probe, not documented spelling; stop on HTTP error without fallback" } : {}),
      ...(readCase === "networkview-dns-views" ? { totalRequests: 6, candidateProbe: "Require present string array; omission fails this unverified candidate without fallback, not a server noncompliance claim" } : {}),
      transportNotes: "Bash/cURL share curl; Go/Rust direct transport, not SDK adoption; no live evidence" }));
    return;
  }
  config(process.env);
  const readiness = await prepare();
  console.log(JSON.stringify({ phase: "preflight", readiness }));
  // A blocked required language blocks the entire batch, never substitutes transports.
  if (Object.values(readiness).some(x => x.startsWith("blocked"))) { process.exitCode = 1; return; }
  for (const language of LANGUAGES) {
    const result = await runLanguage(language, process.env, boundedProcess, readCase);
    console.log(JSON.stringify({ ...result, tlsVerification: process.env.WAPI_ALLOW_INSECURE_TLS !== "1",
      tlsException: process.env.WAPI_ALLOW_INSECURE_TLS === "1" ? "fixed-target-user-approved" : "not-used" }));
    // Parent decides continuation: stop the batch at its first failing language.
    if (result.outcome !== "passed") { process.exitCode = 1; break; }
  }
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch(() => { console.log(JSON.stringify({ outcome: "blocked", error: "configuration-or-preflight-rejected" })); process.exitCode = 1; });
}
