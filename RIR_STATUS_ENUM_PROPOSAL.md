# RIR Registration Status Enum Proposal

## Decision status

**Pending separate approval. Nothing applied.**

Historical proposal disposition above is preserved. The user subsequently
approved both IPv4 groups and both IPv6 groups; see the separate
[approval and implementation record](RIR_STATUS_ENUM_APPROVAL.md).

Following the [six-page context review](REMAINING_ENUM_FAMILY_REVIEW.md),
this proposes eighteen existing `rir_registration_status` enum replacements
in active WAPI 2.13.7. Four independent groups preserve IPv4/IPv6 and
template/concrete boundaries. Earlier approvals do not cover any group.

| Approval group | Objects | Existing nodes | Remove only |
| --- | --- | ---: | --- |
| `ipv4-concrete` | `network`, `networkcontainer` | 6 | `RIR` |
| `ipv4-template` | `networktemplate` | 3 | `RIR` |
| `ipv6-concrete` | `ipv6network`, `ipv6networkcontainer` | 6 | `IP`, `RIR` |
| `ipv6-template` | `ipv6networktemplate` | 3 | `IP`, `RIR` |

For every approved group, retain exactly `NOT_REGISTERED`, `REGISTERED` in
that order. Each node remains a string; every non-enum property is preserved.
These replacements narrow schema domains, including response validation and
generated client types. Source alignment does not prove compatibility or that
an appliance never accepts or emits the removed labels.

The [exact pending artifact](new/sources/wapi-2.13.7.rir-status-enum-proposal.json)
contains complete before/after definitions, independent group membership and
source bindings. It is not an approval manifest or apply mechanism.

## Exact target construction

Each schema below contributes three existing properties beneath
`#/components/schemas/`, with suffix
`{Create,Response,Update}/properties/rir_registration_status`:

| Group | Exact schema stems |
| --- | --- |
| `ipv4-concrete` | `Network`, `Networkcontainer` |
| `ipv4-template` | `Networktemplate` |
| `ipv6-concrete` | `Ipv6network`, `Ipv6networkcontainer` |
| `ipv6-template` | `Ipv6networktemplate` |

The JSON artifact enumerates all eighteen pointers without wildcard expansion.
Approval of one group cannot approve another. No path, required/default field,
description, type, format, search, read/write annotation or other enum is
included.

## Source context and excluded behavior

The six preserved pages are under
`current/10.113.21.71/wapidoc/objects/`. Exact source leaf/action/flag
locations and page hashes are retained in the
[context review](REMAINING_ENUM_FAMILY_REVIEW.md).

All six status leaves explicitly list `NOT_REGISTERED`, `REGISTERED`,
document Create default `NOT_REGISTERED`, and disallow search. Fields List
flags are String / Req N / R/O N / Base N / Search N/A. Their common bounded
Type-block SHA-256 is
`ce6a440798a401c2a61b93bd033008b11964ab2b4094c317b34e70f826b4e834`.
The default is source evidence only; this proposal does not add annotations.

**The fourteen neighboring `rir_registration_action` contexts are excluded.**
Concrete-object action lists contain `CREATE`, `DELETE`, `MODIFY`, `NONE`,
default to `undefined`, and explicitly mark action unreadable. Template
actions contain only `CREATE`, `NONE`, with default `NONE`. These differences
must not be merged, copied onto status or reinterpreted as an approval to
invoke registration.

Status R/O N and absence of an explicit status update prohibition do not prove
arbitrary-write safety. The bounded evidence does not establish status/action
coupling, template propagation, external registry effects or acceptance of
any particular live mutation.

Container Restrictions sections disallow CSV export. Template restrictions
add Scheduling and Cloud Platform member limitations. No Restrictions section
found on network pages does not mean unrestricted operation.

## Evidence and approval boundary

The proposal binds the current contract:
SHA-256 `dc4f4229ac00fec534149abb8d602f7755cc2900cc55d4df243207e77da96a54`.
Selected current nodes retain their historical type/enum observations.
No historical comparison/report is refreshed; the earlier ten approved cohort
changes remain separately accounted for.

From `new/`:

```bash
npm run test:rir-status-enum-proposal
```

Read-only guards must verify complete definitions, source context, independent
groups and exact in-memory subset projections. They are not appliance tests.
The pending proof pins the current contract; future implementation requires
an explicit historical/current proof transition.

Approval, if granted, is limited to selected status groups. No new production
hook, shared parser change, action edit, RIR request/synchronization, allocation
or registration, template-instantiation test, restart, publication, cutover or
push follows from this proposal.

Thirty proposal guards, the full test chain, source-review/historical
comparison reproduction, validation and nine-file Markdown lint passed.
All sixteen group subsets were checked in memory, including preservation of
all fourteen action contexts. Pending artifact SHA-256:
`51ca4cea96b1deac55f39e61bdd3c415801aa79aa265b7bb95a9a2553ab6c543`.
Current source/copied/inline contracts remain unchanged.
