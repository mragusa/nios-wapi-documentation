---
layout: "layouts/object.njk"
title: "dhcpfailover : DHCP Failover Association object."
objectName: "dhcpfailover"
objectTitle: "DHCP Failover Association object"
description: "DHCP failover is a protocol designed to allow a backup DHCP server to take over for a main server if the main server is taken off the network for any reason. DHCP failover can be used to configure two DHCP servers to operate as a redundant pair."
sourcePath: "current/10.113.21.71/wapidoc/objects/dhcpfailover.html"
permalink: "/reference/objects/dhcpfailover/index.html"
---

## Purpose

DHCP failover is a protocol designed to allow a backup DHCP server to take over for a main server if the main server is taken off the network for any reason. DHCP failover can be used to configure two DHCP servers to operate as a redundant pair.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/dhcpfailover` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/dhcpfailover` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `ms_failover_partner`
- `ms_server`
- `name`
- `primary`
- `primary_server_type`
- `secondary`
- `secondary_server_type`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-51-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-51-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-51-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-51-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-51-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-51-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-51-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-51-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-51-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-51-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dhcpfailover?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-51-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-51-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/dhcpfailover"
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
<div id="tabs-51-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-51-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dhcpfailover?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-51-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-51-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/dhcpfailover?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-52-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-52-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-52-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-52-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-52-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-52-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-52-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-52-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-52-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-52-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "ms_failover_partner": "<ms_failover_partner>",   "ms_server": "<ms_server>",   "name": "<name>",   "primary": "<primary>",   "primary_server_type": "<primary_server_type>",   "secondary": "<secondary>",   "secondary_server_type": "<secondary_server_type>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/dhcpfailover"
```

</div>
<div id="tabs-52-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-52-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "ms_failover_partner": "<ms_failover_partner>",
  "ms_server": "<ms_server>",
  "name": "<name>",
  "primary": "<primary>",
  "primary_server_type": "<primary_server_type>",
  "secondary": "<secondary>",
  "secondary_server_type": "<secondary_server_type>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/dhcpfailover",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-52-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-52-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "ms_failover_partner": "<ms_failover_partner>",   "ms_server": "<ms_server>",   "name": "<name>",   "primary": "<primary>",   "primary_server_type": "<primary_server_type>",   "secondary": "<secondary>",   "secondary_server_type": "<secondary_server_type>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dhcpfailover"
```

</div>
<div id="tabs-52-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-52-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "ms_failover_partner": "<ms_failover_partner>",
  "ms_server": "<ms_server>",
  "name": "<name>",
  "primary": "<primary>",
  "primary_server_type": "<primary_server_type>",
  "secondary": "<secondary>",
  "secondary_server_type": "<secondary_server_type>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/dhcpfailover"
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
    "_ref": "dhcpfailover/<object-reference>",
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

<section id="dhcpfailover-dhcp-failover-association-object">

<p>DHCP failover is a protocol designed to allow a backup DHCP server to take
over for a main server if the main server is taken off the network for any
reason. DHCP failover can be used to configure two DHCP servers to operate
as a redundant pair.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to dhcpfailover are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the dhcpfailover object reference has the
following components:</p>
<blockquote><ul>
<li><p>Name of the DHCP Failover Association object</p></li>
<li><p>Address of the primary Microsoft Server object, if you create failover
association between two Microsoft Servers</p></li>
</ul>
</blockquote>
<p>Example: dhcpfailover/ZG5zLm5ldHdvcmtfdmlldyQxMTk:dhcpf1</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Scheduling</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>
</section>
<section id="fields">
<h2>Fields</h2>
<p>These fields are actual members of the object;
thus, they can be requested by using _return_fields,
if the fields are readable.</p>
<p>The basic version of the object contains the field(s): <strong>name</strong>.</p>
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
<tr class="row-even"><td><p>ms_failover_partner</p></td>
<td><p>See the field description for more information</p></td>
</tr>
<tr class="row-odd"><td><p>ms_server</p></td>
<td><p>See the field description for more information</p></td>
</tr>
<tr class="row-even"><td><p>name</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>primary</p></td>
<td><p>See the field description for more information</p></td>
</tr>
<tr class="row-even"><td><p>primary_server_type</p></td>
<td><p>See the field description for more information</p></td>
</tr>
<tr class="row-odd"><td><p>secondary</p></td>
<td><p>See the field description for more information</p></td>
</tr>
<tr class="row-even"><td><p>secondary_server_type</p></td>
<td><p>See the field description for more information</p></td>
</tr>
</tbody>
</table>
<section id="association-type">
<h3>association_type</h3>
<dl class="wapi attribute">
<dt id="dhcpfailover.association_type">
association_type</dt>
<dd></dd></dl>

