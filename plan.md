# Infoblox WAPI Documentation Modernization Plan

## Current Implementation State

The modernization is implemented under `new/` and the legacy documentation remains preserved under `current/10.113.21.71/wapidoc/`. The repository now contains a Markdown-first documentation project, committed generated static HTML, local styling and JavaScript, Pagefind search, OpenAPI generation, Swagger UI integration, a local Explorer proxy, and validation scripts.

The earlier migration plan has moved from proposal to operating model. This file now tracks completed phases, current governance, remaining validation gaps, and recommended future work.

## Checkpoint-driven execution

The current execution index is [checkpoints.md](checkpoints.md). Detailed
requirement mapping is [REQUIREMENTS_TRACEABILITY.md](REQUIREMENTS_TRACEABILITY.md).
These complement, rather than duplicate, `todo.md`'s workstream summary.
Historical completed phases below do not imply complete operational review.

| Phase | Checkpoints | Measurable milestone / gate |
| --- | --- | --- |
| Preserve baseline | CP-00/01 | Reviewed RPZ implementation committed as `1d62954e`; no new lab mutations |
| Prepare exact correction | CP-02/08 | Proposal committed as `820bc02e`; exact subsequent approval received; two preview enum moves applied with five remaining lint errors and 58 unchanged shapes |
| Establish durable coverage | CP-03 / CP-20 / CP-22 | CP-20 source inventory measures 5,879 parsed entries across 282 active-version objects; full operational/function/struct/example denominators and gaps remain separate work |
| Follow indirect source evidence | CP-20-EA-01 | Resolve the 123 EA Search links independently; retain type-dependent suffix restrictions and original baseline gaps without inferring live support |
| Index example sources | CP-22-EXTRACT-01 | Stable source/body identities and locators for bounded block populations; no automatic runnable classification, execution or cross-language equivalence claims |
| Reconcile selected field attempts | CP-03-FIELD-ATTEMPTS-01 | `b788db4c`: three Node cases/four stages/five changed fields, three successful and two blocked attempts; unknown eligible denominator and original historical snapshots preserved |
| Review legacy EA source forms | CP-22-EA-REVIEW-01 | `b788db4c`: all seven indexed EA-page blocks source-classified; one request illustration/six fragments, no runnable/validity claim; other review stages remain separate |
| Reconcile consolidated baseline | CP-03-BASELINE-RECON-01 | Offline implementation from `b788db4c`: declared-count-checked populations, sealed evidence-file accounting and tracker reconciliation. Full suite1,412pass/3skip and validation passed; post-test snapshot drift retained and explicitly refreshed, evidence gate GO |
| Review selected contexts | CP-21-VERSIONS-01 | Seven older-path blocks reviewed without auto-upgrading them; preserve source discrepancies and separate literal version, schema format and runtime compatibility |
| Verify query encoding | CP-27-ENCODING-01 | Reserved-character round trips and 216 generated URL/source-field joins; unchanged rendered examples, no six-language or live acceptance assertion |
| Compare representative source intent | CP-28-REQUEST-01 | Six maintained `record:a` tabs under authored defaults; keep override differences and unobserved SDK wire behavior explicit |
| Exercise one real SDK builder | CP-28-GO-CAPTURE-01 | Offline pinned SDK request construction with integrity verification and synthetic configuration; no connector/transport/server claim |
| Exercise SDK method with a double | CP-28-GO-METHOD-01 | Real SDK `GetObject`, one in-memory requestor and synthetic array fixture; preserve stage boundaries and no HTTP/server acceptance claim |
| Harden lab artifact replacement | CP-06-ATOMIC-01 | Per-file sibling replacement and synthetic fault tests; preserve historical runner proof; no pair transaction, concurrent-writer or power-loss guarantee |
| Serialize cooperating CLI batches | CP-06-LOCK-01 | One local-output writer marker before recovery reads through final persistence; fail closed on contention/stale marker; no distributed-lock guarantee |
| Establish recovery authority | CP-06-POLICY-01 | Manifest-only recovery and advisory result snapshots; no result fallback or status-only cleanup certificate; documentation/tests without production changes |
| Review active selector extraction | CP-10-ACTIVE-01 | Exact source-bound before/after enum definitions for two 2.13.7 Input fields; string types preserved, no global regex repair or correction without separate approval |
| Assess broader extractor impact | CP-10-ACTIVE-01 | Additive source/context census including missing enums, ambiguous clauses and reverse joins; no generator execution or global parser proposal |
| Prepare additional exact enums | CP-10-ACTIVE-01 | Separate twenty-node proposal: nineteen replacements plus one new restriction; independent approval from the original two; no apply mechanism |
| Triage unresolved source formats | CP-10-ACTIVE-01 | Source-only bounded Type/list census, literal-text candidates and explicit unresolved contexts; no current-schema comparison or new corrections |
| Compare recognized manual candidates | CP-10-ACTIVE-01 | Additive historical-pointer/current-cohort comparison; ordered/vocabulary/missing-enum/non-string categories, contextual examples, no apply mechanism or new correction approval |
| Review SNMP version enum family | CP-10-ACTIVE-01 | Exact pending three-node enum-only proposal with source/default/operation context; restrictive removal requires separate approval before implementation |
| Apply approved SNMP version enums | CP-10-ACTIVE-01 | Separate exact approval, sealed three-target hook after approved twenty, historical/current proof separation and complete output-diff checks; no live tests |
| Review SIP transport enum family | CP-10-ACTIVE-01 | Exact pending three-node proposal against post-SNMP contract; primary Type/default/search/flags and restrictions reviewed, separate approval before any correction |
| Apply approved SIP transport enums | CP-10-ACTIVE-01 | Separate exact approval, sealed three-target stage after existing corrections, pinned historical/current output proofs; no live tests |
| Review topology enum context | CP-10-ACTIVE-01 | Historical-cohort/current rejoin and two-field Response/Update context; retain no-Create restriction, no proposal or new correction approval |
| Propose exact topology enum groups | CP-10-ACTIVE-01 | Pending four-node artifact, independent dest-type/return-type two-node groups, no Create targets and separate approval before implementation |
| Apply approved topology enum groups | CP-10-ACTIVE-01 | Separate exact approval for both groups, bounded four-target stage, historical/current proof separation, no Create/metadata/permission changes |
| Group residual enum families | CP-10-ACTIVE-01 | Current join and exact grouping; six-page RIR status context before any batch proposal, action/inheritance/runtime boundaries retained |
| Propose exact RIR status groups | CP-10-ACTIVE-01 | Pending eighteen-node status-only artifact, four independent IPv4/IPv6 template/concrete groups; fourteen action contexts excluded, separate approval before implementation |
| Apply approved RIR status groups | CP-10-ACTIVE-01 | Separate exact approval for all four groups, bounded eighteen-target stage, six-source guards and historical/current proof separation; action14/metadata/operations unchanged |
| Review RIR actions and test orchestration | CP-10-ACTIVE-01 | Action14 current/source/readability/request-control evidence; assess four-suite test-only bootstrap consolidation, no refactor or new correction authorization |
| Consolidate authorized test bootstraps | CP-10-ACTIVE-01 | One test-only closed-checkpoint harness across four suites; preserve all assertion suffixes, production/evidence/readers/output oracle and contract bytes |
| Propose exact RIR action groups | CP-10-ACTIVE-01 | Pending fourteen-node action-only artifact, four independent groups, concrete Response absence and status/control/resize exclusions; separate approval before implementation |
| Apply approved RIR action groups | CP-10-ACTIVE-01 | Separate exact approval for all four groups; bounded fourteen-target stage, closed test checkpoint and historical/current proofs, all exclusions/readability/metadata preserved |
| Review endpoint log-level context | CP-10-ACTIVE-01 | Three source fields/nine nodes; preserve default/search/object restrictions and syslog wording, require exact proposal and separate approval before correction |
| Propose endpoint log-level groups | CP-10-ACTIVE-01 | Pending REST-labeled6 and DXL3 groups; exact nine enum roots, all four subsets, source/metadata preservation; separate approval before implementation |
| Expand authorized 2.14 lab coverage | CP-03/06/07/28 | Root inventory280, minimal canary and fresh absence68 verified; next staged six-language reads and risk-classified object/field batches, explicit blocks preserved |
| Verify bounded language reads | CP-28 | Six custom language paths / twelve root-view GET200 responses with equal sanitized summaries; no SDK/generated-example or broad behavior claim |
| Inventory schema metadata | CP-03/04 | All280 names accounted:263 observed, request400 retained,16 excluded;5153 top-level entries, unknown descriptors and behavioral coverage still open |
| Verify owned IPv4 update | CP-07 | Existing canary adds one field-only PUT/readback; changed-reference authority checked, historical C/R/D preserved, independent fresh absence70/15runs |
| Verify bounded SDK method read | CP-28 | Real pinned SDK builder/GetObject/decode plus custom bounded HTTP, one GET200; stock requestor/adoption/generated examples and old cause remain separate |
| Verify paired TTL/use-flag fields | CP-07 | Same owned canary accepts300/true/readback, final disabled-zone check and independent absence72/16runs; no DNS/range/search claim |
| Verify owned AAAA CRUD | CP-07 | One fixed-address AAAA child create/read/update/delete; actual32requests and independent absence75/17runs; no IPv6 connectivity/DNS/allocation claim |
| Verify owned CNAME CRUD | CP-07 | One owned alias create/read/retarget/delete; actual41requests and independent absence79/18runs; no DNS/chain/target-existence-policy claim |
| Verify owned MX CRUD | CP-07 | One owned MX preference10→20 API readback; actual51requests and independent absence84/19runs; no mail/selection/range behavior claim |
| Verify owned TXT CRUD | CP-07 | Sixth owned identity, two short ASCII literal values; actual61requests and independent absence90/20runs; no encoding/boundary/DNS claim |
| Verify scalar read paths | CP-28 | Six opt-in exact-view GET200s agree on is_default Boolean through shared JSON validation; no new fixtures/writes or independent-decoder claim |
| Verify four native scalar guards | CP-28 | Direct-child rejection/zero-stdout checks plus six matching live reads; approved offline Rust JSON pin; no general parser/SDK/write parity |
| Verify Boolean search behavior | CP-28 | Eighteen read-only GET200s agree on anchor/matching/empty complement `[1,1,0]`; lowercase literals observed only, no general search/snapshot claim |
| Verify uint/use-flag reads | CP-28 | Six exact-view GET200s agree on TTL604800/flagfalse with native guards; loopback bounds only, no effective-cache/inheritance/range-write claim |
| Improve offline matrix throughput | CP-28 | Isolated concurrent language workers retain384harness/380native cases; observed123s→58s, no production or live changes |
| Verify closed SRV subset | CP-07 | Three fixtures under existing ceiling, port-only update and nested-parent protection; actual26requests, independent absence93/21runs; no DNS/service claim |
| Independent evidence lanes | CP-09/10/11/14/15 | Bounded operational, schema, Java and evidence investigations; unknowns and approval requirements explicit |
| Safe live expansion | CP-04-07 / CP-12/13 / CP-23-28 | Scenario-specific preflight, representative tests and independent cleanup; no disruptive operations by default |
| Controlled corrections | CP-08 / CP-10-ACTIVE-01 / CP-29/30 | Exact approval before source-backed contract changes; preserve snapshots and version boundaries |
| Release assessment | CP-16-19 / CP-31/32 | Environment, client, technical, CI, licensing and human gates satisfied or explicitly blocked; no automatic publication |

