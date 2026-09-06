import https from "node:https";

const host = process.env.WAPI_HOST;
const username = process.env.WAPI_USERNAME;
const password = process.env.WAPI_PASSWORD;
const version = process.env.WAPI_VERSION || "v2.13.7";
const allowInsecureTls = process.env.WAPI_ALLOW_INSECURE_TLS === "1";

if (!host || !username || !password) {
  console.error("Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD to run live validation.");
  process.exit(1);
}

if (allowInsecureTls) {
  console.warn("Warning: TLS certificate verification is disabled for this lab validation run.");
}

const data = await new Promise((resolve, reject) => {
  const request = https.request({
    hostname: host,
    path: `/wapi/${version}/?_schema=1&_schema_version=2`,
    method: "GET",
    rejectUnauthorized: !allowInsecureTls,
    headers: {
      Accept: "application/json",
      Authorization: `Basic ${Buffer.from(`${username}:${password}`).toString("base64")}`
    }
  }, (response) => {
    let body = "";
    response.setEncoding("utf8");
    response.on("data", (chunk) => { body += chunk; });
    response.on("end", () => {
      if (!response.statusCode || response.statusCode < 200 || response.statusCode > 299) {
        reject(new Error(`Schema validation failed with HTTP ${response.statusCode || "unknown"}`));
        return;
      }
      try {
        resolve(JSON.parse(body));
      } catch (error) {
        reject(new Error("Schema validation returned invalid JSON"));
      }
    });
  });
  request.setTimeout(30000, () => request.destroy(new Error("Schema validation timed out")));
  request.on("error", reject);
  request.end();
});

console.log(`Connected to WAPI ${data.requested_version || "unknown"}; supported objects: ${Array.isArray(data.supported_objects) ? data.supported_objects.length : "unknown"}`);
