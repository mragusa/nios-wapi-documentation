const host = process.env.WAPI_HOST;
const username = process.env.WAPI_USERNAME;
const password = process.env.WAPI_PASSWORD;

if (!host || !username || !password) {
  console.error("Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD to run live validation.");
  process.exit(1);
}

const auth = Buffer.from(`${username}:${password}`).toString("base64");
const url = `https://${host}/wapi/v2.13.7/?_schema=1&_schema_version=2`;

const response = await fetch(url, {
  headers: {
    Accept: "application/json",
    Authorization: `Basic ${auth}`
  }
});

if (!response.ok) {
  console.error(`Schema validation failed with HTTP ${response.status}`);
  process.exit(1);
}

const data = await response.json();
console.log(`Connected to WAPI ${data.requested_version || "unknown"}; supported objects: ${Array.isArray(data.supported_objects) ? data.supported_objects.length : "unknown"}`);