Each future checkpoint must be expanded before starting with objective,
starting commit, current evidence, exact files/scope, dependencies, risks,
approval, acceptance criteria, commands, lab/cleanup requirements and owner.
At completion record actual results, remaining issues, completion commit and
next action. Use family/language/context subdivisions for large inventories,
not time-based or trivial per-file checkpoints.

The consolidated continuation prioritizes baseline and attempt accounting before
another isolated field case. Extend compatible existing inventories and reviews;
do not collapse source, schema, runtime, client and operational populations into
one denominator. Distinguish all available evidence files from reconstructable
physical attempts, retaining unknown metadata and overwritten/interrupted gaps.
Example form classification, contextual review and runnability are independent
stages; join stable IDs before reporting unique reviewed or remaining examples.

After the offline baseline checkpoint, independent bounded example batches,
recovery/mock assessment, authorized operational research, SDK parity and
diagnostics may proceed. Live write expansion still needs the applicable safety
review, fresh capacity, and uninterrupted locked pre-audit/canary/post-audit.
Restricted evidence export needs an approved destination; schema/Java changes,
PowerShell writes, operational exclusions and release/cutover remain gated.

The baseline exposed two local test producers that overwrite diagnostic files.
Prioritize a bounded offline report-preservation checkpoint before another full
suite, retaining the original paths/evidence and unchanged request assertions.
This follows the evidence-integrity priority rather than masking snapshot drift.
The 96 read tabs across 16 DNS pages were source-form reviewed in
`90be5dfe`, excluding the separately reviewed `record:a` group. After the
current legacy-record checkpoint, advance that committed cohort toward
stable-ID-linked syntax and standalone-completeness evidence rather than
repeating classification. First confirm available non-executing validators;
unsupported languages remain unknown. Mock eligibility, request parity and
runtime remain separate stages. Do not execute extracted programs or SDK
imports, fetch dependencies, or expand live scope to obtain syntax results.

