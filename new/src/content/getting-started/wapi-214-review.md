---
layout: "layouts/page.njk"
title: "WAPI 2.14 migration review"
description: "Observed changes from WAPI 2.13.7 to 2.14 and the limits of the current migration evidence."
section: "Guide"
---

## Current status

This is a migration assessment, not a completed version cutover. The generated
reference and Explorer still use the preserved WAPI 2.13.7 documentation
baseline. Do not treat the current examples as exhaustive WAPI 2.14 coverage.

### Official-source preview

The selected 2.14 source is locked in
`new/sources/wapi-2.14.manifest.json`. All 19 category files have been verified
locally against their recorded hashes. Raw downloads stay in an ignored cache;
they are not fetched implicitly during ordinary builds.

The offline preview tools preserve the official OpenAPI 3.0.0 dialect and schema
alternatives. The reference renderer covers all 278 selected-source objects,
separates operation contexts, and exposes missing requirements and unreviewed
operational claims rather than inventing them.

The candidate contract has upstream validation issues, including array-valued
schema types with string enum members. It has not passed the publication gate.
Do not replace the working Explorer contract with the preview merely because
bundling succeeds. The active contract remains on WAPI 2.13.7; its separately
approved 37-field annotation repair below is not a 2.14 cutover.

### Appliance field-description preview

A separate offline preview now covers all 282 appliance-documented objects.
It retains source-authored descriptions for 6,151 parsed entries: 5,138 normal
fields, 1,007 search-only fields, and six delete arguments. Each entry includes
its source anchor and file hash, documented type, Create/default text, search
guidance, notes, and explicit related-field links when present.

This is source-backed enrichment, not newly verified behavior. Create/default
text remains unparsed documentation, not a typed OpenAPI default. Missing groups
and empty or unparsed groups are reported separately; unknown fields are not
silently counted as covered. All parsed entries have source descriptions, but
that does not establish complete extraction or complete operational review.

Run it from `new/`:

```bash
npm run preview:wapi214:fields
```

Read `test-results/wapi214-preview/appliance-fields/index.md` and
`coverage.json`. The preview currently records 527 undocumented groups and five
empty/unparsed groups. These are group-level evidence gaps, not counts of
missing fields. Only 26 exact normal-field targets have matching operational
claims; operation/schema-context source review remains zero. Claims do not
propagate to same-named search-only fields, delete arguments, or nested schemas.
The active object reference is unchanged.

#### Fault tolerant caching: availability versus freshness

