# High-Impact API Human Review Inventory

<!-- markdownlint-disable MD013 MD060 -->

**Review lane:** human review only
**Status:** pending human review; no approval is recorded here
**Source snapshot:** `new/src/openapi.json` (`openapi` 3.1.0, WAPI `2.13.7`)
**Repository source:** `new/src/content/` and the generated OpenAPI metadata

This inventory identifies API behavior that requires a person to confirm before
publication or live use. It is an evidence index, not an approval. Automated
counts and file references below show what is present in the repository; they
do not establish correctness, safety, appliance compatibility, or authorization
to execute a mutation.

## Review record

Leave these fields blank until a human reviewer completes the applicable review.
Use `Pending` rather than `Approved` when a row has not been reviewed.

| Review area | Reviewer | Review date (UTC) | Disposition | Notes / evidence checked |
| --- | --- | --- | --- | --- |
| Authentication and credential handling |  |  | Pending |  |
| HTTP methods and mutation semantics |  |  | Pending |  |
| Request-body batch workflow |  |  | Pending |  |
| File upload and file-operation functions |  |  | Pending |  |
| Service-impacting workflows |  |  | Pending |  |
| Generated mutation and function pages |  |  | Pending |  |

## Evidence snapshot

These values were derived from the checked-in source spec and source tree, not
from a live appliance. Re-run the inventory query when the OpenAPI source or
generated content changes; do not edit the counts by hand.

| Evidence | Observed value | Source |
| --- | ---: | --- |
| OpenAPI paths | 283 | `new/src/openapi.json`, `paths` |
| OpenAPI operations | 462 | HTTP operation keys under `paths` |
| GET / POST / PUT / PATCH / DELETE | 276 / 184 / 1 / 0 / 1 | HTTP operation keys under `paths` |
| Global authentication alternatives | 2 | `security`: `basicAuth` or `clientCertificate` |
| Authentication schemes | 2 | `components.securitySchemes` |
| Function-bearing operations | 55 | operations with `x-wapi-functions` |
| Function entries | 366 | all `x-wapi-functions` arrays |
| Unique function names | 153 | function entry `function` values |
| Generated object source pages | 283 | `new/src/content/reference/objects/*.md` |
| Workflow source pages | 10 | `new/src/content/workflows/*.md` |

### Reproducible evidence query

Run from the repository root. This is a read-only query and intentionally does
not invoke or modify generator/provenance scripts.

```bash
python3 - <<'PY'
import json
from pathlib import Path

spec = json.loads(Path("new/src/openapi.json").read_text())
methods = {"GET", "POST", "PUT", "PATCH", "DELETE", "HEAD", "OPTIONS", "TRACE"}
operations = [
    (path, method.upper(), operation)
    for path, item in spec["paths"].items()
    for method, operation in item.items()
    if method.upper() in methods
]
functions = [
    (path, method, function)
    for path, method, operation in operations
    for function in operation.get("x-wapi-functions", [])
]
print("paths:", len(spec["paths"]))
print("operations:", len(operations))
print("methods:", {method: sum(m == method for _, m, _ in operations)
                     for method in sorted({m for _, m, _ in operations})})
print("function-bearing operations:", sum(
    bool(operation.get("x-wapi-functions")) for _, _, operation in operations))
print("function entries:", len(functions))
print("unique function names:", len({f.get("function") for _, _, f in functions}))
print("object pages:", len(list(Path("new/src/content/reference/objects").glob("*.md"))))
PY
```

The query is automated evidence only. A reviewer must inspect the linked
source pages and decide whether the documentation is accurate and sufficiently
guarded for its intended use.

## High-impact inventory

### Authentication

| Evidence item | Repository evidence | Human check required |
| --- | --- | --- |
| Basic authentication | `components.securitySchemes.basicAuth`; `new/src/content/getting-started/authentication.md` | Confirm permissions, transport, credential storage guidance, and examples match the supported NIOS deployment policy. |
| Mutual TLS | `components.securitySchemes.clientCertificate`; authentication guide | Confirm appliance configuration prerequisites, certificate handling, and client behavior. |
| Security requirement | Top-level `security` contains either `basicAuth` or `clientCertificate` | Confirm the alternatives are intentional and that generated operation pages do not imply anonymous access. |
| Interactive execution | `new/README.md` OpenAPI/Swagger UI section | Confirm runtime credentials are entered through the documented control and are not embedded in URLs, source, or generated output. |

### HTTP methods and mutations

The source spec contains 186 mutation operations: 184 `POST`, one `PUT`, and
one `DELETE`. The complete set is the operation-key query above. The following
anchors are the highest-value manual starting points:

| API operation | Evidence / page | Human check required |
| --- | --- | --- |
| `GET /{object_reference}` | OpenAPI path; `new/src/content/getting-started/methods.md` | Confirm read/reference behavior and safe query examples. |
| `POST /{object_reference}?_function=...` | OpenAPI `x-wapi-functions`; methods guide | Confirm function dispatch, argument placement, and mutation warnings. |
| `PUT /{object_reference}` | OpenAPI path; methods guide | Confirm update scope, replacement/reference behavior, and rollback expectations. |
| `DELETE /{object_reference}` | OpenAPI path; methods guide | Confirm destructive warning, authorization, and cleanup guidance. |
| `POST /request` | OpenAPI path; `new/src/content/workflows/request-body-batch.md` | Confirm each batch step, state substitution, ordering, partial-failure behavior, and safe test target. |
| Representative object creates | `POST /network`, `POST /record:host`, `POST /member`, `POST /grid` | Confirm required fields, target scope, and whether examples are safe to run. |

