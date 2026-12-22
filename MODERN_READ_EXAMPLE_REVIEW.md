# Modern DNS Read-Tab Source Review

## Scope and limits

This bounded batch selects 96 indexed read-tab blocks across 16 modern DNS
record pages, excluding the separately reviewed `record-a.md` group.
The ledger is `new/sources/modern-read-example-review.json`.
Implementation, focused checks and integrated validation passed.

Source-form review is independent of syntax validation, completeness,
runnability, schema compatibility, SDK behavior and wire-level parity.
No selected example is executed by this review.

## Closed selection

The selected pages under `new/src/content/reference/objects/` are:

- `record-aaaa.md`, `record-alias.md`, `record-caa.md`, `record-cname.md`
- `record-dhcid.md`, `record-dname.md`, `record-dnskey.md`, `record-ds.md`
- `record-dtclbdn.md`, `record-host-ipv4addr.md`, `record-host-ipv6addr.md`
- `record-host.md`, `record-https.md`, `record-mx.md`, `record-naptr.md`,
  `record-ns.md`

Each page supplies six read tabs. Source inspection found 16 candidates in
each form: cURL command, Bash script, Python script, PowerShell script,
Go program-shaped source and Rust program-shaped source. These labels do not
establish valid syntax or complete programs. Both cURL and Bash blocks use a
Bash fence label; panel context and authored tokens distinguish their forms.

The original extractor, example index, source pages and `record:a` recognizer
remain outside this change. The review binds stable IDs, page/body hashes,
locators, tab order and source context, without copying example bodies.
Unrelated index changes must not silently renew selected-source review.

## Version and request evidence

Source documentation version remains unknown for all 96 Markdown records.
The existing index records literal request-version evidence for 64 direct
request examples, and none for the 32 Python/Go SDK examples. Literal versions,
authored defaults and environment overrides are not observed requests or
evidence of source-version context.

SDK calls do not establish captured wire methods. Ancillary authentication,
constructor and logout effects remain unassessed, including the authored Go
logout call. Nothing in this review authorizes live execution or changes the
separate operational safety gates.

## Population join and verification

The population join adds this ledger alongside the existing EA-form
and historical-context ledgers, retaining each stage independently. The
source-selection comparison found the three sets disjoint: 7 + 7 + 96 records,
or 110 distinct IDs (97 modern and 13 legacy). The corresponding scoped
remainders are 16,341 modern and 481 legacy records outside these three named
ledgers—not outside every repository review.

Acceptance requires pinned source and body checks; exact 16-by-six membership;
missing, duplicate and out-of-selection rejection; tab/context drift checks;
and unchanged unknown syntax/runtime/wire stages. Focused tests and the real
ledger check precede integrated validation. Results will be recorded only
after they are observed.

The reviewer and population tests passed all 12 focused cases. Both artifacts
were generated and checked successfully. Use
`npm run check:modern-read-example-review` for the closed source-ledger check;
`npm run test:modern-read-example-review` runs its focused tests.
Focused evidence:
`new/test-results/evidence-inventory/validation/pass42-focused-attempt-20261222T032709Z/`.

The final suite ran once: 1,418 passed, three skipped, zero failed.
Full validation, provenance generation, all four assigned artifact checks
and the post-suite sealed-evidence check passed without inventory refresh.
All 1,998 protected tracked paths matched baseline `165a4113`; the private
manifest/archives and untracked user continuation file remained unchanged.
These tests validate the reviewer and accounting—not the example programs.

Final evidence:
`new/test-results/evidence-inventory/validation/pass42-final-attempt-20261222T035031Z/`.
The earlier `033816Z` attempt stopped before npm checks because its allowlist
omitted two intentional parent documentation changes. Its exit 1 is preserved;
only the documentation classification was corrected before the fresh attempt.

## Independent syntax stage

CP-22-MODERN-READ-SYNTAX-01 advances the same 96 IDs without changing this
source-form ledger or the original examples. The independent artifact is
`new/sources/modern-read-syntax-validation.json`. Implementation and focused
verification and integrated validation passed.

The bounded stage permits non-executing shell grammar parsing for the 16 cURL
and 16 Bash blocks, Python AST parsing for 16 blocks, and PowerShell parsing
for 16 blocks. cURL itself must not be invoked; shell grammar acceptance does
not validate cURL option semantics. Selected code must not be executed,
imported, evaluated or used to construct shell commands.

