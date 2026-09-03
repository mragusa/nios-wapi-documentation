# Publication Runbook

<!-- markdownlint-disable MD013 -->

This runbook records the long-term publication target, cache policy, and release process for the modern Infoblox WAPI documentation bundle.

## Publication Target

| Item | Decision |
| --- | --- |
| Artifact | Publish the committed static contents of `new/dist/`. |
| Hosting model | Static HTTPS hosting. The bundle has no required server runtime for documentation browsing. |
| Canonical path | Use a versioned WAPI documentation path such as `/nios/wapi/v2.13.7/`. |
| Current lab evidence | Apache static hosting has been validated from `new/dist/`; the lab URL used during validation was `http://192.168.64.6/nios/new/dist/`. |
| Explorer execution | Prefer a same-origin WAPI reverse proxy path for browser execution, or keep Explorer execution disabled until CORS and browser-trusted TLS are configured on the target appliance. |

The publication process should not serve files directly from `current/10.113.21.71/wapidoc/`. That tree remains the immutable legacy source and parity baseline.

## Cache Policy

| Path Class | Recommended Cache Policy | Rationale |
| --- | --- | --- |
| `*.html` | `Cache-Control: no-cache` or a short max-age with revalidation. | Keeps navigation and page content current after a release. |
| `openapi.json` | `Cache-Control: no-cache` or a short max-age with revalidation. | API tooling should not silently retain stale schema metadata. |
| `assets/**` | Long max-age is acceptable only when deployment invalidates changed files. | CSS and JavaScript filenames are stable in this bundle, so deployments must purge or revalidate on release. |
| `pagefind/**` | Revalidate `pagefind-entry.json`; hashed Pagefind index files may use longer cache lifetimes. | The entry file points clients at the current generated search index. |

If the hosting platform cannot purge stable asset URLs reliably, use short max-age with ETag or last-modified revalidation for all files.

## Release Process

1. Update source files under `new/src/`, generators, layouts, or assets. Do not edit `current/`.
2. Run `cd new && npm run build`.
3. Run `cd new && npm run validate`.
4. Run `cd new && npm run qa:browser` for release-candidate browser coverage.
5. Run `cd new && npm run audit:a11y` for automated WCAG 2.2 AA evidence.
6. Run `cd new && npm run check:visual` when visual baseline review is required.
7. Run `cd new && npm run check:openapi:consumers` when OpenAPI downstream compatibility evidence is required.
8. Confirm repository safety with `git diff --check` and `git diff --name-only -- current/10.113.21.71/wapidoc`.
9. Review generated churn in `new/dist/`, `QA_BROWSER_REVIEW.md`, `ACCESSIBILITY_AUDIT.md`, `VISUAL_REGRESSION_REVIEW.md`, and `OPENAPI_CONSUMER_REVIEW.md` as applicable.
10. Publish `new/dist/` to the versioned static hosting path.
11. Purge or revalidate CDN/cache entries according to the cache policy above.
12. Record the released commit, path, validation commands, and known limitations in the release ticket.