<p>The value indicating whether the failover assoctaion is Microsoft or
Grid based. This is a read-only attribute.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>GRID</p></li>
<li><p>MS</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The association_type cannot be updated.</p>
<p>association_type cannot be written.</p>
</section>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="dhcpfailover.comment">
comment</dt>
<dd></dd></dl>

<p>A descriptive comment about a DHCP failover object.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
</section>
<section id="extattrs">
<h3>extattrs</h3>
<dl class="wapi attribute">
<dt id="dhcpfailover.extattrs">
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
<section id="failover-port">
<h3>failover_port</h3>
<dl class="wapi attribute">
<dt id="dhcpfailover.failover_port">
failover_port</dt>
<dd></dd></dl>

<p>Determines the TCP port on which the server should listen for
connections from its failover peer. Valid values are between 1 and
63999.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>647</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>failover_port is associated with the field <a href="#legacy-link-#dhcpfailover-use-failover-port">use_failover_port</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="load-balance-split">
<h3>load_balance_split</h3>
<dl class="wapi attribute">
<dt id="dhcpfailover.load_balance_split">
load_balance_split</dt>
<dd></dd></dl>

<p>A load balancing split value of a DHCP failover object. Specify the
value of the maximum load balancing delay in a 8-bit integer format
(range from 0 to 256).</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>128</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="max-client-lead-time">
<h3>max_client_lead_time</h3>
<dl class="wapi attribute">
<dt id="dhcpfailover.max_client_lead_time">
max_client_lead_time</dt>
<dd></dd></dl>

<p>The maximum client lead time value of a DHCP failover object. Specify
the value of the maximum client lead time in a 32-bit integer format
(range from 0 to 4294967295) that represents the duration in seconds.
Valid values are between 1 and 4294967295.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>3600</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="max-load-balance-delay">
<h3>max_load_balance_delay</h3>
<dl class="wapi attribute">
<dt id="dhcpfailover.max_load_balance_delay">
max_load_balance_delay</dt>
<dd></dd></dl>

<p>The maximum load balancing delay value of a DHCP failover object.
Specify the value of the maximum load balancing delay in a 32-bit
integer format (range from 0 to 4294967295) that represents the duration
in seconds. Valid values are between 1 and 4294967295.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>3</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="max-response-delay">
<h3>max_response_delay</h3>
<dl class="wapi attribute">
<dt id="dhcpfailover.max_response_delay">
max_response_delay</dt>
<dd></dd></dl>

<p>The maximum response delay value of a DHCP failover object. Specify the
value of the maximum response delay in a 32-bit integer format
(range from 0 to 4294967295) that represents the duration in seconds.
Valid values are between 1 and 4294967295.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>60</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="max-unacked-updates">
<h3>max_unacked_updates</h3>
<dl class="wapi attribute">
<dt id="dhcpfailover.max_unacked_updates">
max_unacked_updates</dt>
<dd></dd></dl>

<p>The maximum number of unacked updates value of a DHCP failover object.
Specify the value of the maximum number of unacked updates in a 32-bit
integer format (range from 0 to 4294967295) that represents the number
of messages. Valid values are between 1 and 4294967295.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>10</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ms-association-mode">
<h3>ms_association_mode</h3>
<dl class="wapi attribute">
<dt id="dhcpfailover.ms_association_mode">
ms_association_mode</dt>
<dd></dd></dl>

