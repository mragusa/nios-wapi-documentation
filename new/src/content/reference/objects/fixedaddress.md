---
layout: "layouts/object.njk"
title: "fixedaddress : DHCP Fixed Address object."
objectName: "fixedaddress"
objectTitle: "DHCP Fixed Address object"
description: "A fixed address is a specific IP address that a DHCP server always assigns when a lease request comes from a particular MAC address of the client."
sourcePath: "current/10.113.21.71/wapidoc/objects/fixedaddress.html"
permalink: "/reference/objects/fixedaddress/index.html"
---

## Purpose

A fixed address is a specific IP address that a DHCP server always assigns when a lease request comes from a particular MAC address of the client.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/fixedaddress` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/fixedaddress` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `agent_circuit_id`
- `agent_remote_id`
- `dhcp_client_identifier`
- `ipv4addr`
- `mac`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-131-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-131-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-131-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-131-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-131-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-131-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-131-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-131-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-131-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-131-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/fixedaddress?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-131-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-131-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/fixedaddress"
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
<div id="tabs-131-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-131-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/fixedaddress?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-131-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-131-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/fixedaddress?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-132-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-132-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-132-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-132-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-132-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-132-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-132-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-132-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-132-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-132-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "agent_circuit_id": "<agent_circuit_id>",   "agent_remote_id": "<agent_remote_id>",   "dhcp_client_identifier": "<dhcp_client_identifier>",   "ipv4addr": "<ipv4addr>",   "mac": "<mac>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/fixedaddress"
```

</div>
<div id="tabs-132-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-132-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "agent_circuit_id": "<agent_circuit_id>",
  "agent_remote_id": "<agent_remote_id>",
  "dhcp_client_identifier": "<dhcp_client_identifier>",
  "ipv4addr": "<ipv4addr>",
  "mac": "<mac>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/fixedaddress",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-132-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-132-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "agent_circuit_id": "<agent_circuit_id>",   "agent_remote_id": "<agent_remote_id>",   "dhcp_client_identifier": "<dhcp_client_identifier>",   "ipv4addr": "<ipv4addr>",   "mac": "<mac>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/fixedaddress"
```

</div>
<div id="tabs-132-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-132-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "agent_circuit_id": "<agent_circuit_id>",
  "agent_remote_id": "<agent_remote_id>",
  "dhcp_client_identifier": "<dhcp_client_identifier>",
  "ipv4addr": "<ipv4addr>",
  "mac": "<mac>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/fixedaddress"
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
    "_ref": "fixedaddress/<object-reference>",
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

<section id="fixedaddress-dhcp-fixed-address-object">

<p>A fixed address is a specific IP address that a DHCP server always assigns
when a lease request comes from a particular MAC address of the client.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to fixedaddress are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of a DHCP Fixed Address object reference has the following
components:</p>
<blockquote><ul>
<li><p>IP address of the fixed address</p></li>
<li><p>Name of the view</p></li>
</ul>
</blockquote>
<p>Example: fixedaddress/ZG5zLmJpbmRfY25h:12.0.10.1/external</p>
</section>
<section id="fields">
<h2>Fields</h2>
<p>These fields are actual members of the object;
thus, they can be requested by using _return_fields,
if the fields are readable.</p>
<p>The basic version of the object contains the field(s): <strong>ipv4addr, network_view</strong>.</p>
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
<tr class="row-even"><td><p>agent_circuit_id</p></td>
<td><p>See the field description for more information</p></td>
</tr>
<tr class="row-odd"><td><p>agent_remote_id</p></td>
<td><p>See the field description for more information</p></td>
</tr>
<tr class="row-even"><td><p>dhcp_client_identifier</p></td>
<td><p>See the field description for more information</p></td>
</tr>
<tr class="row-odd"><td><p>ipv4addr</p></td>
<td></td>
</tr>
<tr class="row-even"><td><p>mac</p></td>
<td><p>See the field description for more information</p></td>
</tr>
</tbody>
</table>
<section id="agent-circuit-id">
<h3>agent_circuit_id</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.agent_circuit_id">
agent_circuit_id</dt>
<dd></dd></dl>

<p>The agent circuit ID for the fixed address.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The field is required only when match_client is set to CIRCUIT_ID.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="agent-remote-id">
<h3>agent_remote_id</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.agent_remote_id">
agent_remote_id</dt>
<dd></dd></dl>

<p>The agent remote ID for the fixed address.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The field is required only when match_client is set to REMOTE_ID.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="allow-telnet">
<h3>allow_telnet</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.allow_telnet">
allow_telnet</dt>
<dd></dd></dl>

<p>This field controls whether the credential is used for both the Telnet
and SSH credentials. If set to False, the credential is used only for
SSH.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="always-update-dns">
<h3>always_update_dns</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.always_update_dns">
always_update_dns</dt>
<dd></dd></dl>

<p>This field controls whether only the DHCP server is allowed to update
DNS, regardless of the DHCP client requests.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="bootfile">
<h3>bootfile</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.bootfile">
bootfile</dt>
<dd></dd></dl>

<p>The bootfile name for the fixed address. You can configure the DHCP
server to support clients that use the boot file name option in their
DHCPREQUEST messages.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>bootfile is associated with the field <a href="#legacy-link-#fixedaddress-use-bootfile">use_bootfile</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="bootserver">
<h3>bootserver</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.bootserver">
bootserver</dt>
<dd></dd></dl>

<p>The bootserver address for the fixed address. You can specify the name
and/or IP address of the boot server that the host needs to boot.</p>
<p>The boot server <a href="/reference/glossary/">IPv4 Address</a> or name in <a href="/reference/glossary/">FQDN</a> format.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>bootserver is associated with the field <a href="#legacy-link-#fixedaddress-use-bootserver">use_bootserver</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="cli-credentials">
<h3>cli_credentials</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.cli_credentials">
cli_credentials</dt>
<dd></dd></dl>

<p>The CLI credentials for the fixed address.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">CLI credential</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="client-identifier-prepend-zero">
<h3>client_identifier_prepend_zero</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.client_identifier_prepend_zero">
client_identifier_prepend_zero</dt>
<dd></dd></dl>

<p>This field controls whether there is a prepend for the
dhcp-client-identifier of a fixed address.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="cloud-info">
<h3>cloud_info</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.cloud_info">
cloud_info</dt>
<dd></dd></dl>

<p>Structure containing all cloud API related information for this object.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Cloud Information</a> struct.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The cloud_info cannot be updated.</p>
<p>cloud_info cannot be written.</p>
</section>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.comment">
comment</dt>
<dd></dd></dl>

<p>Comment for the fixed address; maximum 256 characters.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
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
<section id="ddns-domainname">
<h3>ddns_domainname</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.ddns_domainname">
ddns_domainname</dt>
<dd></dd></dl>

<p>The dynamic DNS domain name the appliance uses specifically for DDNS
updates for this fixed address.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ddns_domainname is associated with the field <a href="#legacy-link-#fixedaddress-use-ddns-domainname">use_ddns_domainname</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ddns-hostname">
<h3>ddns_hostname</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.ddns_hostname">
ddns_hostname</dt>
<dd></dd></dl>

<p>The DDNS host name for this fixed address.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="deny-bootp">
<h3>deny_bootp</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.deny_bootp">
deny_bootp</dt>
<dd></dd></dl>

<p>If set to true, BOOTP settings are disabled and BOOTP requests will be
denied.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>deny_bootp is associated with the field <a href="#legacy-link-#fixedaddress-use-deny-bootp">use_deny_bootp</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="device-description">
<h3>device_description</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.device_description">
device_description</dt>
<dd></dd></dl>

