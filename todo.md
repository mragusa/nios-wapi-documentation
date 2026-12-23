# Documentation Modernization TODO

## Status Legend

| Status | Meaning |
| --- | --- |
| Completed | Implemented and supported by repository evidence or validation. |
| In Progress | Started but not fully validated or not fully documented. |
| Blocked | Cannot proceed without an external decision, credential, environment, or approval. |
| Deferred | Valuable future work that is not required for the current modernization package. |
| Not Started | Accepted future task with no implementation yet. |
| Awaiting approval | Exact proposed action is prepared but not authorized. |
| Implemented | Written but not yet accepted as validated or committed. |
| Validated | Relevant checks passed; commit and any release approval remain separate. |
| Committed | A reviewed local commit records the scoped result; this does not imply push or release. |

Checkpoint-specific states, dependencies, evidence and handoffs are maintained
in [checkpoints.md](checkpoints.md); all 67 requirement sections are mapped in
[REQUIREMENTS_TRACEABILITY.md](REQUIREMENTS_TRACEABILITY.md). Historical
Completed entries below describe their recorded implementation/parity scope,
not exhaustive API or operational verification.

## Current checkpoint disposition

| Checkpoint | State | Evidence / next action |
| --- | --- | --- |
| CP-01 | Committed | `1d62954e`; reviewed RPZ continuation, 71 offline runner tests, 32 explicit integration checks, build/validation pass |
| CP-02 | Committed | `820bc02e`; exact pending proposal, 23 offline tests, canonical evidence check pass |
| CP-03 | In progress | [CAA/SRV case slice](LIVE_LAB_CASE_MATRIX.md) and [32-journal ledger](LIVE_LAB_RUN_LEDGER.md) separate selected cases, persisted authority, and latest advisories; full object/field/attempt coverage and eligible denominators still needed |
| CP-03-BASELINE-RECON-01 | Validated | Source-population bridge plus sealed41,498-file metadata inventory; fullsuite1,412pass/3skip and validation passed. Post-suite two-diagnostic drift remains failed evidence alongside the reviewed refreshed snapshot/proofs. Unknown runtime eligibility and unreconstructable attempts remain open |
| CP-06-REPORT-RETENTION-01 | Committed | `165a4113`; two test producers use exclusive per-run diagnostics; final suite 1,413 passed/3 skipped, validate and unchanged sealed-snapshot check passed. No universal retention or durability claim |
| CP-22-MODERN-READ-REVIEW-01 | Committed | `90be5dfe`; 96-tab/16-page form review; three-ledger union 110, not all reviews. Suite 1,418 passed/3 skipped, validate/sealed check passed; no examples executed |
| CP-22-LEGACY-DNS-DEFAULTS-01 | Committed | `fda3292c`; 22-record review, four-ledger union132. Suite 1,424 passed/3 skipped, validate/sealed check passed; no operational changes |
| CP-22-LEGACY-RECORD-FORMS-01 | Committed | `e487f6a3`; ten-record review, fifth-ledger union142. Suite 1,430 passed/3 skipped, validate/sealed check passed; no examples executed |
| CP-22-MODERN-READ-SYNTAX-01 | Committed | `605a520c`; modern96:64parser-accepted/32GoRust deferred. Suite1,439 passed/3skipped, validate/sealed check passed; no selected-code execution |
| CP-22-MODERN-GO-SYNTAX-01 | Committed | `c7f9a3c5`; Go16accepted/joined80/16, prior snapshot retained. Initial failure and fixture repair documented; fresh suite1,448passed/3skipped, validate/sealed check passed |
| CP-28-SHELL-READ-CONTRACT-01 | Committed | `29621407`;32static contracts/16source-equivalent pairs; suite1,453passed/3skipped, validate/sealed check passed; no CLI/wire execution claim |
| CP-28-SHELL-CLI-MOCK-01 | Committed | `7f1f2618`;192fixture cases, suite1,460passed/3skipped before neutral key quotation; final focused/validate/sealed passed, no full-suite rerun; no realcurl/network/API |
| CP-03-STRUCT-MEMBERS-01 | Committed | `1483af08`;254structures/1,649exact source members reconciled;19focused tests, suite1,469passed/3skipped. After interruption, unchanged-input proofs+remaining validate/sealed checks passed without test rerun. OpenAPI/runtime unknown; limitation recorded in `631eaa30` |
| CP-22-MODERN-READ-REVIEW-02 | Committed | `d71e5934`; Pass50:96additional source-form candidates/16pinned pages; six-ledger union238. Seven focused tests/artifact write/check passed; fresh suite1,476passed/3skipped, validate/sealed check passed. Prior host timeout/reporting error preserved. No syntax or runnability claim |
| CP-22-MODERN-READ-SYNTAX-02 | Committed | `ed97e158`; Pass51:new96IDs,64parser-accepted/32Go-Rust deferred. Seven focused tests/artifact write/check passed; final suite1,483passed/3skipped, validate/sealed check passed with no retries. Old snapshots unchanged; runnability unestablished |
| CP-28-GO-SDK-CONSTRUCTION-02 | Committed | `4da98f4f`; Pass52:first suite/proof failures preserved; test-only deadline adjustment then transport8/8passed. Distinct final suite1,489passed/3skipped, validate/sealed check passed. Source identity follow-up `601c5308`; no live-acceptance or historical root-cause claim |
| CP-22-GO-SOURCE-SEMANTICS-01 | Validated | Pass53:16existing Go IDs/44preserved field anchors/16modern GET routes; five focused tests/artifact write-check passed; final suite1,494passed/3skipped, validate/sealed check passed. No readability/type/preserved-method/runtime claim |
| CP-03-CASE-MATRIX-01 | Committed | Curated JSON/guide with bounded case/path statuses, note/commit links, explicit denominator and decoder limits; docs/data checks and source-note/ancestry review passed. Broader CP-03 remains open |
| CP-03-RUN-LEDGER-01 | Committed | Offline32-journal/120-entry inventory-cohort reconciliation; preserves23 passed,seven failed,two inconclusive saved advisories and unknown metadata. Assembly/65-source hash, independent row/source, and docs checks passed. No new observation or complete attempt-history claim |
| CP-03-EXTRA-ARTIFACTS-01 | Committed | Three identified supplemental reports reject current manifest validation. Three GETs for the cleanup report's adjacent valid journal observed absence without mutation/retry/new fixture. Source/data, semantic, and docs checks passed; historical failure and producer-attribution limits retained |
| CP-03-FIELD-ATTEMPTS-01 | Committed | `b788db4c`; [offline register](LIVE_LAB_FIELD_ATTEMPTS.md): three Node cases, four stages, five changed fields, five selected attempts; two pre-audit failures distinct from mutations/absence. Focused21-case and real evidence checks plus integrated suite/validation passed. Historical matrix/ledger unchanged; eligible denominator unknown |
| CP-09-AAAA-TTL-01 | Committed | Node-only paired TTL/use-flag update/readback and cleanup passed after a separately retained pre-audit timeout; see [AAAA TTL](OWNED_AAAA_TTL_CANARY.md). No inheritance, effective-TTL or native-write parity claim |
| CP-09-MX-EXCHANGER-01 | Committed | `f7084294`; exchanger-only update/readback preserved preference, cleanup passed; see [MX exchanger](OWNED_MX_EXCHANGER_CANARY.md). No DNS/mail delivery or selection claim |
| CP-09-SRV-FIELDS-02 | Committed | `556af7bb`; separate priority and weight updates/readbacks and cleanup passed after explicit retry. Fresh post-audit observed129 identities absent across35runs; earlier timeouts retained. See [SRV fields](OWNED_SRV_SELECTION_FIELDS_CANARY.md) |
| CP-04-SCHEMA-01 | Verified | 280 root-name dispositions:263 schemas/5153 top-level entries, request400 retained,16 blocked; value/nested/function coverage remains open |
| CP-07-PUT-01 | Verified | One owned A-record IPv4 PUT/readback and fresh absence70/15runs; other fields/values/families and multilingual writes remain open |
| CP-07-TTL-01 | Verified | Paired TTL300/use_ttltrue API readback; independent absence72/16runs. DNS-effective, automatic-flag, range/search and other fields remain open |
| CP-07-AAAA-01 | Verified | Owned AAAA fixed-address CRUD/readback, historical independent absence75/17runs; later paired TTL evidence is recorded separately above. Connectivity/DNS/allocation/search and multilingual writes remain open |
| CP-07-CNAME-01 | Verified | Owned CNAME CRUD/retarget/readback, independent absence79/18runs; resolution/target-existence-policy/chains/TTL/search and multilingual writes remain open |
| CP-07-MX-01 | Verified | Owned MX CRUD/preference API readback, independent absence84/19runs; mail/selection/range/TTL/search and multilingual writes remain open |
| CP-07-TXT-01 | Verified | Owned TXT literal CRUD/readback, independent absence90/20runs; DNS/encoding/quoting/substring/size/TTL/search and multilingual writes remain open |
| CP-07-SRV-01 | Verified | Initial Node3fixture SRV port CRUD/readback and nested-parent protection, with historical absence93/21runs; subsequent five-language port proofs and Node priority/weight case are tracked separately. DNS/service/selection/ranges and six-language update parity remain open |
| CP-07-CAA-01 | Verified | Disabled owned zone+CAA create/read/delete only,16requests; updates and DNS/CA enforcement remain untested. See [owned CAA](OWNED_CAA_CANARY.md) |
| CP-06-ATOMIC-01 | Committed | 90 lab/store and 35 proposal tests, canonical historical replay, full tests/build/validation passed; locate commit by checkpoint ID. Pair/concurrency/durability gaps keep broader CP-06 open; no new live authorization |
| CP-06-LOCK-01 | Committed | 100 lab/store/lock tests, full tests/build/historical replay/inventories passed; validation passed after replacing scanner-flagged synthetic literals without changing scanner rules. Locate commit by checkpoint ID. No stale reclaim, distributed locking or live expansion |
| CP-06-POLICY-01 | Committed | Seven new policy cases; all 107 lab/store/lock tests and Markdown/secret/provenance/whitespace checks passed. No production changes; locate commit by checkpoint ID. Stop hardening here; broader CP-06 remains open |
| CP-20-INVENTORY-01 | Committed | Source inventory: 282 pages, 5,879 group-qualified entries, 1,292 documented regex fields; 655 explicit gaps, no live claims; locate commit by checkpoint ID |
| CP-20-EA-01 | Committed | Supplemental audit resolves 123 Search links to one source target; original inventory and all 655 gaps unchanged; per-type and runtime support not established; locate commit by checkpoint ID |
| CP-22-EXTRACT-01 | Committed | 16,932 blocks across 605 files; source hashes, locators and stable IDs retained; all unreviewed/not established runnable; broader classification remains open; locate commit by checkpoint ID |
| CP-22-EA-REVIEW-01 | Committed | `b788db4c`; [source-form review](LEGACY_EA_EXAMPLE_REVIEW.md) of seven legacy EA-page records: one GET illustration and six fragments, runnable not established. The two-ledger population join finds14distinct reviewed records, not all repository reviews. Remaining487legacy/16,438modern counts are the EA-form stage only |
| CP-21-VERSIONS-01 | Committed | Seven older-path blocks reviewed; three normalized inheritance relationships and one legacy prose/target mismatch recorded; source/index unchanged, no runtime acceptance established; locate commit by checkpoint ID |
| CP-27-ENCODING-01 | Committed | Existing URL encoder extracted for fixtures; audit counts 216 generated URLs/source-field joins and 66 capability-unestablished pages; generated output unchanged, no runtime/client parity claim; locate commit by checkpoint ID |
| CP-28-REQUEST-01 | Committed | One six-tab `record:a` read group; reviewed source hashes and default method/path/query intent only; SDK/runtime parity and connection defaults remain unverified; locate commit by checkpoint ID |
| CP-28-GO-CAPTURE-01 | Committed | Real v2.12.0 builder matches GET/path/two query keys; empty constructed body observed; 22 unit controls and explicit offline check pass; transport/runtime parity remains open; locate commit by checkpoint ID |
| CP-28-GO-METHOD-01 | Committed | Real SDK `GetObject` with one in-memory requestor and synthetic response; constructor zero sends, method one send, fixture decoding checked; no HTTP/server proof; locate commit by checkpoint ID |
| CP-28-LIVE-READ-01 | Verified | Six custom language paths/twelve root-view GET200s agree; shared Bash/cURL, direct Go/Rust HTTP only. Broader SDK/generated-example/field parity remains open; locate commit in checkpoints |
| CP-28-SDK-LIVE-01 | Verified | One real SDK method/builder/decode exact-view GET200 with custom bounded HTTP; stock requestor/adoption/old failure cause unproven |
| CP-28-SCALAR-01 | Verified | Six exact-view scalar GET200s agree through shared Boolean validator; no independent native decoder/SDK/write/DNS parity claim |
| CP-28-NATIVE-JSON-01 | Verified | Four native index2 guards reject independently before stdout; six live summaries match. General parser/SDK/write/DNS parity remains open |
| CP-28-BOOL-SEARCH-01 | Verified | Six paths/18GET200s agree on exact-view Boolean filters including empty complement; alternate syntax/general search/snapshot behavior remains open |
| CP-28-TTL-READ-01 | Verified | Six typed uint/Bool readbacks agree; loopback native-boundary guards pass. Effective cache/inheritance/range-write/numeric-notation behavior remains open |
| CP-28-MATRIX-PERF-01 | Verified | Test-only isolated workers retain384harness/380native cases, cleanup confirmed; observed~58s vs historical~123s, no live or coverage expansion |
| CP-28-NETWORKVIEW-READ-01 | Verified | Six execution paths agree on exact-default networkview Boolean and string-array type/count reads; no label-content or general parser equivalence. See [read parity](LIVE_READ_PARITY.md) |
| CP-28-CAA-PATHS-01 | Committed | Node and Python/Go/Rust/cURL/Bash each passed the16-request CAA subset; Bash shares cURL, Node owns safety/response decoding, PowerShell writes deferred. [Machine-readable slice](LIVE_LAB_CASE_MATRIX.md) links case commits |
| CP-28-SRV-PATHS-01 | Committed | Node and the same five language paths each passed26 requests with one port-only PUT; not general CRUD, SDK adoption, or six-language update parity. Historical cohort120/32runs is Pass29; latest overall audit129/35 is recorded separately above |
| CP-06-AUDIT-ADMISSION-01 | Committed | `cf5cfda2`; explicitly approved offline64-manifest/256-entry limits, all journals retained; no live run included. Future batches require manual prospective headroom and fresh audit; writer does not enforce headroom automatically |
| CP-08 | Committed | Exact approval received; two preview item-enum relocations applied; five remaining diagnostics, 58 unchanged shapes, 345 contexts preserved; identify commit by CP-08 in Git history |
| CP-10-ACTIVE-01 | In Progress | Endpoint log-level9 exact proposal verified/pending approval; current contract unchanged. Residual159 / 85 source fields / 70 keys; live-testing permission is not schema approval |

