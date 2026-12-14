# Native Python SRV transport

## Scope

Pass 26 extends only the Python transport to the existing three-fixture SRV
canary: a disabled owned zone, an A target, and
`_wapi._tcp.service.<owned-zone>`. The sole update changes the SRV port from
8443 to 9443; target, priority 10, weight 20, and ownership comments stay fixed.
Only the zone payload has `disable: true`.

Select this path explicitly with `--profile=canary --canary-case=srv
--transport=python`. It does not enable standard-profile mutations or SRV
through Go, Rust, cURL, or Bash. PowerShell writes remain deferred.

Node retains ownership checks, reference verification, journaling, locks,
sequencing, parent protection, and recovery authority. Python executes the
bounded one-shot HTTP request and independently validates its private input.
The optional `canaryCase` field is emitted only for SRV. Absent and explicit
CAA contexts retain the previous protocol-1 wire bytes.

The request allowlist admits only the existing zone/A/SRV projections and
payloads. PUT requires an SRV reference, run mode, an empty query, and exactly
`{"port":9443}`. Python requires integer port, priority, and weight values,
rejecting Boolean and floating-point substitutes. Recovery admits neither
POST nor PUT. A returned reference remains untrusted until Node verifies it.

## Offline evidence

Focused native-child tests passed 7/7 after two preserved failed test runs:

- Healthy flow: three POSTs, one port-only PUT, and SRV/A/zone deletion order.
- Default and explicit CAA wire-byte compatibility.
- Twenty-one invalid requests rejected by both validators, plus nine raw
  native-input cases; zero HTTP connections in that rejection matrix.
- Changed-reference verification and foreign-reference parent protection.
- Known-view recovery subsets containing zero, one, two, or three journaled
  identities, with exact DELETE counts and no POST/PUT.
- Lost SRV POST, PUT, and DELETE responses: no replay, sticky uncertainty,
  and parent protection through recovery.
- A short test-only deadline regression: expiry cannot be mistaken for an
  expected transport failure, and close completes before rejection.

The first failure expected cleanup for an empty journal rather than
`not-needed`. The second exposed a mutable fixture seed shared across recovery
subsets. Both repairs changed tests only. Review also corrected the new test
wrapper's timeout-masking risk before final verification.

Evidence is retained locally under
`new/test-results/live-lab-python-srv/`, including `failed-first-*`,
`failed-second-*`, `focused-test.log`, and `focused-evidence.json`.
Selector checks passed 4/4, factory guards 8/8, and runner regressions 313/313.

## Live observation

After offline review and checks, a fresh GET-only audit observed all 105
identities absent across 27 runs, with zero present or unresolved entries.
One Python SRV invocation then passed in 26 requests: three POST201, one
PUT200, and three DELETE200. Cleanup completed in SRV/A/zone order.
The independent post-audit observed all 108 identities absent across 28 runs,
again with zero present or unresolved entries. Absence is a fresh observation,
not a guarantee about future or whole-appliance state.

The runner's owned readback checks passed, including port 8443 before the
update and 9443 afterward, fixed target/priority/weight and comments, and the
disabled parent. These are runner assertions and sanitized operation evidence,
not retained raw HTTP wire captures.

Local evidence: `new/test-results/pass26-{preaudit,python-srv-live,postaudit}.nuon`
and the new run's `recovery.json` under `new/test-results/live-lab/`.
Integrated `npm test` passed with 1,266 passes and three skips. Validation
initially flagged synthetic credential literals in two new tests; runtime
fixture markers repaired those findings without changing the scanner.
The affected 12 checks, provenance generation, validation, secrets scan, and
whitespace check subsequently passed. The historical 51,521-byte test suffix
retains SHA-256
`51a0a967d6d1f9b6044761d299d20fbc839ced91378834cdc3a76240eea2e00d`.

## Current limits

This is not general SRV CRUD, arbitrary-field coverage, multilingual update
parity, SDK adoption, DNS resolution, service-selection verification, or proof
of nonpublication. The existing target-only TLS exception, request caps,
six-identity ceiling, and operational exclusions are unchanged.
