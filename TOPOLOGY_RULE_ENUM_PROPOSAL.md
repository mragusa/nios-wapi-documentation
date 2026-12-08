# Topology Rule Enum Proposal

## Decision status and exact scope

**Pending separate approval. Nothing applied.**

Historical proposal disposition above is preserved. The user subsequently
approved both exact groups; see the separate
[approval and implementation record](TOPOLOGY_RULE_ENUM_APPROVAL.md).

Following the [two-field context review](DTC_TOPOLOGY_ENUM_CONTEXT_REVIEW.md),
this proposes four existing enum replacements in active WAPI 2.13.7.
The two field groups can be approved independently. Earlier SNMP/SIP approvals
do not authorize either group.

| Approval group | Target beneath `#/components/schemas/` | Current enum | Proposed enum |
| --- | --- | --- | --- |
| `dest-type` | `DtcTopologyRuleResponse/properties/dest_type` | `POOL`, `SERVER`, `DTC` | `POOL`, `SERVER` |
| `dest-type` | `DtcTopologyRuleUpdate/properties/dest_type` | `POOL`, `SERVER`, `DTC` | `POOL`, `SERVER` |
| `return-type` | `DtcTopologyRuleResponse/properties/return_type` | `NOERR`, `NXDOMAIN`, `REGULAR`, `DNS` | `NOERR`, `NXDOMAIN`, `REGULAR` |
| `return-type` | `DtcTopologyRuleUpdate/properties/return_type` | `NOERR`, `NXDOMAIN`, `REGULAR`, `DNS` | `NOERR`, `NXDOMAIN`, `REGULAR` |

Each node remains a string; every non-enum property is preserved.
Both groups narrow schema domains, including response validation and generated
client types. Neither is an order-only or annotation change. The explicit
source lists support these proposals, not a claim that an appliance never
accepts or returns the schema-only labels.

The [exact pending artifact](new/sources/wapi-2.13.7.topology-rule-enum-proposal.json)
contains complete before/after nodes, group membership and source bindings.
It is not an approval manifest or apply configuration.

## No-Create boundary

The primary object explicitly prohibits Create. This proposal therefore has:

- No Create target, schema or POST operation.
- No change to required-field arrays, defaults, read/write metadata or searches.
- No expansion of generic update permissions.

The source also calls `dest_type` “required on creation” and gives `return_type`
a create default of `REGULAR`. Those field-level statements are retained as
documented evidence; they do **not** override the object's restriction or
authorize inserting a rule.

## Source and schema context

Primary page:
`current/10.113.21.71/wapidoc/objects/dtc.topology.rule.html`.
SHA-256:
`edcce65c8fae8c5db65c7b1c3658f05adc124278cf9b2306dc4652ef0547ba22`.

| Primary lines | Evidence |
| --- | --- |
| 72–82 | No Create, Delete, Global search, Scheduling or CSV export; no Cloud Platform member management |
| 106–127 | `dest_type`: String list `POOL`, `SERVER`; creation requirement; no search |
| 144–166 | `return_type`: String list `NOERR`, `NXDOMAIN`, `REGULAR`; default `REGULAR`; no search |
| 234–249 | Field headers and `dest_type`: String / Req Y / R/O N / Base N / Search N/A |
| 257–263 | `return_type`: String / Req N / R/O N / Base N / Search N/A |

`DTC` and `DNS` appear in field descriptions, not in the corresponding Type
lists. No enum-dependent condition or alternate wire-value explanation is
established by these bounded sections. Neighboring destination/source metadata
does not justify inventing a condition between the two enums.

Current object path supports GET only. Update is represented by
`DtcTopologyRuleUpdate` under generic `PUT /{object_reference}`, not an
object-specific PUT route. R/O N does not prove arbitrary update safety.

All four selected current type/enum observations match their historical
comparison observations. Current pre-proposal contract SHA-256:
`afb8a7b98a953a590dfa7036082433bfc4d9cee8c7f2b959d892f134d5af7565`.
This does not refresh the historical comparison, whose separately approved
SNMP/SIP nodes now intentionally differ from current output.

## Verification and next step

From `new/`:

```bash
npm run test:topology-rule-enum-proposal
```

Read-only guards bind the current contract and source evidence, verify exact
group membership and complete definitions, and project each two-node group
and the combined four-node set in memory. They must preserve no-Create and
protected-target boundaries. They are not runtime or appliance tests.

Implementation, if separately approved, needs a bounded mechanism, exact
generated-output diff and an explicit historical-proof transition. No new
hook, shared parser change, live request, topology operation, restart,
publication, cutover or push follows from this pending proposal.

Twenty-eight proposal guards, the full test chain, source-review/historical
comparison reproduction, validation and nine-file Markdown lint passed.
Pending artifact SHA-256:
`b5f796c4eb0a531dfc0664736010970e43bee8887241c4982bd88f13893849dd`.
Current source/copied/inline contracts remain unchanged.
