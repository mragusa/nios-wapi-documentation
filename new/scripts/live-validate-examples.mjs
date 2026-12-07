import https from "node:https";
import { mkdir, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

export const MAX_BYTES = 1024 * 1024;
export const TIMEOUT_MS = 15000;
export const PROBES = Object.freeze([
  "fileop", "member", "restartservicestatus", "zone_forward",
  "nsgroup:forwardingmember", "zone_rp", "allrpzrecords",
  "threatprotection:ruleset", "threatprotection:rule", "threatprotection:grid:rule",
  "threatprotection:profile", "member:threatprotection", "dhcp:statistics",
  "ipam:statistics", "threatprotection:statistics", "grid:dns", "member:dns"
].map((object) => Object.freeze({ object, method: "GET",
  ...(/^(threatprotection:|member:threatprotection$)/.test(object) ? {
    environmentBlock: Object.freeze({
      reason: "THREAT_PROTECTION_REQUIRES_ADDITIONAL_MEMBER",
      scope: "User reports management interfaces disabled; additional member must be joined and tested later."
    })
  } : {})
})));

export function createTransport({ host, username, password, allowInsecureTls = false },
  request = https.request) {
  return (path) => new Promise((resolve, reject) => {
    let req;
    let timer;
    let settled = false;
    const finish = (error, value) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      if (error) reject(error);
      else resolve(value);
    };
    const fail = (code) => {
      finish(Object.assign(new Error(code), { code }));
      req?.destroy();
    };
    timer = setTimeout(() => fail("TIMEOUT"), TIMEOUT_MS);
    try {
      req = request({
        hostname: host, path, method: "GET", rejectUnauthorized: !allowInsecureTls,
        headers: { Accept: "application/json",
          Authorization: `Basic ${Buffer.from(`${username}:${password}`).toString("base64")}` }
      }, (response) => {
        const chunks = [];
        let bytes = 0;
        response.on("data", (chunk) => {
          if (settled) return;
          bytes += Buffer.byteLength(chunk);
          if (bytes > MAX_BYTES) {
            fail("RESPONSE_TOO_LARGE");
            response.destroy();
          } else chunks.push(Buffer.from(chunk));
        });
        response.on("aborted", () => fail("RESPONSE_ABORTED"));
        response.on("error", () => fail("NETWORK_ERROR"));
        response.on("end", () => finish(null, {
          statusCode: response.statusCode || 0, body: Buffer.concat(chunks).toString("utf8")
        }));
      });
      req.on("error", () => fail("NETWORK_ERROR"));
      req.end();
    } catch {
      fail("NETWORK_ERROR");
    }
  });
}

const isObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
const safeCodes = new Set(["TIMEOUT", "RESPONSE_TOO_LARGE", "RESPONSE_ABORTED"]);

