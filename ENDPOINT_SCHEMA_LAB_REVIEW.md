# Notification and Endpoint Schema Lab Review

## Scope

Five authorized schema-metadata GETs against `10.113.21.86`, WAPI 2.14,
completed with HTTP 200. No endpoint configuration data, credentials,
connectivity, delivery or mutation was requested.
The target-only TLS exception remains explicit; trusted TLS is unresolved.

All requests used the exact object ID with
`?_schema=1&_schema_version=2`, serially, with existing bounded transport
(fifteen seconds and one MiB per response). The batch stopped on transport,
HTTP, JSON or schema-shape errors; none occurred.

| Object | Top-level field names observed | `log_level` metadata |
| --- | ---: | --- |
| `notification:rest:endpoint` | 23 | Present |
| `notification:rest:template` | 11 | Absent from returned top-level fields |
| `notification:rule` | 20 | Absent from returned top-level fields |
| `syslog:endpoint` | 13 | Present |
| `dxl:endpoint` | 22 | Present |

The total is 89 top-level field-name observations across five schemas,
not 89 independently tested behaviors or complete nested-field coverage.

## Log-level observations

All three endpoint schemas return:

- Type metadata: `["enum"]`.
- Supports metadata: `rwus`.
- Search metadata: `=`.
- Ordered enum values: `ERROR`, `WARNING`, `INFO`, `DEBUG`.

Neither `REST` nor `DXL` appears in these returned enum arrays. These are
WAPI 2.14 schema declarations, **not** server write-acceptance, emitted-value,
permission, default-application or delivery results.
No live `log_level` default was captured by this projection.

The source-oriented active WAPI 2.13.7 proposal retains
`DEBUG`, `ERROR`, `INFO`, `WARNING` in manual order. Vocabulary membership
matches this separate 2.14 metadata observation, but ordering differs.
Do not replace the preserved source order or infer 2.13.7 runtime behavior.
The [pending exact proposal](ENDPOINT_LOG_LEVEL_ENUM_PROPOSAL.md) remains
unapproved; broad lab-testing permission does not approve schema corrections.

## Evidence and exclusions

The invocation exited 0, five completed GETs, zero mutations.
Only sanitized metadata projection was persisted; raw bodies, defaults,
descriptions, headers and object configuration values were not retained.
Ignored report:
`new/test-results/lab-validation/cp-live214-notification-schema-batch.json`.

All five names were present in root inventory, preserved local pages and
pinned official sources. This does not clear outbound behavior: controlled
receiver addresses, protocols, ports and effects are still required before
connectivity or delivery testing.

Threat-protection/restarts, existing-configuration changes, active-schema
corrections, publication and 2.14 cutover remain excluded or separately gated.
Broader metadata inventory is a subsequent capped read-only batch, not an
extension of this five-request result.
