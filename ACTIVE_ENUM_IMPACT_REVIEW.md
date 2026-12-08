# Active WAPI 2.13.7 Enum Extraction Impact

## Decision and scope

The user requested broader impact assessment before approving the two
[copy-selector replacements](ACTIVE_COPY_SELECTOR_REVIEW.md). **No correction
is approved or applied.** This is an additive source/contract comparison, not a
replacement parser, repair proposal or runtime validation.

The generator's shared `enumValues` helper feeds ordinary field schemas and
function input/output schemas. It has no struct parsing path. The auditor
independently parses the preserved 2.13.7 object pages, joins source occurrences
to current component properties and inventories component enum nodes in reverse.
It never imports or executes the writing generator.

Evidence:
[deterministic report](new/sources/wapi-2.13.7.enum-extraction-impact.json),
including source hashes, anchored occurrences, observed schema nodes, unresolved
cases and denominator limits. The original two-node review remains unchanged;
its historical `globalImpact: not-assessed` records the earlier review stage.
This report adds bounded evidence rather than rewriting that stage.

## Measured populations

| Population | Count | Meaning |
| --- | ---: | --- |
| Source pages | 282 | Active object inventory, not all WAPI documentation |
| Parsed source occurrences | 6,460 | Includes no-clause and unprojected occurrences |
| Normal fields | 4,866 | `fields` source group |
| Search-only fields | 1,007 | Source occurrences, not automatically emitted schemas |
| Delete arguments | 6 | Separate source group |
| Function input occurrences | 413 | Bounded paragraph-field parsing |
| Function output occurrences | 168 | Separate direction/context |
| Unique joined property contexts | 11,164 | Response/Create/Update projections are not new source clauses |
| Clear quoted-value occurrences | 114 | Whole quoted lists recognized conservatively |
| Manual-review occurrences | 435 | Unquoted/ambiguous/unsupported clause evidence |
| No valid-values clause detected | 5,911 | Not proof of unrestricted values |
| Filtered or unjoined occurrences | 1,014 | Kept distinct from “no enum restriction” |
| Explicit source gaps | 533 | 527 undocumented groups, five empty/unparsed groups, one duplicate occurrence |

Generator call-population parity is **unverified**. The independent parser and
its provisional first-name selection are not an execution trace of the
generator. Source gaps, duplicate occurrences, bounded function parsing and
projection filters prevent an exhaustive correctness or coverage claim.

All 752 component enum nodes have a reverse join in this snapshot, with zero
unjoined/out-of-scope enum nodes. **A reverse join is accounting, not validation
of enum semantics.** Ambiguous source clauses remain ambiguous even when a
schema pointer is known. Multiply joined property contexts are reported
separately rather than silently resolved by source order.

## Findings by generated node context

| Classification | Count |
| --- | ---: |
| Clear quoted source matches observed string enum | 90 |
| Clear quoted source differs from observed string enum | 21 |
| Clear quoted source, string node without enum | 1 |
| Clear quoted source, non-string node | 2 |
| Manual source review needed | 751 |
| No valid-values clause detected | 10,299 |

These counts total 11,164 unique property contexts. They are not live acceptance
or API-wide defect percentages. The 21 mismatches and one missing enum all occur
in function fields. They include the original two copy selectors, so the
assessment identifies **19 additional string-enum mismatches and one additional
missing enum** beyond that review.

### Clear string-node discrepancies

All pointers below are under `#/components/schemas/`; the table supplies the
remaining component/property path. Counts are ordered documented source values
versus currently generated enum values. Zero means no enum was emitted.
This list is **not an approved correction set**.