## Completed

| Task | Completion Evidence |
| --- | --- |
| Preserve legacy documentation | `current/10.113.21.71/wapidoc/` remains the immutable source tree. |
| Add modern documentation project | `new/` contains package metadata, Eleventy config, source, scripts, assets, and output. |
| Add Markdown source structure | `new/src/content/` contains guide, workflow, reference, object, struct, and Explorer source. |
| Generate all object pages | All 282 WAPI object pages are generated and parity-validated. |
| Extract object fields and metadata | Object pages include structured normal fields, search-only fields, delete arguments, and metadata. |
| Preserve anchors | Legacy object, field, struct, glossary, supplemental, and function anchors are preserved where practical. |
| Generate structure relationships | `new/src/data/structures.json` contains all 254 structures, categories, nested references, and object/function usage links. |
| Link object fields to structures | Generated object field type cells link directly to canonical `/reference/structs/#struct-*` anchors. |
| Convert supplemental pages | Supplemental reference pages are generated and validated. |
| Add Methods guidance | GET, POST, PUT, DELETE, and function-call syntax are documented. |
| Add data-format guidance | JSON, XML, object references, return fields, use flags, and errors are documented. |
| Add workflow guides | Network, DNS record, extensible-attribute, and request-body workflows are implemented. |
| Add multi-language examples | cURL, Bash, Python, PowerShell, Go, and Rust examples are generated broadly; Python blocks use `ibx-sdk` `Gift`. |
| Add generated DELETE examples | Delete-capable object pages include DELETE examples with cURL, Bash, Python, PowerShell, Go, and Rust tabs; non-delete objects show unsupported-operation text. |
| Add Go/Rust compiler validation | `npm run check:examples:compile` compiles generated Go and Rust examples when local toolchains are installed. |
| Sanitize examples | Credential patterns, unsafe defaults, and hard-coded lab hosts are guarded by validation. |
| Run controlled live write and function validation | Using explicit approval and lab TLS bypass, a temporary `networkview` was created, read, updated, deleted, and verified absent through the local proxy against appliance-supported `v2.13`; `vlanview` `next_available_vlan_id` returned a read-only function result. |
| Add Python library guidance | `infoblox-client` and `ibx-sdk` guidance is generated with conservative support wording; executable Python guide blocks use `ibx-sdk` only. |
| Add NIOS Go client guidance | `infoblox-go-client/v2` guidance is generated with reviewed `v2.12.0`, Go `>=1.25.8` module evidence, generic connector examples, and WAPI compatibility caveats. |
| Add responsive UI | Desktop, tablet, and mobile layout rules are implemented. |
| Add light and dark themes | Theme tokens and persisted system/light/dark switching are implemented. |
| Apply Roboto typography | CSS tokens prefer local Roboto for body and interface text while preserving monospace code fonts. |
| Add navigation and TOC | Collapsible global navigation, categorized structure navigation, and generated on-page TOC are implemented. |
| Polish landing page and sidebar IA | Home entry points, Getting Started navigation, pagination discoverability, Reference Guides labels, active workflow/reference states, and migrated-reference TOC coverage are implemented. |
| Group Object Index by domain | The generated WAPI object index groups all 282 objects into approved domains, adds Cloud provider subgroups, and validates taxonomy drift through `check-object-categories.mjs`. |
| Add future-version migration checklist | `VERSION_MIGRATION.md` documents preconditions, import steps, required validation, review gates, documentation updates, and baseline cutover options for newer WAPI exports. |
| Add heading anchors | Applicable `H2` and `H3` headings receive stable IDs and accessible heading links. |
| Add code tabs | Language tabs support keyboard operation and persisted language preference. |
| Add copy controls | Code blocks and Explorer output support copy-to-clipboard where browser APIs allow it. |
| Add Pagefind search | Static search index and header search UI are implemented with `file://` fallback messaging. |
| Add OpenAPI generation | OpenAPI 3.1 spec is generated from migrated WAPI metadata. |
| Add Swagger UI Explorer | Local Swagger UI assets and Explorer page are included in generated output. |
| Add Explorer diagnostics | Execution settings, request/response inspection, status display, generated cURL, and classified errors are implemented. |
| Add CORS proxy | Local same-origin proxy supports allowlisted WAPI upstream requests. |
| Gate TLS bypass | Upstream TLS bypass requires process-level and per-request opt-in. |
| Add validation scripts | `npm run validate` runs Markdown, link, HTML, heading, code, offline, parity, object category, structure relationship/navigation, example, accessibility smoke, proxy, OpenAPI, and secret checks. |
| Add automated browser QA | `npm run qa:browser` builds the site, runs Playwright browser checks across desktop/mobile Chromium, Firefox, and WebKit projects, and records results in `QA_BROWSER_REVIEW.md`. |
| Add WCAG 2.2 AA automated accessibility audit | `npm run audit:a11y` scans representative docs-owned pages, states, themes, desktop/mobile browser projects, and scripted keyboard paths with color contrast enabled; `ACCESSIBILITY_AUDIT.md` records 96 scans, 0 docs-owned violations, and 0 scripted keyboard failures. |
| Add screenshot regression testing | `npm run check:visual` runs Chromium desktop screenshot comparisons for representative pages in light and dark themes; committed Playwright baselines and `VISUAL_REGRESSION_REVIEW.md` provide reviewable visual evidence. |
| Test OpenAPI with additional client generators | `npm run check:openapi:consumers` runs the broad downstream matrix for TypeScript declarations, typed `openapi-fetch`, OpenAPI Generator TypeScript Fetch/Python/Go/Java, and Postman conversion; `OPENAPI_CONSUMER_REVIEW.md` records generated evidence and local-runtime skips. |
| Decide long-term publication target | `PUBLICATION_RUNBOOK.md` documents static HTTPS publication of `new/dist/`, a versioned WAPI path, cache policy, release validation, and publication steps. |
| Define owner rotation for generated docs | `OWNERSHIP.md` records Michael Ragusa as primary maintainer, backup/reviewer assignment rules, release review responsibilities, and handoff checks. |
| Decide Roboto bundling policy | `OWNERSHIP.md`, `README.md`, and `plan.md` retain local-first Roboto as the current repository policy unless product/legal stakeholders approve bundled font assets later. |
| Scope manual screen-reader signoff as release gate | Manual VoiceOver/NVDA signoff is documented as a release-specific external review gate rather than a repository implementation task. |
| Run Live Explorer QA against NIOS 9.1.0 | `LIVE_EXPLORER_QA.md` records sanitized WAPI `v2.13.7` schema, local proxy, Apache-hosted static docs, Apache static CORS, Apache same-origin WAPI reverse-proxy, negative-path, Explorer UI `GET /networkview`, and approved disposable `networkview` create/read/update/delete validation. Cleanup was verified absent. |
| Add root stakeholder README | `README.md` now documents project value, architecture, workflows, limitations, and roadmap. |
| Add contribution guide for external contributors | `CONTRIBUTING.md` documents contribution workflow, validation expectations, source/generator boundaries, generated-output policy, and live-validation guardrails. |
| Preserve `new/README.md` | Existing documentation-set README remains present and separate. |
| Update architecture and planning docs | `architecture.md`, `plan.md`, `todo.md`, and `changelog.md` reflect the current implementation. |
| Add deeper workflow examples | Generated workflow pages now cover file upload, member deployment/restart-status polling, zone forwarding, RPZ zones, security rules, and statistics polling with cURL, Bash, Python, PowerShell, Go, and Rust examples; `EXAMPLE_DEPTH_REVIEW.md` records validation evidence. |
| Enforce strict Go-client examples | Generated Go tabs now use `github.com/infobloxopen/infoblox-go-client/v2` for executable object CRUD/read/search examples and non-code Go-client limitation callouts for unverified function/upload patterns; validators reject raw Go HTTP WAPI snippets. |
| Enforce strict Python SDK examples | Generated Python tabs now use `ibx-sdk` `Gift` for executable examples, including `file_upload()` for staged uploads; validators reject raw `requests` and executable `infoblox-client` Python snippets. |
| Add source-qualified WAPI 2.14 field preview | An isolated preview covers 282 appliance-documented objects and 6,151 parsed normal/search-only/delete entries with descriptions, source hashes, metadata, related links, and explicit extraction gaps; it does not replace the active reference or claim exhaustive field verification. |
| Inventory remaining WAPI 2.14 contract defects | After CP-08, the reconciler maps five diagnostics to one restart-input node/context. It separately tracks 58 unresolved shapes (56 arrays, two objects) across 341 contexts and retains three resolved function contexts; all 345 original contexts remain visible. Ordinary-property evidence is not reused for function inputs/outputs. The report authorizes no further corrections or publication. |

