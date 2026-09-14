# Python SDK Example Review

## Scope

- Converted generated Python examples to use `ibx-sdk` instead of raw `requests` WAPI calls.
- Kept `infoblox-client` on the Python libraries page as comparison prose only.
- Updated file-upload Python examples to use `wapi.file_upload()` for upload initialization, file transfer, and token retrieval, then finalize with the purpose-specific WAPI function.

## Runtime Contract

Generated Python examples read connection settings from environment variables:

| Variable | Purpose |
| --- | --- |
| `WAPI_HOST` | Grid Manager hostname or IP address. |
| `WAPI_USERNAME` | WAPI username. |
| `WAPI_PASSWORD` | WAPI password. |
| `WAPI_VERSION` | Optional WAPI version, defaulting to `2.13.7`. |
| `WAPI_CA_BUNDLE` | Optional trusted CA bundle path or TLS verification setting. |

Task-specific examples also use variables such as `WAPI_OBJECT_REF`, `WAPI_NETWORK_CIDR`, `WAPI_DNS_NAME`, `WAPI_RECORD_IPV4`, and `WAPI_UPLOAD_FILE`. Credentials must stay in the runtime environment and must not be committed.

## Policy

- Python code blocks must import `Gift` from `ibx_sdk.nios.gift` and initialize a `Gift` client.
- Python examples use `wapi.get`, `wapi.post`, `wapi.put`, `wapi.delete`, and `wapi.file_upload` as appropriate.
- Python examples must not use raw `requests` calls.
- Python examples must not use executable `infoblox-client` snippets.

## Validation

- `npm run check:examples` rejects Python fences containing raw `requests` or executable `infoblox-client` imports.
- `npm run check:examples` requires Python fences to import and initialize `ibx-sdk` `Gift`.
- `npm run check:code-blocks` verifies the Python libraries page includes `ibx-sdk`, `infoblox-client` comparison content, and `file_upload` coverage.
