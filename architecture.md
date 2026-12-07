# Documentation Architecture

## Architecture Summary

The repository contains a preserved legacy WAPI HTML documentation set and a modern static documentation project. The legacy tree is immutable source input. The modern project extracts, normalizes, enriches, renders, validates, and commits an offline-capable documentation bundle.

## Version, evidence and checkpoint boundaries

| Layer | Current architecture / limit |
| --- | --- |
| Active 2.13.7 | Legacy-derived generator, reference pages, OpenAPI, examples and Explorer remain active. Both preserved appliance snapshots are immutable. |
| Preview 2.14 | Pinned official categories feed isolated previews; the exact approved compatibility overlay is a separate maintained transformation, not an edit to vendor cache bytes. |
| Proposal/approval separation | `new/sources/wapi-2.14.copy-selector-proposal.json` preserves the historical pending proposal. The separate hash-locked `wapi-2.14.copy-selector-approval-evidence.json` authorizes only the exact two preview enum moves. Reproduction with `--baseline-snapshot` needs private historical evidence; ordinary unit tests do not. |
| Serialization quarantine | Full original schemas, shape markers, source hashes and request/response contexts preserve uncertainty independently of enum lint. All 58 current blockers remain. |
| Operational evidence | Claims are qualified by exact version, target, source and context. Stored, inherited, overridden, effective and service-observed values are not interchangeable. |
| Lab execution | One guarded framework supports standard, authoritative-copy and same-view RPZ-copy scenarios with fixed target/version, exact identities, budgets, current refs and dependency-safe cleanup. It is not a general WAPI mutation client. |
| Evidence storage | Runtime/recovery artifacts are ignored and restricted locally. Tracked proposals retain sanitized summaries and hashes, not credentials or raw recovery references. Durable private retention is still an external decision. |
| Java | Generator/template experimentation stays isolated under ignored test results. Compilation repair does not establish wrapper correctness or authorize tracked adoption. |
| Execution state | `checkpoints.md` owns checkpoint state and handoffs; `todo.md` summarizes workstreams; `REQUIREMENTS_TRACEABILITY.md` maps all 67 requirement sections. |

CP-03 will establish a machine-readable coverage index keyed by version,
object/field/function, direction/method, behavior and client. That index and
the complete search/example denominators are not implemented merely by
creating the checkpoint register.

Proposal preparation verifies pinned raw node identities, canonical function
HTML, individual live outcomes and independent cleanup summaries. It preserves
the distinction between reconstructed requests and unrecorded raw wire
transcripts, plus the post-run implementation-commit timing and TLS limitation.
Neither a proposal nor its tests are authorization to change a schema.

Recovery currently writes manifest/result files directly and sequentially.
Crash-consistent replacement and fault injection are a CP-06 hardening task,
not an existing guarantee. Do not claim that cleanup always runs after an
unrecoverable interruption; reconcile ownership before any mutation retry.

The existing proxy security, offline assets, themes, navigation and Explorer
remain unchanged. Search/Explorer extensions require separate scoped review
and must preserve documented field-specific modifiers and trusted TLS defaults.

```text
current/10.113.21.71/wapidoc/
        |
        v
new/scripts/generate-content.mjs
new/scripts/generate-openapi.mjs
        |
        v
new/src/content/
new/src/data/
new/src/openapi.json
        |
        v
Eleventy layouts, local CSS, local JavaScript, and local Swagger UI assets
        |
        v
new/dist/
        |
        v
Offline HTML documentation, Pagefind search, and OpenAPI Explorer
```

## Source And Output Directory Structure

```text
.
├── README.md
├── architecture.md
├── changelog.md
├── plan.md
├── todo.md
├── current/
│   └── 10.113.21.71/wapidoc/
└── new/
    ├── README.md
    ├── package.json
    ├── package-lock.json
    ├── eleventy.config.mjs
    ├── redocly.yaml
    ├── index.html
    ├── src/
    │   ├── assets/
    │   │   ├── css/
    │   │   ├── img/
    │   │   └── js/
    │   ├── content/
    │   │   ├── getting-started/
    │   │   ├── reference/
    │   │   ├── workflows/
    │   │   ├── index.md
    │   │   └── openapi.md
    │   ├── data/
    │   ├── includes/
    │   │   └── layouts/
    │   └── openapi.json
    ├── scripts/
    ├── tools/
    │   └── serve-docs.mjs
    └── dist/
        ├── assets/
        ├── openapi/
        ├── pagefind/
        ├── reference/
        ├── workflows/
        ├── index.html
        └── openapi.json
```

