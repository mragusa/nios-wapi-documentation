---
layout: "layouts/object.njk"
title: "grid:servicerestart:request:changedobject : Grid service restart request changed object."
objectName: "grid:servicerestart:request:changedobject"
objectTitle: "Grid service restart request changed object"
description: "The Grid service restart request changed object provides information about changes that are waiting for the restart."
sourcePath: "current/10.113.21.71/wapidoc/objects/grid.servicerestart.request.changedobject.html"
permalink: "/reference/objects/grid-servicerestart-request-changedobject/index.html"
---

## Purpose

The Grid service restart request changed object provides information about changes that are waiting for the restart.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/grid:servicerestart:request:changedobject` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/grid:servicerestart:request:changedobject` | Not supported for this object. |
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
<button id="tabs-162-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-162-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-162-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-162-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-162-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-162-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-162-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-162-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-162-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-162-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:servicerestart:request:changedobject?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-162-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-162-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/grid:servicerestart:request:changedobject"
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
<div id="tabs-162-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-162-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:servicerestart:request:changedobject?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-162-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-162-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/grid:servicerestart:request:changedobject?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "grid:servicerestart:request:changedobject/<object-reference>",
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

<section id="grid-servicerestart-request-changedobject-grid-service-restart-request-changed-object">

<p>The Grid service restart request changed object provides information
about changes that are waiting for the restart.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to grid:servicerestart:request:changedobject are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a Grid service restart request changed object
reference has the following components:</p>
<blockquote><ul>
<li><p>The ‘changedobject’ string</p></li>
</ul>
</blockquote>
<p>Example: grid:servicerestart:request:changedobject/ZGldHdsvcmxMTk:changedobject</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Modify (update)</p></li>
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
<p>The basic version of the object contains the field(s): <strong>action, changed_properties, changed_time, object_name, object_type, user_name</strong>.</p>
<section id="action">
<h3>action</h3>
<dl class="wapi attribute">
<dt id="grid:servicerestart:request:changedobject.action">
action</dt>
<dd></dd></dl>

<p>The operation on the changed object.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>CALLED</p></li>
<li><p>CREATED</p></li>
<li><p>DELETED</p></li>
<li><p>LOGIN_ALLOWED</p></li>
<li><p>LOGIN_DENIED</p></li>
<li><p>LOGOUT</p></li>
<li><p>MESSAGE</p></li>
<li><p>MODIFIED</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The action is part of the base object.</p>
<p>The action cannot be updated.</p>
<p>action cannot be written.</p>
</section>
<section id="changed-properties">
<h3>changed_properties</h3>
<dl class="wapi attribute">
<dt id="grid:servicerestart:request:changedobject.changed_properties">
changed_properties</dt>
<dd></dd></dl>

<p>The list of changed properties in the object.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The changed_properties is part of the base object.</p>
<p>The changed_properties cannot be updated.</p>
<p>changed_properties cannot be written.</p>
</section>
<section id="changed-time">
<h3>changed_time</h3>
<dl class="wapi attribute">
<dt id="grid:servicerestart:request:changedobject.changed_time">
changed_time</dt>
<dd></dd></dl>

<p>The time when the object was changed.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The changed_time is part of the base object.</p>
<p>The changed_time cannot be updated.</p>
<p>changed_time cannot be written.</p>
</section>
<section id="object-name">
<h3>object_name</h3>
<dl class="wapi attribute">
<dt id="grid:servicerestart:request:changedobject.object_name">
object_name</dt>
<dd></dd></dl>

<p>The name of the changed object.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The object_name is part of the base object.</p>
<p>The object_name cannot be updated.</p>
<p>object_name cannot be written.</p>
</section>
<section id="object-type">
<h3>object_type</h3>
<dl class="wapi attribute">
<dt id="grid:servicerestart:request:changedobject.object_type">
object_type</dt>
<dd></dd></dl>

<p>The type of the changed object. This is undefined if the
object is not supported.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The object_type is part of the base object.</p>
<p>The object_type cannot be updated.</p>
<p>object_type cannot be written.</p>
</section>
<section id="user-name">
<h3>user_name</h3>
<dl class="wapi attribute">
<dt id="grid:servicerestart:request:changedobject.user_name">
user_name</dt>
<dd></dd></dl>

<p>The name of the user who changed the object properties.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The user_name is part of the base object.</p>
<p>The user_name cannot be updated.</p>
<p>user_name cannot be written.</p>
</section>
</section>
<section id="search-only-fields">
<h2>Search-only Fields</h2>
<p>These fields are used only for searching. They are not actual members of the object and therefore the server does not return these fields with this name unless they are nested return fields.</p>
<section id="service">
<h3>service</h3>
<dl class="wapi attribute">
<dt id="grid:servicerestart:request:changedobject.service">
service</dt>
<dd></dd></dl>

<p>The service that is waiting for restart.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>ALL</p></li>
<li><p>DHCP</p></li>
<li><p>DNS</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>service is a search-only field.</p>
</section>
<section id="source">
<h3>source</h3>
<dl class="wapi attribute">
<dt id="grid:servicerestart:request:changedobject.source">
source</dt>
<dd></dd></dl>

<p>The ref to source object (grid:servicerestart:group or member)
of the changes.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>source is a search-only field.</p>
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
<tr class="row-even"><td><p>action</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>changed_properties</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>changed_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>object_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>object_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>user_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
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
<tr class="row-even"><td><p>service</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>source</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
</section>
