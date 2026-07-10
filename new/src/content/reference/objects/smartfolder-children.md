---
layout: "layouts/object.njk"
title: "smartfolder:children : Smart Folder children object."
objectName: "smartfolder:children"
objectTitle: "Smart Folder children object"
description: "The Smart Folder children object is used to read the objects that are associated with either a Smart Folder (global or personal) or a set of queries that users can make without saving a Smart Folder object on the appliance."
sourcePath: "current/10.113.21.71/wapidoc/objects/smartfolder.children.html"
permalink: "/reference/objects/smartfolder-children/index.html"
---

## Purpose

The Smart Folder children object is used to read the objects that are associated with either a Smart Folder (global or personal) or a set of queries that users can make without saving a Smart Folder object on the appliance.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/smartfolder:children` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/smartfolder:children` | Not supported for this object. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Not supported for this object. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Not supported for this object. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

This object has no required create fields documented in the source reference, or creation is not supported.

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-397-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-397-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-397-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-397-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-397-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-397-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-397-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-397-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-397-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-397-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/smartfolder:children?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-397-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-397-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/smartfolder:children"
params = {"_return_fields+": "comment", "_max_results": 25}

response = requests.get(
    url,
    params=params,
    auth=(username, password),
    headers={"Accept": "application/json"},
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-397-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-397-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/smartfolder:children?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-397-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-397-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/smartfolder:children?_return_fields%2B=comment&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' }
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
</div>

## Create Example

This object is documented as not supporting create operations in the current WAPI reference. Use the read/search example to inspect existing objects.

## Success Response

Successful GET searches return a JSON list. Successful POST, PUT, and DELETE operations commonly return an object reference string unless return-field options request an object.

```json
[
  {
    "_ref": "smartfolder:children/<object-reference>",
    "comment": "Example object returned by WAPI"
  }
]
```

## Error Guidance

| Status | Common Cause | Action |
|---|---|---|
| 400 | Invalid field, invalid search modifier, malformed JSON, or unsupported operation. | Check field names, required fields, and object restrictions. |
| 401 | Missing or incorrect credentials. | Verify authentication variables and account status. |
| 403 | User lacks permission for this object or operation. | Review WAPI user permissions. |
| 404 | Object reference was not found. | Search again and use the returned `_ref`. |
| 500 | Appliance-side failure. | Retry if safe and collect the returned error body for troubleshooting. |

## Pagination, Filtering, And Return Fields

Use `_return_fields` to restrict fields, `_return_fields+` to add fields, `_max_results` to limit results, and `_paging=1&_return_as_object=1` for large result sets.

## Object Reference Handling

Object references are installation-specific. Search first, store the returned `_ref`, and use that value for read, update, or delete operations.

## Migrated Reference

<section id="smartfolder-children-smart-folder-children-object">

<p>The Smart Folder children object is used to read the objects that are
associated with either a Smart Folder (global or personal) or a set of
queries that users can make without saving a Smart Folder object on the
appliance.</p>
<p>The Smart Folder children object can be used for both “filtering” and
“grouping” the results of Smart Folder associated objects.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to smartfolder:children are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the Smart Folder object reference has the following
components:</p>
<blockquote><ul>
<li><p>The ‘children’ string</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>smartfolder:children/
ZG5zLm9wdGlvbl9kZWZpbml0aW9uJGluZm8uLmZhbHNlLjI1Mg:children</p>
</dd>
</dl>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Modify (update)</p></li>
<li><p>Read by object reference</p></li>
<li><p>Global search (searches via <a href="#legacy-link-">the search object</a>)</p></li>
<li><p>Scheduling</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>
</section>
<section id="fields">
<h2>Fields</h2>
<p>These fields are actual members of the object;
thus, they can be requested by using _return_fields,
if the fields are readable.</p>
<p>The basic version of the object contains the field(s): <strong>resource, value, value_type</strong>.</p>
<section id="resource">
<h3>resource</h3>
<dl class="wapi attribute">
<dt id="smartfolder:children.resource">
resource</dt>
<dd></dd></dl>

<p>The object retuned by the Smart Folder query.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The resource is part of the base object.</p>
<p>The resource cannot be updated.</p>
<p>resource cannot be written.</p>
</section>
<section id="value">
<h3>value</h3>
<dl class="wapi attribute">
<dt id="smartfolder:children.value">
value</dt>
<dd></dd></dl>

<p>The value returned by the Smart Folder query.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Smart Folder query item value structure</a> struct.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The value is part of the base object.</p>
<p>The value cannot be updated.</p>
<p>value cannot be written.</p>
</section>
<section id="value-type">
<h3>value_type</h3>
<dl class="wapi attribute">
<dt id="smartfolder:children.value_type">
value_type</dt>
<dd></dd></dl>

<p>The type of the returned value.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>BOOLEAN</p></li>
<li><p>DATE</p></li>
<li><p>EMAIL</p></li>
<li><p>ENUM</p></li>
<li><p>INTEGER</p></li>
<li><p>OBJTYPE</p></li>
<li><p>STRING</p></li>
<li><p>URL</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The value_type is part of the base object.</p>
<p>The value_type cannot be updated.</p>
<p>value_type cannot be written.</p>
</section>
</section>
<section id="search-only-fields">
<h2>Search-only Fields</h2>
<p>These fields are used only for searching. They are not actual members of the object and therefore the server does not return these fields with this name unless they are nested return fields.</p>
<section id="group-by-values">
<h3>group_by_values</h3>
<dl class="wapi attribute">
<dt id="smartfolder:children.group_by_values">
group_by_values</dt>
<dd></dd></dl>

<p>The Smart Folder query values groupping information.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Smart Folder group by value structure</a> struct array.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>group_by_values is a search-only field.</p>
</section>
<section id="group-bys">
<h3>group_bys</h3>
<dl class="wapi attribute">
<dt id="smartfolder:children.group_bys">
group_bys</dt>
<dd></dd></dl>

<p>The Smart Folder query groupping information.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Smart Folder group by structure</a> struct array.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>group_bys is a search-only field.</p>
</section>
<section id="query-items">
<h3>query_items</h3>
<dl class="wapi attribute">
<dt id="smartfolder:children.query_items">
query_items</dt>
<dd></dd></dl>

<p>The Smart Folder query parameters.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Smart Folder query item structure</a> struct array.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>query_items is a search-only field.</p>
</section>
<section id="smart-folder">
<h3>smart_folder</h3>
<dl class="wapi attribute">
<dt id="smartfolder:children.smart_folder">
smart_folder</dt>
<dd></dd></dl>

<p>The reference to a global or a personal Smart Folder.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>smart_folder is a search-only field.</p>
</section>
</section>
<section id="fields-list">
<h2>Fields List</h2>
<table class="docutils align-default">
<colgroup>
<col />
<col />
<col />
<col />
<col />
<col />
</colgroup>
<thead>
<tr class="row-odd"><th class="head"><p>Field</p></th>
<th class="head"><p>Type</p></th>
<th class="head"><p>Req</p></th>
<th class="head"><p>R/O</p></th>
<th class="head"><p>Base</p></th>
<th class="head"><p>Search</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even"><td><p>resource</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>value</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>value_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
<section id="search-only-fields-list">
<h2>Search-only Fields List</h2>
<table class="docutils align-default">
<colgroup>
<col />
<col />
<col />
</colgroup>
<thead>
<tr class="row-odd"><th class="head"><p>Field</p></th>
<th class="head"><p>Type</p></th>
<th class="head"><p>Search</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even"><td><p>group_by_values</p></td>
<td><p>[struct]</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>group_bys</p></td>
<td><p>[struct]</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>query_items</p></td>
<td><p>[struct]</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>smart_folder</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
</section>
