# Infoblox WAPI Documentation Modernization

## Executive Summary

This repository contains a modernization of legacy Infoblox WAPI documentation from a static Sphinx-generated HTML set into a maintainable, Markdown-first, offline-capable documentation system. The original documentation under `current/10.113.21.71/wapidoc/` remains preserved as immutable source material. The modern documentation lives under `new/` and includes generated Markdown source, reusable templates, local CSS and JavaScript, committed static HTML output, generated workflow guides, a generated OpenAPI 3.1 specification, and a local Swagger UI-based API Explorer.

**Executive statement:** The project now provides a validated, portable, and review-ready WAPI documentation experience that preserves legacy accuracy while giving managers, technical writers, product designers, engineering teams, and field users a clearer information architecture, safer examples, deeper task workflows, generated OpenAPI, and release evidence without committing credentials or modifying the legacy source.

The modernization improves usability, discoverability, maintainability, and reviewability without removing the legacy reference. Readers get responsive navigation, categorized object and structure indexes, light and dark themes, searchable static output, clickable heading anchors, structured object and field reference pages, multi-language examples, deeper task workflows, syntax highlighting, copy controls, Python and Go client guidance, and an interactive OpenAPI Explorer. Maintainers get repeatable generation, parity checks against the legacy HTML, object taxonomy validation, structure relationship validation, offline validation, OpenAPI validation, proxy tests, live read-only appliance validation, secret scanning, visual regression coverage, accessibility audit evidence, and Git-tracked generated output.

The implementation is functional and available for stakeholder review, but release readiness and comprehensive operational correctness are not established. Browser, TLS, licensing, schema, client-runtime, coverage, and human-approval gaps remain. Service-impacting workflows require separate authorization; a successful build, compile, or HTTP response does not establish service behavior.

### Current checkpoint status

