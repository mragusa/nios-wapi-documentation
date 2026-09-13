# Go Client Example Review

## Scope

- Converted generated Go examples to use `github.com/infobloxopen/infoblox-nios-go-client` instead of direct raw WAPI HTTP request code.
- Kept the documentation target at WAPI `v2.13.7`.
- Preserved the legacy source tree under `current/10.113.21.71/wapidoc/` as immutable input.
- Updated generator and validator logic so unsupported generated-client mappings are documented as Go-client limitation notes, not standard-library `net/http` examples.

## Policy

Generated Go tabs now follow a strict policy:

| Case | Generated Go output |
| --- | --- |
| Verified generated-client mapping | Executable `package main` example importing `github.com/infobloxopen/infoblox-nios-go-client`. |
| Unverified or unsupported WAPI pattern | Explicit Go-client limitation note that names the client package and explains that no verified typed helper is available for the target docs set. |
| Direct raw WAPI request construction | Disallowed in generated Go tabs. |

The current executable examples are intentionally conservative and focus on `record:a` DNS client paths. Other object-reference, function, upload, request-body, and workflow patterns remain available in cURL, Bash, Python, PowerShell, and Rust while the Go tab records the generated-client limitation.

## Environment

Executable Go-client examples use these runtime variables:

```bash
export NIOS_HOST_URL="https://grid.example.com/wapi/v2.13.7"
export NIOS_USERNAME="admin"
export NIOS_PASSWORD="<password>"
```

Mutation examples also use task-specific variables such as `WAPI_DNS_NAME`, `WAPI_DNS_VIEW`, `WAPI_RECORD_IPV4`, and `WAPI_OBJECT_REF`. Credentials must stay in the runtime environment and must not be committed.

## Compatibility Note

The documentation target is WAPI `v2.13.7`. The reviewed public Go-client compatibility evidence lists nearby versions such as `v2.13.6` and `v2.14`, so the generated examples include an explicit reminder to verify the selected client release against WAPI `v2.13.7` before production use.

This repository should not claim live Go-client compatibility with WAPI `v2.13.7` until the examples have been executed against a live appliance with an approved client release.

## Static Validation

- `new/scripts/check-example-patterns.mjs` rejects generated Go blocks that contain raw HTTP patterns such as `net/http`, `http.DefaultClient`, `http.NewRequest`, or `NewRequestWithContext`.
- The same validator rejects executable Go examples that do not import `github.com/infobloxopen/infoblox-nios-go-client`.
- It also rejects Go limitation notes that omit the client package reference.
- `new/scripts/check-example-compilers.mjs` now creates temporary Go modules that require `github.com/infobloxopen/infoblox-nios-go-client v0.2.1` before compiling complete generated Go programs.

## Current Compile Evidence

The current local compiler run completed successfully with:

```text
Compiled 8 unique Go examples and 591 unique Rust examples.
Skipped 449 Go fragments and 0 Rust fragments that are not complete programs.
```

The lower Go executable count is expected because most generated Go tabs are now limitation notes instead of raw HTTP programs.

## Live QA Plan

Future live validation should add a dedicated read-only-first Go-client script, for example `new/scripts/live-validate-go-client-examples.mjs`, with these guardrails:

| Area | Guardrail |
| --- | --- |
| Credentials | Read only from environment variables; never print secrets. |
| Default behavior | Read-only checks only, such as `record:a` list calls against a bounded result set. |
| Mutation | Require an explicit opt-in flag such as `WAPI_GO_CLIENT_ALLOW_MUTATION=1`. |
| Cleanup | Create only disposable records and verify cleanup before reporting success. |
| Compatibility | Record the Go-client module version, WAPI version, appliance version, and pass/warn/fail outcomes. |
| Evidence | Write a sanitized review file without credentials or appliance secrets. |

Until that live QA exists and passes, Go-client examples should be treated as compile-validated and policy-validated, not appliance-validated.
