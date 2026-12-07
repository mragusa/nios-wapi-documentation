# Historical example-path review [CP-21-VERSIONS-01]

**Scope:** seven indexed blocks with literal WAPI paths other than 2.13.7.
This is a contextual documentation review, not a compatibility test.
No source examples, contracts or inventory classifications were changed.

## Evidence and selection

- Baseline: `4893e13a`.
- Index: `new/sources/documentation-example-inventory.json`, SHA-256
  `a95b186743816991f954d734b1e54def0ee9d3b928a126d5d2a7778ce938494e`.
- Review ledger: `new/sources/example-historical-version-review.json`,
  SHA-256 `46efa4831a2dafd6dbaa620a7c1a51cb9a80e23cbd367511700383995cc02730`.
- All seven source/body hashes and locators were checked. The ledger retains
  full record IDs and source references, not raw bodies, host addresses,
  authentication data or response references.

There are two source files: the preserved 2.13.7 `wapidoc/index.html` and
[the modern Methods guide](new/src/content/getting-started/methods.md).
The modern inheritance block contains three GET illustrations; block counts
are therefore not independent request or live-test counts.

## Findings

| Record prefix | Source lines | Literal version | Context / disposition |
| --- | --- | --- | --- |
| `dd4d58527dc6` | Modern Methods 116–126 | 2.10.3 | Three inheritance illustrations. Surrounding prose states support starts with 2.10.2; the paths are consistent with that threshold, not proof of acceptance. |
| `93b0df04448c` | Legacy index 995–1005 | 1.0 | Retained API-root schema illustration. Do not infer present-day 1.0 support or silently upgrade the snapshot. |
| `0f4bbd1735d5` | Legacy index 1008–1039 | 2.5 | Root schema with schema-description format version 2. Requested WAPI version and schema-description version are different dimensions. |
| `f1207b1e645b` | Legacy index 1177–1184 | 1.4 | Prose explicitly illustrates a `networkview` schema fetch. The modern `grid` example is conceptually related, not an identical request. |
| `81f01dba0d97` | Legacy index 1280–1314 | 2.10.3 | Basic inheritance: prose says “grid” but the URL targets `network`. Preserve the source contradiction; modern prose is already neutral. |
| `0096232c4e56` | Legacy index 1360–1395 | 2.10.3 | Multiple-inheritance illustration for `network.pxe_lease_time`, corresponding to a modern example. |
| `aa965b896d25` | Legacy index 1415–1447 | 2.10.3 | Inherited list-of-structs illustration for `network.options`, corresponding to a modern example. |

“Retained versioned illustration” describes observed source context; it does
not establish author intent, compatibility or an absence of defects.

### Modern/legacy relationships

The three legacy inheritance examples match the modern block's path/query
illustrations after markup and whitespace normalization. Their raw bodies are
not identical. The ledger preserves the three relationships and normalized
fingerprints without copying the requests.

The modern schema section (lines 80–114) uses 2.13.7 API-root and `grid`
examples. That does not independently prove support for the legacy 1.0,
1.4 or 2.5 requests.

### Legacy wording contradiction

Legacy index lines 1310–1313 describe the “grid” object's
`ipam_threshold_settings` but use a `network` URL. The modern Methods guide
does not repeat the grid-specific assertion. No snapshot repair or modern
wording correction is needed for this batch; the operational ownership and
inheritance semantics still require matching-version evidence.

## Validation and limits

The selection contains exactly seven unique indexed IDs. All referenced
source/body hashes match; three normalized inheritance relationships match;
the original index remains unchanged. No example or appliance request was
executed and no runtime defect or compatibility result is asserted.

Source banner version, literal request version and schema-description format
version must remain distinct. A context review does not make an example
runnable, establish query encoding, or validate returned/effective values.

Next work: syntax/request-parity review of selected examples and separately
bounded operational evidence. Do not replace historical paths merely to make
all strings equal to the active version.