The 16 Go and 16 Rust blocks receive explicit deferred dispositions pending
suitable isolated parser harnesses. This is not a claim that those languages
or their installed tools lack parsing support. No dependency resolution,
SDK imports, builds, type checking or example execution is authorized.

Every ID must receive its own accepted/rejected/unavailable/deferred parser
outcome with source/body bindings and validator identity/version. Standalone
completeness, mock eligibility, runtime, wire parity and runnability remain
separate and unestablished. A syntax rejection is a recorded finding, not
authorization to repair a source or replace placeholders.

Acceptance requires synthetic valid/invalid controls, non-execution sentinels,
unavailable/deferred/error controls, fixed membership and source-drift checks.
No raw bodies or parser output containing example text may be persisted.
Tool/environment drift must be explicit, not silently refreshed.

### Observed parser results

All 64 supported blocks were accepted: 16 cURL shell-grammar checks,
16 Bash checks, 16 Python AST parses and 16 PowerShell parses.
No block was rejected or tool-unavailable in this run. The 32 Go/Rust blocks
remain deferred. Validators were Bash5.3.20, Python3.15.3 and PowerShell7.7.1;
these results are tied to those versions, not universal language compatibility.

All nine focused tests passed, including valid/invalid syntax controls,
non-execution write sentinels, tool-unavailable/error controls and source
bindings. Real syntax artifact generation/check and the source-form ledger
check passed. A prior test-fixture error (normalized results supplied where
bound source records were required) remains preserved as a failed run;
only that fixture was corrected before the successful attempt.

Commands: `npm run test:modern-read-syntax` and
`npm run check:modern-read-syntax`. The latter rechecks source bindings,
tool versions and actual parser outcomes; environment drift fails explicitly
and is not authorization for automatic artifact refresh.

Focused evidence:
`new/test-results/evidence-inventory/validation/pass45-focused-attempt-20261222T132427Z/`.
Original failed attempt:
`new/test-results/evidence-inventory/validation/pass45-focused-attempt-20261222T045005Z/`.

Final integrated suite ran once: 1,439 passed, three skipped, zero failed.
The syntax artifact check reparsed the supported cohort successfully.
Provenance generation, full validation and the post-suite sealed-evidence
check passed without syntax/evidence refresh. All 2,010 protected tracked
paths matched baseline `e487f6a3`, including the original source-form ledger
and population artifacts. Both focused attempts remain immutable; the earlier
failure is not reclassified as a pass. Parent inspected code, results and
proofs; independent review accepted the pinned-source non-execution boundary.

Final evidence:
`new/test-results/evidence-inventory/validation/pass45-final-attempt-20261222T133316Z/`.
These project test totals do not count selected programs as executed.

## Additive Go parser stage

CP-22-MODERN-GO-SYNTAX-01 targets the 32 Go/Rust IDs previously deferred.
The artifact is `new/sources/modern-go-syntax-validation.json`;
implementation, focused validation and integrated validation passed.
The committed Pass45 artifact
remains unchanged historical evidence for its64accepted/32deferred result.

The bounded Go route supplies the 16 selected bodies through stdin to
`gofmt` without flags or file arguments. Formatted stdout is discarded.
No module resolution, compiler, SDK imports, selected-code execution or
dependency installation is authorized. Parser acceptance does not prove type
correctness, standalone completeness or runnability. Validator identity must
include the formatter binary hash and its embedded Go build version, not
merely the version of a separately installed Go command.

Rust16 remain deferred: trusted configuration and child-module isolation
have not been established for the considered formatter route. This stage
must not invoke Cargo or a compiler as a substitute.

Each new result binds its exact ID, body and prior-stage metadata. Any combined
96-ID summary must replace only the matching deferred Go dispositions,
retain the prior64parser results with provenance, and avoid double counting.
Completeness, mock eligibility, security, runtime and runnability remain
separate. Tool or binary-hash drift must fail explicitly without auto-refresh.

All16Go blocks were parser-accepted; Rust16 remain deferred. The joined
96-ID parser summary is80accepted/16deferred, explicitly reusing the prior64
outcomes rather than rerunning them. Nine focused tests passed, including
valid/invalid input, unresolved imports, non-execution sentinels, prior/source
bindings, unavailable tools and binary/version drift. Real artifact
generation/check passed.

