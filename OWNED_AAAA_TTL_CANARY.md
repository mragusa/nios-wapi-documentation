# Owned AAAA TTL and Use-Flag Canary

## Status and scope

The exact Node-only `aaaa-ttl` case is implemented for offline validation.
No live canary execution or AAAA TTL acceptance is established by this change.
The active documentation contract remains WAPI 2.13.7; this candidate targets
the separately authorized WAPI 2.14 lab.

The case creates one disabled owned `.invalid` authoritative zone and one
owned AAAA record at `beta` with reserved address `2001:db8::10`. It attempts
exactly one PUT, `{"ttl":300,"use_ttl":true}`, and checks explicit API readback.
The address, ownership comment and parent-zone state are not updated.

This is separate from the existing AAAA address-update evidence in
`OWNED_AAAA_CANARY.md` and the A-record paired-field evidence in
`OWNED_TTL_CANARY.md`. It does not establish inheritance, automatic flag
transitions, DNS-effective TTL, caching, numeric ranges or search behavior.

## Source basis

The preserved matching-version manual,
`current/10.113.21.86/wapidoc/objects/record.aaaa.html:552–585`,
documents the TTL integer type, seconds, empty create default and association
with Boolean `use_ttl`. The flag's documented create default is false.
Both fields are documented as unavailable for search.

The retained schema report
`new/test-results/lab-validation/schema-inventory-1796776937825-47608e38-de58-45bf-ab0f-c12a83bf6f70.json`
records `record:aaaa` schema HTTP 200 at lines 5354–5359.
Lines 5739–5777 project `ttl` as `uint`, `use_ttl` as `bool`, and
`r,w,u` support for each. This is metadata, not observed PUT acceptance.
See `LIVE_SCHEMA_INVENTORY.md` for the projection's limitations.

## Safety and evidence path

- Closed manifest admission permits only the owned zone and AAAA identity;
  incomplete journals remain valid recovery inputs.
- The case selector is persisted before fixture creation.
- Case-specific reads include `ipv6addr,ttl,use_ttl` alongside ownership fields.
- Existing pre-dispatch uncertainty, reference verification, locks,
  child-before-parent cleanup and unresolved-child protection remain in use.
- Recovery performs no POST or PUT; uncertain writes are not replayed.
- Native transport selectors remain restricted to their existing CAA/SRV cases.
- The six-identity ceiling, 64 validation requests, 32 cleanup requests and
  auditor limits of 64 manifests / 256 entries are unchanged.

Focused tests exercise healthy payloads and readback, exact admission,
CLI/recovery selection, malformed or missing values, rejected and ambiguous
updates, changed references, persistence failure and parent protection.
Integrated offline verification passed: `npm test` reported 1,313 passed,
three skipped and zero failed. `npm run validate`, whitespace checks and
guide-only Markdown lint passed. The first validation attempt failed on stale
generated provenance; the previous manifest and failure logs were preserved
before regeneration and a successful validation retry.

Evidence is retained under
`new/test-results/pass34-final-checks/attempt-20261218T212245602126Z/`.
The pre-existing test suffix remains byte-identical to the baseline:
153,100 bytes, SHA-256
`37b2f6a37379d6755e4f9369148ea7c0469c80504631e9d701f425bc7fca9963`.

Before any live fixture batch, inventory actual journals and reserve prospective
headroom, then obtain a fresh independent full-cohort audit. An offline inventory
at `2026-12-18T21:28:21.618Z` found 32 manifests / 120 entries with zero
unresolved entries, admitting prospective totals of 33 / 122 for this batch.
It issued zero HTTP requests and is not a live absence observation or writer
reservation; capacity must remain available when the batch is admitted.
Offline results and the risk-scoped recovery review passed. The subsequent
full-cohort pre-audit stopped with `TIMEOUT` on its first GET; it issued one
request and established no absent/present disposition. The gate prevented
creation of a new journal or any fixture. No POST, PUT, DELETE or retry occurred.
The previous full-cohort absence observation remains unchanged, not refreshed.
See `live-capacity.json` and `live-pre-audit.json` in the evidence directory.
Live canary execution remains blocked pending a successful fresh audit.
Use authorized shell connection variables without logging their values,
verify the approved target and WAPI version, and retain the target-only TLS
exception. A subsequent independent audit must establish fixture disposition.
