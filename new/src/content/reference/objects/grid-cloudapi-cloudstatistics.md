---
layout: "layouts/object.njk"
title: "grid:cloudapi:cloudstatistics : Grid Cloud Statistics object."
objectName: "grid:cloudapi:cloudstatistics"
objectTitle: "Grid Cloud Statistics object"
description: "Represents the cloud statistics data."
sourcePath: "current/10.113.21.71/wapidoc/objects/grid.cloudapi.cloudstatistics.html"
permalink: "/reference/objects/grid-cloudapi-cloudstatistics/index.html"
---

## Purpose

Represents the cloud statistics data.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/grid:cloudapi:cloudstatistics` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/grid:cloudapi:cloudstatistics` | Not supported for this object. |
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
<button id="tabs-144-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-144-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-144-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-144-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-144-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-144-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-144-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-144-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-144-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-144-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:cloudapi:cloudstatistics?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-144-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-144-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/grid:cloudapi:cloudstatistics"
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
<div id="tabs-144-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-144-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:cloudapi:cloudstatistics?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-144-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-144-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/grid:cloudapi:cloudstatistics?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "grid:cloudapi:cloudstatistics/<object-reference>",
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

<section id="grid-cloudapi-cloudstatistics-grid-cloud-statistics-object">

<p>Represents the cloud statistics data.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to grid:cloudapi:cloudstatistics are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a Grid Cloud Statistics object reference has the following
components:</p>
<blockquote><ul>
<li><p>The “CloudStatistics” string</p></li>
</ul>
</blockquote>
<p>Example: grid:cloudapi:cloudstatistics/ZGldHdvcmtfdmlldyQxMTk:CloudStatistics</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Modify (update)</p></li>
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
<p>The basic version of the object contains the field(s): <strong>allocated_available_ratio, allocated_ip_count, available_ip_count, fixed_ip_count, floating_ip_count, tenant_count, tenant_ip_count, tenant_vm_count</strong>.</p>
<section id="allocated-available-ratio">
<h3>allocated_available_ratio</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:cloudstatistics.allocated_available_ratio">
allocated_available_ratio</dt>
<dd></dd></dl>

<p>Ratio of allocated vs. available IPs</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The allocated_available_ratio is part of the base object.</p>
<p>The allocated_available_ratio cannot be updated.</p>
<p>allocated_available_ratio cannot be written.</p>
</section>
<section id="allocated-ip-count">
<h3>allocated_ip_count</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:cloudstatistics.allocated_ip_count">
allocated_ip_count</dt>
<dd></dd></dl>

<p>Total number of IPs allocated by tenants.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The allocated_ip_count is part of the base object.</p>
<p>The allocated_ip_count cannot be updated.</p>
<p>allocated_ip_count cannot be written.</p>
</section>
<section id="available-ip-count">
<h3>available_ip_count</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:cloudstatistics.available_ip_count">
available_ip_count</dt>
<dd></dd></dl>

<p>The total number of IP addresses available to tenants. Only IP
addresses in networks that are within a delegation scope are counted.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The available_ip_count is part of the base object.</p>
<p>The available_ip_count cannot be updated.</p>
<p>available_ip_count cannot be written.</p>
</section>
<section id="fixed-ip-count">
<h3>fixed_ip_count</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:cloudstatistics.fixed_ip_count">
fixed_ip_count</dt>
<dd></dd></dl>

<p>The total number of fixed IP addresses currently in use by all tenants
in the system.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The fixed_ip_count is part of the base object.</p>
<p>The fixed_ip_count cannot be updated.</p>
<p>fixed_ip_count cannot be written.</p>
</section>
<section id="floating-ip-count">
<h3>floating_ip_count</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:cloudstatistics.floating_ip_count">
floating_ip_count</dt>
<dd></dd></dl>

<p>The total number of floating IP addresses currently in use by all
tenants in the system.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The floating_ip_count is part of the base object.</p>
<p>The floating_ip_count cannot be updated.</p>
<p>floating_ip_count cannot be written.</p>
</section>
<section id="tenant-count">
<h3>tenant_count</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:cloudstatistics.tenant_count">
tenant_count</dt>
<dd></dd></dl>

<p>Total number of tenant currently in the system.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The tenant_count is part of the base object.</p>
<p>The tenant_count cannot be updated.</p>
<p>tenant_count cannot be written.</p>
</section>
<section id="tenant-ip-count">
<h3>tenant_ip_count</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:cloudstatistics.tenant_ip_count">
tenant_ip_count</dt>
<dd></dd></dl>

<p>The total number of IP addresses currently in use by all tenants in
the system.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The tenant_ip_count is part of the base object.</p>
<p>The tenant_ip_count cannot be updated.</p>
<p>tenant_ip_count cannot be written.</p>
</section>
<section id="tenant-vm-count">
<h3>tenant_vm_count</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:cloudstatistics.tenant_vm_count">
tenant_vm_count</dt>
<dd></dd></dl>

<p>The total number of VMs currently in use by all tenants in the system.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The tenant_vm_count is part of the base object.</p>
<p>The tenant_vm_count cannot be updated.</p>
<p>tenant_vm_count cannot be written.</p>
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
<tr class="row-even"><td><p>allocated_available_ratio</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>allocated_ip_count</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>available_ip_count</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>fixed_ip_count</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>floating_ip_count</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>tenant_count</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>tenant_ip_count</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>tenant_vm_count</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
</section>
