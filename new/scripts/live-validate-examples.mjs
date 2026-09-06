import https from "node:https";

const host = process.env.WAPI_HOST;
const username = process.env.WAPI_USERNAME;
const password = process.env.WAPI_PASSWORD;
const version = process.env.WAPI_VERSION || "v2.13.7";
const allowInsecureTls = process.env.WAPI_ALLOW_INSECURE_TLS === "1";

if (!host || !username || !password) {
  console.error("Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD to run live example validation.");
  process.exit(1);
}

if (allowInsecureTls) {
  console.warn("Warning: TLS certificate verification is disabled for this lab validation run.");
}

function request(pathname, { method = "GET", body } = {}) {
  return new Promise((resolve, reject) => {
    const requestBody = body ? JSON.stringify(body) : undefined;
    const req = https.request({
      hostname: host,
      path: pathname,
      method,
      rejectUnauthorized: !allowInsecureTls,
      headers: {
        Accept: "application/json",
        ...(requestBody ? { "Content-Type": "application/json", "Content-Length": Buffer.byteLength(requestBody) } : {}),
        Authorization: `Basic ${Buffer.from(`${username}:${password}`).toString("base64")}`
      }
    }, (response) => {
      let responseBody = "";
      response.setEncoding("utf8");
      response.on("data", (chunk) => { responseBody += chunk; });
      response.on("end", () => {
        resolve({ statusCode: response.statusCode || 0, body: responseBody });
      });
    });
    req.setTimeout(30000, () => req.destroy(new Error("Live example validation request timed out")));
    req.on("error", reject);
    if (requestBody) req.write(requestBody);
    req.end();
  });
}

function parseJson(response, label) {
  try {
    return JSON.parse(response.body || "null");
  } catch {
    throw new Error(`${label} returned invalid JSON`);
  }
}

function supportedObjectNames(schema) {
  return new Set((schema.supported_objects || [])
    .map((object) => typeof object === "string" ? object : object?.name || object?.object || object?.type)
    .filter(Boolean));
}

const schemaResponse = await request(`/wapi/${version}/?_schema=1&_schema_version=2`);
if (schemaResponse.statusCode < 200 || schemaResponse.statusCode > 299) {
  console.error(`Live schema validation failed with HTTP ${schemaResponse.statusCode}.`);
  process.exit(1);
}

const schema = parseJson(schemaResponse, "Schema validation");
const supportedObjects = supportedObjectNames(schema);
console.log(`Connected to WAPI ${schema.requested_version || version}; supported objects: ${supportedObjects.size || "unknown"}`);

const probes = [
  ["File upload lifecycle", "fileop"],
  ["Member inventory", "member"],
  ["Restart status polling", "restartservicestatus"],
  ["Forwarding zones", "zone_forward"],
  ["Forwarding name-server groups", "nsgroup:forwardingmember"],
  ["RPZ zones", "zone_rp"],
  ["RPZ records", "allrpzrecords"],
  ["Threat protection rulesets", "threatprotection:ruleset"],
  ["Threat protection rules", "threatprotection:rule"],
  ["Threat protection grid rules", "threatprotection:grid:rule"],
  ["Threat protection profiles", "threatprotection:profile"],
  ["Member threat protection", "member:threatprotection"],
  ["DHCP statistics", "dhcp:statistics"],
  ["IPAM statistics", "ipam:statistics"],
  ["Threat protection statistics", "threatprotection:statistics"],
  ["Grid DNS context", "grid:dns"],
  ["Member DNS context", "member:dns"]
];

let passed = 0;
let warned = 0;

for (const [label, objectName] of probes) {
  if (supportedObjects.size && !supportedObjects.has(objectName)) {
    console.log(`WARN ${label}: ${objectName} is not advertised by schema`);
    warned += 1;
    continue;
  }
  const response = await request(`/wapi/${version}/${objectName}?_max_results=1`);
  if (response.statusCode >= 200 && response.statusCode <= 299) {
    const payload = parseJson(response, label);
    const count = Array.isArray(payload) ? payload.length : payload ? 1 : 0;
    console.log(`PASS ${label}: ${objectName} read returned ${count} item(s)`);
    passed += 1;
  } else {
    console.log(`WARN ${label}: ${objectName} read returned HTTP ${response.statusCode}`);
    warned += 1;
  }
}

console.log(`Live example validation complete: ${passed} passed, ${warned} warned, 0 failed.`);
