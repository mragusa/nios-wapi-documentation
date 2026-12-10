# Native Go HTTP for the Owned CAA Case

One authorized WAPI 2.14 invocation against `10.113.21.86` passed:

```text
--run --profile=canary --canary-case=caa --transport=go
```

All 16 requests used the offline-built Go helper: two POST201, zero PUTs,
then CAA and zone DELETE200. Exact CAA values, immutable ownership and both
disabled-state readbacks passed. The private build directory was removed.
Independent pre-audit observed 97 identities absent across 23 runs;
post-audit observed 99 absent across 24 runs, zero present or unresolved.

This is **native Go HTTP creation/readback/deletion for this CAA case, with
Node safety orchestration**. It does not adopt the Go SDK, explain or unblock
the historical Go runner, prove updates or establish six-language write
parity. The [CAA payload and operational limits](OWNED_CAA_CANARY.md) remain.
No existing policy, DNS query, CA request or certificate issuance was involved.

## Shared boundary and lifecycle

The existing Python factory remains synchronous at its existing export path.
Only Node context/request validation and bounded one-shot subprocess handling
were extracted into `live-lab-native-transport.mjs`; Python's native helper
and read-parity clients were not changed.
Both native transports remain restricted to the existing closed CAA case.
Default transport behavior and manifest authority are unchanged.

`createGoTransport()` returns `{transport, close}` after one offline build
before any HTTP, inside the CLI writer lock. Dry-run never builds.
The compiler receives a constructed environment without credentials,
ambient Go flags or proxies; module/proxy/checksum/workspace/toolchain
downloads and CGO are disabled. Cache and binary live in a unique private
directory under ignored `new/test-results/live-lab-go/`.
There is no `go run`, installation or fallback binary.

Compiler output is private and capped at 64 KiB, with a 120-second deadline.
On Unix, the isolated compiler process group is terminated on abort or exit,
including descendants with inherited or redirected pipes.
Direct-child closure precedes directory removal. If group signaling fails,
the factory surfaces a fixed error and preserves the directory rather than
risking cleanup while tools may still run.

Runner disposal is in an outer `finally`: journal cleanup and final save
precede awaited helper closure and directory removal, even on exceptions.
Closure is idempotent and rejects later requests.
Removal errors surface; the unchanged writer-lock implementation still
releases its marker when its action rejects. No lock-retention guarantee is
claimed for cleanup failure.

## Native request boundary

The Go helper independently rejects unknown, duplicate and case-mismatched
protocol/payload keys, trailing JSON, null/absent-data confusion, foreign
identities, unexpected projections and unsupported methods.
Credentials stay in its environment, never argv or request IPC.
Node still owns reference identity checks, journals and recovery authority.

The stdlib HTTP implementation uses the fixed HTTPS destination, explicit
proxy exclusion, no redirects, compression or connection reuse, and a
15-second context deadline through body reading. It bounds bodies at 1 MiB
and rejects incomplete or invalid UTF-8 data.
The shared parent preserves its 17-second kill-and-await-close boundary,
private IPC caps and code-only transport errors. No retry or fallback is
introduced. Killing a helper does not prove server-side cancellation.

## Verification

- Focused Go suite: 8 passing; Python/shared regressions: 8 passing;
  runner file: 307 passing. Go formatting check was empty.
- Actual Go children exercised TLS defaults/exception, proxy exclusion,
  redirects, private non-JSON statuses, body/UTF-8/truncation bounds,
  active-trickle deadline, exact payloads and lost POST/DELETE with late
  completion. Node retained unresolved intent and parent protection through
  recovery, without POST/PUT replay or duplicate creation.
- Build/disposal tests cover missing/failing compiler, timeout/overflow,
  private environment, one build, use-after-close, disposal failure and
  descendants with both pipe configurations. Shared IPC failure tests remain.
- Review caught an unknown-key substring check accepting `protocol|mode`;
  exact membership and three direct-native regression cases now reject it.
  Review also caught direct-PID-only compiler termination; process-group
  termination and descendant tests repaired that gap before any live call.
- Full tests, validation, provenance and closing checks passed.
  The entire historical CLI suffix remains unchanged against `9edde7db`:
  51521 bytes, SHA-256
  `51a0a967d6d1f9b6044761d299d20fbc839ced91378834cdc3a76240eea2e00d`.

Public APIs were checked against
[Go net/http](https://pkg.go.dev/net/http) before implementation.
No dependency was added. Unix process-group behavior was tested in this
macOS environment, not asserted portable to every platform.

Ignored evidence under `new/test-results/lab-validation/` uses prefix
`cp-go-caa-`: `historical-proof.json`, and `integrated-checks`, `cli-plan`,
`scope-pre-proof`, `pre-audit`, `invocation`, `post-audit`,
`independent-proof`, `closing-checks` (`.nuon`).
Focused Go logs under `new/test-results/live-lab-go/` preserve the initial
dependency failure, pre-review run, process-group diagnostics and final run.

Active2.13.7, operational blocks and separate schema/adoption/publication/
cutover approvals remain unchanged. No DNS nonpublication or CA enforcement
was tested.