The bounded source/parser/static-contract/CLI-shim checkpoints now provide
separate evidence rather than a blanket runnability claim.
CP-03-STRUCT-MEMBERS-01 completed that source-accounting step in `1483af08`:
254structures/1,649exact definitions, with the population bridge extended.
Member/OpenAPI correspondence remains unknown; the generator supplies no
explicit member-level bindings. Do not modify schemas or preserved sources
to force matching counts. Later source-review/parser batches remain independent
of live eligibility. Further P0 attempt ingestion requires explicit
path-to-attempt provenance, not inference from the sealed file snapshot.
CP-28-GO-SDK-CONSTRUCTION-02 completed one source-bound batch2 Go input
comparison through an in-memory requestor in `4da98f4f`. Keep authored
construction, transport behavior, server acceptance and source-program
runnability separate. Its exact source-identity finding is in `601c5308`.
Next is CP-22-GO-SOURCE-SEMANTICS-01: a16-ID source-presence overlay, not full
semantic/runtime review, with44preserved field anchors and16modern GET routes.
Preserved-method support, readability, types and authorization remain
unassessed or unknown. Broader SDK/client parity and the P0 history gap stay open.

Parallel research may proceed while schema approval is pending. Writers must
have non-overlapping file scopes; an integration owner serializes shared
generator, status-document and `new/dist/` changes. Do not run overlapping
live mutation batches. CP-06 per-file replacement addresses interrupted
in-place writes only. CP-06-LOCK-01 serializes cooperating CLI writers sharing
one output root. The current consumers do not require pair transactions:
recovery uses the manifest alone, while result status remains advisory.
Noncooperating/distributed writers, durability, final-save error reporting and
broader interruption recovery remain open before write expansion.

