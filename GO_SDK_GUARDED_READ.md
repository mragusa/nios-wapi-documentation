# Guarded Go SDK Live Read

## Outcome and evidence class

One exact-view GET against `10.113.21.86`, WAPI 2.14, completed with HTTP 200
using the pinned `infoblox-go-client/v2` v2.12.0 constructor, request builder,
`GetObject` method and JSON decoding.

**The HTTP requestor is a supported custom bounded implementation, not the
stock `WapiHttpRequestor`.** The response came from the appliance, not a canned
fixture. This is a live SDK-method integration proof, not stock-transport
validation, SDK adoption, generated-example execution or a diagnosis of the
older Go live failure.

| Observation | Result |
| --- | --- |
| Requestor initialization | 1 |
| Requestor sends during SDK construction | 0 |
| SDK logical requestor attempts | 1 |
| `http.Client.Do` attempts | 1 |
| HTTP status | 200 |
| Decoded exact configured views | 1 |
| Blocked follow-up attempts in successful run | 0 |
| Mutations, login or logout | 0 |

The emitted `constructorCalls` field means requestor sends **during**
construction, not the number of `NewConnector` invocations. `NewConnector`
was invoked. Likewise, `networkRequests` counts `client.Do` attempts, not
packets or independently captured wire requests; TLS failures may reach no
HTTP handler despite such an attempt.

Parent independently matched the normalized route, method, query, status,
configured version and decoded count against the earlier native-Go view
result. Configured view names, references and credentials were not published.

## Why not the stock requestor

Exact cached v2.12.0 source, verified against the existing module checksum,
establishes these constraints in `connector.go`:

- Lines 114–116: private HTTP client, with no supported client setter.
- Lines 157–165 and 211–229: error and success bodies use unbounded `ReadAll`;
  the error path embeds response text in its error.
- Lines 182–208: environment/configured proxy and default redirect behavior.
- Lines 366–388: request errors may trigger another dispatch using Grid Master
  proxy query state.
- Lines 408–445: empty results may trigger further GET attempts.
- Lines 483–493: `Logout` sends a CREATE request; it was not called.

Checking a stock response size after it has been read is not a body cap.
Instead, the new requestor uses the SDK's public injection interface while
retaining the real SDK method and builder. The exact cached source was
sufficient; no clone, dependency download, fork or module-cache edit occurred.
Public Context7 documentation fell back to current master, so it was not used
as authority for these pinned-version implementation facts.

SDK module sum:
`h1:t45Mig7EI/+Syve3nv/cMQB+u6HWLOro0k+Lw7d+kLQ=`.

## Execution envelope

- Fixed HTTPS `.86:443`, WAPI 2.14, exact `/wapi/v2.14/view`.
- Two authored query conditions: configured `name` and `_max_results=2`;
  the SDK builder adds `_return_fields=name`, making exactly three keys.
- Exact GET, empty body and SDK-built Basic authentication checked before HTTP.
- One permitted `client.Do`; SDK retry/empty-array fallback attempts are counted
  separately and rejected before additional HTTP. No `_proxy_search` fallback.
- Fifteen-second HTTP timeout, one-MiB body limit, 64-KiB header limit,
  proxies/redirects/connection reuse/compression disabled.
- Target-only TLS exception explicit; verification defaults on. Stock SDK
  TLS behavior is not inferred from this custom client's behavior.
- Wrapper runtime child capped at twenty seconds; strict success/failure JSON
  projections discard raw SDK errors, headers, bodies and private view values.
- SDK standard logging suppressed because decode errors can log raw bodies.

The wrapper verifies the four historical fixture hashes and unchanged module
pin before/after execution. It compiles and tests offline without WAPI
credentials before launching the runtime child. Build output remains ignored,
outside the scripts/provenance source tree.

## Verification and reproduction

Full tests and validation passed. Seven Node tests cover pins, safe subprocess
environments, target/version gates, output schemas and redaction. Four Go tests
include eight real loopback HTTPS response cases, TLS rejection, configuration
guards and at-most-one dispatch despite SDK retries.

The race detector initially found a test-server counter read/write race in
the timeout case. An atomic counter and completion check fixed the test without
changing request guards. Timeout observations permit zero actual handler
requests, but never more than one. The race-enabled suite then passed.
The original failure log remains preserved.

From `new/`:

```bash
npm run test:go-sdk-live-read
npm run live:go-sdk-read
```

The default live-helper command performs module verification, loopback tests
and compilation, with **zero appliance calls**, not zero loopback traffic.
An actual appliance read requires explicit `--run`, existing secure credentials,
`WAPI_HOST=10.113.21.86` and absent-or-`2.14` version. It uses the existing
`WAPI_LAB_VIEW` setting. No new view-variable alias or target selector exists.

Ignored evidence under `new/test-results/lab-validation/`:

- `cp-live214-sdk-view-race-check.nuon`: initial test-only race failure.
- `cp-live214-sdk-view-reconciled-checks.nuon`: passing race/full/offline checks.
- `cp-live214-sdk-guarded-view-invocation.nuon`: sanitized successful invocation.
- `cp-live214-sdk-guarded-view-independent-proof.nuon`: normalized comparison.

Historical builder-only and synthetic-method proofs remain byte-identical and
separate. The old live validator and its unresolved failure were not modified
or rerun. Standard-profile mutations, stock requestor, Java adoption, broader
SDK/model behavior, trusted TLS and receiver-dependent effects remain open or
separately gated.
