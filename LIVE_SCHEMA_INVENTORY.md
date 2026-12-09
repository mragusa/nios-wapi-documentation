# Capped WAPI 2.14 Schema Inventory

## Accounted coverage

The authorized schema-only inventory against `10.113.21.86` accounts for all
280 names from the saved root inventory:

| Disposition | Object names |
| --- | ---: |
| Schema GET returned HTTP 200 and passed metadata validation | 263 |
| Schema GET failed: `request`, HTTP 400 | 1 |
| Explicit threat-protection/restart blocks, not queried | 16 |
| Total accounted root names | 280 |

This is complete **disposition accounting**, not an all-passed API test or
complete behavioral/field coverage. The cohort made 264 distinct schema GET
attempts in ten capped invocations. The earlier five-object pilot is separate
evidence and must not be added as five new distinct objects.

No object-configuration data, function calls, mutation, delivery or restart
was requested. Schema responses may transiently contain defaults and
descriptions; these were discarded by projection, not retained. The explicit
`.86`-only TLS exception was used; trusted TLS remains unresolved.

## Field metadata observations

Across the 263 observed schemas:

| Measurement | Count |
| --- | ---: |
| Top-level object-field entries | 5,153 |
| Type descriptors retained as unknown | 879 |
| Supports descriptors retained as unknown | 6 |
| Search descriptors retained as unknown | 3,797 |
| Enum declarations retained as count plus ordered-value hash | 369 |

Each object/field pair is counted separately; these are not 5,153 globally
unique names or independent acceptance tests. Nested fields, function inputs,
defaults and complete semantic type relationships are outside this projection.
Absent or unrecognized descriptors remain **unknown**, not inferred lack of
support. Enum values are not published by the broad inventory.

The five-object [endpoint pilot](ENDPOINT_SCHEMA_LAB_REVIEW.md) separately
records specific non-secret log-level declarations. No active WAPI 2.13.7
correction approval, SDK adoption, field-value acceptance or endpoint delivery
is established by either report.

## Preserved failure and continuation

The offset-200 invocation stopped after eighteen successful observations and
the `request` failure at sorted eligible index 218. Its exit status remains 1
and its original report remains blocked.

The preserved local source
`current/10.113.21.86/wapidoc/objects/request.html:54–57` describes `request`
as a POST-only handler without URI arguments. It is not a conventional
readable object. This supports a documented interface limitation but does
not diagnose the specific HTTP 400 response; its body was not retained.

After that review, new invocations started at offsets 219 and 251 and
observed the remaining 45 schemas. No unchanged retry, POST fallback,
permission change or object-data query was used to bypass the failure.
`request` remains unresolved/unavailable for this schema-GET contract.

## Runner safeguards

`new/scripts/live-schema-inventory.mjs`:

- Pins the entire sanitized root-inventory artifact SHA-256:
  `82e5b96bcdf9bbd2ef659db96394772132ada9ff57f7e91f0f0aedf9fc13b998`.
- Validates every inventory entry before selecting a batch, fixes `.86` and
  WAPI 2.14, and independently denies threat-protection/restart names.
- Defaults to dry-run; explicit `--run`, offset and limit select from that
  immutable sorted cohort, not caller-provided routes.
- Caps each invocation at 32 serial requests, fifteen seconds and one MiB
  per response. Sends only fixed schema GETs, without redirects or retries.
- Stops at the first HTTP/transport/JSON/metadata error and preserves partial
  completion. It never issues a fallback mutation or data read.
- Persists allowlisted names/type/support/search descriptors and enum hashes,
  not arbitrary source strings, bodies, defaults or configuration values.
- Reserves an exclusive mode-0600 report before requests, without replacing
  historical sources, root inventory or other evidence.

From `new/`:

```bash
npm run live:schema:inventory -- --offset 0 --limit 8
node --test scripts/live-schema-inventory.test.mjs
```

The first command is an offline plan. Live execution requires explicit
authorization, secure environment configuration and `--run`.

## Verification

Full tests passed. Twelve portable focused tests cover closed routing,
inventory seal and structural validation, blocked-name exclusions, caps,
redaction, partial failures and response bounds. Synthetic inventory is
re-sealed only inside a closed test-module copy; production exposes no
seal-override option. Tests do not depend on ignored live artifacts.

Validation initially flagged a malformed fake-password test literal. It was
replaced with a generated fixture plus newline, preserving the error case
without a scanner exception. Twelve affected tests and full validation then
passed; provenance was regenerated. Parent independently verified complete
ordered cohort coverage, exclusions, counts and the sole failure.

Ignored evidence under `new/test-results/lab-validation/`:

- `schema-inventory-*.json`: ten immutable batch reports.
- `cp-live214-schema-inventory-reconciled-checks.nuon`
- `cp-live214-schema-inventory-fixture-followup.nuon`
- `cp-live214-schema-inventory-first-batch.nuon`
- `cp-live214-schema-inventory-remaining-batches.nuon`
- `cp-live214-schema-inventory-resumed-batches.nuon`
- `cp-live214-schema-inventory-partial-proof.json`
- `cp-live214-schema-inventory-complete-proof.json`

Broad write behavior, nested/function metadata, unknown descriptors, trusted
TLS, six-language field/SDK parity and controlled-receiver effects remain open.
