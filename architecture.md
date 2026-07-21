# Documentation Architecture

## Source And Output Directory Structure

```text
new/
  README.md
  package.json
  package-lock.json
  eleventy.config.mjs
  src/
    content/
      index.md
      getting-started/
        methods.md
        data-formats.md
      workflows/
      reference/
        objects/
        structs/
        glossary.md
        restrictions.md
    data/
      nav.json
      objects.json
      status-codes.json
    includes/
      layouts/
      components/
    assets/
      css/
      js/
      img/
  scripts/
    audit-current-docs.mjs
    generate-content.mjs
    generate-openapi.mjs
    validate-links.mjs
    check-core-parity.mjs
    check-additional-parity.mjs
    check-struct-parity.mjs
    check-object-parity.mjs
    check-example-patterns.mjs
    check-openapi.mjs
    scan-secrets.mjs
    live-validate-schema.mjs
  tools/
    serve-docs.mjs
  dist/
    index.html
    openapi.json
    assets/
      swagger-ui/
    pagefind/
  index.html
```

## Markdown-To-HTML Processing Flow

1. Source Markdown and JSON data live under `new/src/`.
2. Generation scripts read `current/10.113.21.71/wapidoc/` as immutable source input.
3. Static guide bodies and object metadata are generated from `new/scripts/generate-content.mjs`, while legacy object metadata, endpoint support, restrictions, normal fields, search-only fields, delete arguments, legacy anchors, and existing descriptions are extracted into Markdown and JSON data.
4. Eleventy renders Markdown with layouts and reusable components into `new/dist/`.
5. Static assets are copied into `new/dist/assets/`.
6. Eleventy transforms normalize rendered headings and code blocks: each page keeps one `H1`, applicable `H2`/`H3` headings get stable IDs and accessible heading links, raw legacy headings are demoted as needed, and unlabeled raw `<pre>` blocks become `language-text`.
7. An Eleventy transform rewrites local root-relative links and assets to page-relative paths for portable offline use.
8. Pagefind indexes `new/dist/` for offline search when served through HTTP.
9. `generate-openapi.mjs` writes a deterministic OpenAPI 3.1 specification to `new/src/openapi.json`; Eleventy copies it to `new/dist/openapi.json` for the Swagger UI viewer.
10. Validation scripts scan generated HTML, internal links, assets, same-page anchors, headings, TOC targetability, code-block languages, offline portability, content parity, OpenAPI validity, example safety, and secrets.

## Templates And Reusable Components

- `base.njk`: HTML shell, metadata, header, sidebar, footer, scripts, and theme bootstrap.
- `new/index.html`: Portable launcher that sends direct filesystem and `--directory new` users to `dist/index.html`.
- `page.njk`: General guide layout.
- `endpoint.njk`: Endpoint/workflow layout with method, path, auth, parameters, examples, responses, and related links.
- `object.njk`: Object reference layout with generated object metadata, CRUD guidance, examples, and field tables.
- `code-tabs.njk`: Accessible language tabs for cURL, Python, Bash, and PowerShell examples.
- `parameter-table.njk`: Standard required/optional parameter table.
- `response-example.njk`: Success and error response examples.
- `callout.njk`: Notes, warnings, security notes, and troubleshooting sections.

## CSS And JavaScript Organization

