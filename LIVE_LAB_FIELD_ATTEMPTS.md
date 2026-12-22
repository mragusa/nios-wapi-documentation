# Scoped Field-Behavior and Attempt Register

## Purpose

`LIVE_LAB_FIELD_ATTEMPTS.json` reconciles three Node-only stored-field cases:
AAAA TTL/use flag, MX exchanger, and staged SRV priority/weight.
It keeps failed pre-audits distinct from successful canaries and their
independent absence observations. Integrated offline validation passed.

This is a bounded CP-03 register, not a complete object/field/method matrix,
complete attempt history, eligible runtime denominator or API coverage
percentage. The historical CAA/SRV matrix and 32-journal ledger remain
separate scoped snapshots.

## Meaning of the evidence

- AAAA: one paired `ttl:300,use_ttl:true` PUT and asserted stored-value readback.
- MX: one exchanger-only PUT, preserving preference 10.
- SRV: separate priority and weight PUTs with intermediate/final readback,
  preserving target and port.

These are three cases, four mutation stages and five changed object fields.
The paired AAAA stage does not establish independent flag transitions.
Expected request/readback values are distinguished from raw observed values:
the advisory records successful reviewed assertions, not response bodies or
packet captures. Node owns the safety workflow and WAPI JSON interpretation;
the register does not establish independent native-client or SDK parity.

Two timed-out pre-audits are retained alongside three successful attempts.
A first-GET timeout is neither a failed mutation nor an absence observation.
The records bind saved inputs and journals by hash and retain target/version,
TLS disposition, request counts and independent audit scope.

The latest successful post-audit is
`2026-12-21T14:35:20.590Z`: 129 identities observed absent across 35 runs,
zero present or unresolved, TLS verification false under the approved
target-only exception. Absence is a point-in-time observation, not continuous
or power-loss assurance. It does not reserve future writer capacity.

## Verification and retention

The offline exporter/checker must fail on missing or changed evidence,
incomplete bindings, malformed outcomes or inconsistent counts.
Unit tests use synthetic inputs, not appliance access.
The current register binds 61 source files. Case notes, reviewed runner bytes
and private evidence are pinned; `--write` does not silently accept changed
pins. A changed reviewed source requires explicit review and rebinding.
Real evidence checks require the private ignored artifacts; a checkout
without them cannot independently reproduce those checks from public
summaries alone. The tracked register is not a retention substitute.

From `new/`, `npm run test:live-field-attempts` runs synthetic regression
tests and `npm run check:live-field-attempts` verifies the real saved inputs.
The unit tests are part of the full test chain; private-artifact checks
remain explicit and must not be reported passed when those inputs are absent.

Future fixture batches retain fresh prospective admission checks and one
uninterrupted cooperative lock across inventory, pre-audit, bounded canary
with cleanup and independent post-audit. No schema, Java, CI, release,
operational-exclusion or publication gate is relaxed by this register.

## Verification result

The 21 focused register tests and real saved-evidence check passed.
The reconciled full suite reported 1,397 passed, three skipped and zero
failed; provenance generation, full validation, both new-guide lint and
whitespace checks passed. The scoped evidence review found no blocker.
Evidence:
`new/test-results/pass39-final-checks/attempt-20261221T145808485132Z/`.
This pass issued no appliance requests and did not refresh the Pass38 audit.

## Available-evidence discovery

`LIVE_LAB_EVIDENCE_INVENTORY.json` adds sanitized filesystem accounting for
the available ignored evidence tree, including generated clients and build
caches. It is not an attempt ledger: physical file paths, equal content hashes,
journal runs and selected attempts are different identities.
Unknown producer, version, operation and attempt association remain unknown.

Detailed filenames and file hashes stay in the private mode-0600 manifest
under `new/test-results/evidence-inventory/`, with a mode-0700 directory.
The tracked summary exposes aggregate classes/counts and only associations
already supported by the existing sanitized registers. No arbitrary evidence
bodies are parsed or published. This local inventory is not an approved
portable export or a replacement for restricted retention policy.

Supplemental verification logs require the same restricted file modes as
private manifests. A later closing audit found six parent-created supplemental
JSON logs at0644 inside0700 directories; only their modes were tightened
to0600, with unchanged content hashes. Earlier lane permission proofs describe
their observed files/time, not logs added afterward. The correction is recorded
under Pass45 in `checkpoints.md`; it does not restore lost evidence bodies.

The discovered path list is a sealed snapshot. Checking it rehashes its listed
members; it does not claim that subsequently created files were inventoried.
Missing/changed members fail verification. Symlinks are enumerated privately
without following them; special files are not read. Inventory output files
are explicitly excluded to avoid self-reference. Previous private snapshots
must be preserved when the derived inventory is regenerated.

The reviewed post-test snapshot has 41,498 regular files / 2,124,235,074 bytes,
including 23 files added since the initial 41,475-file snapshot.
It validates 35 journal manifests / 129 entries offline, joining 32 historical
runs with three later selected runs without adding the five overlapping
selected attempts as five new runs. Three supplemental files remain separate
from cleanup authority. Two symlinks were enumerated but not followed.

The eight focused metadata-inventory tests passed. The full suite ran once
with 1,412 passes / three skips / zero failures, and full validation passed.
Its post-suite membership check failed when two known local diagnostic
producers rewrote their outputs. That failure is retained in
`new/test-results/pass40-final-checks/attempt-20261221T200554004930Z/`.
An explicitly authorized post-test refresh/check passed; old and new private
manifests remain SHA-addressed archives with restricted permissions.
Refresh/proof logs are inventory-derived outputs under the already excluded
`new/test-results/evidence-inventory/validation/attempt-20261221T201149848322Z/`
namespace. The previous diagnostic bodies are not claimed retained.

A metadata manifest archive does not retain the original file bodies. Existing
offline tests can overwrite their local diagnostic reports; post-suite membership
drift must remain a recorded failure until reviewed and a new snapshot is
explicitly authorized. Preserve both manifests and discrepancy hashes, and mark
earlier body versions unavailable if no permitted copy exists. Do not describe
manifest archiving as complete evidence retention or erase the failed check.

The two identified cURL/Rust offline test producers now use a tiny test-only
exclusive per-run diagnostic writer. Historical fixed-name reports remain
unchanged; new reports use unique names and mode0600, without retries, aliases,
rotation or deletion. This does not establish that every test producer is
append-only, preserve already overwritten bodies, or provide transactional
durability. New files remain outside the sealed snapshot until explicitly
included by a later reviewed discovery.

Original, overwritten, unrecorded or interrupted physical attempts can remain
unreconstructable even after all available files are accounted for. Those gaps
must not be closed by counting filenames, retry labels or advisory event rows.
