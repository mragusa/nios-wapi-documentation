# Owned TXT Record Canary

## Observed result

The authorized WAPI 2.14 canary against `10.113.21.86` created one owned
`epsilon.<owned-zone>` TXT record with literal `text:"wapi-owned-canary-v1"`,
verified API readback, changed only text to `"wapi-owned-canary-v2"`,
verified readback and deleted the record.
Existing A/TTL, AAAA, CNAME and MX assertions also passed; the parent stayed disabled.

The invocation exited 0 with 61 requests: 43 GET, six POST201, six PUT200
and six DELETE200 responses. Cleanup removed TXT, MX, CNAME, AAAA, A, then
the zone. Independent pre-audit observed eighty-four identities absent across
nineteen runs. Independent post-audit observed ninety absent across twenty
runs, zero retained and zero unresolved journal entries.

This establishes **these literal TXT API CRUD/readback cases**, not DNS
publication/resolution, encoding or quoting behavior, substring/size boundaries,
TXT TTL/use-flag behavior, search or broad field coverage. Absence remains
a fresh observation, not a transaction/durability guarantee.

## Source and scope

Preserved WAPI 2.14 source:
`current/10.113.21.86/wapidoc/objects/record.txt.html`.

- Lines 332–348: required FQDN-string name, no leading/trailing whitespace.
- Lines 392–408: required string text, up to 255 bytes per substring and
  512 total; double quotes preserve spaces. The selected strings are each
  20 ASCII bytes without spaces. No boundary or quoted-string case was run.

Raw source SHA-256:
`a1b6b16d14b977efcaf653e5fb9a7f835cd176f06c3d3dcd728420221414f7c5`.
Parent independently joined preserved ordinary `record:txt` HTTP200 metadata:
text/name/comment/view string fields declaring `rwus`. Declarations informed
the probe, not a prior behavioral-coverage claim.

The exact sixth identity is `record:txt|epsilon.<owned-zone>`. Canary-only
route admission and the existing local projection helper supply
`name,view,comment,text` at all five read sites. Identity/plan/root prerequisite
and lifecycle are extended; existing ownership, journal, changed-reference,
cleanup and zero-PUT recovery mechanisms are reused.

The GET-only auditor admits TXT after exact shared manifest validation.
Native test-fixture support is explicit canary opt-in; no namespace adapter.
Other profiles, global type/field tables, scenarios and caps remain unchanged.
Six entries fill the existing six-entry ceiling; it was not raised.
Further endpoint expansion needs a separately reviewed bounded design.

Healthy mocked execution uses 57 requests: 39 validation and 18 cleanup.
The actual run used 61, including returned-reference verification GETs.
Caps remain 64 validation and 32 cleanup. No DNS query, external receiver,
member configuration or blocked operation was invoked. The target-only TLS
exception remains explicit; trusted TLS remains unresolved.

## Verification

Tests cover exact payload/order/projection, missing root capability, non-canary
refusal, ownership/reference checks, content mismatch, ambiguous mutations,
journal publication failures, sticky child uncertainty, parent protection,
cleanup-failure precedence, stale-reference reconciliation and two- through
six-entry recovery with actual DELETE assertions and zero PUT replay.
Same-suffix TXT/MX/CNAME isolation includes lost PUT.
Auditor MX assertions were retained and parameterized for TXT.

Specialists reported 140 focused canary cases, 225 full lab-file cases and
15 auditor cases passing. Parent full `npm test`, `npm run validate`,
provenance generation, four-file scope reconciliation and historical proof
all exited 0. Review cleared the bounded live gate before fresh pre-audit.

Against `4167165e054ca4b373224748d128b06cbdc09dcf`, historical CLI-anchor suffix
bytes outside the fixture helper remain identical. Baseline suffix:
51,220 bytes, SHA-256
`5a80f0e9bbaa4c8b0f1330d10a45241af17e2797511a8cab6d3f37d4c8a90f86`.
Current suffix: 51,256 bytes, SHA-256
`e2bad426961ea66def1c8e02189877bf419361342de201533a85697017764861`.
Replacing only the helper span reproduces the baseline suffix exactly.

Ignored evidence under `new/test-results/lab-validation/`:

- `cp-live214-txt-source-runtime-context.nuon`
- `cp-live214-txt-source-hash.nuon`
- `cp-live214-txt-canary-historical-proof.json`
- `cp-live214-txt-canary-reconciled-checks.nuon`
- `cp-live214-txt-canary-pre-audit.nuon`
- `cp-live214-txt-canary-invocation.nuon`
- `cp-live214-txt-canary-post-audit.nuon`
- `cp-live214-txt-canary-independent-proof.nuon`

Historical proofs, active 2.13.7, explicit blocks and separate schema/adoption/
publication/cutover approvals remain unchanged. Writes are Node-owned-fixture
tests, not multilingual/SDK mutation parity.
