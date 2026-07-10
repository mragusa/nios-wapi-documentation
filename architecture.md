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
    scan-secrets.mjs
    live-validate-schema.mjs
  dist/
    index.html
    assets/
    pagefind/
```

## Markdown-To-HTML Processing Flow

1. Source Markdown and JSON data live under `new/src/`.
2. Generation scripts read `current/10.113.21.71/wapidoc/` as immutable source input.
3. Object metadata, field tables, restrictions, search-only fields, and existing descriptions are extracted into Markdown and JSON data.
4. Eleventy renders Markdown with layouts and reusable components into `new/dist/`.
5. Static assets are copied into `new/dist/assets/`.
6. Pagefind indexes `new/dist/` for offline search.
7. Validation scripts scan generated HTML, internal links, assets, and secrets.

## Templates And Reusable Components

- `base.njk`: HTML shell, metadata, header, sidebar, footer, scripts, and theme bootstrap.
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
- `main.js`: Navigation, mobile sidebar, TOC behavior, and progressive enhancement.

## Search Implementation

- Pagefind indexes generated static HTML after Eleventy builds `new/dist/`.
- Search runs entirely client-side and works offline from committed files.
- Search UI appears in the header/sidebar.
- Search results include title, excerpt, section URL, and content type.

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

## Build And Preview Workflow

```bash
cd new
npm install
npm run build
npm run preview
npm run validate
```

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