No `architechture.md` file exists. `architecture.md` is the authoritative architecture document.

## Source-Of-Truth Files

| File Or Directory | Role |
| --- | --- |
| `current/10.113.21.71/wapidoc/` | Immutable legacy source material and parity baseline. |
| `new/scripts/generate-content.mjs` | Extracts and generates migrated Markdown content, object pages, guides, examples, anchors, and normalized object data. |
| `new/scripts/generate-openapi.mjs` | Generates the OpenAPI 3.1 specification. |
| `new/src/content/` | Modern Markdown source for guide, workflow, reference, object, struct, and Explorer pages. |
| `new/src/data/` | Generated navigation, object, structure, and status-code data used by templates and validation. |
| `new/src/includes/layouts/` | Eleventy layouts for the global page shell and object pages. |
| `new/src/assets/` | Source CSS, JavaScript, and image assets. |
| `new/src/openapi.json` | Generated OpenAPI source copied to `new/dist/openapi.json`. |
| `new/dist/` | Generated static deliverable committed for offline review. |
| `README.md` | Project-level modernization and stakeholder overview. |
| `new/README.md` | Documentation-set operational build, preview, validation, OpenAPI, proxy, and live-validation guide. |

## Build Flow

The `new/package.json` scripts define the build pipeline:

```text
npm run build
        |
        v
npm run generate
        |
        +-- node scripts/generate-content.mjs
        +-- node scripts/generate-openapi.mjs
        |
        v
npm run build:site
        |
        +-- node scripts/clean-swagger-assets.mjs
        +-- eleventy
        |
        v
npm run build:search
        |
        +-- node scripts/clean-pagefind.mjs
        +-- pagefind --site dist --output-path dist/pagefind
```

`npm run generate` refreshes source Markdown/data and `new/src/openapi.json`. `npm run build:site` renders static HTML and copies local assets. `npm run build:search` regenerates Pagefind search assets. `new/dist/` is committed because the documentation must be reviewable and portable without a local build.

## Content Conversion Flow

The content generator reads the legacy HTML and produces modern source artifacts. It preserves object names, object descriptions, supported methods, restrictions, normal fields, search-only fields, delete arguments, field metadata, examples, object-reference semantics, function sections, legacy aliases, and relevant anchors where practical.

Generated Python examples use a strict `ibx-sdk` policy. Executable Python blocks import `Gift` from `ibx_sdk.nios.gift`, initialize the client from environment variables, call `get`, `post`, `put`, `delete`, or `file_upload`, and avoid raw `requests` or executable `infoblox-client` snippets.

Generated Go examples use a strict `github.com/infobloxopen/infoblox-go-client/v2` policy. Generic object CRUD/read/search paths contain executable v2 connector examples. WAPI patterns not verified in the reviewed v2 client for the target WAPI `v2.13.7` documentation set, such as function-query and multipart-upload workflows, use non-code Go-client limitation callouts instead of raw standard-library WAPI request code.

Generated object pages are enriched with modern sections such as endpoint summaries, security notes, examples, field cards, operation guidance, and related links. Supplemental pages and common guides are normalized into Markdown while retaining WAPI semantics from the legacy pages. Workflow pages are generated for common operational tasks, including network lifecycle, DNS records, extensible attributes, request-body batches, file uploads, member deployment, zone forwarding, RPZ, security rules, and statistics polling.

## Object Category Generation

`generate-content.mjs` assigns generated object metadata to conservative product-oriented domains: DNS, DHCP, Traffic Control, Discovery, Cloud, Security, Administration, and Other / Needs Review. Cloud objects also receive AWS, GCP, or Azure subcategory metadata. The generated Object Index renders these categories while the sidebar object list remains alphabetical for now.

`check-object-categories.mjs` validates the category IDs, labels, Cloud subcategories, rendered category sections, and visible Other / Needs Review bucket so taxonomy drift fails `npm run validate`.

## Structure Relationship Generation

`generate-content.mjs` parses `current/10.113.21.71/wapidoc/additional/structs.html` as the authoritative structure catalog. It emits `new/src/data/structures.json` with all 254 `struct-*` anchors, conservative categories, nested structure references, and object/function usage links discovered from legacy object pages.

