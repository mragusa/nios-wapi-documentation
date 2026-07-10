---
layout: "layouts/object.njk"
title: "grid:servicerestart:request : Restart Request object."
objectName: "grid:servicerestart:request"
objectTitle: "Restart Request object"
description: "The Restart Request object provides information and statistics about the service restart routine for the Service Restart Group."
sourcePath: "current/10.113.21.71/wapidoc/objects/grid.servicerestart.request.html"
permalink: "/reference/objects/grid-servicerestart-request/index.html"
---

## Purpose

The Restart Request object provides information and statistics about the service restart routine for the Service Restart Group.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/grid:servicerestart:request` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/grid:servicerestart:request` | Not supported for this object. |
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
<button id="tabs-163-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-163-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-163-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-163-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-163-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-163-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-163-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-163-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-163-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-163-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:servicerestart:request?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-163-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-163-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/grid:servicerestart:request"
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
<div id="tabs-163-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-163-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:servicerestart:request?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-163-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-163-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/grid:servicerestart:request?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "grid:servicerestart:request/<object-reference>",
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

<section id="grid-servicerestart-request-restart-request-object">

<p>The Restart Request object provides information and statistics about the
service restart routine for the Service Restart Group.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to grid:servicerestart:request are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the name server request object reference has the
following components:</p>
<blockquote><ul>
<li><p>Name of the member to restart</p></li>
</ul>
</blockquote>
<p>Example: grid:servicerestart:request/ZG5zLmJpbmRfY25h:<WAPI_PASSWORD>.com</p>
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
<p>The basic version of the object contains the field(s): <strong>error, group, result, state</strong>.</p>
<section id="error">
<h3>error</h3>
<dl class="wapi attribute">
<dt id="grid:servicerestart:request.error">
error</dt>
<dd></dd></dl>

<p>The error message if restart has failed.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The error is part of the base object.</p>
<p>The error cannot be updated.</p>
<p>error cannot be written.</p>
</section>
<section id="forced">
<h3>forced</h3>
<dl class="wapi attribute">
<dt id="grid:servicerestart:request.forced">
forced</dt>
<dd></dd></dl>

<p>Indicates if this is a force restart.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The forced cannot be updated.</p>
<p>forced cannot be written.</p>
</section>
<section id="group">
<h3>group</h3>
<dl class="wapi attribute">
<dt id="grid:servicerestart:request.group">
group</dt>
<dd></dd></dl>

<p>The name of the Restart Group associated with the request.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The group is part of the base object.</p>
<p>The group cannot be updated.</p>
<p>group cannot be written.</p>
</section>
<section id="last-updated-time">
<h3>last_updated_time</h3>
<dl class="wapi attribute">
<dt id="grid:servicerestart:request.last_updated_time">
last_updated_time</dt>
<dd></dd></dl>

<p>The timestamp when the status of the request has changed.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The last_updated_time cannot be updated.</p>
<p>last_updated_time cannot be written.</p>
</section>
<section id="member">
<h3>member</h3>
<dl class="wapi attribute">
<dt id="grid:servicerestart:request.member">
member</dt>
<dd></dd></dl>

<p>The member to restart.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The member cannot be updated.</p>
<p>member cannot be written.</p>
</section>
<section id="needed">
<h3>needed</h3>
<dl class="wapi attribute">
<dt id="grid:servicerestart:request.needed">
needed</dt>
<dd></dd></dl>

<p>Indicates if restart is needed.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>CHECKING</p></li>
<li><p>FAILURE</p></li>
<li><p>NO</p></li>
<li><p>UNKNOWN</p></li>
<li><p>YES</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The needed cannot be updated.</p>
<p>needed cannot be written.</p>
</section>
<section id="order">
<h3>order</h3>
<dl class="wapi attribute">
<dt id="grid:servicerestart:request.order">
order</dt>
<dd></dd></dl>

<p>The order to restart.</p>
<p><strong>Type</strong></p>
<p>Integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The order cannot be updated.</p>
<p>order cannot be written.</p>
</section>
<section id="result">
<h3>result</h3>
<dl class="wapi attribute">
<dt id="grid:servicerestart:request.result">
result</dt>
<dd></dd></dl>

<p>The result of the restart operation.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>FAILURE</p></li>
<li><p>NORESTART</p></li>
<li><p>SUCCESS</p></li>
<li><p>TIMEOUT</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The result is part of the base object.</p>
<p>The result cannot be updated.</p>
<p>result cannot be written.</p>
</section>
<section id="service">
<h3>service</h3>
<dl class="wapi attribute">
<dt id="grid:servicerestart:request.service">
service</dt>
<dd></dd></dl>

<p>The service to restart.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>DHCPV4</p></li>
<li><p>DHCPV6</p></li>
<li><p>DNS</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The service cannot be updated.</p>
<p>service cannot be written.</p>
</section>
<section id="state">
<h3>state</h3>
<dl class="wapi attribute">
<dt id="grid:servicerestart:request.state">
state</dt>
<dd></dd></dl>

<p>The state of the request.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>FINISHED</p></li>
<li><p>NEW</p></li>
<li><p>PROCESSING</p></li>
<li><p>QUEUED</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The state is part of the base object.</p>
<p>The state cannot be updated.</p>
<p>state cannot be written.</p>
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
<tr class="row-even"><td><p>error</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>forced</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>group</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>last_updated_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>member</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>needed</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>order</p></td>
<td><p>Integer</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>result</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>service</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>state</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
</section>
