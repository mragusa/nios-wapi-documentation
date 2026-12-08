# SNMP Monitor Version Enum Review

## Decision status

**Pending review and explicit approval. Nothing applied.**

Historical proposal disposition above is preserved. The user subsequently
approved exactly these three replacements; see the separate
[approval and implementation record](SNMP_VERSION_ENUM_APPROVAL.md).

This is a bounded follow-up to the
[manual candidate/schema comparison](MANUAL_ENUM_SCHEMA_COMPARISON.md).
It proposes replacing exactly three existing enum definitions for
`dtc:monitor:snmp.version` in active WAPI 2.13.7. It does not authorize a global
parser change, changes to other monitor fields, or any live operation.

| Target property under `#/components/schemas/` | Current enum | Proposed enum |
| --- | --- | --- |
| `DtcMonitorSnmpCreate/properties/version` | `V1`, `V2C`, `V3`, `SNMP` | `V1`, `V2C`, `V3` |
| `DtcMonitorSnmpResponse/properties/version` | `V1`, `V2C`, `V3`, `SNMP` | `V1`, `V2C`, `V3` |
| `DtcMonitorSnmpUpdate/properties/version` | `V1`, `V2C`, `V3`, `SNMP` | `V1`, `V2C`, `V3` |

Each proposed node remains a string. Every non-enum property is preserved.
Removing `SNMP` **narrows the allowed schema domain**; this is not an order-only
change or an annotation update. It can affect client validation and generated
types. Source alignment does not prove compatibility with every existing
payload or appliance response.

The [exact pending artifact](new/sources/wapi-2.13.7.snmp-version-enum-proposal.json)
records complete before/after nodes and evidence bindings. It is not an apply
configuration and has no production-generator integration.

## Primary source and operation context

Preserved source:
`current/10.113.21.71/wapidoc/objects/dtc.monitor.snmp.html`.

| Source location | Documented evidence |
| --- | --- |
| Lines 334–351, signature `dtc:monitor:snmp.version` | SNMP protocol version; `String.`; explicit list `V1`, `V2C`, `V3` |
| Lines 352–355 | Create default `V2C`; field unavailable for search |
| Lines 369–375 and 470–475 | Fields List: String, Req N, R/O N, Base N, Search N/A |
| Lines 85–100 | Basic fields are `comment`, `name`; `name` is required to create the object |
| Lines 72–78 | CSV export unsupported; object cannot be managed on Cloud Platform members |

The `version` leaf contains no explicit field-specific update prohibition.
The R/O column is N, but this is not proof that arbitrary updates are safe or
accepted. The default is documented, not newly added to any schema. The
proposal leaves required-field membership, default annotations, query behavior,
read/write annotations, paths and object restrictions unchanged.

The word `SNMP` occurs in descriptive prose. It is not an item in the bounded
Type vocabulary. This distinction supports reviewing its presence in the enum;
it does not establish that an appliance can never return or accept it.

## Why this family

One source field maps to three current projections with identical enum
differences. The proposal is deliberately limited to that family, rather than
interpreting all 201 vocabulary-difference contexts as approved repairs.

The source/default distinction is comparatively clear here. In contrast,
`allrecords.type` mixes search/retrieval semantics and an `UNSUPPORTED`
retrieval sentinel outside its literal list. That case remains separately
unresolved; this proposal supplies no precedent for replacing its response enum.

No other DTC monitor family, missing-enum restriction, non-string node, original
copy selector or separately approved twenty-node target is included.

## Approval and verification boundary

Approval, if given, must cover exactly the three enum replacements above.
Implementation would be a separate step with its own bounded mechanism,
exact-diff guards, generated-artifact checks and checkpoint evidence. Until
then, the current contract and all deployed behavior remain unchanged.

The review and tests establish local source/schema correspondence only:

- Primary source identity, bounded literal list and operation-context evidence.
- Exact current nodes and complete enum-only proposed replacements.
- Three-target scope, provenance and protected-target exclusions.

They do not establish live authentication, TLS, server acceptance, successful
create/update behavior, response completeness, or six-language client parity.
No disposable fixture or other live operation is authorized by this proposal.

## Local checks

From `new/`:

```bash
npm run test:snmp-version-enum-proposal
```

Sixteen read-only guards passed. The full test chain, source/comparison
reproduction checks, validation and ten-file Markdown lint also passed.
The proposal is SHA-256
`5972af111ec09817c997fa2171981fb969574d351902c99e33b125417df46672`.
Its tests deliberately bind the full current contract identity: they are a
pending pre-implementation proof, not a promise that the same proof remains
valid after approval or future contract changes.
