---
layout: "layouts/object.njk"
title: "grid:servicerestart:group : Service Restart Group object."
objectName: "grid:servicerestart:group"
objectTitle: "Service Restart Group object"
description: "The Grid Service Restart Group object provides the following information about the restart: applicable services, members, restart order, and periodicity."
sourcePath: "current/10.113.21.71/wapidoc/objects/grid.servicerestart.group.html"
permalink: "/reference/objects/grid-servicerestart-group/index.html"
---

## Purpose

The Grid Service Restart Group object provides the following information about the restart: applicable services, members, restart order, and periodicity.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/grid:servicerestart:group` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/grid:servicerestart:group` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `name`
- `service`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-158-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-158-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-158-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-158-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-158-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-158-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-158-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-158-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-158-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-158-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:servicerestart:group?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-158-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-158-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/grid:servicerestart:group"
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
<div id="tabs-158-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-158-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:servicerestart:group?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-158-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-158-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/grid:servicerestart:group?_return_fields%2B=comment&_max_results=25"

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

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-159-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-159-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-159-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-159-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-159-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-159-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-159-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-159-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-159-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-159-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "name": "<name>",   "service": "<service>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:servicerestart:group"
```

</div>
<div id="tabs-159-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-159-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "name": "<name>",
  "service": "<service>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/grid:servicerestart:group",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-159-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-159-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "name": "<name>",   "service": "<service>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:servicerestart:group"
```

</div>
<div id="tabs-159-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-159-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "name": "<name>",
  "service": "<service>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/grid:servicerestart:group"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body
```

</div>
</div>

## Success Response

Successful GET searches return a JSON list. Successful POST, PUT, and DELETE operations commonly return an object reference string unless return-field options request an object.

```json
[
  {
    "_ref": "grid:servicerestart:group/<object-reference>",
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

<section id="grid-servicerestart-group-service-restart-group-object">

<p>The Grid Service Restart Group object provides the following information
about the restart: applicable services, members, restart order,
and periodicity.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to grid:servicerestart:group are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the Service Restart Group object reference has the
following components:</p>
<blockquote><ul>
<li><p>Name of the Service Restart Group</p></li>
</ul>
</blockquote>
<p>Example: grid:servicerestart:group/ZG5zLmJpbmRfY25h:restartgroup1</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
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
<p>The basic version of the object contains the field(s): <strong>comment, name, service</strong>.</p>
<p>The following fields are required to create this object:</p>
<table class="docutils align-default">
<colgroup>
<col />
<col />
</colgroup>
<thead>
<tr class="row-odd"><th class="head"><p>Field</p></th>
<th class="head"><p>Notes</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even"><td><p>name</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>service</p></td>
<td></td>
</tr>
</tbody>
</table>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="grid:servicerestart:group.comment">
comment</dt>
<dd></dd></dl>

<p>Comment for the Restart Group; maximum 256 characters.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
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
<section id="extattrs">
<h3>extattrs</h3>
<dl class="wapi attribute">
<dt id="grid:servicerestart:group.extattrs">
extattrs</dt>
<dd></dd></dl>

<p>Extensible attributes associated with the object.</p>
<p>For valid values for extensible attributes,
see <a href="/workflows/extensible-attributes/">the following information</a>.</p>
<p><strong>Type</strong></p>
<p>Extensible attributes.</p>
<p>This field allows +/- to be specified as part of the field name when updating the object, see <a href="/workflows/extensible-attributes/">the following information</a>.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>For how to search extensible attributes, see <a href="/workflows/extensible-attributes/">the following information</a>.</p>
</section>
<section id="is-default">
<h3>is_default</h3>
<dl class="wapi attribute">
<dt id="grid:servicerestart:group.is_default">
is_default</dt>
<dd></dd></dl>

<p>Determines if this Restart Group is the default group.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The is_default cannot be updated.</p>
<p>is_default cannot be written.</p>
</section>
<section id="last-updated-time">
<h3>last_updated_time</h3>
<dl class="wapi attribute">
<dt id="grid:servicerestart:group.last_updated_time">
last_updated_time</dt>
<dd></dd></dl>

<p>The timestamp when the status of the latest request has changed.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The last_updated_time cannot be updated.</p>
<p>last_updated_time cannot be written.</p>
</section>
<section id="members">
<h3>members</h3>
<dl class="wapi attribute">
<dt id="grid:servicerestart:group.members">
members</dt>
<dd></dd></dl>

<p>The list of members belonging to the group.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="mode">
<h3>mode</h3>
<dl class="wapi attribute">
<dt id="grid:servicerestart:group.mode">
mode</dt>
<dd></dd></dl>

<p>The default restart method for this Restart Group.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>SEQUENTIAL</p></li>
<li><p>SIMULTANEOUS</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>SIMULTANEOUS</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="grid:servicerestart:group.name">
name</dt>
<dd></dd></dl>

<p>The name of this Restart Group.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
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
<section id="position">
<h3>position</h3>
<dl class="wapi attribute">
<dt id="grid:servicerestart:group.position">
position</dt>
<dd></dd></dl>

<p>The order to restart.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The position cannot be updated.</p>
<p>position cannot be written.</p>
</section>
<section id="recurring-schedule">
<h3>recurring_schedule</h3>
<dl class="wapi attribute">
<dt id="grid:servicerestart:group.recurring_schedule">
recurring_schedule</dt>
<dd></dd></dl>

<p>The recurring schedule for restart of a group.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Restart Group Schedule</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>See the Restart Group Schedule Setting struct for default values</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="requests">
<h3>requests</h3>
<dl class="wapi attribute">
<dt id="grid:servicerestart:group.requests">
requests</dt>
<dd></dd></dl>

<p>The list of requests associated with a restart group.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="#legacy-link-">grid:servicerestart:request</a> object array.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The requests cannot be updated.</p>
<p>requests cannot be written.</p>
</section>
<section id="service">
<h3>service</h3>
<dl class="wapi attribute">
<dt id="grid:servicerestart:group.service">
service</dt>
<dd></dd></dl>

<p>The applicable service for this Restart Group.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>DHCP</p></li>
<li><p>DNS</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The service is part of the base object.</p>
</section>
<section id="status">
<h3>status</h3>
<dl class="wapi attribute">
<dt id="grid:servicerestart:group.status">
status</dt>
<dd></dd></dl>

<p>The restart status for a restart group.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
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
<tr class="row-even"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>extattrs</p></td>
<td><p>Extattr</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>ext</p></td>
</tr>
<tr class="row-even"><td><p>is_default</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>last_updated_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>members</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>mode</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>position</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>recurring_schedule</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>requests</p></td>
<td><p>[obj]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>service</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
</section>
