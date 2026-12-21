# Legacy Extensible-Attribute Example Review

## Selection and limits

This CP-22 batch reviews all seven indexed `<pre>` blocks on the preserved
WAPI 2.13.7 page
`current/10.113.21.71/wapidoc/additional/extattrsearch.html`.
The machine-readable review is
`new/sources/legacy-ea-example-review.json`.
The source-review ledger is implemented and integrated validation passed.

This is a source-form and request-intent review, not execution, syntax
validation, schema validation, endpoint compatibility or SDK parity.
Runnable remains **not established** for every selected record.
The preserved source and original example index are not rewritten.

## Source-backed distinctions

- Lines 63–70: an extensible-attribute member fragment, not a complete request.
- Lines 78–91: a value-object description containing comments and placeholders.
- Lines 95–101: an insertion-body fragment; no HTTP method or target is supplied.
- Lines 162–163: a GET request illustration with explicit WAPI 2.13.7
  `network` collection intent. Its query contains authored spaces/quotes;
  classification does not establish correct URL encoding or runnable HTTP.
- Lines 175–179 and 183–186: removal-field fragments. Removal does not imply
  HTTP DELETE, and nearby error prose is not an observed response.
- Lines 192–195: an add/update-field fragment, without a complete request.

The selected population contains one request illustration, six partial/other
fragments and no response example. Only the request illustration supplies
an explicit method, target and request version. The other records retain
unknown method/target and no explicit request version.
The page banner establishes source-version context, not runtime acceptance.

The review binds stable IDs, source/body hashes, byte/line locators and
surrounding source context. A changed source requires renewed review rather
than silently carrying classifications forward. Bodies are not copied into
the review artifact.

## Remaining work

This one-page selection does not complete classification of the legacy or
modern populations, establish example validity, or authorize corrections.
Unselected records remain unreviewed. Search-type support, value semantics,
query encoding, error behavior and six-language parity require separate
evidence; neither the 2.14 preview nor Node lab cases supply that evidence
for this active-version source batch.

The current inventory contains 494 legacy and 16,438 modern records.
After this seven-record selection, 487 legacy records remain unreviewed;
this batch does not classify any modern record.
`npm run test:legacy-ea-example-review` exercises synthetic regression cases.
`npm run check:legacy-ea-example-review` verifies the deterministic ledger
against its pinned source, original index and active object metadata.

All 23 focused tests and the real source-ledger check passed. The integrated
suite reported 1,397 passed, three skipped and zero failed; full validation,
provenance, guide lint and whitespace checks passed. The scoped evidence
review found no blocker. Source and original extraction/index bytes remain
unchanged from `556af7bb`.
Evidence:
`new/test-results/pass39-final-checks/attempt-20261221T145808485132Z/`.
