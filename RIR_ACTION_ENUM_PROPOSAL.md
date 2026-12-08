# RIR Registration Action Enum Proposal

## Decision status

**Pending separate approval. Nothing applied.**

Historical proposal disposition above is preserved. The user subsequently
approved both IPv4 and both IPv6 action groups; see the separate
[approval and implementation record](RIR_ACTION_ENUM_APPROVAL.md).

Following the [action context review](RIR_ACTION_CONTEXT_REVIEW.md), this
proposes fourteen existing `rir_registration_action` enum replacements in
active WAPI 2.13.7. Four independent groups retain IPv4/IPv6 and
concrete/template distinctions. Status approval does not cover action changes.

| Approval group | Objects | Existing contexts / nodes | Retain after removing only `RIR` |
| --- | --- | --- | --- |
| `ipv4-concrete` | `network`, `networkcontainer` | Create, Update / 4 | `CREATE`, `DELETE`, `MODIFY`, `NONE` |
| `ipv4-template` | `networktemplate` | Create, Response, Update / 3 | `CREATE`, `NONE` |
| `ipv6-concrete` | `ipv6network`, `ipv6networkcontainer` | Create, Update / 4 | `CREATE`, `DELETE`, `MODIFY`, `NONE` |
| `ipv6-template` | `ipv6networktemplate` | Create, Response, Update / 3 | `CREATE`, `NONE` |

Each node remains a string with every non-enum property preserved.
Removing `RIR` narrows schema domains, including template response validation
and generated client types. The source lists support a review proposal, not
proof that an appliance never accepts or emits the removed label.

The [exact pending artifact](new/sources/wapi-2.13.7.rir-action-enum-proposal.json)
enumerates fourteen pointers, complete before/after definitions, source
bindings and exclusions. It is not an approval manifest or apply mechanism.
Approval of one group cannot authorize another.

## Exact target construction and readability

All targets are under `#/components/schemas/`, ending in
`/properties/rir_registration_action`:

- `Network{Create,Update}`
- `Networkcontainer{Create,Update}`
- `Ipv6network{Create,Update}`
- `Ipv6networkcontainer{Create,Update}`
- `Networktemplate{Create,Response,Update}`
- `Ipv6networktemplate{Create,Response,Update}`

The artifact enumerates these existing pointers without wildcard expansion.
Concrete sources explicitly say action is not readable; those four Response
properties are absent and **must remain absent**. Template Response properties
exist and remain present. No new read/write annotation or projection is proposed.

All action leaves disallow search and have Fields List flags
String / Req N / R/O N / Base N / Search N/A. Concrete actions document default
`undefined`; templates document default `NONE`. These are source statements,
not new schema defaults or permission to execute an action.

## Explicit exclusions and runtime boundary

Preserve without alteration:

- All eighteen approved `rir_registration_status` nodes.
- All fourteen object-property `send_rir_request` contexts.
- The two separate IPv4 resize-function `send_rir_request` arguments.
- All paths, required/default/read/write/search metadata and other properties.
- Earlier approved corrections, date-format repairs and original unapproved
  selectors.

The request-control flag explicitly determines whether to send a registration
request, but these bounded sections do not supply a complete action/status/
flag truth table or template-inheritance rule. Enum cleanup must not alter
dispatch controls, infer harmlessness of a default or introduce a live check.
`CREATE`/`DELETE` action labels are not an authorization for RIR operations.

Container and template object restrictions are retained. The current schema
projections and generic update references are observations, not proof of safe
arbitrary mutations or runtime acceptance.

## Source and verification

The six preserved source pages, hashes, exact action/flag/request-control
locations and readability distinctions are documented in the
[context review](RIR_ACTION_CONTEXT_REVIEW.md). Concrete Type-block SHA-256:
`98509da80fb14de660ddc2e204ed97ad5784ca5b2b58c4501b2f8df182d83219`.
Template Type-block SHA-256:
`e22b5ad6ba3e1f2cceaa1ec0968e754844881584813f223e007f2ad1b3ff4d5c`.

The proposal binds current contract SHA-256:
`aee88a7dbb908ee90ed449442a3da69c391adc10d03c322af8ff0233c9e1bdb8`.
All fourteen selected current type/enum observations equal their historical
observations; no historical report is refreshed.

From `new/`:

```bash
npm run test:rir-action-enum-proposal
```

Read-only guards must verify independent group membership, primary source
context, complete definitions, exclusions and all sixteen in-memory subset
projections. They are not appliance tests. The pinned current-contract proof
requires a deliberate historical/current transition if implementation is
separately approved.

No new production hook, harness checkpoint, historical reader, parser change,
live action/status write, registry request/synchronization/allocation/
registration, template test, resize, restart, publication, cutover or push
is authorized by this pending proposal.

Thirty-one proposal guards, the full test chain, source-review/historical
comparison reproduction, validation and nine-file Markdown lint passed.
All sixteen group subsets were checked in memory. Pending artifact SHA-256:
`5f8c01014b8acaa619255b9635a9439c370fd4acb319f5ea176c05d2309b5c89`.
Current source/copied/inline contracts remain unchanged.
