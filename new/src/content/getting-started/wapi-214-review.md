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

### Approved bounded compatibility preview

A separate derived artifact applies the approved compatibility policy. Its
manifest locks the original source category, pointer, node hash, action, and
expected transformation. It quarantines 474 invalid structural/type-label
enums while retaining their item schemas, and preserves 1,025 demonstrably
enum-invalid examples under provenance extensions instead of inventing valid
payloads. Raw downloaded sources and the lossless bundle remain unchanged.

This is not constraint equivalence: removing an invalid constraint changes
what the derived schema accepts. The preview does not claim full correctness.
Contract validation still reports **624 errors**. Meaningful array-value lists,
ambiguous reference representations, and conflicting object/count types remain
uncorrected pending field-specific evidence. Validation rules have not been
disabled.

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
