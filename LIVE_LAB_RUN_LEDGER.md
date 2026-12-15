# Persisted lab-journal ledger

The offline `LIVE_LAB_RUN_LEDGER.json` snapshot reconciles the **32 run-directory
recovery journals admitted by `inventory()`** with their adjacent saved result
files and the saved Pass 29 audit. It contributes to CP-03; it is not a complete
API matrix, complete execution history, or new appliance observation.

## Three separate evidence layers

1. **Recovery authority:** the existing `inventory()` function validates the
   entire journal cohort before metadata projection. The cohort contains
   120 entries, zero unresolved flags, and 116 entries with an opaque reference.
   Journal entries record cleanup authority and intent, not proof that every
   resource was created or every reference remains valid.
2. **Latest stored advisory results:** all 32 adjacent result files parse.
   Their recorded statuses are 23 passed, seven failed, and two inconclusive;
   cleanup statuses are 31 passed and one failed. These outcomes stay intact.
   A later absence observation does not turn earlier failures into passes.
3. **Saved absence observation:** the Pass 29 report records 120 absent
   identities across 32 runs, zero present/unresolved, timestamp
   `2026-12-15T12:05:28.785Z`, and `tlsVerification: false`.
   This remains a historical, target-exception observation, not trusted TLS,
   current whole-appliance absence, or a cleanup certificate.

Current journal run IDs and entry counts match the saved audit. That report
does **not** bind historical manifest hashes. The ledger's new file digests
describe the local inputs inspected now; they do not retroactively prove
byte identity with the files read by the earlier audit.

## Missing data stays unknown

No journal declares a transport. Ten saved results declare a transport:
two each for Python, Go, Rust, cURL, and Bash. The other 22 are unknown,
**not automatically Node**.

All results omit mode, run ID, and scenario properties. Twelve results
declare a canary case: six CAA and six SRV; 20 do not record one.
The adjacent directory is therefore the association basis, not a declared
embedded result run ID. Nineteen results and journals declare `canary`;
13 do not declare a profile. Validation defaults are not substituted for
missing recorded metadata.

Saved results may reflect a recovery or a later rewrite. The ledger cannot
reconstruct original, interrupted, unrecorded, or overwritten attempts.
The JSON snapshots only the current persisted cohort and stored advisories.
Other recovery or diagnostic files outside the inventory contract remain
outside this population, including the separately observed
`cleanup-recovery.json`. They are not deleted, declared irrelevant, or retired
as authority by this ledger. Completeness across all repository recovery
artifacts is not established.
The subsequent [supplementary-artifact classification](LIVE_LAB_EXTRA_ARTIFACTS.md)
addresses these three identified files without changing this ledger's
historical cohort or promoting supplemental reports to cleanup inputs.

## Counts are not coverage percentages

The saved result files contain 1,251 audit rows:

| Method | Recorded rows |
| --- | ---: |
| GET | 969 |
| POST | 124 |
| PUT | 42 |
| DELETE | 116 |

Statuses are 1,112 HTTP200, 112 HTTP201, 21 HTTP400, and six HTTP404 rows.
Phases are 898 validation and 353 cleanup rows.
These are recorded advisory rows, not packet captures, unique historical
requests, an API correctness score, or a complete lifetime traffic count.
Do not classify every error response as an unexpected failure.

The 32-manifest/120-entry population is separate from the 64-manifest/256-entry
admission limits, the six-identity ceiling of current bounded canaries, and
the CAA/SRV case-by-path matrix's 14 cells.

## Retention and validation

The ledger retains relative source locators, digests, declared metadata,
counts, and recorded dispositions. It omits owned names, opaque references,
comments, bodies, credentials, and request payloads. Recovery and result
files remain unchanged; `result.json` never becomes cleanup authority.

Assembly used the existing local cooperating-writer lock and released it.
All 65 source files were hash-stable across the reads and a post-release check.
Focused duplicate-key, source-path/hash, sanitization, and lock-release checks
passed. Independent comparison of all 32 rows and all 65 source hashes also
passed, including per-run metadata and audit-count projections.
Documentation validation, secret/provenance checks, new-guide lint, and
whitespace checks passed. Production code was unchanged, so the prior
1,299-pass/three-skip suite evidence was reused rather than rerun.
This is not a distributed transaction, adversarial filesystem guarantee,
power-loss guarantee, or retrospective digest binding.

Assembly and focused proof files are retained under
`new/test-results/pass32-run-ledger/`. The one-off assembler is not a permanent
repository collector or an automatically refreshed dashboard.

An initial inspection summary incorrectly reported all result canary cases
as absent. Assembly stopped before writing data, and direct parent inspection
of all 32 files established the six CAA/six SRV/20 missing distribution.
The ledger must preserve those recorded values; source files were not changed.

This committed index does not make ignored private artifacts available on
another host and does not retire their authority. No journal pruning,
new fixture, runtime audit, schema correction, or release approval is included.
Broader CP-03 object/field coverage and complete attempt-history reconciliation
remain open.
