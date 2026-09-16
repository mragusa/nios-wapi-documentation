# Go Client Example Review

## Scope

- Converted generated Go examples to use `github.com/infobloxopen/infoblox-go-client/v2` instead of direct raw WAPI HTTP request code.
- Kept the documentation target at WAPI `v2.13.7`.
- Preserved the legacy source tree under `current/10.113.21.71/wapidoc/` as immutable input.
- Updated generator and validator logic so unsupported or live-unverified v2-client mappings are documented as non-code Go-client limitation callouts, not standard-library `net/http` examples.

## Policy

Generated Go tabs now follow a strict policy:

| Case | Generated Go output |
| --- | --- |
| Verified v2-client mapping | Executable `package main` example importing `github.com/infobloxopen/infoblox-go-client/v2`. |
| Unverified or unsupported WAPI pattern | Non-code Go-client limitation callout that names the client package and explains that no verified helper is available for the target docs set. |
| Direct raw WAPI request construction | Disallowed in generated Go tabs. |

The current executable examples use the v2 generic connector for object CRUD/read/search paths. Function calls requiring `_function` query handling, multipart upload workflows, and request-body batch workflows remain available in cURL, Bash, Python, PowerShell, and Rust while the Go tab records the v2-client limitation as a callout instead of a code block.

## Environment

Executable Go-client examples use these runtime variables:

```bash
export WAPI_HOST="grid.example.com"
export WAPI_USERNAME="admin"
export WAPI_PASSWORD="<password>"
```

Mutation examples also use task-specific variables such as `WAPI_DNS_NAME`, `WAPI_DNS_VIEW`, `WAPI_RECORD_IPV4`, and `WAPI_OBJECT_REF`. Credentials must stay in the runtime environment and must not be committed.

## Compatibility Note

The documentation target is WAPI `v2.13.7`. The reviewed Go client module is `github.com/infobloxopen/infoblox-go-client/v2` release `v2.12.0`, whose `go.mod` requires Go `1.25.8`. Generated examples include an explicit reminder to verify the selected client release against WAPI `v2.13.7` before production use.

This repository now has read-only live smoke evidence for representative generated Go-client read/search examples against WAPI `v2.13.7`. It should not claim full live Go-client mutation compatibility until create/update/delete examples have been executed with an explicit mutation opt-in and cleanup evidence.

## Static Validation

- `new/scripts/check-example-patterns.mjs` rejects generated Go blocks that contain raw HTTP patterns such as `net/http`, `http.DefaultClient`, `http.NewRequest`, or `NewRequestWithContext`.
- The same validator rejects executable Go examples that do not import `github.com/infobloxopen/infoblox-go-client/v2`.
- `new/scripts/check-example-compilers.mjs` now creates temporary Go modules that require `github.com/infobloxopen/infoblox-go-client/v2 v2.12.0` before compiling complete generated Go programs.

## Current Compile Evidence

The current local compiler run completed successfully with:

```text
Compiled 585 unique Go examples and 591 unique Rust examples.
```

Remaining non-executable Go tabs are expected where the reviewed v2 client does not expose a verified function-call, multipart-upload, or request-body batch helper.

## Current Live QA Evidence

The current read-only live run completed successfully with:

```text
npm run live:validate:go-client-examples
PASS Generic object read: grid read returned 1 item(s)
PASS Generic object read: networkview read returned 1 item(s)
PASS Generated record search: record:a read returned 1 item(s)
PASS Inventory search: member read returned 1 item(s)
Live Go-client example validation complete: 4 passed, 0 failed.
```

The lab run required explicit TLS troubleshooting configuration for a self-signed appliance certificate. The script redacts `WAPI_HOST`, `WAPI_USERNAME`, and `WAPI_PASSWORD` from child-process output.

The first live pass identified two publishing corrections: generated Go `ReturnFields()` values must not include `_ref`, and the reviewed v2.12.0 `CreateMultiObject` helper did not decode the request-body batch collection response shape used by the generated workflow. Request-body batch Go output is therefore a limitation callout until a compatible v2-client mapping is verified.

## Remaining Live QA Plan

Future live validation should extend `new/scripts/live-validate-go-client-examples.mjs` with mutation coverage using these guardrails:

| Area | Guardrail |
| --- | --- |
| Credentials | Read only from environment variables; never print secrets. |
| Default behavior | Keep read-only checks as the default, such as `record:a` list calls against a bounded result set. |
| Mutation | Require an explicit opt-in flag such as `WAPI_GO_CLIENT_ALLOW_MUTATION=1`. |
| Cleanup | Create only disposable records and verify cleanup before reporting success. |
| Compatibility | Record the Go-client module version, WAPI version, appliance version, and pass/warn/fail outcomes. |
| Evidence | Write a sanitized review file without credentials or appliance secrets. |

Until mutation QA exists and passes, Go-client examples should be treated as compile-validated, policy-validated, and read-only appliance smoke-validated, not mutation appliance-validated.
