# Legacy Grid DNS Property-Default Review

## Selection

This batch selects all 22 indexed blocks on the preserved WAPI documentation
page `current/10.113.21.71/wapidoc/objects/grid.dns.html`.
The ledger is `new/sources/legacy-dns-default-review.json`.
Implementation, focused verification and integrated validation passed.

Source-context inspection places every selected block in the `grid:dns`
Fields section, under a named property and adjacent to Create/default-value
prose. They are **property-default illustrations**, not requests or responses.
The property named `responseratelimiting` does not make its block a response.
Likewise, Create context does not establish an HTTP POST operation.

## Evidence boundaries

The page banner establishes WAPI 2.13.7 source-documentation context.
Literal request version, method and operation target remain unknown;
the source banner is not a captured request. Schema validity, effective
configuration, security, runtime behavior and runnability remain unverified.

Identical body hashes may occur at different field locations. Every indexed
ID must be retained separately rather than deduplicated by body content.
The closed review binds page/body hashes, locators and authored field/default
context without storing example bodies. Source drift requires renewed review.

This is passive source classification. It does not authorize grid DNS,
restart, threat-protection or other operational changes, and executes no
examples. Original source, extractor, index and existing review ledgers remain
unchanged.

## Population accounting

The proposed fourth named ledger is disjoint from the existing EA,
historical-context and modern-read ledgers. Their verified source-selection
counts are 7 + 7 + 96 + 22 = 132 distinct IDs: 97 modern and 35 legacy.
The corresponding scoped remainders are 16,341 modern and 459 legacy records
outside these four ledgers—not outside all repository reviews.

An initial read-only count omitted the 96-record modern ledger and was
rejected before implementation. Tests must explicitly retain that ledger and
check the complete four-ledger join. Each review stage stays independent;
global unreviewed and runnable denominators remain unknown.

## Acceptance

Verification must reject missing, duplicate and out-of-selection IDs,
page/body/locator/context drift, and incorrect version or method inference.
Repeated-body records must remain distinct. Focused tests and real artifact
checks precede integrated validation.

All 14 focused reviewer/population tests passed, including the real four-ledger
join retaining 96 modern records. Both artifacts generated and checked
successfully. Use `npm run test:legacy-dns-default-review` and
`npm run check:legacy-dns-default-review` for the reviewer tests and closed
source-ledger check. Focused evidence:
`new/test-results/evidence-inventory/validation/pass43-focused-attempt-20261222T040558Z/`.

The final suite ran once: 1,424 passed, three skipped, zero failed.
Five artifact checkers, provenance generation, full validation and the
post-suite sealed-evidence check passed without inventory refresh.
All 2,001 protected tracked paths matched baseline `90be5dfe`; the private
manifest/archives, public evidence summary and untracked user continuation
file remained unchanged. These checks validate the reviewer/accounting,
not the property defaults against a running appliance.

Final evidence:
`new/test-results/evidence-inventory/validation/pass43-final-attempt-20261222T041712Z/`.
