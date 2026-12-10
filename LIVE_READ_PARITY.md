# Bounded Six-Language Live Reads

## Additional network-view string-array read

The opt-in `--case networkview-dns-views` adds one bounded GET per language:

```text
/wapi/v2.14/networkview?is_default=true&_max_results=2&_return_fields=is_default,associated_dns_views
```

One authorized batch returned six HTTP200 responses and matching sanitized
summaries: one default network view, Boolean `true`, and a string array with
one entry. Labels, references and raw bodies are not emitted. List contents
are not compared: this proves decoded type/count agreement, not value equality.
No mutations occurred; earlier cleanup evidence was not refreshed.

The preserved 2.14 manual `networkview.html:119–126` documents
`associated_dns_views` as a read-only, non-searchable string array.
Its SHA-256 is
`4e090f834485583a0418a06b0dde214fc91df2364c26eaae42bccd75ac75ec0f`.
The retained schema batch cited below reports primitive `string` and read
support, **not collection cardinality**; the array contract comes from the
manual and its live JSON shape was observed in this batch.

Exactly one row must contain actual Boolean `true` and a present array whose
elements are strings. Only these two fields and ignored optional `_ref` are
admitted. Missing, null, scalar, mixed-type or extra-field responses fail
without fallback. Empty arrays are structurally accepted by the validator,
but live empty/omitted-field semantics remain unproven. Omission would fail
this candidate, not establish server noncompliance.

Python, PowerShell, Go and Rust independently enforce the array guard.
Bash/cURL still share transport and outer Node decoding. No dependency changed.
Offline additions cover 222 harness scenarios and 120 direct native
observations, separately from historical 384/380 and Pass18's 156/76.
Valid empty/single/multiple/Unicode strings and invalid types/shapes are
loopback tests, not appliance value-acceptance claims.
An initial offline Rust worker failed; the lane corrected comma encoding in
its fixed URI and reran successfully. The retained initial log reports only
`worker-failed: rust`, not the underlying assertion; the final exact-route
tests and parent integrated run passed.

Full tests, validation, provenance, scope and closing checks passed.
Ignored evidence under `new/test-results/lab-validation/` uses prefix
`cp-networkview-dns-views-` with suffixes `source-proof`, `integrated-checks`,
`scope-proof`, `live`, `independent-proof` and `closing-checks` (`.nuon`).
Focused logs are `new/test-results/live-read-parity/pass19-*.log`.
Other views/fields, content equivalence, list searches, writes and general
parser equivalence remain outside this proof.

## Additional network-view Boolean read

The opt-in `--case networkview-default` adds one GET per language:

```text
/wapi/v2.14/networkview?is_default=true&_max_results=2&_return_fields=is_default
```

One authorized six-path batch returned six HTTP200 responses with matching
sanitized summaries: exactly one object, `is_default` an actual Boolean `true`.
Names are not requested; references and raw bodies are never emitted.
Only `is_default` and optional ignored `_ref` keys are admitted.
Missing, false, mistyped, extra-field, malformed or multiple-row responses fail
without retry or fallback. Baseline requests and existing cases are unchanged.

Preserved WAPI2.14 `networkview.html:274–293` documents a default network view,
Boolean type, exact equality search and non-writable/non-updatable status.
Manual SHA-256:
`4e090f834485583a0418a06b0dde214fc91df2364c26eaae42bccd75ac75ec0f`.
Retained schema batch
`schema-inventory-1796776919832-9c944c68-3c23-4fcd-807a-78f08a35b401.json`
SHA-256:
`6c163bec210d10abdf391f46b4eae362432a9f7b809f6715bf526ac1d5945f89`
observed schema HTTP200 and `bool`, `r`/`s`, `=` metadata for this field.
That metadata alone does not prove behavior. Lowercase URI `true` was accepted
in this batch; the inspected manual does not specify its literal spelling.

Python, PowerShell, Go and Rust independently guard this response before
emitting private response bytes to the outer validator. PowerShell retains
strict `JsonDocument` parsing/disposal; Rust retains the approved offline parser
pin. Bash/cURL still share cURL transport and Node decoding: this is not six
independent decoders or SDK/generated-example adoption.

Offline additions cover156harness invocations and76direct-native observations,
including rejection, route/auth checks, redaction, TLS, redirect, size and
deadline controls. Historical384harness/380native cases remain separately
counted and passing. Full tests, validation, provenance and scope checks passed.
These are scenario counts, not HTTP request counts.

