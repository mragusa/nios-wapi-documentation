# Owned MX Exchanger Canary

## Status and intended claim

The Node-only `mx-exchanger` case passed one authorized live run and cleanup.
A risk-scoped recovery review found no blocking code issue, conditional on
fresh capacity, environment and independent disposition gates.
The observed acceptance is limited to the exact exchanger update and API
readback described below.
The active contract remains WAPI 2.13.7; this candidate concerns the separate
authorized WAPI 2.14 lab.

The case uses four owned fixtures: one disabled `.invalid`
authoritative zone, two A records (`alpha` and `beta`, using
`192.0.2.10` and `192.0.2.11`), and an MX record at `delta`.
The MX starts with `mail_exchanger` pointing to `alpha` and preference 10.
Exactly one PUT changes only `mail_exchanger` to `beta`.
Readback must retain preference 10, ownership and the disabled parent.

This covers a different behavior from `OWNED_MX_CANARY.md`, where only
preference changed. It does not establish DNS resolution, mail delivery,
selection, cache behavior, arbitrary exchanger names or native-client parity.

## Source basis

The matching preserved manual,
`current/10.113.21.86/wapidoc/objects/record.mx.html:353–367`,
documents `mail_exchanger` as a required-on-create FQDN string, disallows
leading/trailing whitespace and describes search support.
It does not state that exchanger A records are required.
The two A targets are chosen owned fixture dependencies, not a claimed API
prerequisite.

The retained schema projection,
`new/test-results/lab-validation/schema-inventory-1796777034937-1710305d-ee47-4d7b-8494-bfc924e1b9a2.json:4374–4395`,
reports string type and read/write/update/search support.
Metadata is not proof of a successful PUT or of search behavior.

## Verification and live gates

Closed admission must permit exactly these four identities while retaining
partial-journal recovery. Tests must establish exact payloads and readback,
selection/mismatch rejection, persistence and ambiguous-update handling,
changed-reference ownership verification, child-before-parent cleanup and
zero-POST/PUT recovery. Native transport admission must remain CAA/SRV-only.
Existing six-identity, 64-validation-request and 32-cleanup-request limits
must remain unchanged.

Focused runner tests passed 341/341. The integrated `npm test` run reported
1,327 passed, three skipped and zero failed. Provenance regeneration,
`npm run validate`, whitespace checks and guide-only Markdown lint passed.
Evidence is retained in
`new/test-results/pass36-final-checks/attempt-20261218T232936555844Z/`.
The prior provenance manifest was preserved before regeneration; the
153,100-byte pre-existing test suffix remains unchanged.

Before live execution, reconcile offline results and recovery review,
inventory current journals and prospective headroom, and pass a fresh
independent full-cohort audit. The last observed cohort was 33 manifests /
122 identities; four new fixtures would yield at most 34 / 126, within the
64-manifest / 256-entry limits. That arithmetic is not a fresh inventory,
automatic reservation or live absence observation.

Use authorized shell connection variables without exposing values, verify
the approved target/version, and retain operational exclusions and the
target-only TLS exception. Any live attempt requires independent post-audit;
mutation or cleanup uncertainty stops subsequent fixture batches.

## Live outcome

Run `mxtmsifs4bdy8zr1` passed in 32 recorded requests with cleanup passed.
The independent pre-audit observed 122 identities absent across 33 runs;
the post-audit observed 126 identities absent across 34 runs, zero present
or unresolved. One cooperative writer lock covered inventory, pre-audit,
canary and post-audit. TLS verification remained false under the approved
target-only exception.

Evidence:
`new/test-results/pass36-mx-exchanger/attempt-1797637172081/`.
Independent offline verification passed: the invocation matches its adjacent
result, all 67 pre/post journal-hash references match, and the previous
33 journals are unchanged. The canary recorded four POST 201, one PUT 200,
four DELETE 200 and 23 GET 200: 20 validation requests and 12 cleanup requests.
Post-audit timestamp: `2026-12-18T23:41:40.926Z`.
Proof: `independent-offline-proof.json`. New journal SHA-256:
`f72cf01992c88674bb99fe3d39cf33e26db183c1c2da3c895e891b777de4b9e7`.
These are fresh absence observations, not continuous or power-loss guarantees.
