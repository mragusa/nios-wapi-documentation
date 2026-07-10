---
layout: "layouts/object.njk"
title: "grid:dashboard : Grid Dashboard object."
objectName: "grid:dashboard"
objectTitle: "Grid Dashboard object"
description: "The Grid Dashboard object provides a configuration interface for threshold values that are used to warn about critical ATP, RPZ and Analytics events. These threshold values are used to calculate the security status for ATP, RPZ, and Analytics."
sourcePath: "current/10.113.21.71/wapidoc/objects/grid.dashboard.html"
permalink: "/reference/objects/grid-dashboard/index.html"
---

## Purpose

The Grid Dashboard object provides a configuration interface for threshold values that are used to warn about critical ATP, RPZ and Analytics events. These threshold values are used to calculate the security status for ATP, RPZ, and Analytics.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/grid:dashboard` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/grid:dashboard` | Not supported for this object. |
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
<button id="tabs-149-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-149-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-149-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-149-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-149-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-149-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-149-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-149-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-149-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-149-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:dashboard?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-149-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-149-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/grid:dashboard"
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
<div id="tabs-149-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-149-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:dashboard?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-149-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-149-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/grid:dashboard?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "grid:dashboard/<object-reference>",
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

<section id="grid-dashboard-grid-dashboard-object">

<p>The Grid Dashboard object provides a configuration interface for threshold
values that are used to warn about critical ATP, RPZ and Analytics events.
These threshold values are used to calculate the security status for ATP,
RPZ, and Analytics.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to grid:dashboard are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the object reference is always the “GridDashboard” string.</p>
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
<p>The basic version of the object contains the field(s): <strong>analytics_tunneling_event_critical_threshold, analytics_tunneling_event_warning_threshold, atp_critical_event_critical_threshold, atp_critical_event_warning_threshold, atp_major_event_critical_threshold, atp_major_event_warning_threshold, atp_warning_event_critical_threshold, atp_warning_event_warning_threshold, rpz_blocked_hit_critical_threshold, rpz_blocked_hit_warning_threshold, rpz_passthru_event_critical_threshold, rpz_passthru_event_warning_threshold, rpz_substituted_hit_critical_threshold, rpz_substituted_hit_warning_threshold</strong>.</p>
<section id="analytics-tunneling-event-critical-threshold">
<h3>analytics_tunneling_event_critical_threshold</h3>
<dl class="wapi attribute">
<dt id="grid:dashboard.analytics_tunneling_event_critical_threshold">
analytics_tunneling_event_critical_threshold</dt>
<dd></dd></dl>

<p>The Grid Dashboard critical threshold for Analytics tunneling events.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>5</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The analytics_tunneling_event_critical_threshold is part of the base object.</p>
</section>
<section id="analytics-tunneling-event-warning-threshold">
<h3>analytics_tunneling_event_warning_threshold</h3>
<dl class="wapi attribute">
<dt id="grid:dashboard.analytics_tunneling_event_warning_threshold">
analytics_tunneling_event_warning_threshold</dt>
<dd></dd></dl>

<p>The Grid Dashboard warning threshold for Analytics tunneling events.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>1</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The analytics_tunneling_event_warning_threshold is part of the base object.</p>
</section>
<section id="atp-critical-event-critical-threshold">
<h3>atp_critical_event_critical_threshold</h3>
<dl class="wapi attribute">
<dt id="grid:dashboard.atp_critical_event_critical_threshold">
atp_critical_event_critical_threshold</dt>
<dd></dd></dl>

<p>The Grid Dashboard critical threshold for ATP critical events.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>5</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The atp_critical_event_critical_threshold is part of the base object.</p>
</section>
<section id="atp-critical-event-warning-threshold">
<h3>atp_critical_event_warning_threshold</h3>
<dl class="wapi attribute">
<dt id="grid:dashboard.atp_critical_event_warning_threshold">
atp_critical_event_warning_threshold</dt>
<dd></dd></dl>

<p>The Grid Dashboard warning threshold for ATP critical events.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>1</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The atp_critical_event_warning_threshold is part of the base object.</p>
</section>
<section id="atp-major-event-critical-threshold">
<h3>atp_major_event_critical_threshold</h3>
<dl class="wapi attribute">
<dt id="grid:dashboard.atp_major_event_critical_threshold">
atp_major_event_critical_threshold</dt>
<dd></dd></dl>

<p>The Grid Dashboard critical threshold for ATP major events.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>100</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The atp_major_event_critical_threshold is part of the base object.</p>
</section>
<section id="atp-major-event-warning-threshold">
<h3>atp_major_event_warning_threshold</h3>
<dl class="wapi attribute">
<dt id="grid:dashboard.atp_major_event_warning_threshold">
atp_major_event_warning_threshold</dt>
<dd></dd></dl>

