---
layout: "layouts/object.njk"
title: "grid:cloudapi : Grid Cloud API object."
objectName: "grid:cloudapi"
objectTitle: "Grid Cloud API object"
description: "This object represents the Cloud Grid."
sourcePath: "current/10.113.21.71/wapidoc/objects/grid.cloudapi.html"
permalink: "/reference/objects/grid-cloudapi/index.html"
---

## Purpose

This object represents the Cloud Grid.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/grid:cloudapi` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/grid:cloudapi` | Not supported for this object. |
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
<button id="tabs-145-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-145-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-145-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-145-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-145-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-145-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-145-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-145-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-145-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-145-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:cloudapi?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-145-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-145-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/grid:cloudapi"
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
<div id="tabs-145-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-145-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:cloudapi?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-145-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-145-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/grid:cloudapi?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "grid:cloudapi/<object-reference>",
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

<section id="grid-cloudapi-grid-cloud-api-object">

<p>This object represents the Cloud Grid.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to grid:cloudapi are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a Grid Cloud API object reference has the following
components:</p>
<blockquote><ul>
<li><p>The ‘grid’ string</p></li>
</ul>
</blockquote>
<p>Example: grid:cloudapi/ZGldHdvcmtfdmlldyQxMTk:grid</p>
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
<p>The object cannot be managed on Cloud Platform members.</p>
</section>
<section id="fields">
<h2>Fields</h2>
<p>These fields are actual members of the object;
thus, they can be requested by using _return_fields,
if the fields are readable.</p>
<p>The basic version of the object contains the field(s): <strong>allow_api_admins, allowed_api_admins, enable_recycle_bin</strong>.</p>
<section id="allow-api-admins">
<h3>allow_api_admins</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi.allow_api_admins">
allow_api_admins</dt>
<dd></dd></dl>

<p>Defines administrators who can perform cloud API requests on the Grid
Master. The valid value is NONE (no administrator), ALL (all
administrators), or LIST (administrators on the ACL).</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>ALL</p></li>
<li><p>LIST</p></li>
<li><p>NONE</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The allow_api_admins is part of the base object.</p>
</section>
<section id="allowed-api-admins">
<h3>allowed_api_admins</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi.allowed_api_admins">
allowed_api_admins</dt>
<dd></dd></dl>

<p>The list of administrators who can perform cloud API requests on the
Cloud Platform Appliance.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Cloud user</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The allowed_api_admins is part of the base object.</p>
</section>
<section id="enable-recycle-bin">
<h3>enable_recycle_bin</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi.enable_recycle_bin">
enable_recycle_bin</dt>
<dd></dd></dl>

<p>Determines whether the recycle bin for deleted cloud objects is enabled
or not on the Grid Master.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The enable_recycle_bin is part of the base object.</p>
</section>
<section id="gateway-config">
<h3>gateway_config</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi.gateway_config">
gateway_config</dt>
<dd></dd></dl>

<p>Structure containing all the information related to Gateway
configuration for the Grid Master</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Gateway config</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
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
<tr class="row-even"><td><p>allow_api_admins</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>allowed_api_admins</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_recycle_bin</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>gateway_config</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
</section>
