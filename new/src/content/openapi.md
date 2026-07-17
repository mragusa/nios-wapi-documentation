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

  <div class="callout security"><strong>Try It Out:</strong> Swagger UI does not store credentials in this bundle. Supply a server host and credentials only at runtime, and use a browser profile that trusts the appliance TLS certificate before running interactive requests.</div>

  <div id="swagger-file-fallback" class="callout warning" hidden><strong>Local file mode:</strong> Some browsers block loading <code>openapi.json</code> from <code>file://</code>. Serve the bundle with <code>python3 -m http.server 8000 --directory new</code> and open <code>http://localhost:8000/dist/openapi/</code>.</div>

  <div id="swagger-ui" aria-label="Swagger UI OpenAPI explorer"></div>
</div>