| Area | Current evidence and limitation |
| --- | --- |
| Version isolation | Active WAPI 2.13.7; isolated 2.14 preview. No cutover approved. |
| Preserved RPZ work | CP-01 committed as `1d62954e`; same-view copy evidence does not establish cross-view or enforcement behavior. |
| Copy correction | CP-02 proposal committed as `820bc02e`; subsequent exact CP-08 approval permits only two enum relocations, now applied to the isolated preview. |
| Preview validation | Fresh paired lint: five diagnostics at one restart-input node; 58 independent shape blockers remain. Lower lint count is not publication readiness. |
| Operational coverage | Partial. The 26 source-qualified normal-field targets belong to the 2.14 evidence stream, not an active 2.13.7 all-field review denominator. |
| Active source inventory | CP-20 measures 282 indexed object pages and 5,879 parsed entries: 4,866 normal fields, 1,007 search-only fields and six delete arguments. These are source-documentation populations, not live or all-API coverage. |
| EA search references | A supplemental audit resolves 123 Search-only links to one versioned documentation target. It preserves the original 655 inventory gaps and does not establish runtime or per-EA-type modifier support. |
| Example source index | CP-22 captures 16,932 bounded blocks across 605 files, storing hashes/locators rather than code bodies. Index defaults remain unreviewed; runnable status is not established. Additive reviews are tracked separately. |
| Contextual example review | [Seven older-path blocks reviewed](EXAMPLE_VERSION_REVIEW.md); three inheritance relationships traced and one preserved legacy wording contradiction recorded. No compatibility result or automatic correction. |
| Offline regex URL checks | 216 generated URL templates join exact source fields; reserved-character fixtures preserve keys, patterns and the fixed result bound after one query parse. No live regex or client-parity claim. |
| Six-language source intent | One `record:a` read group compares authored method/path/query defaults only. SDK connection/header/auth defaults and runtime wire parity remain unverified; configuration overrides differ. |
| Go SDK construction fixture | A separate offline check exercises the pinned real request builder with synthetic configuration. It does not execute the original snippet, a connector or HTTP transport. |
| Go SDK method fixture | A separate `GetObject` profile uses the real SDK with an in-memory requestor and synthetic response. Request assembly/fixture decoding are not transport, authentication/TLS or server proof. |
| Lab evidence | Latest saved full-cohort observation:129 identities absent across35runs at2026-12-21T14:35:20.590Z, zero present/unresolved, TLS verification false under the approved target-only exception. Historical13-run/66-identity evidence remains preserved; neither is a current appliance survey. |
| Recovery persistence | Per-file sibling replacement avoids in-place JSON truncation. A global local-output lock rejects overlapping cooperating CLI batches; recovery/result remain nontransactional. Distributed coordination, power-loss durability and comprehensive CP-06 recovery remain open; no new lab run. |
| Recovery authority | Only a valid manifest supplies recovery identities; result status is a persisted snapshot, not a terminal cleanup certificate. Even saved passed/passed values can precede completed cleanup; independent verification remains required. |
| Tests | Pass52 distinct final suite: 1,489 passed, three skipped, zero failed/cancelled; validation and sealed-evidence checks passed. Earlier failures and the test-only compiler-fixture deadline adjustment remain recorded; historical root cause is unproved. |
| Java | The isolated declaration-only candidate is not the broad consumer result. The retained JDK21 compile has134 duplicate-local errors across20models; wrapper correctness and tracked compatibility adoption remain separately gated. |
| Active-schema investigation | [Exact 2.13.7 selector review](ACTIVE_COPY_SELECTOR_REVIEW.md): 14 generated values omit two of 16 documented authoritative values; 12 RPZ fragments disagree with 23 documented values. Enum-only proposals retain string types and await separate approval; no 2.14 wire assumptions. |
| Broader enum impact | [Pre-correction assessment](ACTIVE_ENUM_IMPACT_REVIEW.md): 6,460 parsed source occurrences recorded 21 string-enum mismatches, one missing enum and two non-string cases. The 435 manual-review occurrences remain unresolved; these historical counts are not a current correctness claim. |
| Approved enum corrections | [Recorded approval](ACTIVE_ENUM_APPROVAL.md) covers nineteen replacements plus one new enum restriction, now applied and verified as exactly twenty enum-root changes. Original selectors, both excluded typing cases and all 37 prior format repairs are unchanged. Runtime compatibility remains unverified. |
| Manual source-format triage | [Source-only review](MANUAL_ENUM_SOURCE_REVIEW.md) retains all 435 manual occurrences: 397 have bounded literal lists and 38 stay unresolved. These are source candidates, not new schema corrections or current correctness metrics. |
| Manual candidate/schema comparison | [Bounded comparison](MANUAL_ENUM_SCHEMA_COMPARISON.md) joins 353 candidates to 676 current nodes; 44 search-only candidates remain unprojected. It separates 201 vocabulary differences, nine missing enums and 73 non-string nodes without proposing or applying corrections. |
| Approved SNMP version correction | [Separate exact approval](SNMP_VERSION_ENUM_APPROVAL.md) applied removal of schema-only `SNMP` from the three create/response/update version enums. Exact-diff, build, full tests and validation passed; no other contract changes or live-test permission. |
| Approved SIP transport correction | [Separate exact approval](SIP_TRANSPORT_ENUM_APPROVAL.md) applied removal of only schema-only `SIP` from three transport enums. Exact-diff, build, full tests and validation passed; historical proposal preserved, no live-test permission. |
| Topology context review | [Pre-topology review](DTC_TOPOLOGY_ENUM_CONTEXT_REVIEW.md) measured 195 source-vocabulary differences across 99 source fields before the topology approval. Historical report and no-Create caveat preserved. |
| Approved topology groups | [Separate exact approval](TOPOLOGY_RULE_ENUM_APPROVAL.md) applied both two-node groups with exact-diff/build/full-test/validation proof. No Create or other metadata changes; its pre-RIR residual count remains historical evidence. |
| Remaining family review | [Pre-RIR grouped inventory and six-page context](REMAINING_ENUM_FAMILY_REVIEW.md) measured 74 exact grouping keys and retained status/action/template distinctions. Historical analysis remains unchanged. |
| Approved RIR status groups | [Separate exact approvals](RIR_STATUS_ENUM_APPROVAL.md) applied all eighteen status enums. Actions and dispatch controls were excluded from that stage; subsequent action correction requires its own approval. |
| Action/workflow review | [RIR action context](RIR_ACTION_CONTEXT_REVIEW.md) remains analysis-only. [Authorized test harness](ENUM_APPROVAL_TEST_WORKFLOW_REVIEW.md) now consolidates four bootstraps; assertion suffixes and all contract/production/evidence bytes preserved, build/full tests/validation passed. |
| Approved RIR action groups | [Separate exact approvals](RIR_ACTION_ENUM_APPROVAL.md) applied fourteen enums with exact-diff/build/full-test/validation proof. Readability, status/control/resize nodes and paths preserved; residual 159 contexts / 85 source fields, no new approval or live-test permission. |
| Next family context | [Endpoint log levels](ENDPOINT_LOG_LEVEL_CONTEXT_REVIEW.md): three fields/nine nodes, source default/search/restrictions and syslog wording reviewed; no proposal or correction. |
| Pending endpoint proposal | [Exact nine-node log-level proposal](ENDPOINT_LOG_LEVEL_ENUM_PROPOSAL.md) separates REST-labeled6 and DXL3; enum-only restrictive changes, no approval or implementation. |
| Expanded lab testing | [Authorization](LIVE_LAB_TEST_AUTHORIZATION.md) and [coverage](LIVE_LAB_COVERAGE.md): owned records, CAA/SRV language paths and later Node field cases. The historical105-identity audit is not the latest129/35observation. Broad coverage remains incomplete; PowerShell writes remain blocked. |
| Coverage boundaries | [Live lab coverage](LIVE_LAB_COVERAGE.md) joins 280 live names / 282 preserved pages / 278 official names; distinguishes schema metadata, bounded fixture behavior and untested language/object/field cases. |
| Bounded language reads | [Six language paths](LIVE_READ_PARITY.md): Boolean filters and uint/Boolean TTL-field readback; four native guards, shared outer validation; no effective DNS/cache or general SDK parity. |
| Endpoint schema metadata | [Five-object 2.14 review](ENDPOINT_SCHEMA_LAB_REVIEW.md): five GET200 responses / 89 top-level field names; no endpoint data, enum acceptance, connectivity or delivery claim. |
| Capped schema inventory | [All root names accounted](LIVE_SCHEMA_INVENTORY.md): 263 schemas / 5,153 top-level object-field entries, one preserved HTTP400 and sixteen blocked names; not behavioral coverage. |
| Guarded SDK read | [Pinned Go SDK method with real bounded HTTP](GO_SDK_GUARDED_READ.md): one exact-view GET200 and SDK decoding; stock requestor, adoption and historical failure cause remain unproven. |
| Paired field canary | [TTL/use-flag API readback](OWNED_TTL_CANARY.md): accepted 300/true in an owned disabled zone, no DNS-effective, range or inheritance-behavior claim. |
| IPv6 record canary | [Owned AAAA CRUD/readback](OWNED_AAAA_CANARY.md): one literal address create/update under the disabled parent; no IPv6 connectivity, DNS or allocation claim. |
| Alias canary | [Owned CNAME CRUD/retarget](OWNED_CNAME_CANARY.md): canonical target alpha→beta API readback; no resolution, chain or target-existence-policy claim. |
| Mail-record canary | [Owned MX CRUD/preference](OWNED_MX_CANARY.md): API readback of preference10→20 with unchanged owned exchanger; no mail-delivery or selection-behavior claim. |
| Text-record canary | [Owned TXT CRUD/readback](OWNED_TXT_CANARY.md): two short literal ASCII values; no DNS, quoting, encoding or size-boundary claim. |
| Service-record subset | [Closed SRV canary](OWNED_SRV_CANARY.md): three fixtures, port-only update/readback and nested-parent cleanup protection; no cap increase or service/DNS test. |
| Field/attempt reconciliation | [Scoped register](LIVE_LAB_FIELD_ATTEMPTS.md): three Node cases, four stages, five changed fields, three successful canaries and two pre-audit timeouts. Eligible runtime denominator remains unknown; advisory assertions are not raw response or packet evidence. |
| EA example classification | [Seven legacy EA examples](LEGACY_EA_EXAMPLE_REVIEW.md): one GET illustration, six fragments; none established runnable. Remaining487legacy/16,438modern counts describe this classification stage, not absence of all other contextual reviews. |
| Restricted proposal | The [nine-node endpoint log-level proposal](ENDPOINT_LOG_LEVEL_ENUM_PROPOSAL.md) targets active2.13.7. It is separate from the five diagnostics and58shapes of the2.14preview; no correction is approved. |
| Source population bridge | `new/sources/wapi-coverage-populations.json` separates282active objects,5,879grouped field entries,254structures/1,649source-member entries,462path/method entries and183functions. Source scopes are not runtime coverage or authorization denominators; member/API correspondence remains unknown. |
| Example source review | [96 modern DNS read tabs](MODERN_READ_EXAMPLE_REVIEW.md), [22 legacy DNS defaults](LEGACY_DNS_DEFAULT_EXAMPLE_REVIEW.md) and [10 legacy record forms](LEGACY_RECORD_EXAMPLE_REVIEW.md); 142 distinct IDs across five named ledgers. Source-form labels do not establish syntax, runnability or wire parity. |
| Independent syntax stages | Same96modern IDs:80parser-accepted /16Rust deferred after joining prior64results with16Go results; historical64/32snapshot retained. Shell grammar only for cURL; parsing is not execution or runnability. |
| Shell construction | 32frozen cURL/Bash source contracts; all16pairs match in authored options and URL/query construction. Static source equivalence only, not CLI semantics or wire parity. |
| Closed shell mock |32pinned scripts passed192synthetic CLI-shim scenarios per run. Actual scripts executed with a fake curl only; no real curl/network/API behavior or live runnability verified. |
| Available evidence | `LIVE_LAB_EVIDENCE_INVENTORY.json` accounts for a sealed41,498-file snapshot, including generated clients/caches, and35validated journals/129entries. Unknown file/attempt provenance and unreconstructable history remain explicit. Detailed filenames stay private; metadata archives do not retain old file bodies. |
| Release gates | CI choice, licensing, stakeholder approval, trusted TLS and applicable technical evidence remain outstanding. |

Use [checkpoints.md](checkpoints.md) for execution state and handoffs,
[REQUIREMENTS_TRACEABILITY.md](REQUIREMENTS_TRACEABILITY.md) for the 67-section
requirement map, and [the exact selector proposal](WAPI_214_COPY_SELECTOR_PROPOSAL.md)
for the separate approval decision. The historical feature tables below
describe implementation and parity scope, not exhaustive live validation.

Release-readiness work is tracked separately from automated correctness. The
repository now records deterministic build provenance and a pending high-impact
API review inventory in `HIGH_IMPACT_API_REVIEW.md`. Automated browser QA also
enforces its intentional skip list. Human content/accessibility approval and a
provider-specific CI workflow remain outstanding governance steps.

