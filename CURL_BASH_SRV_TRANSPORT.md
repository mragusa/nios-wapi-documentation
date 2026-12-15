# cURL and Bash SRV execution paths

## Scope

Pass 29 extends the existing cURL/Bash transport to the same three-fixture
SRV case exercised through Node, Python, Go, and Rust. It uses one disabled
owned zone, one A target, and `_wapi._tcp.service.<owned-zone>`.
The sole PUT changes port 8443 to 9443. Target, priority 10, weight 20,
and ownership comments stay fixed. Only the zone payload has `disable: true`.

Bash executes the same cURL client through the unchanged `exec` wrapper.
These are two execution paths, not independent HTTP stacks or JSON codecs.
Node retains request validation, ownership, reference verification,
journaling, locks, parent protection, sequencing, and recovery authority.

The factory change only admits and forwards the SRV case. The existing
generic method option carries PUT; no new HTTP option, helper protocol,
dependency, or response decoder was introduced. Credential/config/payload
stdin handling, request caps, time bounds, framing, and awaited closure remain
unchanged. Default and explicit CAA contexts remain identical.

## Focused offline evidence

The first frozen-source suite passed 7/7. Both actual execution paths covered:

- Healthy three-create, port-only PUT, and SRV/A/zone cleanup.
- Valid changed-reference verification and foreign-reference parent protection.
- Lost SRV POST/PUT/DELETE responses, no replay, and sticky uncertainty
  protecting the actual nested parent through recovery without POST/PUT.
- Twenty-one shared Node authority rejections before HTTP, followed by
  positive base and TTL-expanded A-reference reads.

Additional shared checks covered canonical context handling, unknown/null
case rejection, unmaskable deadlines with awaited close, and recovery subsets
with zero through three identities. The partial-subset check ran on one
execution path; it is not separate per-client implementation evidence.
After review, one duplicate diagnostic object key was removed; the integrated
run revalidated that test-only cleanup.

Logs and uniquely named evidence are retained under
`new/test-results/live-lab-curl-srv/`. The existing CAA transport suite remains
the source for unchanged TLS, framing, version, and trickle-deadline checks.
No independent native JSON-parser proof is claimed.

## Integrated and live observations

Selector checks passed 20/20, and runner regressions passed 313/313.
The integrated suite passed with 1,295 passes and three inventory-related
skips. Provenance generation, validation, secrets, and whitespace checks passed.
The historical 51,521-byte test suffix is unchanged.

A fresh GET-only audit observed all 114 identities absent across 30 runs.
One cURL SRV invocation passed in 26 requests: three POST201, one PUT200,
and three DELETE200. Its post-audit observed 117 identities absent across
31 runs, with zero present or unresolved entries.

That middle audit served as the Bash pre-audit only because there were no
intervening appliance writes. One Bash SRV invocation then passed in the
same 26-request shape. The final independent audit observed all 120 identities
absent across 32 runs, again with zero present or unresolved entries.
Both cleanups deleted SRV, A, then zone. Runner readback assertions passed
for old/new ports, fixed target/priority/weight/comments, and disabled parent.

These are fresh absence observations, not future or whole-appliance
guarantees. The retained live artifacts contain sanitized audit metadata and
recovery authority, not raw HTTP request/response captures.

Local evidence is under `new/test-results/`:

- `pass29-preaudit.json`
- `pass29-curl-srv-live.json`
- `pass29-middle-audit.json`
- `pass29-bash-srv-live.json`
- `pass29-postaudit.json`
- The two new recovery journals under `live-lab/`
- `pass29-final-checks/attempt-20261215T185610-66178/`

## Limits and next admission gate

The existing 32-manifest audit admission limit is now full. No further new
live fixture runs may proceed under the current audit arrangement.
The cap was not raised, and historical journals were not pruned.
Further fixture testing requires a separately reviewed audit-admission plan
that preserves historical evidence and cleanup authority.

PowerShell writes remain deferred. This is not a fully native workflow,
SDK adoption, arbitrary-field or general SRV CRUD coverage, DNS resolution,
service selection, nonpublication proof, or six-language update parity.
