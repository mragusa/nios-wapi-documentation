(function () {
  var container = document.getElementById("swagger-ui");
  var fallback = document.getElementById("swagger-file-fallback");
  if (!container || typeof window.SwaggerUIBundle !== "function") return;

  var elements = {
    apiUrl: document.getElementById("explorer-api-url"),
    apiVersion: document.getElementById("explorer-api-version"),
    timeout: document.getElementById("explorer-timeout"),
    directWarning: document.getElementById("explorer-direct-warning"),
    proxyWarning: document.getElementById("explorer-proxy-warning"),
    insecureLabel: document.getElementById("explorer-insecure-label"),
    insecureToggle: document.getElementById("explorer-allow-insecure-tls"),
    insecureWarning: document.getElementById("explorer-insecure-warning"),
    status: document.getElementById("explorer-connection-status"),
    results: document.getElementById("explorer-results")
  };

  var specUrl = new URL("../openapi.json", window.location.href).toString();
  var pendingRequest = null;
  var proxyStatus = null;
  var requestCounter = 0;
  var sensitiveHeaderPattern = /authorization|cookie|token|session|password|secret|key/i;

  if (window.location.protocol === "file:" && fallback) fallback.hidden = false;

  function getSwaggerSource() {
    if (window.location.protocol !== "file:") return { url: specUrl };
    var payload = document.getElementById("openapi-inline-spec");
    if (!payload) throw new Error("The inline OpenAPI specification is missing.");
    return { spec: JSON.parse(payload.textContent) };
  }

  function getMode() {
    var checked = document.querySelector('input[name="explorer-mode"]:checked');
    return checked ? checked.value : "direct";
  }

  function getTimeoutMs() {
    var value = Number(elements.timeout && elements.timeout.value);
    if (!Number.isFinite(value)) return 30000;
    return Math.min(Math.max(value, 1000), 120000);
  }

  function normalizeVersion(value) {
    var version = String(value || "v2.13.7").trim();
    return version.startsWith("v") ? version : "v" + version;
  }

  function escapeRegExp(value) {
    return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function configuredApiBase() {
    var raw = String(elements.apiUrl && elements.apiUrl.value || "").trim() || "https://example.infoblox.local";
    var base = new URL(raw);
    if (base.username || base.password) throw new Error("Do not embed credentials in the API server URL. Use Swagger UI authorization instead.");
    if (base.protocol !== "https:" && !(base.protocol === "http:" && base.origin === window.location.origin)) throw new Error("The API server URL must use HTTPS unless it targets the same origin as this development documentation server.");
    base.pathname = base.pathname.replace(/\/$/, "");
    var version = normalizeVersion(elements.apiVersion && elements.apiVersion.value);
    if (!(new RegExp("/" + escapeRegExp(version) + "$").test(base.pathname))) {
      base.pathname = base.pathname + "/wapi/" + version;
    }
    base.search = "";
    base.hash = "";
    return base;
  }

  function isSpecRequest(url) {
    try {
      var parsed = new URL(url, window.location.href);
      return parsed.href === specUrl || parsed.pathname.endsWith("/openapi.json") || parsed.pathname.includes("/assets/");
    } catch (error) {
      return false;
    }
  }

  function targetUrlFor(requestUrl) {
    var source = new URL(requestUrl, window.location.href);
    var base = configuredApiBase();
    var match = source.pathname.match(/\/wapi\/[^/]+(\/.*)?$/);
    var suffix = match ? match[1] || "/" : source.pathname;
    base.pathname = base.pathname.replace(/\/$/, "") + (suffix.startsWith("/") ? suffix : "/" + suffix);
    base.search = source.search;
    return base.toString();
  }

  function redactHeaders(headers) {
    var output = {};
    Object.entries(headers || {}).forEach(function (entry) {
      var name = entry[0];
      output[name] = sensitiveHeaderPattern.test(name) ? "<redacted>" : entry[1];
    });
    return output;
  }

  function headersToObject(headers) {
    if (!headers) return {};
    if (typeof headers.forEach === "function") {
      var result = {};
      headers.forEach(function (value, name) { result[name] = value; });
      return result;
    }
    return Object.assign({}, headers);
  }

  function formatBytes(value) {
    if (!Number.isFinite(value)) return "unknown";
    if (value < 1024) return value + " B";
    if (value < 1024 * 1024) return (value / 1024).toFixed(1) + " KiB";
    return (value / (1024 * 1024)).toFixed(1) + " MiB";
  }

  function statusText(status) {
    var map = { 200: "OK", 201: "Created", 204: "No Content", 400: "Bad Request", 401: "Unauthorized", 403: "Forbidden", 404: "Not Found", 409: "Conflict", 500: "Internal Server Error", 502: "Bad Gateway", 504: "Gateway Timeout" };
    return map[status] || "";
  }

  function clearResults() {
    if (!elements.results) return;
    elements.results.textContent = "";
  }

  function appendText(parent, tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    node.textContent = text;
    parent.appendChild(node);
    return node;
  }

  function appendCode(parent, title, text, language) {
    var wrapper = document.createElement("div");
    wrapper.className = "explorer-code-block";
    appendText(wrapper, "h4", null, title);
    var button = document.createElement("button");
    button.type = "button";
    button.className = "copy-button explorer-copy-button";
    button.textContent = "Copy";
    var pre = document.createElement("pre");
    pre.className = "code-block language-" + (language || "text");
    var code = document.createElement("code");
    code.className = "language-" + (language || "text");
    code.textContent = text || "";
    pre.appendChild(code);
    wrapper.appendChild(button);
    wrapper.appendChild(pre);
    button.addEventListener("click", function () {
      navigator.clipboard.writeText(code.textContent).then(function () { button.textContent = "Copied"; }, function () { button.textContent = "Copy failed"; });
    });
    parent.appendChild(wrapper);
  }

  function prettyBody(body, contentType) {
    var text = body == null ? "" : String(body);
    if (!text) return { text: "(empty response body)", language: "text", raw: "" };
    if (/json/i.test(contentType || "")) {
      try { return { text: JSON.stringify(JSON.parse(text), null, 2), language: "json", raw: text }; } catch (error) { return { text: text, language: "text", raw: text }; }
    }
    if (/xml/i.test(contentType || "")) {
      var formatted = text.replace(/></g, ">\n<");
      return { text: formatted, language: "xml", raw: text };
    }
    if (/html/i.test(contentType || "")) return { text: text, language: "html", raw: text };
    if (/octet-stream|application\/pdf|image\//i.test(contentType || "")) return { text: "Binary response omitted from formatted view.", language: "text", raw: text };
    return { text: text, language: "text", raw: text };
  }

  function curlFor(request) {
    if (!request) return "";
    var lines = ["curl --request " + request.method + " \\", "  --url " + JSON.stringify(request.url) + " \\"];
    Object.entries(request.headers || {}).forEach(function (entry) {
      lines.push("  --header " + JSON.stringify(entry[0] + ": " + entry[1]) + " \\");
    });
    if (request.body) lines.push("  --data " + JSON.stringify(request.body) + " \\");
    return lines.join("\n").replace(/ \\\s*$/, "");
  }

  function renderPending(request) {
    clearResults();
    var panel = elements.results;
    if (!panel) return;
    panel.className = "explorer-results pending";
    appendText(panel, "p", "status-pill warning", "Request running");
    appendText(panel, "p", null, request.mode === "proxy" ? "Request is being sent through the local proxy." : "Request is being sent directly by the browser.");
    appendCode(panel, "Request", JSON.stringify(request, null, 2), "json");
  }

  function renderResponse(details) {
    clearResults();
    var panel = elements.results;
    if (!panel) return;
    var status = Number(details.status || 0);
    var isError = status >= 400;
    var isAuth = status === 401 || status === 403;
    panel.className = "explorer-results " + (isError ? "error" : "success");
    appendText(panel, "p", "status-pill " + (isError ? "error" : "success"), status + " " + (details.statusText || statusText(status)));
    appendText(panel, "p", null, isAuth ? "Authentication or authorization failed. Verify credentials, permissions, and the selected WAPI endpoint." : details.mode === "proxy" ? "Response returned through the local proxy." : "Response returned directly to the browser.");

    var metadata = {
      timestamp: new Date().toISOString(),
      method: details.request && details.request.method,
      requestUrl: details.request && details.request.url,
      responseUrl: details.responseUrl,
      durationMs: details.durationMs,
      contentType: details.contentType || "unknown",
      responseSize: formatBytes(details.body ? details.body.length : 0),
      proxyStatus: details.mode === "proxy" ? "local proxy" : "direct browser",
      tlsVerification: details.tlsVerification || "browser/default"
    };
    appendCode(panel, "Response metadata", JSON.stringify(metadata, null, 2), "json");
    appendCode(panel, "Response headers", JSON.stringify(redactHeaders(details.headers), null, 2), "json");
    var formatted = prettyBody(details.body, details.contentType);
    appendCode(panel, "Response body", formatted.text, formatted.language);
    if (formatted.raw && formatted.raw !== formatted.text) appendCode(panel, "Raw response body", formatted.raw, "text");
    appendCode(panel, "Request details", JSON.stringify(details.request, null, 2), "json");
    appendCode(panel, "Generated cURL", curlFor(details.request), "bash");
  }

  function renderError(category, message, extra) {
    clearResults();
    var panel = elements.results;
    if (!panel) return;
    panel.className = "explorer-results error";
    appendText(panel, "p", "status-pill error", category);
    appendText(panel, "p", null, message);
    var help = {
      cors: "CORS is enforced by the browser. JavaScript cannot override missing Access-Control-Allow-Origin headers. Use proxy mode or configure the API server to allow this origin.",
      tls: "Browser JavaScript cannot disable certificate validation. Trust or replace the appliance certificate. Proxy TLS bypass is only for explicit local troubleshooting.",
      network: "Check DNS, routing, firewall rules, target host, and request timeout.",
      client: "Check explorer settings, server URL, API version, and request parameters."
    };
    appendText(panel, "p", null, help[category] || help.client);
    appendCode(panel, "Error details", JSON.stringify(Object.assign({ timestamp: new Date().toISOString(), category: category }, extra || {}), null, 2), "json");
    if (pendingRequest) appendCode(panel, "Last request", JSON.stringify(pendingRequest, null, 2), "json");
  }

  function updateModeUi() {
    var mode = getMode();
    if (elements.directWarning) elements.directWarning.hidden = mode !== "direct";
    if (elements.proxyWarning) elements.proxyWarning.hidden = mode !== "proxy";
    if (elements.insecureLabel) elements.insecureLabel.hidden = mode !== "proxy";
    if (elements.insecureWarning) elements.insecureWarning.hidden = !(mode === "proxy" && elements.insecureToggle && elements.insecureToggle.checked);
  }

  function updateProxyStatus() {
    if (!elements.status) return;
    if (window.location.protocol === "file:") {
      elements.status.className = "status-pill warning";
      elements.status.textContent = "Interactive execution requires HTTP serving";
      return;
    }
    fetch(new URL("/__wapi_proxy/status", window.location.origin).toString(), { cache: "no-store" })
      .then(function (response) { return response.ok ? response.json() : Promise.reject(new Error("proxy unavailable")); })
      .then(function (status) {
        proxyStatus = status;
        elements.status.className = "status-pill success";
        elements.status.textContent = "Local proxy available";
      })
      .catch(function () {
        proxyStatus = null;
        elements.status.className = "status-pill warning";
        elements.status.textContent = "Local proxy unavailable";
      });
  }

  document.querySelectorAll('input[name="explorer-mode"]').forEach(function (input) { input.addEventListener("change", updateModeUi); });
  if (elements.insecureToggle) elements.insecureToggle.addEventListener("change", updateModeUi);
  updateModeUi();
  updateProxyStatus();

  window.addEventListener("unhandledrejection", function (event) {
    if (!pendingRequest) return;
    var message = event.reason && event.reason.message || String(event.reason || "Request failed");
    if (/failed to fetch|networkerror|load failed/i.test(message)) {
      var category = pendingRequest.mode === "direct" ? "cors" : "network";
      renderError(category, message, { requestOrigin: window.location.origin, targetOrigin: pendingRequest.targetOrigin, mode: pendingRequest.mode });
    }
  });

  try {
    window.SwaggerUIBundle(Object.assign({}, getSwaggerSource(), {
      dom_id: "#swagger-ui",
      deepLinking: true,
      displayRequestDuration: true,
      filter: true,
      persistAuthorization: false,
      tryItOutEnabled: true,
      requestInterceptor: function (request) {
        if (isSpecRequest(request.url)) return request;
        var mode = getMode();
        var target;
        try {
          target = targetUrlFor(request.url);
        } catch (error) {
          renderError("client", error.message, { originalUrl: request.url });
          throw error;
        }
        var headers = Object.assign({}, request.headers || {});
        var summary = {
          id: ++requestCounter,
          timestamp: new Date().toISOString(),
          mode: mode,
          method: request.method || "GET",
          url: target,
          targetOrigin: new URL(target).origin,
          headers: redactHeaders(headers),
          body: request.body || "",
          timeoutMs: getTimeoutMs(),
          tlsVerification: mode === "proxy" && elements.insecureToggle && elements.insecureToggle.checked ? "disabled for proxy upstream" : mode === "proxy" ? "enabled for proxy upstream" : "browser/default"
        };
        pendingRequest = summary;
        renderPending(summary);

        if (mode === "proxy") {
          if (elements.insecureToggle && elements.insecureToggle.checked && (!proxyStatus || !proxyStatus.allowInsecureTlsBypass)) {
            renderError("tls", "The local proxy was not started with WAPI_PROXY_ALLOW_INSECURE_TLS=1, so upstream TLS bypass is not available.", summary);
          }
          request.url = new URL("/__wapi_proxy", window.location.origin).toString() + "?url=" + encodeURIComponent(target);
          request.headers = headers;
          request.headers["x-wapi-timeout-ms"] = String(getTimeoutMs());
          if (elements.insecureToggle && elements.insecureToggle.checked) request.headers["x-wapi-allow-insecure-tls"] = "1";
        } else {
          request.url = target;
        }
        return request;
      },
      responseInterceptor: function (response) {
        var headers = headersToObject(response.headers);
        var body = response.text || response.data || "";
        var contentType = headers["content-type"] || headers["Content-Type"] || "";
        renderResponse({
          mode: pendingRequest && pendingRequest.mode,
          status: response.status,
          statusText: response.statusText || statusText(response.status),
          responseUrl: response.url,
          durationMs: headers["x-wapi-proxy-duration-ms"] || response.duration,
          contentType: contentType,
          headers: headers,
          body: typeof body === "string" ? body : JSON.stringify(body),
          request: pendingRequest,
          tlsVerification: headers["x-wapi-proxy-tls-verification"] || (pendingRequest && pendingRequest.tlsVerification)
        });
        return response;
      },
      presets: [
        window.SwaggerUIBundle.presets.apis,
        window.SwaggerUIStandalonePreset
      ],
      layout: "StandaloneLayout"
    }));
  } catch (error) {
    if (fallback) fallback.hidden = false;
    renderError("client", "Swagger UI could not load openapi.json. Serve the documentation with a local static server and reload this page.", { message: error.message });
  }
}());
