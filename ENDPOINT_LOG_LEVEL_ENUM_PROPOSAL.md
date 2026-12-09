# Endpoint Log-Level Enum Proposal

## Decision status

**Pending separate approval. Nothing applied.**

Following the [source-context review](ENDPOINT_LOG_LEVEL_CONTEXT_REVIEW.md),
this proposes nine existing `log_level` enum replacements in active WAPI
2.13.7. Two independent groups preserve endpoint identity:

| Group | Objects | Existing contexts / nodes | Remove only |
| --- | --- | --- | --- |
| `rest-labeled` | `notification:rest:endpoint`, `syslog:endpoint` | Create, Response, Update / 6 | `REST` |
| `dxl` | `dxl:endpoint` | Create, Response, Update / 3 | `DXL` |

Both retain `DEBUG`, `ERROR`, `INFO`, `WARNING` in source order. The group
name describes the schema-only label, not syslog's protocol or behavior.
Approval of one group cannot authorize another.

The [exact pending artifact](new/sources/wapi-2.13.7.endpoint-log-level-enum-proposal.json)
enumerates full before/after definitions and source bindings. It is neither
an approval nor an apply mechanism. Existing status/action approvals do not
cover this family.

## Scope and caveats

Targets are existing `#/components/schemas/{stem}{context}/properties/log_level`
nodes for:

- `NotificationRestEndpoint{Create,Response,Update}`
- `SyslogEndpoint{Create,Response,Update}`
- `DxlEndpoint{Create,Response,Update}`

Only the enum arrays would change. Every node remains a string, retaining
its exact description and all non-enum metadata. Syslog's description says
“notification REST endpoint” in the preserved source; it is not corrected
or interpreted as a valid-value declaration.

All three source lists match the strict profile. They document default
`WARNING`, equality search and String / N / N / N / = Fields List flags.
Object-level global-search, Scheduling, CSV-export and Cloud Platform
management restrictions remain distinct and unchanged.

Removing an extra label restricts request validation, response validation and
generated client types. Source evidence supports a correction proposal, not
proof that appliances never accept or emit `REST`/`DXL`. No safe-write,
runtime-readability, default-application or delivery guarantee is inferred.

Preserve every path, operation reference, required list, default, search
control and neighboring field. Prior approvals, date repairs, original
unapproved selectors, historical evidence and isolated 2.14 stay excluded.
No endpoint configuration, connection, logging change, notification/delivery
test, registry operation, restart, publication, cutover or push is authorized.

## Verification boundary

Pending proof pins complete current contract SHA-256:
`d04e1d95b2a49f525b8a4b23e911c1a316eb863257385d787d7149250d54765f`.
The context review records all three page hashes and exact source locations.
Strict raw Type-body SHA-256:
`2ba1aa36994d1cc55280ef4e8b9668162e3f9eee9bbcae937cc6a3e358297643`.
This is distinct from the historical impact record's extracted-text hash.

From `new/`:

```bash
npm run test:endpoint-log-level-enum-proposal
```

Read-only guards must verify independent membership, complete definitions,
source/context bindings, negative drift rejection and all four group subsets
in memory. Whole projections must differ only at selected enum roots while
preserving paths, neighboring properties and all excluded cohorts. These
tests do not establish server behavior.

A future implementation requires explicit group approval and a deliberate
historical/current proof transition, not relaxation of the pinned identity.
No new production stage, harness checkpoint, historical reader or parser
change is included in proposal preparation.

Thirty-seven proposal guards, all four in-memory subsets, the full test chain,
validation and historical comparison reproduction passed. Pending artifact
SHA-256: `860f56890cda16183466adaf6c0008052552098b5e8f3bf91757257d4adcf4e9`.
Current contract remains unchanged. Subsequent broad lab-testing permission
does not approve either schema-correction group.
