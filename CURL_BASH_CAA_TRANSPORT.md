# cURL and Bash Execution Paths for Owned CAA

Two separately gated WAPI 2.14 invocations against `10.113.21.86` passed:

```text
--run --profile=canary --canary-case=caa --transport=curl
--run --profile=canary --canary-case=caa --transport=bash
```

Each performed 16 requests: two POST201, zero PUTs, then CAA and zone
DELETE200. Exact CAA values, immutable ownership and both disabled-state
readbacks passed.

Independent disposition observations:

| Gate | Runs | Identities absent | Present/unresolved |
| --- | ---: | ---: | --- |
| Initial pre-audit | 25 | 101 | 0/0 |
| cURL post-audit / Bash pre-audit | 26 | 103 | 0/0 |
| Final Bash post-audit | 27 | 105 | 0/0 |

The middle audit was reused only because no writes intervened.
Absence is an observation, not a future, transaction or durability guarantee.

**Both paths use the same cURL HTTP client.** Bash executes the fixed
`exec curl "$@"` wrapper; it is not an independent Bash HTTP implementation.
Exec behavior is structurally established by the wrapper, not an OS-level
PID-equality measurement.
Node performs validation, framing, journals, ownership, sequencing and
recovery. No independent native JSON parser or fully native workflow is claimed.

## Bounded direct subprocess boundary

The new factory launches cURL directly, or Bash which replaces itself with
cURL. No intermediate Node protocol child can leave an HTTP grandchild
behind. The existing native request validator is reused through a thin
export; Python/Go/Rust IPC behavior was not changed.
Both selectors remain closed to the existing two-fixture CAA case.
Dry-run starts neither readiness nor HTTP children.

Readiness requires cURL8.4+ for streaming body-size enforcement; missing or
older tools fail without installation or substitution.
Observed runtimes were cURL8.7.1 and Bash5.3.20.
Readiness and requests use the same filtered environment, with no credentials,
proxy configuration, shell startup files or default cURL config inherited.
`--disable` is first even for version readiness.

URL, credentials and exact JSON payload travel only through quoted stdin
configuration, capped at 16 KiB encoded bytes. Backslashes are escaped before
quotes; arbitrary config/header/URL inputs are not admitted.
HTTP Basic authentication and JSON Content-Type are explicit.
There are no credentials in argv or files.

Each request uses HTTP/1.1, HTTPS only, no proxy, retry0, no redirects,
15-second native total/connect limits and a 1 MiB body limit.
The direct-child parent limit is 17 seconds; closure is awaited before
success/failure or cleanup proceeds.
Response framing requires exactly newline plus three status digits at the
end, independently bounded body bytes and strict UTF-8.
Non-success HTTP status/body remain private; nonzero process exits, signals,
overflow or invalid framing return only the fixed transport error.

Reference syntax is not ownership authority: Node's preceding checks remain
essential. Termination does not undo a write that reached the server.
The [CAA operational limits](OWNED_CAA_CANARY.md) still apply; no DNS query,
CA request, certificate issuance or existing-policy change occurred.

## Verification and preserved failures

- Focused final suite: 2 passing; runner file: 313 passing.
  Full tests, validation and provenance passed.
- Actual loopback captures contained113 requests across all scenarios:
  GET90/POST15/DELETE8/PUT0—not live request totals.
  Each language's healthy case used16 requests/two POSTs/zero PUTs and
  child-first cleanup. Lost POST/DELETE cases retained parent protection
  through recovery without mutation replay or duplicate fixture creation.
- Trickle failures occurred at15,021ms for cURL and15,035ms for Bash,
  before the17-second parent and19-second test limits.
  Native exit code28 is inferred, not directly captured.
- TLS defaults/exception, private auth/config quoting, proxy/config exclusion,
  redirects, non-JSON errors, caps/UTF-8/truncation, active close, busy refusal,
  idempotent close and use-after-close checks passed.
- Initial oversized-credential fixture violated the character bound before
  reaching the encoded-byte check. It was corrected without relaxing limits.
- A metadata-only probe then found exit2 before any TCP/TLS/HTTP receipt.
  Local-only reproduction confirmed invalid `--connect-time`; the documented
  `--connect-timeout` spelling fixed it before live execution.
- Review caught a test-guard race that could mistake close-induced transport
  failure for an expected native failure. Synchronous timeout marking and
  final enforcement now preserve distinct `TEST_CHILD_DEADLINE`; its
  regression passed.
- An evidence-path typo was corrected; both initial logs were preserved under
  the approved ignored directory. No raw config, headers, credentials or
  error bodies were emitted as diagnostics.

The whole historical CLI suffix remains byte-identical to `0d8a1296`:
51521 bytes, SHA-256
`51a0a967d6d1f9b6044761d299d20fbc839ced91378834cdc3a76240eea2e00d`.
No dependency, fixture ceiling, scenario, auditor, store or lock changed.

Public references:
[config stdin/escaping](https://github.com/curl/curl/blob/master/docs/cmdline-opts/config.md),
[retry0](https://github.com/curl/curl/blob/master/docs/cmdline-opts/retry.md),
[streaming size cap](https://github.com/curl/curl/blob/master/docs/cmdline-opts/max-filesize.md),
[connection timeout](https://github.com/curl/curl/blob/master/docs/cmdline-opts/connect-timeout.md).

Ignored evidence under `new/test-results/lab-validation/` includes
`cp-curl-bash-caa-{runtime-docs-proof,offline-independent-proof,
integrated-checks,cli-plans,scope-pre-proof,pre-audit,independent-proof,
closing-checks}.nuon`, `cp-curl-bash-caa-historical-proof.json`,
`cp-curl-caa-invocation.nuon`, `cp-curl-caa-post-audit-bash-pre.nuon`,
`cp-bash-caa-invocation.nuon`, `cp-bash-caa-post-audit.nuon`.
Focused failures, metadata probe, option proof and final evidence are retained
under `new/test-results/live-lab-curl/`.

Active2.13.7 and separate schema/adoption/publication/cutover gates remain.
PowerShell writes remain deferred; six-language write parity, updates,
SDK adoption, DNS nonpublication and CA enforcement are not established.