export async function runValidation({ transport, version = "v2.13.7",
  includeSlowStatistics = false, allowInsecureTls = false }) {
  if (!/^v\d+\.\d+(?:\.\d+)?$/.test(version)) throw new Error("INVALID_VERSION");
  const results = [];
  async function probe(object, path, schema = false, displayPath = path) {
    const result = { object, method: "GET", path: displayPath, status: null, outcome: "failed", count: null };
    results.push(result);
    try {
      const response = await transport(path);
      result.status = Number.isInteger(response.statusCode) && response.statusCode >= 100 &&
        response.statusCode <= 599 ? response.statusCode : null;
      if (result.status === null || result.status < 200 || result.status > 299) {
        result.reason = "HTTP_ERROR";
        return;
      }
      if (typeof response.body !== "string") { result.reason = "INVALID_JSON"; return; }
      if (Buffer.byteLength(response.body) > MAX_BYTES) { result.reason = "RESPONSE_TOO_LARGE"; return; }
      let payload;
      try { payload = JSON.parse(response.body); }
      catch { result.reason = "INVALID_JSON"; return; }
      if (schema) {
        if (!isObject(payload) || !Array.isArray(payload.supported_objects) ||
            payload.supported_objects.length === 0 ||
            payload.supported_objects.some((entry) => typeof entry !== "string" &&
              !(isObject(entry) && typeof (entry.name || entry.object || entry.type) === "string"))) {
          result.reason = "INVALID_SCHEMA"; return;
        }
        if (typeof payload.requested_version !== "string" ||
            !/^v?\d+\.\d+(?:\.\d+)?$/.test(payload.requested_version) ||
            payload.requested_version.replace(/^v/, "") !== version.replace(/^v/, "")) {
          result.reason = "VERSION_MISMATCH"; return;
        }
      } else if (!(Array.isArray(payload) && payload.every(isObject)) && !isObject(payload)) {
        result.reason = "INVALID_SHAPE"; return;
      }
      result.outcome = "passed";
      result.count = Array.isArray(payload) ? payload.length : 1;
      return payload;
    } catch (error) {
      result.reason = safeCodes.has(error?.code) ? error.code : "NETWORK_ERROR";
    }
  }
  const schema = await probe("root-schema", `/wapi/${version}/?_schema=1&_schema_version=2`, true);
  if (schema) {
    const supported = new Set(schema.supported_objects.map((entry) =>
      typeof entry === "string" ? entry : entry.name || entry.object || entry.type));
    let zones;
    const validContext = (value) => typeof value === "string" && value.trim().length > 0 &&
      value.length <= 2048 && !/[\u0000-\u001f\u007f]/.test(value);
    for (const { object, environmentBlock } of PROBES) {
      const path = `/wapi/${version}/${object}?_max_results=1`;
      // Environment prerequisite, not bypassable by schema advertisement or slow-statistics opt-in.
      if (environmentBlock) {
        results.push({ object, method: "GET", path, status: null, outcome: "blocked",
          count: null, ...environmentBlock });
        continue;
      }
      const skip = (reason) => results.push({ object, method: "GET", path, status: null,
        outcome: "skipped", count: null, reason });
      // Snapshot objects/fileop.html#restrictions explicitly excludes Read (retrieve).
      const reason = object === "fileop" ? "FILEOP_READ_UNSUPPORTED" :
        object === "threatprotection:statistics" && !includeSlowStatistics ?
          "PRIOR_TIMEOUT_SLOW_STATISTICS_OPT_IN_REQUIRED" :
          !supported.has(object) ? "NOT_ADVERTISED_BY_SCHEMA" : null;
      if (reason) { skip(reason); continue; }
      if (object === "allrpzrecords") {
        const zone = Array.isArray(zones) ? zones[0] : undefined;
        if (!zone || !validContext(zone.fqdn) ||
            (zone.view !== undefined && !validContext(zone.view))) {
          skip("NO_RPZ_ZONE_CONTEXT"); continue;
        }
        const view = zone.view === undefined ? "" : `&view=${encodeURIComponent(zone.view)}`;
        await probe(object, `${path}&zone=${encodeURIComponent(zone.fqdn)}${view}`, false,
          `${path}&zone=<existing-zone>${zone.view === undefined ? "" : "&view=<existing-view>"}`);
      } else if (object === "dhcp:statistics") {
        if (!supported.has("network")) { skip("CONTEXT_NOT_ADVERTISED_BY_SCHEMA"); continue; }
        const networks = await probe("network", `/wapi/${version}/network?_max_results=1`);
        if (networks === undefined) { skip("CONTEXT_LOOKUP_FAILED"); continue; }
        const ref = Array.isArray(networks) ? networks[0]?._ref : undefined;
        if (!validContext(ref) || !ref.startsWith("network/") || ref.length <= "network/".length) {
          skip("NO_DHCP_STATISTICS_CONTEXT"); continue;
        }
        await probe(object, `/wapi/${version}/${object}?statistics_object=${encodeURIComponent(ref)}`,
          false, `/wapi/${version}/${object}?statistics_object=<existing-network-ref>`);
      } else {
        const payload = await probe(object, path);
        if (object === "zone_rp") zones = payload;
      }
    }
  }
  const counts = Object.fromEntries(["passed", "failed", "skipped", "blocked"].map((outcome) =>
    [outcome, results.filter((result) => result.outcome === outcome).length]));
  return { timestamp: new Date().toISOString(), version, tlsVerified: !allowInsecureTls,
    ...counts, aborted: !schema, results };
}

export async function main(env = process.env) {
  if (!env.WAPI_HOST || !env.WAPI_USERNAME || !env.WAPI_PASSWORD) {
    console.error("Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD to run live example validation.");
    return 1;
  }
  const allowInsecureTls = env.WAPI_ALLOW_INSECURE_TLS === "1";
  if (allowInsecureTls) console.warn("Warning: TLS certificate verification is disabled.");
  try {
    const report = await runValidation({
      transport: createTransport({ host: env.WAPI_HOST, username: env.WAPI_USERNAME,
        password: env.WAPI_PASSWORD, allowInsecureTls }),
      version: env.WAPI_VERSION || "v2.13.7", allowInsecureTls,
      includeSlowStatistics: env.WAPI_INCLUDE_SLOW_STATISTICS === "1"
    });
    for (const result of report.results) {
      console.log(`${result.outcome.toUpperCase()} ${result.object}: ${result.reason || "VALID_JSON"}${result.status === null ? "" : ` HTTP ${result.status}`}`);
    }
    console.log(`Live example validation complete: ${report.passed} passed, ${report.failed} failed, ${report.skipped} skipped, ${report.blocked} blocked (skipped/blocked are coverage gaps, not passes).`);
    const directory = new URL("../test-results/live-examples/", import.meta.url);
    await mkdir(directory, { recursive: true });
    await writeFile(new URL("result.json", directory), `${JSON.stringify(report, null, 2)}\n`);
    return report.failed ? 1 : 0;
  } catch {
    console.error("Live example validation failed: CONFIGURATION_OR_REPORT_ERROR");
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = await main();
}