<p>The value that indicates whether the failover association is read-write
or read-only. This is a read-only attribute.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>RO</p></li>
<li><p>RW</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The ms_association_mode cannot be updated.</p>
<p>ms_association_mode cannot be written.</p>
</section>
<section id="ms-enable-authentication">
<h3>ms_enable_authentication</h3>
<dl class="wapi attribute">
<dt id="dhcpfailover.ms_enable_authentication">
ms_enable_authentication</dt>
<dd></dd></dl>

<p>Determines if the authentication for the failover association is enabled
or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ms-enable-switchover-interval">
<h3>ms_enable_switchover_interval</h3>
<dl class="wapi attribute">
<dt id="dhcpfailover.ms_enable_switchover_interval">
ms_enable_switchover_interval</dt>
<dd></dd></dl>

<p>Determines if the switchover interval is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ms-failover-mode">
<h3>ms_failover_mode</h3>
<dl class="wapi attribute">
<dt id="dhcpfailover.ms_failover_mode">
ms_failover_mode</dt>
<dd></dd></dl>

<p>The mode for the failover association.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>HOTSTANDBY</p></li>
<li><p>LOADBALANCE</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>LOADBALANCE</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ms-failover-partner">
<h3>ms_failover_partner</h3>
<dl class="wapi attribute">
<dt id="dhcpfailover.ms_failover_partner">
ms_failover_partner</dt>
<dd></dd></dl>

<p>Failover partner defined in the association with the Microsoft
Server.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The field is required only when creating a DHCP failover object associated with a Microsoft Server.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The ms_failover_partner cannot be updated.</p>
</section>
<section id="ms-hotstandby-partner-role">
<h3>ms_hotstandby_partner_role</h3>
<dl class="wapi attribute">
<dt id="dhcpfailover.ms_hotstandby_partner_role">
ms_hotstandby_partner_role</dt>
<dd></dd></dl>

<p>The partner role in the case of HotStandby.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>ACTIVE</p></li>
<li><p>PASSIVE</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ms-is-conflict">
<h3>ms_is_conflict</h3>
<dl class="wapi attribute">
<dt id="dhcpfailover.ms_is_conflict">
ms_is_conflict</dt>
<dd></dd></dl>

<p>Determines if the matching Microsfot failover association (if any) is in
synchronization (False) or not (True). If there is no matching failover
association the returned values is False. This is a read-only
attribute.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The ms_is_conflict cannot be updated.</p>
<p>ms_is_conflict cannot be written.</p>
</section>
<section id="ms-previous-state">
<h3>ms_previous_state</h3>
<dl class="wapi attribute">
<dt id="dhcpfailover.ms_previous_state">
ms_previous_state</dt>
<dd></dd></dl>

<p>The previous failover association state. This is a read-only attribute.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>COMMUNICATION_INT</p></li>
<li><p>CONFLICT_DONE</p></li>
<li><p>INIT</p></li>
<li><p>NORMAL</p></li>
<li><p>NO_STATE</p></li>
<li><p>PARTNER_DOWN</p></li>
<li><p>POTENTIAL_CONFLICT</p></li>
<li><p>RECOVER</p></li>
<li><p>RECOVER_DONE</p></li>
<li><p>RECOVER_WAIT</p></li>
<li><p>RESOLUTION_INIT</p></li>
<li><p>STARTUP</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The ms_previous_state cannot be updated.</p>
<p>ms_previous_state cannot be written.</p>
</section>
<section id="ms-server">
<h3>ms_server</h3>
<dl class="wapi attribute">
<dt id="dhcpfailover.ms_server">
ms_server</dt>
<dd></dd></dl>

