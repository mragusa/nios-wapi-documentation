# Supplementary lab-artifact classification

`LIVE_LAB_EXTRA_ARTIFACTS.json` classifies three identified JSON files beside
inventoried journals. They are **inside three admitted run directories**, but
their filenames are outside `inventory()`'s `recovery.json` contract.
This is not a repository-wide artifact inventory.

## Classification

- `cleanup-recovery.json`: supplemental cleanup outcome, passed/passed,
  13 reported requests, three event summaries, and original failure reportedly
  preserved.
- `rpz-collection-diagnostic.json`: one HTTP200 diagnostic, array-shaped,
  with reported count one; raw rows omitted.
- `rpz-association-diagnostic.json`: failed/passed outcome, 51 reported
  requests, and one HTTP200 diagnostic; raw rows and reason omitted.

All three are rejected by the current recovery-manifest validator with
`INVALID_MANIFEST`.

The misleading cleanup filename does not make its content a recovery
manifest. It lacks the current manifest envelope and instead records outcome
fields. Its events do not supply complete owned identities.
The **adjacent validated `recovery.json`**, not this report, remains the
current cleanup input.

All three artifacts record the run ID of their adjacent directory.
That association does not turn their contents into authoritative identity
lists. Their recorded request counts, absence flags, and outcomes are
supplemental historical claims, not independently replayed wire evidence.

Focused filename/run-ID searches in the current scripts and root notes did
not locate a producer or consumer attribution. This means **not located in
the searched scope**, not proof that no external or historical consumer
exists. Nothing was renamed, deleted, or retired as authority.

## Narrow live follow-up

The user authorized required live testing using shell connection variables.
The cleanup report's adjacent validated journal belongs to the historical
run whose saved advisory still says failed/cleanup failed. A bounded
GET-only disposition check used that real journal's three identities:
two A records and one authoritative zone.

The check sent **three GETs**, observed all three identities absent, and
recorded zero present or unresolved entries. There were **zero mutations,
zero retries, and no new fixture run**. The input journal's digest was
captured before the check and its bytes were unchanged afterward.
The existing local writer lock was held during the check and released.

Host and credentials came from shell variables; credential values were not
printed or persisted. The WAPI version was checked against the validated
`v2.14` journal. The approved target-only TLS exception remained explicit;
the result records `tlsVerification: false`, not trusted TLS.

Evidence is retained in
`new/test-results/pass33-cleanup-run-live-disposition.json`.
The report records timestamp `2026-12-15T18:28:21.776Z`.
This is an observation of **one existing journal subset**, not a refresh of
the full 120-identity audit. Do not add three identities or another run to
the historical population: the journal cohort is still 32 runs.

The historical failed advisory and supplemental cleanup report remain
unchanged. New absence does not rewrite the failure, explain its cause,
retire cleanup authority, or prove whole-appliance/future absence.
No new RPZ behavior check, schema query, service action, restart, or
threat-protection call was made.

## Validation and remaining limits

Sanitized index assembly and focused checks passed. All 11 source hashes
remained stable, including the unchanged journal ledger and saved advisory
results. The existing local cooperating-writer lock was used and released;
it is not a distributed or transactional guarantee.

The index retains source locators and digests, validation rejection, recorded
outcome metadata, adjacent-authority links, and the narrow live observation.
Owned names, references, comments, raw rows, bodies, credentials, and free-form
diagnostic reasons are omitted. Explicit field-by-field comparison against
all 11 sources passed, including the saved live proof's nested report fields.
Semantic review found no blocker. Final validation, secret/provenance checks,
new-guide lint, and whitespace checks passed. Production code was unchanged;
the prior 1,299-pass/three-skip suite evidence was reused.
One-off assembly and proof files remain
under `new/test-results/pass33-extra-artifacts/`; no permanent collector was
added.

Producer attribution, complete attempt history, other artifact populations,
and broader CP-03 object/field coverage remain open. The current auditor's
64-manifest/256-entry limits and other safety bounds are unchanged.
