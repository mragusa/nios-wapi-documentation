# Infoblox WAPI Documentation Modernization Plan

## Current-State Findings

- The existing documentation is a Sphinx-generated static HTML set at `current/10.113.21.71/wapidoc/`.
- The current set contains 307 tracked files, including 292 HTML pages, 282 object reference pages, 6 supplemental pages, Sphinx indexes, search data, and local static assets.
- `new/` is currently empty and is the target for the modernized documentation source and offline output.
- A read-only local link scan found no missing internal link targets, anchors, or local assets in the existing HTML.
- Existing examples are mostly cURL-only and include real-looking credentials such as `admin:testpw` and `admin:infoblox`.
- Existing examples prominently use `curl -k1`; the new documentation will default to TLS verification and isolate insecure TLS options to troubleshooting notes.
- Existing object pages include valuable object descriptions, references, restrictions, fields, search modifiers, field tables, and search-only fields.
- Existing UX uses the classic Sphinx theme, separate search page, duplicate legacy JavaScript includes, no manual theme toggle, no language tabs, and no copy controls.
- The original documentation under `current/` must remain unchanged.

## Proposed Documentation Architecture

- Use Markdown as the maintainable source format under `new/src/content/`.
- Use Eleventy to render static HTML into `new/dist/`.
- Commit `new/dist/` so the documentation remains browsable offline without requiring a local build.
- Use local CSS and JavaScript only; do not copy proprietary external web assets.
- Use generated data files for object inventory, navigation, endpoint summaries, and search metadata.
- Use reusable templates and components for endpoint pages, object references, code tabs, parameter tables, status-code tables, and response examples.
- Use Pagefind for offline client-side search.
- Generate page-relative links and asset references so `new/dist/` works from `file://`, from a copied directory, and when served below `/dist/`.
- Include a top-level `new/index.html` launcher for direct filesystem access and for serving the whole `new/` directory.
- Use PrismJS for syntax highlighting during build.
- Use vanilla JavaScript for theme selection, copy buttons, language tabs, sidebar behavior, and search wiring.

## Page Migration Strategy

- Treat `current/10.113.21.71/wapidoc/` as immutable input.
- Convert core WAPI concepts from `index.html` into Markdown guides.
- Split expanded core WAPI method and data-format parity content into dedicated `getting-started/methods.md` and `getting-started/data-formats.md` pages generated from `new/scripts/generate-content.mjs`.
- Convert supplemental pages from `additional/*.html` into focused guides and appendices.
- Generate a Markdown page for every object page in `objects/*.html`; all 282 object pages must be enriched.
- Preserve existing object names and create readable URLs such as `reference/objects/record-a/`.
- Preserve deep links by generating stable heading IDs and aliases where practical.
- Preserve current object metadata while adding modern endpoint context, examples, error guidance, and security notes.
- Extract normal fields, search-only fields, and delete arguments into structured field summaries/details while keeping legacy anchor aliases for migrated deep links.

## Content-Improvement Strategy

- Every object page should explain purpose, supported operations, object references, required and optional fields, searchable fields, common request patterns, success responses, error responses, status codes, security considerations, and related pages.
- Every API workflow should include cURL, Python, Bash, and PowerShell examples.
- Examples must use placeholders and environment variables, never real credentials.
- Examples should distinguish shell variables from literal API values.
- Python examples should use `requests`, `timeout`, `raise_for_status()`, and safe JSON handling.
- Bash examples should use `set -euo pipefail`, checked variables, and useful exit-status handling.
- PowerShell examples should use `Invoke-RestMethod`, `PSCredential`, `try/catch`, and explicit error handling.
- TLS verification is the default. Insecure TLS examples are allowed only in clearly labeled troubleshooting sections.
- Object-reference handling should be explained wherever a GET result is used for PUT or DELETE.
- Pagination, filtering, sorting, `_return_fields`, `_return_fields+`, `_max_results`, `_paging`, `_return_as_object`, and `_page_id` should be covered in common guides and cross-linked from object pages.
- GET, POST, PUT, DELETE, function calls, schema fetching, inheritance fetching, `_return_type`, `_method`, XML format rules, use flags, backward compatibility, naming, and object-reference syntax should preserve legacy core semantics in modern guide pages.

## Live Validation Strategy

