# Owned SRV Priority and Weight Canary

## Status and intended claim

The Node-only `srv-selection-fields` case is implemented. A risk-scoped
recovery review found no production-code blocker; final offline validation
passed, but the fresh pre-audit blocked live execution.
No live priority/weight update acceptance is established.
The active contract remains WAPI 2.13.7; this candidate concerns the separate
authorized WAPI 2.14 lab.

The case uses three owned fixtures: a disabled `.invalid` authoritative zone,
an A target `alpha` at `192.0.2.10`, and the nested SRV owner
`_wapi._tcp.service`. The SRV starts with target `alpha`, port 8443,
priority 10 and weight 20.

Two separate sole-field PUTs are proposed, with explicit readback after each:

1. `{"priority":30}`; require priority 30, weight 20 and unchanged target/port.
2. `{"weight":40}`; require priority 30, weight 40 and unchanged target/port.

The ownership comment and disabled parent must remain unchanged. This is
stored-value API behavior, not DNS publication, SRV selection/distribution,
service availability, search behavior or native-client parity. The existing
port-only case in `OWNED_SRV_CANARY.md` remains separate and unchanged.

## Source basis

The matching preserved manual,
`current/10.113.21.86/wapidoc/objects/record.srv.html:394–415,554–575`,
documents both fields as required-on-create unsigned integers with inclusive
0–65535 bounds. The two interior values above do not test those bounds.

The retained projection,
`new/test-results/lab-validation/schema-inventory-1796776956457-4ce3f1fe-3d9d-42cd-a4a3-5bfd019b44fa.json`,
records `record:srv` schema HTTP 200 at lines 3731–3736.
Priority at lines 4048–4071 and weight at lines 4226–4249 each declare
`uint` and `r,w,u,s` support. This is metadata, not PUT acceptance or search
behavior evidence.

## Verification and live gates

Tests must establish exact three-identity admission, durable case selection,
ordered payloads and intermediate/final readback. Failure of the first update
must prevent the second. Recovery must replay neither update.
Preserve changed-reference ownership checks, sticky uncertainty and every
nested-SRV parent-protection path. Native selectors must remain restricted
to existing CAA/SRV cases.

The six-identity, 64-validation-request, 32-cleanup-request and auditor
64-manifest / 256-entry limits remain unchanged. The last observed cohort
was 34 manifests / 126 identities; prospective totals of 35 / 129 are
arithmetic only, not a fresh inventory or capacity reservation.

Before live execution, reconcile offline results and recovery review,
verify authorized shell connection variables without exposing their values,
and pass fresh capacity and independent full-cohort pre-audit gates.
One uninterrupted cooperative writer lock must cover inventory, pre-audit,
the single canary with cleanup, and the independent full-cohort post-audit.
Separately locked CLI invocations do not establish this uninterrupted gate.
Retain operational exclusions and the approved target-only TLS exception.
Require an independent post-audit; mutation or cleanup uncertainty stops
subsequent batches.

## Verification and blocked live attempt

Final focused tests passed 367/367. Full `npm test` reported 1,353 passed,
three skipped and zero failed. Provenance generation, `npm run validate`,
configured guide-only lint and whitespace checks passed.
The prior provenance manifest was preserved privately; the pre-existing
153,100-byte test suffix remains unchanged, SHA-256
`37b2f6a37379d6755e4f9369148ea7c0469c80504631e9d701f425bc7fca9963`.
Offline evidence:
`new/test-results/pass37-final-checks/attempt-20261221T135508062412Z/`.

The locked live attempt inventoried 34 manifests / 126 entries, zero
unresolved, with prospective capacity 35 / 129. The independent pre-audit
then stopped with `BLOCKED/TIMEOUT` on its first GET. It established no
fresh absence observation. No canary journal, fixtures, POST, PUT, DELETE
or retry occurred; the gated canary and post-audit were not executed.
Evidence:
`new/test-results/pass37-srv-selection-fields/attempt-1797861884869/`.
The latest successful full-cohort observation remains the separate Pass36
126-identity / 34-run audit, not refreshed by this failed attempt.