Formatter identity: embedded build version `go1.27.5`, binary SHA-256
`e01b231ddf30e5c47d44b5e8f0e67b42815d6f51ff31a869319fcf0fdba427e4`.
The prior artifact remains bound to SHA-256
`d08959627f0aaf8b0207976c1564c789f078b0dccafe7457bd2c356ba8bcb725`.
Commands: `npm run test:modern-go-syntax` and
`npm run check:modern-go-syntax`. Focused evidence:
`new/test-results/evidence-inventory/validation/pass46-focused-attempt-20261222T134635Z/`.

Integrated validation stopped in an existing artifact-store child-process
SIGKILL test, not the Go parser check. The failed full-chain attempt remains
recorded in `checkpoints.md`; Go parser acceptance is not a claim that this
checkpoint passed project regression. The reviewed local diagnosis reproduced
an IPC-reference/unsettled-await race; a narrow test-fixture repair and one
fresh final validation run were then authorized. Production storage code and
the parser implementation remain unchanged. Original failure and diagnostic
evidence stay separate from the new attempt.

The repaired store-test file passed all15tests. Fresh final validation then
passed:1,448project tests passed, three skipped, zero failed. The Go artifact
check, provenance generation, full validation and post-suite sealed-evidence
check passed without syntax/evidence refresh. All2,012protected tracked paths
matched baseline `605a520c`, excluding only the explicitly reviewed test-fixture
repair and other authorized checkpoint files. Production storage and the
prior syntax snapshot remain unchanged.

Final evidence:
`new/test-results/evidence-inventory/validation/pass46-final-attempt-20261222T141729Z/`.
Focused fixture repair:
`new/test-results/evidence-inventory/validation/pass46-repair-focused-attempt-20261222T141543Z/`.
Earlier failed run and diagnostic trials remain preserved; the original
child exit code was not recorded and is not retrospectively inferred.

## Shell request-construction contract

CP-28-SHELL-READ-CONTRACT-01 targets the32cURL/Bash IDs in this cohort as an
independent static stage. Planned artifact:
`new/sources/shell-read-example-contracts.json`. Implementation and focused
validation and integrated validation passed. No mock execution is authorized.

Read-only review inspected all32exact source bodies and hash bindings.
The two closed template families share three required connection-variable
guards, fixed cURL option/header/auth-placeholder tokens and literal HTTPS
paths/queries. Bash adds strict mode, command substitution and `printf`.
No selected block authored insecure TLS, explicit method or body flags,
extra external commands or file redirection in that review.

These observations do not establish cURL CLI semantics, HTTP method/auth/
TLS behavior, request serialization, schema validity or runnability.
The contract must recognize only the entire frozen template forms, preserve
environment placeholders, bind exact IDs/body hashes and compare each of
the16pairs' command options and URL construction. It is not a general
shell parser and must reject unknown forms rather than execute them.

A preliminary read-only note alleged a `record-host` query difference.
Parent inspection of lines2290–2320 confirmed both forms contain
`ipv4addrs%2Cipv6addrs%2Cname%2Cview`; the allegation was retracted before
implementation. No source defect or correction is claimed.

The earlier `record:a` contract remains separately scoped and unchanged.
No new IDs are added to the source-review union. Future mock eligibility
requires its own reviewed execution/fixture boundary; this static stage
does not approve selected-code execution or promote parser acceptance.

All32contracts match their whole frozen template and object-context metadata.
All16pairs have equal literal URLs, once-decoded ordered queries, required
variables and authored option lists. Five focused tests and real artifact
generation/check passed, including host-field regression, unsafe-template
rejection, source/index/object drift and pair mismatches.

Commands: `npm run test:shell-read-contracts` and
`npm run check:shell-read-contracts`. Focused evidence:
`new/test-results/evidence-inventory/validation/pass47-focused-attempt-20261222T143745Z/`.

Final suite ran once:1,453passed/three skipped/zero failed. Static contract
check, provenance generation, full validation and the post-suite sealed
evidence check passed without refresh. All2,016protected tracked paths matched
baseline `c7f9a3c5`, including the committed SIGKILL fixture, earlier parser/
review stages, source/index and population artifacts. Private inventories/
archives, public evidence and the untracked user master remained unchanged.