Do not repeat historical tests merely to reproduce a checkpoint count.
Repeat when code/schema/client/fixture inputs changed, evidence is incomplete
or inconsistent, regression is suspected, or new operational proof is needed.
Maintain separate documented, source/schema-supported, lab-verified, inferred,
unverified and blocked dispositions.

The 2.14 proposal relocates existing root enums on arrays to their string
items; it does not convert scalar schemas. All values/order and other
constraints are preserved. Empty-array runtime behavior is unverified.
Both exact definitions subsequently received explicit approval for CP-08.
The active 2.13.7 extraction discrepancies need separate matching-version
investigation and approval; do not fix them by analogy.
The [active review](ACTIVE_COPY_SELECTOR_REVIEW.md) proposes only enum
vocabulary replacements. Global extractor impact and actual wire shape remain
unverified at that review stage; approving two enum arrays would not authorize
wider parser changes. The [broader assessment](ACTIVE_ENUM_IMPACT_REVIEW.md)
adds bounded source/context evidence while retaining manual cases, typing
uncertainty and the separate exact-approval gate.
The [additional proposal](ACTIVE_ADDITIONAL_ENUM_PROPOSAL.md) separates the
nineteen further replacements from the one previously absent enum. The user
[approved only those additional twenty](ACTIVE_ENUM_APPROVAL.md); the original
two remain unapproved. The applied twenty-node implementation preserves the
generic parser and all non-enum content, reproduces historical proofs through
explicit pinned reads and independently verifies actual current output.
No approval transfers between groups; manual/typing/runtime gaps remain open.

