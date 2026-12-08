# Remaining Enum Family Review

## Scope and disposition

**Analysis only. No new correction proposal, approval or apply mechanism.**

This review groups the remaining vocabulary differences after
`04008bf6`. It does not refresh the sealed historical comparison, broaden
earlier approvals, change the shared parser or authorize live operations.
Its purpose is to select coherent contextual batches rather than add a new
production hook for each small finding.

Current contract SHA-256:
`dc4f4229ac00fec534149abb8d602f7755cc2900cc55d4df243207e77da96a54`.
Historical comparison SHA-256:
`8323f985554aa75b6ab37a9019a4fc56d6928fb1a8eb509c9046d1d59de28213`.

## Measured grouping

Every one of the 201 historical `vocabulary-change` pointers was rejoined
to the current contract. Current types remain historical; the ten changed
enum pointers are exactly the approved SNMP3/SIP3/topology4 sets and now match
their source lists. All 191 remaining enums equal their historical observations.

| Measurement | Count |
| --- | ---: |
| Remaining vocabulary-difference node contexts | 191 |
| Distinct source IDs owning those contexts | 97 |
| Exact grouping keys | 74 |
| Create / Response / Update contexts | 39 / 93 / 59 |

A grouping key is **field name + ordered source literal list + current ordered
enum**, compared as exact JSON arrays. It is not an operation-permission,
semantic-equivalence or runtime-acceptance judgment. Multiple source fields
can share a key; different descriptions may still contain different restrictions.
Missing enums, non-string nodes, unresolved sources and unprojected occurrences
remain outside this historical vocabulary-difference cohort.

### Larger related families

These are inventory groupings, not correction proposals:

| Field and source list | Schema-only labels | Source fields / nodes | Objects |
| --- | --- | ---: | --- |
| `rir_registration_status`: `NOT_REGISTERED`, `REGISTERED` | `RIR` | 3 / 9 | `network`, `networkcontainer`, `networktemplate` |
| Same status list | `IP`, `RIR` | 3 / 9 | IPv6 counterparts of those three objects |
| `rir_registration_action`: `CREATE`, `DELETE`, `MODIFY`, `NONE` | `RIR` | 4 / 8 | IPv4/IPv6 network and networkcontainer |
| `rir_registration_action`: `CREATE`, `NONE` | `RIR` | 2 / 6 | IPv4/IPv6 networktemplate |
| `log_level`: `DEBUG`, `ERROR`, `INFO`, `WARNING` | `REST` | 2 / 6 | `notification:rest:endpoint`, `syslog:endpoint` |
| Same log list | `DXL` | 1 / 3 | `dxl:endpoint` |
| `protection`: `MODULE`, `SOFTCARD` | `HSM`, `DNSSEC` | 2 / 6 | `hsm:entrustnshieldgroup`, `hsm:thalesgroup` |
| `bind_check_names_policy`: `FAIL`, `WARN` | `BIND` | 2 / 4 | `grid:dns`, `member:dns` |
| `transfer_format`: `MANY_ANSWERS`, `ONE_ANSWER` | `BIND` | 2 / 4 | `grid:dns`, `member:dns` |

The action lists differ between templates and concrete objects, and action
fields have different projection counts. They must not be merged simply
because the field name matches. Likewise, uppercase schema-only labels are
not independently proven invalid wire values.

The next bounded source-context review is `rir_registration_status` across
the six network/container/template pages: six source fields, eighteen
Create/Response/Update contexts, two exact grouping keys. This selection
requires comparison of defaults, search/write restrictions and template
semantics before any exact enum proposal.

## RIR status source-context findings

All six bounded status leaves independently match the source reviewer's
strict String/list profile:

- Values: `NOT_REGISTERED`, `REGISTERED`.
- Documented Create default: `NOT_REGISTERED`.
- Search: unavailable.
- Fields List: String / Req N / R/O N / Base N / Search N/A.

