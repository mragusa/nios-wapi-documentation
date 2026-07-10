---
layout: "layouts/object.njk"
title: "grid:cloudapi:tenant : Grid Cloud API Tenant object."
objectName: "grid:cloudapi:tenant"
objectTitle: "Grid Cloud API Tenant object"
description: "A Tenant object represents an abstract administrative concept in Cloud Management Platforms, which encompasses all network elements such as networks, zones, VMs, IP addresses (fixed and floating), network views, default DNS view, and all related extensive attributes."
sourcePath: "current/10.113.21.71/wapidoc/objects/grid.cloudapi.tenant.html"
permalink: "/reference/objects/grid-cloudapi-tenant/index.html"
---

## Purpose

A Tenant object represents an abstract administrative concept in Cloud Management Platforms, which encompasses all network elements such as networks, zones, VMs, IP addresses (fixed and floating), network views, default DNS view, and all related extensive attributes.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/grid:cloudapi:tenant` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/grid:cloudapi:tenant` | Not supported for this object. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Not supported for this object. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

This object has no required create fields documented in the source reference, or creation is not supported.

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-146-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-146-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-146-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-146-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-146-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-146-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-146-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-146-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-146-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-146-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:cloudapi:tenant?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-146-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-146-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/grid:cloudapi:tenant"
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
<div id="tabs-146-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-146-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:cloudapi:tenant?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-146-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-146-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/grid:cloudapi:tenant?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "grid:cloudapi:tenant/<object-reference>",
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

<section id="grid-cloudapi-tenant-grid-cloud-api-tenant-object">

<p>A Tenant object represents an abstract administrative concept in Cloud
Management Platforms, which encompasses all network elements such as networks,
zones, VMs, IP addresses (fixed and floating), network views, default DNS view,
and all related extensive attributes.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to grid:cloudapi:tenant are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a Grid Cloud API Tenant object reference has the following
components:</p>
<blockquote><ul>
<li><p>ID of the Grid Cloud API Tenant</p></li>
<li><p>Name of the Grid Cloud API Tenant</p></li>
</ul>
</blockquote>
<p>Example: grid:cloudapi:tenant/ZGldHdvcmtfdmlldyQxMTk:tenant1</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Global search (searches via <a href="#legacy-link-">the search object</a>)</p></li>
<li><p>Scheduling</p></li>
<li><p>CSV export</p></li>
</ul>
</section>
<section id="fields">
<h2>Fields</h2>
<p>These fields are actual members of the object;
thus, they can be requested by using _return_fields,
if the fields are readable.</p>
<p>The basic version of the object contains the field(s): <strong>comment, id, name</strong>.</p>
<section id="cloud-info">
<h3>cloud_info</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:tenant.cloud_info">
cloud_info</dt>
<dd></dd></dl>

<p>Structure containing all cloud API related information for this object.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Cloud Information</a> struct.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The cloud_info cannot be updated.</p>
<p>cloud_info cannot be written.</p>
</section>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:tenant.comment">
comment</dt>
<dd></dd></dl>

<p>Comment for the Grid Cloud API Tenant object; maximum 256 characters.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The comment is part of the base object.</p>
</section>
<section id="created-ts">
<h3>created_ts</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:tenant.created_ts">
created_ts</dt>
<dd></dd></dl>

<p>The timestamp when the tenant was first created in the system.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The created_ts cannot be updated.</p>
<p>created_ts cannot be written.</p>
</section>
<section id="id">
<h3>id</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:tenant.id">
id</dt>
<dd></dd></dl>

<p>Unique ID associated with the tenant. This is set only when the tenant
is first created.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The id is part of the base object.</p>
<p>The id cannot be updated.</p>
<p>id cannot be written.</p>
</section>
<section id="last-event-ts">
<h3>last_event_ts</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:tenant.last_event_ts">
last_event_ts</dt>
<dd></dd></dl>

<p>The timestamp when the last event associated with the tenant happened.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The last_event_ts cannot be updated.</p>
<p>last_event_ts cannot be written.</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:tenant.name">
name</dt>
<dd></dd></dl>

<p>Name of the tenant.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The name is part of the base object.</p>
</section>
<section id="network-count">
<h3>network_count</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:tenant.network_count">
network_count</dt>
<dd></dd></dl>

<p>Number of Networks associated with the tenant.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The network_count cannot be updated.</p>
<p>network_count cannot be written.</p>
</section>
<section id="vm-count">
<h3>vm_count</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:tenant.vm_count">
vm_count</dt>
<dd></dd></dl>

<p>Number of VMs associated with the tenant.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The vm_count cannot be updated.</p>
<p>vm_count cannot be written.</p>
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
<tr class="row-even"><td><p>cloud_info</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>created_ts</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>last_event_ts</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>network_count</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>vm_count</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
</section>