## In Progress

| Task | Current State | Completion Criteria |
| --- | --- | --- |
| QA/release readiness implementation | Provenance, interaction coverage, expected-skip enforcement, and high-impact review inventory are implemented; CI provider integration and human approval remain outstanding. | Run the complete release checks, select a CI platform, and obtain human review dispositions. |
| WAPI 2.14 / NIOS 9.1 migration | Pinned loader verifies 19 categories and preview renders 278 objects. HTML documents four objects absent from Swagger; the live schema advertises two of those. Approved corrections leave five preview errors plus 58 unresolved-shape blockers; active reference remains 2.13.7 with a separately approved 37-field format-annotation repair. | Resolve remaining field semantics with exact evidence and approval, then update active generators, examples, Explorer, provenance, and release evidence together without suppressing validation. |
| Source-backed operational and editorial review | Review remains partial. The isolated 2.14 preview has 6,151 parsed entries and 26 exact normal-field operational targets; these are not active 2.13.7 coverage denominators. All 13 original enum contexts acquired separate canonical function evidence; three remain enum blockers. Configured versus effective behavior and operation-context gaps remain explicit. | Establish matching-version object/field review inventories and bounded family batches; preserve source detail, unknowns, overrides/use flags, side effects and service-level evidence boundaries. |
| Disposable-lab CRUD, regex, and RPZ validation | Historical71-request host/CRUD/search/RPZ and98-request copy scenarios remain preserved. Later owned-object, language-path and Node field-update proofs are scoped separately; latest independent post-audit at2026-12-21T14:35:20.590Z observed129 identities absent across35runs, zero present/unresolved. Failed pre-audits and the offline-only64/256 admission change remain distinct. | Reconcile the bounded field/attempt register before another object-specific case. Preserve ownership, prospective headroom, fresh uninterrupted locked audits and cleanup gates. Stored configuration is not DNS/RPZ enforcement or full API coverage; cross-view copy, other actions/conflicts and restart semantics remain open. No blocked operational expansion is authorized. |

