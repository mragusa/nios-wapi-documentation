---
layout: "layouts/object.njk"
title: "dhcp:statistics : DHCP Statistics object."
objectName: "dhcp:statistics"
objectTitle: "DHCP Statistics object"
description: "DHCP Statistics object is used to display information about DHCP utilization status, number of static and dynamic hosts, overall DHCP utilization in percentage. DHCP Statistics object supports references on following objects: network, range, sharednetwork, msserver:dhcp, member:dhcpproperties."
sourcePath: "current/10.113.21.71/wapidoc/objects/dhcp.statistics.html"
permalink: "/reference/objects/dhcp-statistics/index.html"
---

## Purpose

DHCP Statistics object is used to display information about DHCP utilization status, number of static and dynamic hosts, overall DHCP utilization in percentage. DHCP Statistics object supports references on following objects: network, range, sharednetwork, msserver:dhcp, member:dhcpproperties.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/dhcp:statistics` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/dhcp:statistics` | Not supported for this object. |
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
<button id="tabs-50-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-50-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-50-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-50-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-50-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-50-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-50-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-50-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-50-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-50-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dhcp:statistics?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-50-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-50-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/dhcp:statistics"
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
<div id="tabs-50-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-50-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dhcp:statistics?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-50-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-50-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/dhcp:statistics?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "dhcp:statistics/<object-reference>",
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

<section id="dhcp-statistics-dhcp-statistics-object">

<p>DHCP Statistics object is used to display information about DHCP utilization
status, number of static and dynamic hosts, overall DHCP utilization in
percentage. DHCP Statistics object supports references on following objects:
network, range, sharednetwork, msserver:dhcp, member:dhcpproperties.</p>
<p>Note that get by reference is not allowed for this object. Search result
returns the dhcp:statistics object itself (not a list).</p>
<p>Note that read by reference is not supported.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to dhcp:statistics are <a href="/getting-started/overview/">object references</a>.
There is no <em>name</em> part in a DHCP statistics object reference.</p>
<p>Example: dhcp:statistics/5ldHdvcmskMTEuMC4</p>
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
<p>The basic version of the object contains the field(s): <strong>dhcp_utilization, dhcp_utilization_status, dynamic_hosts, static_hosts, total_hosts</strong>.</p>
<section id="dhcp-utilization">
<h3>dhcp_utilization</h3>
<dl class="wapi attribute">
<dt id="dhcp:statistics.dhcp_utilization">
dhcp_utilization</dt>
<dd></dd></dl>

<p>The percentage of the total DHCP utilization of DHCP objects multiplied
by 1000. This is the percentage of the total number of available IP
addresses belonging to the object versus the total number of all IP
addresses in object.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The dhcp_utilization is part of the base object.</p>
<p>The dhcp_utilization cannot be updated.</p>
<p>dhcp_utilization cannot be written.</p>
</section>
<section id="dhcp-utilization-status">
<h3>dhcp_utilization_status</h3>
<dl class="wapi attribute">
<dt id="dhcp:statistics.dhcp_utilization_status">
dhcp_utilization_status</dt>
<dd></dd></dl>

<p>A string describing the utilization level of the DHCP object.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>FULL</p></li>
<li><p>HIGH</p></li>
<li><p>LOW</p></li>
<li><p>NORMAL</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The dhcp_utilization_status is part of the base object.</p>
<p>The dhcp_utilization_status cannot be updated.</p>
<p>dhcp_utilization_status cannot be written.</p>
</section>
<section id="dynamic-hosts">
<h3>dynamic_hosts</h3>
<dl class="wapi attribute">
<dt id="dhcp:statistics.dynamic_hosts">
dynamic_hosts</dt>
<dd></dd></dl>

<p>The total number of DHCP leases issued for the DHCP object.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The dynamic_hosts is part of the base object.</p>
<p>The dynamic_hosts cannot be updated.</p>
<p>dynamic_hosts cannot be written.</p>
</section>
<section id="static-hosts">
<h3>static_hosts</h3>
<dl class="wapi attribute">
<dt id="dhcp:statistics.static_hosts">
static_hosts</dt>
<dd></dd></dl>

<p>The number of static DHCP addresses configured in the DHCP object.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The static_hosts is part of the base object.</p>
<p>The static_hosts cannot be updated.</p>
<p>static_hosts cannot be written.</p>
</section>
<section id="total-hosts">
<h3>total_hosts</h3>
<dl class="wapi attribute">
<dt id="dhcp:statistics.total_hosts">
total_hosts</dt>
<dd></dd></dl>

<p>The total number of DHCP addresses configured in the DHCP object.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The total_hosts is part of the base object.</p>
<p>The total_hosts cannot be updated.</p>
<p>total_hosts cannot be written.</p>
</section>
</section>
<section id="search-only-fields">
<h2>Search-only Fields</h2>
<p>These fields are used only for searching. They are not actual members of the object and therefore the server does not return these fields with this name unless they are nested return fields.</p>
<section id="statistics-object">
<h3>statistics_object</h3>
<dl class="wapi attribute">
<dt id="dhcp:statistics.statistics_object">
statistics_object</dt>
<dd></dd></dl>

<p>The DHCP object to browse DHCP statistics for.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>statistics_object is a search-only field.</p>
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
<tr class="row-even"><td><p>dhcp_utilization</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dhcp_utilization_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dynamic_hosts</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>static_hosts</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>total_hosts</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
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
<tr class="row-even"><td><p>statistics_object</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
</section>
