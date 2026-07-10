---
layout: "layouts/object.njk"
title: "discovery:status : Discovery Status object."
objectName: "discovery:status"
objectTitle: "Discovery Status object"
description: "The discovery status of discovered data"
sourcePath: "current/10.113.21.71/wapidoc/objects/discovery.status.html"
permalink: "/reference/objects/discovery-status/index.html"
---

## Purpose

The discovery status of discovered data

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/discovery:status` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/discovery:status` | Not supported for this object. |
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
<button id="tabs-69-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-69-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-69-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-69-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-69-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-69-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-69-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-69-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-69-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-69-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/discovery:status?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-69-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-69-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/discovery:status"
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
<div id="tabs-69-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-69-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/discovery:status?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-69-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-69-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/discovery:status?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "discovery:status/<object-reference>",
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

<section id="discovery-status-discovery-status-object">

<p>The discovery status of discovered data</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>This object does not support references.</p>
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
<p>The basic version of the object contains the field(s): <strong>address, name, network_view, status</strong>.</p>
<section id="address">
<h3>address</h3>
<dl class="wapi attribute">
<dt id="discovery:status.address">
address</dt>
<dd></dd></dl>

<p>The <a href="/reference/glossary/">IPv4 Address</a> or <a href="/reference/glossary/">IPv6 Address</a> of the device.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The address is part of the base object.</p>
<p>The address cannot be updated.</p>
<p>address cannot be written.</p>
</section>
<section id="cli-collection-enabled">
<h3>cli_collection_enabled</h3>
<dl class="wapi attribute">
<dt id="discovery:status.cli_collection_enabled">
cli_collection_enabled</dt>
<dd></dd></dl>

<p>Indicates if CLI collection is enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The cli_collection_enabled cannot be updated.</p>
<p>cli_collection_enabled cannot be written.</p>
</section>
<section id="cli-credential-info">
<h3>cli_credential_info</h3>
<dl class="wapi attribute">
<dt id="discovery:status.cli_credential_info">
cli_credential_info</dt>
<dd></dd></dl>

<p>The CLI credential status information of the device.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Status information</a> struct.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The cli_credential_info cannot be updated.</p>
<p>cli_credential_info cannot be written.</p>
</section>
<section id="existence-info">
<h3>existence_info</h3>
<dl class="wapi attribute">
<dt id="discovery:status.existence_info">
existence_info</dt>
<dd></dd></dl>

<p>The existence status information of the device.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Status information</a> struct.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The existence_info cannot be updated.</p>
<p>existence_info cannot be written.</p>
</section>
<section id="fingerprint-enabled">
<h3>fingerprint_enabled</h3>
<dl class="wapi attribute">
<dt id="discovery:status.fingerprint_enabled">
fingerprint_enabled</dt>
<dd></dd></dl>

<p>Indicates if DHCP finterprinting is enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The fingerprint_enabled cannot be updated.</p>
<p>fingerprint_enabled cannot be written.</p>
</section>
<section id="fingerprint-info">
<h3>fingerprint_info</h3>
<dl class="wapi attribute">
<dt id="discovery:status.fingerprint_info">
fingerprint_info</dt>
<dd></dd></dl>

<p>This DHCP finterprinting status information of the device.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Status information</a> struct.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The fingerprint_info cannot be updated.</p>
<p>fingerprint_info cannot be written.</p>
</section>
<section id="first-seen">
<h3>first_seen</h3>
<dl class="wapi attribute">
<dt id="discovery:status.first_seen">
first_seen</dt>
<dd></dd></dl>

<p>The timestamp when the device was first discovered.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The first_seen cannot be updated.</p>
<p>first_seen cannot be written.</p>
</section>
<section id="last-action">
<h3>last_action</h3>
<dl class="wapi attribute">
<dt id="discovery:status.last_action">
last_action</dt>
<dd></dd></dl>

<p>The timestamp of the last detected interface property change.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The last_action cannot be updated.</p>
<p>last_action cannot be written.</p>
</section>
<section id="last-seen">
<h3>last_seen</h3>
<dl class="wapi attribute">
<dt id="discovery:status.last_seen">
last_seen</dt>
<dd></dd></dl>

