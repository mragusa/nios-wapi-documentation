# Modern Infoblox WAPI Documentation

This directory contains the Markdown source and committed offline HTML output for the modernized Infoblox WAPI documentation.

## Build

```bash
npm install
npm run build
```

The build writes static offline documentation to `new/dist/`.

## Preview

The generated bundle can be opened directly at `new/index.html` or `new/dist/index.html`. Search works best through a local static server because browsers commonly block Pagefind index loading from `file://` URLs.

```bash
npm run preview
```

Open `http://localhost:8080/`.

To preview the whole portable `new/` directory exactly as it can be copied elsewhere:

```bash
python3 -m http.server 8000 --directory new
```

Open `http://localhost:8000/`.

## Validate

```bash
npm run validate
```

Validation checks generated internal links, basic HTML structure, object category metadata, structure relationship/navigation metadata, generated example coverage including DELETE examples, accessibility smoke rules, and credential hygiene for the new documentation tree.

`npm run validate` also checks `dist/provenance.json`. The provenance manifest
must match the current legacy source, normalized `src/` inputs, generators,
configuration, lockfile, and generated output. It intentionally records unknown
legacy export metadata as `null` rather than guessing an appliance build or
export date. The manifest uses a redacted logical source path; the repository
source location remains documented as `current/10.113.21.71/wapidoc` without
copying the lab address into the published bundle.

For the stricter WCAG 2.2 AA automated audit, including color contrast, light/dark themes, desktop/mobile browser projects, representative interactive states, and scripted keyboard checks:

```bash
npm run audit:a11y
```

This writes `../ACCESSIBILITY_AUDIT.md` and ignored JSON details under `test-results/`. The command does not replace human screen-reader signoff.

For optional visual regression review against the committed Chromium desktop screenshot baselines:

```bash
npm run check:visual
```

When intentionally changing page layout or styling, review the changed screenshots and refresh baselines with `npm run check:visual -- --update-snapshots`.

For the separate WAPI 2.13.7-to-2.14 assessment, see
`src/content/getting-started/wapi-214-review.md`. Run
`npm run review:wapi-versions` to download pinned official category specifications
and write ignored comparison evidence under `test-results/wapi-comparison/`.
This assessment does not change the current reference version. The focused
comparison and search-guidance fixture tests are included in `npm test`.

For the isolated official-source 2.14 preview, explicitly acquire the locked
inputs with `npm run source:wapi214:fetch`, then run `npm run preview:wapi214`.
The cache is ignored and verified against
`sources/wapi-2.14.manifest.json`. The preview does not replace `dist/openapi.json`
or active reference pages. Its contract has unresolved upstream validation
issues; successful bundling is not a release approval.

For optional downstream OpenAPI consumer testing across the broad release-review matrix:

```bash
npm run check:openapi:consumers
```

This writes `../OPENAPI_CONSUMER_REVIEW.md` and ignored generated SDK, collection, and TypeScript declaration evidence under `test-results/`. The matrix covers TypeScript declaration generation, typed `openapi-fetch` usage, OpenAPI Generator TypeScript Fetch, Python, Go, Java, and Postman conversion where the required local runtime and package resolution are available.

The Go check compiles the generated SDK root and applies a deterministic compatibility rename for an OpenAPI Generator setter collision without changing the source schema. The Java smoke test requires JDK 21 or another Gradle-compatible runtime; set `OPENAPI_JAVA_HOME` (or `JAVA_HOME`) when the default runtime is newer.

To compile generated Go and Rust examples when local toolchains are installed:

```bash
npm run check:examples:compile
```

This compiler check requires `go`, `rustc`, `cargo`, and dependency resolution for `github.com/infobloxopen/infoblox-go-client/v2`. It builds temporary projects outside the repository and is kept separate from `npm run validate` so normal offline validation stays lightweight.

## Browser QA

Browser QA uses Playwright to serve `dist/` over local HTTP and validate representative pages across desktop and mobile browser projects.

Install browser binaries once per machine:

```bash
npm run browser:install
```

Run the automated browser matrix and record the result:

```bash
npm run qa:browser
```

The command runs `npm run build`, then `npm run check:browser`, then writes `../QA_BROWSER_REVIEW.md`. Playwright HTML and trace artifacts are written under ignored `playwright-report/` and `test-results/` directories. The suite covers page loads, horizontal overflow, mobile navigation, generated TOC order, Pagefind search over HTTP, theme persistence, language tabs, copy controls, structure navigation controls, Swagger UI loading, and axe checks on representative pages. Live WAPI execution is intentionally excluded from browser QA and remains part of the explicit live-validation workflow.

Browser QA has an explicit expected-skip reporter. The current intentional skips
are desktop mobile-navigation instances and WebKit Pagefind instances; any new
skip reason or count fails the run rather than being treated as a pass.

## OpenAPI And Swagger UI

The build generates `src/openapi.json` and copies it to `dist/openapi.json`. The interactive Swagger UI viewer is available at `dist/openapi/index.html` and uses local assets copied into `dist/assets/swagger-ui/`.

```bash
npm run generate
npm run check:openapi
npm run build
```

Function calls preserve the documented WAPI `_function` query-parameter model. Function-specific details are included in the `x-wapi-functions` vendor extension instead of virtual paths that are not real API endpoints.

### Interactive Execution

Swagger UI can browse the generated OpenAPI file in static mode. Executing live WAPI requests from a browser has two additional browser constraints:

- Direct browser mode requires the API server to return CORS response headers for the documentation origin. If the server omits `Access-Control-Allow-Origin`, the browser blocks the response before JavaScript can inspect it.
- Browser JavaScript cannot disable TLS certificate verification. Trust the appliance certificate authority in the browser or replace the appliance certificate for direct mode.

For appliances that do not allow the docs origin with CORS, use the local same-origin proxy. The proxy is bound to localhost, forwards only explicitly allowlisted upstream hosts, preserves upstream response status and body, redacts sensitive diagnostics, applies timeouts and size limits, and keeps upstream TLS verification enabled by default.

If the generated bundle is hosted behind Apache, a same-origin Apache reverse proxy can also be used in direct mode when it exposes a versioned WAPI base path such as `/wapi-doc/v2.13.7`. Enter the full same-origin versioned proxy URL as the API server URL so the Explorer does not append another `/wapi/<version>` segment.

```bash
WAPI_PROXY_ALLOWED_HOSTS="<nios-hostname-or-ip>" npm run docs:serve
```

Open `http://127.0.0.1:8080/openapi/`, select **Local proxy request**, and use the Swagger UI **Authorize** control for runtime credentials. Do not embed credentials in the API server URL.

For local troubleshooting with a self-signed certificate, the proxy can be started with explicit upstream TLS bypass support:

```bash
WAPI_PROXY_ALLOWED_HOSTS="<nios-hostname-or-ip>" WAPI_PROXY_ALLOW_INSECURE_TLS=1 npm run docs:serve
```

