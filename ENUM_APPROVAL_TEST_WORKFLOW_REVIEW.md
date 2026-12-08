# Enum Approval Test Workflow Review

## Disposition

**Read-only assessment. No refactor or additional correction authorized.**

That is the historical assessment disposition. The user subsequently selected
**“Test-only harness (Recommended)”** in the scoped authorization question.
This authorizes only the test-helper scope below, necessary test wiring and
test/package provenance/documentation updates. It does not authorize a
production refactor or any enum correction.

Baseline: `971c3239`. The current production contract remains SHA-256
`aee88a7dbb908ee90ed449442a3da69c391adc10d03c322af8ff0233c9e1bdb8`.

Keep the sealed production stages. If separately authorized, simplify the
repeated **test-side generator bootstrap** first. Wrapping five production
calls would mostly move complexity, not remove meaningful evidence checks.

## Evidence and tradeoff

`new/scripts/generate-openapi.mjs` has five explicit ordered stages followed
by its output write. Each stage validates its full predecessor contract,
sealed exact approval and primary source context, proves its exact enum-root
diff, then mutates. These are intentional safety boundaries.

Not all source checks are interchangeable:

- Topology protects explicit no-Create behavior and Response/Update references
  (`approved-topology-rule-enums.mjs`).
- RIR status protects six source identities, defaults, table flags,
  concrete/template action distinctions and eighteen exact targets
  (`approved-rir-status-enums.mjs`).
- Historical readers have fixed commits/digests, bounded sanitized local Git,
  no lazy fetch and no fallback. Their small duplication is not the best
  first consolidation target.

The demonstrated maintenance cost is repeated VM setup in:

- `new/scripts/approved-snmp-version-enums.test.mjs`
- `new/scripts/approved-sip-transport-enums.test.mjs`
- `new/scripts/approved-topology-rule-enums.test.mjs`
- `new/scripts/approved-rir-status-enums.test.mjs`

Each strips imports, suppresses the generator writer, sets up VM execution
and supplies real prior-stage hooks plus no-op bindings for later stages.
Adding a stage has required edits to older suite bootstraps. Realm
normalization also varies; a consolidation must preserve the tested values
and mutation behavior, not dismiss those differences as formatting.

## Smallest proposed refactor scope

Subject to separate explicit authorization:

1. Add one test-only in-memory generator harness and its focused tests.
2. Migrate only the four suite bootstraps listed above.
3. Use a closed explicit hook list and named pre-stage checkpoints.
4. Execute real preceding hooks; suppress the selected and subsequent hooks
   only inside the test helper.
5. Centralize import stripping, sole-writer suppression, VM execution and
   realm normalization. Fail closed on unknown checkpoint, unexpected hook
   membership/order or writer shape.
6. Preserve baseline reads, expected projections, fault injections,
   positive controls and assertions in their stage-specific suites.
7. Permit only necessary test-command integration and generated test/package
   provenance metadata refresh outside those helper/suite files.

This removes repeated bootstrap maintenance, not per-approval evidence
requirements. One older isolated suite still needs separate handling:
`approved-active-enums.test.mjs` executes a historical generator and compares
parser function text. Leave that suite and date-proof loaders alone initially.

### Explicit exclusions

Do not change:

- Production generator, hooks, parsers, order or source-context enforcement.
- Proposal/approval artifacts, historical readers or historical proof bindings.
- Stage-specific assertions or independent complete-output expectations.
- `approved-active-enum-output.test.mjs`: it must not import the new harness
  or production projection logic to derive expected contracts.
- Source snapshots, source/copied/inline contract bytes or other generated pages.
- Dependencies, permissions, live-test profiles or network behavior.

No runtime stage-selection argument, environment bypass, discovered hook
registry, configurable patch input or production coordinator is proposed.
Any production/shared-reader/generator extraction needs a different reviewed
scope.

## Verification if authorized

- Capture pre-refactor contract/artifact identities and prove byte preservation.
- Run focused harness failure/checkpoint tests and all four migrated hook suites.
- Preserve real parser/baseline equality, source and target fault rejection,
  all-positive controls and no-partial-mutation checks.
- Run historical proofs, independent source/copied/inline output/cohort tests,
  full regressions and normal build/validation once after reconciliation.
- Inspect the complete diff: only helper/tests, necessary test wiring,
  documentation and test/package provenance metadata may change.
- Confirm production imports remain Git-independent and do not import the helper.

The assessment itself ran no tests or build and changed no code. Existing
verification remains evidence for the unchanged current implementation, not
proof of an unimplemented refactor.

## Decision boundary

Continuing bounded corrections remains possible, but grows repeated test
bootstrap edits. The recommended next authorization is the test-only scope
above; it grants **no new enum correction or live operation**.
The separate [RIR action context review](RIR_ACTION_CONTEXT_REVIEW.md) remains
analysis-only and would require its own exact proposal and approval before
any action-enum change.

## Authorized implementation scope

Pre-refactor commit: `37463c2fa081311a8f0554d4e1c4fed31050ba77`.
Implementation is limited to a test-only harness and its tests plus bootstrap
changes in the four named suites. Every existing suite's suffix beginning
with its `const context = clone(...)` declaration must remain byte-identical,
preserving expectations, source fault injections, positive controls and
assertions rather than merely matching test counts.

Historical readers, original twenty/date loaders and the independent output
oracle are excluded. Production and contract identities are captured before
implementation for final byte comparisons. No stage selection or bypass
is exposed to production generation.

## Verified result

Implemented `new/scripts/approved-enum-generator-harness.mjs` and its focused
tests. `loadPreApprovalStage` accepts only `snmp`, `sip`, `topology`, `rir`;
the loader always reads the fixed current generator. Pure fixture preparation
does not execute caller-supplied source. Closed imports/order/writer validation
and a filesystem binding limited to existing read operations fail on
unsupported bootstrap changes. This is test setup, not a security sandbox.

All four migrated suite suffixes are byte-identical to the authorized
pre-refactor commit:

| Suite | Preserved suffix bytes |
| --- | ---: |
| SNMP | 3,848 |
| SIP | 4,115 |
| Topology | 5,538 |
| RIR | 7,682 |

This directly preserves expectations, fault injections, positive controls and
assertions. Stage checkpoint digests also match their original sealed
predecessor contracts, including the real preceding hooks.

Nineteen harness guards and all migrated suites passed in the full test chain.
Normal build, full tests, validation and explicit historical comparison
reproduction exited 0; the combined source/comparison/proposal/reader/hook/
harness lane passed 280 tests.

Independent before/after hashes confirm unchanged production generator and all
five hooks, unchanged independent output-oracle bytes, source/copied contract
SHA-256
`aee88a7dbb908ee90ed449442a3da69c391adc10d03c322af8ff0233c9e1bdb8`,
and unchanged Explorer page SHA-256
`97c09e41e097a6c0959080c8ebf3ca93458328a66576eefe2d813b24ec90d09e`.
Protected diffs are empty for historical readers/proofs, source snapshots and
proposal/approval artifacts.

Only test code/wiring, documentation and test/package provenance metadata
changed. No enum correction, production behavior, bypass, dependency or live
operation was introduced. The RIR action family remains context-reviewed only,
without an exact proposal or approval.

Subsequent [separate RIR action approval](RIR_ACTION_ENUM_APPROVAL.md) permits
the necessary closed sixth hook position and `rir-action` test checkpoint.
That later enum transition changes the current contract under its own exact
approval; the byte-preservation result above describes this test-only
refactor's original baseline. The four migrated suite files remain unchanged.
