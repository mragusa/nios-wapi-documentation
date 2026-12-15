# Approved disposition-audit admission extension

## Approval and scope

The user explicitly approved an **offline-only** increase of the disposition
auditor's manifest limit from 32 to 64, retaining the 256-entry identity limit,
all historical journals, and every other safety bound. No live fixture run
or appliance audit is included in this pass.

This is a local admission-policy change, not a new WAPI capability.
Implementation is limited to one private fixed manifest-limit constant used
by direct planning and filesystem inventory, plus boundary tests.
It does not add cohorts, archives, a configurable cap, or journal retirement.

The existing entry counter remains before identity deduplication: 256 is a
bound on journal entries considered, not permission to discard duplicates.
Every inventoried manifest must validate before the first exact-identity GET.
GET-only transport, writer locking, ownership checks, unresolved-state
handling, retries, file limits, fixture limits, and mutation budgets remain
unchanged.

## Capacity and future-run gate

The latest live observation remains 120 identities absent across 32 runs.
The approved limits allow at most 32 additional manifests and 136 additional
journal entries from that recorded baseline. Either limit may bind first.
The 256-entry bound still limits the number of exact-identity audit GETs.

The writer does **not** automatically reserve auditor headroom. Before any
future new-fixture batch:

1. Inventory and validate all historical recovery journals.
2. Reserve the batch's additional manifest count and maximum possible
   journal-entry count, including ambiguous outcomes.
3. Require projected totals no greater than 64 manifests and 256 entries.
4. Run the required fresh independent audit and retain the existing
   ownership, recovery, cleanup, and stop-on-uncertainty gates.

A successful audit at either limit does not authorize exceeding that limit.
This offline approval does not itself select or execute another fixture case.

## Required offline evidence

The focused auditor suite passed 30/30. The final integrated run passed with
1,299 passes and three inventory-related skips; validation, provenance,
secrets, and whitespace checks passed. The boundary checks cover:

- Direct audit and filesystem inventory admit valid 33- and 64-manifest sets.
- A 65-manifest set fails closed before any HTTP request.
- Exactly 256 valid journal entries are admitted; 257 fail before any GET.
- An invalid final manifest at the enlarged boundary prevents every GET.
- Existing GET-only, ownership, malformed-file, symlink, duplicate-run,
  unresolved-state, and writer-lock safeguards remain intact.

These checks use synthetic manifests and transports, not appliance calls.
Review additionally isolated the 65-manifest rejection fixture to one entry
per manifest, so that only the manifest bound is exceeded; the integrated
run revalidated that refinement.
The historical observations and original 32-limit stop remain preserved as
the state at the end of Pass 29.

The first integrated run stopped in an unchanged Python transport deadline
test because its temporary child PID marker was absent. That test uses a
300 ms test-only deadline; a startup race is a possible cause, not an
established diagnosis. Its log is preserved. The exact isolated test passed
unchanged, then the single authorized full-suite retry passed. No Python
source, timeout, or test assertion was changed. The missing marker's cause
remains unresolved rather than being attributed conclusively to load.

Final evidence is retained under
`new/test-results/pass30-final-checks/attempt-20261215T202511-24510/`;
the original failed run is retained under `attempt-20261215T202258-6538/`
in the same parent directory. No runtime appliance audit or fixture run was
performed, and the latest live observation remains 120/32.

## Rollback

Reverting the fixed manifest bound to 32 also stops new fixture admission.
If inventory has since grown beyond 32, the reverted auditor must fail closed.
Do not prune or move recovery journals merely to make rollback pass.
Absence observations are not transaction or cleanup certificates and do not
retire historical authority.
