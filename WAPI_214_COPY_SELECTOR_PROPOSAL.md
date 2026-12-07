# Exact WAPI 2.14 copy-selector proposal [CP-02]

**Status: awaiting explicit approval. No correction has been applied.**

The approved ten-node package in
[WAPI_214_FUNCTION_CORRECTION_PROPOSAL.md](WAPI_214_FUNCTION_CORRECTION_PROPOSAL.md)
excluded these two selectors. Instructions to continue the project are not
approval for this separate proposal.

## Scope and authoritative inputs

- Baseline implementation: `1d62954e` (CP-01 preservation commit).
- Target: the isolated WAPI **2.14 compatibility preview** only.
- Pinned upstream commit: `316cc8017f562d7672894f0018781d6a5b85d513`.
- Category: `dns`.
- Source SHA-256:
  `5aaed0c0c970bc4e0423e80c761458427369a4ba4d26f9359f5d8799d316fc45`.
- Machine-readable proposed definitions and evidence:
  `new/sources/wapi-2.14.copy-selector-proposal.json`.
- Pending artifact SHA-256:
  `619dd0af903516f961e2bac0ab3c8f7cb398d6e313217b4f70377454ca01d21a`.
- Preparation/check tool: `new/scripts/prepare-copy-selector-proposal.mjs`.

Approval would permit an exact, hash-locked overlay extension, preserving the
original nodes and reversible provenance. It would not authorize editing
pinned vendor inputs, either preserved appliance snapshot, active 2.13.7
schemas, Java templates, or response alternatives.

## A. Authoritative-zone copy

| Property | Exact target |
| --- | --- |
| Object | `zone_auth` |
| Function | `copyzonerecords` |
| Direction / field | Request input `select_records` |
| Raw JSON Pointer | `#/components/schemas/ZoneAuthCopyzonerecordsRequest/properties/select_records` |
| Before-node SHA-256 | `5d8bb1bfffcb3955b7cf291f8bdfa9ef5f8180e0f6ed1351e692964c8792b8ee` |
| Existing root enum count | 16 |

The node already has `type: array`, `writeOnly: true`, its source description,
and `items: {type: string}`. **Do not change its type.**

Exact constraint change; preserve all other properties:

```diff
- "enum": [
-   "A", "AAAA", "CNAME", "MX", "PTR", "SRV", "TLSA", "TXT",
-   "HOST", "BULK_HOST", "DNAME", "NAPTR", "CAA", "Unknown",
-   "SVCB", "HTTPS"
- ],
- "items": { "type": "string" }
+ "items": {
+   "type": "string",
+   "enum": [
+     "A", "AAAA", "CNAME", "MX", "PTR", "SRV", "TLSA", "TXT",
+     "HOST", "BULK_HOST", "DNAME", "NAPTR", "CAA", "Unknown",
+     "SVCB", "HTTPS"
+   ]
+ }
```

The canonical function HTML lists those same values but describes the
parameter as String. The lab case used a verified destination zone reference:

| Selection | HTTP | Observed destination result |
| --- | --- | --- |
| `"A"` | 400 | Rejected; sanitized diagnostic identifies `select_records` and expected list |
| `["A"]` | 200 | A copied correctly; AAAA absent |
| `["A","AAAA"]` | 200 | Both expected records copied correctly |

Evidence: `new/test-results/live-lab/mxd3zh1l6bpgkaas/result.json`, SHA-256
`bf4fd2c77c7d25bfdf592f98c0ddb37094cb2edb682ecd522704afb842f5ad30`.

## B. RPZ copy

| Property | Exact target |
| --- | --- |
| Object | `zone_rp` |
| Function | `copy_rpz_records` |
| Direction / field | Request input `select_records` |
| Raw JSON Pointer | `#/components/schemas/ZoneRpCopyRpzRecordsRequest/properties/select_records` |
| Before-node SHA-256 | `d0d573068cc2d4f5f2632bd335b6ccd554a61f12743337f62f1e810b666d6f7c` |
| Existing root enum count | 23 |

This node also already has `type: array`, `writeOnly: true`, its source
description, and `items: {type: string}`. **Do not change its type.**

```diff
- "enum": [
-   "PassthruIpaddr", "PassthruDomain",
-   "BlockNxdomainIpaddr", "BlockNxdomainDomain",
-   "BlockNoDataIpaddr", "BlockNoDataDomain",
-   "SubstituteARecord", "SubstituteAAAARecord", "SubstituteCName",
-   "SubstituteHTTPSRecord", "SubstituteMXRecord", "SubstituteNAPTRRecord",
-   "SubstitutePTRRecord", "SubstituteSRVRecord", "SubstituteSVCBRecord",
-   "SubstituteTXTRecord", "SubstituteIPv4AddressRecord",
-   "SubstituteIPv6AddressRecord", "SubstituteIPAddressCname",
-   "PassthruClientIpaddr", "BlockNxdomainClientIpaddr",
-   "BlockNoDataClientIpaddr", "SubstituteClientIPAddressCname"
- ],
- "items": { "type": "string" }
+ "items": {
+   "type": "string",
+   "enum": [
+     "PassthruIpaddr", "PassthruDomain",
+     "BlockNxdomainIpaddr", "BlockNxdomainDomain",
+     "BlockNoDataIpaddr", "BlockNoDataDomain",
+     "SubstituteARecord", "SubstituteAAAARecord", "SubstituteCName",
+     "SubstituteHTTPSRecord", "SubstituteMXRecord", "SubstituteNAPTRRecord",
+     "SubstitutePTRRecord", "SubstituteSRVRecord", "SubstituteSVCBRecord",
+     "SubstituteTXTRecord", "SubstituteIPv4AddressRecord",
+     "SubstituteIPv6AddressRecord", "SubstituteIPAddressCname",
+     "PassthruClientIpaddr", "BlockNxdomainClientIpaddr",
+     "BlockNoDataClientIpaddr", "SubstituteClientIPAddressCname"
+   ]
+ }
```

