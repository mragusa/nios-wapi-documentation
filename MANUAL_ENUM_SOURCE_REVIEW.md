# Manual Enum Source-Format Review

## Scope and disposition

**Source review only. No additional correction is proposed or approved.**
This review triages the 435 manual-review occurrences from the preserved
[pre-correction impact report](new/sources/wapi-2.13.7.enum-extraction-impact.json).
It does not replace that report or reinterpret its historical node observations
as current contract measurements.

The additive
[`manual-enum-source-review.json`](new/sources/wapi-2.13.7.manual-enum-source-review.json)
accounts for every occurrence, retaining source identities, primary locators,
structural classifications and unresolved reasons. Recognized literal labels
are **source text**, not typed wire values or an apply configuration.

The approved twenty enum corrections remain unchanged. The original two
copy-selector replacements remain unapproved. Neither this review nor passing
tests grants permission for a global parser, schema/type change or live operation.

## Bounded structural profile

The reviewer recognizes only a uniquely located ordinary/search field with:

1. Its exact signature anchor inside the expected field group and leaf section.
2. A uniquely bounded **Type** metadata block declaring `String.`.
3. One explicit **Valid values are:** definition-list header.
4. One flat list with one bare literal label per item.
5. No retained historical conflict flag or additional valid-values declaration
   requiring contextual review; no extra Type content, nested value list,
   duplicate/empty literal or unsupported label form.

Case, order, hyphens, underscores and numeric-looking labels are preserved.
Labels are never coerced to numbers, booleans or null. Other markup and
multiword/descriptive forms remain outside this profile rather than being
guessed into a value list.

The profile is a review affordance, **not a replacement for the production
enum extractor**. Failure to match it does not prove the documentation itself
is ambiguous or incorrect.

## Primary examples and interpretation limits

- `current/10.113.21.71/wapidoc/objects/record.a.html:170–196`,
  signature `record:a.creator`, has a Type list containing `DYNAMIC`, `STATIC`,
  `SYSTEM`. The neighboring note at line 178 prohibits changing creator from
  or to `SYSTEM`; that prose must not become another list item.
- `current/10.113.21.71/wapidoc/objects/fixedaddress.html:2758–2786`,
  signature `fixedaddress.discovered_data.vport_conf_mode`, has the explicit
  list `Full-duplex`, `Half-duplex`, `Unknown`. A descriptive definition list
  before Type is not the enum list.

These examples explain why markup boundaries matter. They do **not** establish
that every literal is writable in every operation. Read-only behavior, search
rules, defaults, state transitions, inheritance and conditional restrictions
still need separate contextual review. A source vocabulary cannot establish
runtime acceptance or justify applying it blindly to response/create/update
schemas.

## Populations and measurements

Keep these denominators separate:

- Source occurrences and their ordinary/search group.
- Distinct normalized source-content and clause signatures.
- Distinct ordered literal vocabularies among recognized occurrences only.
- Historical node pointers in the input impact report, not a current-schema
  denominator or a measurement performed by this reviewer.

Repeated text is not a new vocabulary, and multiple generated contexts are not
new source clauses. The overall 533 gaps in the earlier audit are not a
classification of this 435-occurrence subset.

| Measurement | Count |
| --- | ---: |
| Verified primary HTML pages | 154 |
| Historical manual source occurrences retained | 435 |
| Ordinary / search-only occurrences | 390 / 45 |
| Recognized strict-profile source candidates | 397 |
| Recognized ordinary / search-only occurrences | 353 / 44 |
| Unresolved occurrences | 38 |
| Distinct ordered vocabularies among recognized candidates | 216 |
| Normalized historical source-content signatures | 330 |
| Normalized historical clause-text signatures | 181 |

Signatures hash ordered JSON text arrays after whitespace collapse/trim,
preserving case. The 181 clause signatures describe the earlier reader's
`clauses[].text` fragments, **not** 181 complete semantic value lists; they
cannot be used interchangeably with the 216 recognized vocabularies.

The reviewer records 403 simple-list bodies, of which six have literal labels
outside its bare-token profile. It defers 23 String-prefix contexts before full
shape acceptance: 22 have additional valid-values evidence and one retains an
earlier conflict flag. Nine further bodies are outside the exact `String.`
paragraph profile. These are source-format classifications, not current node
types or evidence that the documentation is defective.

### Unresolved examples

| Reason | Count | Example and interpretation |
| --- | ---: | --- |
| Additional valid-values evidence | 22 | `fixedaddress.match_client`: descriptive alternatives and a Type list require contextual reconciliation |
| Historical conflict flag | 1 | `record:host_ipv6addr.match_client`: retain the earlier reader flag without declaring the source contradictory |
| Literal outside bare-token profile | 6 | `dhcpoptiondefinition.type`: multiword labels such as `16-bit signed integer` are deliberately not split into tokens |
| Type body outside strict profile | 9 | `admingroup.access_method`: source declares `Enum values array.`, not this profile's `String.` paragraph |

Primary spot checks:

- `fixedaddress.html:802–827` contains explanatory matching modes plus the
  Type vocabulary. Deferral does not establish a conflict between them.
- `record.host_ipv6addr.html:528–541` names `DUID` and `MAC_ADDRESS` in both
  description and Type. The historical conflict flag is not independent proof
  of a documentation contradiction.
- `dhcpoptiondefinition.html:184–218` contains explicit multiword/punctuated
  labels, including array descriptions. The profile must not truncate them.
- `admingroup.html:107–118` explicitly declares an enum-values array.

The report digest and commands are retained in [checkpoints.md](checkpoints.md).
This review does not read, compare against or modify the current OpenAPI contract.

## Reproduction

From `new/`:

```bash
npm run test:manual-enum-source-review
npm run review:manual-enum-source
npm run check:manual-enum-source-review
```

Default/check modes are read-only. The explicit
`node scripts/review-manual-enum-source.mjs --write` command writes only the new
source-review artifact. Source/report hash or version drift fails rather than
silently selecting new evidence. Existing audits, approvals, contracts and
snapshots remain untouched.
