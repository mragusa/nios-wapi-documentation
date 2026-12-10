# Disabled Owned CAA Creation, Readback and Deletion

One authorized WAPI 2.14 invocation against `10.113.21.86` passed the explicit
`--profile=canary --canary-case=caa` case in 16 requests:

- Created a uniquely owned `.invalid` zone with `disable:true`.
- Verified that zone before creating `owner-policy.<owned-zone>` with
  `ca_flag:0`, `ca_tag:"issue"`, `ca_value:";"`, and `disable:true`.
- Verified exact CAA values and actual Boolean disabled state, then re-read
  the CAA and parent zone before success.
- Deleted CAA before its parent zone; both DELETE responses were HTTP200.

Two creates returned HTTP201. **No PUT was planned or sent.** This is
creation/readback/deletion coverage, not full CRUD or update coverage.
Ownership comments remained exactly the run marker throughout.

Fresh independent pre-audit observed 93 identities absent across 21 runs.
Post-audit observed 95 absent across 22 runs, zero present or unresolved.
Absence is an observation, not a transaction, durability or future guarantee.

## Source and operational limits

Preserved `record.caa.html:92–174,292–306` documents required fields and
Boolean disable. Source SHA-256:
`2faf977974d30ef5999a29555e73fdb530bf6ed4bc31d933bc5bbca12104a745`.
Retained schema batch
`schema-inventory-1796776937825-47608e38-de58-45bf-ab0f-c12a83bf6f70.json`,
SHA-256
`362ed102a5bb6ddff31bdddd823c08e77c1bb500a39b41e1851cbb6925f563e8`,
reports schema HTTP200 and appropriate primitive types/read/write support.
Metadata alone does not establish value acceptance.

[RFC8659 §4.2](https://www.rfc-editor.org/rfc/rfc8659#section-4.2) explicitly
defines `CAA 0 issue ";"` as an empty-issuer request for no issuance.
[RFC2606 §2](https://www.rfc-editor.org/rfc/rfc2606#section-2) reserves
`.invalid`. These establish the standards-supported input and namespace,
not NIOS acceptance or complete service isolation. Exact acceptance was
observed in this run.

CAA has certificate-authorization semantics and is not security-neutral.
This test touched only its newly owned disabled fixtures. It made no DNS
query, certificate request, CA connection, receiver call, restart or change
to existing policy. API disabled-state readback **does not prove effective
DNS nonpublication or CA enforcement**.

NS creation was considered first and deferred: its required address
structure and authoritative-server effects were not sufficiently resolved.
No NS live request was made, and its existing schema observation was not
repeated merely to manufacture coverage.

## Bounded authority and recovery

The new case selects two identities instead of enlarging the default
six-entry canary. New runs require both explicit flags. Undefined alone
means historical/default behavior; null, unknown and cross-case children
are rejected. Empty and partial journals are valid authority subsets.
The shared parent identity legitimately belongs to more than one case.

The discriminator is saved before initial mutation intent, including empty
journals. Recovery derives it from the manifest; explicit mismatch rejects
before requests. Recovery performs no POST or PUT.
CAA routes admit GET/POST/DELETE only in this case, with projection
`name,view,comment,disable,ca_flag,ca_tag,ca_value`.
The existing one-label parent mapping correctly handles `owner-policy`;
the SRV-specific mapping and all three cleanup-protection sites are unchanged.

The auditor remains GET-only and validates all journals before any GET.
Global types/fields, scenarios, caps64/32, six-entry ceiling, dependencies,
writer locking and default/SRV behavior remain unchanged.
Artifact replacement remains per-file atomic, not a manifest/result
transaction or power-loss durability guarantee.

## Verification

- Focused runner: 213 passing; full runner file: 298 passing.
- Focused auditor: 26 passing.
- Parent full tests, validation, provenance and whitespace checks: exit0.
- Historical suffix outside the narrow fixture helper remains byte-identical
  to `2cc02a2a55742271bb3d3226db1a05487236993b`.
  Baseline 51388 bytes/SHA
  `3fd101d1618e14fc9bedbc056906fa7c202d175b054ff2017bf5aecf04d145e2`;
  current 51521 bytes/SHA
  `51a0a967d6d1f9b6044761d299d20fbc839ced91378834cdc3a76240eea2e00d`.
  Normalizing only the helper reproduces the baseline.

Tests cover case publication, exact authority, partial recovery with actual
DELETEs, immutable ownership, strict field/disable readback, missing
prerequisites, stale references, lost/malformed mutation outcomes,
publication/deletion failures and parent protection through recovery.
The explicit PUT-rejection test exercises the fixture guard; production
PUT denial is separately visible in the runner and lifecycle/recovery
assertions require zero PUTs.

Ignored evidence under `new/test-results/lab-validation/`:
`cp-owned-caa-source-context.nuon`, `cp-owned-caa-historical-proof.json`,
`cp-owned-caa-integrated-checks.nuon`, `cp-owned-caa-cli-plan.nuon`,
`cp-owned-caa-pre-audit.nuon`, `cp-owned-caa-invocation.nuon`,
`cp-owned-caa-post-audit.nuon`, `cp-owned-caa-independent-proof.nuon`,
and `cp-owned-caa-closing-checks.nuon`.
Focused logs are retained under `new/test-results/pass20-*.log`.

Active2.13.7, preserved history, operational blocks, target-only TLS exception
and separate schema/adoption/publication/cutover approvals remain unchanged.
