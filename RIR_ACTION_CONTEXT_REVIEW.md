# RIR Registration Action Context Review

## Disposition

**Read-only context review. No correction proposal, approval or live test.**

This examines the fourteen action contexts explicitly excluded from the
[approved status correction](RIR_STATUS_ENUM_APPROVAL.md). Status approval
does not cover action enums, `send_rir_request`, template behavior or any
registry operation.

Baseline: `971c3239`; current contract SHA-256:
`aee88a7dbb908ee90ed449442a3da69c391adc10d03c322af8ff0233c9e1bdb8`.
All fourteen current action nodes retain their historical type/enum
observations. The sealed historical comparison and pending status proposal
remain unchanged.

## Source vocabulary and current projections

| Object category | Explicit source action list | Current enum adds | Current contexts |
| --- | --- | --- | --- |
| Four concrete networks/containers | `CREATE`, `DELETE`, `MODIFY`, `NONE` | `RIR` | Create, Update: eight nodes |
| Two templates | `CREATE`, `NONE` | `RIR` | Create, Response, Update: six nodes |

All nodes are strings. Concrete sources explicitly say
`rir_registration_action is not readable`; the current concrete Response
schemas omit that property. Template sources lack that unreadability statement
in the bounded action leaf, and their Response schemas contain the property.
Source-page presence alone would not establish this schema distinction;
both source and actual current schemas were checked.

Exact property suffix: `/properties/rir_registration_action`, beneath
`#/components/schemas/`:

- `Network{Create,Update}`
- `Networkcontainer{Create,Update}`
- `Ipv6network{Create,Update}`
- `Ipv6networkcontainer{Create,Update}`
- `Networktemplate{Create,Response,Update}`
- `Ipv6networktemplate{Create,Response,Update}`

This compact notation describes existing pointers only; it does not propose
adding concrete-object Response fields or changing readability metadata.
Removing the schema-only `RIR` would narrow schema domains, including template
responses. This review does not propose that removal or establish compatibility.

## Defaults, flags and nearby request control

All action leaves disallow search. Fields List rows are
String / Req N / R/O N / Base N / Search N/A. R/O N must not erase an explicit
**not readable** note: read-only and unreadable are different properties.

| Category | Action Create default | `send_rir_request` Create default | Readability notes |
| --- | --- | --- | --- |
| Concrete network/container | `undefined` | `undefined` | Both fields explicitly not readable |
| Template | `NONE` | `False` | No unreadability note in either bounded leaf; both current Response properties exist |

The `send_rir_request` source explicitly says it determines whether to send
the RIR registration request. That is documented operational significance,
not permission to exercise the flag. These leaves do not supply a truth table
relating the flag, action and status, or define template propagation.

The IPv4 `network.resize` function also documents a `send_rir_request` input
at `network.html:2520–2535`; the container counterpart is at
`networkcontainer.html:2004–2019`. These are separate function-argument
contexts, not action enum members or proposed targets. Nothing here
authorizes resizing, registration or request dispatch.

## Primary locators and integrity

All pages are under `current/10.113.21.71/wapidoc/objects/`. The six exact page
hashes are preserved in the [source-context record](REMAINING_ENUM_FAMILY_REVIEW.md);
independent extraction verified each against its immutable status-proposal
source binding.

| Page | Action section | Action flags row | Request-control section |
| --- | --- | ---: | --- |
| `network.html` | 1710–1735 | 3158 | 1776–1792 |
| `networkcontainer.html` | 1360–1385 | 2468 | 1426–1442 |
| `networktemplate.html` | 924–945 | 1669 | 968–982 |
| `ipv6network.html` | 1215–1240 | 2248 | 1281–1297 |
| `ipv6networkcontainer.html` | 947–972 | 1708 | 1013–1029 |
| `ipv6networktemplate.html` | 617–638 | 1111 | 661–675 |

Type-block hashes:

- Concrete actions:
  `98509da80fb14de660ddc2e204ed97ad5784ca5b2b58c4501b2f8df182d83219`.
- Template actions:
  `e22b5ad6ba3e1f2cceaa1ec0968e754844881584813f223e007f2ad1b3ff4d5c`.

## Verification and next boundary

Independent proof exited 0: exact fourteen unique pointers equal the status
proposal's excluded set; source membership, table flags, current/historical
type/enums, source hashes and concrete/template Response distinctions checked.
Evidence:
`new/test-results/lab-validation/cp-10-rir-action-context-proof.nuon` (ignored).

The specialist source pass did not complete current-node verification; only
the separate parent proof supports the current schema findings. Bounded source
search additionally found request-control and resize contexts, without
establishing undocumented coupling or safe runtime behavior.

No code, schema, approval, existing artifact or generated output changed.
Any later action-enum proposal must preserve source categories and property
presence, exclude status/request-control/resize changes, and obtain separate
approval. No live mutation, registry call, synchronization or template test
is authorized.
