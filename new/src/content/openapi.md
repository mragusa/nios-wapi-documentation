---
layout: "layouts/page.njk"
title: "OpenAPI Explorer"
description: "Interactive Swagger UI viewer for the generated WAPI OpenAPI specification."
section: "OpenAPI"
permalink: "/openapi/index.html"
extraCss:
  - "/assets/swagger-ui/swagger-ui.css"
  - "/assets/css/swagger.css"
extraScripts:
  - "/assets/swagger-ui/swagger-ui-bundle.js"
  - "/assets/swagger-ui/swagger-ui-standalone-preset.js"
  - "/assets/js/swagger-init.js"
---

<div class="swagger-shell">
  <div class="callout info"><strong>Generated specification:</strong> This page loads <a href="/openapi.json"><code>openapi.json</code></a>, generated from the WAPI documentation source. Function calls preserve the documented <code>_function</code> query-parameter model rather than inventing virtual endpoints.</div>

  <div class="callout security"><strong>Try It Out:</strong> Swagger UI does not store credentials in this bundle. Supply authorization only at runtime with the Swagger UI <strong>Authorize</strong> control. Direct browser execution requires the appliance to allow this documentation origin with CORS headers and requires a browser-trusted appliance TLS certificate. A same-origin HTTP development reverse proxy may also be used when it exposes a versioned WAPI base path such as <code>/wapi-doc/v2.13.7</code>.</div>

  <div class="callout warning"><strong>CORS note:</strong> If the API does not return <code>Access-Control-Allow-Origin</code>, the browser blocks direct cross-origin requests before JavaScript can read the response. Use the local proxy workflow below or configure CORS on the API server. Do not use <code>no-cors</code>; it hides the response and does not make the API call usable.</div>

  <div id="swagger-file-fallback" class="callout warning" hidden><strong>Local file mode:</strong> The explorer renders its inline specification when opened from <code>file://</code>. Interactive API calls still require HTTP serving and, as applicable, CORS or the local proxy. For full interactive operation, serve the bundle with <code>python3 -m http.server 8000 --directory new</code> and open <code>http://localhost:8000/dist/openapi/</code>.</div>

  <section class="explorer-panel" aria-labelledby="explorer-settings-heading">
    <div class="explorer-panel-header">
      <div>
        <h2 id="explorer-settings-heading">Execution settings</h2>
        <p>Choose whether requests are sent directly by the browser or through the local same-origin proxy. For same-origin development reverse proxies, enter the full versioned proxy base path.</p>
      </div>
      <p id="explorer-connection-status" class="status-pill warning">Checking proxy status</p>
    </div>

    <div class="explorer-settings-grid">
      <label for="explorer-api-url">API server URL
        <input id="explorer-api-url" type="url" value="https://example.infoblox.local" autocomplete="off" spellcheck="false">
      </label>

      <label for="explorer-api-version">API version
        <input id="explorer-api-version" type="text" value="v2.13.7" autocomplete="off" spellcheck="false">
      </label>

      <label for="explorer-timeout">Request timeout, milliseconds
        <input id="explorer-timeout" type="number" min="1000" max="120000" step="1000" value="30000">
      </label>

      <fieldset class="explorer-mode-group">
        <legend>Request mode</legend>
        <label><input type="radio" name="explorer-mode" value="direct" checked> Direct browser request</label>
        <label><input type="radio" name="explorer-mode" value="proxy"> Local proxy request</label>
      </fieldset>
    </div>

    <div id="explorer-direct-warning" class="explorer-warning" role="note">
      <strong>Direct mode:</strong> The browser sends requests directly to the API. This works only when the API permits this documentation origin with CORS response headers and the certificate is trusted by the browser. JavaScript cannot override CORS or disable browser TLS verification.
    </div>

    <div id="explorer-proxy-warning" class="explorer-warning" role="note" hidden>
      <strong>Proxy mode:</strong> Start the local helper with <code>WAPI_PROXY_ALLOWED_HOSTS=&lt;api-host&gt; npm run docs:serve</code> and open the explorer from that helper. The proxy is bound to localhost, forwards only allowlisted upstream hosts, and redacts sensitive values from diagnostics.
    </div>

    <label id="explorer-insecure-label" class="explorer-insecure-toggle" hidden>
      <input id="explorer-allow-insecure-tls" type="checkbox">
      Disable upstream TLS verification for this proxied request
    </label>
    <div id="explorer-insecure-warning" class="callout security" hidden><strong>Security warning:</strong> Disabling upstream TLS verification makes the proxy-to-API connection vulnerable to interception. Use this only for local development or troubleshooting. Prefer trusting the appliance certificate authority or replacing the appliance certificate.</div>
  </section>

  <section class="explorer-panel" aria-labelledby="explorer-results-heading">
    <div class="explorer-panel-header">
      <div>
        <h2 id="explorer-results-heading">Execution result</h2>
        <p>After a request runs, this panel shows status, timing, response headers, response body, request details, and classified errors.</p>
      </div>
    </div>
    <div id="explorer-results" class="explorer-results" aria-live="polite">
      <p class="muted">No request has been executed yet.</p>
    </div>
  </section>

  <div id="swagger-ui" aria-label="Swagger UI OpenAPI explorer"></div>
</div>

<script id="openapi-inline-spec" type="application/json">{{ openapiInlineJson | safe }}</script>