The matching function HTML lists those values but describes a String.
The lab case used destination view and RPZ names in the same existing view:

| Selection | HTTP | Observed destination result |
| --- | --- | --- |
| `"SubstituteCName"` | 400 | Rejected; diagnostic identifies the selector and expected list |
| `["SubstituteCName"]` | 200 | CNAME substitution copied; A substitution absent |
| `["SubstituteCName","SubstituteARecord"]` | 200 | Both expected substitution rules copied |

Evidence: `new/test-results/live-lab/mxd7hxpxfxx26ca4/result.json`, SHA-256
`a62406bb6ffe4c596c22cad210583e071c56567299054e78d45659a026c33b73`.

## What the evidence does and does not establish

- The lists contain scalar string selectors, not structured record objects.
- Only the selected one- and two-element cases have live acceptance evidence.
  The complete enum lists are source-documented, not individually live tested.
- No element reordering, new enum values, references, nullable alternatives,
  defaults, `minItems`, `maxItems`, or `uniqueItems` are proposed.
- Without `minItems`, the proposed schema permits an empty array. Its WAPI
  acceptance is **unverified**. Approval must acknowledge that preserved
  upstream cardinality gap or defer application for additional safe evidence.
- Explicit null, duplicate selectors, large arrays, omission/default behavior,
  cross-view RPZ copying, other action categories, and conflict behavior are
  unverified. Do not infer them from a two-element success.
- The raw HTTP request/response bodies were not retained in the run results.
  Request representation is reconstructed from the runner, plan, and individual
  case observations; responses are evidenced by HTTP status and semantic
  readback checks. Do not describe these as raw wire transcripts.
- The implementation commit postdates the live runs. A pinned current runner
  hash is useful reproducibility context, not a contemporaneous runtime digest.
- Both runs completed cleanup. The later independent audit checked 66 exact
  identities across 13 runs, found zero retained resources, and remains local
  ignored evidence. It did not audit every unrelated resource or service state.
- TLS identity was not verified: the lab used an explicit TLS exception.

## Compatibility and affected artifacts

An enum of scalar strings on an array node does not describe selectable
elements correctly. Moving it to `items.enum` changes schema acceptance; it
is not a claim of constraint equivalence. Client generators that ignored the
invalid root enum may behave differently from those that enforced it.

If approved, inspect isolated 2.14 client request serialization and generated
types for these functions, then regenerate the compatibility preview,
reconciliation, source-qualified review and related status documentation.
Do not regenerate or replace active 2.13.7 clients from this approval.

The active `ZoneAuthCopyzonerecordsInput` and `ZoneRpCopyRpzRecordsInput`
schemas have separate enum-extraction discrepancies. They are explicitly
excluded; investigate them under CP-10-ACTIVE-01 using matching-version evidence.

## Required approval and validation

Approval must identify both exact pointers, unchanged full enum lists/order,
the before/proposed-after projections and hashes, and the limitations above.
The current status is **not approved**.

After approval, require:

1. Exact source, node, items, function/direction and evidence locks; reject
   altered, additional, or ambiguous targets.
2. A complete contract diff permitting only these enum moves and provenance.
3. Unchanged restart node, original approved entries, 58 shape blockers,
   appliance snapshots, active version, and response alternatives.
4. Fresh paired lint/reconciliation and relevant client serialization tests.
5. A separate verbose schema commit, without pushing or publishing.

Predicted, not re-linted: **44 → 5 diagnostics**, **3 → 1 enum node**, and
**58 unchanged shape blockers**. The remaining node is
`GridRestartservicesRequest.services`; no restart is authorized or planned.
Publication would remain blocked.

## Preparation verification

`node scripts/prepare-copy-selector-proposal.mjs --write` and `--check`
succeeded against the pinned source, freshly read canonical function HTML,
locked live-run artifacts and independent cleanup evidence.
`npm run test:copy-selector-proposal` covers 23 offline tests, including
source/node/items/selector/context/evidence mismatch rejection and exact
constraint-only projections. This verifies proposal preparation, not
application approval, a new live run, or a successful preview lint result.

Rollback removes only the subsequently approved entries/handler and
regenerates from the unchanged pinned sources.
