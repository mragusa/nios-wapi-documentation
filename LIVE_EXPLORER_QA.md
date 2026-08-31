# Live Explorer QA Review

Sanitized record of live WAPI validation against an available NIOS 9.1.0 appliance. Credential values, appliance hostname, authorization headers, and response payload details are intentionally omitted.

| Field | Value |
| --- | --- |
| Date | 2026-08-31 |
| NIOS version | 9.1.0 |
| WAPI version tested | `v2.13.7` |
| Schema preflight | Passed with explicit lab TLS bypass |
| Browser direct mode to raw WAPI | Blocked by environment TLS/CORS constraints |
| Local proxy mode, normal TLS | Failed as expected on self-signed certificate |
| Local proxy mode, explicit lab TLS bypass | Passed |
| Apache-hosted static docs | Passed with static-host limitations; Apache static CORS headers confirmed |
| Apache same-origin WAPI proxy | Passed through `http://192.168.64.6/wapi-doc/v2.13.7/` |
| Mutating QA | Passed with cleanup verified |
| Secrets handling | No credential values were printed or written to repo files |

## Commands And Checks

- `npm run build`
- `npm run validate`
- `npm run qa:browser`
- `npm run live:validate:schema`
- Browser-context direct fetch from local documentation origin to WAPI schema endpoint
- Browser-context local proxy fetch to WAPI schema endpoint
- Browser-context local proxy create/read/update/delete workflow for a disposable `networkview`
- Browser-context negative proxy checks for non-allowlisted host and credentials embedded in URL
- CORS preflight probe from local documentation origin
- Apache-hosted documentation probe at `http://192.168.64.6/nios/new/dist/openapi/index.html`
- Apache same-origin WAPI reverse-proxy probe at `http://192.168.64.6/wapi-doc/v2.13.7/`
- Apache-hosted Explorer UI read-only execution of `GET /networkview` through the same-origin WAPI reverse proxy

## Results

| Check | Result |
| --- | --- |
| Static build | Passed |
| Static validation | Passed |
| Browser QA | Passed: 100 total, 95 passed, 5 skipped, 0 failed |
| Read-only schema preflight | Passed: WAPI `2.13.7`, 280 supported objects |
| Trusted TLS preflight | Failed: appliance presented a self-signed certificate |
| CORS preflight | No `Access-Control-Allow-Origin`, methods, or headers returned for the local docs origin |
| Direct browser request to raw WAPI | Failed before response was readable, consistent with self-signed TLS and missing CORS headers |
| Proxy status | Passed: local proxy reported available |
| Proxy request with normal TLS | Failed as expected with `DEPTH_ZERO_SELF_SIGNED_CERT` |
| Proxy request with explicit lab TLS bypass | Passed: schema request returned WAPI `2.13.7` and 280 supported objects |
| Non-allowlisted proxy target | Rejected with `target_not_allowed` |
| Credentials embedded in target URL | Rejected with `credentials_in_url` |
| Bad WAPI version | Rejected with HTTP 400 |
| Bad credentials | Returned HTTP 504 during negative-path probe; treated as non-passing auth-path evidence and not used as an acceptance gate |

## Apache-Hosted Documentation QA

| Check | Result |
| --- | --- |
| OpenAPI page load | Passed from `http://192.168.64.6/nios/new/dist/openapi/index.html` |
| Main content and Swagger container | Visible |
| Swagger UI rendering | Passed |
| `openapi.json` loading | HTTP 200, `application/json` |
| Core Explorer assets | CSS and JavaScript returned HTTP 200 |
| Apache static CORS headers | `Access-Control-Allow-Origin: *` returned for OpenAPI page, `openapi.json`, and Pagefind JavaScript |
| Pagefind search | Passed for `record`, `network`, and `grid`; each returned 8 visible results |
| Local proxy status on Apache | HTTP 404, expected because Apache is serving static files only |
| Direct raw WAPI request from Apache origin | Failed before response was readable |
| Apache-origin CORS preflight | No `Access-Control-Allow-Origin`, methods, or headers returned |
| Direct WAPI request with browser certificate errors ignored | Still failed, consistent with missing CORS allow headers |
| Common Apache WAPI proxy paths | Initial common-path probe returned HTTP 404 before the working proxy path was identified |

