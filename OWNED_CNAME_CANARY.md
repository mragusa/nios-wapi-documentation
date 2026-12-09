# Owned CNAME Record Canary

## Observed result

The authorized WAPI 2.14 canary against `10.113.21.86` created one owned
`gamma.<owned-zone>` CNAME targeting the owned `alpha` A-record name,
verified API readback, changed only `canonical` to the owned `beta`
AAAA-record name, verified readback and deleted the CNAME.
Existing A/TTL and AAAA assertions also passed; the parent zone stayed disabled.

The invocation exited 0 with 41 requests: 29 GET, four POST201, four PUT200
and four DELETE200 responses. Cleanup removed CNAME, AAAA, A, then the zone.
Independent pre-audit observed seventy-five identities absent across seventeen
runs. Independent post-audit observed seventy-nine absent across eighteen
runs, zero retained and zero unresolved journal entries.

This establishes **this owned CNAME API CRUD/retarget/readback**, not DNS
resolution, a target-existence policy, CNAME-chain behavior, CNAME TTL/use-flag
behavior, search or broad field coverage. Both canonical targets were owned
record names, but their existence was not varied to test an acceptance rule.
Absence remains a fresh observation, not a transaction/durability guarantee.

## Source and scope

Preserved WAPI 2.14 source:
`current/10.113.21.86/wapidoc/objects/record.cname.html`.

- Lines 95–112 list required/basic fields.
- Lines 138–153 describe `canonical` as an FQDN string, prohibit leading or
  trailing whitespace and require it on creation. Search declarations were
  not exercised.
- Lines 376–392 document the FQDN `name` field.

Raw source SHA-256:
`6d925b4d2591eca9bcd648752e89209d5244dde4727d8957495c4b93a1342961`.
Parent independently joined preserved ordinary `record:cname` schema evidence:
HTTP200; canonical/name/comment/view string fields declaring `rwus`.
These declarations informed the test; they were not prior behavioral proof.

Production changes are restricted to canary identity admission, scope/plan,
root-schema prerequisite and one create/update sequence after AAAA, before
the final disabled-parent assertion. The fourth identity is exactly
`record:cname|gamma.<owned-zone>`. Existing routing, field projection, ownership,
journal, changed-reference verification, cleanup and recovery are reused.

Global `TYPES`, routes, fields, caps, manifest ceiling and standard/copy/RPZ
behavior remain unchanged. Two-, three- and four-entry canary manifests retain
zero-PUT recovery. No new scenario, profile or mutation framework was added.
Healthy mocked execution uses 39 requests: 27 validation and 12 cleanup;
verified reference changes account for additional live GETs. Existing
64-validation/32-cleanup caps were not raised.

No DNS query, external receiver, member configuration or blocked operation
was invoked. The target-only TLS exception remains explicit; trusted TLS
remains unresolved.

## Verification

The existing AAAA fault tests were parameterized for CNAME rather than replaced
by a new framework. Cases cover exact identity/payload/order/projection,
canonical create/update mismatch, ownership refusal before PUT, foreign
references, ambiguous create/update/delete outcomes, journal publication
failure, sticky child uncertainty protecting the parent, cleanup-failure
precedence and successful two-/three-/four-entry recovery without PUT replay.

Parent full `npm test`, `npm run validate`, provenance generation and pinned
suffix proof exited 0. The 50,989-byte standard/CLI/copy/RPZ suffix remains
byte-identical to `7ddb25f325e994582a9dac2efa59397c4c6c1b6f`, SHA-256
`ba8aa5b5f60a82fcfdaa8f922a15db3c18f5d0ecb0bd1cebb977d9f1a1fb268e`.
Historical smaller-canary evidence remains separate and unchanged.

Ignored evidence under `new/test-results/lab-validation/`:

- `cp-live214-cname-source-runtime-context.nuon`
- `cp-live214-cname-source-hash.nuon`
- `cp-live214-cname-canary-standard-proof.json`
- `cp-live214-cname-canary-reconciled-checks.nuon`
- `cp-live214-cname-canary-pre-audit.nuon`
- `cp-live214-cname-canary-invocation.nuon`
- `cp-live214-cname-canary-post-audit.nuon`
- `cp-live214-cname-canary-independent-proof.nuon`

Writes remain Node-owned-fixture tests, not multilingual/SDK mutation parity.
Active 2.13.7 and separate schema, adoption, publication and cutover approvals
are unchanged.