Ignored evidence under `new/test-results/lab-validation/`:
`cp-networkview-default-source-proof.nuon`,
`cp-networkview-default-integrated-checks.nuon`,
`cp-networkview-default-scope-proof.nuon`,
`cp-networkview-default-live.nuon`,
`cp-networkview-default-independent-proof.nuon`.
Focused lane logs are `new/test-results/live-read-parity/pass18-*.log`.

This pass made no mutations and did not refresh the earlier93identity/21run
cleanup observation. Other network views/fields, false searches, writes and
general parser equivalence remain untested. Fixed-target TLS exception,
operational blocks and active2.13.7 remain unchanged.

## Original root/name-only outcome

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

## Original checks and evidence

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

## Separate view-scalar case

The subsequent opt-in `view-scalar` pass completed six additional HTTP200
GETs, one per language path, against the exact configured view with
`_max_results=2&_return_fields=name,is_default`. All six normalized summaries
matched: one exact view, Boolean `isDefault:true`. This pass did not repeat
the root request, mutate configuration or refresh fixture-disposition audits.
The latest cleanup observation remains ninety identities absent across twenty
runs from the earlier TXT pass, not a new absence observation.

**In the original scalar pass, native clients transported bounded raw response
bytes and the Node harness was the shared JSON decoder/Boolean validator.**
That pass established six request paths, not six native typed JSON decoders.
Bash/cURL still share cURL transport. SDK/generated-example/write/DNS parity
and broad field coverage remain unproven.

Preserved `view.html:789–809` documents `is_default` as a base-object Bool
that cannot be written or updated. Source SHA-256:
`b56a47e428ed33cbb6081ec590db3962e4ee2056a59f3e72c086a62fe76816c9`.
The preserved runtime schema declares Bool with search/read support.
No ACL, forwarder, comment, recursion or other configuration field was requested.

The default no-argument plan and `--run` baseline retain their two original
requests and summaries. Only explicit case selection uses request index2:

```bash
node scripts/live-read-parity/harness.mjs --case view-scalar
```

That command is a zero-appliance-call plan. Actual execution additionally
requires `--run`, secure existing WAPI configuration, version `2.14` and the
applicable target-only TLS setting. No new host selector exists.

The scalar validator requires exactly one configured view, an actual Boolean
(not missing/null/string/number/object/array), and only name/is_default/optional
reference keys. It exposes only the allowlisted normalized summary and Boolean,
never the configured name, reference, raw body or unexpected fields.
Unknown/duplicate CLI flags, cases and request indices fail closed.

Parent full tests, validation, provenance and whitespace checks passed.
The real six-transport loopback matrix covers true/false, missing/mistyped
Boolean, unexpected/private fields, foreign view, exact decoded projection,
authentication, TLS rejection, redirects, caps, deadlines and redaction.
Equivalent encoded commas are compared through decoded query parameters.
Existing root/name-only tests remain. Go/Rust built offline successfully;
the optional rustfmt check was unavailable because that component is absent.
No component was installed.

Additional ignored evidence:

- `cp-live214-view-scalar-source-context.nuon`
- `cp-live214-view-scalar-reconciled-checks.nuon`
- `cp-live214-view-scalar-invocation.nuon`
- `cp-live214-view-scalar-independent-proof.nuon`

## Subsequent native scalar guards

A further pass added index2-only JSON/field guards in **Python, Go, PowerShell
and Rust**. Each parses its own successful bounded response, requires exactly
one object with the configured name, an actual Boolean (false remains valid)
and only name/is_default/optional-reference keys. It rejects the tested invalid
responses before emitting body/status bytes. Successful raw IPC stays unchanged;
the Node validator still checks it independently. Indices0/1 and transport
controls are unchanged. Bash/cURL still use only the shared JSON validator.

The user explicitly approved direct `serde_json = "=1.0.154"` for Rust.
Offline builds passed; a pinned proof establishes that Cargo.lock changed only
the root dependency list, with all registry entries/versions/checksums unchanged.
No downloads or component installations occurred. Python and Go use standard
JSON libraries; PowerShell uses its built-in .NET System.Text.Json parser.

The initial full test run **failed**: PowerShell's first ConvertFrom-Json guard
accepted a truncated array that the shared Node validator would reject.
No live reads occurred before repair. Replacing that parser with JsonDocument
and guaranteed disposal fixed the gap; the negative test was not weakened.
Original failure and hold evidence remain preserved.

