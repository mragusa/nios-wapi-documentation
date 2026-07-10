# Modern Infoblox WAPI Documentation

This directory contains the Markdown source and committed offline HTML output for the modernized Infoblox WAPI documentation.

## Build

```bash
npm install
npm run build
```

The build writes static offline documentation to `new/dist/`.

## Preview

```bash
npm run preview
```

Open `http://localhost:8080/`.

## Validate

```bash
npm run validate
```

Validation checks generated internal links, basic HTML structure, accessibility smoke rules, and credential hygiene for the new documentation tree.

## Live Schema Validation

Live validation is read-only by default and requires environment variables. Do not write credentials into files or shell scripts.

```bash
export WAPI_HOST="10.113.21.71"
export WAPI_USERNAME="admin"
export WAPI_PASSWORD="<password>"
npm run live:validate:schema
```

The generated examples use placeholders and environment variables. TLS verification is the default; insecure TLS options appear only in troubleshooting notes.