These flags describe the manual. The reviewed status sections do not state
that the field is non-writable or non-updatable, but absence of that prohibition
and R/O N do not prove safe arbitrary writes, actual server acceptance or
external registry effects.

Primary paths below are under `current/10.113.21.71/wapidoc/objects/`.
Status intervals include the complete bounded section; flag locations identify
the table row start.

| Object/page | Status lines | Status flags row | Neighboring action lines |
| --- | --- | ---: | --- |
| `network.html` | 1736–1757 | 3165 | 1710–1735 |
| `networkcontainer.html` | 1386–1407 | 2475 | 1360–1385 |
| `networktemplate.html` | 946–967 | 1676 | 924–945 |
| `ipv6network.html` | 1241–1262 | 2255 | 1215–1240 |
| `ipv6networkcontainer.html` | 973–994 | 1715 | 947–972 |
| `ipv6networktemplate.html` | 639–660 | 1118 | 617–638 |

The same status Type-block digest occurs on all six pages:
`ce6a440798a401c2a61b93bd033008b11964ab2b4094c317b34e70f826b4e834`.
Identical Type text does not establish identical object behavior.

### Action and object restrictions remain distinct

- Concrete network/container action sections allow `CREATE`, `DELETE`,
  `MODIFY`, `NONE`, document default `undefined`, disallow search and explicitly
  say the action field is not readable. That unreadability statement belongs
  to **action**, not status.
- Template action sections allow only `CREATE`, `NONE`, document default
  `NONE` and disallow search. The bounded sections do not establish how those
  settings propagate to instantiated objects.
- Container Restrictions sections disallow CSV export
  (`networkcontainer.html:71`, `ipv6networkcontainer.html:72`).
- Template Restrictions sections disallow Scheduling and CSV export and
  management on Cloud Platform members
  (`networktemplate.html:72`, `ipv6networktemplate.html:73`).
- The section reader found no object `restrictions` section on the two network
  pages. This is not a claim that those operations have no other prerequisites
  or restrictions elsewhere.

The reviewed status/action leaves do not establish a causal relationship
between setting status and invoking registration action, or define inheritance
semantics. No status setter, action invocation, registry synchronization or
template-instantiation test is authorized.

### Primary page integrity

| Page | SHA-256 |
| --- | --- |
| `network.html` | `eee03289ffbce65dfde3fb8fb7253015eac6863d57ccfebe835407b2f7db85a2` |
| `networkcontainer.html` | `926c5526920846a14ed6ea87919216d576f1789f02d66d7f99a93b620097bc32` |
| `networktemplate.html` | `a33d5f0334d063dbc91e59a95c1c7aa8ee02afb701c9c7e71562f3c766bb500c` |
| `ipv6network.html` | `2dcdc83c9f76188213ec44042779b939f185c6b4cb477b41b9b85ffd5caa0c09` |
| `ipv6networkcontainer.html` | `28cfd8e99f60a978174b3dc7546ac2941ba7232f80743aaa07e76cffc0fb81de` |
| `ipv6networktemplate.html` | `cf1a6577b064812b3be948b0172e02cc954db14fa574e74cea58363ba831159c` |

Independent six-page source extraction, table-header/row verification and hash
checks exited 0. Evidence is retained in ignored
`new/test-results/lab-validation/cp-10-rir-status-source-context.nuon`.

## Evidence boundaries

The independent current join and grouping command exited 0. Output is retained
in ignored
`new/test-results/lab-validation/cp-10-remaining-vocabulary-grouping.nuon`.
The first specialist pass did not complete its join; only the completed parent
proof supports these current counts.

No production input/output, existing report, proposal, approval or provenance
is changed by grouping. Documentation checks validate this record, not
appliance behavior. Any eventual exact correction requires complete
before/after nodes, contextual review, separate approval and its own
proportionate implementation/output verification.

The next possible proposal is status-only: complete definitions for eighteen
existing nodes, with explicit IPv4/IPv6 and template/concrete group boundaries.
The fourteen neighboring action contexts remain outside that potential scope.
No such proposal or approval is created by this review.