- The appliance `https://10.113.21.71` is available for validation.
- Credentials must be supplied only through environment variables at runtime and must not be written to files, command examples, logs, generated output, commits, or planning artifacts.
- Read-only schema and GET validation can be run by scripts when `WAPI_HOST`, `WAPI_USERNAME`, and `WAPI_PASSWORD` are set.
- Controlled write validation must use clearly named temporary test objects and clean them up.
- Destructive/admin workflows such as user changes, service restarts, auth changes, and broad deletes require explicit approval before live execution.

## Build-System Recommendation

- Use Eleventy because it produces static HTML, works well with Markdown, has a small runtime surface, and is easy to run locally.
- Use Pagefind because it creates a static offline search index without requiring an external service.
- Use npm scripts for repeatable commands: build, preview, validation, link checks, Markdown checks, HTML checks, accessibility checks, and secret scans.
- Avoid hosted services and remote runtime dependencies in the generated output.

## Styling And Dark-Mode Approach

- Use an Infoblox-inspired green and white light-mode palette implemented as local CSS design tokens.
- Use `prefers-color-scheme` for default dark-mode detection.
- Add a manual theme toggle persisted in `localStorage` when available.
- Keep contrast accessible in both themes.
- Use responsive layouts for desktop, tablet, and mobile.
- Use visible focus states and keyboard-accessible controls.

## Search And Navigation Approach

- Generate a structured navigation model from source content and object inventory.
- Add persistent sidebar navigation with filtering/search affordances.
- Add a sticky in-page table of contents on larger screens.
- Collapse navigation and table of contents on mobile.
- Use Pagefind for full-text search across committed offline HTML.
- Preserve readable URLs and stable section anchors for deep links.

## Accessibility Approach

- Provide skip links, semantic landmarks, descriptive headings, visible focus indicators, and keyboard-operable controls.
- Implement code language tabs as ARIA tablists with arrow-key support.
- Ensure copy buttons and theme controls have accessible names.
- Validate representative pages with automated accessibility tooling.
- Respect reduced-motion preferences.

## Git Workflow

- Work on branch `docs/modernize-wapi`.
- Keep commits small and logical if commits are requested.
- Review `git status`, `git diff`, and recent history before committing.
- Do not rewrite history, force-push, run destructive Git commands, or delete original documentation.
- Protect credentials, caches, logs, temporary files, and dependency folders from commits.
- Commit `new/dist/` as the offline documentation deliverable.

## Validation Strategy

- Run a local build and confirm `new/dist/` is generated.
- Run local preview against generated files.
- Validate direct filesystem mode by checking `new/index.html`, `new/dist/index.html`, and nested generated pages for portable relative assets and visible API content.
- Validate local-server mode with both `new/dist/` as the server root and `new/` as the portable bundle root.
- Check internal links and local assets.
- Fail validation on root-relative generated URLs, external runtime assets, broken same-page anchors, hard-coded lab IP addresses in generated output, and non-portable dynamic imports.
- Check Markdown formatting.
- Validate representative generated HTML.
- Run accessibility smoke tests.
- Run object parity checks that compare generated object pages against all legacy object pages for field anchors, field examples, legacy aliases, duplicate IDs, and operation semantics.
- Verify code copy buttons, language tabs, search, theme toggle, and responsive layout.
- Run a secret scan over source and generated output.
- Validate generated `openapi.json` with OpenAPI tooling and repository-specific checks for resolved references, unique operation IDs, expected object/function coverage, local Swagger UI assets, and credential hygiene.
- Confirm `git diff -- current/10.113.21.71/wapidoc` is empty.
- Review final `git status --short --untracked-files=all`.

## OpenAPI And Swagger UI Strategy

- Generate a standards-compliant `openapi.json` from the immutable legacy WAPI documentation and normalized generated metadata instead of hand-maintaining a large specification.
- Use OpenAPI 3.1.0 because no existing dependency requires OpenAPI 3.0, Swagger UI supports 3.1, and 3.1 aligns with JSON Schema semantics.
- Treat `current/10.113.21.71/wapidoc/` as the authoritative source. Use generated Markdown and `new/src/data/objects.json` as normalized supporting metadata only.
- Model real WAPI endpoint semantics: collection GET, create POST, object-reference GET/PUT/DELETE, request-object POST, and function calls only where the documentation supports them.
- Model documented function calls with the standard WAPI form, using `POST /{object}?_function={function_name}` and `POST /{object_reference}?_function={function_name}` where the source documentation supports reference-targeted functions.
- Do not create virtual function paths that are not real WAPI endpoints. Use `_function` query parameters, reusable function schemas, and `x-wapi-functions` vendor metadata for function-specific descriptions, inputs, outputs, restrictions, and examples.
- Model object references as opaque path values with a reusable `object_reference` path parameter and document Swagger UI/browser limitations around encoded slashes and reserved characters.
- Represent HTTP Basic authentication and certificate-based authentication without embedding credentials or configuring Swagger UI with stored secrets.
- Add a local Swagger UI viewer that loads committed local assets and `openapi.json` without CDN dependencies. Try It Out requires the user to supply the API host and credentials and to trust the appliance TLS certificate in the browser.
- The generated OpenAPI coverage includes 282 object tags, 274 collection GET paths, 166 object/request POST paths, generic object-reference GET/PUT/DELETE operations annotated with supported object lists, 183 function calls across 54 objects, and reusable error, paging, object-reference, object, create, update, function input, and function output schemas.

