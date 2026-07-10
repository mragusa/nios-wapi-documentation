---
layout: "layouts/object.njk"
title: "capacityreport : Grid member capacity report object."
objectName: "capacityreport"
objectTitle: "Grid member capacity report object"
description: "The capacity report object provides information about the object count, interface count, and other memory usage statistics for a Grid member."
sourcePath: "current/10.113.21.71/wapidoc/objects/capacityreport.html"
permalink: "/reference/objects/capacityreport/index.html"
---

## Purpose

The capacity report object provides information about the object count, interface count, and other memory usage statistics for a Grid member.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/capacityreport` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/capacityreport` | Not supported for this object. |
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
<button id="tabs-36-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-36-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-36-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-36-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-36-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-36-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-36-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-36-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-36-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-36-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/capacityreport?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-36-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-36-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/capacityreport"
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
<div id="tabs-36-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-36-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/capacityreport?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-36-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-36-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/capacityreport?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "capacityreport/<object-reference>",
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

<section id="capacityreport-grid-member-capacity-report-object">

<p>The capacity report object provides information about the object count,
interface count, and other memory usage statistics for a Grid member.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to capacityreport are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of a capacity report reference has the
following components:</p>
<blockquote><ul>
<li><p>The capacity report member host name.</p></li>
</ul>
</blockquote>
<p>Example: capacityreport/ZG5zLm5ldHdvcmtfdmlldyQxMTk:member1.x</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Modify (update)</p></li>
<li><p>Permissions</p></li>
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
<p>The basic version of the object contains the field(s): <strong>name, percent_used, role</strong>.</p>
<section id="hardware-type">
<h3>hardware_type</h3>
<dl class="wapi attribute">
<dt id="capacityreport.hardware_type">
hardware_type</dt>
<dd></dd></dl>

<p>Hardware type of a Grid member.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The hardware_type cannot be updated.</p>
<p>hardware_type cannot be written.</p>
</section>
<section id="max-capacity">
<h3>max_capacity</h3>
<dl class="wapi attribute">
<dt id="capacityreport.max_capacity">
max_capacity</dt>
<dd></dd></dl>

<p>The maximum amount of capacity available for the Grid member.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The max_capacity cannot be updated.</p>
<p>max_capacity cannot be written.</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="capacityreport.name">
name</dt>
<dd></dd></dl>

<p>The Grid member name.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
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
<section id="object-counts">
<h3>object_counts</h3>
<dl class="wapi attribute">
<dt id="capacityreport.object_counts">
object_counts</dt>
<dd></dd></dl>

<p>A list of instance counts for object types created on the
Grid member.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Type count struct</a> struct array.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The object_counts cannot be updated.</p>
<p>object_counts cannot be written.</p>
</section>
<section id="percent-used">
<h3>percent_used</h3>
<dl class="wapi attribute">
<dt id="capacityreport.percent_used">
percent_used</dt>
<dd></dd></dl>

<p>The percentage of the capacity in use by the Grid member.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The percent_used is part of the base object.</p>
<p>The percent_used cannot be updated.</p>
<p>percent_used cannot be written.</p>
</section>
<section id="role">
<h3>role</h3>
<dl class="wapi attribute">
<dt id="capacityreport.role">
role</dt>
<dd></dd></dl>

<p>The Grid member role.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The role is part of the base object.</p>
<p>The role cannot be updated.</p>
<p>role cannot be written.</p>
</section>
<section id="total-objects">
<h3>total_objects</h3>
<dl class="wapi attribute">
<dt id="capacityreport.total_objects">
total_objects</dt>
<dd></dd></dl>

<p>The total number of objects created by the Grid member.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The total_objects cannot be updated.</p>
<p>total_objects cannot be written.</p>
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
<tr class="row-even"><td><p>hardware_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>max_capacity</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>object_counts</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>percent_used</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>role</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>total_objects</p></td>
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
