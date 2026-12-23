# WAPI 2.14 Lab Coverage

## Inventory is not executed coverage

Target: `10.113.21.86`, WAPI 2.14. Authorization, TLS exception and the first
bounded live outcome are recorded in
[LIVE_LAB_TEST_AUTHORIZATION.md](LIVE_LAB_TEST_AUTHORIZATION.md).
The active WAPI 2.13.7 contract and pending corrections remain separate.

## Source-scoped population reconciliation

`new/sources/wapi-coverage-populations.json` is an additive bridge across
existing inventories, not a replacement source or new runtime test matrix.
Active2.13.7 object/group-qualified field identities, documented path/method
contexts, query-dispatched functions, structures and indexed examples remain
separate populations. Preview2.14 manifest categories and the historical
schema-GET summary retain their different versions, sources and limits.

Source-accounting eligibility means only that an exact identity can be counted
in its declared source scope. Runnable, mock, authorized/executable live-read,
live-write and operational denominators remain unknown where no complete
case/fixture/safety review exists. Do not add path/method entries to per-object
supported contexts, or treat generated POST/function dispatch as CRUD permission.
Structure metadata alone supplies declared totals, not member lists. The
additive inventory below enumerates exact preserved-source definitions;
OpenAPI/API correspondence and runtime eligibility remain separate unknowns.

Example reviews are joined by stable ID and stage. The EA-form ledger selects
seven legacy records; the historical-version context ledger selects six other
legacy records and one modern record. The later
[modern read-tab source-form ledger](MODERN_READ_EXAMPLE_REVIEW.md) selects
96 other modern records. The
[legacy grid DNS default ledger](LEGACY_DNS_DEFAULT_EXAMPLE_REVIEW.md)
adds 22 property-default illustrations, not request or response examples.
The [legacy record-form ledger](LEGACY_RECORD_EXAMPLE_REVIEW.md) adds six
insertion fragments and four property-default illustrations. All five sets
are pairwise disjoint; their union is 142 (97 modern and 45 legacy),
not a union of every repository review.
The EA-form stage still has 487 legacy / 16,438 modern records outside its
selection; 449 legacy / 16,341 modern records are absent from the five named
ledgers. Neither count establishes runnability or absence of other reviews.
The modern ledger retains unknown source-version, syntax, runtime and
wire-effects stages; source-form candidates are not runnable programs.

Pass50 adds `new/sources/modern-read-example-review-batch2.json`: another
96modern read-tab records on16closed, hash-pinned pages. Selection uses
lexical source-path order and excludes pages with any previously reviewed
read-tab ID. All96are source-form candidates,16per language; none has syntax,
completeness, execution, wire behavior or runnability established by this
stage. Seven focused tests and the artifact write/check passed; integrated
validation passed in a separate authorized attempt after a host timeout.
The fresh suite reported1,476passes/three skips/zero failures or cancellations;
provenance, full validation and the post-suite sealed check passed without
refresh. The initial discovery lookup of the historical
ledger's record array failed because that ledger uses `entries`; the
correction and original failure are retained in the focused evidence.
The five-ledger142-ID snapshot and population bridge remain unchanged;
an independent six-ledger exact-ID join finds238distinct reviewed records
(193modern /45legacy). Outside those six named ledgers remain16,245modern /
449legacy records; these are not globally unreviewed or runnable counts.
The interrupted integrated attempt and separate proof-reporting error remain
preserved; neither is replaced by the successful attempt. Final evidence:
`new/test-results/evidence-inventory/validation/pass50-revalidation-attempt-20261223T134152Z/`.

Pass51 adds `new/sources/modern-read-syntax-validation-batch2.json` for the
new96IDs only:64parser acceptances and32deferrals (16Go /16Rust), zero
rejections or unavailable outcomes in the focused run. It reuses the bounded
parser harness after exact batch2 source/locator binding; no Go/Rust tool is
probed by this new stage. cURL acceptance is shell grammar only.
Seven focused tests and explicit artifact write/check passed; integrated
validation also passed:1,483tests passed/three skipped/zero failed or cancelled,
with provenance, full validation and one post-suite sealed check successful.
The four frozen inputs,1,960protected tracked/master paths and185immutable
evidence paths remained unchanged. Final evidence:
`new/test-results/evidence-inventory/validation/pass51-final-attempt-20261223T135449Z/`.
Completeness, imports, SDK behavior, mock eligibility,
runtime, safety, approval and runnability remain unestablished. The original
cohort's snapshots and the238-ID six-ledger source-review union are unchanged.

