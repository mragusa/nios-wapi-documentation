# Changelog

## Unreleased

- Planned a Markdown-first, Eleventy-based static documentation architecture under `new/`.
- Planned committed offline HTML output in `new/dist/`.
- Planned enriched documentation for all 282 existing WAPI object pages.
- Planned local search, responsive navigation, code tabs, copy buttons, and light/dark themes.
- Planned validation for builds, links, assets, Markdown, HTML, accessibility, JavaScript interactions, secrets, and unchanged original docs.
- Recorded that live appliance validation is available but credentials must be supplied only via environment variables and never written to files.
- Added an Eleventy static documentation build under `new/`.
- Added generated Markdown source for all 282 WAPI object pages.
- Added migrated supplemental reference pages and modern getting-started/workflow guides.
- Added Infoblox-inspired local CSS, responsive navigation, manual/system theme support, copy buttons, code language tabs, and Pagefind search.
- Generated committed offline output under `new/dist/`.
- Added validation scripts for Markdown linting, internal links, HTML smoke checks, accessibility smoke checks, and secret scanning.
- Sanitized migrated legacy examples to replace real-looking credentials, host addresses, and default insecure TLS flags with placeholders and safer guidance.
- Made generated HTML portable for direct filesystem use, copied directories, and static-server subpaths by rewriting local links and assets to page-relative URLs.
- Added a top-level `new/index.html` launcher and documented portable preview with `python3 -m http.server --directory new`.
- Updated search loading to use bundle-relative Pagefind assets, with a clear `file://` fallback because browsers block local Pagefind index loading.
- Improved no-JavaScript behavior so code examples remain visible and mobile navigation remains accessible.
- Added offline portability validation for generated links, assets, dynamic imports, same-page anchors, external runtime URLs, and hard-coded lab IPs.
- Expanded object-page generation to structure all documented normal fields, search-only fields, and delete arguments with stable anchors, legacy aliases, summaries, details, and per-field examples.
- Corrected generated endpoint semantics so collection and object-reference operations reflect legacy restrictions, including request/search-only/read-only behavior.
- Preserved legacy deep links for object function/action anchors, glossary anchors, struct anchors, extensible-attribute reference anchors, and overview aliases used by migrated content.
- Added object parity validation for all 282 legacy object pages and included it in `npm run validate`.
- Updated object-page typography, scrollable field tables, field detail cards, and full-page table of contents handling for large object pages.
- Expanded core WAPI guide parity for introduction, notation, transport/authentication, backward compatibility, general syntax/options, naming, object references, function calls, extensible attributes, use flags, data formats, XML, errors, and GET/POST/PUT/DELETE semantics.
- Added generated Methods and Data Formats getting-started pages and linked them from the site navigation.
- Added core, supplemental, struct, and example-pattern parity checks to `npm run validate`.
- Expanded object parity validation to check required fields, field metadata text, duplicate IDs, legacy body anchors, and operation restrictions across all 282 object pages.
- Preserved meaningful legacy object-page anchors in generated pages, including module/object aliases, object-reference aliases, search-only/delete aliases, short field-section IDs, target aliases, and WAPI definition aliases.
- Fixed migrated-content sanitization so credential contexts are redacted without replacing the product/company name `Infoblox` in technical text or anchors.
- Regenerated committed offline output and Pagefind search assets after parity updates.
- Added visible Overview introduction-topic links and visible TOC headings for Object Reference, Data Formats, and Error Handling while preserving legacy anchors.
- Restored multi-language examples for non-standard object pages, including request-object POST, function-call-only objects, and `deleted_objects` retrieval through `db_objects`.
- Strengthened example validation so every generated object page must include cURL, Python, Bash, and PowerShell example tabs.
- Added object-page Examples and on-page TOC guardrails to validation so review builds fail if generated object pages lose visible example headings or TOC containers.
- Added review-package guidance to `new/README.md` for Product and Engineering presentation, including proof points, intentional framework changes, and pre-review commands.