The corrected full suite, validation, provenance and whitespace checks passed.
Direct-child loopback cases bypass both `runLanguage()` and `summarize()`:
they count actual stdout bytes even on child failure, requiring nonzero exit
and zero stdout for malformed/truncated data, missing/foreign name, mistyped/
missing flag, extra keys and wrong array/object shape. True/false positives
must exit0 with the original IPC size. These cases exercise the actual four
native programs, not just Node's rejection path.

One subsequent live batch completed six GET200s. Normalized summaries were
equal, `isDefault:true`, and matched the prior shared-only scalar result.
No mutation, new fixture or refreshed cleanup audit was involved.
The additional evidence is **four native scalar guards**, not six independent
decoders, general JSON-parser equivalence, duplicate-key/extension policy
equivalence, SDK/model behavior, DNS behavior or broad field coverage.

Additional ignored evidence:

- `cp-native-scalar-parser-lock-proof.json`
- `cp-native-scalar-reconciled-checks.nuon`: preserved initial test failure.
- `cp-native-scalar-powershell-hold.md`
- `cp-native-scalar-corrected-checks.nuon`
- `cp-native-scalar-invocation.nuon`
- `cp-native-scalar-independent-proof.nuon`

Public parser references checked before implementation:

- [Python JSON library](https://github.com/python/cpython/blob/main/Doc/library/json.rst)
- [Go JSON decoder](https://github.com/golang/go/blob/master/src/encoding/json/decode.go)
- [JsonDocument data access](https://github.com/dotnet/docs/blob/main/docs/standard/serialization/system-text-json/snippets/how-to/csharp/JsonDocumentDataAccess.cs)
- [Exact serde_json 1.0.154](https://github.com/serde-rs/json/blob/v1.0.154/README.md)

## Boolean equality search: matching and empty results

The separate opt-in `view-boolean-search` case performs three serial GETs per
language: exact configured-view scalar anchor, that name AND `is_default=true`,
then that name AND `is_default=false`. All request name/is_default, capped at
two results. The anchor establishes the value; the harness requires one row
for the matching filter and zero for its complement.

The authorized live batch completed **18 GET200s** with identical normalized
sequences across all six paths: counts **[1,1,0]**, anchor `isDefault:true`.
The empty result reports `empty-array`, `exactViewMatched:false` and no
invented Boolean. No mutation, fixture, new dependency or refreshed cleanup
audit was involved.

Local `view.html:796–809` establishes Bool/equality search; `index.html:813–828`
establishes exact matching and AND semantics. The docs inspected do **not**
specify Boolean URI literal spellings. Lowercase `true`/`false` were explicit
candidate probes, now observed accepted for this query on this appliance.
Alternate spellings, an actual false-anchor view, other fields/operators and
general search behavior were not live-tested.

Raw WAPI index source SHA-256:
`5887a3ac0b2528bca839fee5ec1b6ae82d1dec23c2d6d9853c8e69af91a009c0`.
The view source hash remains the one recorded above.

From `new/`, the zero-appliance-call plan is:

```bash
node scripts/live-read-parity/harness.mjs --case view-boolean-search
```

Actual execution additionally requires `--run` and the existing secure
configuration/authorization. The fifteen-second language deadline and body/
transport controls are unchanged. An HTTP error or contradictory sequence
stops without retry, alternate spelling or fallback. A contradiction does not
establish its cause; reads are not a transactional snapshot.

Native guards accept zero/one rows only for filtered indices3/4. Any returned
row must match the configured name and queried Boolean; scalar index2 still
requires exactly one. Four native per-response guards and the shared Node
validator remain distinct from **shared harness** anchor/complement checking.
Bash/cURL remain shared-validator paths.

Full tests/validation/provenance and whitespace/protected-path checks passed.
Loopback tests exercise true and false anchors across all six transports,
exact decoded queries/auth/redaction, HTTP stops at requests1/2/3, ignored/
empty contradictory filters and direct-child filtered rejection before stdout.
The real false-anchor behavior remains loopback evidence only.

Additional ignored evidence:

- `cp-view-boolean-search-source-context.nuon`
- `cp-view-boolean-search-reconciled-checks.nuon`
- `cp-view-boolean-search-invocation.nuon`
- `cp-view-boolean-search-independent-proof.nuon`

## Unsigned TTL and Boolean use-flag readback

The separate `view-cache-ttl` case requests one exact configured view per
language with `_max_results=2` and
`_return_fields=name,max_cache_ttl,use_max_cache_ttl`. It does not include an
is_default filter, repeat root reads or mutate any field.

All **six GET200s** returned equal normalized summaries:
`maxCacheTtl:604800`, `useMaxCacheTtl:false`. These are **API field values**,
not a measured/effective DNS cache TTL or proof of default/inheritance behavior.
The equality to documented defaults does not establish how those values arose.

Preserved `view.html:872–887` documents the unsigned TTL field, Create default
604800 and association with its use flag. Lines1496–1509 document the Bool flag,
Create default False. The manual says both fields are unavailable for search;
preserved runtime metadata declares uint/Bool with `rwu` and unknown search
descriptors. This pass performs no field-search or write test.
The glossary at57–58 defines unsigned32 range0–4294967295.

The view source SHA-256 remains
`b56a47e428ed33cbb6081ec590db3962e4ee2056a59f3e72c086a62fe76816c9`;
glossary SHA-256 is
`58d5737933772056ce36a13bb10e80f34632284772f45060c8eff05957b46d06`.

From `new/`, the zero-appliance-call plan is:

```bash
node scripts/live-read-parity/harness.mjs --case view-cache-ttl
```

Live execution additionally requires `--run` and existing authorized secure
configuration/TLS settings. It makes six GETs, no fixtures or cleanup-audit
refresh. Existing cases, caps, deadlines, dependencies and canary ceiling remain.

Node and the four native JSON guards require exactly one named view, a
decoded finite whole numeric TTL in the uint32 range and an actual Bool flag.
Booleans/strings/null are not treated as TTL integers. Missing fields/empty
results fail without inventing defaults. Only the allowlisted fields and
optional reference are accepted; private names/references remain unpublished.
Bash/cURL continue using shared Node JSON validation.

Full tests, validation, provenance and protected-path checks passed. Real
six-transport loopback cases include 0,604800,4294967295 with both use-flag
values; malformed/missing/mistyped/negative/fractional/overflow values and
unsafe responses fail. Direct four-native cases independently require
rejection before stdout. Numeric boundaries are **loopback evidence**, not
live range-write acceptance; decoded-value checks do not establish raw JSON
number-notation/rounding or general parser equivalence.
The existing 300-second outer test limit and live transport budgets were retained.

Additional ignored evidence:

- `cp-view-cache-ttl-source-context.nuon`
- `cp-view-cache-ttl-reconciled-checks.nuon`
- `cp-view-cache-ttl-invocation.nuon`
- `cp-view-cache-ttl-independent-proof.nuon`

## Test-only isolated parallel matrix

The subsequent throughput cleanup changes only the offline matrix, not
production clients, harness, dependencies, live ordering, limits or appliance
state. Each language worker owns its loopback server/port, fixture state,
generated credentials/view, copied sources and build directory. Scenarios
remain serial within each worker; only independent languages run concurrently.
Readonly TLS fixture material is shared within an exclusively created,
randomly named invocation root under the ignored build area.

The parent verified that all three case-expression definitions match the
baseline after ignoring indentation. Runtime counters confirmed **384 harness
scenario invocations** (64 per language) and **380 native observer cases**
(95 per native language). These are scenario/case counts, **not HTTP request
counts**: a scenario may perform multiple requests or fail before HTTP.
No existing scenario assertion was dropped in the reviewed diff.

All workers settle, including their own server cleanup, before invocation-root
removal. Focused mocked tests cover failure settlement, setup/listen errors,
shutdown order, invocation refusal and sanitized aggregation. Worker failures
publish only allowlisted language identifiers, never raw assertion/rejection
objects that may contain test credentials. Invocation mapping cannot fall
back to production paths; source rewriting is confined to copies.

Full tests, validation, provenance and protected-path checks passed.
No matching invocation workdirs remained afterward. The matrix took
**57.8 seconds**, compared with the earlier observed **122.8 seconds**.
This is not a fresh controlled benchmark or guaranteed CI threshold.
The 300-second outer limit, transport/observer/build deadlines and all
existing rejection checks remain unchanged.

No appliance calls, new fixtures or cleanup audit occurred. Previous live
results remain historical observations, not refreshed field/absence evidence.

Additional ignored evidence:

- `cp-matrix-parallel-baseline.nuon`
- `cp-matrix-parallel-inventory.json`
- `cp-matrix-parallel-case-proof.json`
- `cp-matrix-parallel-workdirs-before.nuon`
- `cp-matrix-parallel-reconciled-checks.nuon`
- `cp-matrix-parallel-cleanup-proof.nuon`
- `cp-matrix-parallel-independent-proof.nuon`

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