Then enable **Disable upstream TLS verification for this proxied request** in the explorer. This setting affects only the proxy-to-upstream connection, is off by default, and is not suitable for production. Prefer trusting the correct certificate authority.

If the API server supports CORS configuration, prefer that server-side fix for direct browser mode. With credentials, allow the exact documentation origin instead of using `*`:

```text
Access-Control-Allow-Origin: http://127.0.0.1:8080
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
Access-Control-Allow-Headers: Authorization, Content-Type, Accept
```

Swagger UI can be opened in the generated bundle, but browsers may block loading `openapi.json` from `file://`. For the most reliable offline preview, serve the portable directory locally:

```bash
python3 -m http.server 8000 --directory new
```

Open `http://localhost:8000/dist/openapi/`.

## Review Package

Use this package to present the modern framework to Product and Engineering.

Proof points for review:

- The legacy WAPI HTML under `../current/10.113.21.71/wapidoc/` remains unchanged.
- The generated object reference contains all 282 legacy object pages.
- The generated Object Index groups all 282 objects by domain and keeps ambiguous objects visible in Other / Needs Review.
- Every generated object page includes an `Examples` section, operation-level example headings, and cURL, Bash, Python, PowerShell, Go, and Rust tabs.
- Generated Python tabs are intentionally strict: executable examples use `ibx-sdk` `Gift`, including `file_upload()` for staged uploads, instead of raw `requests` or executable `infoblox-client` snippets.
- Generated Go tabs are intentionally strict: executable examples use `github.com/infobloxopen/infoblox-go-client/v2`, and unverified function/upload patterns show a non-code Go-client limitation callout instead of raw `net/http` WAPI code.
- Delete-capable generated object pages include DELETE examples in all six example languages. Live write/delete execution requires explicit approval and cleanup planning; the latest controlled validation used temporary data and verified cleanup.
- Legacy object anchors, field anchors, required create fields, field metadata, supplemental pages, and struct/member headings are checked by `npm run validate`.
- Object field type links, generated structure categories, nested structure references, and structure sidebar controls are checked by `npm run validate`.
- The generated examples use environment variables for credentials and avoid writing secrets into source or generated output.
- Pagefind provides local client-side search when the bundle is served through a static server.
- `new/dist/` is committed so reviewers can inspect the output without rebuilding.

Intentional framework changes:

- The legacy Sphinx `search.html` page is replaced by Pagefind search.
- The legacy generated index and module index are replaced by the modern object index, navigation, and on-page table of contents.
- Unsafe legacy sample credentials and insecure `curl -k1` examples are sanitized or replaced with safer placeholder guidance.

Recommended pre-review commands:

```bash
npm run build
npm run validate
npm run check:examples:compile
npm run live:validate:examples
npm audit --audit-level high
git diff --check
git diff --name-only -- ../current/10.113.21.71/wapidoc
```

The final command should produce no output. That confirms the immutable legacy source tree was not changed.

## Active 2.13.7 Search Inventory

The independent CP-20 inventory measures **source documentation**, not live
search support or operational review. It does not regenerate either active
contract or the 2.14 preview.

```bash
npm run inventory:active-search
npm run check:active-search-inventory
npm run test:active-search-inventory
```

The first command writes only
`sources/wapi-2.13.7.search-inventory.json`. The check command compares
deterministic output with the preserved 2.13.7 snapshot and generated object
index; fixture tests are also included in `npm test`.

Normal fields, search-only fields and delete arguments are distinct populations.
Function parameters and struct definitions are excluded from this first
inventory. Missing groups, unparsed metadata and source/index differences must
remain visible; parsed-field counts are not the denominator for all WAPI fields.
Documented modifier spellings are not automatically equivalent to executable
query syntax. Runtime behavior, schema agreement, inheritance/use flags,
cross-language request parity and live coverage require separate checkpoints.

The retained source inventory measures 282 object pages and 5,879 entries:
4,866 normal fields, 1,007 search-only fields and six delete arguments.
It records 655 gaps (527 absent groups, five empty/unparsed groups and 123
extensible-attribute search cross-references). Documented regex support is
established for 1,292 entries; this does not establish a tested regex dialect,
query encoding or live behavior.

The additive EA evidence audit follows only the original inventory's
extensible-attribute Search cross-references:

```bash
npm run inventory:ea-search-evidence
npm run check:ea-search-evidence
npm run test:ea-search-evidence
```

It writes `sources/wapi-2.13.7.ea-search-evidence.json`, leaving the original
inventory unchanged. Only links inside Search metadata qualify; values and
update links elsewhere in the field are not search evidence. Resolving a
documentation reference does not establish a modifier's runtime acceptance.

## Offline Regex URL Checks

`npm run test:search-guidance` (also included in `npm test`) checks reserved
character round trips through the existing generated regex URL template,
then audits actual object-page URL specimens against the tracked 2.13.7
field inventory. The current population is 216 URLs and 66 pages with
regex capability not established; these are page/template counts, not
field or live-search coverage.

Fixtures include literal percent encodings, plus, delimiters, whitespace and
Unicode. Some fixture strings are not valid regexes or real WAPI field names:
the assertion is preservation after one query parse, not server acceptance.
The helper keeps the fixed result bound and adds no request parameters.
It makes no HTTP request and does not establish shell or SDK serialization.

## Documentation Example Index

CP-22 indexes modern content Markdown fences and embedded HTML `<pre>` blocks,
plus `<pre>` blocks in the preserved WAPI 2.13.7 HTML snapshot:

```bash
npm run inventory:documentation-examples
npm run check:documentation-example-inventory
npm run test:documentation-example-inventory
```

The artifact is `sources/documentation-example-inventory.json`. It stores
source/body hashes and locators rather than duplicate snippet bodies.
The 2.14 snapshot, generated `dist`, inline code and unsupported block formats
are not independent populations in this first index.

Source version and literal request version are separate evidence. An object
page's context does not prove the target of every request in its examples.
Unknown language, role or method remains unknown; extraction does not make a
fragment runnable, valid, safe or live-tested. No snippet is executed by these
commands. Fixtures are included in `npm test`.

The initial index captures 16,932 blocks from 605 files: 313 modern Markdown
files and 292 legacy HTML files. There are 15,957 fences and 975 pre blocks;
975 blocks have no authored language label. The index defaults label all
16,932 unreviewed; runnable status is not established. Additive contextual
reviews are tracked separately. Zero detected extraction gaps does
not imply coverage of excluded formats or semantic correctness.

The roughly 24.6 MB JSON artifact uses one compact record per line for bounded
diffs. Regeneration reads source files only; it does not execute, repair,
deduplicate or publish their examples.

The root `EXAMPLE_VERSION_REVIEW.md` and
`sources/example-historical-version-review.json` hold a separate seven-block
contextual review of older literal paths. The ledger does not change the
index's classification defaults or authorize version substitution. Its source
hashes must still match before reusing the findings.

## Representative Six-Language Source Contract