<p>The primary Microsoft Server.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The field is required only when creating a DHCP failover object associated with a Microsoft Server.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The ms_server cannot be updated.</p>
</section>
<section id="ms-shared-secret">
<h3>ms_shared_secret</h3>
<dl class="wapi attribute">
<dt id="dhcpfailover.ms_shared_secret">
ms_shared_secret</dt>
<dd></dd></dl>

<p>The failover association authentication. This is a write-only attribute.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ms_shared_secret is not readable.</p>
</section>
<section id="ms-state">
<h3>ms_state</h3>
<dl class="wapi attribute">
<dt id="dhcpfailover.ms_state">
ms_state</dt>
<dd></dd></dl>

<p>The failover association state. This is a read-only attribute.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>COMMUNICATION_INT</p></li>
<li><p>CONFLICT_DONE</p></li>
<li><p>INIT</p></li>
<li><p>NORMAL</p></li>
<li><p>NO_STATE</p></li>
<li><p>PARTNER_DOWN</p></li>
<li><p>POTENTIAL_CONFLICT</p></li>
<li><p>RECOVER</p></li>
<li><p>RECOVER_DONE</p></li>
<li><p>RECOVER_WAIT</p></li>
<li><p>RESOLUTION_INIT</p></li>
<li><p>STARTUP</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The ms_state cannot be updated.</p>
<p>ms_state cannot be written.</p>
</section>
<section id="ms-switchover-interval">
<h3>ms_switchover_interval</h3>
<dl class="wapi attribute">
<dt id="dhcpfailover.ms_switchover_interval">
ms_switchover_interval</dt>
<dd></dd></dl>

<p>The time (in seconds) that DHCPv4 server will wait before transitioning
the server from the COMMUNICATION-INT state to PARTNER-DOWN state.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>3600</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ms_switchover_interval is associated with the field <a href="#legacy-link-#dhcpfailover-use-ms-switchover-interval">use_ms_switchover_interval</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="dhcpfailover.name">
name</dt>
<dd></dd></dl>

<p>The name of a DHCP failover object.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The name is part of the base object.</p>
</section>
<section id="primary">
<h3>primary</h3>
<dl class="wapi attribute">
<dt id="dhcpfailover.primary">
primary</dt>
<dd></dd></dl>

<p>The primary server of a DHCP failover object.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The field is required only when creating a DHCP failover object associated with the Grid.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="primary-server-type">
<h3>primary_server_type</h3>
<dl class="wapi attribute">
<dt id="dhcpfailover.primary_server_type">
primary_server_type</dt>
<dd></dd></dl>

<p>The type of the primary server of DHCP Failover association object.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>EXTERNAL</p></li>
<li><p>GRID</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The field is required only when creating a DHCP failover object associated with the Grid.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="primary-state">
<h3>primary_state</h3>
<dl class="wapi attribute">
<dt id="dhcpfailover.primary_state">
primary_state</dt>
<dd></dd></dl>

<p>The primary server status of a DHCP failover object.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>COMMUNICATIONS_INTERRUPTED</p></li>
<li><p>CONFLICT_DONE</p></li>
<li><p>NORMAL</p></li>
<li><p>PARTNER_DOWN</p></li>
<li><p>PAUSED</p></li>
<li><p>POTENTIAL_CONFLICT</p></li>
<li><p>RECOVER</p></li>
<li><p>RECOVER_DONE</p></li>
<li><p>RECOVER_WAIT</p></li>
<li><p>RESOLUTION_INTERRUPTED</p></li>
<li><p>SHUTDOWN</p></li>
<li><p>START</p></li>
<li><p>UNKNOWN</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The primary_state cannot be updated.</p>
<p>primary_state cannot be written.</p>
</section>
<section id="recycle-leases">
<h3>recycle_leases</h3>
<dl class="wapi attribute">
<dt id="dhcpfailover.recycle_leases">
recycle_leases</dt>
<dd></dd></dl>

<p>Determines if the leases are kept in recycle bin until one week after
expiration or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>recycle_leases is associated with the field <a href="#legacy-link-#dhcpfailover-use-recycle-leases">use_recycle_leases</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="secondary">
<h3>secondary</h3>
<dl class="wapi attribute">
<dt id="dhcpfailover.secondary">
secondary</dt>
<dd></dd></dl>