## Completed Phases

| Phase | Status | Evidence |
| --- | --- | --- |
| Legacy inventory | Complete | Legacy HTML remains in `current/10.113.21.71/wapidoc/` and parity checks compare against it. |
| Static-site architecture | Complete | Eleventy project, templates, assets, scripts, and committed output exist under `new/`. |
| Markdown source generation | Complete | Generated and hand-authored Markdown source lives under `new/src/content/`. |
| Object reference migration | Complete | All 282 WAPI object pages are generated and parity-validated. |
| Object Index grouping | Complete | Generated object metadata and the Object Index group all 282 objects by domain, with Cloud split into AWS, GCP, and Azure subgroups. |
| Field and anchor preservation | Complete | Object parity checks verify field anchors, metadata, legacy aliases, and duplicate IDs. |
| Struct migration | Complete | Struct/member headings and anchors are validated against legacy supplemental content; structure metadata, categories, nested refs, and usage links are generated. |
| Core guide parity | Complete | Methods, data formats, XML, errors, object references, function syntax, extensible attributes, use flags, and related semantics are covered. |
| Example modernization | Complete with limitations | cURL, Bash, Python, PowerShell, Go, and Rust examples are generated broadly for documented operations, including DELETE examples for delete-capable objects and deeper workflows for file upload, member deployment, zone forwarding, RPZ, security rules, and statistics polling; Python examples are restricted to `ibx-sdk` `Gift`; Go examples use `github.com/infobloxopen/infoblox-go-client/v2` for generic object CRUD/read/search paths and non-code limitation callouts for unsupported function/upload patterns; optional compiler validation covers generated Go and Rust examples. |
| Go client guidance | Complete with limitations | Generated NIOS Go client page documents `infoblox-go-client/v2` release `v2.12.0`, verified Go `>=1.25.8` module evidence, generic connector usage, and WAPI version compatibility caveats. |
| UI modernization | Complete | Responsive layout, Infoblox-inspired colors, light/dark themes, Roboto typography tokens, navigation, code tabs, and copy controls are implemented. |
| Search | Complete with limitations | Pagefind search is local and static but works best through HTTP serving rather than direct `file://`. |
| OpenAPI generation | Complete with limitations | OpenAPI 3.1 is generated with WAPI object operations and `x-wapi-functions`; opaque object references retain browser/tooling limitations. |
| Interactive Explorer | Complete with limitations | Local Swagger UI, direct/proxy modes, request/response inspection, CORS guidance, and proxy-only TLS bypass are implemented. |
| Validation suite | Complete with limitations | `npm run validate` covers static automated checks; `npm run qa:browser`, `npm run audit:a11y`, `npm run check:visual`, and `npm run check:openapi:consumers` add optional release-review evidence. |
| Live example validation | Complete with limitations | `npm run live:validate:examples` performs read-only schema-backed probes for workflow-related objects using runtime environment variables; current live run reported 14 passes, 3 warnings, and 0 failures against WAPI 2.13.7. |
| Stakeholder README | Complete | Root `README.md` documents modernization value, architecture, workflows, limitations, and roadmap. |

