---
layout: "layouts/object.njk"
title: "grid:servicerestart:status : Restart Status object."
objectName: "grid:servicerestart:status"
objectTitle: "Restart Status object"
description: "The Restart Status object provides information and statistics about service restart routine for the Grid or Service Restart Group."
sourcePath: "current/10.113.21.71/wapidoc/objects/grid.servicerestart.status.html"
permalink: "/reference/objects/grid-servicerestart-status/index.html"
---

## Purpose

The Restart Status object provides information and statistics about service restart routine for the Grid or Service Restart Group.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/grid:servicerestart:status` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/grid:servicerestart:status` | Not supported for this object. |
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
<button id="tabs-164-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-164-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-164-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-164-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-164-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-164-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-164-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-164-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-164-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-164-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:servicerestart:status?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-164-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-164-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/grid:servicerestart:status"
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
<div id="tabs-164-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-164-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:servicerestart:status?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-164-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-164-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/grid:servicerestart:status?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "grid:servicerestart:status/<object-reference>",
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

<section id="grid-servicerestart-status-restart-status-object">

<p>The Restart Status object provides information and statistics about service
restart routine for the Grid or Service Restart Group.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to grid:servicerestart:status are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the name server group status object reference has the
following components:</p>
<blockquote><ul>
<li><p>Name of the Grid or Service Restart Group</p></li>
</ul>
</blockquote>
<p>Example: grid:servicerestart:status/ZG5zLmJpbmRfY25h:restartgroup1</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Modify (update)</p></li>
<li><p>Permissions</p></li>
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
<p>The basic version of the object contains the field(s): <strong>failures, finished, grouped, needed_restart, no_restart, parent, pending, pending_restart, processing, restarting, success, timeouts</strong>.</p>
<section id="failures">
<h3>failures</h3>
<dl class="wapi attribute">
<dt id="grid:servicerestart:status.failures">
failures</dt>
<dd></dd></dl>

<p>The number of failed requests.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The failures is part of the base object.</p>
<p>The failures cannot be updated.</p>
<p>failures cannot be written.</p>
</section>
<section id="finished">
<h3>finished</h3>
<dl class="wapi attribute">
<dt id="grid:servicerestart:status.finished">
finished</dt>
<dd></dd></dl>

<p>The number of finished requests.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The finished is part of the base object.</p>
<p>The finished cannot be updated.</p>
<p>finished cannot be written.</p>
</section>
<section id="grouped">
<h3>grouped</h3>
<dl class="wapi attribute">
<dt id="grid:servicerestart:status.grouped">
grouped</dt>
<dd></dd></dl>

<p>The type of grouping.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>GRID</p></li>
<li><p>GROUP</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The grouped is part of the base object.</p>
<p>The grouped cannot be updated.</p>
<p>grouped cannot be written.</p>
</section>
<section id="needed-restart">
<h3>needed_restart</h3>
<dl class="wapi attribute">
<dt id="grid:servicerestart:status.needed_restart">
needed_restart</dt>
<dd></dd></dl>

<p>The number of created yet unprocessed requests for restart.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The needed_restart is part of the base object.</p>
<p>The needed_restart cannot be updated.</p>
<p>needed_restart cannot be written.</p>
</section>
<section id="no-restart">
<h3>no_restart</h3>
<dl class="wapi attribute">
<dt id="grid:servicerestart:status.no_restart">
no_restart</dt>
<dd></dd></dl>

<p>The number of requests that did not require a restart.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The no_restart is part of the base object.</p>
<p>The no_restart cannot be updated.</p>
<p>no_restart cannot be written.</p>
</section>
<section id="parent">
<h3>parent</h3>
<dl class="wapi attribute">
<dt id="grid:servicerestart:status.parent">
parent</dt>
<dd></dd></dl>

<p>A reference to the grid or grid:servicerestart:group object associated
with the request.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The parent is part of the base object.</p>
<p>The parent cannot be updated.</p>
<p>parent cannot be written.</p>
</section>
<section id="pending">
<h3>pending</h3>
<dl class="wapi attribute">
<dt id="grid:servicerestart:status.pending">
pending</dt>
<dd></dd></dl>

<p>The number of requests that are pending a restart.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The pending is part of the base object.</p>
<p>The pending cannot be updated.</p>
<p>pending cannot be written.</p>
</section>
<section id="pending-restart">
<h3>pending_restart</h3>
<dl class="wapi attribute">
<dt id="grid:servicerestart:status.pending_restart">
pending_restart</dt>
<dd></dd></dl>

<p>The number of forced or needed requests pending for restart.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The pending_restart is part of the base object.</p>
<p>The pending_restart cannot be updated.</p>
<p>pending_restart cannot be written.</p>
</section>
<section id="processing">
<h3>processing</h3>
<dl class="wapi attribute">
<dt id="grid:servicerestart:status.processing">
processing</dt>
<dd></dd></dl>

<p>The number of not forced and not needed requests pending for restart.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The processing is part of the base object.</p>
<p>The processing cannot be updated.</p>
<p>processing cannot be written.</p>
</section>
<section id="restarting">
<h3>restarting</h3>
<dl class="wapi attribute">
<dt id="grid:servicerestart:status.restarting">
restarting</dt>
<dd></dd></dl>

<p>The number of service restarts for corresponding members.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The restarting is part of the base object.</p>
<p>The restarting cannot be updated.</p>
<p>restarting cannot be written.</p>
</section>
<section id="success">
<h3>success</h3>
<dl class="wapi attribute">
<dt id="grid:servicerestart:status.success">
success</dt>
<dd></dd></dl>

<p>The number of requests associated with successful restarts.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The success is part of the base object.</p>
<p>The success cannot be updated.</p>
<p>success cannot be written.</p>
</section>
<section id="timeouts">
<h3>timeouts</h3>
<dl class="wapi attribute">
<dt id="grid:servicerestart:status.timeouts">
timeouts</dt>
<dd></dd></dl>

<p>The number of timeout requests.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The timeouts is part of the base object.</p>
<p>The timeouts cannot be updated.</p>
<p>timeouts cannot be written.</p>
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
<tr class="row-even"><td><p>failures</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>finished</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>grouped</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>needed_restart</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>no_restart</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>parent</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>pending</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>pending_restart</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>processing</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>restarting</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>success</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>timeouts</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
</section>
