# Documentation Modernization TODO

## Discovery

- [x] Review repository status and branch.
- [x] Inventory existing documentation structure.
- [x] Inspect representative object, guide, search, and sample pages.
- [x] Run read-only internal link and asset scan against current HTML.
- [x] Generate repeatable audit report from current HTML.

## Architecture

- [x] Select static documentation architecture.
- [x] Add Eleventy project under `new/`.
- [x] Add Markdown source structure.
- [x] Add reusable layouts and components.
- [x] Add local CSS and JavaScript asset structure.
- [x] Add build, preview, and validation commands.

## Content Migration

- [x] Convert core WAPI overview and method documentation.
- [x] Expand core WAPI parity for introduction, notation, backward compatibility, general syntax/options, naming, use flags, methods, data formats, XML, and error handling.
- [x] Add dedicated generated Methods and Data Formats guide pages.
- [x] Convert authentication, TLS, errors, pagination, filtering, sorting, and object-reference guides.
- [x] Convert supplemental documentation from `additional/`.
- [x] Generate enriched Markdown for all 282 object pages.
- [x] Generate navigation data and object index.
- [x] Preserve readable URLs and stable anchors.
- [x] Extract structured normal fields, search-only fields, and delete arguments from legacy object pages.
- [x] Preserve legacy object, field, function/action, glossary, struct, and supplemental reference anchors where generated pages link to them.
- [x] Add concise function-call guidance to all function-bearing object pages.
- [x] Reorder generated object pages to preserve legacy object-page TOC flow while retaining modern examples and usage guidance.

## Example Modernization

- [x] Define shared cURL example pattern.
- [x] Define shared Python `requests` example pattern.
- [x] Define shared Bash scripting example pattern.
- [x] Define shared PowerShell `Invoke-RestMethod` example pattern.
- [x] Add examples to all object pages.
- [x] Expand workflow pages with step-by-step cURL, Python, Bash, and PowerShell examples.
- [x] Add per-field examples for every legacy documented object field and delete argument.
- [x] Add representative success and error responses.
- [x] Add status-code and failure-scenario guidance.
- [x] Add security notes for credentials, TLS, and sensitive output.
- [x] Improve shared generated cURL, Python, Bash, PowerShell, function-call, and request-object examples with concise explanatory comments.

## UI And Theme Implementation

- [x] Add Infoblox-inspired design tokens.
- [x] Add responsive layout for desktop, tablet, and mobile.
- [x] Add dark mode based on system preference.
- [x] Add manual light/dark theme toggle.
- [x] Persist manual theme selection when practical.
- [x] Add accessible typography, contrast, focus states, and landmarks.

## Search And Interactivity

- [x] Add Pagefind search indexing.
- [x] Add searchable sidebar/header search UI.
- [x] Add persistent in-page table of contents.
- [x] Add legacy-style collapsible global navigation with all 282 WAPI objects.
- [x] Add language tabs for cURL, Python, Bash, and PowerShell.
- [x] Add copy-to-clipboard controls.
- [x] Add keyboard support for tabs and navigation controls.
- [x] Add `file://` search fallback messaging and local-server Pagefind loading from bundle-relative paths.
- [x] Make code examples readable without JavaScript by hiding inactive tabs only after JavaScript initializes.
- [x] Make applicable `H2` and `H3` headings directly clickable with accessible heading-link controls.
- [x] Keep the on-page TOC synchronized with actual rendered `H2` and `H3` headings.

## Testing

- [x] Run local build.
- [x] Run local preview smoke test.
- [x] Validate internal links and local assets.
- [x] Validate Markdown formatting.
- [x] Validate representative HTML output.
- [x] Run accessibility smoke checks.
- [x] Run JavaScript interaction smoke checks.
- [x] Run secret scan over source and generated output.
- [x] Validate direct filesystem entry points and nested page asset resolution.
- [x] Validate serving the portable `new/` directory with a simple local static server.
- [x] Add offline portability checks for root-relative URLs, external runtime links, hard-coded lab IPs, and broken same-page anchors.
- [x] Add and run object parity validation for all 282 legacy object pages.
- [x] Add and run function parity validation for 183 legacy function sections across 54 function-bearing object pages.
- [x] Add and run legacy H2 order and generated object-sidebar validation.
- [x] Add and run core guide parity validation for required anchors and behavior phrases.
- [x] Add and run supplemental page parity validation for migrated `additional/` pages.
- [x] Add and run struct/member parity validation for 1903 legacy struct/member headings and anchors.
- [x] Add and run unsafe example-pattern validation for credentials, insecure TLS flags, hard-coded lab hosts, incorrect object-reference operations, missing object language examples, missing object Examples/TOC structure, and incomplete workflow examples.
- [x] Add and run heading validation for one `H1`, valid heading hierarchy, duplicate IDs, direct `H2`/`H3` IDs, accessible heading links, and TOC targetability.
- [x] Add and run code-block validation for supported fence languages, rendered language classes, local-only syntax highlighting assets, and Python library page coverage.
- [x] Run `npm audit --audit-level high` with 0 vulnerabilities.
- [x] Run `git diff --check` with no whitespace errors.
- [x] Run live read-only schema validation with environment variables.

