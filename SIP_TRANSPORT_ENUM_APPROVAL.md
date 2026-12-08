# SIP Transport Enum Approval

## Exact decision

The user answered the scoped approval question with:

> Approve exact SIP three

The question covered removing only `SIP` from
`dtc:monitor:sip.transport` in Create, Response and Update enums, retaining
`SIPS`, `TCP`, `TLS`, `UDP` and every other property. It explicitly stated
that this narrows schema domains and that runtime compatibility is unverified.
The selected option authorized implementation and local verification only,
not live tests or other repairs.

Approved pointers:

- `#/components/schemas/DtcMonitorSipCreate/properties/transport`
- `#/components/schemas/DtcMonitorSipResponse/properties/transport`
- `#/components/schemas/DtcMonitorSipUpdate/properties/transport`

The exact [pending proposal](new/sources/wapi-2.13.7.sip-transport-enum-proposal.json)
remains unchanged, including its historical pending status:
SHA-256 `e1f78aa65b55cb18d39eb1ae464f58c0b3cb1b3ed9809edf33d66314f3cb11ca`.
Approval is separate evidence. Local pre-implementation commit:
`8eee24c473b0b145b855608cf8f4d34f99ea8464`.

## Scope and evidence boundary

The bounded SIP hook follows the existing approved-twenty and SNMP stages.
It must validate sealed proposal/approval, complete post-SNMP baseline,
primary source/context and full before definitions before any mutation.
Its complete in-memory diff must contain only these three enum roots.
No shared type/enum-parser change or existing-hook rewrite is authorized.

The previous twenty and SNMP corrections, 37 date-format repairs, original
unapproved selectors, historical reports, source snapshots and isolated 2.14
work remain outside this approval. A historical proposal proof uses fixed,
digest-checked local pre-SIP contract bytes without fetch or fallback;
production generation remains Git-independent.

Source correspondence is not server acceptance or runtime compatibility.
Response consumers may be affected by the narrower domain. This approval
does not authorize any SIP check, health-monitor execution, live request,
restart, deployment, publication, cutover or push.

## Verified implementation

The sealed `approved-sip-transport-enums.mjs` hook runs after the approved20
and SNMP stages. Its separate approval manifest SHA-256 is
`9999117e261d697d13d0012518580763bad4dc6ddec85f0bc34aa2ed370b7a83`.
Complete current contract SHA-256:
`afb8a7b98a953a590dfa7036082433bfc4d9cee8c7f2b959d892f134d5af7565`.

Independent comparison against the sealed pre-SIP contract found exactly
the three approved `/enum` roots changed. Source, copied and Explorer inline
contracts agree. Full-output tests independently reconstruct the contract from
earlier baselines plus the approved20+SNMP3+SIP3 changes, checking all other
contract fields and 676 historical cohort observations explicitly.

Normal build, full tests, validation and historical report reproduction
passed. The combined source/comparison/proposal/reader/hook lane passed 103
tests; it includes 23 SIP-hook tests and three fixed-reader tests.
The proposal retains its original pending status and digest; its tests now
reproduce the historical pre-SIP bytes rather than relabeling current output
as pending evidence.

```bash
cd new
npm run test:approved-sip-transport-enums
npm run check:manual-enum-schema-comparison:baseline
```

The hook's initial focused test attempt encountered VM cross-realm equality
in the test harness. The harness was corrected and all 23 focused tests passed;
production source/context/diff guards were not relaxed. Complete-output tests
were intentionally stale before the build and passed after generation.

Evidence logs are retained under ignored `new/test-results/lab-validation/`.
No live SIP acceptance, response completeness or client-runtime parity was
tested.