| Component/property suffix | Source | Generated | Observation |
| --- | ---: | ---: | --- |
| `Awsrte53taskgroupTaskControlInput/properties/cloud_dns_server_type` | 2 | 1 | `Azure` omitted |
| `AzurednstaskgroupTaskControlInput/properties/cloud_dns_server_type` | 2 | 1 | `Azure` omitted |
| `CertificateAuthserviceTestOcspResponderSettingsOutput/properties/result` | 4 | 5 | Extra prose token `OCSP` |
| `DtcQueryInput/properties/type` | 5 | 4 | `A` omitted |
| `FileopCsvImportInput/properties/separator` | 4 | 5 | Extra prose token `CSV` |
| `FileopSetDhcpLeasesInput/properties/protocol` | 2 | 1 | `IPv4`/`IPv6` reduced to `IP` |
| `FileopCsvExportInput/properties/_separator` | 4 | 5 | Extra prose token `CSV` |
| `FileopGetgriddataInput/properties/key_type` | 2 | 0 | Lowercase `id_rsa`/`id_ecdsa` not emitted |
| `GcpdnstaskgroupTaskControlInput/properties/cloud_dns_server_type` | 3 | 2 | `Azure` omitted |
| `GridGenerateTsigKeyInput/properties/tsig_key_algorithm` | 2 | 3 | Extra prose token `TSIG` |
| `GridGenerateTsigKeyInput/properties/tsig_key_size` | 3 | 1 | Numeric strings replaced by prose token `TSIG` |
| `GridQueryFqdnOnMemberInput/properties/record_type` | 14 | 13 | `A` omitted |
| `HsmEntrustnshieldgroupRefreshHsmOutput/properties/results` | 3 | 4 | Extra prose token `HSM` |
| `HsmEntrustnshieldgroupTestHsmStatusOutput/properties/results` | 4 | 5 | Extra prose token `HSM` |
| `HsmSafenetgroupRefreshHsmOutput/properties/results` | 3 | 4 | Extra prose token `HSM` |
| `HsmSafenetgroupTestHsmStatusOutput/properties/results` | 4 | 5 | Extra prose token `HSM` |
| `HsmThalesgroupRefreshHsmOutput/properties/results` | 3 | 4 | Extra prose token `HSM` |
| `HsmThalesgroupTestHsmStatusOutput/properties/results` | 4 | 5 | Extra prose token `HSM` |
| `HsmThaleslunagroupRefreshHsmOutput/properties/results` | 3 | 4 | Extra prose token `HSM` |
| `HsmThaleslunagroupTestHsmStatusOutput/properties/results` | 4 | 5 | Extra prose token `HSM` |
| `ZoneAuthCopyzonerecordsInput/properties/select_records` | 16 | 14 | `A` and `Unknown` omitted |
| `ZoneRpCopyRpzRecordsInput/properties/select_records` | 23 | 12 | Mixed-case names reduced to fragments |

Representative primary-source checks confirm the boundary problem:

- `current/10.113.21.71/wapidoc/objects/fileop.html:192–194` places the quoted
  separator list before prose containing `CSV`.
- `current/10.113.21.71/wapidoc/objects/grid.html:1268–1273` places algorithm
  and numeric-string lists before prose containing `TSIG`.
- `current/10.113.21.71/wapidoc/objects/fileop.html:861–862` explicitly quotes
  `id_rsa` and `id_ecdsa`.

The existing regex both loses non-uppercase vocabulary and can capture uppercase
prose outside the quoted list. Merely admitting lowercase or single-character
tokens would not establish correct list boundaries.

### Separate typing cases

| Component/property suffix | Observed type | Quoted source values | Disposition |
| --- | --- | ---: | --- |
| `DiscoveryDiscoveryDataConversionInput/properties/type` | `object` | 5 | Separate typing/context review; not an enum-only correction |
| `GridRestartservicesInput/properties/services` | `array` | 5 | Separate serialization/typing review; never invoke restart services |

These are active 2.13.7 `Input` nodes, not the pinned 2.14 `Request` diagnostics.
Their source vocabulary does not establish actual scalar/list/object wire
shape. No type change or disruptive execution is proposed.

## Reproduction and limits

From `new/`:

```bash
npm run test:active-enum-impact
npm run audit:active-enum-impact
npm run check:active-enum-impact
```

The default audit prints a summary; `--check` verifies deterministic report
bytes without writing. The explicit report-only command is
`node scripts/audit-active-enum-impact.mjs --write`. It writes only the additive
report, not an OpenAPI candidate or existing inventory.

The audit binds the unchanged generator and active contract hashes, validates
source versions and records source/metadata hashes. Clear quoted clauses are
compared case-sensitively and in order; unquoted, malformed, conflicting or
unsupported evidence is retained for manual review. Missing enums are counted
without assuming they imply an unconstrained source field.

**Recommendation:** do not authorize a global regex replacement from this
assessment. Prepare separately bounded exact proposals for any chosen clear
string-node corrections; keep typing cases separate. A broader parser change
requires resolving relevant manual cases and reviewing the full generated diff.
Neither this report nor passing tests grants correction, runtime, restart,
Java, publication or cutover approval.

Verification commands, report digest and checkpoint disposition are retained
in [checkpoints.md](checkpoints.md). No live probe or generator run is needed to
reproduce this read-only assessment.
