# WAPI 2.14 function-enum correction proposal

**Status: approved and applied to the compatibility preview.** The user
approved the exact ten-node package, its hash-locked handler, preserved
provenance, and nine additional shape blockers. This affects only the
compatibility preview, not the active WAPI 2.13.7 contract.

## Locked review input

- Artifact: `new/test-results/wapi214-preview/function-correction-proposal.json`
  (local ignored evidence).
- Artifact SHA-256:
  `c48416fc661363f6431a3e1b6ab2f8f023b54589cd872ec3780ccf6119e28ca5`.
- The artifact contains ten exact category/pointer selectors, source and node
  hashes, item hashes, full original nodes, proposed constraint-only results,
  result hashes, function-source chains, and operation contexts.
- Original nodes were resolved directly from the pinned local specifications
  and checked against reconciliation node/source hashes. Function evidence is
  separate from ordinary-field and cached live-schema evidence.

The locked artifact remains the original pending-review input; approval does
not rewrite its bytes or historical status.

## Requested changes

All schema names below are under `#/components/schemas/`; the final column
names the exact property under `/properties/`.

| Category | Schema | Property |
| --- | --- | --- |
| discovery | `DiscoveryDiscoveryDataConversionRequest` | `addresses` |
| discovery | `DiscoveryGetJobDevicesResponse` | `devices` |
| discovery | `DiscoveryModifySdnAssignmentRequest` | `sdn_networks` |
| discovery | `DiscoveryModifyVrfAssignmentRequest` | `vrfs` |
| discovery | `DiscoveryProvisionNetworkDhcpRelayRequest` | `interfaces` |
| grid | `GridLicensePoolContainerAllocateLicensesRequest` | `license_pools` |
| grid | `GridThreatinsightMoveBlocklistRpzToAllowListRequest` | `rpz_cnames` |
| grid | `GridUploadKeytabResponse` | `keys` |
| microsoftserver | `MsserverAdsitesSiteMoveSubnetsRequest` | `networks` |

For these nine nodes, quarantine only the structural-label `enum` and
`items.enum`. Preserve their original nodes in provenance and retain every
other constraint, including string item types. Add nine explicit unresolved
serialization-shape blockers; do not alter or remove the existing 49.
Object-array wording does not prove references versus expanded objects or
justify inventing item schemas.

For the tenth node,
`#/components/schemas/GridTestSyslogConnectionInputSyslogServer/properties/category_list`,
relocate the 44-value root enum to `items.enum`, preserving its values, order,
and all other constraints. The exact function input links to `syslogserver`,
whose `category_list` field documents an enum array with the same 44 values.
This is source corroboration, not a syslog connection test.

## Explicit exclusions

- The two record-copy `select_records` inputs and
  `GridRestartservicesRequest.services`: all three retain unresolved
  String/array contradictions.
- Any item-type/reference inference, response-alternative removal, Java
  adapter/template patch, active-version change, or publication.
- Function calls, license changes, service restarts, member/interface changes,
  and threat-protection validation.

## Required implementation and verification after approval

The overlay currently rejects these unapproved targets. Approval would permit
a separate hash-locked function-evidence handler and exact target inventory,
not broader pattern matching or weakening existing approval checks.

Require fail-closed tests for altered source, node, item, evidence, selector,
direction, and canonical function/struct relationships. Check that the result
changes only the permitted enum locations plus provenance/blocker metadata,
retains every excluded node, and preserves original source snapshots.

Predicted results from the current diagnostic inventory:

| Measure | Current | Predicted |
| --- | --- | --- |
| Invalid-enum nodes | 13 | 3 |
| Enum diagnostics | 97 | 44 |
| Unresolved serialization-shape nodes | 49 | 58 |

The ten targets account for 53 existing diagnostics; the excluded three
account for 16 + 23 + 5 = 44. These are predictions, not a fresh lint run.
Publication remains blocked even if the predicted lint reduction is confirmed.
Regenerate the preview and reconciliation, run focused approval/integration
tests, and verify the actual counts before reporting implementation complete.

Rollback is removal of only the newly approved entries/handler and regeneration
from the unchanged pinned sources; existing approved corrections remain intact.

## Observed implementation result

- The manifest contains 1,617 entries; the preceding 1,607 entry projections
  are preserved. The original 49-target evidence file remains unchanged.
- Approved static evidence:
  `new/sources/wapi-2.14.function-enum-evidence.json`, SHA-256
  `43e308eaf91ef623c60fa68d6acd96e0cee3919b4ec1dee99a1cca60ecc95baf`.
- Regeneration succeeded. Fresh preview lint exited 1 with exactly 44 errors,
  zero warnings, and no ignored diagnostics; this is the expected remaining
  blocker result, not a clean lint pass.
- Reconciliation confirms three invalid-enum nodes and 58 shape nodes
  (56 arrays, two objects) across 341 shape contexts. The resolved syslog
  context remains separately traceable; all 345 original contexts are retained.
- The active contract and appliance source snapshots remain unchanged.

Local execution evidence is retained under
`new/test-results/lab-validation/function-package-preview-lint.nuon`;
the paired lint metadata and reconciliation report remain under
`new/test-results/wapi214-preview/reconciliation/`.
