---
layout: "layouts/object.njk"
title: "distributionschedule : Distribution schedule object."
objectName: "distributionschedule"
objectTitle: "Distribution schedule object"
description: "Distributing the software upgrade files involves unpacking the software files and loading the new software. When you distribute the files, the NIOS appliance loads the new software code into an alternative disk partition that overwrites any previously saved version of existing code. Therefore, starting the distribution disables the appliance from reverting to a release prior to the current version. The Grid Master distributes the software upgrade to each member in the Grid including itself."
sourcePath: "objects/distributionschedule.html"
permalink: "/reference/objects/distributionschedule/index.html"
---

<span id="module-distributionschedule"></span><span id="distributionschedule-distribution-schedule-object"></span>

## Purpose

Distributing the software upgrade files involves unpacking the software files and loading the new software. When you distribute the files, the NIOS appliance loads the new software code into an alternative disk partition that overwrites any previously saved version of existing code. Therefore, starting the distribution disables the appliance from reverting to a release prior to the current version. The Grid Master distributes the software upgrade to each member in the Grid including itself.

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/distributionschedule` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

This object has no required create fields documented in the source reference, or creation is not supported.

<span id="object-reference"></span>

## Object References

<p>References to distributionschedule are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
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

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Global search (searches via <a href="#legacy-link">the search object</a>)</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

<span id="search-only-fields"></span><span id="delete-arguments"></span><span id="delete-arguments-list"></span>

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only and search-only distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`active`](#field-active) | Bool. | Optional/conditional | Yes | Yes | No |
| [`start_time`](#field-start-time) | Timestamp. | Optional/conditional | Yes | Yes | No |
| [`time_zone`](#field-time-zone) | String. | Optional/conditional | Yes | No | No |
| [`upgrade_groups`](#field-upgrade-groups) | A/An Upgrade schedule group structure struct array. | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-active">
<span id="active"></span><span id="distributionschedule-active"></span><span id="distributionschedule.active"></span>

<h3 id="field-active"><code>active</code></h3>

<p>Determines whether the distribution schedule is active.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The active is part of the base object.</p></div>

#### active Examples

<div class="field-examples" data-field-example="field-active">

Request body example:

```json
{
  "active": true
}
```

Response field example:

```json
{
  "_ref": "distributionschedule/<object-reference>",
  "active": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-start-time">
<span id="start-time"></span><span id="distributionschedule-start-time"></span><span id="distributionschedule.start_time"></span>

<h3 id="field-start-time"><code>start_time</code></h3>

<p>The start time of the distribution.</p>

| Attribute | Value |
|---|---|
| Type | Timestamp. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The start_time is part of the base object.</p></div>

#### start_time Examples

<div class="field-examples" data-field-example="field-start-time">

Request body example:

```json
{
  "start_time": "2026-01-01T00:00:00Z"
}
```

Response field example:

```json
{
  "_ref": "distributionschedule/<object-reference>",
  "start_time": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-time-zone">
<span id="time-zone"></span><span id="distributionschedule-time-zone"></span><span id="distributionschedule.time_zone"></span>

<h3 id="field-time-zone"><code>time_zone</code></h3>

<p>Time zone of the distribution start time.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The time_zone is part of the base object.</p>
<p>The time_zone cannot be updated.</p>
<p>time_zone cannot be written.</p></div>

#### time_zone Examples

<div class="field-examples" data-field-example="field-time-zone">

Response field example:

```json
{
  "_ref": "distributionschedule/<object-reference>",
  "time_zone": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-upgrade-groups">
<span id="upgrade-groups"></span><span id="distributionschedule-upgrade-groups"></span><span id="distributionschedule.upgrade_groups"></span>

<h3 id="field-upgrade-groups"><code>upgrade_groups</code></h3>

<p>The upgrade groups scheduling settings.</p>

| Attribute | Value |
|---|---|
| Type | A/An Upgrade schedule group structure struct array. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### upgrade_groups Examples

<div class="field-examples" data-field-example="field-upgrade-groups">

Request body example:

```json
{
  "upgrade_groups": ["<upgrade_groups>"]
}
```

Response field example:

```json
{
  "_ref": "distributionschedule/<object-reference>",
  "upgrade_groups": ["<upgrade_groups>"]
}
```

</div>

</section>

## Examples

### Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-100-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-100-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-100-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-100-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-100-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-100-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-100-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-100-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-100-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-100-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/distributionschedule?_return_fields=active%2Cstart_time%2Ctime_zone&_max_results=25"
```

</div>
<div id="tabs-100-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-100-python-tab" data-language="python">

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/distributionschedule"
params = {"_return_fields": "active,start_time,time_zone", "_max_results": 25}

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
<div id="tabs-100-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-100-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/distributionschedule?_return_fields=active%2Cstart_time%2Ctime_zone&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-100-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-100-powershell-tab" data-language="powershell">

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/distributionschedule?_return_fields=active%2Cstart_time%2Ctime_zone&_max_results=25"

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

### Create Example

This object is documented as not supporting create operations in the current WAPI reference.

### Update Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-101-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-101-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-101-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-101-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-101-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-101-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-101-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-101-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-101-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-101-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "active": true,   "start_time": "2026-01-01T00:00:00Z" }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-101-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-101-python-tab" data-language="python">

```python
import os
import requests

payload = {
  "active": True,
  "start_time": "2026-01-01T00:00:00Z"
}

response = requests.put(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/<object-reference>",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-101-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-101-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "active": true,   "start_time": "2026-01-01T00:00:00Z" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-101-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-101-powershell-tab" data-language="powershell">

```powershell
$Body = @'
{
  "active": true,
  "start_time": "2026-01-01T00:00:00Z"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body
```

</div>
</div>



## Success Response

Successful collection GET requests return matching objects. Successful create, update, and delete operations commonly return an object reference string unless return-field options request an object.

```json
[
  {
    "_ref": "distributionschedule/<object-reference>",
    "active": true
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

Object references are installation-specific. Search first, store the returned `_ref`, and use that value for read, update, or delete operations where those methods are documented above.

## Additional Object-Specific Notes

<h1>distributionschedule : Distribution schedule object.</h1>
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