<p>The description of the device.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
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
<section id="device-location">
<h3>device_location</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.device_location">
device_location</dt>
<dd></dd></dl>

<p>The location of the device.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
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
<section id="device-type">
<h3>device_type</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.device_type">
device_type</dt>
<dd></dd></dl>

<p>The type of the device.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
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
<section id="device-vendor">
<h3>device_vendor</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.device_vendor">
device_vendor</dt>
<dd></dd></dl>

<p>The vendor of the device.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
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
<section id="dhcp-client-identifier">
<h3>dhcp_client_identifier</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.dhcp_client_identifier">
dhcp_client_identifier</dt>
<dd></dd></dl>

<p>The DHCP client ID for the fixed address.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The field is required only when match_client is set to CLIENT_ID.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="disable">
<h3>disable</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.disable">
disable</dt>
<dd></dd></dl>

<p>Determines whether a fixed address is disabled or not. When this is set
to False, the fixed address is enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="disable-discovery">
<h3>disable_discovery</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.disable_discovery">
disable_discovery</dt>
<dd></dd></dl>

<p>Determines if the discovery for this fixed address is disabled or not.
False means that the discovery is enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="discover-now-status">
<h3>discover_now_status</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discover_now_status">
discover_now_status</dt>
<dd></dd></dl>

<p>The discovery status of this fixed address.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>COMPLETE</p></li>
<li><p>FAILED</p></li>
<li><p>NONE</p></li>
<li><p>PENDING</p></li>
<li><p>RUNNING</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The discover_now_status cannot be updated.</p>
<p>discover_now_status cannot be written.</p>
</section>
<section id="discovered-data">
<h3>discovered_data</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data">
discovered_data</dt>
<dd></dd></dl>

<p>The discovered data for this fixed address.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Discovered data</a> struct.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The discovered_data cannot be updated.</p>
<p>discovered_data cannot be written.</p>
</section>
<section id="enable-ddns">
<h3>enable_ddns</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.enable_ddns">
enable_ddns</dt>
<dd></dd></dl>

<p>The dynamic DNS updates flag of a DHCP Fixed Address object. If set to
True, the DHCP server sends DDNS updates to DNS servers in the same
Grid, and to external DNS servers.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>enable_ddns is associated with the field <a href="#legacy-link-#fixedaddress-use-enable-ddns">use_enable_ddns</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-immediate-discovery">
<h3>enable_immediate_discovery</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.enable_immediate_discovery">
enable_immediate_discovery</dt>
<dd></dd></dl>

<p>Determines if the discovery for the fixed address should be immediately
enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>enable_immediate_discovery is not readable.</p>
</section>
<section id="enable-pxe-lease-time">
<h3>enable_pxe_lease_time</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.enable_pxe_lease_time">
enable_pxe_lease_time</dt>
<dd></dd></dl>

<p>Set this to True if you want the DHCP server to use a different lease
time for PXE clients.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="extattrs">
<h3>extattrs</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.extattrs">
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
<section id="ignore-dhcp-option-list-request">
<h3>ignore_dhcp_option_list_request</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.ignore_dhcp_option_list_request">
ignore_dhcp_option_list_request</dt>
<dd></dd></dl>

<p>If this field is set to False, the appliance returns all DHCP options
the client is eligible to receive, rather than only the list of options
the client has requested.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ignore_dhcp_option_list_request is associated with the field <a href="#legacy-link-#fixedaddress-use-ignore-dhcp-option-list-request">use_ignore_dhcp_option_list_request</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ipv4addr">
<h3>ipv4addr</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.ipv4addr">
ipv4addr</dt>
<dd></dd></dl>

<p>The <a href="/reference/glossary/">IPv4 Address</a> of the fixed address.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<blockquote><blockquote><p>The field also supports automatic selection of the next available
address in the specified network or range. You can specify
the network or range in the following ways:</p>
<p>Using a network or range WAPI reference:</p>
<ul>
<li><p>func:nextavailableip:&lt;reference&gt;</p></li>
</ul>
<p>Using a network lookup (if the view is not specified, the default
view will be used):</p>
<ul>
<li><p>func:nextavailableip:&lt;network&gt;[,&lt;network view&gt;]</p></li>
</ul>
<p>Using a range lookup (if the view is not specified, the default
view will be used):</p>
<ul>
<li><p>func:nextavailableip:&lt;start_addr-end_addr&gt;[,&lt;network view&gt;]</p></li>
</ul>
<p>Scheduled and approval operations are not supported when
using the automatic IP selection.</p>
<p>If you specify a network view for automatic IP selection,
you should also add a network_view field in the object to be
inserted with the same network view because the network view
for automatic IP selection is not used for the actual object
insertion.</p>
<p>NOTE: Automatic selection is supported only for JSON and XML
requests.</p>
<p>Examples:</p>
<ul>
<li><p>func:nextavailableip:network/ZG54dfgsrDFEFfsfsLzA:10.0.0.0/8/default</p></li>
<li><p>func:nextavailableip:10.0.0.0/8</p></li>
<li><p>func:nextavailableip:10.0.0.0/8,external</p></li>
<li><p>func:nextavailableip:10.0.0.3-10.0.0.10</p></li>
</ul>
</blockquote>
<p>This field can also be retrieved from a function call as part of an object
insertion. The supported function calls for this field are:</p>
<blockquote><ul>
<li><p><a href="#legacy-link-#network-next-available-ip">the next_available_ip function call in object network</a> (default parameters: <strong>{‘num’: 1}</strong>)</p></li>
<li><p><a href="#legacy-link-#range-next-available-ip">the next_available_ip function call in object range</a> (default parameters: <strong>{‘num’: 1}</strong>)</p></li>
</ul>
</blockquote>
<p>To find out if the function can be called when _object_parameters matches
multiple objects, see the function documentation.</p>
<p>The default parameters are passed to the specified function call and can be
overridden by passing different values for the same parameter in
_parameters.</p>
<p>To execute the function call, a dictionary must be set in this field with
the following parameters:</p>
<blockquote><table class="docutils align-default">
<colgroup>
<col />
<col />
<col />
</colgroup>
<thead>
<tr class="row-odd"><th class="head"><p>Mandatory</p></th>
<th class="head"><p>Name</p></th>
<th class="head"><p>Comment</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even"><td><p>Y</p></td>
<td><p><strong>_object_function</strong></p></td>
<td><p>The name of the function.</p></td>
</tr>
<tr class="row-odd"><td><p>Y</p></td>
<td><p><strong>_result_field</strong></p></td>
<td><p>The field in which the function returns its result.</p></td>
</tr>
<tr class="row-even"><td><p>See comment</p></td>
<td><p><strong>_object</strong></p></td>
<td><p>The WAPI object type on which the function calls. Either _object or _object_ref must be set.</p></td>
</tr>
<tr class="row-odd"><td><p>See comment</p></td>
<td><p><strong>_object_ref</strong></p></td>
<td><p>A WAPI object reference on which the function calls. Either _object or _object_ref must be set.</p></td>
</tr>
<tr class="row-even"><td><p>N</p></td>
<td><p><strong>_parameters</strong></p></td>
<td><p>The parameters to be passed to the function.</p></td>
</tr>
<tr class="row-odd"><td><p>See comment</p></td>
<td><p><strong>_object_parameters</strong></p></td>
<td><p>The parameters used for the object search, mandatory if _object is set.</p></td>
</tr>
</tbody>
</table>
</blockquote>
<p>As part of the insertion, the object identified by _object and
_object_parameters will be fetched, and the function identified by
_object_function will be called with the parameters specified in
_parameters. The result of this function will be retrieved and the field of
this function specified in _result_field will be extracted and used as the
value for this field.</p>
<p>Note that if the function call returns a list, and the field requires a
single value, the first value on the list will be used.</p>
<p>The following example uses a value for the ‘next_available_ip’ field in the
9.0.0.0/8 network, excluding IP addresses 9.0.0.1 and 9.0.0.2:</p>
<pre class="code-block"><code>{
    &#39;_object_function&#39;: &#39;next_available_ip&#39;,
    &#39;_parameters&#39;: {
        &#39;exclude&#39;: [&#39;9.0.0.1&#39;, &#39;9.0.0.2&#39;],
    },
    &#39;_result_field&#39;: &#39;ips&#39;,
    &#39;_object&#39;: &#39;network&#39;,
    &#39;_object_parameters&#39;: {
        &#39;network&#39;: &#39;9.0.0.0/8&#39;,
        &#39;network_view&#39;: &#39;newdefaultnv&#39;,
    }
}
</code></pre>
<p>Note this function call might not be valid for this particular
field, this is just an example.</p>
</blockquote>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The ipv4addr is part of the base object.</p>
</section>
<section id="is-invalid-mac">
<h3>is_invalid_mac</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.is_invalid_mac">
is_invalid_mac</dt>
<dd></dd></dl>