## Current Feature Snapshot

| Capability | Current State | Stakeholder Value |
| --- | --- | --- |
| Modern static documentation | Markdown source, Eleventy templates, committed `new/dist/`, local assets, and portable output. | Gives reviewers and release owners a reproducible deliverable that can be inspected offline or served from standard static hosting. |
| Legacy parity | 282 object pages, 254 structures, 183 functions, field metadata, supplemental references, and legacy anchors are generated and validated from preserved legacy HTML. | Protects technical accuracy while making broad documentation changes easier to review. |
| Information architecture | Object domains, structure categories, workflow navigation, on-page TOCs, Pagefind search, and stable heading links are available. | Helps technical writers and product designers evaluate findability, hierarchy, and task flow. |
| Workflow guidance | Ten task-oriented workflows cover networks, DNS records, extensible attributes, request-body batch operations, file upload, member deployment, zone forwarding, RPZ zones, security rules, and statistics polling. | Gives managers and field stakeholders a clearer view of supported operational journeys and safety boundaries. |
| Example system | cURL, Bash, Python, PowerShell, Go, Rust, JSON, XML, and HTTP examples use placeholders, environment variables, and safer TLS defaults; generated Python tabs use `ibx-sdk` `Gift`, and generated Go tabs use `github.com/infobloxopen/infoblox-go-client/v2` for object CRUD/read/search examples or explicit Go-client limitation callouts for unsupported function/upload patterns. | Reduces copy/paste risk and supports a broader practitioner audience. |
| OpenAPI and Explorer | Generated OpenAPI 3.1, local Swagger UI assets, direct/proxy execution modes, diagnostics, generated cURL, and Apache same-origin proxy support are documented. | Enables product, engineering, and API tooling review without requiring external CDN assets. |
| Visual and interaction design | Infoblox-inspired visual system, responsive layout, light/dark themes, copy controls, code tabs, search UI, and scoped Swagger styling are implemented. | Gives product designers a concrete baseline for brand, layout, interaction, and accessibility review. |
| Release evidence | Browser QA, automated WCAG 2.2 AA audit, visual regression, OpenAPI consumer checks, compiler checks, live schema probes, live read-only example probes, and secret scanning have been run. | Gives managers and reviewers a concise evidence trail for release readiness and remaining governance decisions. |

## Modernization Goals

The modernization effort was designed to achieve these outcomes:

| Goal | Outcome |
| --- | --- |
| Preserve legacy content | The legacy HTML tree remains unchanged under `current/10.113.21.71/wapidoc/`. |
| Improve maintainability | Source content, templates, CSS, JavaScript, OpenAPI generation, and validation scripts live in `new/`. |
| Improve API discoverability | The modern site adds structured navigation, object indexes, Pagefind search, on-page TOCs, and heading anchors. |
| Improve example quality | Generated object and workflow pages include cURL, Bash, Python, PowerShell, Go, and Rust examples using placeholders and environment variables; Python examples use `ibx-sdk`. |
| Improve offline usability | `new/dist/` is committed and can be copied or served without external runtime assets. |
| Improve technical traceability | Validation compares generated output against legacy content and verifies links, anchors, examples, OpenAPI structure, proxy behavior, live schema/example readiness, and secrets. |
| Support future API versions | The generator-based approach can be rerun against a new legacy WAPI documentation source with controlled review. |

## Legacy Documentation Overview

The legacy documentation is located at:

```text
current/10.113.21.71/wapidoc/
```

It is a Sphinx-generated static HTML documentation set. It includes object reference pages, supplemental pages, search and index pages, local Sphinx assets, and legacy cURL-oriented examples. The legacy tree is treated as immutable input. Validation and Git review commands are used to ensure modernization work does not modify it.

Legacy strengths preserved by the modernization include object names, object descriptions, operation restrictions, field tables, field metadata, search-only fields, delete arguments, function documentation, struct/member definitions, glossary entries, supplemental reference pages, and many deep-link anchors.

Legacy limitations addressed by the modernization include classic Sphinx navigation, fragmented discoverability, cURL-heavy examples, unsafe legacy credential patterns, default insecure TLS examples, limited responsive behavior, no first-party theme toggle, no language tabs, no copy controls, and no generated OpenAPI Explorer.

## Updated Documentation Overview

The modern documentation is located at:

```text
new/
```

It contains the documentation project, source Markdown, templates, generated data, static assets, build scripts, validation scripts, generated OpenAPI specification, local Swagger UI assets, local documentation/proxy server, and committed offline HTML output.

The root `README.md` and `new/README.md` intentionally have different roles:

| File | Purpose |
| --- | --- |
| `README.md` | Project-level modernization overview for product, documentation, engineering, and stakeholder review. |
| `new/README.md` | Documentation-set usage guide for building, previewing, validating, serving, and live schema validation. |

Do not merge these files. The root README explains the modernization program and architecture. The `new/README.md` file remains the operational guide for the generated documentation set.

## Key Improvements

### Content Quality And Parity

| Area | Previous State | Updated State | Value | Status |
| --- | --- | --- | --- | --- |
| Legacy preservation | Legacy HTML was the only browsable source. | Legacy HTML is preserved unchanged and used as source input. | Reduces migration risk and keeps an audit trail. | Complete |
| Object pages | Object content was embedded in generated Sphinx HTML. | All 282 object pages are generated into modern Markdown and static HTML. | Makes broad updates repeatable and reviewable. | Complete |
| Field documentation | Field details were present but hard to scan consistently. | Normal fields, search-only fields, delete arguments, anchors, summaries, details, and examples are structured. | Improves field-level comprehension. | Complete |
| Function documentation | Function details were tied to object-page legacy sections. | 183 function sections across 54 function-bearing object pages are preserved and reflected in OpenAPI metadata. | Improves function discoverability without inventing non-WAPI endpoints. | Complete |
| Struct documentation | Struct/member details existed in supplemental legacy output. | Struct/member headings and anchors are migrated, categorized, relationship-linked, and validated. | Preserves reference depth and improves discovery from object fields. | Complete |

### Navigation And Discoverability

| Area | Previous State | Updated State | Value | Status |
| --- | --- | --- | --- | --- |
| Global navigation | Classic Sphinx sidebar and indexes. | Collapsible navigation with Home, Getting Started, Methods, OpenAPI Explorer, Objects, Structs, Reference Guides, Workflows, and all object pages. | Makes the content model easier to understand. | Complete |
| Object index | Legacy module/object indexes were flat. | The generated WAPI object index groups all 282 objects into DNS, DHCP, Traffic Control, Discovery, Cloud, Security, Administration, and Other / Needs Review domains, with Cloud split by AWS, GCP, and Azure. | Improves browseability without hiding ambiguous objects. | Complete |
| Structure navigation | Structs were available as one long supplemental page. | Structures are grouped into conservative collapsible categories with canonical object-field links and usage summaries. | Makes documented structures easier to browse and trace back to consuming objects. | Complete |
| On-page navigation | Legacy page structure was inconsistent across page types. | On-page TOC is generated from rendered content headings while excluding the page-title header. | Improves long-page navigation. | Complete |
| Search | Legacy Sphinx search. | Pagefind static search with local assets. | Provides client-side search without a service. | Complete with limitations |
| Heading anchors | Legacy anchors were inconsistent and page-specific. | Applicable headings get stable IDs and accessible heading links while legacy aliases are preserved where practical. | Improves deep-linking and review traceability. | Complete |