## OpenAPI Execution And CORS Strategy

- Root cause: direct Swagger UI execution is a cross-origin browser request from the local documentation origin to the appliance origin. The browser sends a preflight when Authorization, Content-Type, or similar headers are present.
- A TLS-bypassed `OPTIONS` probe to the validation appliance reached the server and returned `HTTP/1.1 200 OK`, but the response omitted `Access-Control-Allow-Origin`, `Access-Control-Allow-Methods`, and `Access-Control-Allow-Headers`. The browser therefore blocks the request before Swagger UI can inspect the API response.
- The same probe showed a self-signed appliance certificate. Browser JavaScript cannot disable TLS verification, so direct browser mode requires a browser-trusted appliance certificate.
- Preferred server-side CORS fix, where supported by the API server, is to allow the exact documentation origin and required request headers. Do not use `Access-Control-Allow-Origin: *` with credentials.
- Practical local solution is a same-origin localhost proxy served with the documentation. Browser requests go to the docs origin; the proxy forwards to the allowlisted WAPI upstream and returns the upstream status, headers, and body.
- The proxy must not be an open proxy. It binds to localhost, requires `WAPI_PROXY_ALLOWED_HOSTS`, rejects malformed URLs, rejects credentials embedded in URLs, rejects unsupported protocols by default, strips browser-only and hop-by-hop headers, avoids forwarding cookies, redacts sensitive diagnostics, applies timeouts, and enforces request/response size limits.
- Upstream TLS verification stays enabled by default. TLS verification bypass is permitted only when the proxy process is started with `WAPI_PROXY_ALLOW_INSECURE_TLS=1` and the user explicitly enables the per-request UI toggle. The UI must warn that this is development/troubleshooting-only and vulnerable to interception.
- Direct browser mode remains available for environments that correctly configure CORS and browser-trusted TLS. The explorer must not hide direct-mode browser errors or imply JavaScript can override CORS or TLS validation.
- The explorer should show a persistent execution panel with request mode, final URL, redacted headers, request body, generated cURL, HTTP status, response headers, response body, timing, proxy status, TLS-verification mode, timestamp, and clear categories for API response, CORS, TLS, network, authentication, proxy, and client-side errors.

## UI And Theme Review Status

- Reviewed the current documentation layout, sidebar navigation, page-level TOC behavior, theme variables, responsive rules, and OpenAPI Explorer integration.
- Identified the primary navigation inconsistency as a template-structure issue: Methods and Objects used native collapsible sections while OpenAPI Explorer and Structs were standalone links.
- Standardized Methods, OpenAPI Explorer, Objects, and Structs on the same native collapsible sidebar pattern with shared heading weight, disclosure marker, indentation, active-page indicator, hover state, focus state, borders, and mobile wrapping.
- Added shared light/dark tokens for input surfaces, placeholders, disabled controls, focus rings, and success/warning/error status colors.
- Reworked scoped Swagger UI overrides so the OpenAPI Explorer inherits the documentation theme for panels, endpoint summaries, HTTP method badges, form controls, request bodies, response panels, code blocks, modals, tabs, disabled states, and validation errors.
- Added a first-party OpenAPI execution settings and results layer that distinguishes direct browser mode from local proxy mode, explains the confirmed CORS failure, and exposes response/status details outside Swagger UI's default response table.
- Added a localhost docs/proxy helper with host allowlisting, timeout and size controls, sensitive-header redaction, structured proxy errors, OPTIONS handling, response status preservation, and explicit upstream TLS-bypass gating.
- Preserved offline compatibility by styling local `swagger-ui-dist` assets without adding CDNs, remote fonts, remote icons, or inline runtime dependencies.

## Content-Parity Status

