---
layout: "layouts/object.njk"
title: "discovery:deviceneighbor : Device Neighbor object."
objectName: "discovery:deviceneighbor"
objectTitle: "Device Neighbor object"
description: "The neighbor associated with the device discovered by Network Automation."
sourcePath: "current/10.113.21.71/wapidoc/objects/discovery.deviceneighbor.html"
permalink: "/reference/objects/discovery-deviceneighbor/index.html"
---

## Purpose

The neighbor associated with the device discovered by Network Automation.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/discovery:deviceneighbor` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/discovery:deviceneighbor` | Not supported for this object. |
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
<button id="tabs-62-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-62-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-62-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-62-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-62-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-62-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-62-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-62-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-62-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-62-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/discovery:deviceneighbor?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-62-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-62-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/discovery:deviceneighbor"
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
<div id="tabs-62-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-62-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/discovery:deviceneighbor?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-62-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-62-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/discovery:deviceneighbor?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "discovery:deviceneighbor/<object-reference>",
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

<section id="discovery-deviceneighbor-device-neighbor-object">

<p>The neighbor associated with the device discovered by Network Automation.</p>
<section id="note">
<h2>Note</h2>
<p>Only reference searches are supported for retrieving a single
discovery:deviceneighbor object. If no search parameters and references are
passed, the appliance returns an empty list.</p>
<p>NOTE: Currently, reference searches DO NOT return all the values
for the object’s fields. For example, ‘mac’ and ‘vlan_infos’ will not be
returned. These values can be retrieved by fetching the discovery:device
object and using nested return fields for the ‘neighbors’ field.</p>
</section>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to discovery:deviceneighbor are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a Discovery Device Neighbor object reference has the
following components:</p>
<blockquote><ul>
<li><p>Name of the device neighbor</p></li>
<li><p>Name of the network view</p></li>
</ul>
</blockquote>
<p>Example: discovery:deviceneighbor/ZG5zLmJpbmRfY25h:deviceneighbor/myview</p>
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
<p>The basic version of the object contains the field(s): <strong>address, address_ref, mac, name</strong>.</p>
<section id="address">
<h3>address</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceneighbor.address">
address</dt>
<dd></dd></dl>

<p>The <a href="/reference/glossary/">IPv4 Address</a> or <a href="/reference/glossary/">IPv6 Address</a> of the device
neighbor.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The address is part of the base object.</p>
<p>The address cannot be updated.</p>
<p>address cannot be written.</p>
</section>
<section id="address-ref">
<h3>address_ref</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceneighbor.address_ref">
address_ref</dt>
<dd></dd></dl>

<p>The ref to the management IP address of the device neighbor.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The address_ref is part of the base object.</p>
<p>The address_ref cannot be updated.</p>
<p>address_ref cannot be written.</p>
</section>
<section id="device">
<h3>device</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceneighbor.device">
device</dt>
<dd></dd></dl>

<p>The ref to the device to which the device neighbor belongs.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The device cannot be updated.</p>
<p>device cannot be written.</p>
</section>
<section id="interface">
<h3>interface</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceneighbor.interface">
interface</dt>
<dd></dd></dl>

<p>The ref to the interface to which the device neighbor belongs.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The interface cannot be updated.</p>
<p>interface cannot be written.</p>
</section>
<section id="mac">
<h3>mac</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceneighbor.mac">
mac</dt>
<dd></dd></dl>

<p>The MAC address of the device neighbor.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The mac is part of the base object.</p>
<p>The mac cannot be updated.</p>
<p>mac cannot be written.</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceneighbor.name">
name</dt>
<dd></dd></dl>

<p>The name of the device neighbor.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The name is part of the base object.</p>
<p>The name cannot be updated.</p>
<p>name cannot be written.</p>
</section>
<section id="vlan-infos">
<h3>vlan_infos</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceneighbor.vlan_infos">
vlan_infos</dt>
<dd></dd></dl>

<p>The list of VLAN information associated with the device neighbor.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">VLAN information</a> struct array.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The vlan_infos cannot be updated.</p>
<p>vlan_infos cannot be written.</p>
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
<tr class="row-even"><td><p>address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>address_ref</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>device</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>interface</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>mac</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>vlan_infos</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
</section>
