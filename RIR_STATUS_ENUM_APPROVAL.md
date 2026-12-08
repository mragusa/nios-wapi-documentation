# RIR Registration Status Enum Approval

## Exact decisions

The user answered the two scoped approval questions with:

> Approve both IPv4 groups
>
> Approve both IPv6 groups

The questions specified status-only enum replacements:

| Approved group | Existing nodes | Remove only | Retain |
| --- | ---: | --- | --- |
| `ipv4-concrete` | 6 | `RIR` | `NOT_REGISTERED`, `REGISTERED` |
| `ipv4-template` | 3 | `RIR` | `NOT_REGISTERED`, `REGISTERED` |
| `ipv6-concrete` | 6 | `IP`, `RIR` | `NOT_REGISTERED`, `REGISTERED` |
| `ipv6-template` | 3 | `IP`, `RIR` | `NOT_REGISTERED`, `REGISTERED` |

Concrete groups cover network and networkcontainer; template groups cover
networktemplate, with IPv6 counterparts in the IPv6 groups. Each object has
three existing Create/Response/Update status properties. The questions
explicitly stated restrictive schema-domain and unverified-runtime limits,
preservation of every other property, and no action edits or live tests.
The selected options authorized local implementation and verification only.

The exact [pending proposal](new/sources/wapi-2.13.7.rir-status-enum-proposal.json)
enumerates all eighteen pointers and complete definitions. It remains
byte-identical, including all four original pending group statuses:
SHA-256 `51ca4cea96b1deac55f39e61bdd3c415801aa79aa265b7bb95a9a2553ab6c543`.
Approval is separate evidence. Local pre-implementation commit:
`5628a891e8f17ca50c7926bcfc0f39afb1cb73e4`.

## Implementation and verification boundary

A bounded eighteen-target stage follows the unchanged earlier correction
hooks. It must validate complete pre-RIR contract identity, sealed
proposal/approval, exact group/source/target membership, all six selected raw
pages and parsed contexts, bounded status evidence, complete before nodes
and schema-operation links before any mutation. Its full projected diff must
contain exactly the eighteen approved status enum roots.

All fourteen neighboring action nodes and every non-enum property remain
unchanged, including required/default/read/write/search metadata and operations.
Action vocabularies, defaults and readability distinctions are not copied onto
status. No source default is newly added to a schema.

Historical proposal proof uses only fixed digest-checked local pre-RIR
contract bytes, without fetch or fallback. Current complete-output/cohort
proof is separate. Production generation remains Git-independent.

No runtime status/action coupling, template inheritance, registry effect,
server acceptance/emission or client compatibility is established.
This approval does not authorize status/action writes, registry
synchronization, RIR allocation/registration, template-instantiation tests,
restarts, publication, cutover or push. Other discrepancies, original
unapproved selectors, historical evidence and isolated 2.14 work remain
outside scope.

## Verified implementation

The sealed `approved-rir-status-enums.mjs` stage follows the unchanged earlier
hooks. Its separate approval manifest SHA-256 is
`07f2d3102dceb27a1188b6162f6c372728a240764f7126c4995c40ca94139d5e`.
Complete current contract SHA-256:
`aee88a7dbb908ee90ed449442a3da69c391adc10d03c322af8ff0233c9e1bdb8`.

Independent comparison against the sealed pre-RIR contract found exactly
eighteen approved status `/enum` roots changed. All paths and all fourteen
action nodes are unchanged, as is every non-enum property. Source, copied and
Explorer inline contracts agree.

Normal build, full tests, validation and historical source/comparison/impact
reproduction passed. The combined source/comparison/proposal/reader/hook lane
passed 261 tests, including 57 RIR-hook and three fixed-reader tests.
Full-output tests independently reconstruct the contract from five historical
baselines plus approved changes, checking all 676 cohort observations except
the exact twenty-eight later-approved enum roots.

```bash
cd new
npm run test:approved-rir-status-enums
npm run check:manual-enum-schema-comparison:baseline
```

The pending proposal and historical reports keep their original bytes and
statuses. Current rejoin of the historical vocabulary-difference cohort finds
173 remaining differences across 91 source fields and 72 exact grouping keys.
These are bounded analysis counts, not new approvals or whole-API correctness.

Four full-output tests intentionally failed against stale prebuild artifacts,
then passed after generation in the final test chain. Logs are retained under
ignored `new/test-results/lab-validation/`. No registry call, live status/action
write, synchronization, template test or runtime-compatibility test occurred.
