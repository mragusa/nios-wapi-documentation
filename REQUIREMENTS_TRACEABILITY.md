# Modernization requirements traceability: sections 1-67

This is a requirement-to-checkpoint map, not a claim that all work is done.
Checkpoint state, dependencies, complexity, commits and handoff records are
owned by [checkpoints.md](checkpoints.md). `todo.md` remains the workstream
summary. No approval is implied by a mapping or by instructions to continue.

Evidence families: E1 = Git/root project docs; E2 = versioned source/schema/
reconciliation; E3 = lab runner/tests/private evidence/audits; E4 = content/
example/search generators and source; E5 = test/build/browser/client reports;
E6 = isolated Java experiments; E7 = release/ownership/human review records.
Unknown or unavailable evidence remains explicit.

| Section | Requirement | Checkpoints | Verifiable deliverable / acceptance boundary |
| --- | --- | --- | --- |
| 1 | Verify historical baseline | CP-00 | E1-E3: versioned Git, diagnostics, shape, test and audit baseline; historical observations labeled |
| 2 | Plan before implementation | CP-00 | Prioritized plan, approvals, dependencies, risk, files and acceptance presented before Build |
| 3 | Respect execution priorities | CP-01-19 | RPZ preservation first; independent lanes continue without bypassing approval |
| 4 | Preserve pending RPZ work | CP-01 | Reviewed scoped source/generated commit, tests, secret/provenance checks and retained audit; no schema correction |
| 5 | Exact copy proposals | CP-02/08 | Full two-node before/after definitions, hashes and limits; explicit approval before application |
| 6 | Operational review | CP-03/09 | Object/field methods, dependencies, defaults, scope, inheritance, flags, effects and recovery evidence by version |
| 7 | Remaining enum diagnostics | CP-10 | Exact pointer/type/value/context and 16/23/5 diagnostic dispositions; restart never executed |
| 8 | Serialization quarantine | CP-11 | All 58 nodes/context representations inventoried; evidence/tests/client review/approval before each exit |
| 9 | Expand RPZ coverage | CP-12 | Separate cross-view/action/conflict/clear/replace/enforcement cases, expected/actual and cleanup |
| 10 | Lab isolation/cleanup | CP-06/07/12 | Unique ownership, pre-state, intent, dependency cleanup, independent audit and stop after cleanup uncertainty |
| 11 | Threat protection | CP-16 | Reviewed member/version/license/interface/permission/connectivity/test/cleanup checklist; blocked until authorized |
| 12 | Java deserialization | CP-14 | Compile plus wrapper/non-wrapper/array/nested/null/error tests; no speculative tracked adoption |
| 13 | Evidence gaps | CP-15 | Trusted TLS, request HTTP 400, Go failure and source-access investigations; explicit non-reproduction/unknowns |
| 14 | Release readiness | CP-17-19 | Separate active release and preview cutover; CI/license/human gates and reviewed rollback |
| 15 | Traceability | CP-03/all | Version/target/context/source/hash/test/date/request/response/cleanup/approval/commit links |
| 16 | UX preservation | CP-17/31 | Theme/type/navigation/search/anchors/examples/Explorer/proxy/offline controls checked; no unrelated redesign |
| 17 | Project docs | CP-03/09/18 | Root README, plan, todo, architecture, changelog and register maintained; separate new/README preserved |
| 18 | Git discipline | All | Full status/diff review, focused verbose authorized commits; no secrets/push/rewrites/unapproved mixture |
| 19 | Regression validation | All/CP-17 | Exact commands and pass/fail/skip/block/expected failures recorded; meaningful assertions retained |
| 20 | Progress metrics | CP-03/20 | Defined version/population/counts; no unknown denominators or lint-as-correctness percentages |
| 21 | Task done criteria | All | Implementation/evidence/approval/tests/docs/output/cleanup/regression/commit gates applicable and met |
| 22 | Plan deliverables | CP-00 | Executive/Git/backlog/approval/phases/risk/validation/files/questions assessment presented |
| 23 | Immediate sequence | CP-00-03 | Assess, preserve RPZ, propose exact changes, identify inventories and independent safe work |
| 24 | Comprehensive live strategy | CP-03-15 | Separate documentation/schema/wire/read/write/client/operational/cleanup evidence; reuse valid prior tests |
| 25 | Read coverage | CP-04/05 | Eligible collection/ref/filter/fields/paging/limits/EA/flags/empty/missing/error cases with bounded evidence |
| 26 | Write coverage | CP-06/07 | Object-specific CRUD and safe negative lifecycle; unexpected success also audited for cleanup |
| 27 | Function risk/testing | CP-03/10/12 | Risk classification, invocation/input/output/wrapper/effects evidence; disruptive functions excluded |
| 28 | Live client comparison | CP-13/14 | Raw reference versus maintained client requests, decoding, persisted state and cleanup per language/version |
| 29 | Machine-readable live matrix | CP-03 | [First CAA/SRV case/path slice](LIVE_LAB_CASE_MATRIX.md) available; complete method/endpoint/field/client/risk/expected/actual/status/schema/evidence/cleanup/approval/commit matrix remains open |
| 30 | Evidence-driven corrections | CP-08/10/11 | Accepted/returned/documented/schema/serialized/deserialized representations distinguished |
| 31 | Preflight/ownership | CP-06/07 | Target/version/permissions/scope/prerequisites/noncollision/budget/recovery checks and stop conditions |
| 32 | Batching/resource limits | CP-04-07/12 | Selectable resumable bounded batches, serial default, timeouts/rate controls; no ambiguous write retries |
| 33 | Checkpoint model | All | ID/objective/baseline/scope/dependencies/approval/criteria/tests/lab/cleanup/state/commit/next action |
| 34 | Core checkpoint structure | CP-00-19 | Stable IDs and verifiable family/context subdivisions rather than time-based closure |
| 35 | Dependencies/states | All | Independent safe lanes allowed; blocked dependencies and approval gates enforced |
| 36 | Completion procedure | All | Diff/test/output/evidence/cleanup/coverage/docs/Git/review/commit/report sequence |
| 37 | Durable checkpoint register | CP-03 | checkpoints.md owns execution state and links existing summary docs; private evidence retention explicit |
| 38 | Resume/handoff | CP-03/all | Session-start baseline/approval/cleanup verification and end-of-session exact next action |
| 39 | Measurable metrics | CP-03/20/22 | Separate eligible API/schema/lab/client/checkpoint counts and statuses |
| 40 | Dashboard | CP-03 | Historical versus current tests/runs/identities/retention/diagnostics/quarantine and unknown coverage |
| 41 | Commit strategy | All | Checkpoint ID, scope, reason, evidence, tests, cleanup, limits; no push or history consolidation |
| 42 | Agents/context | All | Bounded independent lanes, non-overlapping writes, integration owner, durable findings and safe stops |
| 43 | Revised plan outputs | CP-00-03 | Verified coverage/safety/graph/criteria/complexity/approvals/files and exact first Build checkpoint |
| 44 | Technical done criteria | All | Applicable parity/schema/wire/client/error/effect/cleanup/docs/approval evidence or explicit limitation |
| 45 | Immediate execution | CP-00-03 | Read-only baseline, coverage and proposal before dependent implementation |
| 46 | Search discovery | CP-20 | Exact 2.13.7 field modifiers, regex/case/comparison/boolean/EA/ref/paging restrictions and source gaps |
| 47 | Search matrix | CP-20 | Version/object/field/type/modifiers/regex/case/restrictions/source/live/example/evidence/checkpoint |
| 48 | Regex behaviors | CP-23-25 | Supported literal/prefix/suffix/substrings/anchors/classes/grouping/repetition/escape/case/empty/invalid cases |
| 49 | Modifier syntax | CP-20/23/26 | Exact field-specific meanings/combinations and actual HTTP/result behavior; no candidate syntax assumptions |
| 50 | Search fixtures | CP-24 | Unique owned names and stable expected sets/counts/refs/fields/paging; independent cleanup |
| 51 | Encoding layers | CP-27 | Pattern/operator/query/percent/shell/language/JSON layers distinguished and effective outgoing query checked |
| 52 | Six-language examples | CP-28/29 | Equivalent cURL/Bash/Python/PowerShell/Go/Rust requests and errors using verified capabilities |
| 53 | Example structure | CP-29 | Purpose/support/request/pattern/languages/response/errors/operational limits and links |
| 54 | Static regex audit | CP-21/22 | Endpoint/method/function/modifier/encoding/secret/TLS/payload/SDK/reference defects classified with structured parsing |
| 55 | Example extraction | CP-22 | Stable IDs with source/section/target/language/version/method/request/response and runnable/partial/invalid class |
| 56 | Multi-stage pipeline | CP-22/27-29 | Discover -> documentation -> syntax/compile -> equivalence -> mock -> selectively authorized live |
| 57 | Request parity | CP-27/28 | Compare method/path/decoded queries/headers/body; preserve meaningful arrays/values/search semantics |
| 58 | Negative searches | CP-26 | Safe invalid regex/fields/modifiers/encoding/query cases with actual errors and unexpected-success review |
| 59 | Search performance | CP-23-26 | Bounded population/results/concurrency/timeouts/rates; no stress/pathological patterns without approval |
| 60 | OpenAPI/Explorer search | CP-30/31 | Valid field-specific metadata or documented standard limits; separately reviewed accessible secure UI if justified |
| 61 | Search guide | CP-29/30 | Existing guide expanded, stable object/field/method links and offline anchors; WAPI and site search distinct |
| 62 | Search checkpoints | CP-20-32 | Stable search/example IDs with measurable subdivisions, evidence, cleanup and commits |
| 63 | Search/example metrics | CP-20/22/32 | Field/modifier/extraction/runnable/syntax/mock/live/parity/defect/correction/unknown counts |
| 64 | Search regressions | CP-20-32/17 | Supported modifier/field/version/method/encoding/parity/SDK/link checks; live tests opt-in, no normal-CI mutations |
| 65 | Search docs/Git | CP-29/32/18 | Root/source/register/inventory/test docs maintained; focused verbose commits and separate new/README |
| 66 | Search done criteria | CP-32 | Complete documented inventory and applicable authorized tests/parity/errors/cleanup, with blocked gaps explicit |
| 67 | Search immediate plan | CP-00/20-22 | Existing source/tests/evidence audited before new extractor, fixtures, examples or live test implementation |

