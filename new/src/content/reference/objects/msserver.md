---
layout: "layouts/object.njk"
title: "msserver : Microsoft Server object."
objectName: "msserver"
objectTitle: "Microsoft Server object"
description: "This object represents the Microsoft Server."
sourcePath: "current/10.113.21.71/wapidoc/objects/msserver.html"
permalink: "/reference/objects/msserver/index.html"
---

## Purpose

This object represents the Microsoft Server.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/msserver` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/msserver` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `address`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-231-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-231-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-231-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-231-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-231-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-231-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-231-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-231-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-231-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-231-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/msserver?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-231-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-231-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/msserver"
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
<div id="tabs-231-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-231-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/msserver?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-231-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-231-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/msserver?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-232-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-232-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-232-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-232-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-232-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-232-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-232-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-232-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-232-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-232-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "address": "<address>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/msserver"
```

</div>
<div id="tabs-232-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-232-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "address": "<address>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/msserver",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-232-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-232-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "address": "<address>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/msserver"
```

</div>
<div id="tabs-232-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-232-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "address": "<address>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/msserver"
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
    "_ref": "msserver/<object-reference>",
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

<section id="msserver-microsoft-server-object">

<p>This object represents the Microsoft Server.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to msserver are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a Microsoft Server object reference has the following
components:</p>
<blockquote><ul>
<li><p>The address of the Microsoft Server.</p></li>
</ul>
</blockquote>
<p>Example: msserver/ZG5zLm5ldHdvcmtfdmlldyQxMTk:1.0.0.1</p>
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
<p>The following fields are required to create this object:</p>
<table class="docutils align-default">
<colgroup>
<col />
<col />
</colgroup>
<thead>
<tr class="row-odd"><th class="head"><p>Field</p></th>
<th class="head"><p>Notes</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even"><td><p>address</p></td>
<td></td>
</tr>
</tbody>
</table>
<section id="ad-domain">
<h3>ad_domain</h3>
<dl class="wapi attribute">
<dt id="msserver.ad_domain">
ad_domain</dt>
<dd></dd></dl>

<p>The Active Directory domain to which this server belongs
(if applicable).</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The ad_domain cannot be updated.</p>
<p>ad_domain cannot be written.</p>
</section>
<section id="ad-sites">
<h3>ad_sites</h3>
<dl class="wapi attribute">
<dt id="msserver.ad_sites">
ad_sites</dt>
<dd></dd></dl>

<p>The Active Directory Sites information</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Microsoft Server AD Sites</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ad-user">
<h3>ad_user</h3>
<dl class="wapi attribute">
<dt id="msserver.ad_user">
ad_user</dt>
<dd></dd></dl>

<p>The Active Directory User synchronization information.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Microsoft Server AD user</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="address">
<h3>address</h3>
<dl class="wapi attribute">
<dt id="msserver.address">
address</dt>
<dd></dd></dl>

<p>The address or FQDN of the server.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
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
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="msserver.comment">
comment</dt>
<dd></dd></dl>

<p>User comments for this Microsoft Server</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="connection-status">
<h3>connection_status</h3>
<dl class="wapi attribute">
<dt id="msserver.connection_status">
connection_status</dt>
<dd></dd></dl>

<p>Result of the last RPC connection attempt made</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The connection_status cannot be updated.</p>
<p>connection_status cannot be written.</p>
</section>
<section id="connection-status-detail">
<h3>connection_status_detail</h3>
<dl class="wapi attribute">
<dt id="msserver.connection_status_detail">
connection_status_detail</dt>
<dd></dd></dl>

<p>Detail of the last connection attempt made</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The connection_status_detail cannot be updated.</p>
<p>connection_status_detail cannot be written.</p>
</section>
<section id="dhcp-server">
<h3>dhcp_server</h3>
<dl class="wapi attribute">
<dt id="msserver.dhcp_server">
dhcp_server</dt>
<dd></dd></dl>

<p>RW fields needed for DHCP purposes at Microsoft Server level</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Microsoft Server DHCP Properties struct for MsServer Object</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="disabled">
<h3>disabled</h3>
<dl class="wapi attribute">
<dt id="msserver.disabled">
disabled</dt>
<dd></dd></dl>

