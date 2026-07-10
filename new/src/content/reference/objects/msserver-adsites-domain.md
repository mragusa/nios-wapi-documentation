---
layout: "layouts/object.njk"
title: "msserver:adsites:domain : Active Directory Domain object."
objectName: "msserver:adsites:domain"
objectTitle: "Active Directory Domain object"
description: "The object provides information about the Active Directory Domain."
sourcePath: "current/10.113.21.71/wapidoc/objects/msserver.adsites.domain.html"
permalink: "/reference/objects/msserver-adsites-domain/index.html"
---

## Purpose

The object provides information about the Active Directory Domain.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/msserver:adsites:domain` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/msserver:adsites:domain` | Not supported for this object. |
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
<button id="tabs-224-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-224-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-224-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-224-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-224-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-224-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-224-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-224-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-224-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-224-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/msserver:adsites:domain?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-224-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-224-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/msserver:adsites:domain"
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
<div id="tabs-224-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-224-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/msserver:adsites:domain?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-224-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-224-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/msserver:adsites:domain?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "msserver:adsites:domain/<object-reference>",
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

<section id="msserver-adsites-domain-active-directory-domain-object">

<p>The object provides information about the Active Directory Domain.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to msserver:adsites:domain are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of an Active Directory Domain properties object reference
has the following components:</p>
<blockquote><ul>
<li><p>Name of the Active Directory Domain properties object</p></li>
<li><p>Name of the network view</p></li>
</ul>
</blockquote>
<p>Example: msserver:adsites:domain/ZG5zLmJpbmRfY25h:somedomain/default</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Modify (update)</p></li>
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
<p>The basic version of the object contains the field(s): <strong>name, netbios, network_view</strong>.</p>
<section id="ea-definition">
<h3>ea_definition</h3>
<dl class="wapi attribute">
<dt id="msserver:adsites:domain.ea_definition">
ea_definition</dt>
<dd></dd></dl>

<p>The name of the Extensible Attribute Definition object
that is linked to the Active Directory Sites Domain.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The ea_definition cannot be updated.</p>
<p>ea_definition cannot be written.</p>
</section>
<section id="ms-sync-master-name">
<h3>ms_sync_master_name</h3>
<dl class="wapi attribute">
<dt id="msserver:adsites:domain.ms_sync_master_name">
ms_sync_master_name</dt>
<dd></dd></dl>

<p>The IP address or FQDN of the managing master for the MS server,
if applicable.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The ms_sync_master_name cannot be updated.</p>
<p>ms_sync_master_name cannot be written.</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="msserver:adsites:domain.name">
name</dt>
<dd></dd></dl>

<p>The name of the Active Directory Domain properties object.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The name is part of the base object.</p>
<p>The name cannot be updated.</p>
<p>name cannot be written.</p>
</section>
<section id="netbios">
<h3>netbios</h3>
<dl class="wapi attribute">
<dt id="msserver:adsites:domain.netbios">
netbios</dt>
<dd></dd></dl>

<p>The NetBIOS name of the Active Directory Domain properties object.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The netbios is part of the base object.</p>
<p>The netbios cannot be updated.</p>
<p>netbios cannot be written.</p>
</section>
<section id="network-view">
<h3>network_view</h3>
<dl class="wapi attribute">
<dt id="msserver:adsites:domain.network_view">
network_view</dt>
<dd></dd></dl>

<p>The name of the network view in which the Active Directory Domain
resides.</p>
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
<section id="read-only">
<h3>read_only</h3>
<dl class="wapi attribute">
<dt id="msserver:adsites:domain.read_only">
read_only</dt>
<dd></dd></dl>

<p>Determines whether the Active Directory Domain properties object
is a read-only object.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The read_only cannot be updated.</p>
<p>read_only cannot be written.</p>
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
<tr class="row-even"><td><p>ea_definition</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>ms_sync_master_name</p></td>
<td><p>String</p></td>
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
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>netbios</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>network_view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>read_only</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
</section>