## Blocked

| Task | Blocker | Next Decision |
| --- | --- | --- |
| WAPI 2.14 contract publication | CP-08 exact copy-selector relocations are approved/applied; fresh paired lint leaves five errors at the unverified restart input. All 58 shape blockers retain original schemas and provenance. Generated-client runtime acceptance remains outstanding. | Do not execute restarts. Establish serialization semantics with scoped evidence and separate exact approvals; keep publication blocked and the active version unchanged until all release gates pass. |
| Appliance example validation | The historical contextual-read report has11 passed,zero failed,two skipped,six blocked and zero threat-protection requests; it is not the aggregate status of later owned-fixture/client cases. Later proofs remain scoped in their case notes and matrix. The `request` schema HTTP400, initial unexplained Go failure, and trusted TLS remain unresolved. | Extend exact object/function coverage, establish trusted TLS when available, and retain distinct passed, failed, skipped, and environment-blocked outcomes. Do not generalize owned-fixture results to DNS enforcement or all schemas. |
| PowerShell write transport | Offline CAA testing demonstrated automatic DELETE replay; no supported all-replay-disable guarantee was established. No live PowerShell mutation attempt was made. | Keep the write selector unavailable. Reopen only with supported replay-safety evidence and a bounded offline plan; do not weaken no-retry or parent-protection requirements. See [deferral](POWERSHELL_CAA_DEFERRED.md) |
| Threat-protection rule and statistics validation | The user reports that management interfaces are not enabled on the current lab machine. Installed licenses do not remove this environment blocker; rule and statistics checks must not run on this target. | Join an additional suitable member and explicitly reopen validation when it is available for testing. Do not enable interfaces, join members, restart services, or infer successful threat-protection coverage as part of the current lab tests. |
| Java consumer compile gate | After the approved 37 source-confirmed format repairs, the regenerated JDK 21 matrix passes six consumers and warns for Java, with zero skipped. A subsequent offline compile with expanded diagnostics still exits 1: all 134 errors across 20 generated models are classified as duplicate locals (67 type locals and 67 adapter locals). The representative `callFileop` response has 44 alternatives: 15 propertyless alternatives correspond to repeated map-adapter locals, while 29 receive named adapters. The advisory matrix's exit 0 is not a Java compile pass. | See `JAVA_CONSUMER_INVESTIGATION.md` and ignored `java-complete-diagnostics` evidence. Evaluate a separately approved generator/template compatibility fix with compile and serialization tests. Do not drop response alternatives or patch adapters without approval. Active WAPI version, wire types, and enum values are unchanged. |

