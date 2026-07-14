# Documentation Architecture

## Source And Output Directory Structure

```text
new/
  README.md
  package.json
  package-lock.json
  eleventy.config.mjs
  src/
    content/
      index.md
      getting-started/
        methods.md
        data-formats.md
      workflows/
      reference/
        objects/
        structs/
        glossary.md
        restrictions.md
    data/
      nav.json
      objects.json
      status-codes.json
    includes/
      layouts/
      components/
    assets/
      css/
      js/
      img/
  scripts/
    audit-current-docs.mjs
    generate-content.mjs
    validate-links.mjs
    check-core-parity.mjs
    check-additional-parity.mjs
    check-struct-parity.mjs
    check-object-parity.mjs
    check-example-patterns.mjs
    scan-secrets.mjs
    live-validate-schema.mjs
  dist/
    index.html
    assets/
    pagefind/
  index.html
```

## Markdown-To-HTML Processing Flow

1. Source Markdown and JSON data live under `new/src/`.
2. Generation scripts read `current/10.113.21.71/wapidoc/` as immutable source input.
3. Static guide bodies and object metadata are generated from `new/scripts/generate-content.mjs`, while legacy object metadata, endpoint support, restrictions, normal fields, search-only fields, delete arguments, legacy anchors, and existing descriptions are extracted into Markdown and JSON data.
4. Eleventy renders Markdown with layouts and reusable components into `new/dist/`.
5. Static assets are copied into `new/dist/assets/`.
6. An Eleventy transform rewrites local root-relative links and assets to page-relative paths for portable offline use.
7. Pagefind indexes `new/dist/` for offline search when served through HTTP.
8. Validation scripts scan generated HTML, internal links, assets, same-page anchors, offline portability, content parity, example safety, and secrets.

## Templates And Reusable Components

- `base.njk`: HTML shell, metadata, header, sidebar, footer, scripts, and theme bootstrap.
- `new/index.html`: Portable launcher that sends direct filesystem and `--directory new` users to `dist/index.html`.
- `page.njk`: General guide layout.
- `endpoint.njk`: Endpoint/workflow layout with method, path, auth, parameters, examples, responses, and related links.
- `object.njk`: Object reference layout with generated object metadata, CRUD guidance, examples, and field tables.
- `code-tabs.njk`: Accessible language tabs for cURL, Python, Bash, and PowerShell examples.
- `parameter-table.njk`: Standard required/optional parameter table.
- `response-example.njk`: Success and error response examples.
- `callout.njk`: Notes, warnings, security notes, and troubleshooting sections.

## CSS And JavaScript Organization

- `tokens.css`: Color, spacing, typography, border, shadow, and code-block tokens.
- `theme.css`: Light/dark theme rules, system preference defaults, and manual override behavior.
- `docs.css`: Layout, navigation, cards, tables, tabs, buttons, code blocks, and responsive rules.
- `theme.js`: Manual theme toggle and persistence.
- `tabs.js`: Keyboard-accessible language tabs and language preference persistence.
- `copy-code.js`: Copy buttons for code blocks.
- `search.js`: Pagefind search integration.
- `check-offline.mjs`: Generated-output portability checks for local links, runtime assets, dynamic imports, and hard-coded lab paths.
- `check-core-parity.mjs`: Verifies required core-guide anchors, visible TOC headings, introduction topic links, and behavior phrases against legacy WAPI semantics.
- `check-additional-parity.mjs`: Verifies migrated supplemental pages from legacy `additional/` content.
- `check-struct-parity.mjs`: Verifies generated struct/member headings and legacy anchors.
- `check-object-parity.mjs`: Compares all generated object pages with legacy object pages for required fields, field anchors, field examples, legacy aliases, duplicate IDs, metadata text, endpoint restrictions, relative H2 order, function sections, function inputs/outputs, and function TOC targetability.
- `check-example-patterns.mjs`: Rejects legacy credentials, unsafe `curl -k1` usage, hard-coded lab hosts, collection-targeted PUT/DELETE examples, object pages missing cURL, Python, Bash, or PowerShell examples, and workflow pages missing step headings or required language tabs.
- `main.js`: Navigation, mobile sidebar, TOC behavior, including heading IDs and legacy enclosing-section IDs, and progressive enhancement.
- `base.njk`: Global navigation mirrors the legacy high-level TOC and uses native collapsible sections, including a generated list of all 282 WAPI object pages.

