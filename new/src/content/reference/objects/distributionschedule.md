---
layout: "layouts/object.njk"
title: "distributionschedule : Distribution schedule object."
objectName: "distributionschedule"
objectTitle: "Distribution schedule object"
description: "Distributing the software upgrade files involves unpacking the software files and loading the new software. When you distribute the files, the NIOS appliance loads the new software code into an alternative disk partition that overwrites any previously saved version of existing code. Therefore, starting the distribution disables the appliance from reverting to a release prior to the current version. The Grid Master distributes the software upgrade to each member in the Grid including itself."
sourcePath: "current/10.113.21.71/wapidoc/objects/distributionschedule.html"
permalink: "/reference/objects/distributionschedule/index.html"
---

## Purpose

Distributing the software upgrade files involves unpacking the software files and loading the new software. When you distribute the files, the NIOS appliance loads the new software code into an alternative disk partition that overwrites any previously saved version of existing code. Therefore, starting the distribution disables the appliance from reverting to a release prior to the current version. The Grid Master distributes the software upgrade to each member in the Grid including itself.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/distributionschedule` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/distributionschedule` | Not supported for this object. |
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
<button id="tabs-72-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-72-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-72-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-72-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-72-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-72-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-72-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-72-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-72-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-72-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/distributionschedule?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-72-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-72-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/distributionschedule"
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
<div id="tabs-72-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-72-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/distributionschedule?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-72-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-72-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/distributionschedule?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "distributionschedule/<object-reference>",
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

<section id="distributionschedule-distribution-schedule-object">

<p>Distributing the software upgrade files involves unpacking the software
files and loading the new software. When you distribute the files, the
NIOS appliance loads the new software code into an alternative disk
partition that overwrites any previously saved version of existing code.
Therefore, starting the distribution disables the appliance from reverting
to a release prior to the current version. The Grid Master distributes
the software upgrade to each member in the Grid including itself.</p>
<p>When you schedule a distribution, you schedule the distribution of the
Grid Master as well as the upgrade groups, including the Default group.
The Grid Master distribution must always occur before the distribution
of the upgrade groups.</p>
<p>The distribution schedule object provides configuration for scheduled
distribution of the software, activation of the schedule, as well as date
and time settings.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to distributionschedule are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the distribution group schedule object reference has
the following components:</p>
<blockquote><ul>
<li><p>The ‘distribution’ string</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>distributionschedule/
ZG5zLm9wdGlvbl9kZWZpbml0aW9uJGluZm8uLmZhbHNlLjI1Mg:distribution</p>
</dd>
</dl>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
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
<p>The basic version of the object contains the field(s): <strong>active, start_time, time_zone</strong>.</p>
<section id="active">
<h3>active</h3>
<dl class="wapi attribute">
<dt id="distributionschedule.active">
active</dt>
<dd></dd></dl>

<p>Determines whether the distribution schedule is active.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The active is part of the base object.</p>
</section>
<section id="start-time">
<h3>start_time</h3>
<dl class="wapi attribute">
<dt id="distributionschedule.start_time">
start_time</dt>
<dd></dd></dl>

<p>The start time of the distribution.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The start_time is part of the base object.</p>
</section>
<section id="time-zone">
<h3>time_zone</h3>
<dl class="wapi attribute">
<dt id="distributionschedule.time_zone">
time_zone</dt>
<dd></dd></dl>

<p>Time zone of the distribution start time.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The time_zone is part of the base object.</p>
<p>The time_zone cannot be updated.</p>
<p>time_zone cannot be written.</p>
</section>
<section id="upgrade-groups">
<h3>upgrade_groups</h3>
<dl class="wapi attribute">
<dt id="distributionschedule.upgrade_groups">
upgrade_groups</dt>
<dd></dd></dl>

<p>The upgrade groups scheduling settings.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Upgrade schedule group structure</a> struct array.</p>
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
<tr class="row-even"><td><p>active</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>start_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>time_zone</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>upgrade_groups</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
</section>
