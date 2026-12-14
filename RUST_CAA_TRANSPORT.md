# Native Rust HTTP for the Owned CAA Case

One authorized WAPI 2.14 invocation against `10.113.21.86` passed:

```text
--run --profile=canary --canary-case=caa --transport=rust
```

All 16 requests used the offline-built Rust helper: two POST201, zero PUTs,
then CAA and zone DELETE200. Exact CAA values, immutable ownership and both
disabled-state readbacks passed. Its private build directory was removed.
Independent pre-audit observed 99 identities absent across 24 runs;
post-audit observed 101 absent across 25 runs, zero present or unresolved.

This is **native Rust HTTP creation/readback/deletion for this CAA case,
with Node safety orchestration**. It is not a fully native workflow, SDK
adoption, update coverage or six-language write parity.
The [CAA payload and operational limits](OWNED_CAA_CANARY.md) still apply.
No DNS query, CA request, certificate issuance or existing-policy change
was involved. [PowerShell writes remain deferred](POWERSHELL_CAA_DEFERRED.md).

## Approved dependencies and strict protocol

The user explicitly approved direct
`serde = { version = "=1.0.229", features = ["derive"] }` for this new helper,
using only offline-cached dependencies and preserving registry versions and
checksums. This is not approval for other dependencies or feature changes.
The independent `live-lab-rust` crate is non-publishable and also pins:

- `reqwest = "=0.12.28"`, default features disabled, `blocking,rustls-tls`.
- `serde_json = "=1.0.154"`.

Parent comparison confirmed all **132 registry package identities**, including
name, version, source and checksum, match the existing read crate.
Only the new root/direct-Serde relationship and required Serde derive edge
changed; non-Serde registry metadata remained identical.
The existing read crate and its lockfile were not edited.
Missing cache data, lock changes or unavailable toolchain would stop the build;
there is no download, installer, dependency upgrade or fallback binary.

Typed Serde envelope and payload structs reject unknown, duplicate and
case-mismatched fields directly from bounded input bytes. Missing `data`
is distinct from present `null`. Actual tests cover duplicate fields through
the untagged Zone/CAA payload enum, not just top-level parsing.
The helper independently checks exact owned routes, query keys, projections
and disabled payloads. It cannot PUT; recovery cannot POST.
Node retains ownership, journals, locking and recovery authority.

## HTTP and build bounds

The pinned client explicitly selects no proxy, no redirects and
[`retry::never()`](https://docs.rs/reqwest/0.12.28/reqwest/retry/fn.never.html).
Each helper performs one request with a fresh HTTP/1 client, no idle reuse,
bounded response bytes and strict UTF-8. Credentials enter only its filtered
environment, not argv, request IPC or artifacts.

An offline Cargo build runs once before HTTP, under the writer lock, using
already-installed direct Cargo/rustc paths rather than a rustup launcher.
The constructed compiler environment excludes credentials and ambient
compiler flags/wrappers. The fixed manifest uses `--offline --locked --quiet`
and a unique private target directory.
Compiler time/output bounds and Unix process-group termination mirror the
reviewed Go lifecycle. Disposal is awaited after journal cleanup/final save;
errors surface, and signaling failures preserve the directory.
The unchanged writer lock releases its marker when its action rejects.

## Deadline counterexample and repair

The original configured client timeout did **not** bound the measured
streaming response: an active trickle remained alive at 19,003 ms after one
request and 188 emitted response bytes. An outer diagnostic kill was required.
The exact underlying timeout mechanism was not established.
The test harness also lacked an outer child deadline, causing its suite to
stall. Those failures were preserved, not relabeled as passes.

A small fallible stdlib watchdog now captures a 15-second deadline before
client construction and silently exits the one-shot helper at expiry.
Normal completion does not join the watchdog. Exit skips Rust destructors;
there is no journal inside the helper, and OS/process closure plus Node's
existing uncertainty handling remain essential. Server-side cancellation is
not guaranteed.
The existing 17-second parent fallback remains unchanged.

The repaired test harness has a 19-second outer guard that kills and awaits
child closure, then rejects with distinct `TEST_CHILD_DEADLINE`.
That error cannot satisfy an expected native transport failure.
Fixture-owned sockets are destroyed and server shutdown is bounded.
The final raw trickle result was **15,034 ms, exit1, no signal, empty output**:
the native watchdog, not the test guard, ended the request.

## Verification

- Native unit tests: 3 passing; native transport file: 9 passing.
- Runner file: 310 passing; full tests, validation and provenance passed.
- Healthy and lost POST/DELETE tests used actual Rust children.
  Each run sent two POSTs and zero PUTs. Lost DELETE was not replayed;
  unresolved intent protected the parent through recovery without POST/PUT
  replay or duplicate fixture creation.
- Build/disposal tests cover offline environment, missing toolchain,
  initialization failure, compiler failures/timeout/overflow/descendants,
  signaling failure, active closure and disposal ordering.
- Registry freeze, Cargo.lock before/after equality and installed rustfmt
  checks passed. No tool or dependency installation occurred.
- The entire historical CLI suffix remains unchanged against `55859607`:
  51521 bytes, SHA-256
  `51a0a967d6d1f9b6044761d299d20fbc839ced91378834cdc3a76240eea2e00d`.

Ignored evidence under `new/test-results/lab-validation/` uses prefix
`cp-rust-caa-`: `approval-docs-proof`, `independent-lock-proof`,
`integrated-checks`, `cli-plan`, `scope-pre-proof`, `pre-audit`, `invocation`,
`post-audit`, `independent-proof`, `closing-checks` (`.nuon`) and
`historical-proof.json`.
`new/test-results/live-lab-rust/` retains unit/format/lock proofs, the failed
bounded probe, interrupted suite and historical fixture, final native-suite
log, `trickle-deadline.json` and wire-count summaries.
Historical failed fixtures are not live build artifacts.

Active2.13.7, operational blocks and separate schema/adoption/publication/
cutover approvals remain unchanged. No DNS nonpublication or CA enforcement
was tested.