Object field type cells preserve legacy links such as `../additional/structs.html#struct-*` and normalize them to `/reference/structs/#struct-*`. The generated Structures page adds a category index and per-structure relationship summaries while preserving legacy struct/member anchors for parity checks.

## Generated Output

`new/dist/` is a static documentation bundle. It contains rendered HTML, local CSS and JavaScript, local images, generated `openapi.json`, local Swagger UI assets, and the Pagefind search index. Generated output is not the preferred source editing surface. Fix source Markdown, generation logic, templates, or assets, then rebuild.

The build also writes `new/dist/provenance.json`. This deterministic manifest
hashes the immutable legacy input, normalized modern source inputs, generators,
configuration, package lockfile, and generated output inventory. It records the
verified WAPI version and leaves unavailable export-date, appliance-build, and
archive-identity fields explicitly unknown. Its published source path is a
redacted logical path so lab addresses are not copied into the bundle.
`npm run check:provenance` detects
source/output drift without regenerating the site.

## Templates And Layouts

| Template | Purpose |
| --- | --- |
| `new/src/includes/layouts/base.njk` | HTML shell, metadata, header, search, sidebar, footer scripts, theme bootstrap, navigation, and TOC container. |
| `new/src/includes/layouts/page.njk` | General guide, workflow, reference, and OpenAPI page layout. |
| `new/src/includes/layouts/object.njk` | Object reference page layout and generated object metadata rendering. |

The global sidebar uses a Home link plus native `details` sections for Getting Started, Methods, OpenAPI Explorer, Objects, Structs, Reference Guides, and Workflows. Object navigation is generated from the object inventory. Struct navigation is generated from `structures.json` and grouped into conservative collapsible categories, with ambiguous structures retained in `Uncategorized / needs review`.

## Styling System

CSS is split by responsibility:

| File | Responsibility |
| --- | --- |
| `new/src/assets/css/tokens.css` | Font, spacing, radius, shadow, layout width, sidebar width, and TOC width tokens. |
| `new/src/assets/css/theme.css` | Light, dark, and system color tokens. |
| `new/src/assets/css/docs.css` | Global layout, navigation, tables, forms, buttons, callouts, code blocks, focus states, field details, tabs, responsive behavior, and search presentation. |
| `new/src/assets/css/swagger.css` | Scoped Swagger UI and Explorer panel overrides mapped to documentation theme tokens. |

The styling system uses CSS custom properties so the main documentation UI, search UI, code examples, and OpenAPI Explorer share the same color and typography contract.

## Roboto Integration

Roboto is configured through local-first CSS tokens:

```css
:root {
  --font-family-body: "Roboto", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --font-family-code: "SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace;
  --font-sans: var(--font-family-body);
  --font-mono: var(--font-family-code);
}
```

This applies Roboto to body text, headings, navigation, table text, buttons, form controls, labels, notes, warnings, search interfaces, dialogs, panels, and Swagger UI overrides through shared font tokens. It does not apply Roboto to code-oriented content that uses the monospace token.

The repository does not bundle Roboto, does not use Google Fonts, and does not load remote font assets. If Roboto is installed locally, the browser uses it. Otherwise, the stack falls back to system UI fonts. This preserves offline operation and avoids adding font-licensing obligations without explicit approval.

## Theme Tokens

`theme.css` defines light and dark mode values for background, surfaces, text, muted text, borders, primary/accent colors, code colors, form states, placeholder text, focus rings, success/warning/error states, and syntax tokens.

Theme selection flow:

```text
Initial inline bootstrap in base.njk
        |
        v
Read localStorage key wapi-docs-theme when available
        |
        v
Set html[data-theme]
        |
        v
theme.js cycles system -> light -> dark and persists the choice
```

The inline bootstrap runs before deferred scripts to reduce wrong-theme flash where practical.

## JavaScript Architecture

| File | Responsibility |
| --- | --- |
| `new/src/assets/js/theme.js` | Theme toggle and localStorage persistence. |
| `new/src/assets/js/tabs.js` | ARIA language tabs and preferred language persistence. |
| `new/src/assets/js/copy-code.js` | Runtime code labels and copy-to-clipboard buttons. |
| `new/src/assets/js/search.js` | Pagefind loading, search fallback messaging, and result rendering. |
| `new/src/assets/js/main.js` | Mobile sidebar behavior, on-page TOC generation from rendered headings, and progressive enhancement for categorized structure navigation. |
| `new/src/assets/js/swagger-init.js` | Swagger UI initialization, Explorer request mode handling, proxy routing, request/response rendering, cURL generation, and error classification. |

