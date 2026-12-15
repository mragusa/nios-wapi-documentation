# Live Lab Testing Authorization and Boundaries

## Approved offline audit-admission extension

The user explicitly approved raising the disposition auditor's manifest limit
from32 to64 while retaining the256-entry identity limit, every historical
journal, and all other safety bounds. This pass is offline-only; no appliance
audit or live fixture run is included.
Implementation and boundary verification passed offline, as recorded in
[Audit admission](AUDIT_ADMISSION_64.md). Future new-fixture batches require
prospective headroom checks and a fresh audit; the writer does not enforce
that headroom automatically.
The Pass29 stop below remains the historical boundary, not permission to
discard journals or exceed either approved limit.

## Pass29 cURL/Bash SRV observations and historical admission stop

The [cURL and Bash SRV paths](CURL_BASH_SRV_TRANSPORT.md) each completed one
existing three-fixture case in26 requests, including one port-only PUT.
Bash executes the same cURL client; these are not independent HTTP stacks.
Node retained ownership, journals, locking, reference verification, parent
protection, and recovery authority.
Fresh audit gates observed114/30 before cURL,117/31 between probes, and120/32
after Bash, with zero present or unresolved entries.
The middle audit was reused only without intervening appliance writes.

At the end of Pass29, the32-manifest audit limit was full and new fixture runs
were stopped. The separately approved offline extension above changes that
admission policy only; it does not approve another live fixture run or journal
pruning. Existing threat-protection, restart, PowerShell, SDK-adoption,
publication, cutover, and schema gates remain.

## Latest native Rust SRV observation

The [Rust SRV path](RUST_SRV_TRANSPORT.md) completed one existing
three-fixture case in26 requests: three creates, one port-only PUT
from8443 to9443, and three deletes. Node retained ownership, journals,
locking, reference verification, parent protection, and recovery authority.
Fresh independent audits observed111 identities absent across29runs before
and114 across30runs afterward, with zero present or unresolved entries.
The approved132registry dependency identities, Cargo files, and read crate
remain unchanged. The user-installed formatter passed its post-format check.
No caps, existing operational exclusions, active contracts, schema approvals,
SDK adoption, publication, or cutover gates were broadened.
cURL/Bash remain CAA-only; PowerShell writes remain deferred.

## Latest native Go SRV observation

The [Go SRV path](GO_SRV_TRANSPORT.md) completed one existing three-fixture
case in 26 requests: three creates, one port-only PUT from8443 to9443, and
three deletes. Node retained ownership, journals, locking, parent protection,
reference verification, and recovery authority.
The fresh pre-audit observed108 identities absent across28runs; the post-audit
observed111 across29runs, with zero present or unresolved entries.
The earlier credential-gate failure made no appliance request.
No fixtures, caps, dependencies, operational exclusions, SDK-adoption gates,
publication approvals, or active2.13.7 contracts were broadened.
Rust/cURL/Bash remain CAA-only; PowerShell writes remain deferred.

## Latest native Python SRV observation

The [Python SRV path](PYTHON_SRV_TRANSPORT.md) completed one existing
three-fixture case in 26 requests: three creates, one port-only PUT
(8443 to 9443), and three deletes. Node retained ownership, journals, locks,
reference verification, parent protection, and recovery authority.
The zone was disabled; A and SRV payloads did not add a disable field.
Fresh independent audits observed105/27 before and108/28 afterward, with
zero present or unresolved entries. No other native SRV selector was enabled.
This does not establish DNS behavior, service selection, full native workflows,
arbitrary-field coverage, SDK adoption, or multilingual update parity.
All existing exclusions and separate approval gates remain unchanged.

## Latest cURL/Bash HTTP observations

The [cURL and Bash paths](CURL_BASH_CAA_TRANSPORT.md) each completed one
existing two-fixture CAA case in16 requests, two creates/two deletes and
zero PUTs. Bash execs the same cURL client; it is not an independent HTTP
stack. Node retained journals, ownership and recovery authority.
Fresh audit gates observed101/25 before cURL,103/26 between attempts and
105/27 afterward, with zero present/unresolved entries.
The middle audit was reused only without intervening writes.
Existing CAA limits, PowerShell deferral and separate approval gates remain.

## Latest native Rust HTTP observation

