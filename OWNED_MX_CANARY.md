# Owned MX Record Canary

## Observed result

The authorized WAPI 2.14 canary against `10.113.21.86` created one owned
`delta.<owned-zone>` MX record with `mail_exchanger` set to the owned `alpha`
A-record name and numeric `preference:10`. It verified API readback, changed
only preference to `20`, verified readback and deleted the MX.
The exchanger stayed unchanged; existing A/TTL, AAAA and CNAME assertions
also passed. The parent zone stayed disabled.

The invocation exited 0 with 51 requests: 36 GET, five POST201, five PUT200
and five DELETE200 responses. Cleanup removed MX, CNAME, AAAA, A, then the zone.
Independent pre-audit observed seventy-nine identities absent across eighteen
runs; independent post-audit observed eighty-four absent across nineteen runs,
zero retained and zero unresolved journal entries.

This establishes **this MX API CRUD/preference readback**, not mail delivery,
DNS resolution, preference-based exchanger selection, numeric-range behavior,
MX TTL/use-flag behavior, search or broader field coverage. Absence remains a
fresh observation, not a transaction or durability guarantee.

## Source and bounded admission

Preserved WAPI 2.14 source:
`current/10.113.21.86/wapidoc/objects/record.mx.html`.

- Lines 353–367: required FQDN-string `mail_exchanger`, no leading/trailing whitespace.
- Lines 376–391: required FQDN-string `name`, no leading/trailing whitespace.
- Lines 400–413: required unsigned preference, documented range 0–65535 inclusive.
  Values 10 and 20 fit; range edges and invalid values were not tested.

Raw source SHA-256:
`eb608ffb7af43a383c29e15becbc44ac079bbc5e079a544f45d97f7edbf2ae4a`.
Parent independently joined preserved ordinary `record:mx` HTTP200 metadata:
mail_exchanger/name/comment/view string fields and preference uint, all
declaring `rwus`. Search declarations are metadata, not exercised behavior.

The fifth exact canary identity is `record:mx|delta.<owned-zone>`.
Canary-only route admission and projection supply
`name,view,comment,mail_exchanger,preference` at all five projection sites:
collection lookup, owned readback, changed-reference verification and both
cleanup reference reads. Existing projections remain unchanged for other types
and profiles. Standard/copy/RPZ do not gain MX admission.

The GET-only disposition auditor admits MX only after shared exact-manifest
validation. Its mutation rejection, identity projection, bounds and locking
are unchanged. Existing ownership, uncertainty journal, returned-reference
verification, sticky child protection and zero-PUT recovery are reused.
Two-, three-, four- and five-entry historical/current manifests are tested.

No new scenario, profile, mutation framework, cap increase or manifest-ceiling
change was added. Five entries fit the existing six-entry ceiling.
Healthy mocked execution uses 48 requests: 33 validation and 15 cleanup;
the actual 51 includes additional returned-reference verification GETs.
Caps remain 64 validation and 32 cleanup.

## Verification and repaired test gap

Initial full checks passed, but pre-live review found a **test-only collision**:
the MX fixture adapter translated `record:mx/historical` onto an existing
`record:cname/historical`, allowing recovery to pass after losing its CNAME
fixture. Live execution was withheld.

The adapter now isolates CNAME entries during MX dispatch and restores them
in `finally`, including thrown requests. Recovery explicitly requires DELETE
of both historical references. New shared-suffix regression cases cover read,
update, delete and lost-PUT restoration. The pinned shared fixture was not changed.
The original passing logs and review hold remain preserved.

After correction, focused canary tests passed per the specialist (110 cases);
the separate auditor suite passed (11 cases). Parent reran full `npm test`,
`npm run validate`, provenance generation and suffix proof: all exited 0.
Review attempt two cleared the hold before fresh pre-audit and live execution.
No production/test edits followed that passing state.

At the MX live-verification checkpoint, the standard/CLI/copy/RPZ suffix
remained byte-identical, 50,989 bytes against
`41d416f8ac567b9e2fe7daa514a20b6171055e93`, SHA-256
`ba8aa5b5f60a82fcfdaa8f922a15db3c18f5d0ecb0bd1cebb977d9f1a1fb268e`.

Ignored evidence under `new/test-results/lab-validation/`:

- `cp-live214-mx-source-runtime-context.nuon`
- `cp-live214-mx-source-hash.nuon`
- `cp-live214-mx-canary-reconciled-checks.nuon`: initial checks before review hold.
- `cp-live214-mx-adapter-review-hold.md`
- `cp-live214-mx-canary-corrected-standard-proof.json`
- `cp-live214-mx-canary-corrected-checks.nuon`
- `cp-live214-mx-canary-pre-audit.nuon`
- `cp-live214-mx-canary-invocation.nuon`
- `cp-live214-mx-canary-post-audit.nuon`
- `cp-live214-mx-canary-independent-proof.nuon`

Historical proofs and active 2.13.7 remain unchanged. These are Node-owned
fixture writes, not multilingual/SDK mutation parity. Target-only TLS exception,
explicit operational blocks and separate schema/adoption/publication/cutover
approvals remain in force. No mail delivery or external receiver was used.

## Subsequent test-fixture cleanup

The user then approved fixture cleanup before further endpoint expansion.
The namespace adapter was removed entirely: an explicit canary opt-in now
admits MX directly to the existing generic fixture CRUD engine. Same-suffix
and lost-PUT regressions and actual historical DELETE assertions remain.
Default/copy schema and MX-refusal checks pass.

Production runner/auditor code and all live evidence are unchanged. The old
whole-suffix byte pin is now historical: only the shared fixture helper within
that suffix changed. All surrounding historical tests/assertions/helpers
remain byte-identical to `67dea1a1`; parent full tests/validation/provenance
and review passed. See the fixture-cleanup section in [checkpoints](checkpoints.md).
No appliance calls were made during cleanup.
