---
layout: "layouts/object.njk"
title: "msserver:dhcp : Microsoft Server DHCP properties object."
objectName: "msserver:dhcp"
objectTitle: "Microsoft Server DHCP properties object"
description: "This object represents a subset of the Microsoft Server DHCP properties."
sourcePath: "current/10.113.21.71/wapidoc/objects/msserver.dhcp.html"
permalink: "/reference/objects/msserver-dhcp/index.html"
---

## Purpose

This object represents a subset of the Microsoft Server DHCP properties.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/msserver:dhcp` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/msserver:dhcp` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

This object has no required create fields documented in the source reference, or creation is not supported.

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-227-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-227-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-227-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-227-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-227-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-227-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-227-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-227-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-227-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-227-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/msserver:dhcp?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-227-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-227-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/msserver:dhcp"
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
<div id="tabs-227-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-227-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/msserver:dhcp?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-227-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-227-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/msserver:dhcp?_return_fields%2B=comment&_max_results=25"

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

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-228-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-228-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-228-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-228-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-228-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-228-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-228-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-228-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-228-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-228-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{}' \
  "https://${WAPI_HOST}/wapi/v2.13.7/msserver:dhcp"
```

</div>
<div id="tabs-228-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-228-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/msserver:dhcp",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-228-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-228-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{}'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/msserver:dhcp"
```

