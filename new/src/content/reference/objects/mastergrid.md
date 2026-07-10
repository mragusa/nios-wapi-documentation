---
layout: "layouts/object.njk"
title: "mastergrid : Master Grid object."
objectName: "mastergrid"
objectTitle: "Master Grid object"
description: "This object represents the Master Grid. The Master Grid object is automatically generated when a Grid successfully joins the Master Grid."
sourcePath: "current/10.113.21.71/wapidoc/objects/mastergrid.html"
permalink: "/reference/objects/mastergrid/index.html"
---

## Purpose

This object represents the Master Grid. The Master Grid object is automatically generated when a Grid successfully joins the Master Grid.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/mastergrid` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/mastergrid` | Not supported for this object. |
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
<button id="tabs-211-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-211-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-211-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-211-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-211-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-211-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-211-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-211-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-211-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-211-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/mastergrid?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-211-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-211-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/mastergrid"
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
<div id="tabs-211-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-211-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/mastergrid?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-211-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-211-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/mastergrid?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "mastergrid/<object-reference>",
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

<section id="mastergrid-master-grid-object">

<p>This object represents the Master Grid. The Master Grid object is automatically
generated when a Grid successfully joins the Master Grid.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to mastergrid are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a Master Grid object reference has the following components:</p>
<blockquote><ul>
<li><p>The address of the Master Grid.</p></li>
</ul>
</blockquote>
<p>Example: mastergrid/ZG5zLm5ldHdvcmtfdmlldyQxMTk:10.0.0.1</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Permissions</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>
</section>
<section id="fields">
<h2>Fields</h2>
<p>These fields are actual members of the object;
thus, they can be requested by using _return_fields,
if the fields are readable.</p>
<p>The basic version of the object contains the field(s): <strong>address, discovery_sync_disabled, enable, joined, port</strong>.</p>
<section id="address">
<h3>address</h3>
<dl class="wapi attribute">
<dt id="mastergrid.address">
address</dt>
<dd></dd></dl>

<p>IP Address or FQDN to use to contact the SGM</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The address is part of the base object.</p>
</section>
<section id="connection-disabled">
<h3>connection_disabled</h3>
<dl class="wapi attribute">
<dt id="mastergrid.connection_disabled">
connection_disabled</dt>
<dd></dd></dl>

<p>Indicates whether the sub-grid is currently
disabled (true) or not (false).</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="connection-timestamp">
<h3>connection_timestamp</h3>
<dl class="wapi attribute">
<dt id="mastergrid.connection_timestamp">
connection_timestamp</dt>
<dd></dd></dl>

<p>Timestamp of the beginning of the current VPN connection with the SGM.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The connection_timestamp cannot be updated.</p>
<p>connection_timestamp cannot be written.</p>
</section>
<section id="detached">
<h3>detached</h3>
<dl class="wapi attribute">
<dt id="mastergrid.detached">
detached</dt>
<dd></dd></dl>

<p>Indicate detached state of subgrid with MGM.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The detached cannot be updated.</p>
<p>detached cannot be written.</p>
</section>
<section id="discovery-sync-disabled">
<h3>discovery_sync_disabled</h3>
<dl class="wapi attribute">
<dt id="mastergrid.discovery_sync_disabled">
discovery_sync_disabled</dt>
<dd></dd></dl>

<p>Enable/Disable discovery service.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The discovery_sync_disabled is part of the base object.</p>
</section>
<section id="enable">
<h3>enable</h3>
<dl class="wapi attribute">
<dt id="mastergrid.enable">
enable</dt>
<dd></dd></dl>

<p>Enable/Disable SuperGrid membership feature</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The enable is part of the base object.</p>
</section>
<section id="join-status">
<h3>join_status</h3>
<dl class="wapi attribute">
<dt id="mastergrid.join_status">
join_status</dt>
<dd></dd></dl>