- `tokens.css`: Color, spacing, typography, border, shadow, and code-block tokens.
- `theme.css`: Light/dark theme rules, system preference defaults, and manual override behavior.
- `docs.css`: Layout, navigation, cards, tables, tabs, buttons, form controls, code blocks, focus states, and responsive rules.
- `swagger.css`: Scoped Swagger UI overrides that map third-party explorer controls, panels, code blocks, dialogs, errors, and HTTP method badges to the documentation theme tokens.
- `theme.js`: Manual theme toggle and persistence.
- `tabs.js`: Keyboard-accessible language tabs and language preference persistence.
- `copy-code.js`: Copy buttons for code blocks.
- `search.js`: Pagefind search integration.
- `check-offline.mjs`: Generated-output portability checks for local links, runtime assets, dynamic imports, and hard-coded lab paths.
- `check-core-parity.mjs`: Verifies required core-guide anchors, visible TOC headings, introduction topic links, and behavior phrases against legacy WAPI semantics.
- `check-additional-parity.mjs`: Verifies migrated supplemental pages from legacy `additional/` content.
- `check-struct-parity.mjs`: Verifies generated struct/member headings and legacy anchors.
- `check-object-parity.mjs`: Compares all generated object pages with legacy object pages for required fields, field anchors, field examples, legacy aliases, duplicate IDs, metadata text, endpoint restrictions, relative H2 order, function sections, function inputs/outputs, and function TOC targetability.
- `check-example-patterns.mjs`: Rejects legacy credentials, unsafe `curl -k1` usage, hard-coded lab hosts, collection-targeted PUT/DELETE examples, object pages missing cURL, Python, Bash, or PowerShell examples, and workflow pages missing step headings or required language tabs.
- `check-headings.mjs`: Verifies one `H1` per page, no skipped heading levels, no duplicate IDs, direct IDs and accessible heading links for applicable `H2`/`H3` headings, and TOC generation from actual rendered headings.
- `check-code-blocks.mjs`: Verifies Markdown fence languages, rendered code-block language classes, absence of external highlighting CDNs, and required Python library documentation coverage.
- `check-openapi.mjs`: Verifies `openapi.json` structure, OpenAPI 3.1 usage, resolved local references, unique operation IDs, expected WAPI object/function coverage, generated Swagger UI assets, and credential hygiene.
- `check-proxy.mjs`: Verifies the local OpenAPI execution proxy preserves 2xx/4xx/5xx statuses and bodies, handles empty and invalid JSON responses, handles OPTIONS, enforces host allowlisting, rejects credentials in target URLs, gates TLS verification bypass, times out slow upstreams, and redacts sensitive headers.
- `main.js`: Navigation, mobile sidebar, TOC behavior, including heading IDs and legacy enclosing-section IDs, and progressive enhancement.
- `main.js`: Navigation, mobile sidebar, and generated on-page TOC behavior. The TOC is derived from actual rendered `H2` and `H3` headings and ignores heading-link affordance text.
- `base.njk`: Global navigation mirrors the legacy high-level TOC and uses native collapsible sections, including Methods, OpenAPI Explorer, Objects, Structs, and a generated list of all 282 WAPI object pages.

## Parity Validation Coverage

- `npm run validate` includes Markdown, link, HTML, offline, core parity, supplemental parity, struct parity, object parity, example-pattern, accessibility, and secret checks.
- Core parity currently validates 28 required anchors and behavior phrases, plus visible headings for legacy introduction topics and the Overview topic-link table.
- Supplemental parity validates 5 generated pages derived from legacy `additional/` HTML.
- Struct parity validates 1903 struct/member headings and anchors.
- Object parity validates all 282 object pages and expects meaningful legacy body anchors and relative H2 order to remain available in generated output, including 183 function sections across 54 function-bearing object pages.
- HTML smoke validation checks that the generated sidebar includes collapsible Methods, OpenAPI Explorer, Objects, and Structs navigation plus all 282 object links.
- Example validation requires every generated object page to include at least one object-level code-tab group covering cURL, Python, Bash, and PowerShell, including non-CRUD and function-only objects, plus a visible `Examples` heading, at least one visible operation example heading, and an on-page TOC container.
- Heading validation requires a semantic page outline, clickable accessible `H2`/`H3` headings, unique IDs, and TOC targetability from the rendered headings.
- Code-block validation requires supported fence languages, explicit rendered code-block language classes, local-only highlighting assets, and the generated Python library guide with `infoblox-client` and `ibx-sdk` source links.
- Workflow validation requires each generated workflow page to include step headings and cURL, Python, Bash, and PowerShell tabs; request-body workflows must use POST `/request`, and extensible-attribute workflows must include search, `extattrs+`, and `extattrs-` examples.
- `generate-content.mjs` preserves legacy object/module aliases, object-reference aliases, search-only/delete section aliases, short field-section anchors, target aliases, function/action anchors, and full WAPI definition aliases while ordering generated object pages around the legacy object-page TOC flow.
- `generate-openapi.mjs` models the documented WAPI API with OpenAPI 3.1, including 282 object tags, concrete object collection paths, generic opaque object-reference operations, request-object workflows, reusable schemas and parameters, and `x-wapi-functions` metadata for the 183 documented function calls.
- The sanitizer only replaces credential contexts and test passwords; it must not replace product/company names in technical prose or anchors.