<p>Allow/forbids usage of this Microsoft Server</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dns-server">
<h3>dns_server</h3>
<dl class="wapi attribute">
<dt id="msserver.dns_server">
dns_server</dt>
<dd></dd></dl>

<p>Structure containing DNS information</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Microsoft server  DNS</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dns-view">
<h3>dns_view</h3>
<dl class="wapi attribute">
<dt id="msserver.dns_view">
dns_view</dt>
<dd></dd></dl>

<p>Reference to the DNS view</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="extattrs">
<h3>extattrs</h3>
<dl class="wapi attribute">
<dt id="msserver.extattrs">
extattrs</dt>
<dd></dd></dl>

<p>Extensible attributes associated with the object.</p>
<p>For valid values for extensible attributes,
see <a href="/workflows/extensible-attributes/">the following information</a>.</p>
<p><strong>Type</strong></p>
<p>Extensible attributes.</p>
<p>This field allows +/- to be specified as part of the field name when updating the object, see <a href="/workflows/extensible-attributes/">the following information</a>.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>For how to search extensible attributes, see <a href="/workflows/extensible-attributes/">the following information</a>.</p>
</section>
<section id="grid-member">
<h3>grid_member</h3>
<dl class="wapi attribute">
<dt id="msserver.grid_member">
grid_member</dt>
<dd></dd></dl>

<p>eference to the assigned grid member</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="last-seen">
<h3>last_seen</h3>
<dl class="wapi attribute">
<dt id="msserver.last_seen">
last_seen</dt>
<dd></dd></dl>

<p>Timestamp of the last message received</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The last_seen cannot be updated.</p>
<p>last_seen cannot be written.</p>
</section>
<section id="log-destination">
<h3>log_destination</h3>
<dl class="wapi attribute">
<dt id="msserver.log_destination">
log_destination</dt>
<dd></dd></dl>

<p>Directs logging of sync messages either to syslog or mslog</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>MSLOG</p></li>
<li><p>SYSLOG</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>log_destination is associated with the field <a href="#legacy-link-#msserver-use-log-destination">use_log_destination</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="log-level">
<h3>log_level</h3>
<dl class="wapi attribute">
<dt id="msserver.log_level">
log_level</dt>
<dd></dd></dl>

<p>Log level for this Microsoft Server</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>ADVANCED</p></li>
<li><p>FULL</p></li>
<li><p>MINIMUM</p></li>
<li><p>NORMAL</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="login-name">
<h3>login_name</h3>
<dl class="wapi attribute">
<dt id="msserver.login_name">
login_name</dt>
<dd></dd></dl>

<p>Microsoft Server login name, with optional domainname</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="login-password">
<h3>login_password</h3>
<dl class="wapi attribute">
<dt id="msserver.login_password">
login_password</dt>
<dd></dd></dl>

<p>Microsoft Server login password</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>login_password is not readable.</p>
</section>
<section id="managing-member">
<h3>managing_member</h3>
<dl class="wapi attribute">
<dt id="msserver.managing_member">
managing_member</dt>
<dd></dd></dl>

<p>Hostname of grid member managing this Microsoft Server</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The managing_member cannot be updated.</p>
<p>managing_member cannot be written.</p>
</section>
<section id="ms-max-connection">
<h3>ms_max_connection</h3>
<dl class="wapi attribute">
<dt id="msserver.ms_max_connection">
ms_max_connection</dt>
<dd></dd></dl>

<p>Maximum number of connections to MS server</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>10</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ms_max_connection is associated with the field <a href="#legacy-link-#msserver-use-ms-max-connection">use_ms_max_connection</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ms-rpc-timeout-in-seconds">
<h3>ms_rpc_timeout_in_seconds</h3>
<dl class="wapi attribute">
<dt id="msserver.ms_rpc_timeout_in_seconds">
ms_rpc_timeout_in_seconds</dt>
<dd></dd></dl>

