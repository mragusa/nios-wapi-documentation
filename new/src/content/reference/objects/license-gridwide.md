---
layout: "layouts/object.njk"
title: "license:gridwide : Gridwide license object."
objectName: "license:gridwide"
objectTitle: "Gridwide license object"
description: "This object represents the Grid-wide license."
sourcePath: "current/10.113.21.71/wapidoc/objects/license.gridwide.html"
permalink: "/reference/objects/license-gridwide/index.html"
---

## Purpose

This object represents the Grid-wide license.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/license:gridwide` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/license:gridwide` | Not supported for this object. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Not supported for this object. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

This object has no required create fields documented in the source reference, or creation is not supported.

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-207-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-207-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-207-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-207-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-207-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-207-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-207-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-207-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-207-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-207-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/license:gridwide?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-207-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-207-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/license:gridwide"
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
<div id="tabs-207-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-207-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/license:gridwide?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-207-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-207-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/license:gridwide?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "license:gridwide/<object-reference>",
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

<section id="license-gridwide-gridwide-license-object">

<p>This object represents the Grid-wide license.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to license:gridwide are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a Grid-wide License object reference has the following
components:</p>
<blockquote><ul>
<li><p>Type of License</p></li>
<li><p>License limit</p></li>
</ul>
</blockquote>
<p>Example: license:gridwide/b25lLmxpY2Vuc2VfcG9vbCRkaGNwLjEw:SEC_ECO/10</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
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
<p>The basic version of the object contains the field(s): <strong>type</strong>.</p>
<section id="expiration-status">
<h3>expiration_status</h3>
<dl class="wapi attribute">
<dt id="license:gridwide.expiration_status">
expiration_status</dt>
<dd></dd></dl>

<p>The license expiration status.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>DELETED</p></li>
<li><p>EXPIRED</p></li>
<li><p>EXPIRING_SOON</p></li>
<li><p>EXPIRING_VERY_SOON</p></li>
<li><p>NOT_EXPIRED</p></li>
<li><p>PERMANENT</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The expiration_status cannot be updated.</p>
<p>expiration_status cannot be written.</p>
</section>
<section id="expiry-date">
<h3>expiry_date</h3>
<dl class="wapi attribute">
<dt id="license:gridwide.expiry_date">
expiry_date</dt>
<dd></dd></dl>

<p>The expiration timestamp of the license.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The expiry_date cannot be updated.</p>
<p>expiry_date cannot be written.</p>
</section>
<section id="key">
<h3>key</h3>
<dl class="wapi attribute">
<dt id="license:gridwide.key">
key</dt>
<dd></dd></dl>

<p>The license string.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The key cannot be updated.</p>
<p>key cannot be written.</p>
</section>
<section id="limit">
<h3>limit</h3>
<dl class="wapi attribute">
<dt id="license:gridwide.limit">
limit</dt>
<dd></dd></dl>

<p>The license limit value.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The limit cannot be updated.</p>
<p>limit cannot be written.</p>
</section>
<section id="limit-context">
<h3>limit_context</h3>
<dl class="wapi attribute">
<dt id="license:gridwide.limit_context">
limit_context</dt>
<dd></dd></dl>

<p>The license limit context.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>LEASES</p></li>
<li><p>MODEL</p></li>
<li><p>NONE</p></li>
<li><p>TIER</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The limit_context cannot be updated.</p>
<p>limit_context cannot be written.</p>
</section>
<section id="type">
<h3>type</h3>
<dl class="wapi attribute">
<dt id="license:gridwide.type">
type</dt>
<dd></dd></dl>

<p>The license type.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>ANYCAST</p></li>
<li><p>CLOUD</p></li>
<li><p>CLOUD_API</p></li>
<li><p>DCA</p></li>
<li><p>DDI_TRIAL</p></li>
<li><p>DHCP</p></li>
<li><p>DISCOVERY</p></li>
<li><p>DNS</p></li>
<li><p>DNSQRW</p></li>
<li><p>DNS_CACHE_ACCEL</p></li>
<li><p>DTC</p></li>
<li><p>FIREEYE</p></li>
<li><p>FLEX_GRID_ACTIVATION</p></li>
<li><p>FLEX_GRID_ACTIVATION_MS</p></li>
<li><p>FREQ_CONTROL</p></li>
<li><p>GRID</p></li>
<li><p>GRID_MAINTENANCE</p></li>
<li><p>IPAM</p></li>
<li><p>IPAM_FREEWARE</p></li>
<li><p>LDAP</p></li>
<li><p>LOAD_BALANCER</p></li>
<li><p>MGM</p></li>
<li><p>MSMGMT</p></li>
<li><p>NIOS</p></li>
<li><p>NIOS_MAINTENANCE</p></li>
<li><p>NTP</p></li>
<li><p>OEM</p></li>
<li><p>QRD</p></li>
<li><p>REPORTING</p></li>
<li><p>REPORTING_SUB</p></li>
<li><p>RPZ</p></li>
<li><p>SECURITY_ECOSYSTEM</p></li>
<li><p>SW_TP</p></li>
<li><p>TAE</p></li>
<li><p>TFTP</p></li>
<li><p>THREAT_INSIGHT</p></li>
<li><p>TP</p></li>
<li><p>TP_SUB</p></li>
<li><p>VNIOS</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The type is part of the base object.</p>
<p>The type cannot be updated.</p>
<p>type cannot be written.</p>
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
<tr class="row-even"><td><p>expiration_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>expiry_date</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>key</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>limit</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>limit_context</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>type</p></td>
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