The [Rust transport](RUST_CAA_TRANSPORT.md) completed one existing CAA case
in 16 requests, two creates/two deletes and zero PUTs, under Node safety
orchestration. Both new owned fixtures were disabled and verified.
Its private offline build was removed; independent post-audit observed
101 absent across 25 runs, zero unresolved.

The user separately approved direct `serde = "=1.0.229"` with `derive` for
this helper, offline-cached only and without registry-version/checksum
changes. All132 registry identities were preserved; no other dependency
approval is implied. The read crate remains unchanged.

A measured native deadline failure was repaired and proved offline before
this live attempt. No existing policy, DNS/CA enforcement, full native
workflow, update coverage or six-language write parity is claimed.
PowerShell writes remain deferred; all prior operational blocks apply.

## Latest native Go HTTP observation

The [Go transport](GO_CAA_TRANSPORT.md) completed one existing CAA case in
16 requests, two creates/two deletes and zero PUTs. Node retained journals,
ownership, locking and recovery. Its private offline build was removed.
Independent post-audit observed 99 absent across 24 runs, zero unresolved.
Only new disabled owned fixtures were touched; existing policy and service
configuration were not changed. Historical Go-runner blocks remain.
No SDK, fully native workflow, update, DNS/CA enforcement or six-language
write-parity claim is made.

## Latest native Python HTTP observation

The [Python transport](PYTHON_CAA_TRANSPORT.md) completed one existing
two-fixture CAA create/read/delete case in 16 requests, with zero PUTs.
Node retained journals, locks, ownership and recovery authority.
Independent post-audit observed 97 absent across 23 runs, zero unresolved.
Only new owned disabled fixtures were touched; prior CAA limits below apply.
This is not full native-workflow, update or multilingual-write parity.

## Latest bounded CAA observation

The [disabled owned CAA case](OWNED_CAA_CANARY.md) completed one 16-request
creation/readback/deletion invocation: two POST201, zero PUTs, two DELETE200.
Both new fixtures were created disabled and verified; ownership markers
remained unchanged. Independent post-audit observed 95 identities absent
across 22 runs, zero retained/unresolved.

CAA has certificate-policy semantics. This covered only newly owned disabled
fixtures under `.invalid`, not existing policy or operational enforcement.
No DNS query, CA request, certificate issuance, restart or receiver call was
made. API disabled readback does not prove DNS nonpublication or service
isolation. NS creation was deferred, not tested. Existing authorization,
operational blocks and separate approval gates below remain unchanged.

## User authorization

Following clarification that the target is the WAPI 2.14 lab appliance
`10.113.21.86`, the user stated:

> all read and write testing is approved unless specially stated as blocked like threatprotection. test all languages and possible object end points and object fields

This expands lab-testing permission; it does not approve pending schema
corrections, adoption, publication or cutover. Active WAPI 2.13.7 remains
unchanged. Results from the 2.14 appliance must be labeled separately.

## Execution boundaries

- Preserve threat-protection, restart and all other explicitly blocked operations.
- Classify objects and fields before execution; do not interpret “all” as
  permission to mutate arbitrary existing configurations or disable safeguards.
- Writes use uniquely owned disposable fixtures, captured pre-state,
  durable recovery authority, bounded requests and independent cleanup checks.
  Stop subsequent writes on ownership or cleanup uncertainty.
- Do not blindly retry ambiguous mutations. `result.json` is advisory;
  valid `recovery.json` remains cleanup authority.
- Credential values must not appear in output, artifacts or documentation.
  Use existing secure environment configuration; no credential export.
- Retain TLS verification by default. Do not assume a configured bypass is
  suitable for every runner or scenario.
- Delivery/connectivity scenarios require identified controlled receivers,
  protocols, ports and bounded effects; none have yet been established.
- Runtime availability and example/source agreement are not transport parity.
  Required languages are cURL, Bash, Python, PowerShell, Go and Rust.

## First pass

Establish an object/field/language coverage matrix and risk classifications,
then run offline checks and bounded read-only connection discovery. Before
the first write, reconcile the existing runner's ownership, recovery, lock,
ambiguous-outcome and cleanup guarantees with the chosen fixture.

Do not run the broad WAPI 2.14 assessment unchanged: its batches include
threat-protection schema reads. Do not use the existing Go mutation runner
for the first owned-write batch; preliminary review found missing durable
pre-write recovery coverage. These are safety findings, not live failures.

