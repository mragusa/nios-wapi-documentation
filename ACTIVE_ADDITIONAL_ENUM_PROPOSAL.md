# Additional Active WAPI 2.13.7 Enum Proposal

## Disposition

**Review only; awaiting exact approval. Nothing is applied.** This proposal
covers 20 additional string nodes from the
[broader impact assessment](ACTIVE_ENUM_IMPACT_REVIEW.md), disjoint from the
[original two copy-selector replacements](ACTIVE_COPY_SELECTOR_REVIEW.md).
The original review and its guards remain unchanged.

The complete current and proposed field definitions, source provenance and
enum-definition deltas are in
[`wapi-2.13.7.additional-enum-proposal.json`](new/sources/wapi-2.13.7.additional-enum-proposal.json).
Every `before` node is the active field in full; every `proposedAfter` preserves
all keys except the replaced or added `enum`.

These are **contract constraint changes**, not merely editorial fixes. Input
allowlists change; output allowlists change too. Removing a generated enum
member can affect consumers and generated client interfaces. Matching preserved
documentation does not establish runtime acceptance, compatibility or harmlessness.

Among the nineteen replacements, five broaden the existing enum domain,
twelve narrow it and two both add and remove members. The separate addition
introduces an enum restriction. These labels describe the proposed schema
definitions only, not server acceptance or compatibility.

## Separate approval groups

| Group | Scope | Existing enum? | Decision |
| --- | --- | --- | --- |
| Original two | Copy-selector replacements in the original review | Yes | Still pending independently |
| Additional nineteen | Ten input and nine output enum replacements below | Yes | Awaiting separate exact approval |
| Key-type addition | One additional input enum for `fileop.getgriddata.key_type` | No | Awaiting separate exact approval |

Approving one group does not approve another. Previous 2.14 approval applies to
none of these active 2.13.7 groups. No global regex replacement is proposed.

### Nineteen replacements

All component paths below are under `#/components/schemas/`; append
`/properties/` plus the field name. Complete spelling/order and full before/after
nodes are in the JSON artifact, not inferred from these summaries.

| Component | Field | Direction | Enum-definition delta |
| --- | --- | --- | --- |
| `Awsrte53taskgroupTaskControlInput` | `cloud_dns_server_type` | Input | Add `Azure` |
| `AzurednstaskgroupTaskControlInput` | `cloud_dns_server_type` | Input | Add `Azure` |
| `CertificateAuthserviceTestOcspResponderSettingsOutput` | `result` | Output | Remove prose token `OCSP` |
| `DtcQueryInput` | `type` | Input | Add `A` |
| `FileopCsvImportInput` | `separator` | Input | Remove prose token `CSV` |
| `FileopSetDhcpLeasesInput` | `protocol` | Input | Replace fragment `IP` with `IPv4`, `IPv6` |
| `FileopCsvExportInput` | `_separator` | Input | Remove prose token `CSV` |
| `GcpdnstaskgroupTaskControlInput` | `cloud_dns_server_type` | Input | Add `Azure` |
| `GridGenerateTsigKeyInput` | `tsig_key_algorithm` | Input | Remove prose token `TSIG` |
| `GridGenerateTsigKeyInput` | `tsig_key_size` | Input | Replace prose token `TSIG` with strings `"128"`, `"256"`, `"512"` |
| `GridQueryFqdnOnMemberInput` | `record_type` | Input | Add `A` |
| `HsmEntrustnshieldgroupRefreshHsmOutput` | `results` | Output | Remove prose token `HSM` |
| `HsmEntrustnshieldgroupTestHsmStatusOutput` | `results` | Output | Remove prose token `HSM` |
| `HsmSafenetgroupRefreshHsmOutput` | `results` | Output | Remove prose token `HSM` |
| `HsmSafenetgroupTestHsmStatusOutput` | `results` | Output | Remove prose token `HSM` |
| `HsmThalesgroupRefreshHsmOutput` | `results` | Output | Remove prose token `HSM` |
| `HsmThalesgroupTestHsmStatusOutput` | `results` | Output | Remove prose token `HSM` |
| `HsmThaleslunagroupRefreshHsmOutput` | `results` | Output | Remove prose token `HSM` |
| `HsmThaleslunagroupTestHsmStatusOutput` | `results` | Output | Remove prose token `HSM` |

Numeric-looking values remain strings. Exact case and ordering are preserved.
The source typing and all current field types remain unchanged.

### One new restriction

`#/components/schemas/FileopGetgriddataInput/properties/key_type` currently has
**no enum**. The proposal adds `["id_rsa", "id_ecdsa"]`, preserving the current
string type and description.

This introduces an enum restriction where none exists in the current contract.
“Values added to the enum definition” does **not** mean accepted input is
broadened: the proposed schema narrows the previously non-enumerated string
domain. That distinction requires separate consent from the nineteen
replacements. Server behavior remains unverified.

## Guarded evidence and isolation

The read-only guards bind the active contract, generator, impact report,
original review and relevant preserved HTML bytes/version. Each candidate
requires a unique object → function → input/output → field source context and
the corresponding active function schema link. The bounded quoted list is
re-read from the primary source, not accepted solely from an audit label.

One source context is explicitly nested: `fileop.csv_export._separator`
appears in the unique `local-file-export` subsection of
`download-csv-export` (`fileop.html:492–542`, field at 531–533). Its function
and field-container anchors are both pinned. This is not permission to search
arbitrary descendants or relax uniqueness checks for other fields.

Full `before` equality and enum-only `proposedAfter` equality preserve field
types/descriptions and all other keys. Whole-contract in-memory comparisons
restrict differences to:

- exactly two enum roots for the unchanged original proposal;
- exactly twenty enum roots for this additional proposal;
- exactly twenty-two enum roots for their disjoint combined projection.

No projection is persisted. Parent requirements, function metadata, output
alternatives and every other contract location must remain unchanged.
Unexpected scope, provenance, direction, spelling, order, type or constraint
classification causes guard failure rather than refreshing expected evidence.

## Exclusions and nonclaims

- Both non-string findings remain excluded: discovery conversion `type` and
  restart `services`. No type/serialization correction or restart invocation.
- The 435 manual-review source occurrences are not converted into proposals.
  Generator call-population parity remains unverified.
- No runtime acceptance, backward compatibility, wire shape, comprehensive
  API correctness or approval follows from these source comparisons.
- No active generator/schema change, generic apply tool, Java adoption, live
  test, publication or cutover is included.

Verification results, artifact digest and pending approvals are recorded in
[checkpoints.md](checkpoints.md).

From `new/`, `npm run test:additional-active-enum-proposal` runs the read-only
guards. Passing them neither applies the proposal nor changes its pending status.