### Visual Design And Accessibility

| Area | Previous State | Updated State | Value | Status |
| --- | --- | --- | --- | --- |
| Visual design | Classic Sphinx look and feel. | Infoblox-inspired green-and-white theme with dark-mode tokens. | Improves brand alignment and readability. | Complete |
| Typography | Earlier modernized output used an Inter-first token stack. | Documentation now prefers locally installed Roboto through shared CSS tokens. | Aligns documentation typography with the requested UI direction while preserving offline behavior. | Complete with limitations |
| Themes | No first-party manual theme control. | System, light, and dark modes with localStorage persistence. | Improves comfort across environments. | Complete with limitations |
| Responsive layout | Legacy behavior was not optimized for mobile. | Sidebar, search, TOC, and content adapt across desktop, tablet, and mobile. | Supports more review and field-use contexts. | Complete |
| Accessibility checks | Limited legacy validation. | Skip link, semantic landmarks, labels, focus styles, ARIA tabs, static smoke checks, Playwright axe checks, and a WCAG 2.2 AA automated audit with color contrast enabled. | Improves baseline accessibility and records repeatable audit evidence. | Complete with manual screen-reader limitation |

### Examples And Developer Enablement

| Area | Previous State | Updated State | Value | Status |
| --- | --- | --- | --- | --- |
| Language coverage | Mostly cURL examples. | cURL, Bash, Python, PowerShell, Go, and Rust examples on object and workflow pages; Python tabs use `ibx-sdk` `Gift`, and Go tabs use `github.com/infobloxopen/infoblox-go-client/v2` for verified generic object CRUD/read/search examples and otherwise show a limitation callout. | Supports a broader practitioner audience while avoiding unsupported raw Python/Go WAPI snippets. | Complete with limitations |
| Syntax highlighting | Legacy highlighting tied to Sphinx output. | Local PrismJS build-time highlighting for Bash/cURL, Python, PowerShell, JSON, XML/markup, HTTP, and text. | Improves readability without runtime CDN dependencies. | Complete |
| Copy controls | No first-party copy affordance. | JavaScript adds copy buttons and language labels. | Reduces friction for users. | Complete with limitations |
| Credential safety | Legacy examples included real-looking credentials and `curl -k1`. | Examples use placeholders, environment variables, and safer TLS defaults. | Reduces accidental credential leakage and unsafe copy/paste patterns. | Complete |
| Workflow depth | Initial workflows covered core network, DNS record, extensible attribute, and request-body batch examples. | Workflow guides now also cover file upload, member deployment/restart-status polling, zone forwarding, RPZ zones, security rules, and statistics polling. | Gives practitioners task-level guidance for more operational WAPI use cases. | Complete with live-validation warnings |
| Python guidance | No dedicated comparison of Python options in the modern source. | Generated guide covers `infoblox-client` and `ibx-sdk` with conservative support wording; executable Python blocks use `ibx-sdk` only. | Helps users choose an integration path while keeping examples on one SDK surface. | Complete with limitations |

### OpenAPI And Interactive Exploration

| Area | Previous State | Updated State | Value | Status |
| --- | --- | --- | --- | --- |
| OpenAPI specification | No committed generated OpenAPI model in the legacy tree. | `generate-openapi.mjs` produces OpenAPI 3.1 with object paths, generic reference operations, schemas, parameters, responses, and `x-wapi-functions`. | Enables review, tooling, and interactive exploration. | Complete with limitations |
| Swagger UI | Not present in legacy output. | Local Swagger UI assets are copied into `new/dist/assets/swagger-ui/`. | Avoids CDN dependency and supports offline review. | Complete |
| API Explorer | Not present in legacy output. | Explorer page includes settings, direct/proxy mode, timeout, proxy status, TLS toggle, and execution results. | Helps users inspect requests and responses. | Complete with limitations |
| CORS handling | Browser CORS limitations were not handled by docs. | Local same-origin proxy supports allowlisted WAPI requests when API CORS cannot be configured. | Makes local exploration possible in CORS-limited environments. | Complete with limitations |
| TLS handling | Legacy examples encouraged broad insecure TLS patterns. | Direct mode requires browser-trusted TLS; proxy bypass is process-gated and per-request opt-in. | Keeps insecure TLS isolated to troubleshooting. | Complete with limitations |

### Architecture And Maintainability

| Area | Previous State | Updated State | Value | Status |
| --- | --- | --- | --- | --- |
| Source model | Generated HTML was the practical source. | Markdown, JSON data, templates, generators, and validation scripts provide a repeatable source model. | Reduces maintenance overhead. | Complete |
| Build output | Legacy HTML only. | `new/dist/` is committed as a portable static deliverable. | Reviewers can inspect without rebuilding. | Complete |
| Validation | Mostly manual review. | `npm run validate` covers Markdown, links, HTML smoke checks, headings, code blocks, offline assets, parity, examples, accessibility smoke checks, proxy, OpenAPI, and secrets; `npm run qa:browser` adds real browser checks; `npm run audit:a11y` adds WCAG 2.2 AA automated audit evidence. | Reduces regression risk. | Complete with limitations |
| Git traceability | Legacy artifact changes were hard to interpret. | Logical commits and generated-output diffs show modernization changes over time. | Improves review and governance. | Complete |

## Documentation Architecture

The modernization uses a generator-driven static-site architecture:

```text
Legacy Sphinx HTML
        |
        v
Content extraction and normalization
        |
        v
Markdown source, JSON metadata, and OpenAPI source
        |
        v
Eleventy templates, CSS tokens, and local JavaScript
        |
        v
Static interactive HTML in new/dist/
        |
        v
Offline viewer, Pagefind search, and OpenAPI Explorer
```

Core components:

| Component | Location | Purpose |
| --- | --- | --- |
| Legacy source | `current/10.113.21.71/wapidoc/` | Immutable Sphinx-generated source material. |
| Modern project | `new/` | Buildable documentation project and committed output. |
| Markdown source | `new/src/content/` | Getting-started, workflow, reference, object, struct, and OpenAPI pages. |
| Data source | `new/src/data/` | Generated object navigation, structure relationship, and status-code data. |
| Layouts | `new/src/includes/layouts/` | Shared page shell and object-reference rendering. |
| Assets | `new/src/assets/` | Local CSS, JavaScript, and image assets. |
| OpenAPI source | `new/src/openapi.json` | Generated OpenAPI 3.1 source copied to `dist`. |
| Generated output | `new/dist/` | Committed offline static HTML bundle. |
| Search index | `new/dist/pagefind/` | Generated Pagefind search assets and index. |
| Swagger UI assets | `new/dist/assets/swagger-ui/` | Local copied Swagger UI runtime assets. |
| Local proxy | `new/tools/serve-docs.mjs` | Localhost documentation server and same-origin WAPI proxy. |
| Validation scripts | `new/scripts/` | Build, parity, offline, OpenAPI, proxy, example, and security checks. |

## Repository Structure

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
    ├── eleventy.config.mjs
    ├── src/
    │   ├── assets/
    │   ├── content/
    │   ├── data/
    │   ├── includes/
    │   └── openapi.json
    ├── scripts/
    ├── tools/
    ├── dist/
    └── index.html
