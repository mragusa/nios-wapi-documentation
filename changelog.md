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