## Apache CORS Retry

After Apache was updated for development CORS, the hosted static documentation was retested from `http://192.168.64.6`.

| Check | Result |
| --- | --- |
| OpenAPI page static CORS | `Access-Control-Allow-Origin: *`; allowed methods include `GET`, `POST`, `PUT`, `PATCH`, `DELETE`, and `OPTIONS` |
| `openapi.json` static CORS | `Access-Control-Allow-Origin: *`; allowed headers include `Authorization`, `Content-Type`, `Accept`, `Origin`, and `X-Requested-With` |
| Pagefind static CORS | `Access-Control-Allow-Origin: *`; search returned 8 visible results |
| Raw WAPI `GET` preflight from Apache origin | HTTP 200, but no WAPI CORS allow headers |
| Raw WAPI `POST` preflight from Apache origin | HTTP 200, but no WAPI CORS allow headers |
| Raw WAPI `PUT` preflight from Apache origin | HTTP 200, but no WAPI CORS allow headers |
| Raw WAPI `DELETE` preflight from Apache origin | HTTP 200, but no WAPI CORS allow headers |
| Direct browser schema fetch with normal TLS | Failed with certificate authority error |
| Direct browser schema fetch with certificate errors ignored | Failed with browser CORS policy error |
| Direct browser mutation | Skipped because direct read-only schema fetch still fails |
| Apache WAPI proxy candidates | Initial common-path probe returned HTTP 404 before the working proxy path was identified |

## Apache WAPI Proxy QA

The Apache same-origin WAPI proxy was subsequently identified at `http://192.168.64.6/wapi-doc/v2.13.7/` and validated from the Apache documentation origin.

| Check | Result |
| --- | --- |
| Schema request through Apache WAPI proxy | HTTP 200; WAPI `2.13.7`, 280 supported objects |
| `networkview` collection request through Apache WAPI proxy | HTTP 200 |
| Unauthenticated schema request through Apache WAPI proxy | HTTP 401 with Apache CORS headers |
| Apache-hosted Explorer UI execution | `GET /networkview` returned `200 OK` through `http://192.168.64.6/wapi-doc/v2.13.7/networkview` |
| Explorer URL handling | Passed for a same-origin HTTP, already-versioned API base path |

The Explorer was configured with API server URL `http://192.168.64.6/wapi-doc/v2.13.7`, API version `v2.13.7`, and direct browser request mode. Because the target API base path was same-origin with the documentation page and already included the WAPI version, the Explorer did not append an extra `/wapi/v2.13.7` segment.

## Mutating QA

| Step | Result |
| --- | --- |
| Create disposable `networkview` | HTTP 201, object reference returned |
| Read disposable `networkview` | HTTP 200, name matched |
| Update disposable `networkview` comment | HTTP 200, object reference returned |
| Delete disposable `networkview` | HTTP 200 |
| Verify cleanup | HTTP 200, query returned no matching object |

Temporary object name used: `wapi-docs-qa-20260831100058`.

Apache proxy temporary object name used: `wapi-doc-apache-qa-20260831160720`.

## Accepted Limitations

- Direct browser execution to the raw WAPI appliance remains blocked until the appliance certificate is trusted by the browser and the appliance returns CORS allow headers for the documentation origin.
- Apache CORS headers on static documentation assets do not satisfy browser CORS for direct WAPI requests; the WAPI response or an Apache WAPI reverse proxy must provide CORS headers for the API request path.
- Successful live proxy validation required explicit lab TLS bypass because the appliance presented a self-signed certificate.
- TLS bypass remains localhost-proxy-only, request-gated, and troubleshooting-only; it is not production-safe.
- Apache static hosting can serve the generated documentation, OpenAPI JSON, Swagger UI assets, and Pagefind search, but it does not provide the local Node proxy route; the separately configured Apache WAPI reverse proxy path passed read-only and disposable mutation checks.
- The live checks used sanitized browser-context fetches through the local docs origin, local proxy, Apache docs origin, and Apache WAPI reverse proxy. The automated static browser suite separately verifies OpenAPI Explorer UI rendering and controls.