## Deferred

| Task | Reason Deferred | Completion Criteria |
| --- | --- | --- |
| None | No deferred repository tasks remain in the current todo list. | Add future work here only when it is accepted but intentionally postponed. |

## Not Started

| Task | Completion Criteria |
| --- | --- |
| Provider-specific CI workflow | Add required workflow only after the CI platform and branch-protection policy are approved. |

## Validation Checklist For Every Documentation Change

| Check | Required Command Or Review |
| --- | --- |
| Build generated output when source changes affect `new/dist/` | `cd new && npm run build` |
| Run full validation | `cd new && npm run validate` |
| Compile Go-client/Rust examples when toolchains are available | `cd new && npm run check:examples:compile` |
| Run browser QA before release review | `cd new && npm run qa:browser` |
| Run WCAG 2.2 AA automated audit before accessibility review | `cd new && npm run audit:a11y` |
| Run visual screenshot regression before visual release review | `cd new && npm run check:visual` |
| Run downstream OpenAPI consumer smoke test before API tooling review | `cd new && npm run check:openapi:consumers` |
| Check whitespace | `git diff --check` |
| Confirm legacy source is unchanged | `git diff --name-only -- current/10.113.21.71/wapidoc` |
| Review untracked and staged files | `git status --short --branch --untracked-files=all` |
| Review generated churn | `git diff --stat` and targeted diffs |
| Confirm no credentials were added | `npm run check:secrets` through validation |
| Confirm `new/README.md` remains separate | Review README diffs when root documentation changes |

