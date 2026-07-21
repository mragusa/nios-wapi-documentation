import fs from "node:fs";
import http from "node:http";
import https from "node:https";
import net from "node:net";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const defaultDocRoot = path.join(root, "dist");

const hopByHopHeaders = new Set([
  "connection",
  "keep-alive",
  "proxy-authenticate",
  "proxy-authorization",
  "te",
  "trailer",
  "transfer-encoding",
  "upgrade",
  "host",
  "origin",
  "referer",
  "cookie"
]);

const sensitiveHeaderPattern = /authorization|cookie|token|session|password|secret|key/i;
const defaultRequestLimit = 1024 * 1024;
const defaultResponseLimit = 5 * 1024 * 1024;
const defaultTimeoutMs = 30000;

const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".wasm": "application/wasm"
};

function splitList(value) {
  return String(value || "")
    .split(",")
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);
}

function normalizeHostPort(url) {
  return `${url.hostname.toLowerCase()}${url.port ? `:${url.port}` : ""}`;
}

function isMetadataAddress(hostname) {
  const host = hostname.toLowerCase();
  if (host === "169.254.169.254" || host === "metadata.google.internal") return true;
  if (net.isIP(host) === 4) {
    const parts = host.split(".").map(Number);
    return parts[0] === 169 && parts[1] === 254;
  }
  return false;
}

export function redactHeaders(headers = {}) {
  return Object.fromEntries(Object.entries(headers).map(([name, value]) => [
    name,
    sensitiveHeaderPattern.test(name) ? "<redacted>" : value
  ]));
}

export function validateTarget(rawTarget, options = {}) {
  let target;
  try {
    target = new URL(rawTarget);
  } catch (error) {
    return { ok: false, status: 400, code: "invalid_target_url", message: "Target URL is malformed." };
  }

  if (target.username || target.password) {
    return { ok: false, status: 400, code: "credentials_in_url", message: "Credentials must not be embedded in the target URL." };
  }

  if (target.protocol !== "https:" && !(options.allowHttp && target.protocol === "http:")) {
    return { ok: false, status: 400, code: "unsupported_protocol", message: "Only HTTPS upstream targets are allowed by default." };
  }

  const allowedHosts = (options.allowedHosts || []).map((item) => String(item).toLowerCase());
  const host = target.hostname.toLowerCase();
  const hostPort = normalizeHostPort(target);
  if (isMetadataAddress(target.hostname)) {
    return { ok: false, status: 403, code: "metadata_target_rejected", message: "Metadata-service targets are rejected." };
  }

  if (!allowedHosts.includes(host) && !allowedHosts.includes(hostPort)) {
    return { ok: false, status: 403, code: "target_not_allowed", message: "Target host is not in WAPI_PROXY_ALLOWED_HOSTS." };
  }

  return { ok: true, target };
}

function safeHeaders(headers = {}) {
  const output = {};
  for (const [name, value] of Object.entries(headers)) {
    const lower = name.toLowerCase();
    if (hopByHopHeaders.has(lower)) continue;
    if (lower.startsWith("sec-") || lower.startsWith("proxy-")) continue;
    if (lower === "x-wapi-target-url" || lower === "x-wapi-allow-insecure-tls" || lower === "x-wapi-timeout-ms") continue;
    output[name] = value;
  }
  return output;
}

function responseHeaders(headers = {}) {
  const output = {};
  const redacted = [];
  for (const [name, value] of Object.entries(headers)) {
    const lower = name.toLowerCase();
    if (hopByHopHeaders.has(lower)) continue;
    if (lower === "set-cookie") {
      redacted.push(name);
      continue;
    }
    output[name] = value;
  }
  if (redacted.length) output["x-wapi-proxy-redacted-headers"] = redacted.join(", ");
  return output;
}

function sendJson(res, status, payload) {
  const body = `${JSON.stringify(payload, null, 2)}\n`;
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "content-length": Buffer.byteLength(body)
  });
  res.end(body);
}