<p>Timeout in seconds of RPC connections for this MS Server</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>60</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ms_rpc_timeout_in_seconds is associated with the field <a href="#legacy-link-#msserver-use-ms-rpc-timeout-in-seconds">use_ms_rpc_timeout_in_seconds</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="network-view">
<h3>network_view</h3>
<dl class="wapi attribute">
<dt id="msserver.network_view">
network_view</dt>
<dd></dd></dl>

<p>Reference to the network view</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>default</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="read-only">
<h3>read_only</h3>
<dl class="wapi attribute">
<dt id="msserver.read_only">
read_only</dt>
<dd></dd></dl>

<p>Enable read-only management for this Microsoft Server</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="root-ad-domain">
<h3>root_ad_domain</h3>
<dl class="wapi attribute">
<dt id="msserver.root_ad_domain">
root_ad_domain</dt>
<dd></dd></dl>

<p>The root Active Directory domain to which this server belongs
(if applicable).</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The root_ad_domain cannot be updated.</p>
<p>root_ad_domain cannot be written.</p>
</section>
<section id="server-name">
<h3>server_name</h3>
<dl class="wapi attribute">
<dt id="msserver.server_name">
server_name</dt>
<dd></dd></dl>

<p>Gives the server name as reported by itself</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The server_name cannot be updated.</p>
<p>server_name cannot be written.</p>
</section>
<section id="synchronization-min-delay">
<h3>synchronization_min_delay</h3>
<dl class="wapi attribute">
<dt id="msserver.synchronization_min_delay">
synchronization_min_delay</dt>
<dd></dd></dl>

<p>Minimum number of minutes between two synchronizations</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>2</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="synchronization-status">
<h3>synchronization_status</h3>
<dl class="wapi attribute">
<dt id="msserver.synchronization_status">
synchronization_status</dt>
<dd></dd></dl>

<p>Synchronization status summary</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>ERROR</p></li>
<li><p>OK</p></li>
<li><p>WARNING</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The synchronization_status cannot be updated.</p>
<p>synchronization_status cannot be written.</p>
</section>
<section id="synchronization-status-detail">
<h3>synchronization_status_detail</h3>
<dl class="wapi attribute">
<dt id="msserver.synchronization_status_detail">
synchronization_status_detail</dt>
<dd></dd></dl>

<p>Detail status if synchronization_status is ERROR</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The synchronization_status_detail cannot be updated.</p>
<p>synchronization_status_detail cannot be written.</p>
</section>
<section id="use-log-destination">
<h3>use_log_destination</h3>
<dl class="wapi attribute">
<dt id="msserver.use_log_destination">
use_log_destination</dt>
<dd></dd></dl>

<p>Override log_destination inherited from grid level</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-ms-max-connection">
<h3>use_ms_max_connection</h3>
<dl class="wapi attribute">
<dt id="msserver.use_ms_max_connection">
use_ms_max_connection</dt>
<dd></dd></dl>

<p>Override grid ms_max_connection setting</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-ms-rpc-timeout-in-seconds">
<h3>use_ms_rpc_timeout_in_seconds</h3>
<dl class="wapi attribute">
<dt id="msserver.use_ms_rpc_timeout_in_seconds">
use_ms_rpc_timeout_in_seconds</dt>
<dd></dd></dl>

<p>Flag to override cluster RPC timeout</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="version">
<h3>version</h3>
<dl class="wapi attribute">
<dt id="msserver.version">
version</dt>
<dd></dd></dl>

<p>Version of the Microsoft Server</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The version cannot be updated.</p>
<p>version cannot be written.</p>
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
<tr class="row-even"><td><p>ad_domain</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ad_sites</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ad_user</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>address</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>connection_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>connection_status_detail</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dhcp_server</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>disabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns_server</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns_view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>extattrs</p></td>
<td><p>Extattr</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>ext</p></td>
</tr>
<tr class="row-even"><td><p>grid_member</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>last_seen</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>log_destination</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>log_level</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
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
<tr class="row-even"><td><p>managing_member</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ms_max_connection</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ms_rpc_timeout_in_seconds</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>network_view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>read_only</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>root_ad_domain</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>server_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>synchronization_min_delay</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>synchronization_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>synchronization_status_detail</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_log_destination</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ms_max_connection</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ms_rpc_timeout_in_seconds</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>version</p></td>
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