<p>Gives the overall status of the Super Grid connectivity</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>FAILED</p></li>
<li><p>INACTIVE</p></li>
<li><p>WARNING</p></li>
<li><p>WORKING</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The join_status cannot be updated.</p>
<p>join_status cannot be written.</p>
</section>
<section id="join-token">
<h3>join_token</h3>
<dl class="wapi attribute">
<dt id="mastergrid.join_token">
join_token</dt>
<dd></dd></dl>

<p>Sub grid join token value.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The join_token cannot be updated.</p>
<p>join_token cannot be written.</p>
</section>
<section id="join-token-expiration">
<h3>join_token_expiration</h3>
<dl class="wapi attribute">
<dt id="mastergrid.join_token_expiration">
join_token_expiration</dt>
<dd></dd></dl>

<p>Timestamp when the sub grid join token expires.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The join_token_expiration cannot be updated.</p>
<p>join_token_expiration cannot be written.</p>
</section>
<section id="joined">
<h3>joined</h3>
<dl class="wapi attribute">
<dt id="mastergrid.joined">
joined</dt>
<dd></dd></dl>

<p>Indicates whether the sub-grid is currently joined or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The joined is part of the base object.</p>
<p>The joined cannot be updated.</p>
<p>joined cannot be written.</p>
</section>
<section id="last-event">
<h3>last_event</h3>
<dl class="wapi attribute">
<dt id="mastergrid.last_event">
last_event</dt>
<dd></dd></dl>

<p>Last event notified by the Super Grid Master.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>ATTACH</p></li>
<li><p>DETACH</p></li>
<li><p>DISABLE</p></li>
<li><p>EVICT</p></li>
<li><p>MESSAGE</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The last_event cannot be updated.</p>
<p>last_event cannot be written.</p>
</section>
<section id="last-event-details">
<h3>last_event_details</h3>
<dl class="wapi attribute">
<dt id="mastergrid.last_event_details">
last_event_details</dt>
<dd></dd></dl>

<p>additional details on the event.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The last_event_details cannot be updated.</p>
<p>last_event_details cannot be written.</p>
</section>
<section id="last-sync-timestamp">
<h3>last_sync_timestamp</h3>
<dl class="wapi attribute">
<dt id="mastergrid.last_sync_timestamp">
last_sync_timestamp</dt>
<dd></dd></dl>

<p>Timestamp of the last synchronization with the SGM.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The last_sync_timestamp cannot be updated.</p>
<p>last_sync_timestamp cannot be written.</p>
</section>
<section id="mgm-communication-mode">
<h3>mgm_communication_mode</h3>
<dl class="wapi attribute">
<dt id="mastergrid.mgm_communication_mode">
mgm_communication_mode</dt>
<dd></dd></dl>

<p>MGM Communication Mode.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>MODE1</p></li>
<li><p>MODE2</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The mgm_communication_mode cannot be updated.</p>
<p>mgm_communication_mode cannot be written.</p>
</section>
<section id="port">
<h3>port</h3>
<dl class="wapi attribute">
<dt id="mastergrid.port">
port</dt>
<dd></dd></dl>

<p>Alternate port number to use when connecting
to the VPN endpoint.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>1194</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The port is part of the base object.</p>
</section>
<section id="use-mgmt-port">
<h3>use_mgmt_port</h3>
<dl class="wapi attribute">
<dt id="mastergrid.use_mgmt_port">
use_mgmt_port</dt>
<dd></dd></dl>

<p>Indicates whether to use the management port
to connect to the SGM.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The use_mgmt_port cannot be updated.</p>
<p>use_mgmt_port cannot be written.</p>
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
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>connection_disabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>connection_timestamp</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>detached</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>discovery_sync_disabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>enable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>join_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>join_token</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>join_token_expiration</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>joined</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>last_event</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>last_event_details</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>last_sync_timestamp</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>mgm_communication_mode</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>port</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>use_mgmt_port</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
</section>