## Cross-cutting acceptance detail

### Current machine-readable slice

`LIVE_LAB_CASE_MATRIX.json` records two cases across the Node reference and
six required language paths: 14 cells, 12 bounded live passes, one deferred,
and one not-tested. This is a curated snapshot, not complete API coverage,
complete run history, or six independent HTTP/decoder implementations.
CP-03 stays In progress; eligible runtime-case denominators remain unknown.
No new appliance observation or approval is supplied by the index.
The separate `LIVE_LAB_RUN_LEDGER.json` projection covers the 32 journals
admitted by the current inventory contract and their latest saved advisories,
not all original or overwritten
attempts. Its saved-audit match is by cohort and counts, not retrospective
manifest-hash binding.
The supplementary-artifact index classifies three identified reports outside
the accepted manifest filename. Its three-identity GET-only follow-up is a
separate subset observation, not a new fixture or a full-cohort refresh.

### Object/field review

For each applicable object: purpose, use cases, methods, dependencies,
prerequisites, Grid/member/service scope, restrictions, side effects, risks,
related objects, workflows, verification and supported rollback.

For each field: type, requiredness, default, readability/writability,
searchability/modifiers, values, inheritance, override, effective value,
paired use flags, scope, dependencies, conditional requirements and version.
Do not infer an effective runtime value from a returned stored setting.