## OpenAPI And Swagger UI

- `new/src/openapi.json` is generated; do not hand-edit it. Run `npm run generate` or `npm run build` to refresh it.
- OpenAPI 3.1.0 is used because Swagger UI and Redocly CLI support it and it aligns with JSON Schema semantics without forcing a 3.0 compatibility layer.
- The spec uses concrete object paths such as `/network` and `/record:a` for collection operations. Opaque object references are represented by `/{object_reference}` with `allowReserved: true`; browsers and Swagger UI may still require percent-encoded slashes and reserved characters.
- Function calls preserve real WAPI semantics through `_function` query parameters on `POST /{object}` and the generic object-reference POST operation. Function-specific metadata is exposed through `x-wapi-functions` instead of fake documentation-only paths.
- The Swagger UI viewer lives at `/openapi/`, loads `/openapi.json`, and uses local assets copied from `swagger-ui-dist` into `new/dist/assets/swagger-ui/`.
- Swagger UI is a third-party component, so `new/src/assets/css/swagger.css` intentionally overrides stable Swagger UI classes under `#swagger-ui` only. These overrides keep inputs, selects, textareas, buttons, endpoint rows, response panels, code blocks, authorization dialogs, validation errors, and disabled states readable in light and dark modes without changing vendored assets.
- The explorer adds a first-party execution settings panel above Swagger UI. Users choose an API server URL, WAPI version, request timeout, and direct-browser versus local-proxy execution mode. Runtime credentials remain in Swagger UI's authorization dialog and are not persisted by this bundle.
- Direct browser execution sends requests from the docs origin to the appliance origin. It requires the appliance to emit CORS response headers for the docs origin and requires the browser to trust the appliance certificate. Browser JavaScript cannot disable CORS enforcement or TLS certificate validation.
- A read-only preflight check against the validation appliance showed that `OPTIONS /wapi/v2.13.7/` returned `200 OK` but omitted `Access-Control-Allow-Origin`, `Access-Control-Allow-Methods`, and `Access-Control-Allow-Headers`; the certificate was self-signed. That confirms the current browser failure is CORS policy enforcement, distinct from authentication and API error responses.
- `new/tools/serve-docs.mjs` serves `new/dist/` and exposes a same-origin `__wapi_proxy` endpoint for local interactive execution. The proxy forwards allowlisted WAPI requests to the upstream API and returns upstream status, response headers, response body, timing, proxy metadata, and structured proxy errors.
- Proxy controls are intentionally local and explicit: the helper binds to `127.0.0.1`, requires `WAPI_PROXY_ALLOWED_HOSTS`, rejects credentials embedded in URLs, rejects unsupported protocols by default, strips unnecessary browser headers and cookies, redacts sensitive diagnostics, applies request and response size limits, applies timeouts, and does not log request bodies.
- Upstream TLS verification remains enabled by default. Proxy TLS verification bypass is available only when the helper is started with `WAPI_PROXY_ALLOW_INSECURE_TLS=1` and the user explicitly enables the per-request explorer toggle. The UI warns that disabling verification is development/troubleshooting-only and vulnerable to interception.
- The explorer response panel classifies API HTTP errors, authentication failures, CORS/browser blocks, TLS failures, network/proxy failures, and client-side explorer errors separately where browser APIs expose enough information. It displays status, status text, timing, request URL, method, response headers, response body, content type, response size, proxy/TLS status, timestamp, redacted request headers, body, and generated cURL.
- Direct `file://` mode may be blocked by browser restrictions when Swagger UI loads `openapi.json`; use `python3 -m http.server 8000 --directory new` for portable preview.

## Search Implementation

- Pagefind indexes generated static HTML after Eleventy builds `new/dist/`.
- Search runs entirely client-side from committed files when served through a local static server.
- Direct `file://` mode displays a search fallback because browsers commonly block Pagefind index and WebAssembly loading from filesystem URLs.
- Search UI appears in the header/sidebar.
- Search results include title, excerpt, section URL, and content type.
- Search result links are normalized by `search.js` relative to the copied bundle location.

