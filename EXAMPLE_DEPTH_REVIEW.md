# Example Depth Review

## Scope

- Added workflow coverage for file uploads, member deployment/restart-status polling, zone forwarding, RPZ zones, security rules, and statistics polling.
- Kept legacy WAPI source under `current/10.113.21.71/wapidoc/` immutable.
- Generated new workflow pages from `new/scripts/generate-content.mjs` instead of hand-editing generated Markdown.

## Example Coverage

| Workflow | Main WAPI objects and functions | Safety boundary |
| --- | --- | --- |
| File Upload | `fileop`, `uploadinit`, `csv_import`, `downloadcomplete`, `update_atp_ruleset` | Upload finalization examples use CSV dry-run semantics; production upload functions require purpose-specific approval. |
| Member Deployment | `member`, `grid`, `requestrestartservicestatus`, `restartservicestatus`, `restartservices` | Examples poll restart status and explicitly warn against service restarts outside maintenance windows. |
| Zone Forwarding | `zone_forward`, `nsgroup:forwardingmember`, `view`, `grid:dns`, `member:dns` | Examples inspect forwarding state; create/update guidance is scoped to lab views unless approved. |
| RPZ Zones | `zone_rp`, `allrpzrecords`, `record:rpz:*` | Examples inspect RPZ state and require disposable test records for mutation. |
| Security Rules | `threatprotection:ruleset`, `threatprotection:rule`, `threatprotection:grid:rule`, `threatprotection:profile`, `member:threatprotection`, `fileop` | Examples avoid claiming direct ADP rule creation and require approved update bundles for `update_atp_ruleset`. |
| Statistics Polling | `dhcp:statistics`, `ipam:statistics`, `threatprotection:statistics`, `grid:dns`, `member:dns` | Examples are read-only and use bounded result sizes. |

## Validation

- `npm run check:examples` now requires all ten workflow pages in both source and built output.
- Workflow marker checks cover upload lifecycle, restart-status polling, forwarding, RPZ, threat protection, and statistics object names.
- `npm run live:validate:examples` uses `WAPI_HOST`, `WAPI_USERNAME`, `WAPI_PASSWORD`, optional `WAPI_VERSION`, and optional `WAPI_ALLOW_INSECURE_TLS=1`.
- Live example validation is read-only: it verifies schema access and probes advertised workflow-related object collections without uploading files, restarting services, creating members, creating RPZ records, or applying security updates.
- The separate `live:validate:lab` runner is explicitly opt-in for the fixed disposable lab. It uses owned fixtures, bounded requests, persisted recovery identities, current mutation-returned references, ownership checks, and dependency-ordered cleanup; it is not a general-purpose mutation client.

## Current WAPI 2.14 Lab Evidence — 2026-12-06

- Contextual reads: 11 passed, zero failed, two skipped, six blocked; zero threat-protection requests. Evidence: ignored `new/test-results/lab-validation/read-only-examples.json`.
- Owned-fixture validation passed authoritative-zone/A-record CRUD, nine search cases, local-RPZ/CNAME CRUD, and synthetic aggregate-record correlation: 52 requests and 12 fixture mutations, followed by verified cleanup.
- Search evidence distinguishes valid zero-match results from HTTP 400 for malformed regex and unsupported negated-regex combinations. Name/comment metadata advertises only `=`, `:`, and `~`; this is not blanket regex-engine coverage.
- Aggregate RPZ display names and references are not direct record identities. The observed expanded `record` association was checked against the current owned CNAME and re-read directly; no aggregate-reference mutation or schema correction was inferred.
- All eight implementation/diagnostic runs remain recorded. One failed cleanup required ownership-checked recovery; a separate GET-only audit checked all 32 persisted identities and found zero retained resources.
- Threat-protection rules/statistics and related probes are environment-blocked: management interfaces are not enabled, and an additional member must be joined and tested later. No interface enablement, member join, or service restart was attempted.
- RPZ tests used disabled zones and establish configuration storage only, not DNS enforcement. TLS identity remained unverified under the explicit lab opt-in.

## Historical Read-only Run Notes

- This earlier appliance run used environment variables and `WAPI_ALLOW_INSECURE_TLS=1` for the lab certificate; its figures do not describe current coverage.
- `npm run live:validate:schema` connected to WAPI 2.13.7 and reported 280 supported objects.
- `npm run live:validate:examples` connected to WAPI 2.13.7 and reported 14 passed probes, 3 warned probes, and 0 failed probes.
- Warnings were returned for `fileop`, `allrpzrecords`, and `dhcp:statistics` collection reads. These endpoints remain covered by generated documentation and static validation, but the live appliance did not accept the bounded read probe shape used by the read-only validator.
- Individual live object probes can warn when a feature is unlicensed, disabled, unsupported by the appliance schema, non-readable as a collection, or empty in the lab Grid; schema/authentication failure is treated as a hard failure.