<p>This flag reflects whether the MAC address for this fixed address
is invalid.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The is_invalid_mac cannot be updated.</p>
<p>is_invalid_mac cannot be written.</p>
</section>
<section id="logic-filter-rules">
<h3>logic_filter_rules</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.logic_filter_rules">
logic_filter_rules</dt>
<dd></dd></dl>

<p>This field contains the logic filters to be applied on the this fixed
address.</p>
<p>This list corresponds to the match rules that are written to the dhcpd
configuration file.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Logic Filter rule</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>logic_filter_rules is associated with the field <a href="#legacy-link-#fixedaddress-use-logic-filter-rules">use_logic_filter_rules</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="mac">
<h3>mac</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.mac">
mac</dt>
<dd></dd></dl>

<p>The MAC address value for this fixed address.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The field is required only when match_client is set to its default value - MAC_ADDRESS.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
</section>
<section id="match-client">
<h3>match_client</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.match_client">
match_client</dt>
<dd></dd></dl>

<p>The match_client value for this fixed address.
Valid values are:</p>
<p>“MAC_ADDRESS”: The fixed IP address is leased to the matching MAC
address.</p>
<p>“CLIENT_ID”: The fixed IP address is leased to the matching DHCP client
identifier.</p>
<p>“RESERVED”: The fixed IP address is reserved for later use with a MAC
address that only has zeros.</p>
<p>“CIRCUIT_ID”: The fixed IP address is leased to the DHCP client with
a matching circuit ID. Note that the “agent_circuit_id” field must be
set in this case.</p>
<p>“REMOTE_ID”: The fixed IP address is leased to the DHCP client with
a matching remote ID. Note that the “agent_remote_id” field must be set
in this case.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>CIRCUIT_ID</p></li>
<li><p>CLIENT_ID</p></li>
<li><p>MAC_ADDRESS</p></li>
<li><p>REMOTE_ID</p></li>
<li><p>RESERVED</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>MAC_ADDRESS</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="ms-ad-user-data">
<h3>ms_ad_user_data</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.ms_ad_user_data">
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
<section id="ms-options">
<h3>ms_options</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.ms_options">
ms_options</dt>
<dd></dd></dl>

<p>This field contains the Microsoft DHCP options for this fixed address.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Microsoft DHCP Options</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ms_options is associated with the field <a href="#legacy-link-#fixedaddress-use-ms-options">use_ms_options</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ms-server">
<h3>ms_server</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.ms_server">
ms_server</dt>
<dd></dd></dl>

<p>The Microsoft server associated with this fixed address.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">MS DHCP server</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.name">
name</dt>
<dd></dd></dl>

<p>This field contains the name of this fixed address.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="network">
<h3>network</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.network">
network</dt>
<dd></dd></dl>

<p>The network to which this fixed address belongs, in
<a href="/reference/glossary/">IPv4 Address</a>/<a href="/reference/glossary/">CIDR</a> format.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="network-view">
<h3>network_view</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.network_view">
network_view</dt>
<dd></dd></dl>

<p>The name of the network view in which this fixed address resides.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>The default network view</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The network_view is part of the base object.</p>
</section>
<section id="nextserver">
<h3>nextserver</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.nextserver">
nextserver</dt>
<dd></dd></dl>

<p>The name in <a href="/reference/glossary/">FQDN</a> and/or <a href="/reference/glossary/">IPv4 Address</a> format of the next
server that the host needs to boot.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>nextserver is associated with the field <a href="#legacy-link-#fixedaddress-use-nextserver">use_nextserver</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="options">
<h3>options</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.options">
options</dt>
<dd></dd></dl>

<p>An array of <a href="/reference/structs/">DHCP option</a> structs
that lists the DHCP options associated with the object.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">DHCP option</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>[ { &#39;name&#39;: &#39;dhcp-lease-time&#39;,
&#39;num&#39;: 51,
&#39;use_option&#39;: False,
&#39;value&#39;: &#39;43200&#39;,
&#39;vendor_class&#39;: &#39;DHCP&#39;}]
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>options is associated with the field <a href="#legacy-link-#fixedaddress-use-options">use_options</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="pxe-lease-time">
<h3>pxe_lease_time</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.pxe_lease_time">
pxe_lease_time</dt>
<dd></dd></dl>

<p>The PXE lease time value for a DHCP Fixed Address object. Some hosts use
PXE (Preboot Execution Environment) to boot remotely from a server. To
better manage your IP resources, set a different lease time for PXE
boot requests. You can configure the DHCP server to allocate an IP
address with a shorter lease time to hosts that send PXE boot requests,
so IP addresses are not leased longer than necessary.</p>
<p>A <a href="/reference/glossary/">32-bit unsigned integer</a> that represents the duration, in seconds, for which
the update is cached. Zero indicates that the update is not cached.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>pxe_lease_time is associated with the field <a href="#legacy-link-#fixedaddress-use-pxe-lease-time">use_pxe_lease_time</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="reserved-interface">
<h3>reserved_interface</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.reserved_interface">
reserved_interface</dt>
<dd></dd></dl>

<p>The ref to the reserved interface to which the device belongs.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="restart-if-needed">
<h3>restart_if_needed</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.restart_if_needed">
restart_if_needed</dt>
<dd></dd></dl>

<p>Restarts the member service. The restart_if_needed flag can
trigger a restart on DHCP services only when it is enabled on CP member.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>restart_if_needed is not readable.</p>
</section>
<section id="snmp3-credential">
<h3>snmp3_credential</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.snmp3_credential">
snmp3_credential</dt>
<dd></dd></dl>

<p>The SNMPv3 credential for this fixed address.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">SNMP v3 Credential</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="snmp-credential">
<h3>snmp_credential</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.snmp_credential">
snmp_credential</dt>
<dd></dd></dl>

<p>The SNMPv1 or SNMPv2 credential for this fixed address.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">SNMP Credential</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="template">
<h3>template</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.template">
template</dt>
<dd></dd></dl>

<p>If set on creation, the fixed address will be created according to the
values specified in the named template.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The template cannot be updated.</p>
<p>template is not readable.</p>
</section>
<section id="use-bootfile">
<h3>use_bootfile</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.use_bootfile">
use_bootfile</dt>
<dd></dd></dl>