Final evidence:
`new/test-results/evidence-inventory/validation/pass47-final-attempt-20261222T145518Z/`.
These checks test the contract implementation and metadata; they do not execute
the selected shell programs or establish real cURL/HTTP behavior.

## Closed-cohort shell CLI-shim mock

CP-28-SHELL-CLI-MOCK-01 is authorized only for the32whole-template-allowlisted
shell blocks after the static contract checkpoint. Planned artifact:
`new/sources/shell-read-cli-mock-validation.json`. Implementation and focused
verification and independent implementation review passed. Integrated
validation passed after the metadata-only correction described below.

This stage may execute the exact retained, hash-bound shell strings with an
absolute trusted Bash, private temporary cwd, replacement environment and a
PATH containing only an owned trusted curl shim. It must validate every
source/template/URL/ID before any subprocess, including version probes.
The shim records arguments and returns fixed synthetic output/status cases;
it invokes no real curl, HTTP, DNS, TLS or SDK. Only synthetic credentials
and a fixed fixture host are supplied.

The security boundary is the reviewed entire-program allowlist plus trusted
runtime/shim code—not a PATH shim or arbitrary-code sandbox. Any unknown
source shape must be rejected before spawning. Owned process groups, output,
time and recording paths must be bounded; all children and temporary captures
must be accounted for before cleanup. No broader execution is authorized.

Six scenarios per ID are planned: success, each of three missing required
variables, simulated exit22 and simulated exit7. Capture exact argument
boundaries/call counts, shell exit/output propagation, trailing-newline
differences and non-execution of injection text in synthetic variables.
The error codes are fixture inputs, not evidence of actual cURL/HTTP behavior.

Results must be labelled **source-executed CLI-shim fixture observations**.
They do not establish cURL CLI semantics, wire authentication/TLS/method,
API compatibility, schema validity, unrestricted safety or live runnability.
Prior non-executing source/parser stages remain unchanged historical evidence.

Focused results: all32IDs passed all six scenarios,192/192 per complete run.
Each run observed96exact-argument shim calls and96zero-call guard cases.
Synthetic interpolation sentinels remained absent; output/exit comparisons
captured direct stdout versus command-substitution newline/error differences.
No real curl, HTTP, TLS, DNS, SDK or appliance request was made.

Seven focused tests passed, including zero-spawn preflight negatives,
closed config/fresh-record controls, injected lifecycle failures and12real
preflight-gated pair cases. Real artifact generation/check each passed;
temporary workspaces were removed. Tools were Bash5.3.20 and Nodev26.15.1.
Commands: `npm run test:shell-cli-mock` and `npm run check:shell-cli-mock`.
Focused evidence:
`new/test-results/evidence-inventory/validation/pass48-focused-attempt-20261222T165911Z/`.

Independent implementation review found no blocker within the approved
32-template scope. The result field `ownedGroupCleanup: true` records child/
stdio closure plus successful owned-group signaling or `ESRCH`; it is not
independent proof that every possible descendant was reaped. The trusted
shim starts no descendants and these fixed templates wait for the shim.
No arbitrary-source or general descendant-reaping guarantee is claimed.

The complete suite passed1,460tests with three skips, but integrated validation
then stopped on a secret-scanner match in a variable-name mapping, not a
credential. The scanner remains unchanged. Parent corrected only object-key
quotation and authorized focused final-code revalidation plus artifact hash
renewal and remaining checks. That failed attempt remains separate; it is not
reclassified as a validation pass.

Final revalidation passed: unchanged secret scanner, seven focused tests,
192/192scenarios per complete artifact run, provenance generation, full
validation and the outstanding sealed-evidence check. The completed suite's
1,460passes/three skips are reused from before the key-quotation-only edit;
the final mock code was directly revalidated, not followed by another full
suite. Only the artifact's script-hash binding changed; outcomes stayed equal.

All2,019protected tracked paths match baseline `29621407`. Old failed and
focused evidence, private inventories/archives, public evidence and untracked
user master remain unchanged. Old/new mock artifacts were preserved with
their hashes. No private workspace remnants remained.

Final evidence:
`new/test-results/evidence-inventory/validation/pass48-metadata-revalidation-attempt-20261222T211645Z/`.
The earlier full-suite/failed-validation attempt remains under
`pass48-final-attempt-20261222T210828Z/` in the same private validation namespace.