```

Important repository boundaries:

| Path | Role |
| --- | --- |
| `README.md` | Project-level modernization summary, architecture, value, workflows, limitations, and roadmap. |
| `new/README.md` | Operational guide for the documentation set: build, preview, validate, OpenAPI, proxy, and live schema validation. |
| `current/` | Preserved legacy documentation. Do not edit during modernization work. |
| `new/src/content/` | Source Markdown. Prefer generator changes over hand-editing generated object pages. |
| `new/src/assets/css/` | Theme, typography, layout, and Swagger UI override source. |
| `new/src/assets/js/` | Theme, tabs, copy controls, search, navigation, and explorer behavior. |
| `new/scripts/` | Generation and validation scripts. |
| `new/tools/serve-docs.mjs` | Local documentation/proxy helper. |
| `new/dist/` | Committed generated output for offline review and distribution. |
| `architecture.md` | Technical architecture and extension points. |
| `plan.md` | Current state, governance, remaining phases, dependencies, and risks. |
| `todo.md` | Evidence-based task status. |
| `changelog.md` | Cumulative change history. |

## Content-Parity Strategy

The modernization keeps legacy parity explicit and testable:

| Parity Area | Evidence |
| --- | --- |
| Core WAPI semantics | `check-core-parity.mjs` validates required anchors and behavior phrases. |
| Supplemental pages | `check-additional-parity.mjs` validates migrated supplemental content. |
| Structs | `check-struct-parity.mjs` validates 1903 struct/member headings and anchors. |
| Objects | `check-object-parity.mjs` validates all 282 object pages. |
| Object categories | `check-object-categories.mjs` validates generated object category metadata, Cloud subcategories, and rendered Object Index sections. |
| Examples | `check-example-patterns.mjs` rejects unsafe credentials, unsafe TLS defaults, hard-coded lab hosts, and missing language coverage. |
| Headings and anchors | `check-headings.mjs` validates one `H1`, heading hierarchy, duplicate IDs, heading links, and TOC targetability. |
| OpenAPI | `check-openapi.mjs` validates structure, references, coverage, local assets, and credential hygiene. |

The legacy tree remains the source of truth for migrated WAPI semantics. The generated Markdown and JSON data provide normalized source artifacts for maintainers.

## Navigation And Information Architecture

The updated navigation organizes content by reader task:

| Navigation Area | Purpose |
| --- | --- |
| Getting Started | Overview, authentication, transport/TLS, Python libraries, NIOS Go client, data formats, errors, pagination/filtering/sorting, and object references. |
| Methods | GET, POST, PUT, DELETE, and function-call behavior. |
| OpenAPI Explorer | Interactive API exploration backed by generated OpenAPI. |
| Objects | Generated index and all 282 WAPI object pages. |
| Structs | Generated struct/member reference. |
| Reference Guides | Legacy supplemental references and sanitized sample material. |
| Workflows | Task-oriented examples for networks, DNS records, extensible attributes, batch requests, file uploads, member deployment, zone forwarding, RPZ zones, security rules, and statistics polling. |

On-page TOCs are generated from actual rendered headings. Heading anchors are visible on hover and keyboard focus, preserving a clean reading experience while supporting deep links.

## UI And Visual Design

The modern UI uses an Infoblox-inspired green-and-white design with a tokenized dark theme. The design is implemented with local CSS only. It includes responsive layout rules, sticky header and navigation, accessible focus states, cards, field-detail panels, code tabs, table styling, callouts, warnings, search UI, and scoped Swagger UI overrides.

The design system intentionally avoids a JavaScript-heavy framework. Vanilla JavaScript provides progressive enhancements for theme switching, language tabs, copy buttons, search, mobile navigation, TOC behavior, and Explorer diagnostics.

## Typography And Theme System

Roboto is the primary requested sans-serif typeface for body text and interface elements. The documentation uses a local-first CSS token strategy:

```css
:root {
  --font-family-body: "Roboto", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --font-family-code: "SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace;
  --font-sans: var(--font-family-body);
  --font-mono: var(--font-family-code);
}
```

This strategy uses Roboto when it is installed on the viewing system. It falls back to system UI fonts when Roboto is not available. The repository does not bundle Roboto font binaries and does not load Google Fonts, CDN-hosted fonts, remote stylesheets, or runtime font downloads. This preserves offline functionality and avoids introducing licensing or external-asset dependencies without explicit approval.

Monospace typography remains separate for inline code, code blocks, API paths, URLs, JSON, XML, Bash, cURL, Python, PowerShell, request payloads, response payloads, and generated diagnostic panels.

The theme system uses CSS custom properties in `tokens.css` and `theme.css`. The default mode follows `prefers-color-scheme`. Users can cycle through system, light, and dark modes with a persisted localStorage preference when the browser permits it.

## Offline Documentation Support

Offline support is a primary deliverable:

| Offline Feature | Status |
| --- | --- |
| Committed generated output | `new/dist/` is tracked. |
| Local CSS and JavaScript | Runtime assets are local. |
| Local Swagger UI assets | Copied from `swagger-ui-dist` into `new/dist/assets/swagger-ui/`. |
| Local search index | Pagefind assets and index are generated into `new/dist/pagefind/`. |
| Portable links | Eleventy rewrites local links to page-relative paths. |
| Direct launcher | `new/index.html` redirects copied-directory and filesystem users to generated output. |

Known offline limitations are browser-enforced. Search and Swagger UI loading of `openapi.json` are more reliable through a local static server because many browsers restrict WebAssembly, dynamic imports, or JSON loading from `file://`.

## Object, Field, Function, And Struct Documentation

The generated reference includes:

| Documentation Type | Implementation |
| --- | --- |
| Objects | 282 generated WAPI object pages under `new/src/content/reference/objects/` and `new/dist/reference/objects/`. |
| Fields | Normal fields, search-only fields, delete arguments, metadata, anchors, details, and field examples. |
| Functions | 183 function sections preserved in object pages and represented through OpenAPI vendor metadata. |
| Structs | Struct/member content migrated from legacy supplemental pages and parity-validated. |
| Methods | Dedicated GET, POST, PUT, DELETE, and function-call guidance. |
| Object references | Object-reference syntax and generic object-reference operations are documented and modeled. |

Object pages are generated. Maintainers should update generator logic, source extraction rules, or normalized data rather than manually patching generated object Markdown or generated HTML unless an explicitly scoped exception is approved.

## Code Examples And Supported Languages

The modern documentation supports examples in:

| Language Or Format | Use |
| --- | --- |
| cURL | Direct command-line API examples and generated cURL from Explorer requests. |
| Bash | Scripted shell workflows with environment variables and safer error handling. |
| Python | `ibx-sdk` `Gift` examples with timeouts, environment-based credentials, `raise_for_status()`, and `file_upload()` for staged uploads. |
| PowerShell | `Invoke-RestMethod` examples with credential and error handling. |
| Go | `github.com/infobloxopen/infoblox-go-client/v2` examples for generic object CRUD/read/search paths; explicit limitation callouts where the reviewed client does not expose a verified WAPI `v2.13.7` helper. |
| Rust | `reqwest`-based examples for WAPI operations and workflows. |
| JSON | Request and response payloads. |
| XML | XML format guidance and payload examples where relevant. |
| HTTP | Request/response-oriented examples where useful. |

