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

## Live Run Notes

- Current appliance run used environment variables and `WAPI_ALLOW_INSECURE_TLS=1` for the lab certificate.
- `npm run live:validate:schema` connected to WAPI 2.13.7 and reported 280 supported objects.
- `npm run live:validate:examples` connected to WAPI 2.13.7 and reported 14 passed probes, 3 warned probes, and 0 failed probes.
- Warnings were returned for `fileop`, `allrpzrecords`, and `dhcp:statistics` collection reads. These endpoints remain covered by generated documentation and static validation, but the live appliance did not accept the bounded read probe shape used by the read-only validator.
- Individual live object probes can warn when a feature is unlicensed, disabled, unsupported by the appliance schema, non-readable as a collection, or empty in the lab Grid; schema/authentication failure is treated as a hard failure.
