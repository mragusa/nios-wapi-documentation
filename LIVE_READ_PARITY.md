# Bounded Six-Language Live Reads

## Outcome

All twelve authorized reads against `10.113.21.86`, WAPI 2.14, completed with
HTTP 200. Independent comparison found identical normalized summaries across
the six language paths:

| Language path | Root-schema GET | Exact-view GET | Transport |
| --- | --- | --- | --- |
| cURL | 280 supported objects | One matching view | cURL |
| Bash | 280 supported objects | One matching view | Shell wrapper around cURL |
| Python | 280 supported objects | One matching view | Standard-library urllib |
| PowerShell | 280 supported objects | One matching view | .NET HttpClient |
| Go | 280 supported objects | One matching view | net/http, not Infoblox SDK |
| Rust | 280 supported objects | One matching view | reqwest 0.12.28, not Infoblox SDK |

Bash/cURL share a transport; six language paths are not six independent
HTTP implementations. No mutation, delivery, blocked-object probe or restart
ran. The existing target-only TLS exception was used; trusted TLS remains
unresolved.

This establishes authenticated, shape-checked reads by these custom clients
for these two routes. It does not establish general behavioral parity,
SDK adoption, generated-example execution, all-object/field coverage or
resolution of the older SDK transport failure.

## Fixed operating envelope

- Fixed HTTPS target and WAPI 2.14; no production host selector.
- Root route: `/wapi/v2.14/?_schema=1&_schema_version=2`.
- View route: `/wapi/v2.14/view`, exact configured name, `_max_results=2`,
  `_return_fields=name`. View names and references are not published.
- Two serial requests per language; languages run serially and stop at the
  first failure. Both requests share a maximum fifteen-second language budget.
- One-MiB body limit, redirects/proxies/retries disabled, no mutation method.
- Credentials use child environment or cURL stdin, never argv or source.
  Raw bodies travel only through bounded private child pipes and are discarded
  after validation; child errors/stderr are not copied into public summaries.
- Compile Go/Rust offline before any appliance request; missing runtimes or
  cached dependencies block the batch, without substituting another language.
- Build output lives under ignored `new/test-results/live-read-parity/`,
  outside the recursively hashed scripts tree.

The harness accepts process-scoped `WAPI_VERSION=2.14` without the `v` prefix.
The older lab runner uses `v2.14`; these interfaces are intentionally explicit.
Only `WAPI_ALLOW_INSECURE_TLS=1` enables the recorded fixed-target exception.
Verification remains enabled by default.

## Checks and evidence

Full `npm test` passed, including seven new tests: six harness tests and a
matrix exercising all six real clients against an ephemeral self-signed
loopback HTTPS server. Copied test sources replace the fixed target only
inside that closed test harness; production exposes no alternate routing.

The matrix verifies authentication and exact routes, strict-TLS rejection,
scoped test exceptions, redirect refusal, oversized/invalid bodies, wrong
version/view, deadline enforcement and sanitized failures. Offline Go/Rust
builds and dry-run passed.

Initial validation flagged a hardcoded fake test password. It was replaced
with an in-memory generated fixture, not a scanner exemption. Six affected
harness tests and full validation then passed; the unchanged native-loopback
evidence remains valid. Provenance was regenerated after the fixture edit.
The oracle cleared this bounded read-only pass; parent executed and compared
the actual appliance results.

From `new/`:

```bash
npm run test:live-read-parity
npm run live:read-parity
```

The second command is an offline plan by default. Live execution requires
explicit `--run`, secure WAPI environment configuration and applicable
authorization/TLS settings.

Ignored evidence under `new/test-results/lab-validation/`:

- `cp-live214-read-parity-reconciled-checks.nuon`
- `cp-live214-read-parity-fixture-followup.nuon`
- `cp-live214-six-language-read-parity.nuon`
- `cp-live214-six-language-read-parity-proof.nuon`

## Public API verification

Parent Context7 queries checked the Python, .NET, Go, cURL and reqwest API
patterns. The specialist could not discover Context7 in its own tool catalog;
parent-supplied evidence closed that gap rather than assuming unavailable docs.
The reqwest version query fell back to latest docs, so exact 0.12.28 vendor
documentation was fetched separately; latest-only changes were not adopted.

- [Python urllib handlers](https://github.com/python/cpython/blob/main/Doc/library/urllib.request.rst)
- [.NET streaming HTTP responses](https://github.com/dotnet/docs/blob/main/docs/fundamentals/networking/http/httpclient-migrate-from-httpwebrequest.md)
- [Go client timeout and redirect implementation](https://github.com/golang/go/blob/master/src/net/http/client.go)
- [cURL manual and stdin configuration](https://github.com/curl/curl/blob/master/docs/MANUAL.md)
- [Exact reqwest 0.12.28 blocking builder](https://docs.rs/reqwest/0.12.28/reqwest/blocking/struct.ClientBuilder.html)
- [Exact reqwest 0.12.28 retry policy](https://docs.rs/reqwest/0.12.28/reqwest/retry/index.html)

These public references support API usage, not corporate policy or appliance
behavior. Actual compilation and loopback/live observations provide separate
evidence.
