---
layout: "layouts/object.njk"
title: "ipam:statistics : IPAM statistics object."
objectName: "ipam:statistics"
objectTitle: "IPAM statistics object"
description: "A synthetic object used to view the IPAM statistics of the network or network container in an Infoblox appliance"
sourcePath: "current/10.113.21.71/wapidoc/objects/ipam.statistics.html"
permalink: "/reference/objects/ipam-statistics/index.html"
---

## Purpose

A synthetic object used to view the IPAM statistics of the network or network container in an Infoblox appliance

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/ipam:statistics` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/ipam:statistics` | Not supported for this object. |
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
<button id="tabs-178-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-178-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-178-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-178-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-178-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-178-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-178-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-178-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-178-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-178-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/ipam:statistics?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-178-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-178-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/ipam:statistics"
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
<div id="tabs-178-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-178-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/ipam:statistics?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-178-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-178-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/ipam:statistics?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "ipam:statistics/<object-reference>",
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

<section id="ipam-statistics-ipam-statistics-object">

<p>A synthetic object used to view the IPAM statistics of the network
or network container in an Infoblox appliance</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to ipam:statistics are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the ipamstatistics object reference has the
following components:</p>
<blockquote><ul>
<li><p>The name of the network view associated with an ipamstatistics object.</p></li>
<li><p>IP address of the network.</p></li>
<li><p>CIDR of the network.</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>ipam:statistics/ZG5zLm5ldHdvcmskMTEuMC4wLjAvOC8xMQ:external1/11.0.0.0/8</p>
</dd>
</dl>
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
<p>The basic version of the object contains the field(s): <strong>cidr, network, network_view</strong>.</p>
<section id="cidr">
<h3>cidr</h3>
<dl class="wapi attribute">
<dt id="ipam:statistics.cidr">
cidr</dt>
<dd></dd></dl>

<p>The network CIDR.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The cidr is part of the base object.</p>
<p>The cidr cannot be updated.</p>
<p>cidr cannot be written.</p>
</section>
<section id="conflict-count">
<h3>conflict_count</h3>
<dl class="wapi attribute">
<dt id="ipam:statistics.conflict_count">
conflict_count</dt>
<dd></dd></dl>

<p>The number of conflicts discovered via network discovery.
This attribute is only valid for a Network object.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The conflict_count cannot be updated.</p>
<p>conflict_count cannot be written.</p>
</section>
<section id="ms-ad-user-data">
<h3>ms_ad_user_data</h3>
<dl class="wapi attribute">
<dt id="ipam:statistics.ms_ad_user_data">
ms_ad_user_data</dt>
<dd></dd></dl>

<p>The Microsoft Active Directory user related information.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Active Directory User Data</a> struct.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The ms_ad_user_data cannot be updated.</p>
<p>ms_ad_user_data cannot be written.</p>
</section>
<section id="network">
<h3>network</h3>
<dl class="wapi attribute">
<dt id="ipam:statistics.network">
network</dt>
<dd></dd></dl>

<p>The network address.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The network is part of the base object.</p>
<p>The network cannot be updated.</p>
<p>network cannot be written.</p>
</section>
<section id="network-view">
<h3>network_view</h3>
<dl class="wapi attribute">
<dt id="ipam:statistics.network_view">
network_view</dt>
<dd></dd></dl>

<p>The network view.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The network_view is part of the base object.</p>
<p>The network_view cannot be updated.</p>
<p>network_view cannot be written.</p>
</section>
<section id="unmanaged-count">
<h3>unmanaged_count</h3>
<dl class="wapi attribute">
<dt id="ipam:statistics.unmanaged_count">
unmanaged_count</dt>
<dd></dd></dl>

<p>The number of unmanaged IP addresses as discovered by network
discovery. This attribute is only valid for a Network object.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The unmanaged_count cannot be updated.</p>
<p>unmanaged_count cannot be written.</p>
</section>
<section id="utilization">
<h3>utilization</h3>
<dl class="wapi attribute">
<dt id="ipam:statistics.utilization">
utilization</dt>
<dd></dd></dl>

<p>The network utilization in percentage.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The utilization cannot be updated.</p>
<p>utilization cannot be written.</p>
</section>
<section id="utilization-update">
<h3>utilization_update</h3>
<dl class="wapi attribute">
<dt id="ipam:statistics.utilization_update">
utilization_update</dt>
<dd></dd></dl>

<p>The time that the utilization statistics were updated last. This
attribute is only valid for a Network object. For a Network
Container object, the return value is undefined.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The utilization_update cannot be updated.</p>
<p>utilization_update cannot be written.</p>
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
<tr class="row-even"><td><p>cidr</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>conflict_count</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ms_ad_user_data</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>network</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>network_view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>unmanaged_count</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>utilization</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>utilization_update</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
</section>