- Automated parity coverage is now part of `new/package.json` `npm run validate` and compares generated output against `current/10.113.21.71/wapidoc/`.
- Core guide parity checks cover 28 required anchors and behavior phrases for overview, authentication, transport/TLS, methods, schema fetching, inheritance fetching, data formats, XML, errors, object references, extensible attributes, and sample paging, plus visible headings and Overview topic links for legacy introduction topics.
- Supplemental parity checks cover 5 generated supplemental pages from legacy `additional/` content.
- Struct parity checks cover 1903 legacy struct/member headings and anchors.
- Object parity checks cover all 282 legacy object pages, including required create fields, field anchors, field examples, legacy object/field/function aliases, duplicate generated IDs, relative H2 order, field metadata text, operation restrictions, and 183 function sections across 54 function-bearing object pages.
- Example pattern checks reject legacy sample credentials, unsafe `curl -k1` usage, hard-coded lab hosts in generated output, collection-targeted PUT/DELETE examples, any generated object page missing cURL, Python, Bash, PowerShell, visible Examples/operation headings, or an on-page TOC container, and any workflow page missing step headings or required language tabs.
- Generated non-standard object pages now include multi-language examples for request-object POST workflows, function-call-only objects, and `deleted_objects` retrieval through `db_objects`; all function-bearing object pages also include concise function-call guidance before preserved legacy function details.
- Generated workflow pages now include step-by-step network, DNS record, extensible-attribute, and request-body batch examples with cURL, Python, Bash, and PowerShell tabs.
- Generated object pages now preserve meaningful legacy body anchors, including module/object aliases, object-reference aliases, search-only/delete section aliases, short field-section anchors, function/action anchors, target aliases, and full WAPI definition aliases.
- Generated object pages now follow the legacy object-page TOC flow and place modern endpoints, security, examples, and usage guidance around that flow rather than before all legacy material.
- The global sidebar now mimics the legacy top-level TOC and includes a collapsible generated list of all 282 WAPI objects.
- The OpenAPI Explorer now provides a local Swagger UI viewer backed by generated `openapi.json` and local `swagger-ui-dist` assets.
- The primary sidebar sections for Methods, OpenAPI Explorer, Objects, and Structs now share the same collapsible navigation component and validation coverage.
- The sanitizer was corrected to avoid replacing the product/company name `Infoblox` with password placeholders while still removing credential contexts such as `admin:infoblox`, `admin:testpw`, and legacy password prose.
- Added a generated `Getting Started > Python libraries` page covering `infoblox-client` and `ibx-sdk` with conservative, source-evidenced wording, installation, authentication, basic usage, CRUD examples, error handling, TLS guidance, limitations, and comparison notes.
- Standardized generated prose headings toward sentence case while preserving literal identifiers, product names, object names, field names, function names, HTTP methods, and legacy anchors.
- Added render-time heading normalization so every applicable `H2` and `H3` has a stable direct ID, accessible heading link, and TOC target; migrated raw supplemental `H1` headings are demoted under the page title.
- Added build-time heading and code-block validation for semantic outlines, duplicate IDs, clickable heading anchors, rendered code-block language classes, supported fence languages, Python-library coverage, and external highlighting asset prevention.
- Added local Prism support and theme-aware token colors for Bash/cURL, Python, PowerShell, JSON, XML/markup, HTTP, and text code blocks.
- Improved generated cURL, Python, Bash, PowerShell, function-call, and request-object examples with concise comments for placeholders, authentication, endpoint selection, payload purpose, response parsing, and error detection.
- Latest OpenAPI Explorer finding: direct requests to the validation appliance fail because the preflight response omits CORS allow headers. This is separate from the self-signed certificate and from WAPI authentication or API-generated error responses.
- Latest completed checks: `npm run build`, `npm run validate`, `npm run check:openapi`, `npm audit --audit-level high`, `git diff --check`, `git diff --name-only -- current/10.113.21.71/wapidoc`, OpenAPI static-server smoke testing, and live read-only schema validation all passed.
- No separate `parity-report.md` is maintained; this section and `todo.md` are the source of truth for parity status.

## Risks, Assumptions, And Questions

- Enriching all 282 pages is broad; the implementation will combine generated enrichment with object-specific metadata and manually improved common workflow guidance.
- Live write validation is risky and should be limited unless explicitly approved.
- Some representative API examples may not be executable for every object without a prepared NIOS data model; examples should clearly use placeholders and safe assumptions.
- Existing generated HTML is the primary available source; no original Sphinx source was found.
- `new/dist/` will increase repository size but is required for offline use.