function readBody(req, limit) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > limit) {
        reject(Object.assign(new Error("Request body exceeds the proxy limit."), { code: "request_too_large" }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

async function handleProxy(req, res, options) {
  if (req.url === "/__wapi_proxy/status") {
    sendJson(res, 200, {
      proxy: "available",
      allowedHosts: options.allowedHosts,
      allowHttp: Boolean(options.allowHttp),
      allowInsecureTlsBypass: Boolean(options.allowInsecureTlsBypass),
      requestLimitBytes: options.requestLimitBytes,
      responseLimitBytes: options.responseLimitBytes
    });
    return;
  }

  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      allow: "GET,POST,PUT,DELETE,OPTIONS",
      "cache-control": "no-store"
    });
    res.end();
    return;
  }

  const requestUrl = new URL(req.url, "http://localhost");
  const rawTarget = requestUrl.searchParams.get("url") || req.headers["x-wapi-target-url"];
  if (!rawTarget) {
    sendJson(res, 400, { category: "proxy", code: "missing_target_url", message: "Proxy request is missing a target URL." });
    return;
  }

  const validation = validateTarget(rawTarget, options);
  if (!validation.ok) {
    sendJson(res, validation.status, { category: "proxy", code: validation.code, message: validation.message });
    return;
  }

  const requestedInsecureTls = req.headers["x-wapi-allow-insecure-tls"] === "1";
  if (requestedInsecureTls && !options.allowInsecureTlsBypass) {
    sendJson(res, 400, {
      category: "tls",
      code: "tls_bypass_not_enabled",
      message: "Upstream TLS verification bypass requires WAPI_PROXY_ALLOW_INSECURE_TLS=1 when starting the local proxy."
    });
    return;
  }

  let body;
  try {
    body = await readBody(req, options.requestLimitBytes);
  } catch (error) {
    sendJson(res, 413, { category: "proxy", code: error.code || "request_read_failed", message: error.message });
    return;
  }

  const timeoutHeader = Number(req.headers["x-wapi-timeout-ms"]);
  const timeoutMs = Number.isFinite(timeoutHeader) ? Math.min(Math.max(timeoutHeader, 1000), 120000) : options.timeoutMs;
  const started = Date.now();
  const target = validation.target;
  const client = target.protocol === "http:" ? http : https;
  const upstreamHeaders = safeHeaders(req.headers);
  upstreamHeaders.host = target.host;

  const upstreamReq = client.request({
    protocol: target.protocol,
    hostname: target.hostname,
    port: target.port || undefined,
    path: `${target.pathname}${target.search}`,
    method: req.method,
    headers: upstreamHeaders,
    rejectUnauthorized: !(requestedInsecureTls && options.allowInsecureTlsBypass)
  }, (upstreamRes) => {
    const headers = responseHeaders(upstreamRes.headers);
    headers["x-wapi-proxy"] = "local";
    headers["x-wapi-proxy-upstream-url"] = target.toString();
    headers["x-wapi-proxy-duration-ms"] = String(Date.now() - started);
    headers["x-wapi-proxy-tls-verification"] = requestedInsecureTls && options.allowInsecureTlsBypass ? "disabled" : "enabled";
    if (upstreamRes.statusMessage) res.writeHead(upstreamRes.statusCode || 502, upstreamRes.statusMessage, headers);
    else res.writeHead(upstreamRes.statusCode || 502, headers);

    let size = 0;
    upstreamRes.on("data", (chunk) => {
      size += chunk.length;
      if (size > options.responseLimitBytes) {
        upstreamReq.destroy();
        res.destroy(new Error("Upstream response exceeds the proxy limit."));
        return;
      }
      res.write(chunk);
    });
    upstreamRes.on("end", () => res.end());
  });

  upstreamReq.setTimeout(timeoutMs, () => upstreamReq.destroy(Object.assign(new Error("Upstream request timed out."), { code: "ETIMEDOUT" })));
  upstreamReq.on("error", (error) => {
    if (res.headersSent) {
      res.destroy(error);
      return;
    }
    const tlsCodes = new Set(["DEPTH_ZERO_SELF_SIGNED_CERT", "SELF_SIGNED_CERT_IN_CHAIN", "UNABLE_TO_VERIFY_LEAF_SIGNATURE", "CERT_HAS_EXPIRED", "ERR_TLS_CERT_ALTNAME_INVALID"]);
    const category = tlsCodes.has(error.code) ? "tls" : error.code === "ETIMEDOUT" ? "network" : "network";
    const status = error.code === "ETIMEDOUT" ? 504 : 502;
    sendJson(res, status, {
      category,
      code: error.code || "upstream_request_failed",
      message: tlsCodes.has(error.code)
        ? "The local proxy could not verify the upstream API certificate. Trust the certificate authority or explicitly enable proxy TLS bypass for troubleshooting."
        : error.message,
      proxy: "local",
      upstream: target.origin,
      durationMs: Date.now() - started
    });
  });

  if (body.length) upstreamReq.write(body);
  upstreamReq.end();
}