## Theme Implementation

- Default theme follows `prefers-color-scheme`.
- Manual toggle writes `light`, `dark`, or `system` to `localStorage`.
- CSS variables define all colors and are switched by `data-theme` on the document root.
- Shared tokens include input backgrounds, placeholder colors, focus ring color, and success/warning/error status colors so documentation UI and OpenAPI Explorer controls use the same light/dark theme contract.
- Theme script runs early to avoid flashing the wrong theme where practical.

## Code-Example Tab Structure

- Each example group renders as an ARIA `tablist`.
- Supported tabs are cURL, Python, Bash, and PowerShell.
- Arrow keys move between tabs.
- Selected language preference is stored in `localStorage` and applied across pages.
- Code blocks remain visible and readable if JavaScript is disabled.
- Inactive panels are hidden only after JavaScript initializes so all examples remain visible in no-JavaScript mode.
- Standalone code blocks receive runtime language labels and copy buttons from `copy-code.js` without changing copied code text.

## Heading And Anchor Rules

- `H1` is reserved for the page title supplied by the layout.
- `H2` is used for primary sections, `H3` for subsections, and `H4` only for detailed field-level subsections.
- Generated prose headings use sentence case unless preserving product names, HTTP methods, object names, field names, function names, or other literal identifiers.
- Anchor IDs are generated by lowercasing heading text, trimming whitespace, removing unsupported punctuation, preserving meaningful hyphens and underscores, normalizing whitespace to hyphens, and adding deterministic numeric suffixes for collisions.
- Existing IDs and legacy alias spans are preserved where practical; when a raw legacy section already owns an ID, the rendered heading receives a separate deterministic ID while the original section ID remains available as a compatibility target.
- Each applicable `H2` and `H3` includes an accessible heading-link control that points to the current page fragment and displays a visible `#` affordance on hover or keyboard focus.

## Python Library Guidance

- `getting-started/python-libraries.md` is generated from `generate-content.mjs` and linked from the Introduction navigation.
- The page summarizes `infoblox-client` and `ibx-sdk` using evidence from the public repositories, avoids unsupported official-support claims, and uses placeholders or environment variables for all hosts, credentials, versions, object names, and object references.
- External repository links to `https://github.com/infobloxopen/infoblox-client` and `https://github.com/Infoblox-PS/ibx-sdk` are allowlisted as documentation hyperlinks only; runtime assets, scripts, styles, fonts, and highlighting resources remain local-only.

## Build And Preview Workflow

```bash
cd new
npm install
npm run build
npm run preview
npm run preview:portable
npm run docs:serve
npm run validate
npm run check:openapi
```

`npm run preview` serves `new/dist/` as the web root. `npm run preview:portable` serves the whole `new/` directory, matching the copied-directory launch mode. `npm run docs:serve` serves `new/dist/` and the same-origin local WAPI proxy for interactive OpenAPI execution; set `WAPI_PROXY_ALLOWED_HOSTS` before using proxy mode. The generated docs can also be opened directly with `file://.../new/index.html` or `file://.../new/dist/index.html`; search requires HTTP serving and live OpenAPI execution requires HTTP serving.

## Dependency Choices And Rationale

- Eleventy: local static generation, simple Markdown pipeline, no hosted service.
- Markdown-it plugins: heading anchors, containers, attributes, and table support.
- PrismJS: local build-time syntax highlighting for JSON, XML/markup, HTTP, shell/cURL, Python, and PowerShell.
- Pagefind: static offline search index.
- markdownlint-cli2: source Markdown consistency.
- html-validate: generated HTML quality checks.
- pa11y or Playwright-based smoke tests: accessibility and JavaScript interaction checks.

## Live Validation Workflow

- Live validation scripts require `WAPI_HOST`, `WAPI_USERNAME`, and `WAPI_PASSWORD` environment variables.
- Scripts must never print credentials.
- Default live validation is read-only: version, schema root, object schema, and safe GET examples.
- Write validation requires explicit flags and must create temporary test objects with cleanup.