## Source-Of-Truth Policy

| Artifact | Source-Of-Truth Status |
| --- | --- |
| `current/10.113.21.71/wapidoc/` | Immutable legacy source for migrated WAPI semantics. |
| `new/scripts/generate-content.mjs` | Source of generated object pages, generated guide updates, and normalized migrated content. |
| `new/scripts/generate-openapi.mjs` | Source of generated OpenAPI 3.1 specification. |
| `new/src/content/` | Source Markdown for modern guide, workflow, reference, object, and Explorer pages. |
| `new/src/assets/` | Source CSS, JavaScript, and image assets. |
| `new/src/includes/layouts/` | Source templates for page shell and object rendering. |
| `new/dist/` | Generated and committed deliverable, not the primary editing surface. |
| `README.md` | Project-level stakeholder and architecture summary. |
| `new/README.md` | Documentation-set operational build, preview, validation, proxy, and live-validation guide. |

## Governance Rules

| Rule | Rationale |
| --- | --- |
| Do not edit `current/` during modernization work. | Preserves the legacy source and parity baseline. |
| Prefer generator, template, source Markdown, or asset changes over generated HTML edits. | Keeps output repeatable and reviewable. |
| Commit `new/dist/` when source changes alter generated output. | Maintains offline browsability for reviewers and stakeholders. |
| Keep credentials out of source, generated output, examples, logs, and commits. | Protects users and the repository. |
| Keep runtime assets local. | Preserves offline operation and avoids CDN dependency drift. |
| Document limitations honestly. | Prevents product and engineering stakeholders from assuming browser, CORS, TLS, or accessibility behavior that has not been verified. |
| Update `README.md`, `architecture.md`, `todo.md`, and `changelog.md` when architecture or governance changes. | Keeps review artifacts aligned. |

## Typography And Brand Direction

Roboto is now the preferred body and interface font through local-first CSS tokens. The documentation does not bundle Roboto and does not load remote font files. If Roboto is installed on the viewing system, the browser uses it. Otherwise, it falls back to system UI fonts. Code and payload content continue to use a monospace token.

If product or brand stakeholders require guaranteed Roboto rendering on machines without Roboto installed, a future phase must approve licensed local font assets or an approved package-based source before bundling font files.

## Validation Strategy

Run the full validation suite from `new/`:

```bash
npm run validate
```

Run repository-level safety checks from the root:

```bash
git diff --check
git diff --name-only -- current/10.113.21.71/wapidoc
git status --short --branch --untracked-files=all
```

The legacy diff command should produce no output. If it produces output, stop and determine whether the legacy source tree was accidentally modified.

## Automated Validation Coverage

