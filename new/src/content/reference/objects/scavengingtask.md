---
layout: "layouts/object.njk"
title: "scavengingtask : DNS scavenging task object."
objectName: "scavengingtask"
objectTitle: "DNS scavenging task object"
description: "The DNS scavenging task object provides information on scavenging process state."
sourcePath: "current/10.113.21.71/wapidoc/objects/scavengingtask.html"
permalink: "/reference/objects/scavengingtask/index.html"
---

## Purpose

The DNS scavenging task object provides information on scavenging process state.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/scavengingtask` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/scavengingtask` | Not supported for this object. |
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
<button id="tabs-378-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-378-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-378-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-378-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-378-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-378-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-378-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-378-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-378-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-378-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/scavengingtask?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-378-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-378-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/scavengingtask"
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
<div id="tabs-378-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-378-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/scavengingtask?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-378-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-378-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/scavengingtask?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "scavengingtask/<object-reference>",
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

<section id="scavengingtask-dns-scavenging-task-object">

<p>The DNS scavenging task object provides information on scavenging process
state.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to scavengingtask are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a DNS scavenging task object reference has the
following components:</p>
<blockquote><ul>
<li><p>Task identifier</p></li>
</ul>
</blockquote>
<p>Example: scavengingtask/ZG5zLm5ldHdvcmtfdmlldyQxMTk:1</p>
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
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>
</section>
<section id="fields">
<h2>Fields</h2>
<p>These fields are actual members of the object;
thus, they can be requested by using _return_fields,
if the fields are readable.</p>
<p>The basic version of the object contains the field(s): <strong>action, associated_object, status</strong>.</p>
<section id="action">
<h3>action</h3>
<dl class="wapi attribute">
<dt id="scavengingtask.action">
action</dt>
<dd></dd></dl>

<p>The scavenging action.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>ANALYZE</p></li>
<li><p>ANALYZE_RECLAIM</p></li>
<li><p>RECLAIM</p></li>
<li><p>RESET</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The action is part of the base object.</p>
<p>The action cannot be updated.</p>
<p>action cannot be written.</p>
</section>
<section id="associated-object">
<h3>associated_object</h3>
<dl class="wapi attribute">
<dt id="scavengingtask.associated_object">
associated_object</dt>
<dd></dd></dl>

<p>The reference to the object associated with the scavenging task.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The associated_object is part of the base object.</p>
<p>The associated_object cannot be updated.</p>
<p>associated_object cannot be written.</p>
</section>
<section id="end-time">
<h3>end_time</h3>
<dl class="wapi attribute">
<dt id="scavengingtask.end_time">
end_time</dt>
<dd></dd></dl>

<p>The scavenging process end time.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The end_time cannot be updated.</p>
<p>end_time cannot be written.</p>
</section>
<section id="processed-records">
<h3>processed_records</h3>
<dl class="wapi attribute">
<dt id="scavengingtask.processed_records">
processed_records</dt>
<dd></dd></dl>

<p>The number of processed during scavenging
resource records.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The processed_records cannot be updated.</p>
<p>processed_records cannot be written.</p>
</section>
<section id="reclaimable-records">
<h3>reclaimable_records</h3>
<dl class="wapi attribute">
<dt id="scavengingtask.reclaimable_records">
reclaimable_records</dt>
<dd></dd></dl>

<p>The number of resource records that are allowed to be
reclaimed during the scavenging process.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The reclaimable_records cannot be updated.</p>
<p>reclaimable_records cannot be written.</p>
</section>
<section id="reclaimed-records">
<h3>reclaimed_records</h3>
<dl class="wapi attribute">
<dt id="scavengingtask.reclaimed_records">
reclaimed_records</dt>
<dd></dd></dl>

<p>The number of reclaimed during the scavenging process
resource records.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The reclaimed_records cannot be updated.</p>
<p>reclaimed_records cannot be written.</p>
</section>
<section id="start-time">
<h3>start_time</h3>
<dl class="wapi attribute">
<dt id="scavengingtask.start_time">
start_time</dt>
<dd></dd></dl>

<p>The scavenging process start time.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The start_time cannot be updated.</p>
<p>start_time cannot be written.</p>
</section>
<section id="status">
<h3>status</h3>
<dl class="wapi attribute">
<dt id="scavengingtask.status">
status</dt>
<dd></dd></dl>

<p>The scavenging process status. This is a read-only attribute.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>COMPLETED</p></li>
<li><p>CREATED</p></li>
<li><p>ERROR</p></li>
<li><p>RUNNING</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The status is part of the base object.</p>
<p>The status cannot be updated.</p>
<p>status cannot be written.</p>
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
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>associated_object</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>end_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>processed_records</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>reclaimable_records</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>reclaimed_records</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>start_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
</section>
