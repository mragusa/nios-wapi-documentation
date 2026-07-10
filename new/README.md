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
