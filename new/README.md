# Modern Infoblox WAPI Documentation

This directory contains the Markdown source and committed offline HTML output for the modernized Infoblox WAPI documentation.

## Build

```bash
npm install
npm run build
```

The build writes static offline documentation to `new/dist/`.

## Preview

The generated bundle can be opened directly at `new/index.html` or `new/dist/index.html`. Search works best through a local static server because browsers commonly block Pagefind index loading from `file://` URLs.

```bash
npm run preview
```

Open `http://localhost:8080/`.

To preview the whole portable `new/` directory exactly as it can be copied elsewhere:

```bash
python3 -m http.server 8000 --directory new
```

Open `http://localhost:8000/`.

## Validate

```bash
npm run validate
```

Validation checks generated internal links, basic HTML structure, accessibility smoke rules, and credential hygiene for the new documentation tree.

## OpenAPI And Swagger UI

The build generates `src/openapi.json` and copies it to `dist/openapi.json`. The interactive Swagger UI viewer is available at `dist/openapi/index.html` and uses local assets copied into `dist/assets/swagger-ui/`.

```bash
npm run generate
npm run check:openapi
npm run build
```

Function calls preserve the documented WAPI `_function` query-parameter model. Function-specific details are included in the `x-wapi-functions` vendor extension instead of virtual paths that are not real API endpoints.

Swagger UI can be opened in the generated bundle, but browsers may block loading `openapi.json` from `file://`. For the most reliable offline preview, serve the portable directory locally:

```bash
python3 -m http.server 8000 --directory new
```

Open `http://localhost:8000/dist/openapi/`.

## Review Package

Use this package to present the modern framework to Product and Engineering.

Proof points for review:

- The legacy WAPI HTML under `../current/10.113.21.71/wapidoc/` remains unchanged.
- The generated object reference contains all 282 legacy object pages.
- Every generated object page includes an `Examples` section, operation-level example headings, and cURL, Bash, Python, and PowerShell tabs.
- Legacy object anchors, field anchors, required create fields, field metadata, supplemental pages, and struct/member headings are checked by `npm run validate`.
- The generated examples use environment variables for credentials and avoid writing secrets into source or generated output.
- Pagefind provides local client-side search when the bundle is served through a static server.
- `new/dist/` is committed so reviewers can inspect the output without rebuilding.

Intentional framework changes:

- The legacy Sphinx `search.html` page is replaced by Pagefind search.
- The legacy generated index and module index are replaced by the modern object index, navigation, and on-page table of contents.
- Unsafe legacy sample credentials and insecure `curl -k1` examples are sanitized or replaced with safer placeholder guidance.

Recommended pre-review commands:

```bash
npm run build
npm run validate
npm audit --audit-level high
git diff --check
git diff --name-only -- ../current/10.113.21.71/wapidoc
```

The final command should produce no output. That confirms the immutable legacy source tree was not changed.

## Live Schema Validation

Live validation is read-only by default and requires environment variables. Do not write credentials into files or shell scripts.

```bash
export WAPI_HOST="<nios-grid-hostname-or-ip>"
export WAPI_USERNAME="admin"
export WAPI_PASSWORD="<password>"
npm run live:validate:schema
```

The generated examples use placeholders and environment variables. TLS verification is the default; insecure TLS options appear only in troubleshooting notes.

For a lab appliance with a self-signed certificate, use the explicit troubleshooting flag instead of changing the script default:

```bash
WAPI_ALLOW_INSECURE_TLS=1 npm run live:validate:schema
```
