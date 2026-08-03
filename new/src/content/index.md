---
layout: "layouts/page.njk"
title: "Infoblox WAPI Documentation"
description: "Offline documentation, examples, and reference material for Infoblox WAPI 2.13.7."
section: "Home"
---
Infoblox WAPI is a REST-style web API for automating NIOS operations. Use this site to learn request basics, run safe examples, browse object and structure references, and explore the generated OpenAPI specification.

## Start here

<div class="link-card-grid">
  <a class="link-card" href="/getting-started/overview/">
    <strong>Learn the API model</strong>
    <span>Understand WAPI request structure, versions, object references, and common headers.</span>
  </a>
  <a class="link-card" href="/getting-started/authentication/">
    <strong>Make a safe first request</strong>
    <span>Configure authentication, runtime credentials, and a bounded read-only example.</span>
  </a>
  <a class="link-card" href="/getting-started/methods/">
    <strong>Use HTTP methods</strong>
    <span>Review GET, POST, PUT, DELETE, and function-call behavior.</span>
  </a>
  <a class="link-card" href="/workflows/networks/">
    <strong>Run task workflows</strong>
    <span>Follow guided examples for networks, DNS records, extensible attributes, and batch requests.</span>
  </a>
  <a class="link-card" href="/reference/objects/">
    <strong>Browse object reference</strong>
    <span>Find generated pages for all documented WAPI objects and fields.</span>
  </a>
  <a class="link-card" href="/reference/structs/">
    <strong>Trace structures</strong>
    <span>Browse categorized structures and see which object fields use them.</span>
  </a>
  <a class="link-card" href="/openapi/">
    <strong>Open the API Explorer</strong>
    <span>Inspect the generated OpenAPI file and use Swagger UI with direct or local proxy execution.</span>
  </a>
  <a class="link-card" href="/getting-started/errors/">
    <strong>Troubleshoot requests</strong>
    <span>Review status codes, response handling, transport limits, TLS, and proxy guidance.</span>
  </a>
</div>

## Common paths

| Goal | Start with |
| --- | --- |
| Learn request and response basics | [Overview](/getting-started/overview/) and [Data Formats](/getting-started/data-formats/) |
| Authenticate safely | [Authentication](/getting-started/authentication/) and [Transport and TLS](/getting-started/transport-and-tls/) |
| Query large collections | [Pagination, Filtering, and Sorting](/getting-started/pagination-filtering-sorting/) |
| Reuse object references | [Object References](/getting-started/object-references/) |
| Automate with Python or Go | [Python Libraries](/getting-started/python-libraries/) or [NIOS Go Client](/getting-started/nios-go-client/) |
| Find object fields and restrictions | [Object Index](/reference/objects/) and [Object Restrictions](/reference/restrictions/) |

## Example standards

All examples use placeholders and environment variables. Do not put credentials in scripts, source files, terminal history, or generated output.

Search works best when this documentation is served through a local static server rather than opened directly from `file://`. Use `npm run preview` from the `new/` directory for the most reliable local experience.