The first two bounded root-schema GET attempts used certificate verification.
Both failed before any HTTP response; the diagnostic identified
`DEPTH_ZERO_SELF_SIGNED_CERT`. No mutation, endpoint delivery, blocked-object
probe or schema content retrieval occurred. Do not silently fall back to
insecure TLS; provide trusted certificate configuration or obtain a scoped
lab exception first. Offline preflight passed 107 lab-safety, 12 schema
transport and 37 pending-proposal tests.

Execution results, limitations and remaining gates are recorded in `checkpoints.md`.
The separate pending endpoint log-level proposal is still unapproved and
has not changed current schemas.

## Scoped TLS exception and root inventory

The user subsequently selected **“Approve scoped TLS exception”**, permitting
certificate verification to be disabled only for authorized lab tests against
`10.113.21.86`. This does not resolve trusted TLS or apply to other hosts.

The bounded root GET then returned HTTP 200 and valid JSON. A second root-only
inventory GET established 280 unique supported object names, including the
three endpoint objects. Sixteen names matching threat-protection/restart
categories are conservatively marked blocked; this name classification is
not a complete operational risk review. All other objects remain unreviewed,
not automatically executable. No per-object/field tests or mutations ran.

All six required command runtimes were found locally. Installation is not
compilation, authenticated transport or behavioral parity evidence.
Ignored sanitized evidence:
`cp-live214-expanded-root-lab-exception.json` and
`cp-live214-expanded-root-inventory.json`.

Prior local artifact audit found thirteen parseable recovery manifests, no
local writer lock, and mixed advisory outcomes (four passed, seven failed,
two inconclusive). This is not current appliance disposition. Fresh bounded
exact-identity checks must precede new writes.

Canary-specific ambiguous-outcome safeguards are under development. Preserve
the standard profile's existing regression evidence; do not execute that
profile live while its known ambiguous-completion limitations remain open.

## First bounded live canary outcome

The oracle's first pre-live review blocked execution on unresolved child
dependencies. The repaired canary preserves its parent zone after uncertain
child creation/deletion, even when immediate reads show absence. Attempt two
conditionally cleared only this profile after final checks and fresh gates.
The original standard-profile assertions remain unchanged.

The GET-only auditor validates every recovery manifest before requests, uses
exact name/fqdn plus view searches without a comment filter, and refuses
mutations. It shares the existing cooperating CLI lock and rejects retained,
foreign, malformed or explicitly unresolved state. Only successful empty
arrays establish fresh observed absence; no saved cleanup flag substitutes.

Before the canary, 66 GETs across thirteen validated runs found every exact
identity absent. Live zone_auth/record:a schema reads confirmed required fields;
the configured DNS view was unique. Normal full tests, validation and historical
comparison reproduction then passed. The combined source/proposal/hook lane
passed 445 tests, including the 37 pending endpoint-proposal guards.

The canary invocation completed with exit 0 and fifteen bounded requests:
two POSTs returned 201, two DELETEs returned 200, with ownership/readback and
absence checks. The zone was disabled; its A record used a documentation
address. No update, host, RPZ, copy, restart, threat-protection or delivery
operation ran. Saved status/cleanup reported passed, then a separate auditor
invocation independently observed all 68 identities across fourteen runs
absent, zero present and zero unresolved (exit 0). This is fresh bounded
observation, not a transaction/durability guarantee or broad lab survey.

Ignored evidence under `new/test-results/lab-validation/`:

- `cp-live214-canary-dry-run.nuon`
- `cp-live214-canary-schema-view-gates.json`
- `cp-live214-prior-disposition-live.nuon`
- `cp-live214-canary-reconciled-checks.nuon`
- `cp-live214-first-canary-invocation.nuon`
- `cp-live214-post-canary-disposition.nuon`

### Coverage still open

| Area | Established | Not established |
| --- | --- | --- |
| Object inventory | 280 root-supported names | Per-object/field coverage or safe execution classification |
| Canary | Two owned fixtures, create/read/delete and fresh absence | PUT, other values, other object families |
| Languages | [Twelve authenticated root/view reads](LIVE_READ_PARITY.md) across six paths | General behavioral parity, SDK adoption and generated examples |
| Endpoints | Three names in root inventory | REST/syslog/DXL configuration, enum acceptance, connectivity or delivery |
| TLS | Explicit target-only lab exception | Trusted certificate validation |
| Recovery | Tested canary uncertainty and cooperating local lock | Distributed coordination, power-loss durability or standard-profile ambiguity repair |