All JavaScript is local and progressively enhances static HTML. Code examples remain visible without JavaScript because inactive tab panels are hidden only after JavaScript initializes.

## Table-Of-Contents Generation

The global sidebar is rendered by `base.njk`. The on-page TOC is generated client-side by `main.js` from actual rendered content headings, including migrated content-level headings, while excluding the page-title header. The TOC ignores heading-link affordance text so copied headings and TOC labels remain clean.

Object pages can be very long. The generated sidebar and on-page TOC provide complementary navigation: the sidebar moves across the documentation set, while the on-page TOC moves within the current page.

## Heading-Anchor Generation

`eleventy.config.mjs` normalizes headings during rendering. Rules include:

| Rule | Purpose |
| --- | --- |
| One page `H1` | Keeps a semantic page outline. |
| Demote extra migrated `H1` headings | Prevents legacy imported sections from breaking page structure. |
| Stable IDs for applicable `H2` and `H3` | Supports direct links and TOC targeting. |
| Accessible heading links | Adds visible `#` affordance on hover or keyboard focus. |
| Legacy alias preservation | Keeps old links working where practical. |

`check-headings.mjs` validates heading hierarchy, duplicate IDs, direct heading IDs, heading links, and TOC targetability.

## Syntax Highlighting

PrismJS runs at build time through the Eleventy Markdown fence renderer. Supported language mappings include Bash, shell, cURL, Go, HTTP, JSON, XML/markup, Python, PowerShell, Rust, and plain text. Syntax token colors are theme-aware through CSS variables. No external syntax-highlighting CDN is used.

Generated language tabs are ordered as cURL, Bash, Python, PowerShell, Go, and Rust. `tabs.js` persists the selected language with `wapi-docs-language` and falls back to the first available tab when a page does not include the stored language.

## OpenAPI Generation

The OpenAPI generator writes a deterministic OpenAPI 3.1 specification to `new/src/openapi.json`; Eleventy copies it to `new/dist/openapi.json`.

OpenAPI modeling rules:

| Rule | Implementation |
| --- | --- |
| Preserve real WAPI paths | Use documented collection paths such as `/network` and `/record:a`. |
| Preserve object-reference semantics | Use generic `/{object_reference}` operations with `allowReserved` where applicable. |
| Preserve function-call syntax | Use `_function` query parameters and `x-wapi-functions`, not fake virtual function paths. |
| Avoid credentials | Authentication schemes are modeled without embedded secrets. |
| Validate invariants | Custom checks and Redocly linting run through `npm run check:openapi`. |

Known limitation: opaque WAPI object references can contain slashes and reserved characters. Browser tooling may require percent-encoding even when the API treats the reference as one opaque value.

## Swagger UI Integration

Swagger UI assets are copied from `swagger-ui-dist` into `new/dist/assets/swagger-ui/` by the build. The Explorer page at `new/src/content/openapi.md` loads these local assets and `new/dist/openapi.json`.

`swagger.css` scopes third-party styling under `#swagger-ui` and maps endpoint rows, method badges, inputs, selects, textareas, buttons, request sections, response sections, modals, tabs, code blocks, errors, and disabled states to documentation tokens. Vendored Swagger UI files are not edited.

## Interactive Explorer Architecture

The Explorer adds first-party execution controls above Swagger UI:

| Control | Purpose |
| --- | --- |
| API server URL | Selects the target WAPI appliance origin. |
| API version | Appends the WAPI version when the URL does not already include it. |
| Timeout | Sends request timeout metadata to proxy mode. |
| Direct mode | Sends browser requests directly to the appliance. |
| Proxy mode | Sends same-origin requests to the local proxy endpoint. |
| Proxy status | Reports whether the local proxy status endpoint is reachable. |
| TLS bypass toggle | Requests upstream TLS verification bypass only in proxy mode. |
| Results panel | Shows status, headers, body, request metadata, timing, TLS/proxy status, generated cURL, and classified errors. |

`swagger-init.js` uses Swagger UI request and response interceptors to rewrite request targets, route proxy requests, redact sensitive display values, render pending state, render responses, and classify visible errors.

## Explorer Proxy Architecture

`new/tools/serve-docs.mjs` serves `new/dist/` and exposes:

```text
/__wapi_proxy/status
/__wapi_proxy?url=<encoded-target-url>
```

Proxy controls:

