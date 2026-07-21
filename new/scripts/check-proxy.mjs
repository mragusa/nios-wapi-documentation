import http from "node:http";
import { createDocsServer, redactHeaders, validateTarget } from "../tools/serve-docs.mjs";

const failures = [];

function listen(server) {
  return new Promise((resolve) => server.listen(0, "127.0.0.1", () => resolve(server.address())));
}

function close(server) {
  return new Promise((resolve) => server.close(resolve));
}

function request(url, options = {}, body = "") {
  return new Promise((resolve, reject) => {
    const req = http.request(url, options, (res) => {
      const chunks = [];
      res.on("data", (chunk) => chunks.push(chunk));
      res.on("end", () => resolve({
        statusCode: res.statusCode,
        statusMessage: res.statusMessage,
        headers: res.headers,
        body: Buffer.concat(chunks).toString("utf8")
      }));
    });
    req.on("error", reject);
    if (body) req.write(body);
    req.end();
  });
}

function assert(condition, message) {
  if (!condition) failures.push(message);
}

const mock = http.createServer((req, res) => {
  if (req.url === "/slow") return;
  if (req.url === "/empty") {
    res.writeHead(204, { "x-upstream-empty": "1" });
    res.end();
    return;
  }
  if (req.url === "/bad-json") {
    res.writeHead(200, { "content-type": "application/json" });
    res.end("{not valid json");
    return;
  }
  if (req.url === "/client-error") {
    res.writeHead(401, { "content-type": "application/json", "set-cookie": "ibapauth=secret" });
    res.end(JSON.stringify({ Error: "AdmConProtoError: Unauthorized", code: "Client.Auth", text: "Unauthorized" }));
    return;
  }
  if (req.url === "/server-error") {
    res.writeHead(500, { "content-type": "text/plain" });
    res.end("server failed");
    return;
  }
  res.writeHead(200, { "content-type": "application/json", "x-upstream-method": req.method });
  res.end(JSON.stringify({ ok: true, method: req.method, auth: req.headers.authorization ? "present" : "missing" }));
});

const mockAddress = await listen(mock);
const allowed = `127.0.0.1:${mockAddress.port}`;
const proxy = createDocsServer({
  allowedHosts: [allowed],
  allowHttp: true,
  allowInsecureTlsBypass: false,
  requestLimitBytes: 4096,
  responseLimitBytes: 4096,
  timeoutMs: 200
});
const proxyAddress = await listen(proxy);
const proxyBase = `http://127.0.0.1:${proxyAddress.port}`;
const upstreamBase = `http://${allowed}`;

try {
  const ok = await request(`${proxyBase}/__wapi_proxy?url=${encodeURIComponent(`${upstreamBase}/ok`)}`, {
    method: "GET",
    headers: { Authorization: "Basic secret", Accept: "application/json" }
  });
  assert(ok.statusCode === 200, "proxy should preserve 2xx upstream status");
  assert(ok.headers["x-wapi-proxy"] === "local", "proxy should mark proxied responses");
  assert(JSON.parse(ok.body).auth === "present", "proxy should forward authorization without logging it");

  const clientError = await request(`${proxyBase}/__wapi_proxy?url=${encodeURIComponent(`${upstreamBase}/client-error`)}`);
  assert(clientError.statusCode === 401, "proxy should preserve 4xx upstream status");
  assert(!("set-cookie" in clientError.headers), "proxy should not forward Set-Cookie to the browser");
  assert(clientError.headers["x-wapi-proxy-redacted-headers"] === "set-cookie", "proxy should report redacted Set-Cookie headers");

  const serverError = await request(`${proxyBase}/__wapi_proxy?url=${encodeURIComponent(`${upstreamBase}/server-error`)}`);
  assert(serverError.statusCode === 500, "proxy should preserve 5xx upstream status");
  assert(serverError.body === "server failed", "proxy should preserve plain-text response bodies");

  const empty = await request(`${proxyBase}/__wapi_proxy?url=${encodeURIComponent(`${upstreamBase}/empty`)}`);
  assert(empty.statusCode === 204, "proxy should preserve empty response status");
  assert(empty.body === "", "proxy should preserve empty response bodies");

  const invalidJson = await request(`${proxyBase}/__wapi_proxy?url=${encodeURIComponent(`${upstreamBase}/bad-json`)}`);
  assert(invalidJson.statusCode === 200 && invalidJson.body === "{not valid json", "proxy should not parse or rewrite invalid JSON bodies");

  const options = await request(`${proxyBase}/__wapi_proxy?url=${encodeURIComponent(`${upstreamBase}/ok`)}`, { method: "OPTIONS" });
  assert(options.statusCode === 204, "proxy should handle OPTIONS locally");

  const disallowed = await request(`${proxyBase}/__wapi_proxy?url=${encodeURIComponent("https://example.com/wapi/v2.13.7/")}`);
  assert(disallowed.statusCode === 403, "proxy should reject disallowed upstream hosts");

  const credsInUrl = await request(`${proxyBase}/__wapi_proxy?url=${encodeURIComponent(`http://user:pass@${allowed}/ok`)}`);
  assert(credsInUrl.statusCode === 400, "proxy should reject credentials embedded in target URLs");

  const tlsBypass = await request(`${proxyBase}/__wapi_proxy?url=${encodeURIComponent(`${upstreamBase}/ok`)}`, {
    headers: { "x-wapi-allow-insecure-tls": "1" }
  });
  assert(tlsBypass.statusCode === 400, "proxy should reject TLS bypass unless the process explicitly permits it");

  const timeout = await request(`${proxyBase}/__wapi_proxy?url=${encodeURIComponent(`${upstreamBase}/slow`)}`);
  assert(timeout.statusCode === 504, "proxy should return 504 for upstream timeouts");

  const redacted = redactHeaders({ Authorization: "Basic secret", Cookie: "ibapauth=secret", Accept: "application/json" });
  assert(redacted.Authorization === "<redacted>" && redacted.Cookie === "<redacted>" && redacted.Accept === "application/json", "redactHeaders should redact sensitive values only");

  const validated = validateTarget(`${upstreamBase}/ok`, { allowedHosts: [allowed], allowHttp: true });
  assert(validated.ok, "validateTarget should allow explicitly allowed test upstreams");

  const metadata = validateTarget("http://169.254.169.254/latest/meta-data/", { allowedHosts: ["169.254.169.254"], allowHttp: true });
  assert(!metadata.ok && metadata.code === "metadata_target_rejected", "validateTarget should reject metadata-service targets even when allowlisted");
} finally {
  await close(proxy);
  await close(mock);
}

if (failures.length) {
  console.error("Proxy checks failed:");
  failures.forEach((failure) => console.error(`- ${failure}`));
  process.exit(1);
}

console.log("Proxy checks passed.");