Next pass: bounded six-language read parity and risk-classified object/field
batches. Do not infer coverage from inventory, installed tools or schema metadata.
The [coverage matrix](LIVE_LAB_COVERAGE.md) records the independent local
inventory joins and the limits of each evidence layer.

The bounded six-language root/view pass subsequently completed: twelve GET200
responses, equal normalized summaries, no mutation. Bash/cURL share transport;
Go/Rust use direct HTTP, not an SDK. Trusted TLS and broader field/operation
coverage remain unresolved.

The [schema-only cohort](LIVE_SCHEMA_INVENTORY.md) subsequently accounted for
all 280 root names: 263 metadata observations, one preserved `request` HTTP400
and sixteen blocked names not queried. This adds no write, field-value,
configuration, connectivity or delivery evidence.

## Owned A-record PUT canary

The next reviewed canary revision adds exactly one `ipv4addr` PUT to the
existing two-fixture profile. It creates the A record at `192.0.2.10`,
updates it to `192.0.2.11`, verifies readback, verifies the parent zone remains
disabled and performs ownership-checked cleanup. No additional profile,
fixture identity or broad mutation dispatcher was introduced.

If the server returns a changed reference, its exact owned identity must be
verified before replacing the known recovery reference. A failed verification
GET remains ambiguous PUT completion, not a definite rejection of the write.
Sticky uncertainty, child-to-parent protection and zero-PUT recovery remain.
Historical fifteen-request C/R/D logs were not refreshed.

Full tests and validation passed. Independent pinned-local-Git comparison
proved the standard/CLI/copy/RPZ test suffix byte-identical to
`10ecd145c5eeac55d72e9a34b175351cad11e206` (50,989 bytes, SHA-256
`ba8aa5b5f60a82fcfdaa8f922a15db3c18f5d0ecb0bd1cebb977d9f1a1fb268e`).
The oracle cleared implementation subject to fresh pre/post disposition.

Fresh pre-audit observed 68 identities absent across fourteen runs.
The actual invocation exited 0 with nineteen requests, two POST201, one
record:a PUT200 and two DELETE200. It followed the changed-reference
verification path; eighteen requests would suffice if the reference stayed
unchanged. Field readback and final disabled-zone verification passed.
Independent post-audit observed all seventy identities absent across fifteen
runs, zero retained and zero unresolved.

Ignored evidence under `new/test-results/lab-validation/`:

- `cp-live214-put-canary-field-gate.nuon`
- `cp-live214-put-canary-standard-proof.json`
- `cp-live214-put-canary-reconciled-checks.nuon`
- `cp-live214-put-canary-pre-audit.nuon`
- `cp-live214-put-canary-invocation.nuon`
- `cp-live214-put-canary-post-audit.nuon`
- `cp-live214-put-canary-independent-proof.nuon`

This establishes one fixed owned-field update through the Node lab runner,
not multilingual writes, arbitrary values, DNS enforcement, delivery, SDK
adoption or all-field behavior. Standard-profile writes remain blocked.

## Guarded pinned SDK read

The separate [Go SDK read pass](GO_SDK_GUARDED_READ.md) completed one exact-view
GET200 with v2.12.0 real constructor/builder/GetObject/decoding and a supported
custom bounded HTTP requestor. It does not run the stock requestor, whose
private transport and unbounded body/error reads do not meet this harness's
constraints. SDK logical retry/fallback attempts are denied before a second
`client.Do`; login/logout are absent.

The successful invocation had initialization1, constructor requestor sends0,
logical attempt1, `client.Do` attempt1 and decoded view count1. Parent matched
normalized native-Go summaries; raw view/reference/credential/error values
were not published. Race/full/offline checks passed after a test-only counter
repair. Historical fixtures, failure artifacts and adoption boundaries remain.

## Paired TTL/use-flag acceptance

The [next reviewed canary revision](OWNED_TTL_CANARY.md) adds one paired
`ttl:300,use_ttl:true` update after the existing IPv4 update. Canary-only A
readback requests those fields; global/cleanup/standard projections stay
unchanged. The same ownership and uncertainty mechanisms protect both writes.

