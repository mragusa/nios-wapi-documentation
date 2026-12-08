# DTC Topology Rule Enum Context Review

## Disposition

**Context review only: no correction proposed, approved or applied.**

The attempted next monitor batch has no remaining candidates in the measured
historical string-vocabulary-difference cohort. The review therefore examines
two related fields on `dtc:topology:rule`, not another monitor family. Their
object restrictions differ materially from the earlier SNMP/SIP examples.
No new hook, approval manifest, parser change or live operation is introduced.

## Current verification of a historical cohort

Baseline for this review: `0187d0d8`, active WAPI 2.13.7 contract SHA-256
`afb8a7b98a953a590dfa7036082433bfc4d9cee8c7f2b959d892f134d5af7565`.

The preserved [comparison report](new/sources/wapi-2.13.7.manual-enum-schema-comparison.json)
records 201 historical `vocabulary-change` nodes across 101 source fields.
Rejoining those exact pointers to the current contract establishes:

| Bounded measurement | Count |
| --- | ---: |
| Historical vocabulary-difference node contexts | 201 |
| Current type/enum still equal their historical observations | 195 |
| Changed nodes, now exactly matching their source lists | 6 |
| Remaining differences from source vocabularies | 195 |
| Source fields owning those remaining contexts | 99 |
| Remaining contexts on objects beginning `dtc:monitor:` | 0 |

The six changed pointers are exactly the separately approved SNMP3/SIP3.
No current type changed. All remaining enum observations equal their
historical observations. These are **not** 195 newly discovered defects or a
complete current-contract audit. Missing-enum, non-string, unprojected,
unresolved-source and other historical classes are outside this measurement.
The historical comparison artifact is not refreshed or relabeled.

## Two-field context

Primary page:
`current/10.113.21.71/wapidoc/objects/dtc.topology.rule.html`.
SHA-256:
`edcce65c8fae8c5db65c7b1c3658f05adc124278cf9b2306dc4652ef0547ba22`.

| Field | Explicit source list | Current enum | Contexts |
| --- | --- | --- | --- |
| `dest_type` | `POOL`, `SERVER` | `POOL`, `SERVER`, `DTC` | Response, Update |
| `return_type` | `NOERR`, `NXDOMAIN`, `REGULAR` | `NOERR`, `NXDOMAIN`, `REGULAR`, `DNS` | Response, Update |

Exact pointers beneath `#/components/schemas/`:

- `DtcTopologyRuleResponse/properties/dest_type`
- `DtcTopologyRuleUpdate/properties/dest_type`
- `DtcTopologyRuleResponse/properties/return_type`
- `DtcTopologyRuleUpdate/properties/return_type`

All four current nodes are strings with no format, and match their historical
type/enum observations. Their description text is respectively
“The type of the destination for this DTC Topology rule.” and
“Type of the DNS response for rule.” `DTC` and `DNS` occur in that prose,
not in the explicit Type lists. Removing them would narrow schema domains,
including response consumers; this review does **not** propose that removal.

### Source evidence and restrictions

| Primary lines | Evidence and limit |
| --- | --- |
| 72–82 | Object forbids Create, Delete, Global search, Scheduling and CSV export; cannot be managed on Cloud Platform members |
| 89–105 | General field table calls `dest_type` required to create; this does not override the object's explicit no-Create restriction |
| 106–127 | `dest_type`: String list `POOL`, `SERVER`; required on creation; unavailable for search |
| 128–142 | `destination_link` references a DTC pool or server and supports nested returns; no enum-dependent condition is specified here |
| 144–166 | `return_type`: String list `NOERR`, `NXDOMAIN`, `REGULAR`; documented create default `REGULAR`; unavailable for search |
| 167–181 | Neighboring `sources` field says empty conditions set the rule as default destination; not a documented relationship between the two reviewed enums |
| 234–249 | Headers and `dest_type` flags: String / Req Y / R/O N / Base N / Search N/A |
| 257–263 | `return_type` flags: String / Req N / R/O N / Base N / Search N/A |

The bounded sections do not explain `DTC`/`DNS` as alternate wire values or
sentinels, or specify conditions connecting these enum fields. Absence of such
prose is not proof that no runtime relationship exists. Source create metadata
is retained as evidence, not interpreted as permission to create this object.

The current `/dtc:topology:rule` path contains only GET, with no POST and no
`DtcTopologyRuleCreate` schema. The generic `PUT /{object_reference}` supports
the object and references `DtcTopologyRuleUpdate`. This is schema-level
evidence, not an object-specific update path or proof that arbitrary updates
are safe.

## Verification and next boundary

Independent read-only checks resolved all 201 historical pointers, checked
unique identities and current type/enum observations, verified the exact six
approved changes, and extracted both primary lists with the existing bounded
source reviewer. The four selected pointers have zero overlap with approved20,
SNMP3, SIP3, date37 and original-selector/non-string exclusion targets.

Observed proof command exited 0. Evidence:
`new/test-results/lab-validation/cp-10-topology-context-proof.nuon` (ignored).
Source and contract digests above identify the checked inputs. No production
inputs or outputs were changed; Markdown and protected-diff checks validate
the documentation-only update, not runtime behavior.

Next, an exact proposal could cover the four existing Response/Update enums,
with complete before/after definitions and separate approval. It must not add
a Create schema/operation, reinterpret source defaults, expand update
permissions or silently repair the underlying parser. No such proposal or
approval is created by this context review.