The NIOS 9.1 operational review now covers `enable_ftc`,
`ftc_expired_record_timeout`, and `ftc_expired_record_ttl` at exactly the
`grid:dns` and `member:dns` normal-field targets. The
[vendor administration guide](https://docs.infoblox.com/space/nios91x/2291566184/Enabling+DNS+Fault+Tolerant+Caching),
reviewed for this guide, describes retaining expired recursive answers and
serving cached data when upstream resolution times out or returns SERVFAIL.
Availability can improve, but the answer may be stale. Recursion must be
enabled on the member; Grid configuration and member overrides are distinct.

The matching WAPI HTML describes `ftc_expired_record_timeout` as the retention
timeout in seconds, with a create default of 86400, and
`ftc_expired_record_ttl` as the expired record's TTL in DNS responses, with a
create default of 5. The administration guide's TTL wording also refers to
refresh and retention. That wording difference remains an explicit evidence
limit; it does not establish a precise refresh algorithm. Neither documented
default proves an existing member's effective setting.

The appliance HTML explicitly associates all three member fields with
`member:dns.use_ftc`. It is a shared override control, not three independent
service switches. The glossary describes use flags generally, but no FTC
write, implicit flag transition, outage behavior, or returned DNS TTL was
live-tested. These notes change neither schema constraints nor appliance
configuration. Exact claims and their limits remain in
`new/sources/nios-9.1-operational-claims.json`.

### Approved bounded compatibility preview

A separate derived artifact applies the approved compatibility policy. Its
manifest locks the original source category, pointer, node hash, action, and
expected transformation. It quarantines 474 invalid structural/type-label
enums while retaining their item schemas, and preserves 1,025 demonstrably
enum-invalid examples under provenance extensions instead of inventing valid
payloads. Raw downloaded sources and the lossless bundle remain unchanged.

An explicitly approved extension corrects only five threat-protection counter
schemas: `critical`, `informational`, `major`, `total`, and `warning` under
`ThreatprotectionStatisticsStatInfos`. Live schema projections identify scalar
unsigned integers, and the HTML describes event counts. The preview changes
their invalid object types to integers and retains the original type and
type-label enum in provenance metadata. It infers no integer format or bounds.
Evidence and its limitations are recorded in
`new/sources/wapi-2.14.counter-schema-evidence.json`.

One further, separately approved correction relocates the five allowed values
for `dtc:lbdn.types` from its array-level enum to `items.enum`. The original
enum and item-state hash remain in provenance metadata, with evidence locked
in `new/sources/wapi-2.14.dtc-types-evidence.json`. No collection-size constraint,
default, or other field was changed by this relocation.

An additional exact six-field approval covers the IPv4 and IPv6 network
switch-port polling, discovery-blackout, and port-control-blackout weekday
arrays. Their scalar weekday lists are relocated to `items.enum`, with original
values, item-state hashes, canonical source chains, and evidence retained in
`new/sources/wapi-2.14.network-schedule-evidence.json`. No scheduling function
was invoked and no other weekday occurrence was changed by this approval.

The subsequent explicit approval covers exactly the remaining 26 weekday
nodes in the hash-pinned proposal. Their evidence is retained separately in
`new/sources/wapi-2.14.remaining-weekdays-evidence.json`. All 1,511 preceding
manifest entries remain unchanged; the manifest now contains 1,537 entries.
All 32 weekday relocations are preview-only, with no inferred cardinality,
defaults, search behavior, or scheduling operations.

Nine further explicitly approved relocations cover the exact subscribe-settings,
recurring-restart services, and notification enum-array targets recorded in
`new/sources/wapi-2.14.enum-array-evidence.json`. All 1,537 preceding entries
remain unchanged; the manifest now contains 1,546 entries. Only the enum
placement changes, with original values and item-state hashes preserved.

The next explicit approval covers exactly 12 additional normal-field enum
arrays with matching canonical HTML and fresh schema lists. Their evidence is
retained in `new/sources/wapi-2.14.remaining-enum-array-evidence.json`.
The 1,546 preceding manifest entries remain unchanged; the manifest now has
1,558 entries. None of the four remaining multi-value function-input schemas
or the 58 structural-label nodes was changed by this approval.

A subsequent exact approval quarantined structural labels on 49 nodes:
both `enum` and `items.enum` on 47 arrays, and `enum` on two `SubObj` fields.
The 1,558 preceding entries remained unchanged; that stage produced 1,607
entries. Evidence is locked in
`new/sources/wapi-2.14.structural-label-evidence.json`, including the two
manually verified `next_available_vlan` output sections. Every target retains
its full original schema and `x-wapi-unresolved-shape: true`. No item type,
reference target, default, cardinality, or other constraint was inferred.

This is not constraint equivalence: removing an invalid constraint changes
what the derived schema accepts. The preview does not claim full correctness.
After the approved counter corrections, 54 item-enum relocations, and
49 structural-label quarantines, that stage reported **97 errors and zero
warnings**, plus **49 independent unresolved-shape blockers**. Quarantine
removes misleading enum labels; it does not validate the retained item/object
representations. No additional examples were replaced or quarantined.
No validation-rule settings were changed for the overlay.

Running from the repository root without the project configuration also
reports 88 warnings: one `info-license` warning and 87
`no-unused-components` warnings. These are not invalid-example warnings.
The existing `new/redocly.yaml` disables those two advisory rules; the
`no-enum-type-mismatch` errors remain enforced in both runs.

### Exact unresolved-node reconciliation

The earlier approved ten-node function package preserved the preceding 1,607
manifest entries and adds nine structural-label quarantines plus one
44-value item-enum relocation, bringing that stage to **1,617 entries**.
Exact evidence is locked in
`new/sources/wapi-2.14.function-enum-evidence.json`; no item types, references,
defaults, or other constraints were inferred.

At that stage, preview lint with the existing project configuration reported
**44 errors and zero warnings**, mapping to three function-input nodes:
the two record-copy `select_records` inputs and `restartservices.services`.
All three had String/array contradictions. Ordinary-field HTML and
captured-schema joins intentionally match none of these function contexts.

The **58 quarantined nodes** are tracked separately in `unresolvedShapes`:
56 arrays and two objects, spanning 341 additional operation contexts. Their
source hashes, original schemas, retained shapes, and publication-blocking
status remain visible independently of enum lint. The resolved syslog input
retains its own source-qualified context under `resolvedFunctionEnums`.
That stage's three remaining enum contexts, 341 shape contexts, and one
resolved context preserved all 345 original contexts. Publication remains
blocked; lower lint totals do not erase shape uncertainty.

CP-08 subsequently received exact approval for the two copy selectors.
The preview now relocates their unchanged 16-/23-value root enums to
`items.enum`; both properties were already arrays. Types, descriptions,
write-only flags, value order and other constraints are preserved. The
manifest contains **1,619 entries**, with all preceding 1,617 unchanged.
The original proposal stays immutable; approval and exact projections are
recorded separately in
`new/sources/wapi-2.14.copy-selector-approval-evidence.json`.

Fresh paired preview lint reports **five errors and zero warnings**,
all at `GridRestartservicesRequest.services`; no restart was executed or
authorized. The **58 shape blockers / 341 shape contexts** remain unchanged.
No active 2.13.7 schema, response alternative or preserved snapshot is changed.
The copy tests establish selected one-/two-item list behavior, not the full
enum vocabulary, empty arrays, null, duplicates or generated-client runtime
acceptance. No new live requests were made for CP-08; publication remains
blocked independently of this diagnostic reduction.

Three representative multi-type fields illustrate why replacing string
items with object schemas would be premature:

| Exact schema field | Pinned source description and label | Matching HTML alternatives |
| --- | --- | --- |
| `Orderedranges.ranges` | “ordered list of references”; label `range` | `range`, `ipv6range` |
| `DtcPool.monitors` | monitors related to the pool; label `dtc:monitor:http` | HTTP, ICMP, TCP, PDP, SIP, and SNMP monitor objects |
| `GridCloudapiVmaddress.associated_objects` | read-only list of references; label `fixedaddress` | Fixed addresses, IPv6 fixed addresses/ranges, leases, ranges, A/AAAA/host/address/PTR records |

For each row the pinned node is an array with string items and a singleton
enum at both array and item levels; it provides no item reference or
alternative schema. The corresponding source-qualified HTML anchors are
`orderedranges.ranges`, `dtc:pool.monitors`, and
`grid:cloudapi:vmaddress.associated_objects` in their matching object pages.
The approved quarantine preserves the original nodes and source hashes in
`wapi-2.14.structural-label-evidence.json`.

The first and third descriptions explicitly mention references, while the
HTML describes object arrays. That wording difference must remain visible:
it does not prove expanded JSON objects, and it does not justify narrowing
the field to its one quarantined type label. This comparison adds no runtime
evidence and leaves all three publication blockers in place.

Strict canonical HTML matching for ordinary fields remains unchanged. The matcher
requires the exact route object, normal-field signature, and linked struct
identities; ambiguous links, function-input grammar, and response wrappers do
not silently fall back to a name match. No additional correction is authorized
by the report. Its candidate, source, configuration, and evidence hashes are
recorded.
Function inputs and outputs cannot borrow ordinary object-field schema
evidence, even when their property names coincide. In particular,
`next_available_vlan` returns a documented `vlan` object array; ordinary
`network.vlans` and `ipv6network.vlans` have VLAN-link struct types. The latter
is not evidence for rewriting the function return type. The earlier two
function-return associations have been removed; approved value-enum
relocations did not depend on them.
An optional paired lint-metadata record binds the supplied lint result to those
hashes; without it, the report explicitly labels that association unlocked.

After generating the compatibility preview and a JSON lint report, run:

```bash
npm run review:wapi214:contract -- --lint-json path/to/lint.json
```

The result is under `test-results/wapi214-preview/reconciliation/`. The
reconciler makes no network calls, changes no constraints, and never converts
unmapped evidence into approval.

#### Function-specific source review

The separate function-source review covered all 13 original enum nodes.
Its evidence binds the
route owner, function name, input/output direction, and complete field chain
to the exact local WAPI 2.14 function section. Nested fields require the
function's canonical Type link to the matching struct; ordinary-field
metadata remains excluded. Source hashes and actual anchors are retained
in `reconciliation.json` and the approved function-evidence file. This is
offline documentation evidence, not runtime verification.

Nine original nodes used object-type names as singleton enum values; their
labels are now quarantined with unresolved shapes retained:

| Function | Direction and field | Documented array members |
| --- | --- | --- |
| `discovery.discovery_data_conversion` | Input `addresses` | `ipv4address` or `ipv6address` |
| `discovery.get_job_devices` | Output `devices` | `discovery:device` |
| `discovery.modify_sdn_assignment` | Input `sdn_networks` | `discovery:sdnnetwork` |
| `discovery.modify_vrf_assignment` | Input `vrfs` | `discovery:vrf` |
| `discovery.provision_network_dhcp_relay` | Input `interfaces` | `discovery:deviceinterface` |
| `grid:license_pool_container.allocate_licenses` | Input `license_pools` | `grid:license_pool` |
| `grid:threatinsight.move_blocklist_rpz_to_allow_list` | Input `rpz_cnames` | `record:rpz:cname` |
| `grid.upload_keytab` | Output `keys` | `kerberoskey` |
| `msserver:adsites:site.move_subnets` | Input `networks` | `network`, `networkcontainer`, `ipv6network`, or `ipv6networkcontainer` |

The source supports reviewing these labels for quarantine, **not** replacing
the retained string-item schemas with guessed references. In particular,
the first and last rows document alternatives that their single labels
cannot express. Object-array wording alone does not establish whether each
operation accepts references, expanded objects, or both.

The other four nodes require different treatment:

| Function input | Source comparison | Review disposition |
| --- | --- | --- |
| `zone_auth.copyzonerecords.select_records` | HTML says String; all 16 enum values match | CP-08 exact item-enum relocation approved/applied after scoped list/scalar testing |
| `zone_rp.copy_rpz_records.select_records` | HTML says String; all 23 enum values match | CP-08 exact item-enum relocation approved/applied after scoped list/scalar testing |
| `grid.restartservices.services` | HTML says String; all five enum values match | Keep scalar/array contradiction unresolved |
| `grid.test_syslog_connection.syslog_server.category_list` | Function links to `syslogserver`; its field says Enum values array and all 44 values match | Approved exact item-enum relocation applied; context retained |

Matching values do not resolve the first three shape contradictions.
The exact function sections in both preserved appliance snapshots use the
same String declarations for those three parameters. The examined sections
do not provide serialized request bodies, so their agreement is not wire
validation. The active 2.13.7 generated contract is derived from the older
HTML and is not an independent pinned 2.14 specification. Versioned parameter
text and file hashes are retained in
`test-results/lab-validation/scalar-contradiction-versioned-html.json`.
The later owned-zone experiments below supply scoped wire evidence for both
record-copy inputs: array selections worked while the scalar selections were
rejected. The subsequent exact CP-08 approval permitted only those two
item-enum relocations; one remaining enum node produces five diagnostics.
The conflicting source wording remains visible rather than being rewritten
as if all documentation and runtime evidence agreed.
The fourth row has a verified function-to-struct relationship; it is not
corroborated merely by a similarly named ordinary field. No function was
executed for that offline ten-node source review. The later owned-zone copy
experiments are recorded separately below; they did not invoke restarts,
license allocation, discovery reassignment, key upload, subnet moves, syslog
tests, or threat-insight functions.

The exact ten-node correction package is now **approved and applied only to
the compatibility preview**, with hash-locked evidence and regression checks.
The three scalar/array contradictions remain excluded. Quarantining the
nine labels leaves their serialization shapes unverified and does not
establish publication readiness.

#### Record-copy controls are not inheritance controls

The exact `zone_auth.copyzonerecords` function section says that records are
copied **from the matched source zone to another authoritative zone**.
`destination_zone` is mandatory. Two independent Boolean controls govern
destination handling:

| Parameter | Documented effect | Documented default |
| --- | --- | --- |
| `clear_destination_first` | Remove destination records before copying | False |
| `replace_existing_records` | Replace destination records by copying records | False |
| `select_records` | Choose record types; omission copies all records | Optional; omission is not an empty selection |

Clearing a destination is destructive to its stored records. Do not confuse
it with replacing a matching record, disabling a zone, or inheriting a
configuration setting. A successful copy response does not establish which
records were copied; verify destination contents separately. No output fields
are documented, so do not treat the function response as a record reference.

The `zone_rp.copy_rpz_records` section instead describes RPZ record/rule copying
between DNS views, with mandatory `dest_view` and `dest_zone`. Its clearing
control removes all destination records; its replacement description refers
to replacing existing records when duplicates are disallowed. Both controls
default to False, and omitting `select_records` copies all records. Do not
assume that this establishes same-view copy support or overwrite/conflict
behavior for every RPZ rule type.

Both functions exclude multiple object matches when used in an atomic
insertion operation. Prefer an exact, freshly verified source reference over
an ambiguous collection match. The function sections do not establish
disabled-zone prerequisites, member requirements, service activation effects,
or complete rollback behavior. This pass had no administration-guide
corroboration; those gaps remain explicit.

Source evidence is the preserved WAPI 2.14 HTML:
`objects/zone_auth.html#copyzonerecords` and
`objects/zone_rp.html#copy-rpz-records`, with file hashes retained in
the canonical function evidence. No restart is included in this review,
and configuration-copy evidence is not DNS/RPZ enforcement evidence.

#### RPZ rule action is not determined by record type alone

The preserved `record.rpz.cname.html` introduction describes several
QNAME-trigger rule actions using the same `record:rpz:cname` object:

| `canonical` value described by the source | Rule action described by the source |
| --- | --- |
| Empty | Block Domain Name — No Such Domain |
| `*` | Block Domain Name — No Data |
| Same as the record name | Passthru Domain Name |
| A different ordinary target, excluding the special cases above | Substitute Domain Name |

The source separately documents `infoblox-passthru` for wildcard passthrough;
do not assume that repeating a wildcard record name is equivalent. These are
policy encodings, not interchangeable examples of an ordinary CNAME target.
In particular, a copy selector for substitution rules must not be described
as selecting every possible CNAME-backed RPZ action.

The `record.rpz.a.html` introduction describes a different object:
`record:rpz:a` maps a domain name to a substitute IPv4 address in an existing
RPZ. Its required create fields are `name`, `ipv4addr`, and `rp_zone`.
The containing RPZ, DNS view, stored RDATA, and rule category all matter when
verifying a copied rule; an HTTP success or matching object type is insufficient.

These descriptions come from the preserved WAPI 2.14 object introductions
and required-field tables. They do not establish packet-level outcomes,
policy precedence, wildcard matching behavior, or active enforcement.
Any fixture using an ordinary substitution target must not be presented as
validation of the blocking or passthrough cases in this table.

#### Observed authoritative-copy behavior — 2026-12-07

An opt-in lab scenario used two uniquely owned, disabled authoritative zones,
source A/AAAA records, and a destination CNAME sentinel. Clearing and replacement
were explicitly false. The successful request used the destination zone's
freshly verified **object reference**, not its FQDN:

```json
{
  "destination_zone": "<verified-owned-destination-zone-reference>",
  "clear_destination_first": false,
  "replace_existing_records": false,
  "select_records": ["A", "AAAA"]
}
```

The source was also addressed by its freshly verified owned reference.
Three selection forms were tested independently, with destination copies
removed and absence checked between cases:

| `select_records` | Observed result | Destination verification |
| --- | --- | --- |
| `"A"` | HTTP 400; diagnostic identified `select_records` and an expected list | No selected records appeared |
| `["A"]` | HTTP 200 | A copied with expected address; AAAA absent |
| `["A","AAAA"]` | HTTP 200 | Both copied with their expected addresses |

The destination sentinel remained unchanged, source record contents stayed
unchanged, both zones remained disabled, and copied records retained the
ownership comment needed for verified cleanup. These checks establish this
fixture's stored-record behavior, not a general guarantee for every record
type, overwrite policy, view arrangement, or service effect.

Run `mxd3zh1l6bpgkaas` completed with 98 requests, including 16 mutation
requests, and cleanup passed. Evidence is
`test-results/live-lab/mxd3zh1l6bpgkaas/result.json` (SHA-256
`bf4fd2c77c7d25bfdf592f98c0ddb37094cb2edb682ecd522704afb842f5ad30`).
Two preceding 87-request runs remain recorded as inconclusive: all three
forms encountered invalid-reference errors when the destination FQDN was
supplied. Those errors did not establish selection-shape support, and their
cleanup passed. They are not rewritten as successful tests.

An independent GET-only audit subsequently checked 59 identities across all
12 persisted lab runs and found zero retained resources. Its evidence is
`test-results/lab-validation/cleanup-verification-copy-final-20261207.json`.
No RPZ copy function, restart, threat-protection request, member join, or
interface enablement was included. TLS identity remained unverified under
the explicit lab opt-in. RPZ selection shape and restart-input shape remain
unverified; the scoped authoritative-copy finding needs separate exact
approval before any schema correction.

#### Observed same-view RPZ-copy behavior — 2026-12-07

The separate opt-in RPZ scenario used two uniquely owned, disabled `LOCAL`
RPZs with policy `GIVEN`, both in the existing default DNS view. It created
an ordinary CNAME-substitution rule and an A-substitution rule in the source,
plus a CNAME sentinel in the destination. No new DNS view was created.

For this function the successful destination arguments were the **view name
and RPZ name**, unlike the authoritative-copy destination reference:

```json
{
  "dest_view": "<existing-view-name>",
  "dest_zone": "<owned-destination-RPZ-name>",
  "clear_destination_first": false,
  "replace_existing_records": false,
  "select_records": ["SubstituteCName", "SubstituteARecord"]
}
```

Do not infer a parameter's reference-versus-name representation merely from
its documented String type, or copy that representation between functions.
The matched source was addressed by its freshly verified owned reference.

| `select_records` | Observed result | Destination verification |
| --- | --- | --- |
| `"SubstituteCName"` | HTTP 400; diagnostic identified `select_records` and an expected list | No selected rules appeared |
| `["SubstituteCName"]` | HTTP 200 | CNAME substitution copied; A substitution absent |
| `["SubstituteCName","SubstituteARecord"]` | HTTP 200 | Both substitution rules copied |

The copied rules' RDATA, destination `rp_zone`, view, ownership comment,
and current references were verified independently of the function response.
The sentinel, source contents, zone disable flags, RPZ type, and policy
remained unchanged. Known destination copies were removed and absence checked
between selection cases.

Run `mxd7hxpxfxx26ca4` completed with 98 requests, including 16 mutation
requests, and cleanup passed. Evidence is
`test-results/live-lab/mxd7hxpxfxx26ca4/result.json` (SHA-256
`a62406bb6ffe4c596c22cad210583e071c56567299054e78d45659a026c33b73`).
An independent GET-only audit then checked 66 identities across all 13
persisted lab runs and found zero retained resources; see
`test-results/lab-validation/cleanup-verification-rpz-copy-final-20261207.json`.

This establishes same-view copying for the tested substitution fixtures,
not cross-view behavior, every RPZ action, record-conflict handling,
clearing/replacement enabled, or DNS policy enforcement. The omission/default
selection case was not exercised. No service restart, threat-protection
request, view mutation, member join, or interface enablement was included.
TLS identity remains unverified. The live evidence does not itself authorize
another schema correction; restart-input serialization remains unverified.

The additional schema-only run queried the root and 16 scheduling-related object
schemas successfully: 17 requests, zero failures, and no skipped requests.
Six earlier object schemas are retained with explicit cached provenance, not
counted as fresh reads. Use this separate evidence mode with:

```bash
npm run live:assess:wapi214 -- --schedule-schemas
```

It writes `test-results/live-wapi214/schedule-schemas.json` without overwriting
the earlier evidence artifact. The reconciler accepts that file through
`--live-json`. These are metadata reads only; no schedules, service restarts, or
configuration changes were executed. TLS identity remained unverified under the
explicit lab opt-in.

The subsequent enum-schema batch uses a separate fixed ten-object allowlist:

```bash
npm run live:assess:wapi214 -- --enum-schemas
```

It writes only `test-results/live-wapi214/enum-schemas.json`. The observed run
completed 11 GET requests (root plus ten object schemas), with zero failures
or skips, and retained eight original schemas with explicit cached provenance.
The earlier `result.json` and `schedule-schemas.json` artifacts are unchanged.
Twelve normal-field enum-array nodes acquired matching canonical HTML lists
and captured schema values, and their exact relocations were subsequently
approved and applied. At that stage, the four remaining multi-value function-input nodes had no such
ordinary-field match; scalar-looking function documentation must not be
converted to array semantics by analogy.

Structural labels were a different problem: moving a type label to
`items.enum` would retain a literal-only restriction. The approved quarantine
therefore removes both enum locations where applicable, but still does not
prove the remaining item shape. No object reference, expanded representation,
or permissive item schema is inferred from a type name. The persistent shape
inventory blocks publication independently of lint. Nine function-only
singleton arrays were still outside that earlier quarantine; their subsequent
exact approval added them to the current 58-node shape inventory.

### Separate active-client annotation repair

The active WAPI 2.13.7 generator previously inferred `format: date-time` from
descriptive words such as UPDATE or TIME even when the source declared a
literal String enum. A separate explicit approval covers exactly 37
source-confirmed fields. Their repair removes only the false `format`
annotations; wire types, enum values and order, paths, response alternatives,
and the WAPI version are unchanged.

`new/sources/wapi-2.13.7-date-enum-approval.json` records exact preserved-HTML
anchors, file hashes, field/function identities, source values, and pre-repair
node hashes. The focused regression check reconstructs the baseline and
compares the entire contract, allowing only the approved 37 format deletions.
It is included in `npm test`; it validates evidence without rewriting it.

This is not permission to patch generated Java adapters or simplify response
alternatives. The preceding JDK 21 consumer run exposed both false date formats
and duplicate generated adapter declarations. The regenerated JDK 21 consumer
matrix passes six consumers and records one Java warning. Direct compilation
still exits 1: 134 errors remain, down from 372 before the format repair.
That initial log displayed only the first 100. Subsequent offline expanded
diagnostics classified all 134 as duplicate generated locals across 20 models;
see `JAVA_CONSUMER_INVESTIGATION.md`. No tracked Java fix is adopted. This is
not a Java compile pass, even though the advisory matrix command exits zero.

Run the separate preview with:

```bash
npm run preview:wapi214:compatibility
```

Its output is
`test-results/wapi214-preview/openapi.compatibility-preview.json`. Do not
substitute it for the active Explorer specification.

Source-reviewed operational claims are recorded individually in
`new/sources/nios-9.1-operational-claims.json`; that ledger is not exhaustive or
human-approved. Ordinary official descriptions and source-reviewed operational
claims have separate coverage measures.

From `new/`, prepare and inspect the preview explicitly:

```bash
npm run source:wapi214:fetch
npm run preview:wapi214
npm run test:wapi-source
npm run test:wapi-preview
```

The first command permits downloads of missing pinned files. It does not
overwrite an existing file with a hash mismatch. The preview output remains
under ignored `test-results/wapi214-preview/`, not the published documentation.

## Comparison sources

### Appliance HTML snapshot

The supplied `current/10.113.21.86/wapidoc/` snapshot identifies itself as WAPI
2.14. It contains documentation for all four objects absent from the selected
Swagger inventory: `hsm:safenetgroup`, `hsm:thalesgroup`, `record:dtclbdn`, and
`request`. Their absence from that inventory is a source-coverage difference,
not evidence of runtime removal. The snapshot's version label does not establish
the appliance build, enabled licenses, or live API behavior.

The two older HSM pages do contain explicit lifecycle guidance:
`hsm:safenetgroup` is marked deprecated with a direction to use the Thales Luna
object, and `hsm:thalesgroup` is marked deprecated with a direction to use the
Entrust nShield object. Current object names include `hsm:thaleslunagroup` and
`hsm:entrustnshieldgroup`. This establishes documented deprecation, not a
tested alias or a safe mechanical rename of request payloads.

The NIOS 9.1 HSM guide confirms the Thales Luna and Entrust
nShield integrations. It also warns that deleting an HSM or HSM group is
permanent rather than recoverable from the Recycle Bin, and that key lifecycle
management is handled by the HSM, not NIOS. No HSM mutation or migration was
performed in this assessment.

Both appliance HTML inventories contain the same 282 object names; the selected
Swagger inventory contains 278. This is a different comparison from the
272-to-278 matched official-specification comparison below. After removing
markup and normalizing whitespace and version labels, 260 outer object-section
texts differ and 22 are identical. These are text-change counts, not counts of
semantic changes or verified behavior.

The snapshot also documents `record:cname.rr_precondition_instructions` and
function invocation by appending a function name to a resource URL. These agree
with the reviewed NIOS 9.1 feature descriptions. Conditional
CNAME operations can remove conflicting A/AAAA records; do not test them against
existing records without a separately approved disposable-resource plan.

The offline snapshot comparison can be reproduced from `new/`:

```bash
node --test scripts/compare-appliance-snapshot.test.mjs
node scripts/compare-appliance-snapshot.mjs
```

Its report remains under ignored `test-results/appliance214-assessment/`.
It records source hashes and documentation differences, not successful appliance
tests or complete semantic validation of constraints.

### Matched official specification comparison

The comparison uses the official Infoblox `nios-swagger` exports for **both**
versions at commit `316cc8017f562d7672894f0018781d6a5b85d513`, rather than
comparing two unrelated generator formats:

- [Official WAPI 2.13.7 category specifications](https://github.com/infobloxopen/nios-swagger/tree/316cc8017f562d7672894f0018781d6a5b85d513/swagger-ui/openspec/v2.13.7)
- [Official WAPI 2.14 category specifications](https://github.com/infobloxopen/nios-swagger/tree/316cc8017f562d7672894f0018781d6a5b85d513/swagger-ui/openspec/v2.14)

Each version contains 19 category files. The tool records each source URL and
SHA-256 hash, keeps categories separate to prevent schema-name collisions, and
validates the declared version and server path.

The official specifications are useful structured evidence, but their object
coverage is not identical to this project's legacy-derived reference. A missing
entry alone does not prove runtime removal.

## Observed object differences

The published comparison contains 272 category-qualified object entries before
and 278 afterward. These six collection names appear only in the 2.14 input:

- `azurednstaskgroup`
- `azureuser`
- `gcpdnstaskgroup`
- `gcpuser`
- `multiregions`
- `membercloudsync`

No object entry was removed from these matched category inventories. This is
not proof that no appliance-specific object was removed or deprecated.

## Observed field and operation differences

The comparison records 1,097 operations before and 1,298 afterward, including
function operations. These are operation counts, not counts of object types.

The field comparison identifies 3,280 added occurrences, 77 removed occurrences,
and 880 changed occurrences. The unit is a field path within a category,
object, request/response, operation, and media-type context. The same field
can therefore occur several times, including in response wrappers. These are
**not counts of unique new or removed WAPI fields**.

Changes include descriptions, read-only flags, enum values, and types. Required
flags describe the immediate containing schema; they do not automatically mean
that a field is mandatory for every request.

Neither input uses an explicit `deprecated: true` flag on the inventoried fields
or operations. Both contain deprecation wording in 70 field occurrences.
Wording must be reviewed in context: absence of a flag does not establish that
an object is supported indefinitely, and a textual mention is not itself a
confirmed deprecation.

### Confirmed BFD field removal

The NIOS 9.1 **Changes to Default Behavior** document explicitly
states that BFD authentication was removed and identifies these removed
`bfdtemplate` fields:

- `authentication_key`
- `authentication_key_id`
- `authentication_type`

Their removal also appears in the matched official specification comparison.
This is a confirmed removal, not merely a deprecation label. The fields remain
in the older reference because that baseline has not yet been replaced.

There is a source wording discrepancy: the appliance snapshot's `bfdtemplate`
introduction says these fields are "deprecated from NIOS 9.1.0 onwards," whereas
the NIOS 9.1 behavior document explicitly says "removed." Keep both observations
visible. The snapshot wording is not evidence that reads or writes using those
fields still work on the target appliance.

The snapshot no longer lists the three authentication fields in its field
sections. It adds `uuid` and changes the documented defaults for
`min_rx_interval` and `min_tx_interval` from 100 to 300. This supports the
release guidance's field-removal and timer-default changes, but does not
establish the configured values of existing templates.

## Behavior changes requiring careful migration

NIOS 9.1 documents virtual endpoints for function calls while retaining the
`_function` approach. Validate each object's exact function path, method, and
arguments rather than constructing new endpoints by assumption.

The NIOS 9.1 behavior document also contains conflicting descriptions of
same-CIDR network/container insertion order: its DHCP discussion describes one
order, while its WAPI discussion describes the reverse. Do not publish either
as an established automation rule until a target-version reference or an
approved appliance test resolves the conflict.

## Reproduce the assessment

From `new/`, run the focused fixture tests:

```bash
node --test scripts/compare-wapi-versions.test.mjs
```

Fetch the pinned public source files and generate comparison evidence:

```bash
node scripts/compare-wapi-versions.mjs --fetch
```

This command makes read-only public downloads, not appliance calls. Outputs are
stored under ignored `test-results/wapi-comparison/`. The detailed report retains
request/response context; the compact summary separates object membership,
field membership, attribute changes, and lifecycle indicators.

Local rechecks can use `--before-dir` and `--after-dir`. Offline inputs have
unverified origin unless their hashes are independently matched to the recorded
official downloads.

## Historical read-only appliance assessment

Credentials are now available through the execution environment, and read-only
checks confirmed WAPI 2.14. The appliance advertises 280 objects: all 278 in the
selected Swagger inventory plus `record:dtclbdn` and `request`. The two older
HSM names are documented in the HTML but not advertised by this appliance; this
does not establish their global lifecycle status.

The bounded assessment completed 12 requests and skipped the two unadvertised
HSM schemas. Eleven requests returned HTTP 200; the `request` schema request
returned HTTP 400. Plain and wrapped/paged `record:a` reads both returned one
item. A schema request is not a successful test of an object's operational
methods.

Live schema fields no longer include the three BFD authentication fields.
`sharednetwork.networks`, host address lists, and `authpolicy.auth_services`
advertise array element types rather than literal enum constraints. Nested
threat-protection count fields advertise `unsigned long integer`; VLAN links
still use a `subobj` label. These observations narrow the upstream questions,
but do not automatically establish JSON representations or authorize generic
overlay changes. The five counter type corrections above received separate,
explicit approval; other observations remain evidence for review.

The initial broader example probe did not pass: generic reads returned HTTP 400
for `fileop`, `allrpzrecords`, and `dhcp:statistics`, and the
`threatprotection:statistics` data read timed out. The validator now uses
existing-resource context instead of treating every object as a generic list.
The contextual DHCP-statistics read succeeded. The resulting run recorded
**16 passed, zero failed, and three skipped**, including root-schema validation
and a network-context lookup among the passes.

The skips in that run remain coverage gaps: ordinary `fileop` retrieval is
unsupported, no RPZ zone was available for the RPZ-record probe, and the
previously timed-out threat-protection query was not repeated to obtain a
passing result. No RPZ zone was created by that historical read-only run.
Failures are counted honestly and later probes continue after per-request
errors. Sanitized results are in `test-results/live-examples/result.json`.

The initial Go-client run failed its record-read probe despite three
other successful reads. A direct GET with the same return-field projection
subsequently returned HTTP 200 and one item, and a second Go-client run passed
all four read probes. The first failure remains recorded; its cause is not
established. The pinned client's conversion of empty collection results into
`NotFoundError` explains the error mechanism, not why that request was empty.
No regex was sent in that probe, and no error suppression was added.

From `new/`, the bounded schema and record-read assessment is available as:

```bash
npm run live:assess:wapi214
```

It uses environment credentials and writes only sanitized evidence under
ignored `test-results/live-wapi214/`. The separate Go projection diagnostic is
in `go-query-diagnostic.json`; the later successful Go run is recorded under
`test-results/live-go-client/read-only/20261205173819-6d26b5/`. A passing
four-probe run is not complete code-set or mutation validation.

### Additional field evidence and approval boundaries

The appliance's `dtc:lbdn.types` schema reports an array of enum values
`A`, `AAAA`, `NAPTR`, `CNAME`, and `SRV`. The matching HTML says "Enum values
array" and lists the same set; the NIOS 9.1 LBDN creation guide
also describes selecting those response types. The exact DTC relocation above
was explicitly approved on that evidence; this does not authorize relocating
other array-level enums.

Keep `GridRestartservicesRequest.services` unresolved: its HTML displays a
singular string type while describing a list. Likewise, a shared scheduling
struct's weekday enum does not validate every copied schema occurrence without
an established consumer relationship. No restart function was invoked.

Those historical runs used the explicit `WAPI_ALLOW_INSECURE_TLS=1` opt-in.
Certificate identity was not verified. No mutations, service restarts, or conditional DNS
deletions were performed, and no password or raw record data is stored in the
assessment. Live checks must explicitly select `v2.14`; existing validation
scripts otherwise default to the older reference version.

## Disposable-lab validation

The operator has authorized CRUD mutations and regex validation on the
disposable lab and reports RPZ and threat-protection licenses installed.
Tests use uniquely named, test-owned resources rather than modifying existing
fixtures. Ownership must be rechecked before updates or deletion, and cleanup
must be verified after both successful and failed tests. API evidence must
distinguish configuration storage from active service behavior.

**Threat-protection rules and statistics are blocked.** The operator reports
that management interfaces are not enabled. These checks must wait until an
additional suitable member is joined and available for testing; installing a
license does not remove that prerequisite. The example validator reports six
related probes as `blocked` without sending them, including when the older
slow-statistics opt-in is set. No interfaces are enabled, members joined, or
services restarted by the current validation work.

The lab runner selects WAPI 2.14 explicitly. Its default dry run is offline:

```bash
npm run live:validate:lab -- --dry-run
```

Execution additionally requires `WAPI_LAB_MUTATION=1`, the fixed approved lab
host, and environment credentials. It exercises authoritative-zone/A-record
CRUD, fixture-scoped regex searches, disabled dual-stack host CRUD with
per-address DHCP explicitly off, and local-RPZ/CNAME storage when the
required server configuration is available. Per-run sanitized results and
cleanup recovery information remain in ignored `test-results/live-lab/`.
Read-only preflight evidence is separate under `test-results/lab-validation/`.
No test outcome is established merely by generating a plan.

### Observed lab results — 2026-12-06

The completed owned-fixture run passed authoritative-zone/A-record CRUD, nine
search cases, local-RPZ/CNAME CRUD, and aggregate-record correlation. It made
52 requests, including 12 fixture mutations, with no threat-protection
requests. Both zones were disabled test fixtures; no DNS enforcement, member
configuration change, interface enablement, or restart was tested.

A subsequent dual-stack host run (`mxblcrruqa9yl505`) also passed, making
71 total requests including 15 fixture mutations, with cleanup passed and no
threat-protection requests. Both `ipv4addrs` and `ipv6addrs` accepted arrays
of address objects on create and update. Default, explicit top-level, and
nested read projections returned object arrays before and after the update;
the requested addresses and explicit `configure_for_dhcp=false` values were
verified. Default/top-level objects also included server-added identity
fields; nested projections returned fewer fields. Child address references
were not treated as independently creatable or deletable resources.

These 16 bounded observations are recorded in that run's `result.json`.
They establish this fixture's request/read representations, not complete
coverage of all host options, mixed address forms, or inherited values.
The two host fields remain among the 58 serialization-shape publication
blockers; no schema correction or blocker removal follows automatically.

The search cases cover exact matching, anchored prefixes, unanchored
substrings, alternation, case-insensitive matching, comment regex, and a valid
zero-match result. The lab rejected malformed `[` and unsupported `name!~`
queries with HTTP 400. Those rejections are verified negative cases, not
evidence that negated regex is supported. Live metadata for `record:a.name`
and `comment` advertises only `=`, `:`, and `~`.

`allrpzrecords.name` was relative while the direct CNAME name was fully
qualified. The aggregate's `record` field was an expanded associated object,
despite its String type label in the supplied HTML. Verification used that
object's current `_ref`, identity, ownership marker, canonical value, zone,
view, and type, plus a fresh direct CNAME read. It did not equate the synthetic
aggregate reference with the underlying record reference or change a schema
constraint based on this observation.

Cleanup passed. Before the subsequent host run, a separate GET-only audit checked 32 persisted identities
across all eight implementation/diagnostic runs and found none remaining.
Earlier failed-run evidence is retained, including one cleanup failure
followed by ownership-checked recovery; it is not rewritten as a successful
test. The final successful run is under
`test-results/live-lab/mxbkkwbt2go18tkj/`, and the independent audit is
`test-results/lab-validation/cleanup-verification.json`.

The separate contextual read-only assessment recorded 11 passed, zero failed,
two skipped, and six environment-blocked checks. It sent zero
threat-protection requests. Its RPZ-context skip is distinct from the later
owned-fixture RPZ test; fixtures were removed rather than retained for future
unscoped probes. TLS identity remained unverified under the explicit lab
opt-in.

### References can change during updates

The supplied WAPI 2.14 POST/PUT reference documents both reference strings and
object responses containing `_ref`, including UUID-bearing responses where
supported. Use the returned reference rather than assuming every successful
mutation returns a bare string. After PUT, retain the new `_ref` before
verification or subsequent operations; an update can invalidate the previous
reference even though the object still exists.

A cleanup GET returning 404 for an old reference does not alone establish
absence. Resolve only the exact owned identity and view, validate its ownership
marker, and recheck its current reference before deletion. Ambiguous matches,
ownership changes, and non-404 errors must stop deletion rather than broaden
the search. Failed child cleanup must retain the parent zone to prevent a
cascading delete.

### RPZ storage is not DNS enforcement

The [local RPZ administration guide](https://docs.infoblox.com/space/nios91x/2291565404/Configuring+Local+RPZs)
requires a primary Grid name server for local-RPZ deployment. The WAPI HTML
documents an empty create default for `grid_primary`; that alone does not prove
an unassigned zone will be accepted or usable. The
[recursion guide](https://docs.infoblox.com/space/nios91x/2291925918/Enabling+Recursion+for+RPZs)
also requires DNS recursion for RPZ policy enforcement.

`rpz_policy=GIVEN` selects rule-level actions. The log-only `DISABLED` policy
override is distinct from disabling an entire zone with `disable`; other RPZ
zones can still take precedence. A disabled zone preserves configuration, so
storage tests do not establish that recursive clients receive rewritten DNS
answers. These source-qualified explanations do not authorize member
assignment, recursion changes, or restarts, and add no executable constraints.

## Work remaining before cutover

1. Use the approved pinned official WAPI 2.14 specifications as the target
   source, with explicit acquisition and hash verification. A complete legacy
   HTML export is not a prerequisite for this selected migration path.
2. Reconcile target coverage with the preserved legacy reference.
3. Validate verbose operational descriptions and inheritance claims per object
   and field through matching documentation sources.
4. Verify search modifiers for target-version fields, including objects that
   do not support regex searching.
5. Update generators, examples, OpenAPI, Explorer defaults, and provenance
   together; do not simply replace version strings.
6. Run the project's migration, safety, browser, accessibility, visual, and
   downstream-consumer checks.

## Vendor evidence

- [Changes to Default Behavior — NIOS 9.1.x](https://docs.infoblox.com/space/nios91x/2291564566/Changes+to+Default+Behavior).
- [NIOS 9.1.0 — What's New](https://docs.infoblox.com/space/nios91x/2292482084/9.1.0+-+What's+New); individual feature details require their linked references.
- [Managing DNS Traffic Control LBDNs — NIOS 9.1.x](https://docs.infoblox.com/space/nios91x/2322333880/Managing+DNS+Traffic+Control+LBDNs); creation and modification/test-dialog sections have different displayed type lists, so their contexts must remain distinct.
- [About HSM Signing — NIOS 9.1.x](https://docs.infoblox.com/space/nios91x/2291368372/About+HSM+Signing); product integration and lifecycle guidance is not proof of WAPI alias compatibility.
