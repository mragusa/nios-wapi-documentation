# Topology Rule Enum Approval

## Exact decision

The user answered the scoped group-approval question with:

> Approve both exact groups

The question specified:

- `dest-type`: remove only `DTC` from the two Response/Update `dest_type` enums.
- `return-type`: remove only `DNS` from the two Response/Update `return_type` enums.
- Preserve every other property and the no-Create restriction.
- Both changes narrow schema domains; runtime compatibility is unverified.

The selected option authorized all four replacements and local verification
only, not a Create schema, live tests or other repairs.

Approved pointers beneath `#/components/schemas/`:

- `DtcTopologyRuleResponse/properties/dest_type`
- `DtcTopologyRuleUpdate/properties/dest_type`
- `DtcTopologyRuleResponse/properties/return_type`
- `DtcTopologyRuleUpdate/properties/return_type`

Retained values are `POOL`, `SERVER` for `dest_type` and `NOERR`, `NXDOMAIN`,
`REGULAR` for `return_type`. No default, required, read/write, search,
description, type, format, path or operation change is authorized.

The [pending proposal](new/sources/wapi-2.13.7.topology-rule-enum-proposal.json)
remains unchanged, including both original pending group statuses:
SHA-256 `b5f796c4eb0a531dfc0664736010970e43bee8887241c4982bd88f13893849dd`.
Approval is separate evidence. Local pre-implementation commit:
`ddec2fc463a2f6198557545922ffecf0b61767b0`.

## Implementation and proof boundary

A bounded four-target stage follows the existing approved20, SNMP and SIP
stages. It must verify complete pre-topology contract identity, sealed
proposal/approval, selected raw/parsed source context, full before nodes,
no-Create restrictions and operation/schema links before any mutation.
Its full in-memory diff must contain exactly the four approved enum roots.
Shared extraction and existing production hooks remain unchanged.

Historical proposal proof uses only fixed digest-checked local pre-topology
contract bytes, without fetch or fallback. Current output proof is separate
and must preserve all other contract fields. Normal generation remains
Git-independent.

Field-level creation requirements/defaults do not override object no-Create.
Generic update-schema membership does not authorize arbitrary topology updates.
Source/schema correspondence does not establish server acceptance, response
completeness or client-runtime compatibility.

This approval does not cover original selectors, other discrepancies, global
parser changes, live requests, topology mutations, restarts, publication,
cutover or push. Existing corrections, source snapshots and isolated 2.14
work remain protected.

## Verified implementation

The sealed `approved-topology-rule-enums.mjs` stage runs after the unchanged
approved20, SNMP and SIP hooks. Its approval manifest SHA-256 is
`6e7fccb55a40df6be866bf40849e7d6031ea54f8373269e7e8f5b48376fc0ee2`.
Complete current contract SHA-256:
`dc4f4229ac00fec534149abb8d602f7755cc2900cc55d4df243207e77da96a54`.

An independent comparison against the sealed pre-topology contract found
exactly the four approved `/enum` roots changed. All paths and no-Create
behavior are unchanged; complete non-enum schema metadata is preserved.
Source, copied and Explorer inline contracts agree.

Normal build, full tests, validation and historical source/comparison/impact
reproduction passed. The combined source/comparison/proposal/reader/hook lane
passed 171 tests, including 37 topology-hook and three fixed-reader tests.
Full-output tests independently reconstruct the exact approved20+SNMP3+SIP3+
topology4 result from four historical baselines and check all 676 cohort
observations except the ten explicitly approved enum roots.

```bash
cd new
npm run test:approved-topology-rule-enums
npm run check:manual-enum-schema-comparison:baseline
```

The pending proposal and historical comparison retain their original digests
and statuses. Current rejoin of the 201 historical vocabulary-difference
contexts finds 191 remaining differences across 97 source fields; those are
not newly approved repairs or a whole-contract correctness claim.

Four current-output tests intentionally failed on stale prebuild artifacts,
then passed in the final full test chain after generation. Logs are retained
under ignored `new/test-results/lab-validation/`. No runtime acceptance,
response completeness or arbitrary-update safety was tested.