<p>Use flag for: bootfile</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-bootserver">
<h3>use_bootserver</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.use_bootserver">
use_bootserver</dt>
<dd></dd></dl>

<p>Use flag for: bootserver</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-cli-credentials">
<h3>use_cli_credentials</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.use_cli_credentials">
use_cli_credentials</dt>
<dd></dd></dl>

<p>If set to true, the CLI credential will override member-level
settings.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-ddns-domainname">
<h3>use_ddns_domainname</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.use_ddns_domainname">
use_ddns_domainname</dt>
<dd></dd></dl>

<p>Use flag for: ddns_domainname</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-deny-bootp">
<h3>use_deny_bootp</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.use_deny_bootp">
use_deny_bootp</dt>
<dd></dd></dl>

<p>Use flag for: deny_bootp</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-enable-ddns">
<h3>use_enable_ddns</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.use_enable_ddns">
use_enable_ddns</dt>
<dd></dd></dl>

<p>Use flag for: enable_ddns</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-ignore-dhcp-option-list-request">
<h3>use_ignore_dhcp_option_list_request</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.use_ignore_dhcp_option_list_request">
use_ignore_dhcp_option_list_request</dt>
<dd></dd></dl>

<p>Use flag for: ignore_dhcp_option_list_request</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-logic-filter-rules">
<h3>use_logic_filter_rules</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.use_logic_filter_rules">
use_logic_filter_rules</dt>
<dd></dd></dl>

<p>Use flag for: logic_filter_rules</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-ms-options">
<h3>use_ms_options</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.use_ms_options">
use_ms_options</dt>
<dd></dd></dl>

<p>Use flag for: ms_options</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-nextserver">
<h3>use_nextserver</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.use_nextserver">
use_nextserver</dt>
<dd></dd></dl>

<p>Use flag for: nextserver</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-options">
<h3>use_options</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.use_options">
use_options</dt>
<dd></dd></dl>

<p>Use flag for: options</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-pxe-lease-time">
<h3>use_pxe_lease_time</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.use_pxe_lease_time">
use_pxe_lease_time</dt>
<dd></dd></dl>

<p>Use flag for: pxe_lease_time</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-snmp3-credential">
<h3>use_snmp3_credential</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.use_snmp3_credential">
use_snmp3_credential</dt>
<dd></dd></dl>

<p>Determines if the SNMPv3 credential should be used for the fixed
address.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-snmp-credential">
<h3>use_snmp_credential</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.use_snmp_credential">
use_snmp_credential</dt>
<dd></dd></dl>

<p>If set to true, the SNMP credential will override member-level
settings.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
</section>
<section id="search-only-fields">
<h2>Search-only Fields</h2>
<p>These fields are used only for searching. They are not actual members of the object and therefore the server does not return these fields with this name unless they are nested return fields.</p>
<section id="discovered-data-ap-ip-address">
<h3>discovered_data.ap_ip_address</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.ap_ip_address">
discovered_data.ap_ip_address</dt>
<dd></dd></dl>

<p>Discovered IP address of Wireless Access Point.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.ap_ip_address is a search-only field.</p>
</section>
<section id="discovered-data-ap-name">
<h3>discovered_data.ap_name</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.ap_name">
discovered_data.ap_name</dt>
<dd></dd></dl>

<p>Discovered name of Wireless Access Point.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.ap_name is a search-only field.</p>
</section>
<section id="discovered-data-ap-ssid">
<h3>discovered_data.ap_ssid</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.ap_ssid">
discovered_data.ap_ssid</dt>
<dd></dd></dl>

<p>Service set identifier (SSID) associated with Wireless Access Point.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.ap_ssid is a search-only field.</p>
</section>
<section id="discovered-data-bgp-as">
<h3>discovered_data.bgp_as</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.bgp_as">
discovered_data.bgp_as</dt>
<dd></dd></dl>

<p>The BGP autonomous system number.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.bgp_as is a search-only field.</p>
</section>
<section id="discovered-data-bridge-domain">
<h3>discovered_data.bridge_domain</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.bridge_domain">
discovered_data.bridge_domain</dt>
<dd></dd></dl>

<p>Discovered bridge domain.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.bridge_domain is a search-only field.</p>
</section>
<section id="discovered-data-cisco-ise-endpoint-profile">
<h3>discovered_data.cisco_ise_endpoint_profile</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.cisco_ise_endpoint_profile">
discovered_data.cisco_ise_endpoint_profile</dt>
<dd></dd></dl>

<p>The Cisco ISE Endpoint Profile.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.cisco_ise_endpoint_profile is a search-only field.</p>
</section>
<section id="discovered-data-cisco-ise-security-group">
<h3>discovered_data.cisco_ise_security_group</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.cisco_ise_security_group">
discovered_data.cisco_ise_security_group</dt>
<dd></dd></dl>

<p>The Cisco ISE security group name.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.cisco_ise_security_group is a search-only field.</p>
</section>
<section id="discovered-data-cisco-ise-session-state">
<h3>discovered_data.cisco_ise_session_state</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.cisco_ise_session_state">
discovered_data.cisco_ise_session_state</dt>
<dd></dd></dl>

<p>The Cisco ISE session state.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>AUTHENTICATED</p></li>
<li><p>AUTHENTICATING</p></li>
<li><p>DISCONNECTED</p></li>
<li><p>POSTURED</p></li>
<li><p>STARTED</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.cisco_ise_session_state is a search-only field.</p>
</section>
<section id="discovered-data-cisco-ise-ssid">
<h3>discovered_data.cisco_ise_ssid</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.cisco_ise_ssid">
discovered_data.cisco_ise_ssid</dt>
<dd></dd></dl>

<p>The Cisco ISE SSID.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.cisco_ise_ssid is a search-only field.</p>
</section>
<section id="discovered-data-cmp-type">
<h3>discovered_data.cmp_type</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.cmp_type">
discovered_data.cmp_type</dt>
<dd></dd></dl>

<dl>
<dt>If the IP is coming from a Cloud environment, the Cloud Management</dt><dd><p>Platform type.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.cmp_type is a search-only field.</p>
</section>
<section id="discovered-data-device-contact">
<h3>discovered_data.device_contact</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.device_contact">
discovered_data.device_contact</dt>
<dd></dd></dl>

<p>Contact information from device on which the IP address was discovered.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.device_contact is a search-only field.</p>
</section>
<section id="discovered-data-device-location">
<h3>discovered_data.device_location</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.device_location">
discovered_data.device_location</dt>
<dd></dd></dl>

<p>Location of device on which the IP address was discovered.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.device_location is a search-only field.</p>
</section>
<section id="discovered-data-device-model">
<h3>discovered_data.device_model</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.device_model">
discovered_data.device_model</dt>
<dd></dd></dl>

<p>The model name of the end device in the vendor terminology.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.device_model is a search-only field.</p>
</section>
<section id="discovered-data-device-port-name">
<h3>discovered_data.device_port_name</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.device_port_name">
discovered_data.device_port_name</dt>
<dd></dd></dl>

<p>The system name of the interface associated with the discovered IP
address.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.device_port_name is a search-only field.</p>
</section>
<section id="discovered-data-device-port-type">
<h3>discovered_data.device_port_type</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.device_port_type">
discovered_data.device_port_type</dt>
<dd></dd></dl>

<p>The hardware type of the interface associated with the discovered IP
address.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.device_port_type is a search-only field.</p>
</section>
<section id="discovered-data-device-type">
<h3>discovered_data.device_type</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.device_type">
discovered_data.device_type</dt>
<dd></dd></dl>

