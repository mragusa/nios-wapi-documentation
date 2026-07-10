---
layout: "layouts/object.njk"
title: "grid:filedistribution : Grid file distribution object."
objectName: "grid:filedistribution"
objectTitle: "Grid file distribution object"
description: "The Grid file distribution object represents the file distribution storage limit configuration and global file distribution statistics."
sourcePath: "current/10.113.21.71/wapidoc/objects/grid.filedistribution.html"
permalink: "/reference/objects/grid-filedistribution/index.html"
---

## Purpose

The Grid file distribution object represents the file distribution storage limit configuration and global file distribution statistics.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/grid:filedistribution` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/grid:filedistribution` | Not supported for this object. |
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
<button id="tabs-152-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-152-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-152-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-152-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-152-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-152-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-152-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-152-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-152-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-152-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:filedistribution?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-152-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-152-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/grid:filedistribution"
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
<div id="tabs-152-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-152-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:filedistribution?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-152-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-152-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/grid:filedistribution?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "grid:filedistribution/<object-reference>",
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

<section id="grid-filedistribution-grid-file-distribution-object">

<p>The Grid file distribution object represents the file distribution storage
limit configuration and global file distribution statistics.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to grid:filedistribution are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the Grid file distribution object reference has the
following components:</p>
<blockquote><ul>
<li><p>The name of the Grid</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>grid:filedistribution/
ZG5zLm9wdGlvbl9kZWZpbml0aW9uJGluZm8uLmZhbHNlLjI1Mg:Infoblox</p>
</dd>
</dl>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>
</section>
<section id="fields">
<h2>Fields</h2>
<p>These fields are actual members of the object;
thus, they can be requested by using _return_fields,
if the fields are readable.</p>
<p>The basic version of the object contains the field(s): <strong>allow_uploads, current_usage, global_status, name, storage_limit</strong>.</p>
<section id="allow-uploads">
<h3>allow_uploads</h3>
<dl class="wapi attribute">
<dt id="grid:filedistribution.allow_uploads">
allow_uploads</dt>
<dd></dd></dl>

<p>Determines whether the uploads to Grid members are allowed.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The allow_uploads is part of the base object.</p>
</section>
<section id="backup-storage">
<h3>backup_storage</h3>
<dl class="wapi attribute">
<dt id="grid:filedistribution.backup_storage">
backup_storage</dt>
<dd></dd></dl>

<p>Determines whether to include distributed files in the backup.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="current-usage">
<h3>current_usage</h3>
<dl class="wapi attribute">
<dt id="grid:filedistribution.current_usage">
current_usage</dt>
<dd></dd></dl>

<p>The value is the percentage of the allocated TFTP storage space that
is used, expressed in tenth of a percent. Valid values are
from 0 to 1000.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The current_usage is part of the base object.</p>
<p>The current_usage cannot be updated.</p>
<p>current_usage cannot be written.</p>
</section>
<section id="enable-anonymous-ftp">
<h3>enable_anonymous_ftp</h3>
<dl class="wapi attribute">
<dt id="grid:filedistribution.enable_anonymous_ftp">
enable_anonymous_ftp</dt>
<dd></dd></dl>

<p>Determines whether the FTP anonymous login is enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="global-status">
<h3>global_status</h3>
<dl class="wapi attribute">
<dt id="grid:filedistribution.global_status">
global_status</dt>
<dd></dd></dl>

<p>The Grid file distribution global status.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>FAILED</p></li>
<li><p>INACTIVE</p></li>
<li><p>UNKNOWN</p></li>
<li><p>WARNING</p></li>
<li><p>WORKING</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The global_status is part of the base object.</p>
<p>The global_status cannot be updated.</p>
<p>global_status cannot be written.</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="grid:filedistribution.name">
name</dt>
<dd></dd></dl>

<p>The Grid name.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The name is part of the base object.</p>
<p>The name cannot be updated.</p>
<p>name cannot be written.</p>
</section>
<section id="storage-limit">
<h3>storage_limit</h3>
<dl class="wapi attribute">
<dt id="grid:filedistribution.storage_limit">
storage_limit</dt>
<dd></dd></dl>

<p>Maximum storage in megabytes allowed on the Grid.
The maximum storage space allowed for all file distribution services on
a Grid is equal to the storage space allowed to the Grid member with
the smallest amount of space allowed.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>500</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The storage_limit is part of the base object.</p>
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
<tr class="row-even"><td><p>allow_uploads</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>backup_storage</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>current_usage</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_anonymous_ftp</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>global_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>storage_limit</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
</section>
