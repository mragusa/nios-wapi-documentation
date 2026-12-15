# Native Go SRV transport

## Scope

Pass 27 extends the existing Go HTTP helper to the same three-fixture SRV
case already exercised through Node and Python. The fixtures are a disabled
owned zone, an A target, and `_wapi._tcp.service.<owned-zone>`. The sole PUT
changes port 8443 to 9443; target, priority 10, weight 20, and ownership
comments stay fixed. Only the zone payload has `disable: true`.

Node retains journals, ownership checks, locking, reference verification,
parent protection, and recovery authority. Go independently validates the
private request and executes one bounded HTTP request. The existing offline
build and process-group disposal logic are unchanged.

Absent and explicit CAA contexts keep their protocol-1 wire bytes. Only SRV
emits `canaryCase`. The native allowlist admits exact zone/A/SRV projections
and payloads. SRV numeric inputs must match the fixed integer tokens;
Boolean, fractional, and exponent substitutes are rejected. PUT requires run
mode, an SRV reference, an empty query, and exactly `{"port":9443}`.
Recovery permits neither POST nor PUT.

## Offline findings

The first focused run passed four tests and failed three. Diagnosis found a
production allowlist mismatch: Go admitted the TTL-expanded A-reference
projection but rejected the base projection used during cleanup. The
healthy-only diagnostic showed `GO_TRANSPORT_ERROR` before that cleanup GET
reached HTTP, after successful SRV cleanup.

The repair admits precisely the base or TTL-expanded A-reference projection,
matching the existing shared authority. It does not widen A collection
projections. No fixture TTL values or safety assertions were weakened.
The subsequent focused run passed 7/7, including:

- Legacy CAA wire compatibility and explicit SRV context.
- Twenty-one invalid requests checked by both validators, plus fourteen raw
  native cases; zero HTTP connections in the rejection matrix.
- Direct native positive reads for both A-reference projections.
- Healthy three-create, port-only PUT, reverse-cleanup flow.
- Changed-reference verification and foreign-reference parent protection.
- Known-view recovery subsets with zero through three identities.
- Lost POST/PUT/DELETE responses, no replay, and protected parents through
  recovery.
- Unmaskable outer deadlines that await closure.

Evidence is under `new/test-results/live-lab-go-srv/`. Initial failure logs
and the healthy-only diagnostic log are preserved. A temporary diagnostic
writer later overwrote the healthy failure's JSON audit during expected
negative tests. That audit was directly inspected before the overwrite,
but its original JSON file is no longer available. The overwritten artifact
was separately preserved as an expected lost-DELETE diagnostic, and the
automatic writer was removed. The final integrated run revalidated that
test-only removal.

## Live observation

Selector checks passed 15/15. Runner tests initially passed 312/313, exposing
one obsolete Go SRV recovery-rejection assertion. After correction, integrated
tests passed with 1,276 passes, three skips, and zero failures. Provenance,
validation, secrets, and whitespace checks passed. The historical 51,521-byte
suffix is unchanged. Native Go authority review found no remaining blocker.

The first audit attempt stopped at `CREDENTIALS_REQUIRED`, before HTTP.
After the user restored the existing secure shell environment, a fresh
GET-only audit observed 108 identities absent across 28 runs, with zero
present or unresolved entries. No credentials were printed or copied into
artifacts.

One `--run --profile=canary --canary-case=srv --transport=go` invocation
then passed in 26 requests: three POST201, one PUT200, and three DELETE200.
Cleanup passed in SRV/A/zone order. The independent post-audit observed all
111 identities absent across 29 runs, with zero present or unresolved entries.
These are fresh observations, not whole-appliance or future absence guarantees.

The runner's owned readback assertions passed for port 8443 before PUT and
9443 afterward, unchanged target/priority/weight/comments, and the disabled
parent. Persisted evidence contains sanitized operation metadata and recovery
authority, not raw HTTP request/response captures.

Local live evidence:

- `new/test-results/pass27-preaudit.nuon`: original credential-gate failure.
- `new/test-results/pass27-preaudit-restored.json`: successful fresh audit.
- `new/test-results/pass27-go-srv-live.json`: single Go invocation.
- `new/test-results/pass27-postaudit.json`: independent absence observation.
- `new/test-results/live-lab/`: authoritative new recovery journal.

Final offline logs are under
`new/test-results/pass27-final-checks/attempt-20261215T182217-8778/`.
The final integrated run also revalidated removal of the temporary diagnostic
writer.

## Limits

Rust, cURL, and Bash remain CAA-only; PowerShell writes remain deferred.
This is not SDK adoption, a fully native workflow, general SRV CRUD,
arbitrary-field coverage, multilingual update parity, DNS resolution,
service-selection verification, or proof of nonpublication.