| Control | Behavior |
| --- | --- |
| Local binding | Defaults to `127.0.0.1`. |
| Host allowlisting | Requires `WAPI_PROXY_ALLOWED_HOSTS`. |
| Protocol validation | Allows HTTPS by default; HTTP is test-only unless explicitly allowed. |
| URL validation | Rejects malformed target URLs and credentials embedded in target URLs. |
| Metadata protection | Rejects metadata-service addresses even if explicitly allowlisted. |
| Header handling | Strips hop-by-hop, browser-only, proxy, origin, referer, and cookie headers. |
| Sensitive diagnostics | Redacts authorization, cookies, tokens, session values, passwords, secrets, and key-like headers from diagnostics. |
| Size limits | Applies request and response byte limits. |
| Timeout | Returns structured timeout errors. |
| OPTIONS | Handles preflight locally. |
| Status preservation | Preserves upstream 2xx, 4xx, and 5xx status and body where possible. |

`check-proxy.mjs` validates success, 4xx, 5xx, empty response, invalid JSON, OPTIONS, disallowed hosts, embedded credentials, metadata rejection, timeout behavior, TLS-bypass gating, and redaction.

## CORS Behavior

Direct browser mode is subject to browser CORS enforcement. If the appliance does not return `Access-Control-Allow-Origin` for the documentation origin, browser JavaScript cannot inspect the response. A validation probe confirmed that the appliance responded to `OPTIONS /wapi/v2.13.7/` with `200 OK` but omitted `Access-Control-Allow-Origin`, `Access-Control-Allow-Methods`, and `Access-Control-Allow-Headers`.

Proxy mode avoids browser cross-origin response blocking by sending requests to the same documentation origin and forwarding them server-side to the allowlisted upstream appliance.

## TLS Verification Behavior

Direct browser mode requires a browser-trusted appliance certificate. Browser JavaScript cannot disable certificate verification.

Proxy mode keeps upstream TLS verification enabled by default. Bypass requires both:

| Gate | Requirement |
| --- | --- |
| Process opt-in | Start with `WAPI_PROXY_ALLOW_INSECURE_TLS=1`. |
| Per-request opt-in | Enable the Explorer checkbox for upstream TLS verification bypass. |

This bypass affects only the local proxy-to-upstream connection. It is for local troubleshooting only and is vulnerable to interception.

## Offline Operation

Offline operation is supported by committed static output and local runtime assets. The build rewrites root-relative local links and asset references to page-relative paths so copied output remains portable. The top-level `new/index.html` launcher supports direct filesystem and portable-directory access patterns.

Browser restrictions still apply. Pagefind search and Swagger UI loading of `openapi.json` can be blocked from `file://`, so local HTTP serving is recommended for reliable interactive review.

## Validation Tools

| Script | Purpose |
| --- | --- |
| `validate-links.mjs` | Validates generated internal links and anchors. |
| `check-html.mjs` | Validates generated page structure and key UI guardrails. |
| `check-headings.mjs` | Validates heading hierarchy, IDs, heading links, and TOC targetability. |
| `check-code-blocks.mjs` | Validates code language classes, local highlighting, Python library coverage, and NIOS Go client page coverage. |
| `check-offline.mjs` | Validates offline portability and local-only runtime assets. |
| `check-core-parity.mjs` | Validates core guide semantic parity. |
| `check-additional-parity.mjs` | Validates supplemental-page parity. |
| `check-struct-parity.mjs` | Validates struct/member parity. |
| `check-structure-links.mjs` | Validates generated structure metadata, object/function relationship edges, nested references, and object-page structure links. |
| `check-structure-nav.mjs` | Validates rendered structure category navigation and controls. |
| `check-object-parity.mjs` | Validates all generated object pages against legacy object pages. |
| `check-object-categories.mjs` | Validates generated object category metadata, Cloud subcategories, and rendered Object Index category sections. |
| `check-example-patterns.mjs` | Validates example safety, generated CRUD headings, DELETE example coverage, workflow-specific markers, required language tabs, `ibx-sdk`-only Python blocks, and the Go-client-only policy. |
| `check-example-compilers.mjs` | Optionally compiles generated Go and Rust examples with local toolchains and a temporary Go module that requires `github.com/infobloxopen/infoblox-go-client/v2`. |
| `check-a11y-smoke.mjs` | Runs regex-based accessibility smoke checks. |
| `check-proxy.mjs` | Validates local proxy behavior and security gates. |
| `check-openapi.mjs` | Validates OpenAPI structure, coverage, assets, and credential hygiene. |
| `scan-secrets.mjs` | Scans documentation files for sensitive values. |
| `live-validate-schema.mjs` | Optional read-only live schema validation with credentials supplied by environment variables. |
| `live-validate-examples.mjs` | Optional read-only live probes for workflow-related objects using credentials supplied by environment variables. |
| `live-validate-go-client-examples.mjs` | Optional Go-client validation. Read-only probes run by default; mutation dry-run and live mutation modes require explicit target allowlisting, mutation opt-in, temporary zone ensure/cleanup, and sanitized evidence under ignored `new/test-results/live-go-client/`. |
| `playwright.config.mjs` | Runs optional browser QA across desktop and mobile Chromium, Firefox, and WebKit projects. |
| `write-browser-qa-record.mjs` | Writes `QA_BROWSER_REVIEW.md` from the latest Playwright JSON report. |

