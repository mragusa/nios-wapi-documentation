# RIR Registration Action Enum Approval

## Exact decisions

The user answered the two scoped approval questions with:

> Approve both IPv4 action groups
>
> Approve both IPv6 action groups

Approved groups:

| Group | Existing nodes | Retain after removing only `RIR` |
| --- | ---: | --- |
| `ipv4-concrete` | 4 Create/Update | `CREATE`, `DELETE`, `MODIFY`, `NONE` |
| `ipv4-template` | 3 Create/Response/Update | `CREATE`, `NONE` |
| `ipv6-concrete` | 4 Create/Update | `CREATE`, `DELETE`, `MODIFY`, `NONE` |
| `ipv6-template` | 3 Create/Response/Update | `CREATE`, `NONE` |

Concrete groups cover network and networkcontainer, with IPv6 counterparts.
Template groups cover networktemplate and ipv6networktemplate. The questions
explicitly preserved readability and every other property, stated restrictive
and unverified-runtime limits, and excluded status, dispatch controls, resize
and live operations. The selected options authorized only fourteen enum
replacements and local verification.

The [exact pending artifact](new/sources/wapi-2.13.7.rir-action-enum-proposal.json)
remains byte-identical, including all four original pending statuses:
SHA-256 `5f8c01014b8acaa619255b9635a9439c370fd4acb319f5ea176c05d2309b5c89`.
Approval is separate evidence; category names shared with the status artifact
do not transfer consent between artifacts.
Local pre-implementation commit:
`be8ca051702c5077ced24fa11e04332322890781`.

## Enforcement and proof boundaries

A bounded fourteen-target action stage follows the unchanged earlier hooks.
Before mutation it must validate complete pre-action contract identity,
sealed exact decisions/groups/targets, six raw/parsed source contexts,
literal lists/defaults/flags/readability, complete before definitions,
operation references and explicit exclusions. The full projected diff must
contain exactly fourteen action enum roots.

Preserve:

- Four concrete action Response properties remain absent; template ones present.
- All eighteen status nodes, fourteen request-control nodes and two resize inputs.
- Every non-enum property, default, required list, annotation and operation.
- Shared extraction, prior production stages and all earlier exact approvals.

Historical pending proof reads fixed digest-checked local pre-action bytes,
without fetch or fallback. The test-only harness may add one closed
pre-action checkpoint and the explicit sixth hook position needed for local
verification; it remains inaccessible to production and exposes no bypass.
Current full-output expectations remain independent of production/harness
projection logic.

The action labels do not authorize requests or operations. No live
status/action write, registry request/synchronization/allocation/registration,
template test, resize, restart, publication, cutover or push is covered.
Runtime compatibility and dispatch/inheritance semantics remain unverified.

## Verified implementation

The sealed `approved-rir-action-enums.mjs` stage follows the unchanged five
earlier hooks. Approval manifest SHA-256:
`ef427981cf26ebc83eb9a3c99a2e165a7917087319e8bbebe98bfec9c3dbc934`.
Complete current contract SHA-256:
`d04e1d95b2a49f525b8a4b23e911c1a316eb863257385d787d7149250d54765f`.
This matches the independent in-memory projection computed before generation.

Independent comparison against the sealed pre-action contract found exactly
fourteen action `/enum` roots changed. All paths and 34 excluded nodes
(status18, control14, resize2) remain unchanged. Concrete action Response
properties remain absent; template ones remain present. Source/copied bytes
and Explorer inline JSON agree.

Normal build, full tests, validation and historical source/comparison/impact
reproduction passed. The combined source/comparison/proposal/reader/hook/
harness lane passed 408 tests, including 93 action-hook tests and three new
fixed-reader tests. The harness verifies all five pre-stage checkpoints;
the older four migrated suite files required no changes.

```bash
cd new
npm run test:approved-rir-action-enums
npm run check:manual-enum-schema-comparison:baseline
```

The pending proposal and historical reports retain their original bytes and
statuses. Historical proposal tests read the pinned baseline while separately
capturing and checking current-file immutability; they do not mistake the
approved current contract for the old pending input.

Independent full expectations agree from six historical baselines plus
subsequent approved changes. All 676 cohort observations remain historical
except the exact 42 later-approved enum roots. The bounded vocabulary residual
is 159 contexts / 85 source fields / 70 exact grouping keys, not new approvals.

Nine stale-prebuild assertions (four output, five harness current-byte checks)
intentionally failed before generation and passed in the final full chain.
Evidence logs are retained under ignored `new/test-results/lab-validation/`.
No live action/status write, request dispatch, registry call, resize or
runtime-compatibility test was performed.