`npm run test:read-example-contract` (also included in `npm test`) checks the
actual `record:a` **Read or search example** tabs under their authored defaults:
GET, WAPI 2.13.7, fields `ipv4addr,name,view`, and a 25-result bound.
It binds the six source blocks to the example index rather than executing them.

This is a bounded template recognizer, not a general language parser or a
wire-capture harness. Source changes require review; a matching default
contract does not establish SDK serialization, headers, authentication,
response parity or live acceptance.

Configuration policies differ: Python and Go accept version overrides, Go
also has scheme/port overrides, and their authored TLS configuration is not
identical to the direct HTTP tabs. Do not extrapolate default source agreement
to every environment configuration. Required SDKs are retained; no raw HTTP
substitute is used to manufacture SDK parity.

## Offline Go SDK Request Construction

```bash
npm run test:go-sdk-request-capture
npm run check:go-sdk-request-capture
npm run check:go-sdk-method-capture
```

`test:go-sdk-request-capture` runs injected-process control tests and is included
in `npm test`; it is not evidence of SDK execution. The two explicit checks
build the pinned Go SDK v2.12.0 fixture with offline module/toolchain controls
and cached-module verification.

The builder check constructs one representative request using a synthetic host and
empty authentication configuration. It does not create a connector/requestor,
invoke `GetObject` or `Logout`, execute the original snippet or send HTTP.
Only sanitized method/path/query and structural metadata are reported.

The method check (`--get-object`) exercises the real SDK constructor and
`GetObject` with an in-memory requestor and one synthetic non-empty JSON array.
It checks initialization, request counts and fixture decoding, but does not
use the SDK's network requestor or call `Logout`. A decoded fixture is not a
live semantic readback or evidence of authentication, TLS or server behavior.
Empty/malformed responses, retries and other response shapes are not covered.

The observed fixture has a non-nil body stream but zero content length and
zero bytes read. Stream presence alone is not proof of a request payload.

The real checks require a compatible local Go toolchain and the complete
cached dependency graph. They fail rather than downloading missing packages.
Do not replace a blocked real check with injected-test output or call this
transport, authentication/TLS, response or six-language runtime parity.