<p>The timestamp when the device was last discovered.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The last_seen cannot be updated.</p>
<p>last_seen cannot be written.</p>
</section>
<section id="last-timestamp">
<h3>last_timestamp</h3>
<dl class="wapi attribute">
<dt id="discovery:status.last_timestamp">
last_timestamp</dt>
<dd></dd></dl>

<p>The timestamp of the last executed action for the device.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The last_timestamp cannot be updated.</p>
<p>last_timestamp cannot be written.</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="discovery:status.name">
name</dt>
<dd></dd></dl>

<p>The name of the device.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The name is part of the base object.</p>
<p>The name cannot be updated.</p>
<p>name cannot be written.</p>
</section>
<section id="network-view">
<h3>network_view</h3>
<dl class="wapi attribute">
<dt id="discovery:status.network_view">
network_view</dt>
<dd></dd></dl>

<p>The name of the network view in which this device resides.</p>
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
<section id="reachable-info">
<h3>reachable_info</h3>
<dl class="wapi attribute">
<dt id="discovery:status.reachable_info">
reachable_info</dt>
<dd></dd></dl>

<p>The reachable status information of the device.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Status information</a> struct.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The reachable_info cannot be updated.</p>
<p>reachable_info cannot be written.</p>
</section>
<section id="sdn-collection-enabled">
<h3>sdn_collection_enabled</h3>
<dl class="wapi attribute">
<dt id="discovery:status.sdn_collection_enabled">
sdn_collection_enabled</dt>
<dd></dd></dl>

<p>Indicate whether SDN collection enabled for the device.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The sdn_collection_enabled cannot be updated.</p>
<p>sdn_collection_enabled cannot be written.</p>
</section>
<section id="sdn-collection-info">
<h3>sdn_collection_info</h3>
<dl class="wapi attribute">
<dt id="discovery:status.sdn_collection_info">
sdn_collection_info</dt>
<dd></dd></dl>

<p>Device SDN collection status information.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Status information</a> struct.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The sdn_collection_info cannot be updated.</p>
<p>sdn_collection_info cannot be written.</p>
</section>
<section id="snmp-collection-enabled">
<h3>snmp_collection_enabled</h3>
<dl class="wapi attribute">
<dt id="discovery:status.snmp_collection_enabled">
snmp_collection_enabled</dt>
<dd></dd></dl>

<p>Indicates if SNMP collection is enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The snmp_collection_enabled cannot be updated.</p>
<p>snmp_collection_enabled cannot be written.</p>
</section>
<section id="snmp-collection-info">
<h3>snmp_collection_info</h3>
<dl class="wapi attribute">
<dt id="discovery:status.snmp_collection_info">
snmp_collection_info</dt>
<dd></dd></dl>

<p>The SNMP collection status information of the device.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Status information</a> struct.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The snmp_collection_info cannot be updated.</p>
<p>snmp_collection_info cannot be written.</p>
</section>
<section id="snmp-credential-info">
<h3>snmp_credential_info</h3>
<dl class="wapi attribute">
<dt id="discovery:status.snmp_credential_info">
snmp_credential_info</dt>
<dd></dd></dl>

<p>The SNMP credential status information of the device.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Status information</a> struct.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The snmp_credential_info cannot be updated.</p>
<p>snmp_credential_info cannot be written.</p>
</section>
<section id="status">
<h3>status</h3>
<dl class="wapi attribute">
<dt id="discovery:status.status">
status</dt>
<dd></dd></dl>

<p>The overall status of the device.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>ERROR</p></li>
<li><p>NOT_REACHABLE</p></li>
<li><p>OK</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The status is part of the base object.</p>
<p>The status cannot be updated.</p>
<p>status cannot be written.</p>
</section>
<section id="type">
<h3>type</h3>
<dl class="wapi attribute">
<dt id="discovery:status.type">
type</dt>
<dd></dd></dl>

<p>The type of device.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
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
<tr class="row-even"><td><p>address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>: =</p></td>
</tr>
<tr class="row-odd"><td><p>cli_collection_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cli_credential_info</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>existence_info</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>fingerprint_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>fingerprint_info</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>first_seen</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>last_action</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>last_seen</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>last_timestamp</p></td>
<td><p>Timestamp</p></td>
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
<td><p>: =</p></td>
</tr>
<tr class="row-odd"><td><p>network_view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>reachable_info</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>sdn_collection_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>sdn_collection_info</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>snmp_collection_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>snmp_collection_info</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>snmp_credential_info</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>type</p></td>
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