The compiler, browser, visual, OpenAPI consumer, live appliance, and full accessibility audit checks are intentionally separate from `npm run validate`. The compiler check requires `go`, `rustc`, `cargo`, and dependency resolution for temporary projects. Browser QA and visual regression checks require Playwright browser binaries and longer real-browser test runs. OpenAPI consumer checks use pinned `npx` tools for TypeScript, OpenAPI Generator, and Postman conversion, then write ignored generated SDK and collection artifacts under `test-results/`. Live appliance checks require runtime environment variables and do not commit credentials. The current validation suite still cannot replace a complete human screen-reader audit.

## Security Considerations

| Area | Control |
| --- | --- |
| Legacy credentials | Sanitized in generated examples and guarded by example checks and secret scanning. |
| Runtime credentials | Supplied through environment variables or Swagger UI runtime authorization, not committed files. |
| TLS defaults | TLS verification is the default; insecure TLS is isolated to explicit troubleshooting notes and proxy gates. |
| Proxy safety | Localhost binding, host allowlisting, metadata rejection, credential-in-URL rejection, cookie stripping, size limits, timeout limits, and redaction reduce open-proxy and leakage risks. |
| External assets | Runtime CSS, JavaScript, search, highlighting, Swagger UI, and fonts avoid remote dependencies. |
| Live validation | Read-only by default for schema, workflow, and Go-client probes. Go-client mutation validation requires explicit target allowlisting, `WAPI_GO_CLIENT_MUTATION=1`, `--mutate`, ownership markers, cleanup verification for the disposable record and any run-created zone, and ignored sanitized evidence/recovery files. |

## Extension Points

| Extension | Preferred Change Location |
| --- | --- |
| New WAPI version | Add/import a new legacy source tree, update generation inputs, rebuild, and rerun parity checks. |
| New guide page | Add Markdown under `new/src/content/` and update navigation if needed. |
| Object-page structure | Update `generate-content.mjs` and `object.njk`. |
| Object categories or Object Index grouping | Update `generate-content.mjs`, `check-object-categories.mjs`, CSS if presentation changes, and generated output. |
| Field extraction rules | Update `generate-content.mjs` and object parity checks. |
| Structure categories or relationship summaries | Update `generate-content.mjs`, `base.njk`, structure validators, and generated output. |
| Function modeling | Update `generate-content.mjs`, `generate-openapi.mjs`, and OpenAPI checks. |
| OpenAPI schema details | Update `generate-openapi.mjs` and rerun `npm run check:openapi`. |
| Theme or typography | Update `tokens.css`, `theme.css`, `docs.css`, or `swagger.css`, then rebuild. |
| Search behavior | Update `search.js` and Pagefind build configuration. |
| Explorer behavior | Update `swagger-init.js`, `openapi.md`, `swagger.css`, proxy tests, and OpenAPI checks. |
| Proxy controls | Update `serve-docs.mjs` and `check-proxy.mjs`. |
| Validation guardrails | Add or update scripts under `new/scripts/` and wire them into `new/package.json`. |

## Maintenance Workflow

For most documentation changes:

```bash
cd new
npm run build
npm run validate
```

From the repository root:

```bash
git diff --check
git diff --name-only -- current/10.113.21.71/wapidoc
git status --short --branch --untracked-files=all
```

Before committing, review source diffs, generated-output diffs, Pagefind churn, and any changes to planning or architecture files. Stage only intended files. Keep commits focused and include validation details in commit messages.