Pass52 adds `new/sources/go-sdk-batch2-request-capture.json`, binding one
batch2 Go ID (`3cae24c8f6ce7063dae12549744c5366fc16aa5d865a0f97553e7aed41823153`)
to reviewed authored construction inputs. Two explicit offline fixture
executions (artifact write/check) each observed one initialization, zero
constructor requestor sends, one `GetObject` send and one matching synthetic
decoded element. The capture matched authored `ad_auth_service`, return
field `name` and `_max_results=25`; the documentation slug is separately
`ad-auth-service`. This is not a correction or proof of endpoint validity.
The fixture uses an in-memory requestor with no HTTP client/transport;
`HTTPRequestsSent: 0` describes that code path, not packet monitoring.
No source program or deferred `Logout` was executed. Authentication, TLS,
server acceptance, vendor semantics, other response cases and source
runnability remain unestablished. Six injected unit tests, new-file gofmt
and real artifact write/check passed. The first integrated suite failed in
an existing compiler-process fixture before `compiler.pid` appeared; a
test-only cloned deadline adjustment from1.5s to10s retained production's
120s deadline and all lifecycle assertions. The focused transport file
then passed8/8. Historical root cause remains unproved, and both that suite
failure and a late proof/hash-check failure remain preserved.
A separately authorized frozen-code suite passed1,489tests/three skips/zero
failed or cancelled; provenance, full validation and the post-suite sealed
check passed without refresh. Final evidence:
`new/test-results/evidence-inventory/validation/pass52-revalidation-attempt-20261223T150635Z/`.
Original capture artifacts are unchanged; the shared test fixture gains
one additive Go test file, not an unchanged compilation closure.

#### Source identity follow-up for the captured Go case

Read-only source review confirms that `ad_auth_service` is the exact object
identifier, not a guessed normalization of `ad-auth-service`:

- Modern page frontmatter (`ad-auth-service.md:3-8`) and
  `new/src/data/objects.json:3-8` explicitly bind `objectName: ad_auth_service`
  to `objects/ad_auth_service.html`; the hyphenated string is the site slug.
- Preserved `objects/ad_auth_service.html:54-67` names that same object and
  reference prefix. Lines78-83 identify `name` as a basic field requestable
  through `_return_fields`; its definition is at lines181-190.
- The modern page's collection endpoint is GET (`:27`). Pass52 separately
  captures the SDK-constructed GET for this exact candidate through an
  in-memory requestor. Neither observation is HTTP transmission or server
  acceptance. `_max_results=25` is authored-example intent, not an
  object-specific requirement established by this review.

Preserved source SHA-256:
`5355a56b97585f7f76ec69996b8688f20bdac96e42721695e7dbfcd6f44a05bd`.
Modern page SHA-256:
`846465f016148bee55be1bb3c4660623fc446cccc0dc1fa08b423743a42a9c9f`.
This documentation-only finding changes no machine-readable stage outcome,
example count, schema, source, runtime eligibility or live-coverage claim.

Pass53 adds `new/sources/batch2-go-source-semantics.json`, a metadata-only
overlay on16existing Go IDs:16exact authored/canonical object-name joins,
44unique preserved DT field-definition start tags and16modern documented
collection-GET routes. Closed source, metadata, body and byte/line locator
pins establish presence, not field readability, types or authorization.
Preserved-method proof is not assessed; modern version uncertainty remains
separate from the preserved2.13.7banner. Pass52's historical in-memory SDK
stage is linked for its one candidate only, not credited to the other15.
Five focused tests and explicit artifact write/check passed; integrated
validation passed with1,494tests passed/three skipped/zero failed or cancelled.
Provenance, full validation and one post-suite sealed check passed without
refresh or retry within this attempt. After-proofs retained1,967protected
paths,291immutable evidence paths and four frozen inputs unchanged.
Final evidence:
`new/test-results/evidence-inventory/validation/pass53-final-attempt-20261223T181000Z/`.
The238-ID source-review union, existing syntax
snapshots and254structure/1,649member inventory remain unchanged. No parser,
SDK, source program or network operation is executed by this overlay.

For the original source-review cohort, the earlier independent artifact,
`new/sources/modern-read-syntax-validation.json`, records parser outcomes for
the same96IDs without rewriting the source-form ledger:64accepted /
32Go/Rust deferred. cURL acceptance is shell grammar only; Python/PowerShell
acceptance is parser-only. Completeness, mock eligibility, safety, runtime,
request parity and runnability remain unestablished. This syntax stage adds
no new IDs to the five-ledger source-review union.