The pinned API references are the official
[v2.12.0 connector source](https://github.com/infobloxopen/infoblox-go-client/blob/v2.12.0/connector.go)
and [object interfaces](https://github.com/infobloxopen/infoblox-go-client/blob/v2.12.0/objects.go).
Current/master documentation is not substituted for the pinned fixture's API.

## Offline WAPI 2.14 Field and Contract Review

`npm run preview:wapi214:fields` writes source-qualified field notes for all 282
objects in the supplied appliance HTML snapshot. Outputs stay under ignored
`test-results/wapi214-preview/appliance-fields/`, with source hashes, metadata
text, separate field groups, extraction gaps, and exact-target operational
claims. This does not update active object pages or claim all-field source
verification.

`npm run review:wapi214:contract -- --lint-json path/to/lint.json` reconciles a
JSON Redocly result with the approved compatibility preview. Generate that
preview first; its lint still fails until the unresolved constraints are
reviewed. The report maps diagnostics to source nodes and operation contexts
and preserves missing HTML/live evidence explicitly. Optional `--lint-meta`
input must match the candidate, lint, and configuration hashes, lint version,
and exit code; otherwise the lint/candidate association remains explicitly
unlocked. Neither command downloads sources implicitly or changes the active
WAPI contract.

CP-02 preserves the original pending two-copy-selector proposal without
applying it. The user subsequently approved those exact definitions for
CP-08; see the root proposal document for implementation status. With the
pinned cache and original local lab evidence available, reproduce the
pre-change proposal after CP-08 with:

```bash
node scripts/prepare-copy-selector-proposal.mjs --check --baseline-snapshot
```

`--write` regenerates only
`sources/wapi-2.14.copy-selector-proposal.json`; it does not edit a contract or
the approved overlay. See the root
`WAPI_214_COPY_SELECTOR_PROPOSAL.md` for the exact definitions and limitations,
including unverified empty-array behavior.

`npm run test:copy-selector-proposal` uses sanitized tracked fixtures only and
is part of `npm test`; it needs no appliance or private live artifacts.
The full `--check` command additionally verifies the original local evidence
and is not an automatic CI/live test.

The schema-only scheduling mode is
`npm run live:assess:wapi214 -- --schedule-schemas`. It queries a fixed 16-object
allowlist after root/version validation, keeps fresh and retained cached schemas
distinct, and writes only `test-results/live-wapi214/schedule-schemas.json`.
The original `result.json` evidence is not overwritten. No scheduling function
or data-changing operation is invoked. Pass the new artifact to the reconciler
with `--live-json` when reviewing those captured fields.

The separate `--enum-schemas` mode queries a fixed ten-object allowlist for
remaining ordinary enum-array evidence. It writes
`test-results/live-wapi214/enum-schemas.json`, retaining original cached
schemas separately from fresh reads without overwriting either earlier
artifact. Neither mode invokes WAPI functions or authorizes schema repairs.
Function input/output contexts cannot reuse ordinary object-property matches
in reconciliation.

Reconciliation reports quarantined `unresolvedShapes` separately from remaining
enum diagnostics. An invalid-enum count of zero would not clear those shape
blockers or establish publication readiness. The separately authorized active
2.13.7 String-enum annotation repair is verified by
`npm run test:openapi-date-enum`; it does not switch the active version to 2.14.

### Active copy-selector review

[The active 2.13.7 review](../ACTIVE_COPY_SELECTOR_REVIEW.md) records complete
before/proposed definitions for the `select_records` input of
`zone_auth.copyzonerecords` and `zone_rp.copy_rpz_records`. The proposal
replaces only their enum vocabulary with the matching-version documented
16/23-value lists, preserving current string types and all other fields.
It awaits exact approval; the 2.14 approval does not apply.

`npm run test:active-copy-selector-review` runs read-only guards against the
anchored HTML source and explicitly pinned pre-correction contract. Its
candidate projection is in memory only. It is historical proposal verification,
not approval of either original selector. Separate current-output guards must
prove both remain unchanged.

[The broader assessment](../ACTIVE_ENUM_IMPACT_REVIEW.md) separately audits
6,460 parsed source occurrences and 11,164 unique joined property contexts.
It identifies 21 string-enum mismatches, one missing enum and two non-string
cases, retaining 435 manual-review source occurrences. Reverse enum joins are
accounting, not semantic validation; generator call-population parity and wire
shape remain unverified. The original review and its pending status are unchanged.

```bash
npm run test:active-enum-impact
npm run audit:active-enum-impact:baseline
npm run check:active-enum-impact:baseline
```

These commands explicitly use `--baseline-snapshot` and are read-only.
Historical mode refuses `--write`; it reproduces the preserved pre-correction
`sources/wapi-2.13.7.enum-extraction-impact.json` without rewriting it.
Default current audit mode remains digest-checked and fails closed when approved
current inputs differ from that sealed baseline; it never substitutes historical
measurements silently. A global extractor repair is not approved.

Historical review/date/audit checks require the local Git objects at
`f788a1127daa889a62d9689e04d018a3c942d3c2` and support for
`git --no-lazy-fetch`. Missing local history or unsupported Git fails clearly,
without fetch or current-source fallback. Normal generation does not need Git.

[The additional exact proposal](../ACTIVE_ADDITIONAL_ENUM_PROPOSAL.md) records
complete before/after nodes for the other twenty string findings. Nineteen
replace existing enums; `fileop.getgriddata.key_type` adds a new restriction.
The original two replacements, additional nineteen replacements and one
addition remain separate approval groups. The user approved only the latter
two, as recorded in [the decision](../ACTIVE_ENUM_APPROVAL.md); guarded
implementation now applies exactly those twenty enum definitions during normal
contract generation. The original selectors and all other contract fields are
unchanged. Input/output direction and enum-definition deltas remain explicit.

`npm run test:additional-active-enum-proposal` checks historical provenance,
unique primary source contexts, full-node equality and isolated 2/20/22
projections without writing a candidate schema. `npm run test:approved-active-enums`
separately checks approved current output, the actual generator hook and its
failure boundaries. Neither command is an apply CLI or compatibility proof.
The build validates the full canonical pre-override baseline and every approved
source/target before changing any enum. Future inputs that alter that baseline
fail closed and require a separately reviewed transition, not an automatic refresh.

### Manual enum source formats

[The source-format review](../MANUAL_ENUM_SOURCE_REVIEW.md) accounts for all
435 historical manual occurrences across 154 primary pages. It recognizes 397
strict Type/list source candidates and leaves 38 unresolved. It does not compare
current schema nodes, propose corrections or replace the production parser.
Labels remain strings of source text; conditional restrictions and array/complex
forms need separate contextual review.

```bash
npm run test:manual-enum-source-review
npm run review:manual-enum-source
npm run check:manual-enum-source-review
```

Default/check modes do not write. Explicit
`node scripts/review-manual-enum-source.mjs --write` updates only the additive
`sources/wapi-2.13.7.manual-enum-source-review.json`. Old audits, approvals,
source snapshots and the approved current contract are untouched.

### Manual enum candidate/schema comparison

The separate [bounded comparison](../MANUAL_ENUM_SCHEMA_COMPARISON.md) retains
397 recognized candidates: 353 join to 676 property nodes and 44 search-only
occurrences remain unprojected. It records 393 exact ordered matches, zero
order-only differences, 201 vocabulary differences, nine string nodes without
enum and 73 non-string nodes. These findings authorize no correction.

```bash
npm run test:manual-enum-source-review
npm run compare:manual-enum-schema
npm run check:manual-enum-schema-comparison
```

The test command includes both the source reviewer and comparison guards.
Default/check modes are read-only; explicit
`node scripts/compare-manual-enum-schema.mjs --write` writes only the new
comparison report. Sealed inputs and historical cohort type/enum checks prevent
silent rebasing. Current contract identity is recorded separately. Search,
operation permissions, transitions and runtime acceptance need separate review.

### Historical SNMP version enum proposal

[The bounded SNMP review](../SNMP_VERSION_ENUM_REVIEW.md) proposes exactly
three enum replacements: remove `SNMP` from `dtc:monitor:snmp.version` in
create/response/update schemas, retaining `V1`, `V2C`, `V3`. Complete nodes and
source bindings are in `sources/wapi-2.13.7.snmp-version-enum-proposal.json`.
At proposal time this restrictive change was pending separate approval, with
nothing applied. That historical artifact and its original bindings remain
unchanged; the subsequent approval is recorded below.

```bash
npm run test:snmp-version-enum-proposal
```

This read-only test is also included in the full test chain. It is not a live
SNMP test, an implementation command or a compatibility guarantee.

### Approved SNMP version transition

The user subsequently [approved exactly the three SNMP version replacements](../SNMP_VERSION_ENUM_APPROVAL.md).
The historical proposal remains pending evidence, not an updated approval
manifest. A separate sealed approval and three-target hook follow the existing
twenty-target hook; neither shared enum/type extraction nor unrelated nodes are
in scope. Generation has no Git dependency.

Historical comparison reproduction after the approved transition:

```bash
npm run compare:manual-enum-schema:baseline
npm run check:manual-enum-schema-comparison:baseline
npm run test:approved-snmp-version-enums
```

Default comparison/check modes still reject cohort drift and are expected to
fail on the corrected current contract. Historical mode reads the fixed local
`f56aa68e` contract with a verified digest, never fetches or falls back, and
refuses writes. Historical proposal tests use the same baseline. Current output
tests separately verify source/copied/inline contracts and the exact approved
transition. No runtime compatibility or operational authorization is implied.

### Historical SIP transport proposal

[The SIP transport review](../SIP_TRANSPORT_ENUM_REVIEW.md) proposes removing
only `SIP` from the three create/response/update transport enums, retaining
`SIPS`, `TCP`, `TLS`, `UDP` and every non-enum property. At proposal time this
restrictive change was pending separate approval. The historical artifact
`sources/wapi-2.13.7.sip-transport-enum-proposal.json` retains that status.

```bash
npm run test:sip-transport-enum-proposal
```

Read-only proposal guards also run in the full test chain. They pin the
historical post-SNMP contract and verify primary evidence, not live acceptance
or compatibility.

### Approved SIP transport transition

The user subsequently [approved exactly these three replacements](../SIP_TRANSPORT_ENUM_APPROVAL.md).
A separate sealed approval and SIP hook follow the approved20 and SNMP stages.
Shared enum/type extraction and the earlier hooks are unchanged.

```bash
npm run test:approved-sip-transport-enums
```

Historical proposal tests read only the fixed local pre-SIP contract at
`8eee24c4`, with digest validation and no fetch/fallback. Normal generation
has no Git dependency. Current full-output/cohort tests separately require
the exact approved20+SNMP3+SIP3 transition; all other contract fields remain
protected. Historical comparison reproduction still uses its pre-SNMP
baseline explicitly. No additional correction or live operation is authorized.

### Topology enum context

[The two-field context review](../DTC_TOPOLOGY_ENUM_CONTEXT_REVIEW.md) rechecks
the 201 historical vocabulary-difference contexts: six approved SNMP/SIP
contexts now match their source lists, while 195 remain across 99 source
fields. No DTC monitor contexts remain in that bounded subset.

Four topology Response/Update contexts are reviewed without proposing a
correction. Source field metadata mentioning creation must not override the
object's explicit no-Create restriction. No new hook, schema change, approval
or runtime evidence follows from this documentation-only review.

### Historical topology enum proposal

[The exact topology proposal](../TOPOLOGY_RULE_ENUM_PROPOSAL.md) separates
`dest-type` and `return-type` into independent two-node Response/Update groups.
It proposes removing only schema-only `DTC` or `DNS`, respectively. At proposal
time both restrictive groups were pending approval; neither adds a Create
schema or operation. The historical artifact is
`sources/wapi-2.13.7.topology-rule-enum-proposal.json`.

```bash
npm run test:topology-rule-enum-proposal
```

Read-only proposal guards also run in the full test chain using their fixed
historical pre-topology contract. Original proposal statuses and bindings
remain unchanged.

### Approved topology enum transition

The user subsequently [approved both exact groups](../TOPOLOGY_RULE_ENUM_APPROVAL.md).
A separate sealed approval and four-target stage follow earlier corrections.
No Create schema/operation or required/default/read/write/search metadata is
changed; shared extraction and existing production hooks are preserved.

```bash
npm run test:approved-topology-rule-enums
```

Historical proof reads only the fixed local `ddec2fc4` contract with digest
validation and no fetch/fallback. Production generation stays Git-independent.
Current source/copied/inline and 676-node cohort tests verify the exact
approved20+SNMP3+SIP3+topology4 contract, not a refreshed historical report.
No other correction or live topology operation is authorized.

### Remaining family and RIR status context

[The residual-family review](../REMAINING_ENUM_FAMILY_REVIEW.md) groups 191
remaining historical-cohort vocabulary differences across 97 source fields
into 74 exact field/source-list/current-enum keys. It reviews RIR registration
status on six network/container/template pages without changing schemas.

Shared status lists/defaults do not merge neighboring action vocabularies
or prove template inheritance, writability or external registry effects.
No exact correction proposal, approval, hook or live operation is added.

### Historical RIR status proposal

[The exact RIR status proposal](../RIR_STATUS_ENUM_PROPOSAL.md) covers
eighteen existing Create/Response/Update properties across six objects,
separated into four independent IPv4/IPv6 template/concrete groups.
Only schema-only `RIR` or `IP`/`RIR` would be removed; both documented status
values and all non-enum properties are preserved.

```bash
npm run test:rir-status-enum-proposal
```

The historical artifact is `sources/wapi-2.13.7.rir-status-enum-proposal.json`.
Read-only proposal guards also run in the full test chain using the fixed
pre-RIR contract; all four original pending statuses remain unchanged.
Fourteen neighboring action contexts and runtime registry behavior stay
outside its scope.

### Approved RIR status transition

The user subsequently [approved both IPv4 and both IPv6 groups](../RIR_STATUS_ENUM_APPROVAL.md).
A separate sealed approval and eighteen-target stage follow earlier hooks.
All six selected source/parsed contexts and complete before nodes are checked
before mutation; action fields and every non-enum property remain unchanged.

```bash
npm run test:approved-rir-status-enums
```

Historical proof reads only the fixed local `5628a891` contract with digest
validation and no fetch/fallback. Production generation stays Git-independent.
Current full-output/cohort tests require the exact prior-corrections-plus-RIR18
contract, not a refreshed historical report. No other correction, status/action
write, registry request or template test is authorized.

### RIR action and test-workflow review

[The action context review](../RIR_ACTION_CONTEXT_REVIEW.md) independently
checks fourteen unchanged action nodes, concrete Response absence versus
template presence, and the distinct `send_rir_request` control. It proposes no
correction or registry test.

[The test-workflow assessment](../ENUM_APPROVAL_TEST_WORKFLOW_REVIEW.md)
recommends retaining production hooks and seeking separate approval for one
test-only bootstrap harness across four suites. No code changes, shared
approval engine, historical-reader consolidation or runtime bypass are
authorized by this assessment.

### Authorized test-only generator harness

The user subsequently authorized the narrow
[four-suite test-harness scope](../ENUM_APPROVAL_TEST_WORKFLOW_REVIEW.md).
The helper uses only named pre-stage checkpoints and a closed hook order.
It is not a production stage selector or configurable patch runner.

```bash
npm run test:approved-enum-harness
```

Only SNMP/SIP/topology/RIR bootstrap setup is consolidated. Their expectations,
source faults and assertions, the original twenty/date loaders, all historical
readers/evidence and independent output checks are preserved. No enum repair,
production refactor or live operation is included.

Implemented and verified: nineteen harness guards, full tests, normal build
and validation passed. Independent checks preserve all four assertion suffixes
and source/copied/inline bytes; only test/package provenance metadata changes
in generated output.

### Historical RIR action proposal

[The exact action proposal](../RIR_ACTION_ENUM_PROPOSAL.md) covers fourteen
existing enums in four independent IPv4/IPv6 concrete/template groups.
It removes only schema-only `RIR` and preserves source-specific domains:
`CREATE`, `DELETE`, `MODIFY`, `NONE` on concrete objects; `CREATE`, `NONE`
on templates. Concrete Response fields stay absent.

```bash
npm run test:rir-action-enum-proposal
```

The pending artifact is `sources/wapi-2.13.7.rir-action-enum-proposal.json`.
Read-only proposal guards also run in the full chain using their fixed
historical pre-action contract. All original pending statuses and bindings
are preserved. Status, dispatch controls, resize arguments, live requests
and external registry behavior remain excluded.

### Approved RIR action transition

The user subsequently [approved both IPv4 and both IPv6 action groups](../RIR_ACTION_ENUM_APPROVAL.md).
A separate sealed approval and fourteen-target stage follow prior hooks.
Concrete Response fields remain absent, template fields present; status,
request-control and resize nodes and all other metadata remain unchanged.

```bash
npm run test:approved-rir-action-enums
```

Historical proof reads only the fixed local `be8ca051` pre-action contract,
digest-checked without fetch/fallback. A closed `rir-action` test checkpoint
executes real preceding stages, with no runtime selector or production Git
dependency. Independent full-output/cohort tests remain separate from the
harness and hook. No request dispatch, mutation or registry test is authorized.

The next [endpoint log-level context review](../ENDPOINT_LOG_LEVEL_CONTEXT_REVIEW.md)
covers three source fields and nine existing nodes. It preserves the historical
reports and records default/search/object restrictions plus syslog's source
wording discrepancy. No exact proposal, approval or schema change is included.

The subsequent [pending exact log-level proposal](../ENDPOINT_LOG_LEVEL_ENUM_PROPOSAL.md)
separates six REST-labeled nodes from three DXL nodes. Both groups retain
DEBUG/ERROR/INFO/WARNING; all descriptions, metadata, paths and neighboring
fields remain excluded. Nothing is approved or applied.

```bash
npm run test:endpoint-log-level-enum-proposal
```

### Expanded WAPI 2.14 lab testing

[Separate authorization and results](../LIVE_LAB_TEST_AUTHORIZATION.md) cover
staged read/write testing on `10.113.21.86`, excluding expressly blocked
operations. The user approved a TLS-verification exception for this host
only; trusted TLS remains unresolved. Active 2.13.7 schema approval and
2.14 cutover remain separate.

The narrow canary uses one uniquely owned disabled `.invalid` authoritative
zone and one A record. It excludes host, RPZ, copy and delivery operations.
Unresolved child mutations preserve the parent zone; uncertain completion
requires human reconciliation. Standard-profile live writes remain blocked
by their unchanged ambiguity limitations.

```bash
# Offline plan; no appliance requests:
node scripts/live-validate-lab.mjs --dry-run --profile=canary
npm run live:audit:lab-disposition -- --dry-run
```

Live execution requires existing secure WAPI credentials, the fixed target,
`WAPI_VERSION=v2.14`, explicit mutation opt-in for the canary and the applicable
TLS configuration. Do not run a broad mutation profile as a substitute.
GET-only disposition auditing uses validated `recovery.json` identities
without comment filtering, under the cooperating writer lock; retained,
foreign, malformed or unresolved state blocks further writes. Saved results
are advisory, not cleanup certificates.

The first canary completed and a separate fresh audit observed all 68
identities across 14 runs absent. That is bounded lab evidence, not general
API, delivery or six-language parity.

The subsequent canary revision adds one owned A-record IPv4 PUT and readback.
Changed returned references are ownership-verified before becoming recovery
authority. Actual execution completed nineteen requests with one PUT200;
independent post-audit observed seventy identities absent across fifteen runs.
The historical C/R/D proof stays separate. The current canary plan includes
PUT, but standard-profile writes and multilingual write parity remain blocked
or unverified.

The [paired TTL/use-flag revision](../OWNED_TTL_CANARY.md) adds one subsequent
`{ttl:300,use_ttl:true}` PUT and explicit canary-only readback fields. The
22-request live run passed; a separate audit observed seventy-two identities
absent across sixteen runs. This is API acceptance/readback, not DNS-effective
TTL, automatic flag behavior, full-range or search testing.

The [AAAA canary extension](../OWNED_AAAA_CANARY.md) adds one exact owned child
under the same disabled zone: literal `2001:db8::10` create/read, then
`2001:db8::11` update/read and cleanup. The 32-request live run passed;
independent post-audit observed seventy-five identities absent across seventeen
runs. No IPv6 connectivity, DNS, allocation, AAAA TTL or search claim is made.

The [CNAME extension](../OWNED_CNAME_CANARY.md) adds one owned `gamma` alias,
initially targeting owned `alpha`, then retargeted to owned `beta`.
The 41-request API CRUD/readback run passed; independent post-audit observed
seventy-nine identities absent across eighteen runs, zero retained/unresolved.
This does not test resolution, target-existence policy, chains, CNAME TTL or search.

The [MX extension](../OWNED_MX_CANARY.md) adds one owned `delta` MX record with
unchanged owned exchanger `alpha` and preference `10 → 20` API readback.
The 51-request run passed; independent post-audit observed eighty-four
identities absent across nineteen runs. A test-only MX/CNAME reference collision
was caught and repaired before live execution; original evidence was retained.
No mail delivery, exchanger selection, numeric-range behavior, MX TTL or search claim.

The subsequent user-approved fixture cleanup removed the MX namespace adapter.
Canary tests now opt into native MX support in the existing generic fixture;
default/copy behavior and historical tests outside that helper are unchanged.
This offline-only cleanup did not rerun live tests or change production code.

The [TXT extension](../OWNED_TXT_CANARY.md) adds the sixth owned identity:
short ASCII literal text `wapi-owned-canary-v1 → wapi-owned-canary-v2`.
The 61-request API CRUD/readback run passed; independent post-audit observed
ninety identities absent across twenty runs, zero retained/unresolved.
The six-entry ceiling is unchanged and now full. No DNS, quoting, encoding,
substring/size-boundary, TXT TTL or search claim is made.

### Bounded six-language read transport

[The subsequent read-only pass](../LIVE_READ_PARITY.md) completed root-schema
and exact-view GETs in cURL, Bash, Python, PowerShell, Go and Rust: twelve
HTTP200 responses with identical sanitized summaries. Bash/cURL share a
transport; Go/Rust use direct HTTP, not an adopted SDK. This does not establish
other-route, field-value, generated-example or mutation parity.

```bash
npm run test:live-read-parity
npm run live:read-parity
```

The second command prints an offline plan. Explicit live `--run` requires the
fixed `.86` target, secure credentials and WAPI version `2.14` (without `v`),
unlike the older lab runner's `v2.14` interface. Target-only TLS exception
settings remain explicit. Offline tests compile cached dependencies without
downloads; missing runtimes/cache block the batch. Build output stays outside
scripts to avoid provenance contamination.

The separate opt-in `--case view-scalar` plan preserves that baseline.
With explicit `--run`, it performs one name/is_default exact-view GET per
language, no root repeat. Six live HTTP200 normalized results agreed on
`isDefault:true`. That original scalar pass used shared Node JSON/Boolean
validation, not independent native typed decoders.
No new fixtures, writes, DNS checks or refreshed cleanup audit.

The next pass added native scalar guards in Python, Go, PowerShell and Rust,
retaining Node as a second validator. Direct-child loopback tests establish
rejection before stdout, independently of Node; a new six-read live batch
passed with equal summaries. Bash/cURL remain shared-validator paths.
Rust's exact serde_json1.0.154 direct pin was user-approved and built offline,
with registry lock entries unchanged. A PowerShell truncated-JSON gap was
caught and repaired before live reads; initial failure evidence remains.
No general parser/duplicate-key-policy, SDK, DNS or broad field-parity claim.

The opt-in `--case view-boolean-search` plan adds no writes: anchor, then
true/false equality filters, three GETs per language. All 18 live GET200s agreed
on counts `[1,1,0]`. Lowercase Boolean URI literals were accepted for this
lab query; local docs establish equality/AND, not literal spellings.
Empty results expose no invented view/Boolean; errors or contradictions stop
without retry/fallback. Pair consistency is shared harness logic, not four
independent native sequence validators. Existing baseline/scalar cases remain.

The separate `--case view-cache-ttl` plan requests only name/max_cache_ttl/
use_max_cache_ttl. Six live GET200s agreed on uint604800 and Booleanfalse.
Four native guards and Node validate decoded types/range; loopback boundary
tests are not live write-range evidence. No effective DNS/cache TTL, default/
inheritance behavior or raw number-notation equivalence claim. No new
fixtures, dependencies, writes, cap changes or cleanup-audit refresh.

Offline language groups now run concurrently with isolated loopback servers,
credentials, state and owned workdirs; production batches remain serial.
All 384 harness scenarios and 380 native observer cases were retained.
Observed matrix duration fell from the earlier ~123 seconds to ~58 seconds,
not a controlled benchmark or CI guarantee. No appliance calls were made
during this test-only cleanup.

### Closed SRV canary subset

[The separate SRV case](../OWNED_SRV_CANARY.md) uses three owned fixtures
instead of increasing the default six-entry ceiling. New runs require
`--profile=canary --canary-case=srv`; the dry-run remains offline.
One26-request live invocation passed a port-only8443→9443 update, unchanged
target/priority/weight and disabled-parent checks. Independent post-audit
observed93identities absent across21runs, zero retained/unresolved.
An exact-case parent helper protects the actual zone for nested SRV names.
No DNS/service connection, selection behavior or multilingual-write claim.

The separate [notification/endpoint schema batch](../ENDPOINT_SCHEMA_LAB_REVIEW.md)
returned five HTTP200 responses and 89 top-level field names. Its three
endpoint log-level declarations contain ERROR/WARNING/INFO/DEBUG, without
REST/DXL. This is 2.14 metadata only, not active 2.13.7 correction approval,
write acceptance, connectivity or delivery.

### Capped schema-only inventory

[The broader metadata cohort](../LIVE_SCHEMA_INVENTORY.md) accounts for 280
root names: 263 schemas observed, `request` HTTP400 retained, sixteen explicitly
blocked names not queried. The 5,153 top-level object-field entries are
declarations, not field-value acceptance; unknown descriptors stay unknown.

```bash
npm run live:schema:inventory -- --offset 0 --limit 8
node --test scripts/live-schema-inventory.test.mjs
```

The first command defaults to dry-run. Explicit live batches are fixed-target,
schema-only and capped at 32 serial requests. Any failure stops its invocation;
reports preserve partial evidence. No caller-selected route, mutation or data
query is exposed. The live CLI needs the sealed ignored root artifact; unit
tests instead use a closed synthetic fixture and need no live evidence files.

### Guarded pinned Go SDK method

[The separate SDK read proof](../GO_SDK_GUARDED_READ.md) used real v2.12.0
constructor/builder/GetObject/decoding with a supported custom bounded HTTP
requestor. One exact-view GET200 matched the normalized native-Go result.
The stock requestor was not exercised; SDK adoption, generated examples and
the historical failure's cause remain unproven.

```bash
npm run test:go-sdk-live-read
npm run live:go-sdk-read
```

The helper defaults to offline module verification, loopback tests and build,
with zero appliance calls. Explicit `--run` enables the single fixed-target
read after those checks. It uses `WAPI_LAB_VIEW`, version `2.14` without `v`,
existing secure credentials and explicit target-only TLS settings.
Historical fixture/wrapper proofs are unchanged; the older broad Go live
validator is not a substitute for this guarded path.

## Live Validation

Live validation is read-only by default and requires environment variables. Do not write credentials into files or shell scripts.

```bash
export WAPI_HOST="<nios-grid-hostname-or-ip>"
export WAPI_USERNAME="admin"
export WAPI_PASSWORD="<password>"
npm run live:validate:schema
npm run live:validate:examples
npm run live:validate:go-client-examples
```

The generated examples use placeholders and environment variables. `live:validate:examples` reads schema support and probes the workflow-related object collections without running upload finalization, service restarts, member creation, RPZ changes, or threat-protection updates. `live:validate:go-client-examples` runs read-only Go-client smoke probes for representative generated read/search examples. TLS verification is the default; insecure TLS options appear only in troubleshooting notes.

For the supplied WAPI 2.14 lab, `npm run live:assess:wapi214` provides a separate,
host-restricted GET-only assessment. It selects `v2.14` explicitly, compares the
advertised inventory with the supplied HTML and pinned Swagger inputs, and
records only bounded schema projections and record-read counts under ignored
`test-results/live-wapi214/`. Its fixture tests run with
`npm run test:appliance-snapshot`; ordinary `npm test` makes no appliance calls.
This is not full example or mutation validation. The workflow validator uses an
existing RPZ zone for RPZ-record reads and an existing network reference for DHCP
statistics; missing context is an explicit skip, not a pass. It skips ordinary
`fileop` reads because retrieval is unsupported. Six threat-protection-related
probes are environment-blocked because management interfaces are not enabled;
they require an additional member to be joined and tested later.
`WAPI_INCLUDE_SLOW_STATISTICS=1` cannot bypass this blocker. Blocked and skipped
checks are coverage gaps, not passes. HTTP, JSON, and transport failures remain failures,
produce a nonzero exit, and do not prevent later probes from running. Reports
redact discovered zone names and object references.

Generated Python examples are policy-validated for `ibx-sdk` usage. See `../PYTHON_SDK_EXAMPLE_REVIEW.md` for the Python policy. Generated Go-client examples are compile-validated, policy-validated, and read-only live smoke-validated. See `../GO_CLIENT_EXAMPLE_REVIEW.md` for the guarded mutation QA framework and remaining live execution requirement.

For a lab appliance with a self-signed certificate, use the explicit troubleshooting flag instead of changing the script default:

```bash
WAPI_ALLOW_INSECURE_TLS=1 npm run live:validate:schema
WAPI_ALLOW_INSECURE_TLS=1 npm run live:validate:examples
WAPI_ALLOW_INSECURE_TLS=1 npm run live:validate:go-client-examples
```

### Disposable WAPI 2.14 Lab Tests

`live:validate:lab` is restricted to the fixed approved disposable host and
WAPI 2.14; it is not a general-purpose mutation client. Its default dry run
is offline and requires no mutation opt-in:

```bash
WAPI_VERSION=v2.14 npm run live:validate:lab -- --dry-run
```

After confirming that `WAPI_HOST` is the approved lab and credentials are set,
authorized execution requires both the environment opt-in and `--run`:

```bash
WAPI_VERSION=v2.14 WAPI_LAB_MUTATION=1 \
  npm run live:validate:lab -- --run
```

The runner creates unique disabled `.invalid` zones, exercises A-record and
RPZ CNAME storage, verifies field-specific search behavior and aggregate-record
associations, and cleans up by exact identity and ownership. It persists
mutation-returned references because updates may invalidate old references.
Results and recovery identities are under `test-results/live-lab/<run-id>/`;
`--recover` accepts that run ID, not an arbitrary manifest path, and requires
the same mutation authorization. No threat-protection endpoints, DNS
enforcement, service restarts, interface enablement, or member joins are tested.

The standard lab run passed its scoped cases and cleanup. The later
authoritative- and same-view RPZ-copy runs accepted array selections and
rejected their scalar selections. An independent GET-only audit checked
66 identities across all 13 persisted runs and found zero retained resources.
Evidence limitations and earlier failures are recorded in the
[migration review](src/content/getting-started/wapi-214-review.md).
Offline tests run through `npm run test:lab-validation`; normal `npm test`
does not contact the appliance.

Persistence replaces each JSON file through an exclusively created sibling
temporary file, complete write, close and rename. Recovery is published first;
failure of either file rejects the save. Fault tests use synthetic artifacts
and mocked transport, not new lab runs. Existing permission bits are preserved;
owner/group mismatch and special modes are refused. Replacement does not retain
ACLs or other inode metadata: use ordinary run-owned files only.
Run and recovery writers must remain serial. The pair is not transactional;
power-loss durability and adversarial directory-race protection are not proven.
An interrupted process can leave ignored sibling temp files; this increment
does not automatically delete them or guarantee cleanup after interruption.

Mutation/recovery CLI commands acquire the fixed
`test-results/live-lab/.writer.lock` before reading recovery or running the
scenario and retain it through cleanup/final persistence. All scenarios and run
IDs share this marker. Access/argument checks happen first; dry runs create no
lock or artifacts. `WRITER_LOCK_HELD` means no protected operation began.
`WRITER_LOCK_RELEASE_UNCERTAIN` means the invocation could not verify normal
release; do not infer successful appliance cleanup from marker removal.
Primary execution errors are preserved alongside code-only release diagnostics.

There is no automatic stale-marker reclaim, wait or force option. After an
interruption or lock error:

1. Stop additional batches; confirm the previous invocation is no longer active.
2. Review that run's recovery identities, ownership and cleanup disposition.
3. Obtain task-specific approval before removing a confirmed stale marker.

Do not remove it solely because it is old or a PID is absent. Do not retry
ambiguous mutations. The lock coordinates cooperating CLI invocations sharing
this output root only; other hosts/checkouts, older runners, direct `runLab`
callers and unrelated clients remain outside its protection.

Recovery uses only a valid `recovery.json`; it never falls back to a successful
`result.json` when recovery is missing, malformed or invalid. Manifest
identities/references still require current ownership checks and bounded
reconciliation. Missing or malformed **regular** result files are not recovery
inputs; unsafe paths and nonregular files remain refused.

Treat results as snapshots, not cleanup certificates. The runner sets
`cleanup: passed` before processing cleanup entries and saves during that loop,
so a saved `status: passed` / `cleanup: passed` can precede completed cleanup.
Final persistence failure prevents normal CLI completion while older result
bytes may still say passed. JSON validity, mtime or lock absence is insufficient:
associate the report with invocation-completion evidence and perform any
required independent exact-identity cleanup verification before further writes.

To reproduce the historical selector proposal, use its explicit
`--check --baseline-snapshot` mode. This requires local Git history containing
`1d62954e314e8b967ae60665a5650bc9fc4583fe` and Git support for
`--no-lazy-fetch`. The locked original runner is read, never executed; its
SHA-256 remains enforced. Missing history or unsupported Git fails without
fetching or substituting current source. Default checking remains strict.

The separate authoritative-copy scenario is opt-in and does not run as part
of the standard fixture suite:

```bash
WAPI_VERSION=v2.14 npm run live:validate:lab -- --copy-dry-run
WAPI_VERSION=v2.14 WAPI_LAB_MUTATION=1 \
  npm run live:validate:lab -- --copy-run
```

It uses two owned, disabled zones and at most seven manifest identities.
It tests `"A"`, `["A"]`, and `["A","AAAA"]` independently, preserving a
destination CNAME sentinel and resetting only verified copied children
between cases. Clearing and replacement are explicitly false. The fixed
budgets are 128 validation requests plus a separate 32-request cleanup reserve;
the standard scenario keeps its existing 64/32 limits.

HTTP success must be corroborated by destination contents. Rejected forms
remain separate observations, and an all-rejected run is inconclusive rather
than passed. Sanitized error codes and fixed diagnostic hints are retained
without raw API error text. Recovery uses the same run-ID-only interface and
exact scenario-specific identity allowlist. This scenario does not test RPZ
cross-view copying, restarts, or threat protection.

The successful copy run used a verified destination object reference rather
than its FQDN. Earlier invalid-reference runs remain inconclusive evidence;
they are not selection-type failures. The two array cases passed destination
checks and cleanup. This scoped WAPI 2.14 evidence does not authorize an
additional schema correction.

Same-view RPZ copying has its own explicit scenario:

```bash
WAPI_VERSION=v2.14 npm run live:validate:lab -- --rpz-copy-dry-run
WAPI_VERSION=v2.14 WAPI_LAB_MUTATION=1 \
  npm run live:validate:lab -- --rpz-copy-run
```

It uses two owned, disabled `LOCAL`/`GIVEN` RPZs in an existing view, with
CNAME/A substitution fixtures and a destination sentinel. It has the same
seven-identity and 128/32 request bounds, exact ownership checks, independent
selection cases, and order-independent dependency-safe recovery. Destination
arguments are the existing view name and owned RPZ name; do not substitute
the authoritative-copy function's reference convention.

No DNS view is created or modified. A recognized same-view restriction or
missing prerequisite blocks the scenario without enabling services or
switching views. The successful lab run proves only the tested same-view
substitution copies, not cross-view copying, every RPZ action, or enforcement.

### Go-Client Mutation QA

The Go-client validator supports dry-run, mutation, and recovery modes, but mutation remains disabled by default. A read-only run never requires mutation-specific variables and never writes to WAPI.

Dry-run plans the disposable `record:a` lifecycle and writes sanitized evidence without contacting WAPI for mutation operations:

```bash
WAPI_GO_CLIENT_MUTATION=1 \
WAPI_GO_CLIENT_TARGET_ID="disposable-qa" \
WAPI_GO_CLIENT_APPROVED_TARGETS="disposable-qa" \
WAPI_GO_CLIENT_APPROVED_HOSTS="$WAPI_HOST" \
WAPI_GO_CLIENT_MUTATION_ZONE="qa.example.test" \
WAPI_GO_CLIENT_MUTATION_VIEW="default" \
WAPI_GO_CLIENT_MUTATION_IPV4="192.0.2.10" \
npm run live:validate:go-client-examples -- --dry-run
```

Authorized mutation execution requires both approved target configuration and the `--mutate` flag:

```bash
WAPI_GO_CLIENT_MUTATION=1 \
WAPI_GO_CLIENT_TARGET_ID="disposable-qa" \
WAPI_GO_CLIENT_APPROVED_TARGETS="disposable-qa" \
WAPI_GO_CLIENT_APPROVED_HOSTS="$WAPI_HOST" \
WAPI_GO_CLIENT_MUTATION_ZONE="qa.example.test" \
WAPI_GO_CLIENT_MUTATION_VIEW="default" \
WAPI_GO_CLIENT_MUTATION_IPV4="192.0.2.10" \
npm run live:validate:go-client-examples -- --mutate
```

The mutation lifecycle is `ENSURE_ZONE -> CREATE -> VERIFY -> UPDATE -> VERIFY -> DELETE -> VERIFY -> CLEANUP_ZONE`. The script generates a unique record name in the approved zone, creates the zone only if it is absent, marks run-owned resources with a run-specific comment, verifies ownership before cleanup, and writes sanitized JSON/Markdown evidence under `new/test-results/live-go-client/`. If a created resource cannot be cleaned up, a local ignored recovery manifest is retained in the run evidence directory.

Recovery requires explicit mutation authorization and the recovery manifest path:

```bash
WAPI_GO_CLIENT_MUTATION=1 \
WAPI_GO_CLIENT_TARGET_ID="disposable-qa" \
WAPI_GO_CLIENT_APPROVED_TARGETS="disposable-qa" \
WAPI_GO_CLIENT_APPROVED_HOSTS="$WAPI_HOST" \
npm run live:validate:go-client-examples -- --recover new/test-results/live-go-client/mutation/<run-id>/recovery.json
```

Do not run `--mutate` or `--recover` outside an approved disposable QA Grid. The normal validation and CI path should use read-only, dry-run, and mocked unit tests only.