## Current Known Limitations

| Limitation | Tracking Status |
| --- | --- |
| Search is limited under direct `file://` | Documented; use local static server. |
| Explorer API execution differs from offline rendering | Inline specification supports file-based rendering. Live API execution still requires appropriate hosting, CORS/TLS, or the approved proxy workflow. |
| Direct Explorer execution requires CORS and browser-trusted TLS | Documented; live NIOS 9.1.0 QA confirmed local proxy mode works when lab TLS bypass is explicitly enabled and Apache same-origin WAPI reverse-proxy mode works at `/wapi-doc/v2.13.7/`, while direct mode to raw WAPI from local and Apache origins remains blocked by self-signed WAPI TLS and missing WAPI CORS allow headers. |
| Proxy TLS bypass is not production-safe | Documented; disabled by default and gated. |
| Opaque WAPI object references can be awkward in browser tooling | Documented in OpenAPI architecture. |
| Screen-reader signoff remains manual | Automated WCAG 2.2 AA audit coverage passes, but formal full compliance attestation still needs human VoiceOver/NVDA review if required. |
| Roboto is not bundled | Current policy is local-first Roboto with no bundled or remote font assets unless a future approved font package is provided. |
| Go-client mutation coverage is representative, not exhaustive | Cleanup-verified live validation covers guarded zone ensure/cleanup and a disposable `record:a` create/update/delete lifecycle against WAPI `v2.13.7`; it does not mutate every generated object type. |