## Parity Validation Coverage

- `npm run validate` includes Markdown, link, HTML, offline, core parity, supplemental parity, struct parity, object parity, example-pattern, accessibility, and secret checks.
- Core parity currently validates 28 required anchors and behavior phrases, plus visible headings for legacy introduction topics and the Overview topic-link table.
- Supplemental parity validates 5 generated pages derived from legacy `additional/` HTML.
- Struct parity validates 1903 struct/member headings and anchors.
- Object parity validates all 282 object pages and expects meaningful legacy body anchors and relative H2 order to remain available in generated output, including 183 function sections across 54 function-bearing object pages.
- HTML smoke validation checks that the generated sidebar includes the collapsible Objects navigation and all 282 object links.
- Example validation requires every generated object page to include at least one object-level code-tab group covering cURL, Python, Bash, and PowerShell, including non-CRUD and function-only objects, plus a visible `Examples` heading, at least one visible operation example heading, and an on-page TOC container.
- Workflow validation requires each generated workflow page to include step headings and cURL, Python, Bash, and PowerShell tabs; request-body workflows must use POST `/request`, and extensible-attribute workflows must include search, `extattrs+`, and `extattrs-` examples.
- `generate-content.mjs` preserves legacy object/module aliases, object-reference aliases, search-only/delete section aliases, short field-section anchors, target aliases, function/action anchors, and full WAPI definition aliases while ordering generated object pages around the legacy object-page TOC flow.
- The sanitizer only replaces credential contexts and test passwords; it must not replace product/company names in technical prose or anchors.

## Search Implementation

- Pagefind indexes generated static HTML after Eleventy builds `new/dist/`.
- Search runs entirely client-side from committed files when served through a local static server.
- Direct `file://` mode displays a search fallback because browsers commonly block Pagefind index and WebAssembly loading from filesystem URLs.
- Search UI appears in the header/sidebar.
- Search results include title, excerpt, section URL, and content type.
- Search result links are normalized by `search.js` relative to the copied bundle location.

## Theme Implementation

- Default theme follows `prefers-color-scheme`.
- Manual toggle writes `light`, `dark`, or `system` to `localStorage`.
- CSS variables define all colors and are switched by `data-theme` on the document root.
- Theme script runs early to avoid flashing the wrong theme where practical.

## Code-Example Tab Structure

- Each example group renders as an ARIA `tablist`.
- Supported tabs are cURL, Python, Bash, and PowerShell.
- Arrow keys move between tabs.
- Selected language preference is stored in `localStorage` and applied across pages.
- Code blocks remain visible and readable if JavaScript is disabled.
- Inactive panels are hidden only after JavaScript initializes so all examples remain visible in no-JavaScript mode.

## Build And Preview Workflow

```bash
cd new
npm install
npm run build
npm run preview
npm run preview:portable
npm run validate
```

`npm run preview` serves `new/dist/` as the web root. `npm run preview:portable` serves the whole `new/` directory, matching the copied-directory launch mode. The generated docs can also be opened directly with `file://.../new/index.html` or `file://.../new/dist/index.html`; search requires HTTP serving.

## Dependency Choices And Rationale

- Eleventy: local static generation, simple Markdown pipeline, no hosted service.
- Markdown-it plugins: heading anchors, containers, attributes, and table support.
- PrismJS: syntax highlighting for JSON, shell, Python, and PowerShell.
- Pagefind: static offline search index.
- markdownlint-cli2: source Markdown consistency.
- html-validate: generated HTML quality checks.
- pa11y or Playwright-based smoke tests: accessibility and JavaScript interaction checks.

## Live Validation Workflow

- Live validation scripts require `WAPI_HOST`, `WAPI_USERNAME`, and `WAPI_PASSWORD` environment variables.
- Scripts must never print credentials.
- Default live validation is read-only: version, schema root, object schema, and safe GET examples.
- Write validation requires explicit flags and must create temporary test objects with cleanup.