<p>The type of end host in vendor terminology.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.device_type is a search-only field.</p>
</section>
<section id="discovered-data-device-vendor">
<h3>discovered_data.device_vendor</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.device_vendor">
discovered_data.device_vendor</dt>
<dd></dd></dl>

<p>The vendor name of the end host.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.device_vendor is a search-only field.</p>
</section>
<section id="discovered-data-discovered-name">
<h3>discovered_data.discovered_name</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.discovered_name">
discovered_data.discovered_name</dt>
<dd></dd></dl>

<p>The name of the network device associated with the discovered IP address.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.discovered_name is a search-only field.</p>
</section>
<section id="discovered-data-discoverer">
<h3>discovered_data.discoverer</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.discoverer">
discovered_data.discoverer</dt>
<dd></dd></dl>

<p>Specifies whether the IP address was discovered by a NetMRI or NIOS
discovery process.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.discoverer is a search-only field.</p>
</section>
<section id="discovered-data-endpoint-groups">
<h3>discovered_data.endpoint_groups</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.endpoint_groups">
discovered_data.endpoint_groups</dt>
<dd></dd></dl>

<p>A comma-separated list of discovered endpoint groups.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.endpoint_groups is a search-only field.</p>
</section>
<section id="discovered-data-first-discovered">
<h3>discovered_data.first_discovered</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.first_discovered">
discovered_data.first_discovered</dt>
<dd></dd></dl>

<p>The date and time the IP address was first discovered in <a href="/reference/glossary/">Epoch seconds</a>
format.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.first_discovered is a search-only field.</p>
</section>
<section id="discovered-data-iprg-no">
<h3>discovered_data.iprg_no</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.iprg_no">
discovered_data.iprg_no</dt>
<dd></dd></dl>

<p>The port redundant group number.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.iprg_no is a search-only field.</p>
</section>
<section id="discovered-data-iprg-state">
<h3>discovered_data.iprg_state</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.iprg_state">
discovered_data.iprg_state</dt>
<dd></dd></dl>

<p>The status for the IP address within port redundant group.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.iprg_state is a search-only field.</p>
</section>
<section id="discovered-data-iprg-type">
<h3>discovered_data.iprg_type</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.iprg_type">
discovered_data.iprg_type</dt>
<dd></dd></dl>

<p>The port redundant group type.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.iprg_type is a search-only field.</p>
</section>
<section id="discovered-data-last-discovered">
<h3>discovered_data.last_discovered</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.last_discovered">
discovered_data.last_discovered</dt>
<dd></dd></dl>

<p>The date and time the IP address was last discovered in <a href="/reference/glossary/">Epoch seconds</a>
format.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.last_discovered is a search-only field.</p>
</section>
<section id="discovered-data-mac-address">
<h3>discovered_data.mac_address</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.mac_address">
discovered_data.mac_address</dt>
<dd></dd></dl>

<p>The discovered MAC address for the host. This is the unique identifier of a
network device. The discovery acquires the MAC address for hosts that are
located on the same network as the Grid member that is running the
discovery. This can also be the MAC address of a virtual entity on a specified
vSphere server.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.mac_address is a search-only field.</p>
</section>
<section id="discovered-data-mgmt-ip-address">
<h3>discovered_data.mgmt_ip_address</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.mgmt_ip_address">
discovered_data.mgmt_ip_address</dt>
<dd></dd></dl>

<p>The management IP address of the end host that has more than one IP.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.mgmt_ip_address is a search-only field.</p>
</section>
<section id="discovered-data-netbios-name">
<h3>discovered_data.netbios_name</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.netbios_name">
discovered_data.netbios_name</dt>
<dd></dd></dl>

<p>The name returned in the NetBIOS reply or the name you manually register for the
discovered host.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.netbios_name is a search-only field.</p>
</section>
<section id="discovered-data-network-component-contact">
<h3>discovered_data.network_component_contact</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.network_component_contact">
discovered_data.network_component_contact</dt>
<dd></dd></dl>

<p>Contact information from network component on which
the IP address was discovered.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.network_component_contact is a search-only field.</p>
</section>
<section id="discovered-data-network-component-description">
<h3>discovered_data.network_component_description</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.network_component_description">
discovered_data.network_component_description</dt>
<dd></dd></dl>

<p>A textual description of the switch that is connected to the end device.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.network_component_description is a search-only field.</p>
</section>
<section id="discovered-data-network-component-ip">
<h3>discovered_data.network_component_ip</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.network_component_ip">
discovered_data.network_component_ip</dt>
<dd></dd></dl>

<p>The <a href="/reference/glossary/">IPv4 Address</a> or <a href="/reference/glossary/">IPv6 Address</a> of the switch that is connected
to the end device.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.network_component_ip is a search-only field.</p>
</section>
<section id="discovered-data-network-component-location">
<h3>discovered_data.network_component_location</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.network_component_location">
discovered_data.network_component_location</dt>
<dd></dd></dl>

<p>Location of network component on which the IP address was discovered.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.network_component_location is a search-only field.</p>
</section>
<section id="discovered-data-network-component-model">
<h3>discovered_data.network_component_model</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.network_component_model">
discovered_data.network_component_model</dt>
<dd></dd></dl>

<p>Model name of the switch port connected to the end device in the
vendor terminology.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.network_component_model is a search-only field.</p>
</section>
<section id="discovered-data-network-component-name">
<h3>discovered_data.network_component_name</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.network_component_name">
discovered_data.network_component_name</dt>
<dd></dd></dl>

<p>If a reverse lookup was successful for the IP address associated with this
switch, the host name is displayed here.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.network_component_name is a search-only field.</p>
</section>
<section id="discovered-data-network-component-port-description">
<h3>discovered_data.network_component_port_description</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.network_component_port_description">
discovered_data.network_component_port_description</dt>
<dd></dd></dl>

<p>A textual description of the switch port that is connected to the end device.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.network_component_port_description is a search-only field.</p>
</section>
<section id="discovered-data-network-component-port-name">
<h3>discovered_data.network_component_port_name</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.network_component_port_name">
discovered_data.network_component_port_name</dt>
<dd></dd></dl>

<p>The name of the switch port connected to the end device.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.network_component_port_name is a search-only field.</p>
</section>
<section id="discovered-data-network-component-port-number">
<h3>discovered_data.network_component_port_number</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.network_component_port_number">
discovered_data.network_component_port_number</dt>
<dd></dd></dl>

<p>The number of the switch port connected to the end device.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.network_component_port_number is a search-only field.</p>
</section>
<section id="discovered-data-network-component-type">
<h3>discovered_data.network_component_type</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.network_component_type">
discovered_data.network_component_type</dt>
<dd></dd></dl>

<p>Identifies the switch that is connected to the end device.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.network_component_type is a search-only field.</p>
</section>
<section id="discovered-data-network-component-vendor">
<h3>discovered_data.network_component_vendor</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.network_component_vendor">
discovered_data.network_component_vendor</dt>
<dd></dd></dl>

<p>The vendor name of the switch port connected to the end host.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.network_component_vendor is a search-only field.</p>
</section>
<section id="discovered-data-open-ports">
<h3>discovered_data.open_ports</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.open_ports">
discovered_data.open_ports</dt>
<dd></dd></dl>

<p>The list of opened ports on the IP address, represented as:
“TCP: 21,22,23 UDP: 137,139”. Limited to max total 1000 ports.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.open_ports is a search-only field.</p>
</section>
<section id="discovered-data-os">
<h3>discovered_data.os</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.os">
discovered_data.os</dt>
<dd></dd></dl>