Examples use placeholders and environment variables. They avoid committed credentials and avoid making insecure TLS behavior the default. Insecure TLS appears only as explicitly labeled troubleshooting guidance. Generated Python examples use `WAPI_HOST`, `WAPI_USERNAME`, `WAPI_PASSWORD`, optional `WAPI_VERSION`, and optional `WAPI_CA_BUNDLE`. Generated Go examples use `WAPI_HOST`, `WAPI_USERNAME`, `WAPI_PASSWORD`, optional `WAPI_VERSION`, optional `WAPI_PORT`, optional `WAPI_SCHEME`, and optional `WAPI_SSL_VERIFY`; for WAPI `v2.13.7`, verify the selected Go-client release against the target appliance before production use.

Workflow examples cover these current task areas:

| Workflow | Coverage |
| --- | --- |
| Networks | Search, create, update by object reference, and delete temporary `network` objects. |
| DNS Records | Search, create, update, and delete temporary `record:a` objects in an existing zone. |
| Extensible Attributes | Search by extensible attribute, update with `extattrs+`, and remove with `extattrs-`. |
| Batch Requests | Use the `request` object with `STATE:ASSIGN`, `assign_state`, substitution, and `STATE:DISPLAY`. |
| File Upload | Use `fileop?_function=uploadinit`, upload to the returned URL as-is, and finalize with a purpose-specific upload function; Python uses `ibx-sdk` `file_upload()` for initialization, transfer, and token retrieval. |
| Member Deployment | Inventory members, model staged deployment data, request restart-status metadata, and poll `restartservicestatus`. |
| Zone Forwarding | Inspect `zone_forward`, forwarding members, direct forwarders, grouped forwarders, and DNS view context. |
| RPZ Zones | Inspect `zone_rp` and select appropriate `record:rpz:*` objects for controlled policy tests. |
| Security Rules | Inspect `threatprotection:*` rulesets, rules, profiles, member scope, and staged update-file boundaries. |
| Statistics Polling | Poll `dhcp:statistics`, `ipam:statistics`, and `threatprotection:statistics` with bounded read-only requests. |

## Python Library Guidance

The generated Python library page covers:

| Library | Positioning |
| --- | --- |
| `infoblox-client` | Infoblox open-source NIOS WAPI client. |
| `ibx-sdk` | Infoblox Professional Services SDK and utility library. |

The guidance is intentionally conservative. It does not claim general official product support beyond what the repository evidence supports. It explains installation, authentication, CRUD patterns, file upload, error handling, TLS considerations, limitations, and comparison points. `infoblox-client` remains comparison prose only; executable Python code blocks use `ibx-sdk`. `PYTHON_SDK_EXAMPLE_REVIEW.md` records the stricter generated-example policy and validation coverage.

## NIOS Go Client Guidance

The generated NIOS Go client page covers `github.com/infobloxopen/infoblox-go-client/v2` using current repository evidence. It documents reviewed release `v2.12.0`, Go `>=1.25.8` module evidence, the WAPI `v2.13.7` documentation target, generic connector usage, and limitations for unverified function/upload/request-body batch helpers. `GO_CLIENT_EXAMPLE_REVIEW.md` records the stricter generated-example policy, compile evidence, read-only live appliance evidence, and the remaining mutation QA plan.

## OpenAPI Specification

The OpenAPI specification is generated, not hand-maintained:

| File | Purpose |
| --- | --- |
| `new/scripts/generate-openapi.mjs` | Deterministic OpenAPI generator. |
| `new/src/openapi.json` | Generated source OpenAPI 3.1 specification. |
| `new/dist/openapi.json` | Generated static output copied for the Explorer. |
| `new/scripts/check-openapi.mjs` | Repository-specific OpenAPI invariant checks. |
| `new/redocly.yaml` | Redocly CLI configuration. |

The OpenAPI model includes object collection operations, generic opaque object-reference operations, request-object workflows, reusable schemas and parameters, reusable responses, and `x-wapi-functions` metadata for function calls. It intentionally preserves real WAPI `_function` semantics instead of inventing virtual function endpoints.

## Interactive API Explorer

The OpenAPI Explorer lives at:

```text
new/dist/openapi/index.html
```

It provides:

| Explorer Capability | Status |
| --- | --- |
| Local Swagger UI | Complete |
| Generated `openapi.json` loading | Complete with `file://` limitations |
| Runtime authorization through Swagger UI | Complete |
| API server URL and version controls | Complete |
| Direct browser request mode | Complete with CORS and TLS requirements |
| Local proxy request mode | Complete with host allowlisting requirement |
| Same-origin Apache WAPI reverse proxy | Complete when Apache exposes a versioned WAPI base path |
| Request timeout control | Complete |
| Proxy status reporting | Complete |
| Proxy-only TLS verification bypass toggle | Complete with security limitations |
| Request and response diagnostics | Complete |
| HTTP status display | Complete |
| Generated cURL | Complete |
| Error classification | Complete with browser API limitations |

The Explorer is a first-party wrapper around local Swagger UI assets. Credentials are supplied at runtime through Swagger UI's Authorize control and are not persisted by the documentation bundle.

## CORS And TLS Handling

Direct browser execution is constrained by browser security rules:

| Constraint | Behavior |
| --- | --- |
| CORS | Direct browser requests require the WAPI server to return CORS headers for the documentation origin. JavaScript cannot override missing `Access-Control-Allow-Origin`. |
| Browser TLS | Direct browser requests require the browser to trust the appliance certificate. JavaScript cannot disable certificate verification. |
| Local proxy | `npm run docs:serve` can serve docs and proxy same-origin requests to allowlisted upstream WAPI hosts. |
| Apache reverse proxy | A same-origin Apache reverse proxy can be used in direct mode when it exposes a versioned WAPI base path such as `/wapi-doc/v2.13.7`. |
| TLS bypass | Upstream TLS bypass is available only for proxy mode, only if the process starts with `WAPI_PROXY_ALLOW_INSECURE_TLS=1`, and only if the per-request UI toggle is enabled. |

A read-only preflight probe against the raw validation appliance confirmed that the appliance returned `200 OK` to `OPTIONS /wapi/v2.13.7/` but omitted CORS allow headers. The same probe identified a self-signed certificate. These are separate issues: CORS controls browser access to responses, while TLS trust controls whether the browser or proxy can establish a trusted connection. A same-origin Apache WAPI reverse proxy at `/wapi-doc/v2.13.7/` passed schema, collection, Explorer UI, and disposable mutation checks because Apache supplied CORS for that API path.

## Build Workflow

Run build commands from `new/`:

```bash
cd new
npm install
npm run build
```

The build pipeline is:

```text
npm run generate
        |
        v
node scripts/generate-content.mjs
node scripts/generate-openapi.mjs
        |
        v
npm run build:site
        |
        v
node scripts/clean-swagger-assets.mjs
eleventy
        |
        v
npm run build:search
        |
        v
node scripts/clean-pagefind.mjs
pagefind --site dist --output-path dist/pagefind
```

Do not hand-edit `new/dist/` as source. If generated output is wrong, fix the source, generator, template, or asset and rebuild.

## Local Preview Workflow

Direct generated output can be opened from:

```text
new/index.html
new/dist/index.html
```

For a local static server with `new/dist/` as the web root:

```bash
cd new
npm run preview
```

Open:

```text
http://localhost:8080/
```

For a portable preview that serves the entire `new/` directory:

```bash
python3 -m http.server 8000 --directory new
```

Open:

```text
http://localhost:8000/
```

For OpenAPI Explorer proxy mode:

```bash
cd new
WAPI_PROXY_ALLOWED_HOSTS="<nios-hostname-or-ip>" npm run docs:serve
```

Open:

```text
http://127.0.0.1:8080/openapi/
```

For local troubleshooting with explicit upstream TLS bypass support:

