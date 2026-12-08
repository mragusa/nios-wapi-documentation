# SIP Monitor Transport Enum Review

## Decision status

**Pending separate approval. Nothing applied.**

Historical proposal disposition above is preserved. The user subsequently
approved exactly these three replacements; see the separate
[approval and implementation record](SIP_TRANSPORT_ENUM_APPROVAL.md).

This bounded follow-up to the
[historical candidate/schema comparison](MANUAL_ENUM_SCHEMA_COMPARISON.md)
proposes exactly three enum replacements for active WAPI 2.13.7
`dtc:monitor:sip.transport`. The earlier
[SNMP approval](SNMP_VERSION_ENUM_APPROVAL.md) does not cover this family.

| Target under `#/components/schemas/` | Current enum | Proposed enum |
| --- | --- | --- |
| `DtcMonitorSipCreate/properties/transport` | `SIPS`, `TCP`, `TLS`, `UDP`, `SIP` | `SIPS`, `TCP`, `TLS`, `UDP` |
| `DtcMonitorSipResponse/properties/transport` | `SIPS`, `TCP`, `TLS`, `UDP`, `SIP` | `SIPS`, `TCP`, `TLS`, `UDP` |
| `DtcMonitorSipUpdate/properties/transport` | `SIPS`, `TCP`, `TLS`, `UDP`, `SIP` | `SIPS`, `TCP`, `TLS`, `UDP` |

Each node remains a string; every non-enum property is preserved.
Removing `SIP` narrows schema domains, including response validation and
generated client types. This is not an order-only or annotation change.
The source list supports review but does not prove that an appliance never
accepts or returns `SIP`, nor establish compatibility with existing payloads.

The [exact pending artifact](new/sources/wapi-2.13.7.sip-transport-enum-proposal.json)
contains complete before/after nodes and evidence bindings. It is not an apply
configuration or approval manifest.

## Primary source and context

Preserved primary page:
`current/10.113.21.71/wapidoc/objects/dtc.monitor.sip.html`.

| Source lines | Evidence |
| --- | --- |
| 330–348, signature `dtc:monitor:sip.transport` | Transport layer protocol for SIP check; String; explicit valid list `SIPS`, `TCP`, `TLS`, `UDP` |
| 349–352 | Create default `TCP`; field not available for search |
| 383–389 and 483–489 | Fields List: String / Req N / R/O N / Base N / Search N/A |
| 86–103 | Basic fields `comment`, `name`; `name` required on creation |
| 73–80 | CSV export unsupported; object cannot be managed on Cloud Platform members |

The field leaf has no explicit field-specific update prohibition. R/O N is
documented evidence, not proof that arbitrary updates are safe or accepted.
Create and response projections are referenced by the current object path;
update is a schema option under generic `PUT /{object_reference}`, not an
invented object-specific update route.

`SIP` appears in descriptive prose but is not an item in the explicit Type
list. This review does not reinterpret `SIPS`, infer alternate protocol
spellings, change TLS/certificate behavior, or alter any other monitor field.
The documented default is recorded as evidence, not newly inserted into schemas.

## Provenance and approval boundary

The historical comparison records the same three selected type/enum
observations as the current contract. Other historical observations must not
be silently relabeled as current: the separately approved SNMP enums already
differ from that historical report.

Current pre-proposal contract SHA-256:
`ecb55f1fb0b4421ef7276380b9a7f6ea687ed2d46861a712824dc9aab8bdde13`.
Primary page SHA-256:
`596650cc41c77372c76170c62edfe3bf10a0970dc79a4ef3b8fe19dfa516ea22`.

Approval, if granted, must cover exactly the three replacements above.
Implementation and its verification transition would be separate work.
Until then, no schema/parser change, approval expansion, live request,
monitor execution, restart, publication or cutover follows from this proposal.
The previous twenty and SNMP corrections, 37 date-format repairs, original
unapproved selectors and isolated 2.14 artifacts remain unchanged.

## Local verification

From `new/`:

```bash
npm run test:sip-transport-enum-proposal
```

These are read-only local source/schema guards, not appliance tests.
The pending proof binds the full current contract; any future implementation
or unrelated contract change requires a deliberately reviewed proof transition.

Sixteen proposal guards, the full test chain, source-review and historical
comparison reproduction, validation and eight-file Markdown lint passed.
The pending artifact SHA-256 is
`e1f78aa65b55cb18d39eb1ae464f58c0b3cb1b3ed9809edf33d66314f3cb11ca`.
Current source/copied/inline output remains the approved post-SNMP contract.
