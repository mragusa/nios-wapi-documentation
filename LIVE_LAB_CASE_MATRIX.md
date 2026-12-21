# Machine-readable lab case matrix: first slice

[LIVE_LAB_CASE_MATRIX.json](LIVE_LAB_CASE_MATRIX.json) is an offline,
source-linked CP-03 snapshot through `cf5cfda2`. It contributes to the
67-section traceability plan without declaring CP-03 or the broader API
validation complete.

The later [field/attempt register](LIVE_LAB_FIELD_ATTEMPTS.md) separately
reconciles three Node-only field cases and their five selected attempts.
It does not enlarge this historical 14-cell slice or establish an eligible
runtime denominator.

## Population and interpretation

The selected population is **two closed cases by seven execution paths**:
Node as the reference runner, plus cURL, Bash, Python, PowerShell, Go, and
Rust. Its 14 cells contain:

- 12 passed bounded live cases: CAA create/read/delete and SRV port update,
  each through Node, Python, Go, Rust, cURL, and Bash.
- One deferred PowerShell CAA cell after offline automatic DELETE replay.
- One untested PowerShell SRV cell; the write selector remains unavailable.

These are **case cells**, not endpoint, field, language, or overall coverage
percentages. The six required languages exclude the Node reference path.
The eligible runtime object/field-case denominator remains unknown.
The 280 root names, 263 observed schemas, and 5,153 top-level schema entries
are separate inventory counts, not interchangeable runtime denominators.

Each case defines owned objects, prerequisite reads, methods, bounded values,
maximum fixture identities, expected healthy request counts, and explicit
excluded claims. Each cell links its status and observed request count to
a note and local commit. This is not a complete journal inventory or a
replacement for the underlying evidence.

This is a curated snapshot, not a live collector or an automatic CI coverage
dashboard. Updates require source-note and commit review plus structural
validation; a passing JSON parse alone cannot establish historical truth.
The cited commits exist and are ancestors of the snapshot baseline, but this
index does not independently replay every private artifact. It also does not
make ignored recovery journals or raw evidence available on a new host.

## Evidence layers must stay separate

- `passed` means the identified bounded case passed, including its owned
  API readback and cleanup checks. It does not mean arbitrary values,
  general CRUD, service behavior, or all method/error cases were verified.
- Bash and cURL share one HTTP implementation group.
- For these write cases, WAPI response-body JSON interpretation and safety
  orchestration remain Node-owned, including native-helper HTTP paths.
  Do not count six independent decoders or fully native workflows.
- These transports do not establish generated-example or maintained-SDK
  adoption. The pinned Go SDK read remains a separate evidence layer.
- The cumulative 120-identity/32-run absence observation is from Pass 29.
  Pass 30's 64-manifest/256-entry admission change was verified offline and
  supplied no newer live observation.
- `recovery.json` remains cleanup authority; `result.json` is advisory.
  Absence observations are not future or whole-appliance guarantees.

## What remains open

CP-03 still needs a complete object/field/method/function/search/error/client
matrix, eligible denominators, and reconciliation of the rest of the
historical runs. Earlier A, AAAA, CNAME, MX, TXT, RPZ, copy, scalar/search,
and networkview evidence is **outside this selected slice**, not erased or
newly classified as untested.

The separate [persisted-journal ledger](LIVE_LAB_RUN_LEDGER.md) reconciles
the 32-journal population and latest stored advisories. It is not a complete
attempt history and does not enlarge this selected case/path population.

The current work should therefore reconcile known evidence before proposing
another fixture. MX preference, TXT text, and AAAA address updates already
have bounded evidence; repeating them would not add a new behavior.
See [todo.md](todo.md), [checkpoints.md](checkpoints.md), and
[REQUIREMENTS_TRACEABILITY.md](REQUIREMENTS_TRACEABILITY.md).

No new fixture, appliance audit, schema correction, Java adoption,
publication, cutover, or operational permission is introduced by this index.