```bash
cd new
WAPI_PROXY_ALLOWED_HOSTS="<nios-hostname-or-ip>" WAPI_PROXY_ALLOW_INSECURE_TLS=1 npm run docs:serve
```

Then select local proxy mode and enable the per-request TLS verification bypass toggle. Do not use this setting for production workflows.

## Validation And Testing

Run the full validation suite from `new/`:

```bash
cd new
npm run validate
```

Latest release evidence is summarized here for managers, technical writers, product designers, and engineering reviewers:

| Evidence Area | Latest Result | Evidence File |
| --- | --- | --- |
| Static build and validation | `npm run build` and `npm run validate` passed for the current generated documentation bundle. | `new/` build output and validation scripts |
| Browser QA | 100 total checks: 95 passed, 5 skipped, 0 failed across Chromium, Firefox, WebKit, and mobile-emulation projects. | `QA_BROWSER_REVIEW.md` |
| Accessibility audit | WCAG 2.2 AA automated audit ran 96 scans with 0 docs-owned violations, 0 third-party advisory violations, and 0 scripted keyboard failures. | `ACCESSIBILITY_AUDIT.md` |
| Visual regression | 14 screenshot checks passed against existing light and dark baselines with 0 failures. | `VISUAL_REGRESSION_REVIEW.md` |
| OpenAPI consumers | 7 downstream consumer checks ran: 5 passed, 2 warned, 0 skipped, 0 failed. Warnings remain documented for Go and Java generator/tooling edge cases. | `OPENAPI_CONSUMER_REVIEW.md` |
| Example compilation | 585 unique Go-client examples and 591 unique Rust examples compiled through temporary projects outside the repository. | `npm run check:examples:compile` |
| Live WAPI schema | Live schema validation connected to WAPI 2.13.7 and reported 280 supported objects. | `EXAMPLE_DEPTH_REVIEW.md` |
| Live read-only examples | 14 probes passed, 3 warned, and 0 failed; warnings were bounded read-shape or feature-specific behavior for `fileop`, `allrpzrecords`, and `dhcp:statistics`. | `EXAMPLE_DEPTH_REVIEW.md` |
| Repository hygiene | Markdown review-doc linting, whitespace checks, legacy-source immutability checks, and secret scanning passed. | `todo.md` validation checklist |

Current automated checks include:

| Check | Command Or Script |
| --- | --- |
| Markdown linting | `markdownlint-cli2` through `npm run lint:md` |
| Internal links and anchors | `scripts/validate-links.mjs` |
| HTML smoke checks | `scripts/check-html.mjs` |
| Heading hierarchy and heading links | `scripts/check-headings.mjs` |
| Code-block languages and Python/Go client coverage | `scripts/check-code-blocks.mjs` |
| Offline portability | `scripts/check-offline.mjs` |
| Core guide parity | `scripts/check-core-parity.mjs` |
| Supplemental parity | `scripts/check-additional-parity.mjs` |
| Struct parity | `scripts/check-struct-parity.mjs` |
| Object parity | `scripts/check-object-parity.mjs` |
| Example safety and coverage | `scripts/check-example-patterns.mjs`, including generated CRUD headings, DELETE example coverage, required cURL, Bash, Python, PowerShell, Go, and Rust tabs, `ibx-sdk`-only Python blocks, and the Go-client-only policy |
| Optional Go/Rust compiler checks | `scripts/check-example-compilers.mjs` through `npm run check:examples:compile` |
| Live read-only example probes | `scripts/live-validate-examples.mjs` through `npm run live:validate:examples` |
| Accessibility smoke checks | `scripts/check-a11y-smoke.mjs` |
| Local proxy behavior | `scripts/check-proxy.mjs` |
| OpenAPI invariants and Redocly linting | `scripts/check-openapi.mjs` and `redocly lint` |
| Secret scanning | `scripts/scan-secrets.mjs` |

Additional recommended review commands from the repository root:

```bash
git diff --check
git diff --name-only -- current/10.113.21.71/wapidoc
git status --short --branch --untracked-files=all
```

The legacy diff command should produce no output.

The optional compiler check requires local Go and Rust toolchains. The current run compiled 585 unique Go examples and 591 unique Rust examples using temporary projects outside the repository.

Read-only live validation uses runtime environment variables and does not write credentials to files:

```bash
cd new
export WAPI_HOST="<nios-grid-hostname-or-ip>"
export WAPI_USERNAME="<username>"
export WAPI_PASSWORD="<password>"
npm run live:validate:schema
npm run live:validate:examples
npm run live:validate:go-client-examples
```

For the current lab appliance, `WAPI_ALLOW_INSECURE_TLS=1` was required because the appliance certificate is self-signed. The live example validator connected to WAPI 2.13.7, reported 280 supported objects, and completed with 14 passed probes, 3 warned probes, and 0 failed probes. Warnings were for `fileop`, `allrpzrecords`, and `dhcp:statistics` bounded collection reads. The Go-client live validator completed with 4 passed read-only probes and 0 failed probes. No live mutation was performed.

Go-client mutation QA is implemented and remains guarded. Read-only mode is the default. Dry-run mode requires approved target variables and writes sanitized evidence without live writes. Live mutation mode additionally requires `WAPI_GO_CLIENT_MUTATION=1` and `--mutate`, ensures the requested DNS zone exists, creates only a uniquely named disposable `record:a`, verifies create/update/delete state with independent reads, and verifies cleanup. The authorized mutation run against WAPI `v2.13.7` passed for zone `test.com`, view `Internal`, including cleanup of the temporary zone that was created for the run. Evidence and any local recovery manifests are written under ignored `new/test-results/live-go-client/`. Do not run mutation or recovery mode outside an approved disposable QA Grid.

Additional browser QA is automated separately because it downloads browser engines and takes longer than static validation:

```bash
cd new
npm run browser:install
npm run qa:browser
```

The browser QA command builds the site, serves `new/dist/` over local HTTP with Playwright, runs desktop and mobile Chromium/Firefox/WebKit checks, writes Playwright JSON/HTML reports under ignored test-output directories, and updates `QA_BROWSER_REVIEW.md` with the recorded summary.

Manual validation still recommended:

| Manual Area | Reason |
| --- | --- |
| Native Safari/product visual pass | Playwright WebKit is useful coverage but not a complete substitute for manual product review in installed Safari. |
| Light and dark visual review | Token checks do not replace human contrast review. |
| Manual screen-reader signoff | Automated WCAG 2.2 AA checks include color contrast, but formal signoff still requires human VoiceOver/NVDA review when required. |
| Live Explorer validation | Requires an accessible WAPI appliance, credentials, CORS or proxy setup, and trusted TLS or explicit proxy troubleshooting settings. |

## Git Workflow

Recommended Git practices:

| Practice | Reason |
| --- | --- |
| Review `git status` before edits | Protects unrelated work. |
| Review diffs before commits | Keeps generated churn understandable. |
| Commit source and generated output together when needed | Keeps `new/dist/` aligned with source changes. |
| Keep `current/` unchanged | Preserves legacy source-of-truth evidence. |
| Use detailed commit messages | Helps product, documentation, and engineering reviewers understand intent and scope. |
| Do not commit credentials, logs, caches, or temporary files | Preserves security and repository hygiene. |

Avoid destructive Git commands such as `git reset --hard`, broad checkout/restore operations, force pushes, or history rewrites unless explicitly approved.

## Maintaining And Extending The Documentation

Use source-first maintenance:

