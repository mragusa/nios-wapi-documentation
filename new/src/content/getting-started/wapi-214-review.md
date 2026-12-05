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
bundling succeeds. The existing published source remains unchanged.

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
missing fields. Only 14 exact normal-field targets have matching operational
claims; operation/schema-context Glean review remains zero. Claims do not
propagate to same-named search-only fields, delete arguments, or nested schemas.
The active object reference is unchanged.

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

This is not constraint equivalence: removing an invalid constraint changes
what the derived schema accepts. The preview does not claim full correctness.
After the counter corrections, DTC relocation, 32 approved weekday
relocations, and nine further approved enum-array
relocations, validation from `new/` with the existing project configuration
reports **314 errors and zero warnings**. Meaningful array-value lists,
ambiguous reference representations, and VLAN object types
remain unresolved. No additional examples were replaced or quarantined.
No validation-rule settings were changed for the overlay.

Running from the repository root without the project configuration also
reports 88 warnings: one `info-license` warning and 87
`no-unused-components` warnings. These are not invalid-example warnings.
The existing `new/redocly.yaml` disables those two advisory rules; the
`no-enum-type-mismatch` errors remain enforced in both runs.

### Exact unresolved-node reconciliation

The 314 diagnostics correspond to 74 schema nodes: 56 singleton enum arrays,
16 multi-value enum arrays, and two VLAN object schemas. They are not 314 unique
fields. The offline reconciler maps all diagnostics to exact source pointers
and records 429 operation contexts without traversal gaps. Schema projections
corroborate 21 nodes through exact object/property chains; 53 lack that match.
A match is field-schema evidence, not validation of every
operation in which that field appears.

Strict canonical HTML chains match 59 nodes, leaving 15 unmapped. The matcher
requires the exact route object, normal-field signature, and linked struct
identities; ambiguous links, function-input grammar, and response wrappers do
not silently fall back to a name match. No additional correction is authorized
by the report. Its candidate, source, configuration, and evidence hashes are
recorded.
An optional paired lint-metadata record binds the supplied lint result to those
hashes; without it, the report explicitly labels that association unlocked.

After generating the compatibility preview and a JSON lint report, run:

```bash
npm run review:wapi214:contract -- --lint-json path/to/lint.json
```

The result is under `test-results/wapi214-preview/reconciliation/`. The
reconciler makes no network calls, changes no constraints, and never converts
unmapped evidence into approval.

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

Run the separate preview with:

```bash
npm run preview:wapi214:compatibility
```

Its output is
`test-results/wapi214-preview/openapi.compatibility-preview.json`. Do not
substitute it for the active Explorer specification.

Source-reviewed operational claims are recorded individually in
`new/sources/nios-9.1-operational-claims.json`; that ledger is not exhaustive or
human-approved. Ordinary official descriptions and Glean-reviewed operational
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

The Glean-retrieved NIOS 9.1 HSM guide confirms the Thales Luna and Entrust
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
with the NIOS 9.1 feature descriptions retrieved through Glean. Conditional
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

The Glean-retrieved NIOS 9.1 **Changes to Default Behavior** document explicitly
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

## Read-only appliance assessment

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

The skips remain coverage gaps: ordinary `fileop` retrieval is unsupported;
no RPZ zone was available for the RPZ-record probe; and the previously timed-out
threat-protection statistics data read now requires explicit opt-in. No RPZ
zone was created and the slow query was not repeated to obtain a passing result.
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
array" and lists the same set; the Glean-retrieved NIOS 9.1 LBDN creation guide
also describes selecting those response types. The exact DTC relocation above
was explicitly approved on that evidence; this does not authorize relocating
other array-level enums.

Keep `GridRestartservicesRequest.services` unresolved: its HTML displays a
singular string type while describing a list. Likewise, a shared scheduling
struct's weekday enum does not validate every copied schema occurrence without
an established consumer relationship. No restart function was invoked.

These lab runs used the explicit `WAPI_ALLOW_INSECURE_TLS=1` opt-in. Certificate
identity was not verified. No mutations, service restarts, or conditional DNS
deletions were performed, and no password or raw record data is stored in the
assessment. Live checks must explicitly select `v2.14`; existing validation
scripts otherwise default to the older reference version.

## Work remaining before cutover

1. Use the approved pinned official WAPI 2.14 specifications as the target
   source, with explicit acquisition and hash verification. A complete legacy
   HTML export is not a prerequisite for this selected migration path.
2. Reconcile target coverage with the preserved legacy reference.
3. Validate verbose operational descriptions and inheritance claims per object
   and field through matching Glean sources.
4. Verify search modifiers for target-version fields, including objects that
   do not support regex searching.
5. Update generators, examples, OpenAPI, Explorer defaults, and provenance
   together; do not simply replace version strings.
6. Run the project's migration, safety, browser, accessibility, visual, and
   downstream-consumer checks.

## Vendor evidence

- [Changes to Default Behavior — NIOS 9.1.x](https://docs.infoblox.com/space/nios91x/2291564566/Changes+to+Default+Behavior), retrieved through Glean.
- [NIOS 9.1.0 — What's New](https://docs.infoblox.com/space/nios91x/2292482084/9.1.0+-+What's+New), discovered through Glean; individual feature details require their linked references.
- [Managing DNS Traffic Control LBDNs — NIOS 9.1.x](https://docs.infoblox.com/space/nios91x/2322333880/Managing+DNS+Traffic+Control+LBDNs), retrieved through Glean; creation and modification/test-dialog sections have different displayed type lists, so their contexts must remain distinct.
- [About HSM Signing — NIOS 9.1.x](https://docs.infoblox.com/space/nios91x/2291368372/About+HSM+Signing), retrieved through Glean; product integration and lifecycle guidance is not proof of WAPI alias compatibility.