<p>The operating system of the detected host or virtual entity. The OS can be one
of the following:</p>
<blockquote><ul>
<li><p>Microsoft for all discovered hosts that have a non-null value in the MAC
addresses using the NetBIOS discovery method.</p></li>
<li><p>A value that a TCP discovery returns.</p></li>
<li><p>The OS of a virtual entity on a vSphere server.</p></li>
</ul>
</blockquote>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.os is a search-only field.</p>
</section>
<section id="discovered-data-port-duplex">
<h3>discovered_data.port_duplex</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.port_duplex">
discovered_data.port_duplex</dt>
<dd></dd></dl>

<p>The negotiated or operational duplex setting of the switch port connected to
the end device.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.port_duplex is a search-only field.</p>
</section>
<section id="discovered-data-port-link-status">
<h3>discovered_data.port_link_status</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.port_link_status">
discovered_data.port_link_status</dt>
<dd></dd></dl>

<p>The link status of the switch port connected to the end device. Indicates
whether it is connected.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.port_link_status is a search-only field.</p>
</section>
<section id="discovered-data-port-speed">
<h3>discovered_data.port_speed</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.port_speed">
discovered_data.port_speed</dt>
<dd></dd></dl>

<p>The interface speed, in Mbps, of the switch port.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.port_speed is a search-only field.</p>
</section>
<section id="discovered-data-port-status">
<h3>discovered_data.port_status</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.port_status">
discovered_data.port_status</dt>
<dd></dd></dl>

<p>The operational status of the switch port. Indicates whether the port is up or
down.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.port_status is a search-only field.</p>
</section>
<section id="discovered-data-port-type">
<h3>discovered_data.port_type</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.port_type">
discovered_data.port_type</dt>
<dd></dd></dl>

<p>The type of switch port.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.port_type is a search-only field.</p>
</section>
<section id="discovered-data-port-vlan-description">
<h3>discovered_data.port_vlan_description</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.port_vlan_description">
discovered_data.port_vlan_description</dt>
<dd></dd></dl>

<p>The description of the VLAN of the switch port that is connected to the
end device.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.port_vlan_description is a search-only field.</p>
</section>
<section id="discovered-data-port-vlan-name">
<h3>discovered_data.port_vlan_name</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.port_vlan_name">
discovered_data.port_vlan_name</dt>
<dd></dd></dl>

<p>The name of the VLAN of the switch port.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.port_vlan_name is a search-only field.</p>
</section>
<section id="discovered-data-port-vlan-number">
<h3>discovered_data.port_vlan_number</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.port_vlan_number">
discovered_data.port_vlan_number</dt>
<dd></dd></dl>

<p>The ID of the VLAN of the switch port.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.port_vlan_number is a search-only field.</p>
</section>
<section id="discovered-data-task-name">
<h3>discovered_data.task_name</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.task_name">
discovered_data.task_name</dt>
<dd></dd></dl>

<p>The name of the discovery task.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.task_name is a search-only field.</p>
</section>
<section id="discovered-data-tenant">
<h3>discovered_data.tenant</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.tenant">
discovered_data.tenant</dt>
<dd></dd></dl>

<p>Discovered tenant.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.tenant is a search-only field.</p>
</section>
<section id="discovered-data-v-adapter">
<h3>discovered_data.v_adapter</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.v_adapter">
discovered_data.v_adapter</dt>
<dd></dd></dl>

<p>The name of the physical network adapter through which the virtual entity is
connected to the appliance.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.v_adapter is a search-only field.</p>
</section>
<section id="discovered-data-v-cluster">
<h3>discovered_data.v_cluster</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.v_cluster">
discovered_data.v_cluster</dt>
<dd></dd></dl>

<p>The name of the VMware cluster to which the virtual entity belongs.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.v_cluster is a search-only field.</p>
</section>
<section id="discovered-data-v-datacenter">
<h3>discovered_data.v_datacenter</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.v_datacenter">
discovered_data.v_datacenter</dt>
<dd></dd></dl>

<p>The name of the vSphere datacenter or container to which the virtual entity
belongs.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.v_datacenter is a search-only field.</p>
</section>
<section id="discovered-data-v-entity-name">
<h3>discovered_data.v_entity_name</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.v_entity_name">
discovered_data.v_entity_name</dt>
<dd></dd></dl>

<p>The name of the virtual entity.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.v_entity_name is a search-only field.</p>
</section>
<section id="discovered-data-v-entity-type">
<h3>discovered_data.v_entity_type</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.v_entity_type">
discovered_data.v_entity_type</dt>
<dd></dd></dl>

<p>The virtual entity type. This can be blank or one of the following:
Virtual Machine, Virtual Host, or Virtual Center.
Virtual Center represents a VMware vCenter server.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.v_entity_type is a search-only field.</p>
</section>
<section id="discovered-data-v-host">
<h3>discovered_data.v_host</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.v_host">
discovered_data.v_host</dt>
<dd></dd></dl>

<p>The name of the VMware server on which the virtual entity was discovered.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.v_host is a search-only field.</p>
</section>
<section id="discovered-data-v-switch">
<h3>discovered_data.v_switch</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.v_switch">
discovered_data.v_switch</dt>
<dd></dd></dl>

<p>The name of the switch to which the virtual entity is connected.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.v_switch is a search-only field.</p>
</section>
<section id="discovered-data-vlan-port-group">
<h3>discovered_data.vlan_port_group</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.vlan_port_group">
discovered_data.vlan_port_group</dt>
<dd></dd></dl>

<p>Port group which the virtual machine belongs to.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vlan_port_group is a search-only field.</p>
</section>
<section id="discovered-data-vmhost-ip-address">
<h3>discovered_data.vmhost_ip_address</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.vmhost_ip_address">
discovered_data.vmhost_ip_address</dt>
<dd></dd></dl>

<dl>
<dt>IP address of the physical node on which the virtual machine is</dt><dd><p>hosted.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vmhost_ip_address is a search-only field.</p>
</section>
<section id="discovered-data-vmhost-mac-address">
<h3>discovered_data.vmhost_mac_address</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.vmhost_mac_address">
discovered_data.vmhost_mac_address</dt>
<dd></dd></dl>

<dl>
<dt>MAC address of the physical node on which the virtual machine is</dt><dd><p>hosted.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vmhost_mac_address is a search-only field.</p>
</section>
<section id="discovered-data-vmhost-name">
<h3>discovered_data.vmhost_name</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.vmhost_name">
discovered_data.vmhost_name</dt>
<dd></dd></dl>

<dl>
<dt>Name of the physical node on which the virtual machine is</dt><dd><p>hosted.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vmhost_name is a search-only field.</p>
</section>
<section id="discovered-data-vmhost-nic-names">
<h3>discovered_data.vmhost_nic_names</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.vmhost_nic_names">
discovered_data.vmhost_nic_names</dt>
<dd></dd></dl>

<dl>
<dt>List of all physical port names used by the virtual switch on the</dt><dd><p>physical node on which the virtual machine is hosted. Represented
as: “eth1,eth2,eth3”.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vmhost_nic_names is a search-only field.</p>
</section>
<section id="discovered-data-vmhost-subnet-cidr">
<h3>discovered_data.vmhost_subnet_cidr</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.vmhost_subnet_cidr">
discovered_data.vmhost_subnet_cidr</dt>
<dd></dd></dl>

<dl>
<dt>CIDR subnet of the physical node on which the virtual machine</dt><dd><p>is hosted.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vmhost_subnet_cidr is a search-only field.</p>
</section>
<section id="discovered-data-vmi-id">
<h3>discovered_data.vmi_id</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.vmi_id">
discovered_data.vmi_id</dt>
<dd></dd></dl>