### Batch and request-body workflows

`POST /request` is the repository's request-body workflow entry point. The
documented example performs `GET` followed by `PUT` against a host record and
uses `STATE:ASSIGN`, `assign_state`, substitution, and `STATE:DISPLAY`.

| Checkpoint | Evidence | Human disposition |
| --- | --- | --- |
| State and substitution syntax | `new/src/content/workflows/request-body-batch.md` | Pending |
| Mutation target and bounded example | Same page, `record:host` comment update | Pending |
| Failure/partial-completion and cleanup guidance | Same page and OpenAPI request schema | Pending |
| Batch behavior is not presented as transactional rollback | Same page and methods guidance | Pending |

No batch execution or live mutation is evidence of review. A human must confirm
the workflow against the target NIOS version and define a disposable target,
rollback, and stop conditions before any execution.

### File upload and file-operation workflows

The repository documents the staged sequence `uploadinit` → appliance-returned
upload URL → purpose-specific finalization function. In the source spec,
`/fileop` contains 44 function entries. A metadata description keyword scan
identifies 117 upload/file-related function entries across the spec; this is a
triage signal, not a semantic approval.

| Evidence item | Exact repository anchor | Human check required |
| --- | --- | --- |
| Staged upload | `POST /fileop`, `_function=uploadinit` | Confirm token lifetime, returned URL handling, TLS/auth boundaries, and cleanup. |
| CSV import example | `new/src/content/workflows/file-upload.md`, `csv_import` with `action=TEST` and `doimport=false` | Confirm dry-run semantics and that the example cannot be mistaken for production import. |
| Upload finalizers | `csv_import`, `update_licenses`, `uploadcertificate`, `setfiledest`, `setmemberdata`, `update_atp_ruleset` | Confirm purpose, required token/arguments, privilege, and service impact for each function. |
| Sensitive file functions | `restoredatabase`, `restoredtcconfig`, `set_upgrade_file`, `upload_keytab`, `set_tls_certificate_file`, `dnssec_set_zone_keys` | Confirm file provenance, authorization, rollback, and maintenance-window requirements. |
| Downloads and completion | `downloadcomplete`, `get_file_url`, `get_support_bundle`, `get_log_files` | Confirm data sensitivity, URL lifetime, and required completion/cleanup calls. |

### Service-impacting workflows

The following function names are exact values present in the source metadata and
are prioritized for human review. They were selected by a deterministic
keyword scan of function metadata and then manually grouped for triage; the
list is not a claim that every matching function has identical impact.

| Impact group | Function names from `x-wapi-functions` |
| --- | --- |
| Restart / deployment / upgrade | `requestrestartservicestatus`, `restartservices`, `member_upgrade`, `skip_member_upgrade`, `upgrade`, `upgrade_group_now`, `set_upgrade_file`, `join`, `join_mgm`, `join_mgm_mod2`, `generate_join_info`, `download_join_file` |
| Backup / restore / appliance data | `restoredatabase`, `restoredtcconfig`, `getgriddata`, `read`, `csv_export` |
| Licensing / service configuration | `allocate_licenses`, `update_licenses`, `download_pool_status`, `creategcpuser`, `updategcpuser`, `uploadserviceaccount` |
| Network / topology changes | `expand_network`, `generate_ea_topology_db`, `import_maxminddb`, `set_dhcp_failover_partner_down`, `set_dhcp_failover_secondary_recovery` |
| Security / cryptographic or HSM operations | `refresh_hsm`, `test_hsm_status`, `test_ocsp_responder_settings`, `check_ldap_server_settings`, `check_radius_server_settings`, `check_tacacsplus_server_settings` |

Also inspect the `grid`, `member`, `fileop`, `grid:servicerestart:group`,
`grid:threatinsight`, `grid:threatprotection`, `hsm:*`, `network`, and
`{object_reference}` function-bearing operation pages. Confirm maintenance
windows, permissions, blast radius, polling, rollback, and cleanup before
approving any executable example.

### Generated mutation and function pages

The generated page population is traceable through the source spec and object
Markdown files. Reviewers should treat the following as coverage obligations:

| Population | Automated evidence | Human review action |
| --- | --- | --- |
| Object pages | 283 files under `new/src/content/reference/objects/` | Sample and risk-prioritize create/update/delete pages; verify operation headings, warnings, examples, and source object identity. |
| Function-bearing operations | 55 operations, 366 function entries, 153 unique names | Inspect every high-impact function above and confirm its page exposes the correct `_function`, arguments, request body rules, response, and warning. |
| Mutation operations | 186 operations | Confirm generated POST/PUT/DELETE content does not imply that automated presence equals approval. |
| Function metadata | `x-wapi-functions` in `new/src/openapi.json` | Compare generated function pages to metadata; record any mismatch as a pending disposition or defect. |

## Human review procedure

1. Record the source-spec version and repository commit being reviewed.
2. Run the read-only evidence query and attach its output to the review record.
3. Review authentication first; confirm no credentials, appliance identifiers,
   or insecure transport assumptions are introduced.
4. Review mutation, batch, upload, and service-impacting rows against the
   target NIOS version and the referenced source pages.
5. For any live check, obtain explicit approval, use a disposable target or
   maintenance window, define rollback and cleanup, and record execution
   separately from documentation approval.
6. Fill reviewer, UTC date, disposition, and notes only after the human review.
   Valid dispositions are `Approved`, `Changes required`, or `Blocked`; use
   `Pending` until then.

This document does not authorize live API calls, mutations, publication, or
changes to generator/provenance scripts.