The additive `new/sources/modern-go-syntax-validation.json` then records
16Go parser acceptances and16Rust deferrals. Its exact-ID join with the prior
stage yields80accepted/16deferred across the same96IDs; prior64outcomes are
hash-bound historical results, not rerun. The original64/32snapshot remains
unchanged. Neither stage establishes compilation, completeness, mock
eligibility, execution or runnability.

`new/sources/shell-read-example-contracts.json` adds a pure static stage for
32cURL/Bash IDs: all16pairs match in complete authored template options and
URL/query construction. Source-documentation version remains unknown,
literal request version2.13.7 is separate, and GET is authored intent only.
No selected program/parser/mock/HTTP request is executed by this stage;
wire method, authentication/TLS behavior, schema validity and runnability
remain unestablished. The142-ID source-review union is unchanged.

`new/sources/shell-read-cli-mock-validation.json` adds source-executed,
whole-template-allowlisted CLI-shim observations for32shell IDs. All192fixed
scenarios passed per complete invocation, with96exact-argument shim calls
and96zero-call guard cases. This uses a trusted fake curl and synthetic
variables only, not actual curl/HTTP/TLS/SDK/appliance behavior. Eligibility
is established only for this fixture, not live execution or general
runnability. `ownedGroupCleanup` means child/stdio closure plus group
signaling or `ESRCH`, not independently observed reaping of all descendants.
The source-review union and earlier stage snapshots remain unchanged.

The bridge reconciles 282 active objects, 5,879 group-qualified fields,
254 structures with 1,649 separately source-enumerated members, 283 paths /
462 method entries, 1,097 supported-object method contexts, and 183 functions
across 54 objects. The function catalogs declare 581 field occurrences /
580 unique qualified members; one repeated `user_name` declaration in
`fileop.creategcpuser` is retained as a source gap, not repaired.
Preview manifest scope remains 19 categories / 278 expected objects.
These counts must not be summed into one API or validation denominator.

### Exact structure-member accounting checkpoint

Read-only reconciliation of the preserved2.13.7
`current/10.113.21.71/wapidoc/additional/structs.html` found254top-level
structure sections,1,649member-definition blocks and1,649anchored definition
IDs. Their structure-anchor set and every per-structure count match the
generated metadata; no duplicate definition IDs or empty structures were
observed. This measures preserved-source definitions, not OpenAPI properties.

CP-03-STRUCT-MEMBERS-01 adds
`new/sources/wapi-2.13.7.structure-members.json` and the separate
`structure-member-entries` population. Structured parsing and focused checks
reconciled all254parents/1,649anchored definitions/1,649unique qualified authored
names, with zero duplicate DT IDs, duplicate-name groups or missing names.
All254existing structure IDs remain stable and reference their exact members.
Integrated validation passed; OpenAPI/API member correspondence remains unknown.

The machine-readable `sourceNameGapCount` retains1,023DT-prefix spelling
differences across162structures, all kind
`DT-prefix-differs-from-structure-name`. For example, authored structure
`admingroup:adminsetcommands` contains definition
`admingroup.adminsetcommands.disable_all`. Structural containment establishes
the source parent; no colon/dot normalization or API mapping is guessed.
These are not1,023missing members or established documentation defects.
All member names remain present. OpenAPI/API/schema/runtime correspondence
is unknown, and no schema or preserved-source edits were made.

### Source-to-contract mapping limitation

Read-only follow-up to CP-03-STRUCT-MEMBERS-01 found no explicit
structure-member bindings in the active 2.13.7 contract generator:

- `new/scripts/generate-openapi.mjs:134-160` uses generic object schemas
  with `additionalProperties: true` for its struct/object type branch;
  arrays likewise receive generic object items. Earlier type/prose branches
  can take precedence, so this is not a claim that every structure-valued
  field reaches that branch.
- Object response/create/update properties come from parsed object fields
  (`:264-294`); component assembly adds object and function schemas
  (`:457-460`), not the separately enumerated structure-member inventory.
- `new/scripts/generate-content.mjs:4422-4438` builds documentation `usedBy`
  links from object fields' `structureRefs`. These identify documentation
  relationships, not member-level OpenAPI property bindings.

Accordingly, all1,649source members retain **unknown correspondence**:
neither missing contract properties nor proven mappings are established.
Matching property names, version alignment and permissive generic objects
are insufficient to establish exact identity, type or request/response
semantics. A future mapping checkpoint must supply an explicit binding
basis and record absent or ambiguous bindings without name normalization.
This limitation review changed no schemas, ran no generators or live calls,
and does not complete the broader source-to-contract reconciliation.

### Inventory validation evidence