<p>ID of the virtual machine.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vmi_id is a search-only field.</p>
</section>
<section id="discovered-data-vmi-ip-type">
<h3>discovered_data.vmi_ip_type</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.vmi_ip_type">
discovered_data.vmi_ip_type</dt>
<dd></dd></dl>

<p>Discovered IP address type.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vmi_ip_type is a search-only field.</p>
</section>
<section id="discovered-data-vmi-is-public-address">
<h3>discovered_data.vmi_is_public_address</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.vmi_is_public_address">
discovered_data.vmi_is_public_address</dt>
<dd></dd></dl>

<p>Indicates whether the IP address is a public address.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vmi_is_public_address is a search-only field.</p>
</section>
<section id="discovered-data-vmi-name">
<h3>discovered_data.vmi_name</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.vmi_name">
discovered_data.vmi_name</dt>
<dd></dd></dl>

<p>Name of the virtual machine.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vmi_name is a search-only field.</p>
</section>
<section id="discovered-data-vmi-private-address">
<h3>discovered_data.vmi_private_address</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.vmi_private_address">
discovered_data.vmi_private_address</dt>
<dd></dd></dl>

<p>Private IP address of the virtual machine.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vmi_private_address is a search-only field.</p>
</section>
<section id="discovered-data-vmi-tenant-id">
<h3>discovered_data.vmi_tenant_id</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.vmi_tenant_id">
discovered_data.vmi_tenant_id</dt>
<dd></dd></dl>

<p>ID of the tenant which virtual machine belongs to.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vmi_tenant_id is a search-only field.</p>
</section>
<section id="discovered-data-vport-conf-mode">
<h3>discovered_data.vport_conf_mode</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.vport_conf_mode">
discovered_data.vport_conf_mode</dt>
<dd></dd></dl>

<dl>
<dt>Configured mode of the network adapter on the virtual switch</dt><dd><p>where the virtual machine connected to.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>Full-duplex</p></li>
<li><p>Half-duplex</p></li>
<li><p>Unknown</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vport_conf_mode is a search-only field.</p>
</section>
<section id="discovered-data-vport-conf-speed">
<h3>discovered_data.vport_conf_speed</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.vport_conf_speed">
discovered_data.vport_conf_speed</dt>
<dd></dd></dl>

<dl>
<dt>Configured speed of the network adapter on the virtual switch</dt><dd><p>where the virtual machine connected to. Unit is kb.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vport_conf_speed is a search-only field.</p>
</section>
<section id="discovered-data-vport-link-status">
<h3>discovered_data.vport_link_status</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.vport_link_status">
discovered_data.vport_link_status</dt>
<dd></dd></dl>

<dl>
<dt>Link status of the network adapter on the virtual switch where the</dt><dd><p>virtual machine connected to.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vport_link_status is a search-only field.</p>
</section>
<section id="discovered-data-vport-mac-address">
<h3>discovered_data.vport_mac_address</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.vport_mac_address">
discovered_data.vport_mac_address</dt>
<dd></dd></dl>

<dl>
<dt>MAC address of the network adapter on the virtual switch where the</dt><dd><p>virtual machine connected to.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vport_mac_address is a search-only field.</p>
</section>
<section id="discovered-data-vport-mode">
<h3>discovered_data.vport_mode</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.vport_mode">
discovered_data.vport_mode</dt>
<dd></dd></dl>

<dl>
<dt>Actual mode of the network adapter on the virtual switch where</dt><dd><p>the virtual machine connected to.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>Full-duplex</p></li>
<li><p>Half-duplex</p></li>
<li><p>Unknown</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vport_mode is a search-only field.</p>
</section>
<section id="discovered-data-vport-name">
<h3>discovered_data.vport_name</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.vport_name">
discovered_data.vport_name</dt>
<dd></dd></dl>

<dl>
<dt>Name of the network adapter on the virtual switch connected with</dt><dd><p>the virtual machine.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vport_name is a search-only field.</p>
</section>
<section id="discovered-data-vport-speed">
<h3>discovered_data.vport_speed</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.vport_speed">
discovered_data.vport_speed</dt>
<dd></dd></dl>

<dl>
<dt>Actual speed of the network adapter on the virtual switch where</dt><dd><p>the virtual machine connected to. Unit is kb.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vport_speed is a search-only field.</p>
</section>
<section id="discovered-data-vrf-description">
<h3>discovered_data.vrf_description</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.vrf_description">
discovered_data.vrf_description</dt>
<dd></dd></dl>

<p>Description of the VRF.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vrf_description is a search-only field.</p>
</section>
<section id="discovered-data-vrf-name">
<h3>discovered_data.vrf_name</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.vrf_name">
discovered_data.vrf_name</dt>
<dd></dd></dl>

<p>The name of the VRF.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vrf_name is a search-only field.</p>
</section>
<section id="discovered-data-vrf-rd">
<h3>discovered_data.vrf_rd</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.vrf_rd">
discovered_data.vrf_rd</dt>
<dd></dd></dl>

<p>Route distinguisher of the VRF.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vrf_rd is a search-only field.</p>
</section>
<section id="discovered-data-vswitch-available-ports-count">
<h3>discovered_data.vswitch_available_ports_count</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.vswitch_available_ports_count">
discovered_data.vswitch_available_ports_count</dt>
<dd></dd></dl>

<dl>
<dt>Numer of available ports reported by the virtual switch on</dt><dd><p>which the virtual machine/vport connected to.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vswitch_available_ports_count is a search-only field.</p>
</section>
<section id="discovered-data-vswitch-id">
<h3>discovered_data.vswitch_id</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.vswitch_id">
discovered_data.vswitch_id</dt>
<dd></dd></dl>

<p>ID of the virtual switch.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vswitch_id is a search-only field.</p>
</section>
<section id="discovered-data-vswitch-ipv6-enabled">
<h3>discovered_data.vswitch_ipv6_enabled</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.vswitch_ipv6_enabled">
discovered_data.vswitch_ipv6_enabled</dt>
<dd></dd></dl>

<p>Indicates the virtual switch has IPV6 enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vswitch_ipv6_enabled is a search-only field.</p>
</section>
<section id="discovered-data-vswitch-name">
<h3>discovered_data.vswitch_name</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.vswitch_name">
discovered_data.vswitch_name</dt>
<dd></dd></dl>

<p>Name of the virtual switch.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vswitch_name is a search-only field.</p>
</section>
<section id="discovered-data-vswitch-segment-id">
<h3>discovered_data.vswitch_segment_id</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.vswitch_segment_id">
discovered_data.vswitch_segment_id</dt>
<dd></dd></dl>

<dl>
<dt>ID of the network segment on which the current virtual</dt><dd><p>machine/vport connected to.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vswitch_segment_id is a search-only field.</p>
</section>
<section id="discovered-data-vswitch-segment-name">
<h3>discovered_data.vswitch_segment_name</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.vswitch_segment_name">
discovered_data.vswitch_segment_name</dt>
<dd></dd></dl>

<dl>
<dt>Name of the network segment on which the current virtual</dt><dd><p>machine/vport connected to.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vswitch_segment_name is a search-only field.</p>
</section>
<section id="discovered-data-vswitch-segment-port-group">
<h3>discovered_data.vswitch_segment_port_group</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.vswitch_segment_port_group">
discovered_data.vswitch_segment_port_group</dt>
<dd></dd></dl>

<dl>
<dt>Port group of the network segment on which the current virtual</dt><dd><p>machine/vport connected to.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vswitch_segment_port_group is a search-only field.</p>
</section>
<section id="discovered-data-vswitch-segment-type">
<h3>discovered_data.vswitch_segment_type</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.vswitch_segment_type">
discovered_data.vswitch_segment_type</dt>
<dd></dd></dl>

