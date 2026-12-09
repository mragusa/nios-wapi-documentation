# Owned AAAA Record Canary

## Observed result

The authorized WAPI 2.14 canary against `10.113.21.86` created one owned AAAA
record with `ipv6addr:"2001:db8::10"`, read it back, updated only `ipv6addr`
to `"2001:db8::11"`, verified API readback and deleted the record.
The existing A-record IPv4 and paired TTL/use-flag checks also passed.
The shared parent `.invalid` zone remained disabled.

The invocation exited 0 with 32 requests: 23 GET, three POST201, three PUT200
and three DELETE200 responses. Cleanup deleted AAAA, A, then the parent zone.
Independent pre-audit observed seventy-two identities absent across sixteen
runs. Independent post-audit observed seventy-five absent across seventeen
runs, zero retained and zero unresolved journal entries.

This establishes **fixed-address AAAA API CRUD/readback for this fixture**.
It does not establish IPv6 connectivity, DNS publication/resolution, automatic
address allocation, AAAA TTL/use-flag behavior, search or broad field coverage.
Absence is a fresh observation, not a transaction or durability guarantee.

## Evidence and implementation boundary

Preserved WAPI 2.14 source:
`current/10.113.21.86/wapidoc/objects/record.aaaa.html`.

- Lines 86–100 list base fields, including `ipv6addr`, `name` and `view`.
- Lines 320–329 identify `ipv6addr` as a string-valued IPv6 address.
- Lines 449–458 declare it required on creation and part of the base object.
  The documented search support was not exercised.
- Automatic-allocation syntax appears separately; this probe used only literal
  addresses, never allocation functions.

Raw source SHA-256:
`ad4c36e03b12f7992017d3fece74d2da718043047610cdab83fff57b866d38d2`.
An independent join of preserved runtime schema reports found ordinary
`record:aaaa` HTTP200, `ipv6addr:string` with `rwus`, name/comment with `rwus`
and view with `rws`. These declarations informed the test, but did not replace
live acceptance evidence or user authorization.

The implementation adds only:

- Exact canary manifest identity `record:aaaa|beta.<owned-zone>`.
- Canary plan/scope and root-schema prerequisite for AAAA.
- One fixed AAAA create/update after the existing A updates, before the final
  disabled-parent verification.

Existing AAAA field projection and route admission were sufficient.
Global `TYPES`, route admission, field lists, manifest ceiling, request caps,
standard/copy/RPZ behavior and the disposition auditor were not changed.
Historical two-entry canary manifests remain valid. The same ownership checks,
uncertainty journal, changed-reference verification, child-before-parent
cleanup and zero-PUT recovery apply to the third identity.

The unchanged caps are 64 validation and 32 cleanup requests. A healthy mocked
run uses 30 requests; verified returned-reference changes can add GETs.
The actual run used 32. No new profile, mutation framework, member change,
restart, controlled-receiver effect or blocked operation was introduced.
The existing target-only TLS exception was explicit; trusted TLS remains open.

## Verification

Canary tests cover exact identity/payload/order and schema prerequisites,
create/update readback mismatch, foreign ownership/reference, ambiguous
create/update/delete outcomes, publication failures, unresolved-child parent
protection, cleanup-failure precedence and old/new manifest recovery without
PUT replay. A canary-only test shim supplies AAAA schema support without
changing the shared standard/copy fixture.

Parent full `npm test`, `npm run validate` and provenance generation passed.
The 50,989-byte standard/CLI/copy/RPZ test suffix remains byte-identical to
`7c15a86e8af25354bb1076a53ee224394d198963`, SHA-256
`ba8aa5b5f60a82fcfdaa8f922a15db3c18f5d0ecb0bd1cebb977d9f1a1fb268e`.
Historical two-fixture C/R/D, IPv4-only and paired-TTL results remain separate.

Ignored evidence under `new/test-results/lab-validation/`:

- `cp-live214-aaaa-source-runtime-context.nuon`
- `cp-live214-aaaa-source-hash.nuon`
- `cp-live214-aaaa-canary-standard-proof.json`
- `cp-live214-aaaa-canary-reconciled-checks.nuon`
- `cp-live214-aaaa-canary-pre-audit.nuon`
- `cp-live214-aaaa-canary-invocation.nuon`
- `cp-live214-aaaa-canary-post-audit.nuon`
- `cp-live214-aaaa-canary-independent-proof.nuon`

Writes remain Node-based owned-fixture tests, not multilingual or SDK mutation
parity. Active 2.13.7, schema-correction approvals and publication/cutover gates
are unchanged.