Full tests/validation and pinned standard-suffix proof passed. Fresh pre-audit
found seventy identities absent across fifteen runs. The live invocation
exited0 with22requests, two PUT200 responses and assertion-verified paired
readback; the parent remained disabled. Independent post-audit found
seventy-two identities absent across sixteen runs, zero retained/unresolved.
Historical earlier canary evidence remains untouched.

No DNS-effective TTL, automatic flag, default/inheritance readback, full-range
or search behavior is claimed. No blocked operation, receiver-dependent
delivery, existing configuration change or broad mutation framework was added.

## Owned AAAA object extension

The [AAAA extension](OWNED_AAAA_CANARY.md) adds exactly one run-owned AAAA
child under the same disabled parent, with a literal IPv6 address create/read
and one address-only update/read. Exact manifest authority, canary schema
prerequisites and fault/recovery tests were added without changing shared
standard/copy/RPZ behavior, caps or historical recovery authority.

Parent full tests/validation/provenance and pinned standard-suffix proof passed.
The reviewed live invocation exited0 with32requests, three POST201, three
PUT200 and three DELETE200 responses. The parent remained disabled.
Fresh pre-audit observed72absent/16runs; independent post-audit observed
75absent/17runs, zero retained/unresolved.

This is API CRUD/readback, not IPv6 connectivity, DNS, allocation, AAAA TTL
or search testing. Existing target-only TLS exception and all explicit
operational/adoption/schema/publication blocks remain.

## Owned CNAME object extension

The [CNAME extension](OWNED_CNAME_CANARY.md) adds one exact owned `gamma`
alias under the disabled zone, targeting owned `alpha` on create and owned
`beta` after a canonical-only PUT. Existing journal, ownership and cleanup
mechanisms apply; no new profile/framework or standard/copy/RPZ change.

Parent full tests/validation/provenance and pinned standard-suffix proof
passed. Fresh pre-audit found75absent/17runs. The reviewed live invocation
exited0 with41requests, four POST201/four PUT200/four DELETE200 responses,
API readback and disabled-parent assertions passed. Independent post-audit
found79absent/18runs, zero retained/unresolved.

This establishes only API CRUD/retarget/readback, not DNS resolution, an
acceptance rule for target existence, chains, CNAME TTL or search. Earlier
proofs, target-only TLS exception and all explicit blocks remain unchanged.

## Owned MX object extension

The [MX extension](OWNED_MX_CANARY.md) adds one exact owned `delta` MX record,
exchanger ownedalpha and preference10, followed by a preference-only20 PUT.
MX route/projection admission is canary-only; the GET-only auditor adds MX
after exact manifest validation. Shared standard/copy/RPZ paths and caps remain.

Pre-live review caught a test-adapter MX/CNAME reference collision. Live
execution was withheld until isolation/restoration and explicit historical
DELETE assertions were added, full checks rerun and review hold cleared.
The initial passing checks and hold remain preserved.

Fresh pre-audit found79absent/18runs. The live invocation exited0 with51requests,
five POST201/five PUT200/five DELETE200 responses; API readbacks and disabled
parent assertions passed. Independent post-audit found84absent/19runs,
zero retained/unresolved.

This is API CRUD/preference readback, not mail delivery, DNS, preference-based
selection, range behavior, MX TTL or search. No external receiver or blocked
operation was used; existing TLS exception and approval boundaries remain.

## Owned TXT object extension

The [TXT extension](OWNED_TXT_CANARY.md) adds exactly one owned `epsilon`
TXT record with short literal ASCII textv1 and a text-onlyv2 PUT/readback.
Canary-only route/projection, exact manifest admission and GET-only audit
recognition extend the existing controls. Six identities fill, but do not
raise, the existing ceiling; caps and other profiles remain unchanged.

Parent full tests/validation/provenance, reconciled four-file scope and
historical-suffix proof passed. Fresh pre-audit found84absent/19runs.
The reviewed live invocation exited0 with61requests, six POST201/six PUT200/
six DELETE200 responses; readbacks and disabled-parent assertion passed.
Independent post-audit found90absent/20runs, zero retained/unresolved.

This proves only literal API CRUD/readback, not DNS, encoding, quoting,
substring/size limits, TXT TTL or search. No external receiver or blocked
operation was used; historical proofs and approval/TLS boundaries remain.