| Area | Current Coverage |
| --- | --- |
| Markdown | `markdownlint-cli2` checks `new/src/**/*.md` and `new/README.md`. |
| Links and anchors | Generated internal links and same-page anchors are validated. |
| HTML smoke checks | Generated structure, navigation, Methods state, OpenAPI elements, and object navigation are checked. |
| Headings | One `H1`, hierarchy, duplicate IDs, heading links, and TOC targetability are checked. |
| Code blocks | Fence languages, rendered classes, local highlighting assets, Python library coverage, and NIOS Go client page coverage are checked. |
| Python SDK policy | `npm run check:examples` rejects raw `requests` and executable `infoblox-client` Python blocks and requires generated Python fences to initialize `ibx-sdk` `Gift`. |
| Offline assets | Root-relative URLs, hard-coded lab paths, external runtime URLs, and portability issues are checked. |
| Core parity | Core guide anchors and WAPI behavior phrases are checked. |
| Supplemental parity | Migrated supplemental pages are checked. |
| Struct parity | 1903 struct/member headings and anchors are checked. |
| Object parity | All 282 object pages are checked against the legacy object pages. |
| Object categories | Generated object category metadata, Cloud subcategories, and rendered Object Index category sections are checked. |
| Structure relationships | Generated structure metadata, object/function relationship edges, nested refs, canonical object-page links, and categorized sidebar navigation are checked. |
| Examples | Credential safety, TLS safety, language tabs, workflow structure, workflow-specific markers, generated CRUD headings, DELETE example coverage, and generated example coverage are checked. |
| Example compilers | Optional `npm run check:examples:compile` compiles generated Go and Rust examples using local toolchains and temporary projects; the current Go-client conversion run compiled 585 unique Go examples and 591 unique Rust examples. |
| Live example probes | Optional `npm run live:validate:examples` performs read-only appliance probes for workflow-related objects without upload finalization, service restarts, member creation, RPZ changes, or threat-protection updates. |
| Go-client mutation framework | `npm run live:validate:go-client-examples` runs read-only probes by default, supports dry-run planning with sanitized evidence, and requires explicit target allowlisting plus `--mutate` before guarded zone ensure/cleanup and disposable `record:a` create/update/delete validation can run. |
| Accessibility | Regex-based smoke checks cover baseline landmarks, labels, controls, and generated structure; `npm run audit:a11y` runs WCAG 2.2 AA axe scans with color contrast enabled plus scripted keyboard checks across representative pages, states, themes, and browser projects. |
| Browser QA | Playwright checks representative pages across desktop and mobile Chromium, Firefox, and WebKit projects, including layout overflow, navigation, search, theme, tabs, copy controls, structure navigation, Swagger UI loading, and axe scans. |
| Visual regression | Optional Playwright Chromium desktop screenshot baselines cover representative pages in light and dark themes. |
| Proxy | Local proxy behavior, host allowlisting, TLS-bypass gating, timeout behavior, and redaction are checked. |
| OpenAPI | Custom invariants and Redocly linting validate the generated OpenAPI spec. |
| OpenAPI consumers | Optional `npm run check:openapi:consumers` runs a broad matrix covering TypeScript declarations, typed `openapi-fetch` usage, OpenAPI Generator TypeScript Fetch/Python/Go/Java, and Postman conversion where local runtimes are available. |
| Secrets | Source and generated documentation files are scanned for sensitive values. |

## Validation Gaps

| Gap | Impact | Recommended Action |
| --- | --- | --- |
| Manual screen-reader accessibility signoff | Static checks, Playwright axe checks, and WCAG 2.2 AA automated audit checks pass for docs-owned surfaces, but this CLI environment cannot complete human VoiceOver/NVDA review. | Run stakeholder-approved screen-reader signoff if formal full compliance attestation is required. |
| Direct Explorer environment validation | Live NIOS 9.1.0 QA passed WAPI `v2.13.7` schema, local proxy, Apache-hosted static docs, Apache static CORS, Apache same-origin WAPI reverse-proxy, negative-path, Explorer UI `GET /networkview`, and disposable `networkview` mutation checks, but the raw appliance still presents a self-signed certificate and omits WAPI CORS allow headers for local and Apache docs origins. | Configure browser-trusted TLS and WAPI CORS for raw direct WAPI access, or keep using the validated Apache WAPI reverse proxy / local Node proxy patterns. |
| Go-client mutation appliance breadth | A cleanup-verified live mutation run passed for the guarded `record:a` lifecycle against WAPI `v2.13.7`, including temporary zone creation/cleanup for `test.com` in view `Internal`. Broader generated mutation patterns are still represented by this smoke lifecycle rather than exhaustively mutation-tested per object. | Add object-specific mutation probes only if stakeholders require broader live-appliance coverage beyond the representative `record:a` lifecycle. |
| Guaranteed Roboto rendering | Repository policy retains local-first Roboto without bundled font binaries. | Bundle licensed font assets only if product/legal stakeholders approve that future change. |