</div>
<div id="tabs-228-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-228-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/msserver:dhcp"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body
```

</div>
</div>

## Success Response

Successful GET searches return a JSON list. Successful POST, PUT, and DELETE operations commonly return an object reference string unless return-field options request an object.

```json
[
  {
    "_ref": "msserver:dhcp/<object-reference>",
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

<section id="msserver-dhcp-microsoft-server-dhcp-properties-object">

<p>This object represents a subset of the Microsoft Server DHCP properties.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to msserver:dhcp are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a Microsoft Server DHCP properties object reference has the
following components:</p>
<blockquote><ul>
<li><p>The address of the Microsoft Server to which the DHCP properties apply.</p></li>
</ul>
</blockquote>
<p>Example: msserver:dhcp/ZG5zLm5ldHdvcmtfdmlldyQxMTk:1.0.0.1</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>
</section>
<section id="fields">
<h2>Fields</h2>
<p>These fields are actual members of the object;
thus, they can be requested by using _return_fields,
if the fields are readable.</p>
<p>The basic version of the object contains the field(s): <strong>address</strong>.</p>
<section id="address">
<h3>address</h3>
<dl class="wapi attribute">
<dt id="msserver:dhcp.address">
address</dt>
<dd></dd></dl>

<p>The address or FQDN of the DHCP Microsoft Server.</p>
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
<p>The address is part of the base object.</p>
<p>The address cannot be updated.</p>
<p>address cannot be written.</p>
</section>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="msserver:dhcp.comment">
comment</dt>
<dd></dd></dl>

<p>Comment from Microsoft Server</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The comment cannot be updated.</p>
<p>comment cannot be written.</p>
</section>
<section id="dhcp-utilization">
<h3>dhcp_utilization</h3>
<dl class="wapi attribute">
<dt id="msserver:dhcp.dhcp_utilization">
dhcp_utilization</dt>
<dd></dd></dl>

<p>The percentage of the total DHCP utilization of DHCP objects belonging
to the DHCP Microsoft Server multiplied by 1000. This is the percentage
of the total number of available IP addresses from all the DHCP objects
belonging to the DHCP Microsoft Server versus the total number of all IP
addresses in all of the DHCP objects on the DHCP Microsoft Server.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The dhcp_utilization cannot be updated.</p>
<p>dhcp_utilization cannot be written.</p>
</section>
<section id="dhcp-utilization-status">
<h3>dhcp_utilization_status</h3>
<dl class="wapi attribute">
<dt id="msserver:dhcp.dhcp_utilization_status">
dhcp_utilization_status</dt>
<dd></dd></dl>

<p>A string describing the utilization level of
DHCP objects that belong to the DHCP Microsoft Server.</p>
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
<p>The dhcp_utilization_status cannot be updated.</p>
<p>dhcp_utilization_status cannot be written.</p>
</section>
<section id="dynamic-hosts">
<h3>dynamic_hosts</h3>
<dl class="wapi attribute">
<dt id="msserver:dhcp.dynamic_hosts">
dynamic_hosts</dt>
<dd></dd></dl>

<p>The total number of DHCP leases issued for the DHCP objects on the
DHCP Microsoft Server.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The dynamic_hosts cannot be updated.</p>
<p>dynamic_hosts cannot be written.</p>
</section>
<section id="last-sync-ts">
<h3>last_sync_ts</h3>
<dl class="wapi attribute">
<dt id="msserver:dhcp.last_sync_ts">
last_sync_ts</dt>
<dd></dd></dl>

<p>Timestamp of the last synchronization attempt</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The last_sync_ts cannot be updated.</p>
<p>last_sync_ts cannot be written.</p>
</section>
<section id="login-name">
<h3>login_name</h3>
<dl class="wapi attribute">
<dt id="msserver:dhcp.login_name">
login_name</dt>
<dd></dd></dl>

<p>The login name of the DHCP Microsoft Server.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>login_name is associated with the field <a href="#legacy-link-#msserver-dhcp-use-login">use_login</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="login-password">
<h3>login_password</h3>
<dl class="wapi attribute">
<dt id="msserver:dhcp.login_password">
login_password</dt>
<dd></dd></dl>

<p>The login password of the DHCP Microsoft Server.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>login_password is associated with the field <a href="#legacy-link-#msserver-dhcp-use-login">use_login</a> (see <a href="/reference/glossary/">use flag</a>).</p>
<p>login_password is not readable.</p>
</section>
<section id="network-view">
<h3>network_view</h3>
<dl class="wapi attribute">
<dt id="msserver:dhcp.network_view">
network_view</dt>
<dd></dd></dl>

<p>Network view to update</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The network_view cannot be updated.</p>
<p>network_view cannot be written.</p>
</section>
<section id="next-sync-control">
<h3>next_sync_control</h3>
<dl class="wapi attribute">
<dt id="msserver:dhcp.next_sync_control">
next_sync_control</dt>
<dd></dd></dl>

<p>Defines what control to apply on the DHCP server</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>NONE</p></li>
<li><p>START</p></li>
<li><p>STOP</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="read-only">
<h3>read_only</h3>
<dl class="wapi attribute">
<dt id="msserver:dhcp.read_only">
read_only</dt>
<dd></dd></dl>

<p>Whether Microsoft server is read only</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The read_only cannot be updated.</p>
<p>read_only cannot be written.</p>
</section>
<section id="server-name">
<h3>server_name</h3>
<dl class="wapi attribute">
<dt id="msserver:dhcp.server_name">
server_name</dt>
<dd></dd></dl>

<p>Microsoft server address</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The server_name cannot be updated.</p>
<p>server_name cannot be written.</p>
</section>
<section id="static-hosts">
<h3>static_hosts</h3>
<dl class="wapi attribute">
<dt id="msserver:dhcp.static_hosts">
static_hosts</dt>
<dd></dd></dl>

<p>The number of static DHCP addresses configured in DHCP objects that
belong to the DHCP Microsoft Server.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The static_hosts cannot be updated.</p>
<p>static_hosts cannot be written.</p>
</section>
<section id="status">
<h3>status</h3>
<dl class="wapi attribute">
<dt id="msserver:dhcp.status">
status</dt>
<dd></dd></dl>

<p>Status of the Microsoft DHCP Service</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>FAILED</p></li>
<li><p>INACTIVE</p></li>
<li><p>OFFLINE</p></li>
<li><p>UNKNOWN</p></li>
<li><p>WARNING</p></li>
<li><p>WORKING</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="status-detail">
<h3>status_detail</h3>
<dl class="wapi attribute">
<dt id="msserver:dhcp.status_detail">
status_detail</dt>
<dd></dd></dl>

<p>Detailed status of the DHCP status</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The status_detail cannot be updated.</p>
<p>status_detail cannot be written.</p>
</section>
<section id="status-last-updated">
<h3>status_last_updated</h3>
<dl class="wapi attribute">
<dt id="msserver:dhcp.status_last_updated">
status_last_updated</dt>
<dd></dd></dl>

<p>Timestamp of the last update</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The status_last_updated cannot be updated.</p>
<p>status_last_updated cannot be written.</p>
</section>
<section id="supports-failover">
<h3>supports_failover</h3>
<dl class="wapi attribute">
<dt id="msserver:dhcp.supports_failover">
supports_failover</dt>
<dd></dd></dl>

<p>Flag indicating if the DHCP supports Failover</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The supports_failover cannot be updated.</p>
<p>supports_failover cannot be written.</p>
</section>
<section id="synchronization-interval">
<h3>synchronization_interval</h3>
<dl class="wapi attribute">
<dt id="msserver:dhcp.synchronization_interval">
synchronization_interval</dt>
<dd></dd></dl>

<p>The minimum number of minutes between two synchronizations.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>2</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>synchronization_interval is associated with the field <a href="#legacy-link-#msserver-dhcp-use-synchronization-interval">use_synchronization_interval</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="total-hosts">
<h3>total_hosts</h3>
<dl class="wapi attribute">
<dt id="msserver:dhcp.total_hosts">
total_hosts</dt>
<dd></dd></dl>

<p>The total number of DHCP addresses configured in DHCP objects that
belong to the DHCP Microsoft Server.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The total_hosts cannot be updated.</p>
<p>total_hosts cannot be written.</p>
</section>
<section id="use-login">
<h3>use_login</h3>
<dl class="wapi attribute">
<dt id="msserver:dhcp.use_login">
use_login</dt>
<dd></dd></dl>

<p>Use flag for: login_name
, login_password</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-synchronization-interval">
<h3>use_synchronization_interval</h3>
<dl class="wapi attribute">
<dt id="msserver:dhcp.use_synchronization_interval">
use_synchronization_interval</dt>
<dd></dd></dl>

<p>Use flag for: synchronization_interval</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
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
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dhcp_utilization</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dhcp_utilization_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dynamic_hosts</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>last_sync_ts</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>login_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>login_password</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>network_view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>next_sync_control</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>read_only</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>server_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>static_hosts</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>status_detail</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>status_last_updated</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>supports_failover</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>synchronization_interval</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>total_hosts</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_login</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_synchronization_interval</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
</section>