## Read-only view scalar across six paths

After reaching the six-identity canary ceiling, the next pass added no fixtures
or mutations. The separate [view-scalar case](LIVE_READ_PARITY.md) requested
only name/is_default from the exact configured view, one GET per language.
All six returned HTTP200 and equal sanitized summaries, `isDefault:true`.

Native clients supply bounded response bytes; one shared Node JSON/type
validator establishes the Boolean shape. This is not six native typed
decoders, SDK behavior, write parity or DNS behavior. Root/name-only baseline
commands and historical evidence remain unchanged.
Full tests/validation/provenance and real six-client loopback checks passed.
No cleanup audit was refreshed: ninety absent/twenty runs remains the prior
TXT-pass observation. Target-only TLS exception and all explicit blocks remain.

## Native scalar decoding guards

The subsequent read-only pass added index2-only scalar guards in Python,
Go, PowerShell and Rust, before response bytes leave their native child
processes. Node remains a second validator; Bash/cURL remain shared-validator
paths. The user separately approved direct serde_json1.0.154 for Rust,
offline-only. Registry package versions/checksums remain unchanged.

Direct-child tests caught PowerShell accepting truncated JSON. No live read
proceeded until its built-in parser was replaced, full checks rerun and the
native rejection matrix passed. Initial failure evidence is retained.
The subsequent six GET200s matched normalized summaries, `isDefault:true`.
No mutation, fixture or cleanup audit was added/refreshed.
This is four native scalar guards, not six decoders, general parser-policy
equivalence, SDK/DNS behavior or broader field parity. All blocks remain.

## Read-only Boolean search probes

The next [Boolean-search case](LIVE_READ_PARITY.md) used an exact configured
view anchor followed by name AND is_defaulttrue/false queries, three GETs per
language, no fixtures or writes. Local docs establish equality and AND, but
not URI literal spelling; lowercase strings were explicit acceptance probes.
Any HTTP error/contradiction stops without retry or alternative syntax.

Full checks passed before execution. All18GETs returned200 and equal normalized
counts `[1,1,0]`, anchortrue. Empty complement reported no matched view or
Boolean. This is observed lab behavior, not alternate-spelling/general search
or snapshot consistency proof. Four native guards check individual responses;
anchor/complement consistency is shared harness validation.
No cleanup audit was refreshed; earlier90absent/20runs remains historical.
All existing TLS, operational and approval boundaries remain.

## Read-only uint TTL/use-flag fields

The next [typed view read](LIVE_READ_PARITY.md) requested only name,
max_cache_ttl and use_max_cache_ttl, one exact-view GET per language.
Full checks and native rejection tests passed before appliance reads.
All six GET200s agreed on numeric604800 and Booleanfalse.

The four native JSON guards and Node require a decoded whole numeric uint32
and actual Boolean, without defaulting missing values. The observed values
are not effective-cache/default/inheritance evidence. Boundary checks were
loopback tests, not live range-write acceptance or numeric-notation equivalence.
No field search, DNS query, mutation, new fixture/dependency or refreshed
cleanup audit was added. Earlier90absent/20runs remains historical.
Existing caps, target-only TLS exception and separate approvals remain.

## Closed SRV subset without a ceiling increase

The [SRV case](OWNED_SRV_CANARY.md) reuses the canary profile/journal with
explicit `--canary-case=srv`: owned disabled zone, owned A target and one
nested-owner SRV record. It does not append a seventh default fixture.
One port-only PUT changes8443→9443; target/priority/weight stay unchanged.

Review caught the old first-label parent derivation failing for nested
owners. A narrow exact-case helper now protects the actual owned zone at all
three cleanup sites; ambiguity/publication/cleanup recovery tests passed.
Default/historical manifests, caps, scenarios and other profiles remain.
RFC owner structure was input evidence; exact WAPI acceptance was tested,
not presumed. No fallback owner or retry strategy was allowed.

Full checks and focused20/20auditor tests passed before a fresh20run/90identity
pre-audit. One26-request live invocation exited0 withthreePOST201, oneSRVPUT200
andthreeDELETE200 responses. Readbacks/disabled-parent checks passed.
Independent post-audit observed93absent/21runs, zero retained/unresolved.
No DNS query, service connection, selection/range test, member change or
restart operation was invoked. Existing TLS and separate approval gates remain.