Nineteen focused inventory/population tests and both artifact generation/
check pairs passed. Focused evidence:
`new/test-results/evidence-inventory/validation/pass49-focused-attempt-20261222T213616Z/`.

The full suite completed before a host/plugin interruption:1,469passed,
three skipped, zero failed. Both artifact checkers passed. The continuation
verified all six checkpoint inputs against their captured pre-test hashes,
then completed provenance, full validation, sealed-evidence and integrity
checks without rerunning tests. All2,019protected paths matched baseline
`7f1f2618`; source, metadata, OpenAPI, old stages and private evidence remained
unchanged. Interruption was not a test failure.

Suite evidence:
`new/test-results/evidence-inventory/validation/pass49-final-attempt-20261222T215109Z/`.
Remaining checks and reuse proofs:
`new/test-results/evidence-inventory/validation/pass49-resume-attempt-20261223T064258Z/`.

Focused population tests passed 7/7; real generation/check passed.
The reconciled full suite reported 1,412 passes / three skips / zero failures,
and full validation passed. The private evidence-file snapshot's later
membership failure and reviewed refresh are recorded separately in
`checkpoints.md`; they do not invalidate or refresh a live observation.

## Live evidence snapshots

The [scoped field/attempt register](LIVE_LAB_FIELD_ATTEMPTS.md) separates
three later Node field cases, their successful assertion evidence and two
blocked pre-audits. Its unknown eligible denominator is not a coverage
percentage; the register does not replace private journals or failure evidence.

The [machine-readable CAA/SRV case slice](LIVE_LAB_CASE_MATRIX.md) indexes
14 case/execution-path cells without claiming a complete object/field matrix
or a complete historical-run inventory. Unknown runtime denominators remain
explicit; schema counts are not runtime coverage percentages.
The separate [32-journal ledger](LIVE_LAB_RUN_LEDGER.md) reconciles persisted
authority and saved results against its saved audit, without a fresh
appliance observation or a claim of complete attempt history.

The later [Node-only AAAA TTL case](OWNED_AAAA_TTL_CANARY.md) passed one
paired `ttl:300,use_ttl:true` update/readback and cleanup. Its fresh post-audit
observed 122 identities absent across 33 runs. This later cohort does not
enlarge or rewrite the historical CAA/SRV matrix or 32-journal ledger.
An earlier pre-audit timeout remains preserved; the successful continuation
used a new gated attempt. No DNS-effective TTL or native-language parity
claim follows.

The subsequent [Node-only MX exchanger case](OWNED_MX_EXCHANGER_CANARY.md)
passed one exchanger-only update/readback with preference unchanged, followed
by cleanup. Its independent post-audit observed 126 identities absent across
34 runs. This is stored-value evidence, not DNS/mail delivery or selection,
and does not rewrite the historical matrix or ledger snapshots.

The later [Node-only SRV priority/weight case](OWNED_SRV_SELECTION_FIELDS_CANARY.md)
passed separate updates and readback after each, preserving target and port,
then cleanup. Its post-audit observed 129 identities absent across 35 runs.
An initial pre-audit timeout is retained separately from the successful
requested retry. No DNS selection/distribution or service-behavior claim follows.

An independent local join of the saved live root inventory, preserved appliance
pages and digest-checked official sources established:

| Inventory | Distinct object names |
| --- | ---: |
| Live root-schema inventory | 280 |
| Preserved appliance HTML headings | 282 |
| Pinned official source inventory | 278 |
| Root names matching local pages | 280 / 280 |
| Official names matching root and local pages | 278 / 278 |

Official source commit: `316cc8017f562d7672894f0018781d6a5b85d513`.
Object IDs were matched exactly, including colons, using parsed headings and
existing source indexes—not guessed from filenames.

- Root-only relative to official sources: `record:dtclbdn`, `request`.
- Local-only relative to live root: `hsm:safenetgroup`, `hsm:thalesgroup`.
- Sixteen root names matching threat-protection/restart categories are
  conservatively blocked. The other 264 names remain unreviewed, not
  automatically safe for arbitrary operations.

The local snapshot reader establishes heading/file inventory, not complete
semantic field parsing. These differences do not justify deleting preserved
pages, refreshing historical reports, changing schemas or claiming absence
of server support.

## Executed evidence

