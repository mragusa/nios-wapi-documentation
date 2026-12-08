# Manual Enum Schema Comparison

## Scope

**Analysis only; no additional correction is proposed or approved.**
This is the historical comparison disposition. Exactly three SNMP version
replacements were subsequently approved in a
[separate decision](SNMP_VERSION_ENUM_APPROVAL.md). Its approval does not
reclassify or rewrite this report's historical observations.
Three SIP transport replacements were later
[separately approved](SIP_TRANSPORT_ENUM_APPROVAL.md) as well. Current output
checks account explicitly for those six nodes; this historical report remains
unchanged.

The four topology Response/Update replacements were subsequently
[approved in a separate decision](TOPOLOGY_RULE_ENUM_APPROVAL.md).
Current output checks explicitly account for all ten later approved cohort
nodes; none of these decisions rewrites this historical comparison.

Eighteen RIR status replacements were later
[separately approved](RIR_STATUS_ENUM_APPROVAL.md) across four groups.
Current output checks explicitly account for all twenty-eight later approved
cohort nodes, while preserving this report and its original observations.

Fourteen RIR action replacements were then
[separately approved](RIR_ACTION_ENUM_APPROVAL.md), bringing the explicit
current-output exceptions to forty-two cohort nodes. This historical report
and its original classifications are not refreshed.

This additive comparison follows the
[source-format review](MANUAL_ENUM_SOURCE_REVIEW.md). It joins recognized
source occurrences to the preserved historical impact report's node pointers,
then measures those nodes in the current active 2.13.7 contract.

The source review remains source-only. The historical impact report remains
historical. Neither is overwritten or relabeled as a current contract audit.
The new comparison is a bounded cohort measurement, not a complete inventory
of current contract enums or a search-parameter assessment.

## Evidence boundaries

- Source literal labels retain their exact case and order. Recognizing a list
  does not establish wire typing, writability, server acceptance or compatibility.
- Historical pointers provide the join, not proof that all current projections
  have been discovered. Search-only occurrences without those pointers remain
  explicitly unprojected; they are not missing-enum findings.
- Current type and enum observations must equal the recorded historical
  observations for this cohort. This check does not assert that the whole
  current contract equals the historical contract.
- Exact ordered equality is a comparison result, not a correctness certificate.
  An order-only difference is distinct from adding or removing vocabulary.
- Adding an enum where none exists restricts a schema; it is not merely filling
  in descriptive metadata.
- Non-string nodes require separate typing and context review. They must never
  become automatic enum-only replacements based on String source labels.
- Response, create and update projections are different node contexts, not
  independent source declarations. Conditional operations and state transitions
  require primary-source review even when all literal labels match.

## Measured cohort

The report retains all **397 recognized source occurrences**: 353 have
historical projections and 44 search-only occurrences have none. The projected
occurrences join to **676 unique property-node contexts**:

| Current node comparison | Count |
| --- | ---: |
| Exact ordered enum match | 393 |
| Same vocabulary, different order | 0 |
| Vocabulary difference | 201 |
| String node without enum | 9 |
| Non-string node | 73 |

No compared node has a `format`. All 676 current type/enum observations equal
their historical observations; this cohort is disjoint from the separately
approved twenty enum changes. The measured current contract SHA-256 is
`6c29f44c5949248ca0d8ab1ebbf99e1bae0c23f7516fcc9e8ed0a1c394386663`.

The [additive JSON report](new/sources/wapi-2.13.7.manual-enum-schema-comparison.json)
retains each source vocabulary, locator and joined node's type, enum, format,
classification and source-only/schema-only values. Deltas on non-string nodes
remain comparisons of source strings, not type-correct enum proposals.

## Bounded contextual spot checks

These examples are not a full operation-context audit of the cohort:

- `allrecords.type`, primary `objects/allrecords.html:308–329`, describes
  retrieval/search behavior and lists source values. The response property
  `AllrecordsResponse.type` currently has enum `["ALL"]`. This difference does
  not establish create/update behavior or authorize a replacement.
- `allrpzrecords.alert_type`, `objects/allrpzrecords.html:90–115`, lists five
  source values but explicitly disallows search, update and writing. Its
  response property currently has type `object`, without enum. Source labels
  cannot justify an enum-only repair or writable projection.
- `member:license.kind`, `objects/member.license.html:172–197`, lists `Dynamic`,
  `Gridwide`, `Payg`, `Static`, allows equality search, and disallows update and
  writing. Its response property is a string without enum. Adding a restriction
  would still need a separately reviewed exact proposal.
- `record:a.creator`, `objects/record.a.html:170–196`, lists `DYNAMIC`, `STATIC`,
  `SYSTEM`, but prohibits changing to or from `SYSTEM`. A matching vocabulary
  does not remove that transition restriction.

All primary paths above are beneath
`current/10.113.21.71/wapidoc/`. Source-backed operation restrictions and observed
schema classifications are separate evidence; neither establishes server
acceptance.

## Reproduction and change control

The comparison has no production-generator integration or apply mechanism.
Default and check modes are read-only. An explicit report write affects only
the additive comparison artifact; it does not approve or apply a correction.

The existing twenty approved enum changes, 37 date-format repairs, original
two unapproved selectors, historical proposals, source snapshots and 2.14
artifacts remain outside its write scope. Any exact correction proposal needs
separate contextual review and explicit approval. No live operations follow
from these measurements.

From `new/`:

```bash
npm run test:manual-enum-source-review
npm run compare:manual-enum-schema
npm run check:manual-enum-schema-comparison
```

After the approved SNMP transition, historical reproduction must be explicit:

```bash
node scripts/compare-manual-enum-schema.mjs --baseline-snapshot
node scripts/compare-manual-enum-schema.mjs --check --baseline-snapshot
```

Those commands read the fixed local pre-SNMP contract at `f56aa68e`, verify its
digest and refuse fallback or fetch. Historical write mode is refused. Default
current mode retains its original cohort-drift guard and therefore fails after
the approved changes; that is expected, not a reason to refresh this report.
Current approved output and cohort verification are separate tests.

Explicit regeneration:
`node scripts/compare-manual-enum-schema.mjs --write`.
The source-review and impact inputs are SHA-sealed. Current cohort type/enum
drift fails rather than silently refreshing historical observations. Unrelated
contract changes are allowed when generating, but the actual whole-contract
digest is recorded, so check mode detects a changed artifact. Format is
observed, not historically verified. Other constraints, defaults, references,
composition and current generator projection completeness are not assessed.