### Evidence records

Read records include version, method, canonical endpoint, query/fields,
status/content type, sanitized structure/body where authorized, refs/types,
expected/actual/schema result, duration, ID, source and commit.
Write records additionally distinguish accepted/created/updated/persisted/
effective/service-verified/removed/independently-audited states.

Live matrices retain separate not-tested/planned/awaiting-approval/blocked/
passed/failed/partially-verified/not-applicable/unverified/regression/
cleanup-failed states. Source classifications do not replace test statuses.

### Search/example specifics

Inventories cover normal and search-only fields, documented modifier
combinations, numeric/boolean comparisons, EAs, references, nested restrictions,
multiple criteria, paging and version. Missing evidence is not support or
rejection. Candidate operator lists are not an authoritative WAPI grammar.

Encoding tests distinguish `^ $ . * + ? [ ] ( ) { } | \\ & %` and spaces as
regex/query/shell/language data; compare decoded key/value pairs rather than
requiring identical percent-encoding spelling. Exclude pathological stress
patterns and unbounded wildcard inventory scans.

Example classes include complete programs, commands, scripts, partial
snippets, pseudocode, request/response payloads, troubleshooting and
intentionally invalid examples. Syntax tools are selected by installed,
supported language tooling; unavailable tools are blocked, not passed.
Keep existing Python/Go SDK policy unless a separately approved change is needed.

### Metrics and release

Track separately API reads/writes/CRUD/functions/fields; schema diagnostics/
nodes/corrections/quarantine dispositions; lab read/write/negative/operational/
resource counts; client generation/compile/live/parity failures; search and
example progress; checkpoint states and release approvals.

Human review spans applicable product, documentation, NIOS/WAPI engineering,
schema, security, release, legal/licensing and accessibility roles. Do not
infer approval from package license files, automated accessibility checks or
an advisory consumer-matrix exit code.

### Approval boundaries

Exact two-selector corrections, active-version contract changes, destructive
or service-impacting tests, Java adoption, remote policy/Git actions,
publication and cutover remain separate decisions. No restart or threat-
protection execution is authorized by this matrix.