## Historical evidence pass — 2026-12-07

- CP-01 preservation checks passed: full offline test chain, 32 explicitly
  enabled bundle/overlay/reconciliation integration tests with no skips, build,
  documentation validation, and whitespace checks. The 71 lab-runner tests are
  offline; no new lab requests were made for this preservation checkpoint.
- Disabled dual-stack host create/update and three read projections passed in
  run `mxblcrruqa9yl505`: 71 requests, 15 fixture mutations, cleanup passed,
  zero threat-protection requests. Both address lists were object arrays;
  per-address DHCP was explicitly false and read back. TLS identity remains
  unverified. The prior independent 32-identity audit predates this host run.
- The user approved the exact ten-node function package: nine label
  quarantines and one linked syslog enum relocation. That stage's manifest
  contained 1,617 entries; its lint confirmed 44 diagnostics on three excluded
  String/array contradictions. All 58 shape blockers remain explicit.
- All 345 original contexts remain traceable, including the resolved syslog
  context. No functions were executed for that offline schema approval; the
  later owned-zone copy runs are recorded above. Threat-protection checks remain blocked
  pending the additional suitable member.
- CP-08 exact two-field approval subsequently added only the copy-selector
  relocations: 1,619 manifest entries, five remaining diagnostics, 58 unchanged
  shapes and 345 retained contexts. Full tests, 34 explicit integration checks,
  build, validation and historical proposal reproduction pass. No new lab calls.
