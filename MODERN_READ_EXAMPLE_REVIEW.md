# Modern DNS Read-Tab Source Review

## Scope and limits

This bounded batch selects 96 indexed read-tab blocks across 16 modern DNS
record pages, excluding the separately reviewed `record-a.md` group.
The ledger is `new/sources/modern-read-example-review.json`.
Implementation, focused checks and integrated validation passed.

Source-form review is independent of syntax validation, completeness,
runnability, schema compatibility, SDK behavior and wire-level parity.
No selected example is executed by this review.

## Closed selection

The selected pages under `new/src/content/reference/objects/` are:

- `record-aaaa.md`, `record-alias.md`, `record-caa.md`, `record-cname.md`
- `record-dhcid.md`, `record-dname.md`, `record-dnskey.md`, `record-ds.md`
- `record-dtclbdn.md`, `record-host-ipv4addr.md`, `record-host-ipv6addr.md`
- `record-host.md`, `record-https.md`, `record-mx.md`, `record-naptr.md`,
  `record-ns.md`

Each page supplies six read tabs. Source inspection found 16 candidates in
each form: cURL command, Bash script, Python script, PowerShell script,
Go program-shaped source and Rust program-shaped source. These labels do not
establish valid syntax or complete programs. Both cURL and Bash blocks use a
Bash fence label; panel context and authored tokens distinguish their forms.

The original extractor, example index, source pages and `record:a` recognizer
remain outside this change. The review binds stable IDs, page/body hashes,
locators, tab order and source context, without copying example bodies.
Unrelated index changes must not silently renew selected-source review.

## Version and request evidence

Source documentation version remains unknown for all 96 Markdown records.
The existing index records literal request-version evidence for 64 direct
request examples, and none for the 32 Python/Go SDK examples. Literal versions,
authored defaults and environment overrides are not observed requests or
evidence of source-version context.

SDK calls do not establish captured wire methods. Ancillary authentication,
constructor and logout effects remain unassessed, including the authored Go
logout call. Nothing in this review authorizes live execution or changes the
separate operational safety gates.

## Population join and verification

The population join adds this ledger alongside the existing EA-form
and historical-context ledgers, retaining each stage independently. The
source-selection comparison found the three sets disjoint: 7 + 7 + 96 records,
or 110 distinct IDs (97 modern and 13 legacy). The corresponding scoped
remainders are 16,341 modern and 481 legacy records outside these three named
ledgers—not outside every repository review.

Acceptance requires pinned source and body checks; exact 16-by-six membership;
missing, duplicate and out-of-selection rejection; tab/context drift checks;
and unchanged unknown syntax/runtime/wire stages. Focused tests and the real
ledger check precede integrated validation. Results will be recorded only
after they are observed.

The reviewer and population tests passed all 12 focused cases. Both artifacts
were generated and checked successfully. Use
`npm run check:modern-read-example-review` for the closed source-ledger check;
`npm run test:modern-read-example-review` runs its focused tests.
Focused evidence:
`new/test-results/evidence-inventory/validation/pass42-focused-attempt-20261222T032709Z/`.

The final suite ran once: 1,418 passed, three skipped, zero failed.
Full validation, provenance generation, all four assigned artifact checks
and the post-suite sealed-evidence check passed without inventory refresh.
All 1,998 protected tracked paths matched baseline `165a4113`; the private
manifest/archives and untracked user continuation file remained unchanged.
These tests validate the reviewer and accounting—not the example programs.

Final evidence:
`new/test-results/evidence-inventory/validation/pass42-final-attempt-20261222T035031Z/`.
The earlier `033816Z` attempt stopped before npm checks because its allowlist
omitted two intentional parent documentation changes. Its exit 1 is preserved;
only the documentation classification was corrected before the fresh attempt.