## QA And Release Readiness Implementation

The repository now includes a pending human-review inventory at
`HIGH_IMPACT_API_REVIEW.md`, deterministic generated-output provenance at
`new/dist/provenance.json`, and browser tests for focus management, search
states, theme fallback, clipboard feedback, and responsive table wrappers.
Browser QA now fails when its five approved skip instances change. These changes
do not constitute human approval or CI publication: no provider-specific CI
workflow exists, and the high-impact review remains pending until an assigned
reviewer records findings and disposition.

## Dependencies And Risks

| Dependency Or Risk | Notes |
| --- | --- |
| Legacy HTML as source | Original Sphinx source is not present; extraction depends on generated HTML structure. |
| Browser security model | CORS and TLS behavior cannot be bypassed in direct browser mode. |
| Local proxy use | Proxy mode must remain localhost-bound and host-allowlisted to avoid creating an open proxy. |
| Swagger UI dependency | Scoped overrides may need review when `swagger-ui-dist` changes. |
| Pagefind generated assets | Search-index hashes can churn after rebuilds and must be reviewed as generated output. |
| Generated object taxonomy | Category rules are intentionally conservative and should be updated with the validator when product taxonomy decisions change. |
| Repository size | Committing `new/dist/` increases repository size but preserves offline reviewability. |
| Live credentials | Live validation requires environment variables and must never write credentials into files or commits. |

## Recommended Future Phases

| Phase | Objective | Completion Criteria |
| --- | --- | --- |
| Browser QA maintenance | Keep real-browser coverage representative as content and UI change. | `npm run qa:browser` passes and `QA_BROWSER_REVIEW.md` is refreshed for release candidates. |
| Accessibility audit maintenance | Keep WCAG 2.2 AA automated audit coverage current and add manual screen-reader results when available. | `npm run audit:a11y` passes and `ACCESSIBILITY_AUDIT.md` is refreshed for release candidates. |
| Live Explorer QA maintenance | Revalidate direct/proxy API execution against release-candidate appliances. | `LIVE_EXPLORER_QA.md` is refreshed with sanitized CORS, TLS, proxy, mutation, and cleanup outcomes. |
| Visual regression maintenance | Refresh screenshot baselines only after intentional visual changes. | `npm run check:visual` passes or reviewed baseline updates are committed. |
| Font governance | Continue local-first Roboto unless bundled font assets are explicitly approved. | The documented local-first policy remains in force. |
| Version migration execution | Prepare for future WAPI versions. | `VERSION_MIGRATION.md` is used for the imported version, with parity results, generated diffs, OpenAPI checks, and cutover decisions recorded. |
| OpenAPI consumer testing | Keep downstream generator evidence current across the broad optional matrix. | `OPENAPI_CONSUMER_REVIEW.md` is refreshed with pass/warn/skip/fail results for selected tooling. |
| Example depth maintenance | Keep deeper workflow examples aligned with appliance schema and field feedback. | New workflow classes continue to be added through generator and validation updates when business value justifies them. |
| Go-client live QA | Verify generated Go-client examples against an approved appliance/client pairing. | A dedicated read-only-first validator records pass/warn/fail outcomes for WAPI `v2.13.7` without printing credentials. |

## Completion Definition

The current modernization is considered complete for repository-level review when:

| Criterion | Current State |
| --- | --- |
| Legacy docs are unchanged | Complete; verify with `git diff --name-only -- current/10.113.21.71/wapidoc`. |
| Modern source and generated output exist | Complete under `new/`. |
| Root stakeholder README exists | Complete at `README.md`. |
| `new/README.md` remains operational and separate | Complete; preserve as documentation-set README. |
| Roboto is applied through local-first tokens | Complete in `tokens.css`. |
| Offline runtime dependencies remain local | Complete with documented browser `file://` limitations. |
| Validation passes | Requires rerun after every change. |
| Known limitations are documented | Complete in `README.md`, `architecture.md`, and this plan. |
