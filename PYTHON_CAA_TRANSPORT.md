# Native Python HTTP for the Owned CAA Case

Subsequent [Go integration](GO_CAA_TRANSPORT.md) extracted the shared Node
subprocess/validation boundary while preserving this synchronous Python
factory, native helper and error code. Its expanded regression suite passed
8 tests; the outcome below remains the original Python observation.

One authorized WAPI 2.14 invocation against `10.113.21.86` passed:

```text
--run --profile=canary --canary-case=caa --transport=python
```

All 16 HTTP requests used the isolated Python helper. Two POSTs returned
HTTP201; CAA then zone DELETEs returned HTTP200. No PUT was sent. Exact CAA
values, immutable ownership and both disabled-state readbacks passed.
Independent pre-audit observed 95 identities absent across 22 runs;
post-audit observed 97 absent across 23 runs, zero present or unresolved.

This is **native Python HTTP creation/readback/deletion for this CAA case,
with Node safety orchestration**. It is not a fully native workflow, SDK
adoption, update coverage or six-language write parity.
The [existing CAA source, payload and operational limits](OWNED_CAA_CANARY.md)
still apply; no DNS query, CA request, certificate issuance or existing-policy
change was made. API disabled-state readback does not prove nonpublication.

## Selection and authority

The optional selector is closed to the explicit canary CAA case.
Unknown/duplicate selectors, other cases/profiles/scenarios and combination
with an injected transport reject. Dry-run never creates a child.
Recovery derives case/profile/view from its validated manifest and cannot
POST or PUT. Transport selection is a result marker, not new manifest
authority; historical manifests are not relabeled.
Absent selection retains the default transport and previous output shapes.

Node retains ownership validation, sequencing, journals, persistence,
uncertainty reconciliation, cleanup and writer locking.
The Python factory and helper independently constrain requests to the
existing root/view prerequisites and exact owned zone/CAA routes/payloads.
Reference syntax is defense-in-depth, not ownership authority.
No global caps, dependencies, auditor, artifact store, lock implementation,
read-parity clients or blocked standard/old-Go mutation paths changed.

## One-shot process and failure bounds

Each request uses one fixed `python3 -I -B` child, no shell.
Credentials are passed only in its constructed environment, not argv,
request IPC or artifacts. Username colons and invalid TLS flags reject;
password colons remain valid.

The private protocol permits one bounded JSON request and one exact response
envelope. Request input is capped at 16 KiB; HTTP body at 1 MiB; escaped JSON
output at `6 * 1 MiB + 256`; stderr is separately bounded and never relayed.
Non-JSON HTTP error bodies retain status privately for the existing runner.
Transport failures return fixed code-only errors, not body/exception text.

The helper uses fixed-target HTTPS, verified TLS by default and the existing
target-only exception when explicitly selected. There is no proxy discovery,
redirect following, retry, helper restart or language fallback.
A Unix signal timer bounds the whole HTTP operation at 15 seconds, including
trickling responses. A 17-second parent deadline kills the helper.
The transport waits for child `close` before resolving or rejecting; cleanup
and lock release cannot race a still-running local helper.
This is tested on the current macOS/Unix environment, not a portability claim.

**Terminating a child does not cancel a server-side write.** Existing sticky
uncertainty and parent protection remain necessary for late completion.
Artifact replacement remains per-file atomic, not a transactional pair or
power-loss durability guarantee.

## Verification and repaired findings

- Seven focused native tests passed: actual-child TLS/HTTP, authority,
  malformed/bounded IPC, error handling, redirects, body/truncation limits,
  active-trickle deadline, parent hard kill, synchronized EPIPE, and
  process death before rejection/lock release.
- Actual-child loopback runner tests cover two POSTs/zero PUTs/child-first
  deletion, lost POST/DELETE, explicit late completion, sticky intent,
  parent retention and recovery without replay/duplicate creation.
- Parent caught and fixed a new-run CLI access to an absent recovery
  manifest. A valid locked-action regression now covers that branch.
- Runner file: 304 tests passed. Entire historical CLI suffix remains
  byte-identical to `2ff242d2`: 51521 bytes, SHA-256
  `51a0a967d6d1f9b6044761d299d20fbc839ced91378834cdc3a76240eea2e00d`.
- Full tests passed. Validation initially rejected hardcoded synthetic test
  passwords; only test fixtures changed to the project's generated pattern.
  Focused native tests and secret scan passed afterward; parent regenerated
  provenance and reran validation successfully, reusing unchanged-code tests.
- A lock test initially failed on a temporary-path symlink; only its test
  path was canonicalized. Production lock protections were not relaxed.

Public API references checked before implementation:
[Python http.client](https://docs.python.org/3/library/http.client.html) and
[signal timers](https://docs.python.org/3/library/signal.html#signal.setitimer).
No dependency was installed; stable basic APIs were used.

Ignored evidence under `new/test-results/lab-validation/`:
`cp-python-caa-historical-proof.json`, `cp-python-caa-integrated-checks.nuon`,
`cp-python-caa-reconciled-checks.nuon`, `cp-python-caa-cli-plan.nuon`,
`cp-python-caa-scope-pre-proof.nuon`, `cp-python-caa-pre-audit.nuon`,
`cp-python-caa-invocation.nuon`, `cp-python-caa-post-audit.nuon`,
`cp-python-caa-independent-proof.nuon`, `cp-python-caa-closing-checks.nuon`.
Earlier failure excerpts remain in tool output/integrated evidence; no
separate log file is claimed where one was not produced.

Active2.13.7, preserved history, operational blocks and separate
schema/adoption/publication/cutover approvals remain unchanged.