<p>The secondary server of a DHCP failover object.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The field is required only when creating a DHCP failover object associated with the Grid.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="secondary-server-type">
<h3>secondary_server_type</h3>
<dl class="wapi attribute">
<dt id="dhcpfailover.secondary_server_type">
secondary_server_type</dt>
<dd></dd></dl>

<p>The type of the secondary server of DHCP Failover association object.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>EXTERNAL</p></li>
<li><p>GRID</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The field is required only when creating a DHCP failover object associated with the Grid.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="secondary-state">
<h3>secondary_state</h3>
<dl class="wapi attribute">
<dt id="dhcpfailover.secondary_state">
secondary_state</dt>
<dd></dd></dl>

<p>The secondary server status of a DHCP failover object.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>COMMUNICATIONS_INTERRUPTED</p></li>
<li><p>CONFLICT_DONE</p></li>
<li><p>NORMAL</p></li>
<li><p>PARTNER_DOWN</p></li>
<li><p>PAUSED</p></li>
<li><p>POTENTIAL_CONFLICT</p></li>
<li><p>RECOVER</p></li>
<li><p>RECOVER_DONE</p></li>
<li><p>RECOVER_WAIT</p></li>
<li><p>RESOLUTION_INTERRUPTED</p></li>
<li><p>SHUTDOWN</p></li>
<li><p>START</p></li>
<li><p>UNKNOWN</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The secondary_state cannot be updated.</p>
<p>secondary_state cannot be written.</p>
</section>
<section id="use-failover-port">
<h3>use_failover_port</h3>
<dl class="wapi attribute">
<dt id="dhcpfailover.use_failover_port">
use_failover_port</dt>
<dd></dd></dl>

<p>Use flag for: failover_port</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-ms-switchover-interval">
<h3>use_ms_switchover_interval</h3>
<dl class="wapi attribute">
<dt id="dhcpfailover.use_ms_switchover_interval">
use_ms_switchover_interval</dt>
<dd></dd></dl>

<p>Use flag for: ms_switchover_interval</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-recycle-leases">
<h3>use_recycle_leases</h3>
<dl class="wapi attribute">
<dt id="dhcpfailover.use_recycle_leases">
use_recycle_leases</dt>
<dd></dd></dl>

<p>Use flag for: recycle_leases</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
</section>
<section id="function-calls">
<h2>Function Calls</h2>
<section id="set-dhcp-failover-partner-down">
<h3>set_dhcp_failover_partner_down</h3>
<p>Use this function to set DHCP failover to the Partner Down state.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>peer_type</strong> ( String. Valid values are: “PRIMARY”, “SECONDARY” ). This parameter is mandatory.
The DHCP failover peer type.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="set-dhcp-failover-secondary-recovery">
<h3>set_dhcp_failover_secondary_recovery</h3>
<p>Use this function to force the Recovery state of the secondary
failover peer.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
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
<tr class="row-even"><td><p>association_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>extattrs</p></td>
<td><p>Extattr</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>ext</p></td>
</tr>
<tr class="row-odd"><td><p>failover_port</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>load_balance_split</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>max_client_lead_time</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>max_load_balance_delay</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>max_response_delay</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>max_unacked_updates</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ms_association_mode</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ms_enable_authentication</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ms_enable_switchover_interval</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ms_failover_mode</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ms_failover_partner</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ms_hotstandby_partner_role</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ms_is_conflict</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ms_previous_state</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ms_server</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ms_shared_secret</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ms_state</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ms_switchover_interval</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>primary</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>primary_server_type</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>primary_state</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>recycle_leases</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>secondary</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>secondary_server_type</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>secondary_state</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_failover_port</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ms_switchover_interval</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_recycle_leases</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
<p>* Required in some cases, see detailed field description above.</p>
</section>
</section>