## Documentation

- [x] Add `new/README.md` with build, preview, and validation commands.
- [x] Document content conventions and example standards.
- [x] Document live validation safety model.
- [x] Document direct-file fallback behavior and portable local-server preview.
- [x] Document review-package proof points and intentional framework changes for Product and Engineering review.
- [x] Keep `changelog.md` current.
- [x] Add generated Python library guidance for `infoblox-client` and `ibx-sdk` with source links and conservative support wording.
- [x] Document heading anchor rules, TOC synchronization, syntax highlighting, and Python library architecture in `architecture.md`.

## OpenAPI And Swagger UI

- [x] Select and document OpenAPI 3.1.0 as the target specification version.
- [x] Add a deterministic OpenAPI generator instead of manually maintaining `openapi.json`.
- [x] Generate `openapi.json` from legacy documentation and normalized object metadata.
- [x] Model collection GET, create POST, reference GET, reference PUT, and reference DELETE operations only where documented.
- [x] Model `POST /request` for request-object body workflows.
- [x] Model documented function calls using `_function` query parameters and standard WAPI paths.
- [x] Add `x-wapi-functions` metadata for function-specific inputs, outputs, restrictions, and examples.
- [x] Generate reusable object, create, update, response, function input, function output, object reference, paging, and error schemas.
- [x] Add reusable parameters for return fields, paging, schema options, inheritance options, return type, object reference, and `_function`.
- [x] Add reusable responses for success, create, object-reference returns, errors, unauthorized, forbidden, not found, and server errors.
- [x] Add local Swagger UI assets with no CDN dependency.
- [x] Add a Swagger UI viewer page linked from the main navigation.
- [x] Add file/server preview guidance for Swagger UI and `openapi.json`.
- [x] Confirm the direct-browser OpenAPI execution failure is caused by missing CORS allow headers on the API preflight response, separate from self-signed TLS and authentication.
- [x] Add a local same-origin docs/proxy helper for interactive OpenAPI execution when API server CORS cannot be configured.
- [x] Add explorer execution settings for API URL, API version, timeout, direct/proxy mode, proxy status, and proxy-only upstream TLS verification bypass.
- [x] Add visible OpenAPI execution result panels for HTTP status, response headers, response body, request metadata, proxy status, TLS status, generated cURL, and classified errors.
- [x] Add proxy security controls for localhost binding, explicit upstream host allowlisting, protocol validation, credentials-in-URL rejection, cookie stripping, sensitive-value redaction, timeouts, request/response size limits, and explicit TLS-bypass gating.
- [x] Add automated proxy checks for success, 4xx, 5xx, empty responses, invalid JSON, OPTIONS handling, disallowed targets, URL credential rejection, timeout behavior, TLS-bypass gating, and credential redaction.
- [x] Add OpenAPI validation tooling and custom invariant checks.
- [x] Validate `openapi.json` syntax, OpenAPI version, `$ref` resolution, unique operation IDs, local-only assets, no credentials, and expected object/function coverage.
- [x] Regenerate committed offline output in `new/dist/`.
- [x] Update `new/README.md`, `architecture.md`, `plan.md`, `todo.md`, and `changelog.md`.

## UI/UX Review And Theme Consistency

- [x] Review the main documentation layout, sidebar navigation, page-level TOC, theme variables, responsive behavior, and OpenAPI Explorer integration.
- [x] Identify template structure as the source of the Methods/Objects versus OpenAPI Explorer/Structs navigation mismatch.
- [x] Convert OpenAPI Explorer and Structs to the same native collapsible navigation pattern used by Methods and Objects.
- [x] Normalize primary sidebar section headings, disclosure markers, indentation, hover states, active-page indicators, focus states, borders, and label wrapping.
- [x] Add shared light/dark tokens for input surfaces, placeholders, disabled controls, focus rings, and status colors.
- [x] Improve scoped Swagger UI overrides for endpoint panels, method badges, inputs, selects, textareas, buttons, tabs, request and response sections, code blocks, authorization dialogs, validation errors, and disabled states.
- [x] Preserve offline behavior by using only local Swagger UI assets and local CSS overrides.
- [x] Extend HTML smoke checks to enforce collapsible Methods, OpenAPI Explorer, Objects, and Structs navigation.
- [x] Update `architecture.md`, `plan.md`, `todo.md`, and `changelog.md` with UI, theme, accessibility, and responsive changes.

## Git Review

- [x] Confirm `current/10.113.21.71/wapidoc/` is unchanged.
- [x] Confirm `git diff --name-only -- current/10.113.21.71/wapidoc` has no output.
- [x] Review status and untracked files.
- [x] Review diffs before any requested commit.
- [x] Ensure no credentials, caches, logs, or temporary files are staged.

## Final Validation

- [x] `new/dist/` exists and is committed as offline output if commits are requested.
- [x] Full validation command passes.
- [x] Final diff and status are reviewed.
- [x] Original documentation remains unchanged.