| Task | Preferred Approach |
| --- | --- |
| Add or update a guide | Edit Markdown under `new/src/content/`. |
| Add or update object documentation | Update the generator, extraction rules, or source data; rebuild generated object pages. |
| Add or update fields | Update extraction/generation logic so field summaries, anchors, details, and examples remain consistent. |
| Add or update functions | Preserve WAPI `_function` semantics and update generator/OpenAPI handling where needed. |
| Add or update structs | Preserve legacy struct/member anchors and run struct parity validation. |
| Update methods | Edit generated guide source logic or `getting-started/methods.md` source as appropriate. |
| Add examples | Use cURL, Bash, Python, PowerShell, Go, and Rust tabs where applicable, keep Python blocks on `ibx-sdk`, and avoid committed credentials. |
| Update OpenAPI schemas | Change `generate-openapi.mjs`, then run `npm run generate` or `npm run build`. |
| Update navigation | Update layout/data source rather than generated HTML. |
| Update heading anchors | Use the Eleventy heading normalization rules and run heading validation. |
| Update themes or typography | Change tokens and source CSS, then rebuild. |
| Validate offline behavior | Run `npm run validate` and preview through direct file and local server modes where relevant. |
| Update changelog | Add a concise entry describing scope, validation, limitations, and follow-ups. |

## Known Limitations

| Limitation | Impact |
| --- | --- |
| `file://` browser restrictions | Search and Swagger UI JSON loading can be blocked by browser security rules. Use a local static server for reliable review. |
| Direct API CORS requirement | Direct Explorer execution works only when the WAPI server allows the documentation origin. |
| Browser TLS requirement | Direct Explorer execution requires a browser-trusted appliance certificate. |
| Proxy setup requirement | Proxy mode requires `WAPI_PROXY_ALLOWED_HOSTS` and local server workflow. |
| TLS bypass security | Proxy TLS bypass is troubleshooting-only and vulnerable to interception. |
| Live NIOS 9.1.0 result | WAPI `v2.13.7` schema and local proxy validation passed with explicit lab TLS bypass, including disposable `networkview` create/read/update/delete cleanup. Apache static hosting served OpenAPI and Pagefind successfully, Apache static CORS headers were confirmed, and the Apache same-origin WAPI reverse proxy at `/wapi-doc/v2.13.7/` passed schema, collection, Explorer UI `GET /networkview`, and disposable mutation checks. Direct browser mode to raw WAPI remains blocked by self-signed WAPI TLS and missing WAPI CORS allow headers. |
| Live example probes | `npm run live:validate:examples` is read-only and reported 14 passes, 3 warnings, and 0 failures against the current lab appliance. Warnings reflect endpoint/read-shape or feature-specific behavior rather than documentation-generation failure. |
| OpenAPI object references | WAPI object references are opaque strings and may require percent-encoding of slashes or reserved characters in browser tooling. |
| Legacy ambiguities | Some source semantics depend on generated legacy HTML because original Sphinx source is not present. |
| Accessibility automation | Static smoke checks, browser axe checks, and WCAG 2.2 AA automated audit checks exist, but human screen-reader signoff remains manual. |
| Swagger UI styling | Some UI comes from third-party Swagger UI classes and may require maintenance when dependency versions change. |
| Font guarantee | Roboto is preferred when installed locally but is not bundled, so systems without Roboto fall back to system UI fonts. |

## Roadmap And Recommended Next Steps

| Phase | Recommendation | Completion Criteria |
| --- | --- | --- |
| Browser QA | Refresh `npm run qa:browser` for release candidates or meaningful UI/content changes. | `QA_BROWSER_REVIEW.md` documents passing Chromium, Firefox, WebKit, and mobile-emulation results. |
| Accessibility audit | Refresh `npm run audit:a11y` for release candidates and complete human screen-reader signoff if required. | `ACCESSIBILITY_AUDIT.md` records automated WCAG 2.2 AA results, and any VoiceOver/NVDA findings are triaged with stakeholder-approved scope. |
| Live Explorer QA | Maintain sanitized direct/proxy Explorer validation against release-candidate appliances. | `LIVE_EXPLORER_QA.md` records CORS, TLS, proxy, mutation, and cleanup outcomes. |
| Font governance | Retain local-first Roboto unless product or legal approves bundled font assets. | Repository policy keeps Roboto unbundled and preserves offline/no-remote-font behavior. |
| Version migration execution | Use `VERSION_MIGRATION.md` when importing a newer WAPI documentation version. | Checklist run results, parity checks, OpenAPI checks, generated-output review, and stakeholder approval are documented for the imported version. |
| Visual regression | Refresh `npm run check:visual` when visual diff review is required; update baselines only after intentional design changes. | `npm run check:visual` passes or reviewed baseline updates are committed. |
| OpenAPI consumers | Refresh downstream OpenAPI consumer evidence when the generated specification changes or API tooling review is needed. | `OPENAPI_CONSUMER_REVIEW.md` records downstream generator evidence. |

## Project Documentation Files

| File | Audience | Purpose |
| --- | --- | --- |
| `README.md` | Product, documentation, architecture, engineering, and stakeholder reviewers. | Project-level modernization summary, architecture, workflows, status, and roadmap. |
| `new/README.md` | Documentation maintainers and engineers working inside the modern docs set. | Operational build, preview, validation, OpenAPI, proxy, and live validation instructions. |
| `architecture.md` | Documentation architects and engineering maintainers. | Detailed architecture, source-of-truth rules, build flow, validation, security, and extension points. |
| `plan.md` | Project leads and maintainers. | Current state, governance, remaining phases, dependencies, risks, and validation gaps. |
| `todo.md` | Contributors and reviewers. | Evidence-based checklist of completed, deferred, and remaining work. |
| `changelog.md` | All reviewers. | Chronological summary of modernization changes and validation. |
| `CONTRIBUTING.md` | Contributors and maintainers. | Contribution workflow, validation expectations, source boundaries, and live-validation guardrails. |
| `VERSION_MIGRATION.md` | Maintainers planning future WAPI imports. | Checklist for importing newer legacy WAPI exports, validating parity, reviewing generated churn, and documenting cutover decisions. |
| `QA_BROWSER_REVIEW.md` | Product, documentation, and engineering reviewers. | Recorded Playwright browser QA summary for the modern documentation bundle. |
| `LIVE_EXPLORER_QA.md` | Product, documentation, and engineering reviewers. | Sanitized live WAPI Explorer QA summary covering CORS, TLS, proxy, mutation, and cleanup outcomes. |
| `EXAMPLE_DEPTH_REVIEW.md` | Product, documentation, field, and engineering reviewers. | Current deeper workflow example scope, safety boundaries, validation coverage, and live read-only probe results. |
| `ACCESSIBILITY_AUDIT.md` | Product, documentation, engineering, and accessibility reviewers. | WCAG 2.2 AA automated accessibility audit summary and manual screen-reader signoff requirement. |
| `PUBLICATION_RUNBOOK.md` | Release owners and hosting maintainers. | Static hosting target, cache policy, and release publication process. |
| `OWNERSHIP.md` | Maintainers and reviewers. | Current ownership, review rotation, and handoff responsibilities. |
| `OPENAPI_CONSUMER_REVIEW.md` | Engineering and API tooling reviewers. | Downstream OpenAPI consumer smoke-test results. |
| `VISUAL_REGRESSION_REVIEW.md` | Product, documentation, and visual reviewers. | Screenshot baseline scope and visual regression command record. |