<p>The Grid Dashboard warning threshold for ATP major events.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>20</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The atp_major_event_warning_threshold is part of the base object.</p>
</section>
<section id="atp-warning-event-critical-threshold">
<h3>atp_warning_event_critical_threshold</h3>
<dl class="wapi attribute">
<dt id="grid:dashboard.atp_warning_event_critical_threshold">
atp_warning_event_critical_threshold</dt>
<dd></dd></dl>

<p>The Grid Dashboard critical threshold for ATP warning events.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>1000</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The atp_warning_event_critical_threshold is part of the base object.</p>
</section>
<section id="atp-warning-event-warning-threshold">
<h3>atp_warning_event_warning_threshold</h3>
<dl class="wapi attribute">
<dt id="grid:dashboard.atp_warning_event_warning_threshold">
atp_warning_event_warning_threshold</dt>
<dd></dd></dl>

<p>The Grid Dashboard warning threshold for ATP warning events.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>100</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The atp_warning_event_warning_threshold is part of the base object.</p>
</section>
<section id="rpz-blocked-hit-critical-threshold">
<h3>rpz_blocked_hit_critical_threshold</h3>
<dl class="wapi attribute">
<dt id="grid:dashboard.rpz_blocked_hit_critical_threshold">
rpz_blocked_hit_critical_threshold</dt>
<dd></dd></dl>

<p>The critical threshold value for blocked RPZ hits in the Grid
dashboard.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>100</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The rpz_blocked_hit_critical_threshold is part of the base object.</p>
</section>
<section id="rpz-blocked-hit-warning-threshold">
<h3>rpz_blocked_hit_warning_threshold</h3>
<dl class="wapi attribute">
<dt id="grid:dashboard.rpz_blocked_hit_warning_threshold">
rpz_blocked_hit_warning_threshold</dt>
<dd></dd></dl>

<p>The warning threshold value for blocked RPZ hits in the Grid dashboard.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>10</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The rpz_blocked_hit_warning_threshold is part of the base object.</p>
</section>
<section id="rpz-passthru-event-critical-threshold">
<h3>rpz_passthru_event_critical_threshold</h3>
<dl class="wapi attribute">
<dt id="grid:dashboard.rpz_passthru_event_critical_threshold">
rpz_passthru_event_critical_threshold</dt>
<dd></dd></dl>

<p>The Grid Dashboard critical threshold for RPZ passthru events.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>1000</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The rpz_passthru_event_critical_threshold is part of the base object.</p>
</section>
<section id="rpz-passthru-event-warning-threshold">
<h3>rpz_passthru_event_warning_threshold</h3>
<dl class="wapi attribute">
<dt id="grid:dashboard.rpz_passthru_event_warning_threshold">
rpz_passthru_event_warning_threshold</dt>
<dd></dd></dl>

<p>The Grid Dashboard warning threshold for RPZ passthru events.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>100</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The rpz_passthru_event_warning_threshold is part of the base object.</p>
</section>
<section id="rpz-substituted-hit-critical-threshold">
<h3>rpz_substituted_hit_critical_threshold</h3>
<dl class="wapi attribute">
<dt id="grid:dashboard.rpz_substituted_hit_critical_threshold">
rpz_substituted_hit_critical_threshold</dt>
<dd></dd></dl>

<p>The critical threshold value for substituted RPZ hits in the Grid
dashboard.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>10</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The rpz_substituted_hit_critical_threshold is part of the base object.</p>
</section>
<section id="rpz-substituted-hit-warning-threshold">
<h3>rpz_substituted_hit_warning_threshold</h3>
<dl class="wapi attribute">
<dt id="grid:dashboard.rpz_substituted_hit_warning_threshold">
rpz_substituted_hit_warning_threshold</dt>
<dd></dd></dl>

<p>The warning threshold value for substituted RPZ hits in the Grid
dashboard.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>1</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The rpz_substituted_hit_warning_threshold is part of the base object.</p>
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
<tr class="row-even"><td><p>analytics_tunneling_event_critical_threshold</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>analytics_tunneling_event_warning_threshold</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>atp_critical_event_critical_threshold</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>atp_critical_event_warning_threshold</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>atp_major_event_critical_threshold</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>atp_major_event_warning_threshold</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>atp_warning_event_critical_threshold</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>atp_warning_event_warning_threshold</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>rpz_blocked_hit_critical_threshold</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>rpz_blocked_hit_warning_threshold</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>rpz_passthru_event_critical_threshold</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>rpz_passthru_event_warning_threshold</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>rpz_substituted_hit_critical_threshold</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>rpz_substituted_hit_warning_threshold</p></td>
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
