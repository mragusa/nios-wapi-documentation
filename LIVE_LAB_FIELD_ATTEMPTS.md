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