| Scope | Observed evidence | Important limit |
| --- | --- | --- |
| Root | Authenticated schema GET succeeded | Object names, not field behavior |
| Schema cohort | [263 observed / one HTTP400 / sixteen blocked](LIVE_SCHEMA_INVENTORY.md); 5,153 top-level object-field entries | Unknown descriptors, nested/functions and all value/behavior tests remain open |
| Canary prerequisites | Four required schema fields each on zone_auth and record:a; unique configured view | Metadata, not exhaustive field-value acceptance |
| Canary | Default checks, [SRV port subset](OWNED_SRV_CANARY.md) and [disabled CAA creation/readback/deletion](OWNED_CAA_CANARY.md); no ceiling increase | CAA updates, other values/fields, ranges, DNS/CA/service/mail behavior, multilingual writes, host/RPZ/copy/delivery remain open |
| Independent cleanup | Latest saved full-cohort observation:120exact identities absent across32runs | Not whole-appliance or future absence; [approved offline64/256 admission extension](AUDIT_ADMISSION_64.md) adds no live observation |
| Scoped disposition follow-up | [Three GETs for one existing historical journal](LIVE_LAB_EXTRA_ARTIFACTS.md) observed its three identities absent, zero present/unresolved | No mutation, retry, or new fixture; not a full120-identity refresh or another run |
| Languages | [Boolean search, uint/Bool view reads and networkview Boolean/string-array reads](LIVE_READ_PARITY.md) agree on sanitized types/counts; four native guards and shared validation | List contents, effective cache behavior, general parser/search equivalence, six decoders, other routes/writes, SDK/examples and broad parity |
| SDK method | [One pinned Go SDK exact-view GET200](GO_SDK_GUARDED_READ.md), real builder/method/decoding and bounded custom HTTP | Stock requestor, adoption, old failure cause and generated-model parity |
| Native write transport | [Python](PYTHON_CAA_TRANSPORT.md), [Go](GO_CAA_TRANSPORT.md), [Rust](RUST_CAA_TRANSPORT.md), and [cURL/Bash paths](CURL_BASH_CAA_TRANSPORT.md) each passed CAA in16 requests; [Python SRV](PYTHON_SRV_TRANSPORT.md), [Go SRV](GO_SRV_TRANSPORT.md), [Rust SRV](RUST_SRV_TRANSPORT.md), and [cURL/Bash SRV paths](CURL_BASH_SRV_TRANSPORT.md) each passed26 requests with one port-only PUT, under Node safety orchestration | Bash shares cURL; not fully native workflow, SDK adoption, arbitrary updates/fields, other cases or six-language write parity |
| Deferred transport | [PowerShell CAA candidate](POWERSHELL_CAA_DEFERRED.md) exposed automatic DELETE replay in offline tests; not adopted | No live calls; no supported all-replay-disable guarantee established |

## Review buckets

These are static review candidates, not reliable behavior classifications:

- Existing-configuration/singleton candidates: grid, member, DNS settings,
  views and service configuration. Do not mutate existing configurations.
- Credential/security candidates: auth services, users/groups/roles,
  certificates, keys and HSM-related objects. Avoid secret retrieval and
  uncontrolled identity/security changes.
- Outbound/delivery candidates: notification objects, syslog and DXL endpoints.
  Configuration metadata does not authorize sending traffic to unknown receivers.
- Ownership-capable CRUD candidates: selected record, address, network,
  range and zone families. Dependencies and reversible fixture plans still
  require individual review.
- Explicitly blocked operations remain excluded regardless of name bucket.

## Next bounded batches

1. Six-language read-only root-schema and exact-view parity: two serial bounded
   GETs per language, no mutation/redirect/retry, sanitized response shapes.
   Bash/cURL share a transport and must not count as independent client stacks.
   **Completed for these two routes only**; see the separate evidence record.
2. Possible subsequent schema-only notification family:
   `notification:rest:endpoint`, `notification:rest:template`,
   `notification:rule`, `syslog:endpoint`, `dxl:endpoint`.
   All five join to root, local pages and official sources. Request schema
   metadata only; no object data, credential fields, connectivity or delivery.
   **Five GETs completed**, observing 89 top-level field names and three
   endpoint log-level declarations; [separate results](ENDPOINT_SCHEMA_LAB_REVIEW.md).
3. Further owned-write families only after version-specific dependency,
   field, ownership, recovery and independent-cleanup gates.

The subsequent [capped inventory](LIVE_SCHEMA_INVENTORY.md) accounts for all
280 root names without treating the `request` failure or sixteen exclusions
as passes. The original snapshot's unreviewed/not-probed labels remain historical.

## Reproduction evidence

Local `readSnapshot` and `loadSources` joins exited 0; no network or mutation
was involved. Ignored proof:
`new/test-results/lab-validation/cp-live214-static-coverage-join.nuon`.
Original root inventory and canary field gates remain separate artifacts;
their original not-run/not-probed labels are not silently rewritten.
