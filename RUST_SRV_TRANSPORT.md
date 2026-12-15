# Native Rust SRV transport

## Scope

Pass 28 extends the existing Rust HTTP helper to the same three-fixture SRV
case exercised through Node, Python, and Go: a disabled owned zone, an A target,
and `_wapi._tcp.service.<owned-zone>`. The sole PUT changes port 8443 to 9443.
Target, priority 10, weight 20, and ownership comments stay fixed. Only the
zone payload has `disable: true`.

Node retains journaling, locking, ownership checks, reference verification,
parent protection, and recovery authority. Rust independently validates the
private request before issuing HTTP. The shared validator, whole-helper
watchdog, direct installed toolchain paths, offline build, and process-group
disposal remain unchanged. No dependency or lockfile change is authorized
by this pass.

Absent and explicit CAA contexts retain their protocol-1 wire bytes. Only
SRV emits `canaryCase`. The Rust envelope rejects unknown, null, or duplicate
case fields. Typed payloads reject extra fields and noninteger numeric
substitutes. The closed SRV allowlist admits exact zone/A/SRV payloads and
projections, including both base and TTL-expanded A-reference reads.
PUT requires run mode, an SRV reference, an empty query, and exactly
`{"port":9443}`. Recovery permits neither POST nor PUT.

## Focused offline evidence

The compiled Rust-child suite passed 7/7 on its first run:

- Default and explicit CAA wire compatibility and explicit SRV context.
- Twenty-one invalid requests checked by both validators and fourteen raw
  native-input cases, with zero HTTP connections in that rejection matrix.
- Direct native acceptance of both A-reference projections.
- Healthy three-create, port-only PUT, reverse-cleanup flow.
- Changed-reference verification and foreign-reference parent protection.
- Known-view recovery subsets with zero through three identities, no
  POST/PUT, and exact DELETE counts.
- Lost POST/PUT/DELETE responses, no replay, and sticky uncertainty protecting
  the real nested parent through recovery.
- Unmaskable outer deadlines that await closure.

Logs and uniquely named evidence are retained under
`new/test-results/live-lab-rust-srv/`. Selector and runner checks also passed.
The formatter was initially unavailable; no agent installation was attempted.
The user subsequently installed it. A direct check found line-wrapping
differences. Formatting applied those wraps and one optional trailing comma.
Parent review accepted that syntax-equivalent comma after a strict token
identity check failed. The direct formatter check and all 16 old/new Rust
transport tests then passed, followed by regenerated provenance, validation,
secrets, and whitespace checks.

## Live observation

The original integrated run passed with 1,286 passes and three skips;
provenance, validation, secrets, and whitespace checks passed. Cargo manifests
and lockfiles are byte-identical, all 132 registry identities are unchanged,
and the separate read crate and historical test suffix are unchanged.
Authority review found no blocker.

A fresh GET-only audit observed 111 identities absent across 29 runs, with
zero present or unresolved entries. One
`--run --profile=canary --canary-case=srv --transport=rust` invocation then
passed in 26 requests: three POST201, one PUT200, and three DELETE200.
Cleanup passed in SRV/A/zone order. The independent post-audit observed all
114 identities absent across 30 runs, with zero present or unresolved entries.
This is a fresh observation, not a whole-appliance or future absence guarantee.

Owned runner readback assertions passed for the original and updated ports,
fixed target/priority/weight/comments, and disabled parent. Persisted evidence
contains sanitized operation metadata and recovery authority, not raw HTTP
request/response captures.

Local evidence:

- `new/test-results/pass28-preaudit.json`
- `new/test-results/pass28-rust-srv-live.json`
- `new/test-results/pass28-postaudit.json`
- The new recovery journal under `new/test-results/live-lab/`
- `new/test-results/pass28-final-checks/attempt-20261215T183901-35306/`
- `new/test-results/pass28-format/attempt-20261215T184336-60615/`

The strict-proof failure and original formatter input remain preserved in
`new/test-results/pass28-format/attempt-20261215T184238-60527/`.
Independent saved-evidence review confirmed the new three-entry journal,
counts, statuses, and cleanup order. No factory-owned `build-*` directories
remain. An existing `target/` directory was preserved; its ownership is not
established by its earlier timestamp.

## Limits

The auditor's 32-manifest admission limit remains unchanged; 30 runs are now
recorded. No fixture ceiling or request cap was increased.

cURL and Bash remain CAA-only; PowerShell writes remain deferred.
This is not SDK adoption, a fully native workflow, arbitrary-field or general
SRV CRUD coverage, multilingual update parity, DNS resolution, service
selection, or proof of nonpublication.