function serveStatic(req, res, docRoot) {
  const requestUrl = new URL(req.url, "http://localhost");
  let pathname = decodeURIComponent(requestUrl.pathname);
  if (pathname.endsWith("/")) pathname += "index.html";
  const filePath = path.resolve(docRoot, `.${pathname}`);
  if (!filePath.startsWith(path.resolve(docRoot))) {
    sendJson(res, 403, { category: "proxy", code: "static_path_rejected", message: "Static path is outside the documentation root." });
    return;
  }
  fs.stat(filePath, (statError, stat) => {
    if (statError || !stat.isFile()) {
      sendJson(res, 404, { category: "static", code: "not_found", message: "Documentation file was not found." });
      return;
    }
    res.writeHead(200, {
      "content-type": contentTypes[path.extname(filePath)] || "application/octet-stream",
      "content-length": stat.size,
      "cache-control": "no-store"
    });
    fs.createReadStream(filePath).pipe(res);
  });
}

export function createDocsServer(options = {}) {
  const config = {
    docRoot: options.docRoot || defaultDocRoot,
    allowedHosts: options.allowedHosts || splitList(process.env.WAPI_PROXY_ALLOWED_HOSTS),
    allowHttp: options.allowHttp ?? process.env.WAPI_PROXY_ALLOW_HTTP === "1",
    allowInsecureTlsBypass: options.allowInsecureTlsBypass ?? process.env.WAPI_PROXY_ALLOW_INSECURE_TLS === "1",
    requestLimitBytes: options.requestLimitBytes || Number(process.env.WAPI_PROXY_REQUEST_LIMIT_BYTES) || defaultRequestLimit,
    responseLimitBytes: options.responseLimitBytes || Number(process.env.WAPI_PROXY_RESPONSE_LIMIT_BYTES) || defaultResponseLimit,
    timeoutMs: options.timeoutMs || Number(process.env.WAPI_PROXY_TIMEOUT_MS) || defaultTimeoutMs
  };

  return http.createServer((req, res) => {
    if (req.url === "/__wapi_proxy/status" || req.url.startsWith("/__wapi_proxy?")) {
      handleProxy(req, res, config).catch((error) => {
        sendJson(res, 500, { category: "client", code: "proxy_internal_error", message: error.message });
      });
      return;
    }
    serveStatic(req, res, config.docRoot);
  });
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const host = process.env.DOCS_HOST || "127.0.0.1";
  const port = Number(process.env.DOCS_PORT || 8080);
  const server = createDocsServer();
  server.listen(port, host, () => {
    const address = server.address();
    console.log(`Serving documentation and local WAPI proxy at http://${address.address}:${address.port}/`);
    console.log(`Allowed upstream hosts: ${splitList(process.env.WAPI_PROXY_ALLOWED_HOSTS).join(", ") || "none configured"}`);
    console.log(`Upstream TLS verification bypass permitted by process: ${process.env.WAPI_PROXY_ALLOW_INSECURE_TLS === "1" ? "yes" : "no"}`);
  });
}
