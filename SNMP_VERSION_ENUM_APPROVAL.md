# SNMP Version Enum Approval

## Exact decision

The user answered the scoped approval question with:

> Approve exact three enums

The question explicitly covered removing only `SNMP` from
`dtc:monitor:snmp.version` in the three Create, Response and Update enums,
retaining `V1`, `V2C`, `V3` and every other property. It stated that this narrows
schema domains and that runtime compatibility is unverified. The selected
option authorized implementation and local verification only, not live tests
or other repairs.

Approved pointers:

- `#/components/schemas/DtcMonitorSnmpCreate/properties/version`
- `#/components/schemas/DtcMonitorSnmpResponse/properties/version`
- `#/components/schemas/DtcMonitorSnmpUpdate/properties/version`

The exact [pending proposal](new/sources/wapi-2.13.7.snmp-version-enum-proposal.json)
remains unchanged, including its historical pending status:
SHA-256 `5972af111ec09817c997fa2171981fb969574d351902c99e33b125417df46672`.
Approval is recorded separately; it does not rewrite the earlier evidence.
The local pre-implementation commit is `f56aa68e`.

## Scope and limits

Implementation is limited to three existing enum replacements after the
previously approved twenty-node correction. The shared production type/enum
extractor, source snapshots, unrelated metadata, original unapproved selectors,
37 date-format repairs and isolated 2.14 work are outside this approval.

No live requests, restart, SNMP health-monitor execution, deployment,
publication, cutover or push is authorized. Source/schema alignment is not
runtime compatibility evidence. Response consumers may be affected by the
narrower domain.

## Verification approach

The normal generator must remain Git-independent. A bounded post-generation
hook must verify the complete pre-SNMP contract, exact proposal/approval,
selected source context and all three before nodes before changing any enum.
Its complete in-memory diff must contain only the three approved enum roots.

Historical proposal and comparison proofs must continue to reproduce their
sealed baseline through explicit pinned local Git reads without fetch or
fallback. Current output evidence must be separate from those historical proofs
and verify the approved transition rather than silently updating old reports.

## Verified implementation

The sealed `approved-snmp-version-enums.mjs` hook runs immediately after the
existing approved-twenty hook. The separate approval manifest SHA-256 is
`718b8de12e641e1fe9cd9967088510c62298733fff6b150acb24293c2052178b`.
All source and target checks precede mutation. Complete current contract SHA:
`ecb55f1fb0b4421ef7276380b9a7f6ea687ed2d46861a712824dc9aab8bdde13`.

An independent comparison against the sealed pre-SNMP contract found exactly
the three approved `/enum` roots changed. Source, copied and Explorer inline
contracts agree. Original selectors, applied twenty, date-format repairs and
all other contract fields are preserved.

Normal build, full tests, validation and historical report reproduction passed.
The source/comparison/proposal/reader/hook lane passed 61 tests; separate
full-output tests also passed. Historical proposal/comparison artifacts retain
their original digests and statuses. The default current comparison correctly
rejects the approved cohort drift; explicit historical reproduction is:

```bash
cd new
npm run check:manual-enum-schema-comparison:baseline
npm run test:approved-snmp-version-enums
```

The first full test run exposed a test-harness dependency: the isolated
approved-twenty VM had no binding for the subsequent SNMP hook. Its test now
explicitly substitutes a no-op for that later stage; separate real SNMP-hook
and complete-output tests verify the actual transition. The corrected full
test chain passed. Initial failure and corrected logs are retained under the
ignored lab-validation results; no production guard was weakened.

No live acceptance, response completeness or client-runtime parity was tested.
