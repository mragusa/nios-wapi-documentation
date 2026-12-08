# Active WAPI 2.13.7 Enum Approval

## Recorded decision

On 2026-12-08, the user answered the exact approval-group question with:

> Additional nineteen replacements, New key-type restriction

This approves **only the twenty additional nodes** in
[`wapi-2.13.7.additional-enum-proposal.json`](new/sources/wapi-2.13.7.additional-enum-proposal.json),
SHA-256:

`4025f7749f48c0c9620e596b267008f31419201edc10c229cae743672fa18abc`

The [companion review](ACTIVE_ADDITIONAL_ENUM_PROPOSAL.md) describes their complete
definitions and constraint effects. Its pending proposal artifact remains
historical review data; this separate decision does not rewrite its status.
The small [approval manifest](new/sources/wapi-2.13.7.additional-enum-approval.json)
records the selected groups and exact twenty-pointer allowlist without
duplicating or modifying the proposal nodes.

## Approved scope

| Group | Decision | Exact scope |
| --- | --- | --- |
| Original two replacements | **Not approved** | Both copy-selector fields remain unchanged |
| Additional nineteen replacements | **Approved** | Exactly the artifact's `additional-19-replacements` entries |
| New key-type restriction | **Approved** | Exactly its `key-type-addition` entry |

The approved twenty comprise eleven inputs and nine outputs: five broadening,
twelve narrowing, two mixed replacements and one newly introduced enum
restriction. This is approval of contract changes, including output constraints
and the narrowing of the previously non-enumerated `key_type` string domain.
Runtime behavior and compatibility remain unverified.

Every approved field retains its string type, description and every other key.
No parent requirement, function metadata, output alternative or other contract
location may change. The complete active-contract diff must be **exactly twenty
enum roots**, not twenty-two.

The following remain unapproved:

- `ZoneAuthCopyzonerecordsInput/properties/select_records`;
- `ZoneRpCopyRpzRecordsInput/properties/select_records`;
- both non-string findings and all manual-review occurrences;
- any global extractor/parser or type/serialization change.

## Implementation and evidence boundary

Implementation must be context-scoped and fail closed on missing targets,
source/proposal drift or unexpected before definitions. The shared generic
`enumValues` parser must remain unchanged. No apply operation is established
merely by this document; implementation and verification are separate work.

Pre-implementation baseline:

- Commit: `f788a1127daa889a62d9689e04d018a3c942d3c2`.
- Active contract SHA-256:
  `cbc4aab7579480115a5d42dddea410d9e8043053651450c4d60816cfcc45f20a`.
- Generator SHA-256:
  `3dcfb61201c67c889edaa60151067c059f88dc6899fb9c3ea1ab909808d0d639`.

Preserve pending review artifacts, source evidence and the pre-correction audit
byte-for-byte. Historical reproduction must use explicitly selected pinned
local Git bytes with original digest verification, never silent current-source
fallback or remote fetch. Current approved output needs its own exact-diff
verification; historical tests must not imply the new generator produced old
evidence.

This decision authorizes no live request, service restart, Java adoption,
dependency download, publication, push or 2.14 cutover. Active WAPI remains
2.13.7, and all separate operational/release gates remain in force.

Implementation state and actual verification results are recorded in
[checkpoints.md](checkpoints.md).

## Verified local implementation

The normal build now applies only the approved twenty enum definitions after
sealed baseline/source/target validation. Actual contract SHA-256:

`6c29f44c5949248ca0d8ab1ebbf99e1bae0c23f7516fcc9e8ed0a1c394386663`

Source JSON, its generated copy and Explorer inline JSON match the exact
twenty-node projection. Explorer HTML outside that payload is unchanged.
Both original selectors, both excluded typing cases and all 37 earlier
date-format repairs remain unchanged. Full unit tests, normal build, validation
and historical reproduction checks passed; no live test or publication occurred.

The source-only compatibility and operational limits above still apply.