<dl>
<dt>Type of the network segment on which the current virtual</dt><dd><p>machine/vport connected to.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vswitch_segment_type is a search-only field.</p>
</section>
<section id="discovered-data-vswitch-tep-dhcp-server">
<h3>discovered_data.vswitch_tep_dhcp_server</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.vswitch_tep_dhcp_server">
discovered_data.vswitch_tep_dhcp_server</dt>
<dd></dd></dl>

<dl>
<dt>DHCP server of the virtual tunnel endpoint (VTEP) in the virtual</dt><dd><p>switch.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vswitch_tep_dhcp_server is a search-only field.</p>
</section>
<section id="discovered-data-vswitch-tep-ip">
<h3>discovered_data.vswitch_tep_ip</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.vswitch_tep_ip">
discovered_data.vswitch_tep_ip</dt>
<dd></dd></dl>

<dl>
<dt>IP address of the virtual tunnel endpoint (VTEP) in the virtual</dt><dd><p>switch.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vswitch_tep_ip is a search-only field.</p>
</section>
<section id="discovered-data-vswitch-tep-multicast">
<h3>discovered_data.vswitch_tep_multicast</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.vswitch_tep_multicast">
discovered_data.vswitch_tep_multicast</dt>
<dd></dd></dl>

<dl>
<dt>Muticast address of the virtual tunnel endpoint (VTEP) in the</dt><dd><p>virtual swtich.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vswitch_tep_multicast is a search-only field.</p>
</section>
<section id="discovered-data-vswitch-tep-port-group">
<h3>discovered_data.vswitch_tep_port_group</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.vswitch_tep_port_group">
discovered_data.vswitch_tep_port_group</dt>
<dd></dd></dl>

<dl>
<dt>Port group of the virtual tunnel endpoint (VTEP) in the virtual</dt><dd><p>switch.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vswitch_tep_port_group is a search-only field.</p>
</section>
<section id="discovered-data-vswitch-tep-type">
<h3>discovered_data.vswitch_tep_type</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.vswitch_tep_type">
discovered_data.vswitch_tep_type</dt>
<dd></dd></dl>

<p>Type of virtual tunnel endpoint (VTEP) in the virtual switch.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vswitch_tep_type is a search-only field.</p>
</section>
<section id="discovered-data-vswitch-tep-vlan">
<h3>discovered_data.vswitch_tep_vlan</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.vswitch_tep_vlan">
discovered_data.vswitch_tep_vlan</dt>
<dd></dd></dl>

<dl>
<dt>VLAN of the virtual tunnel endpoint (VTEP) in the virtual</dt><dd><p>switch.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vswitch_tep_vlan is a search-only field.</p>
</section>
<section id="discovered-data-vswitch-type">
<h3>discovered_data.vswitch_type</h3>
<dl class="wapi attribute">
<dt id="fixedaddress.discovered_data.vswitch_type">
discovered_data.vswitch_type</dt>
<dd></dd></dl>

<p>Type of the virtual switch: standard or distributed.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>Distributed</p></li>
<li><p>Standard</p></li>
<li><p>Unknown</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vswitch_type is a search-only field.</p>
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
<tr class="row-even"><td><p>agent_circuit_id</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>agent_remote_id</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>allow_telnet</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>always_update_dns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>bootfile</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>bootserver</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cli_credentials</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>client_identifier_prepend_zero</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cloud_info</p></td>
<td><p>struct</p></td>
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
<tr class="row-even"><td><p>ddns_domainname</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ddns_hostname</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>deny_bootp</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>device_description</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>device_location</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>device_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>device_vendor</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>dhcp_client_identifier</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>disable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>disable_discovery</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>discover_now_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_ddns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_immediate_discovery</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_pxe_lease_time</p></td>
<td><p>Bool</p></td>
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
<tr class="row-even"><td><p>ignore_dhcp_option_list_request</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv4addr</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>is_invalid_mac</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>logic_filter_rules</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>mac</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>match_client</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>ms_ad_user_data</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ms_options</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ms_server</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>network</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-odd"><td><p>network_view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>nextserver</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>options</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>pxe_lease_time</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>reserved_interface</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>restart_if_needed</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>snmp3_credential</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>snmp_credential</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>template</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_bootfile</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_bootserver</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_cli_credentials</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ddns_domainname</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_deny_bootp</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_enable_ddns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ignore_dhcp_option_list_request</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_logic_filter_rules</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ms_options</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_nextserver</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_options</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_pxe_lease_time</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_snmp3_credential</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_snmp_credential</p></td>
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
<section id="search-only-fields-list">
<h2>Search-only Fields List</h2>
<table class="docutils align-default">
<colgroup>
<col />
<col />
<col />
</colgroup>
<thead>
<tr class="row-odd"><th class="head"><p>Field</p></th>
<th class="head"><p>Type</p></th>
<th class="head"><p>Search</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even"><td><p>discovered_data.ap_ip_address</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.ap_name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.ap_ssid</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.bgp_as</p></td>
<td><p>Unsigned int</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.bridge_domain</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.cisco_ise_endpoint_profile</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.cisco_ise_security_group</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.cisco_ise_session_state</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.cisco_ise_ssid</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.cmp_type</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.device_contact</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.device_location</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.device_model</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.device_port_name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.device_port_type</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.device_type</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.device_vendor</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.discovered_name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.discoverer</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.endpoint_groups</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.first_discovered</p></td>
<td><p>Timestamp</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.iprg_no</p></td>
<td><p>Unsigned int</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.iprg_state</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.iprg_type</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.last_discovered</p></td>
<td><p>Timestamp</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.mac_address</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.mgmt_ip_address</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.netbios_name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.network_component_contact</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.network_component_description</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.network_component_ip</p></td>
<td><p>String</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.network_component_location</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.network_component_model</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.network_component_name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.network_component_port_description</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.network_component_port_name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.network_component_port_number</p></td>
<td><p>Unsigned int</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.network_component_type</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.network_component_vendor</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.open_ports</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.os</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.port_duplex</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.port_link_status</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.port_speed</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.port_status</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.port_type</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.port_vlan_description</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.port_vlan_name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.port_vlan_number</p></td>
<td><p>Unsigned int</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.task_name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.tenant</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.v_adapter</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.v_cluster</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.v_datacenter</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.v_entity_name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.v_entity_type</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.v_host</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.v_switch</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vlan_port_group</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vmhost_ip_address</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vmhost_mac_address</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vmhost_name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vmhost_nic_names</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vmhost_subnet_cidr</p></td>
<td><p>Unsigned int</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vmi_id</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vmi_ip_type</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vmi_is_public_address</p></td>
<td><p>Bool</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vmi_name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vmi_private_address</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vmi_tenant_id</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vport_conf_mode</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vport_conf_speed</p></td>
<td><p>Unsigned int</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vport_link_status</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vport_mac_address</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vport_mode</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vport_name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vport_speed</p></td>
<td><p>Unsigned int</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vrf_description</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vrf_name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vrf_rd</p></td>
<td><p>String</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vswitch_available_ports_count</p></td>
<td><p>Unsigned int</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vswitch_id</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vswitch_ipv6_enabled</p></td>
<td><p>Bool</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vswitch_name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vswitch_segment_id</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vswitch_segment_name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vswitch_segment_port_group</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vswitch_segment_type</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vswitch_tep_dhcp_server</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vswitch_tep_ip</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vswitch_tep_multicast</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vswitch_tep_port_group</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vswitch_tep_type</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vswitch_tep_vlan</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vswitch_type</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
</section>
