---
layout: "layouts/object.njk"
title: "range : DHCP Range object."
objectName: "range"
objectTitle: "DHCP Range object"
description: "A DHCP range defines the specified range of IP addresses in a network. A DHCP range should be added for a network so the Infoblox appliance can assign IP addresses within that specified range to DHCP clients. If the client is on a network that is assigned a DHCP range, the device distributes an available IP address from that range to the DHCP client, or to a DHCP relay agent if the request came through an agent. The DHCP range should also be assigned with a device. If devices are in a grid, the particular member serving DHCP for the DHCP range must be specified. If the server is an independent device, this device must be specified as the member that serves the DHCP range."
sourcePath: "current/10.113.21.71/wapidoc/objects/range.html"
permalink: "/reference/objects/range/index.html"
---

## Purpose

A DHCP range defines the specified range of IP addresses in a network. A DHCP range should be added for a network so the Infoblox appliance can assign IP addresses within that specified range to DHCP clients. If the client is on a network that is assigned a DHCP range, the device distributes an available IP address from that range to the DHCP client, or to a DHCP relay agent if the request came through an agent. The DHCP range should also be assigned with a device. If devices are in a grid, the particular member serving DHCP for the DHCP range must be specified. If the server is an independent device, this device must be specified as the member that serves the DHCP range.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/range` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/range` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `end_addr`
- `start_addr`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-284-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-284-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-284-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-284-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-284-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-284-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-284-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-284-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-284-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-284-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/range?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-284-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-284-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/range"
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
<div id="tabs-284-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-284-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/range?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-284-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-284-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/range?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-285-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-285-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-285-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-285-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-285-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-285-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-285-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-285-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-285-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-285-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "end_addr": "<end_addr>",   "start_addr": "<start_addr>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/range"
```

</div>
<div id="tabs-285-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-285-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "end_addr": "<end_addr>",
  "start_addr": "<start_addr>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/range",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-285-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-285-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "end_addr": "<end_addr>",   "start_addr": "<start_addr>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/range"
```

</div>
<div id="tabs-285-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-285-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "end_addr": "<end_addr>",
  "start_addr": "<start_addr>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/range"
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
    "_ref": "range/<object-reference>",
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

<section id="range-dhcp-range-object">

<p>A DHCP range defines the specified range of IP addresses in a network. A
DHCP range should be added for a network so the Infoblox appliance can
assign IP addresses within that specified range to DHCP clients. If the
client is on a network that is assigned a DHCP range, the device distributes
an available IP address from that range to the DHCP client, or to a DHCP
relay agent if the request came through an agent. The DHCP range should also
be assigned with a device. If devices are in a grid, the particular member
serving DHCP for the DHCP range must be specified. If the server is an
independent device, this device must be specified as the member that serves
the DHCP range.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to range are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a DHCP Range object reference has the following
components:</p>
<blockquote><ul>
<li><p>Start address of the range</p></li>
<li><p>End address of the range</p></li>
<li><p>Name of the view</p></li>
</ul>
</blockquote>
<p>Example: range/ZG5zLmJpbmRfY25h:12.0.10.0/12.0.30.0/external</p>
</section>
<section id="fields">
<h2>Fields</h2>
<p>These fields are actual members of the object;
thus, they can be requested by using _return_fields,
if the fields are readable.</p>
<p>The basic version of the object contains the field(s): <strong>comment, end_addr, network, network_view, start_addr</strong>.</p>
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
<tr class="row-even"><td><p>end_addr</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>start_addr</p></td>
<td></td>
</tr>
</tbody>
</table>
<section id="always-update-dns">
<h3>always_update_dns</h3>
<dl class="wapi attribute">
<dt id="range.always_update_dns">
always_update_dns</dt>
<dd></dd></dl>

<p>This field controls whether only the DHCP server is allowed to update DNS,
regardless of the DHCP clients requests.</p>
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
<dt id="range.bootfile">
bootfile</dt>
<dd></dd></dl>

<p>The bootfile name for the range. You can configure the DHCP server to support
clients that use the boot file name option in their DHCPREQUEST messages.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>bootfile is associated with the field <a href="#legacy-link-#range-use-bootfile">use_bootfile</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="bootserver">
<h3>bootserver</h3>
<dl class="wapi attribute">
<dt id="range.bootserver">
bootserver</dt>
<dd></dd></dl>

<p>The bootserver address for the range. You can
specify the name and/or IP address of the boot server that the host needs to
boot.</p>
<p>The boot server <a href="/reference/glossary/">IPv4 Address</a> or name in <a href="/reference/glossary/">FQDN</a>
format.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>bootserver is associated with the field <a href="#legacy-link-#range-use-bootserver">use_bootserver</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="cloud-info">
<h3>cloud_info</h3>
<dl class="wapi attribute">
<dt id="range.cloud_info">
cloud_info</dt>
<dd></dd></dl>

<p>Structure containing all cloud API related information for this object.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Cloud Information</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="range.comment">
comment</dt>
<dd></dd></dl>

<p>Comment for the range; maximum 256 characters.</p>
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
<p><strong>Notes</strong></p>
<p>The comment is part of the base object.</p>
</section>
<section id="ddns-domainname">
<h3>ddns_domainname</h3>
<dl class="wapi attribute">
<dt id="range.ddns_domainname">
ddns_domainname</dt>
<dd></dd></dl>

<p>The dynamic DNS domain name the appliance uses specifically for
DDNS updates for this range.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ddns_domainname is associated with the field <a href="#legacy-link-#range-use-ddns-domainname">use_ddns_domainname</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ddns-generate-hostname">
<h3>ddns_generate_hostname</h3>
<dl class="wapi attribute">
<dt id="range.ddns_generate_hostname">
ddns_generate_hostname</dt>
<dd></dd></dl>

<p>If this field is set to True, the DHCP server generates a hostname and updates
DNS with it when the DHCP client request does not contain a hostname.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ddns_generate_hostname is associated with the field <a href="#legacy-link-#range-use-ddns-generate-hostname">use_ddns_generate_hostname</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="deny-all-clients">
<h3>deny_all_clients</h3>
<dl class="wapi attribute">
<dt id="range.deny_all_clients">
deny_all_clients</dt>
<dd></dd></dl>

<p>If True, send NAK forcing the client to take the new address.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="deny-bootp">
<h3>deny_bootp</h3>
<dl class="wapi attribute">
<dt id="range.deny_bootp">
deny_bootp</dt>
<dd></dd></dl>

<p>If set to true, BOOTP settings are disabled and BOOTP requests will be denied.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>deny_bootp is associated with the field <a href="#legacy-link-#range-use-deny-bootp">use_deny_bootp</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="dhcp-utilization">
<h3>dhcp_utilization</h3>
<dl class="wapi attribute">
<dt id="range.dhcp_utilization">
dhcp_utilization</dt>
<dd></dd></dl>

<p>The percentage of the total DHCP utilization of the range multiplied
by 1000. This is the percentage of the total number of available IP
addresses belonging to the range versus the total number of all IP
addresses in the range.</p>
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
<dt id="range.dhcp_utilization_status">
dhcp_utilization_status</dt>
<dd></dd></dl>

<p>A string describing the utilization level of the range.</p>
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
<section id="disable">
<h3>disable</h3>
<dl class="wapi attribute">
<dt id="range.disable">
disable</dt>
<dd></dd></dl>

<p>Determines whether a range is disabled or not. When this is set to False, the
range is enabled.</p>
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
<dt id="range.discover_now_status">
discover_now_status</dt>
<dd></dd></dl>

<p>Discover now status for this range.</p>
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
<section id="discovery-basic-poll-settings">
<h3>discovery_basic_poll_settings</h3>
<dl class="wapi attribute">
<dt id="range.discovery_basic_poll_settings">
discovery_basic_poll_settings</dt>
<dd></dd></dl>

<p>The discovery basic poll settings for this range.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Basic Poll Settings</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;auto_arp_refresh_before_switch_port_polling&#39;: True,
&#39;cli_collection&#39;: True,
&#39;complete_ping_sweep&#39;: False,
&#39;credential_group&#39;: &#39;default&#39;,
&#39;device_profile&#39;: False,
&#39;netbios_scanning&#39;: False,
&#39;polling_frequency_modifier&#39;: &#39;1&#39;,
&#39;port_scanning&#39;: False,
&#39;smart_subnet_ping_sweep&#39;: False,
&#39;snmp_collection&#39;: True,
&#39;switch_port_data_collection_polling&#39;: &#39;PERIODIC&#39;,
&#39;switch_port_data_collection_polling_interval&#39;: 3600,
&#39;use_global_polling_frequency_modifier&#39;: True}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>discovery_basic_poll_settings is associated with the field <a href="#legacy-link-#range-use-discovery-basic-polling-settings">use_discovery_basic_polling_settings</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="discovery-blackout-setting">
<h3>discovery_blackout_setting</h3>
<dl class="wapi attribute">
<dt id="range.discovery_blackout_setting">
discovery_blackout_setting</dt>
<dd></dd></dl>

<p>The discovery blackout setting for this range.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Blackout Setting</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>{&#39;enable_blackout&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>discovery_blackout_setting is associated with the field <a href="#legacy-link-#range-use-blackout-setting">use_blackout_setting</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="discovery-member">
<h3>discovery_member</h3>
<dl class="wapi attribute">
<dt id="range.discovery_member">
discovery_member</dt>
<dd></dd></dl>

<p>The member that will run discovery for this range.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>discovery_member is associated with the field <a href="#legacy-link-#range-use-enable-discovery">use_enable_discovery</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="dynamic-hosts">
<h3>dynamic_hosts</h3>
<dl class="wapi attribute">
<dt id="range.dynamic_hosts">
dynamic_hosts</dt>
<dd></dd></dl>

<p>The total number of DHCP leases issued for the range.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The dynamic_hosts cannot be updated.</p>
<p>dynamic_hosts cannot be written.</p>
</section>
<section id="email-list">
<h3>email_list</h3>
<dl class="wapi attribute">
<dt id="range.email_list">
email_list</dt>
<dd></dd></dl>

<p>The e-mail lists to which the appliance sends DHCP threshold alarm
e-mail messages.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>email_list is associated with the field <a href="#legacy-link-#range-use-email-list">use_email_list</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-ddns">
<h3>enable_ddns</h3>
<dl class="wapi attribute">
<dt id="range.enable_ddns">
enable_ddns</dt>
<dd></dd></dl>

<p>The dynamic DNS updates flag of a DHCP range object. If set to True, the DHCP
server sends DDNS updates to DNS servers in the same Grid, and to external DNS
servers.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>enable_ddns is associated with the field <a href="#legacy-link-#range-use-enable-ddns">use_enable_ddns</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-dhcp-thresholds">
<h3>enable_dhcp_thresholds</h3>
<dl class="wapi attribute">
<dt id="range.enable_dhcp_thresholds">
enable_dhcp_thresholds</dt>
<dd></dd></dl>

<p>Determines if DHCP thresholds are enabled for the range.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>enable_dhcp_thresholds is associated with the field <a href="#legacy-link-#range-use-enable-dhcp-thresholds">use_enable_dhcp_thresholds</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-discovery">
<h3>enable_discovery</h3>
<dl class="wapi attribute">
<dt id="range.enable_discovery">
enable_discovery</dt>
<dd></dd></dl>

<p>Determines whether a discovery is enabled or not for this range. When this is
set to False, the discovery for this range is disabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>enable_discovery is associated with the field <a href="#legacy-link-#range-use-enable-discovery">use_enable_discovery</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-email-warnings">
<h3>enable_email_warnings</h3>
<dl class="wapi attribute">
<dt id="range.enable_email_warnings">
enable_email_warnings</dt>
<dd></dd></dl>

<p>Determines if DHCP threshold warnings are sent through email.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-ifmap-publishing">
<h3>enable_ifmap_publishing</h3>
<dl class="wapi attribute">
<dt id="range.enable_ifmap_publishing">
enable_ifmap_publishing</dt>
<dd></dd></dl>

<p>Determines if IFMAP publishing is enabled for the range.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>enable_ifmap_publishing is associated with the field <a href="#legacy-link-#range-use-enable-ifmap-publishing">use_enable_ifmap_publishing</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-immediate-discovery">
<h3>enable_immediate_discovery</h3>
<dl class="wapi attribute">
<dt id="range.enable_immediate_discovery">
enable_immediate_discovery</dt>
<dd></dd></dl>

<p>Determines if the discovery for the range should be immediately enabled.</p>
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
<dt id="range.enable_pxe_lease_time">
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
<section id="enable-snmp-warnings">
<h3>enable_snmp_warnings</h3>
<dl class="wapi attribute">
<dt id="range.enable_snmp_warnings">
enable_snmp_warnings</dt>
<dd></dd></dl>

<p>Determines if DHCP threshold warnings are send through SNMP.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="end-addr">
<h3>end_addr</h3>
<dl class="wapi attribute">
<dt id="range.end_addr">
end_addr</dt>
<dd></dd></dl>

<p>The <a href="/reference/glossary/">IPv4 Address</a> end address of the range.</p>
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
<p>The end_addr is part of the base object.</p>
</section>
<section id="endpoint-sources">
<h3>endpoint_sources</h3>
<dl class="wapi attribute">
<dt id="range.endpoint_sources">
endpoint_sources</dt>
<dd></dd></dl>

<p>The endpoints that provides data for the DHCP Range object.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="#legacy-link-">pxgrid:endpoint</a> object array.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The endpoint_sources cannot be updated.</p>
<p>endpoint_sources cannot be written.</p>
</section>
<section id="exclude">
<h3>exclude</h3>
<dl class="wapi attribute">
<dt id="range.exclude">
exclude</dt>
<dd></dd></dl>

<p>These are ranges of IP addresses that the appliance does not use to assign to
clients. You can use these exclusion addresses as static IP addresses.
They contain the start and end addresses of the exclusion range, and
optionally, information about this exclusion range.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Exclusion range</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="extattrs">
<h3>extattrs</h3>
<dl class="wapi attribute">
<dt id="range.extattrs">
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
<section id="failover-association">
<h3>failover_association</h3>
<dl class="wapi attribute">
<dt id="range.failover_association">
failover_association</dt>
<dd></dd></dl>

<p>The name of the failover association: the server in this failover association
will serve the IPv4 range in case the main server is out of service.</p>
<p><a href="#legacy-link-#range-server-association-type">server_association_type</a> must be set to ‘FAILOVER’ or ‘FAILOVER_MS’
if you want the failover association specified here to serve the range.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="fingerprint-filter-rules">
<h3>fingerprint_filter_rules</h3>
<dl class="wapi attribute">
<dt id="range.fingerprint_filter_rules">
fingerprint_filter_rules</dt>
<dd></dd></dl>

<p>This field contains the fingerprint filters for this DHCP range.</p>
<p>The appliance uses matching rules in these filters to select the address range
from which it assigns a lease.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Filter rule</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="high-water-mark">
<h3>high_water_mark</h3>
<dl class="wapi attribute">
<dt id="range.high_water_mark">
high_water_mark</dt>
<dd></dd></dl>

<p>The percentage of DHCP range usage threshold above which range usage is not
expected and may warrant your attention. When the high watermark is reached, the
Infoblox appliance generates a syslog message and sends a warning (if enabled).</p>
<p>A number that specifies the percentage of allocated
addresses. The range is from 1 to 100.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>95</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="high-water-mark-reset">
<h3>high_water_mark_reset</h3>
<dl class="wapi attribute">
<dt id="range.high_water_mark_reset">
high_water_mark_reset</dt>
<dd></dd></dl>

<p>The percentage of DHCP range usage below which the
corresponding SNMP trap is reset.</p>
<p>A number that specifies the percentage of allocated
addresses. The range is from 1 to 100. The high watermark
reset value must be lower than the high watermark value.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>85</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ignore-dhcp-option-list-request">
<h3>ignore_dhcp_option_list_request</h3>
<dl class="wapi attribute">
<dt id="range.ignore_dhcp_option_list_request">
ignore_dhcp_option_list_request</dt>
<dd></dd></dl>

<p>If this field is set to False, the appliance returns all DHCP options the client
is eligible to receive, rather than only the list of options the client has
requested.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ignore_dhcp_option_list_request is associated with the field <a href="#legacy-link-#range-use-ignore-dhcp-option-list-request">use_ignore_dhcp_option_list_request</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ignore-id">
<h3>ignore_id</h3>
<dl class="wapi attribute">
<dt id="range.ignore_id">
ignore_id</dt>
<dd></dd></dl>

<p>Indicates whether the appliance will ignore DHCP client IDs or
MAC addresses. Valid values are “NONE”, “CLIENT”, or “MACADDR”.
The default is “NONE”.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>CLIENT</p></li>
<li><p>MACADDR</p></li>
<li><p>NONE</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>NONE</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ignore_id is associated with the field <a href="#legacy-link-#range-use-ignore-id">use_ignore_id</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ignore-mac-addresses">
<h3>ignore_mac_addresses</h3>
<dl class="wapi attribute">
<dt id="range.ignore_mac_addresses">
ignore_mac_addresses</dt>
<dd></dd></dl>

<p>A list of MAC addresses the appliance will ignore.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="is-split-scope">
<h3>is_split_scope</h3>
<dl class="wapi attribute">
<dt id="range.is_split_scope">
is_split_scope</dt>
<dd></dd></dl>

<p>This field will be ‘true’ if this particular range is part of a split scope.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The is_split_scope cannot be updated.</p>
<p>is_split_scope cannot be written.</p>
</section>
<section id="known-clients">
<h3>known_clients</h3>
<dl class="wapi attribute">
<dt id="range.known_clients">
known_clients</dt>
<dd></dd></dl>

<p>Permission for known clients. This can be ‘Allow’ or ‘Deny’. If set to ‘Deny’
known clients will be denied IP addresses.</p>
<p>Known clients include roaming hosts and clients with fixed addresses or DHCP
host entries. Unknown clients include clients that are not roaming hosts and
clients that do not have fixed addresses or DHCP host entries.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>known_clients is associated with the field <a href="#legacy-link-#range-use-known-clients">use_known_clients</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="lease-scavenge-time">
<h3>lease_scavenge_time</h3>
<dl class="wapi attribute">
<dt id="range.lease_scavenge_time">
lease_scavenge_time</dt>
<dd></dd></dl>

<p>An integer that specifies the period of time (in seconds) that frees and backs
up leases remained in the database before they are automatically deleted. To
disable lease scavenging, set the parameter to -1. The minimum positive value
must be greater than 86400 seconds (1 day).</p>
<p><strong>Type</strong></p>
<p>Integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>-1</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>lease_scavenge_time is associated with the field <a href="#legacy-link-#range-use-lease-scavenge-time">use_lease_scavenge_time</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="logic-filter-rules">
<h3>logic_filter_rules</h3>
<dl class="wapi attribute">
<dt id="range.logic_filter_rules">
logic_filter_rules</dt>
<dd></dd></dl>

<p>This field contains the logic filters to be applied to this range.</p>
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
<p>logic_filter_rules is associated with the field <a href="#legacy-link-#range-use-logic-filter-rules">use_logic_filter_rules</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="low-water-mark">
<h3>low_water_mark</h3>
<dl class="wapi attribute">
<dt id="range.low_water_mark">
low_water_mark</dt>
<dd></dd></dl>

<p>The percentage of DHCP range usage below which the Infoblox
appliance generates a syslog message and sends a warning (if
enabled).</p>
<p>A number that specifies the percentage of allocated
addresses. The range is from 1 to 100.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>0</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="low-water-mark-reset">
<h3>low_water_mark_reset</h3>
<dl class="wapi attribute">
<dt id="range.low_water_mark_reset">
low_water_mark_reset</dt>
<dd></dd></dl>

<p>The percentage of DHCP range usage threshold below which range usage is not
expected and may warrant your attention. When the low watermark is crossed, the
Infoblox appliance generates a syslog message and sends a warning (if enabled).</p>
<p>A number that specifies the percentage of allocated
addresses. The range is from 1 to 100. The low watermark
reset value must be higher than the low watermark value.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>10</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="mac-filter-rules">
<h3>mac_filter_rules</h3>
<dl class="wapi attribute">
<dt id="range.mac_filter_rules">
mac_filter_rules</dt>
<dd></dd></dl>

<p>This field contains the MAC filters to be applied to this range.</p>
<p>The appliance uses the matching rules of these filters to select the
address range from which it assigns a lease.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Filter rule</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="member">
<h3>member</h3>
<dl class="wapi attribute">
<dt id="range.member">
member</dt>
<dd></dd></dl>

<p>The member that will provide service for this range.</p>
<p><a href="#legacy-link-#range-server-association-type">server_association_type</a> needs to be set to ‘MEMBER’ if you want
the server specified here to serve the range.
For searching by this field you should use a HTTP method that contains a body
(POST or PUT) with <a href="/reference/structs/">Dhcp Member structure</a>
and the request should have option _method=GET.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Grid member serving DHCP</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="ms-ad-user-data">
<h3>ms_ad_user_data</h3>
<dl class="wapi attribute">
<dt id="range.ms_ad_user_data">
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
<dt id="range.ms_options">
ms_options</dt>
<dd></dd></dl>

<p>This field contains the Microsoft DHCP options for this range.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Microsoft DHCP Options</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ms_options is associated with the field <a href="#legacy-link-#range-use-ms-options">use_ms_options</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ms-server">
<h3>ms_server</h3>
<dl class="wapi attribute">
<dt id="range.ms_server">
ms_server</dt>
<dd></dd></dl>

<p>The Microsoft server that will provide service for this range.</p>
<p><a href="#legacy-link-#range-server-association-type">server_association_type</a> needs to be set to ‘MS_SERVER’ if you want
the server specified here to serve the range.
For searching by this field you should use a HTTP method that contains a body
(POST or PUT) with <a href="/reference/structs/">MS DHCP server structure</a>
and the request should have option _method=GET.</p>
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
<section id="nac-filter-rules">
<h3>nac_filter_rules</h3>
<dl class="wapi attribute">
<dt id="range.nac_filter_rules">
nac_filter_rules</dt>
<dd></dd></dl>

<p>This field contains the NAC filters to be applied to this range.</p>
<p>The appliance uses the matching rules of these filters to select the
address range from which it assigns a lease.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Filter rule</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="range.name">
name</dt>
<dd></dd></dl>

<p>This field contains the name of the Microsoft scope.</p>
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
<dt id="range.network">
network</dt>
<dd></dd></dl>

<p>The network to which this range belongs, in <a href="/reference/glossary/">IPv4 Address</a>/<a href="/reference/glossary/">CIDR</a>
format.</p>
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
<p><strong>Notes</strong></p>
<p>The network is part of the base object.</p>
</section>
<section id="network-view">
<h3>network_view</h3>
<dl class="wapi attribute">
<dt id="range.network_view">
network_view</dt>
<dd></dd></dl>

<p>The name of the network view in which this range resides.</p>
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
<dt id="range.nextserver">
nextserver</dt>
<dd></dd></dl>

<p>The name in <a href="/reference/glossary/">FQDN</a> and/or <a href="/reference/glossary/">IPv4 Address</a> of the next
server that the host needs to boot.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>nextserver is associated with the field <a href="#legacy-link-#range-use-nextserver">use_nextserver</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="option-filter-rules">
<h3>option_filter_rules</h3>
<dl class="wapi attribute">
<dt id="range.option_filter_rules">
option_filter_rules</dt>
<dd></dd></dl>

<p>This field contains the Option filters to be applied to this range.</p>
<p>The appliance uses the matching rules of these filters to select the
address range from which it assigns a lease.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Filter rule</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="options">
<h3>options</h3>
<dl class="wapi attribute">
<dt id="range.options">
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
<p>options is associated with the field <a href="#legacy-link-#range-use-options">use_options</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="port-control-blackout-setting">
<h3>port_control_blackout_setting</h3>
<dl class="wapi attribute">
<dt id="range.port_control_blackout_setting">
port_control_blackout_setting</dt>
<dd></dd></dl>

<p>The port control blackout setting for this range.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Blackout Setting</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>{&#39;enable_blackout&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>port_control_blackout_setting is associated with the field <a href="#legacy-link-#range-use-blackout-setting">use_blackout_setting</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="pxe-lease-time">
<h3>pxe_lease_time</h3>
<dl class="wapi attribute">
<dt id="range.pxe_lease_time">
pxe_lease_time</dt>
<dd></dd></dl>

<p>The PXE lease time value of a DHCP Range object. Some hosts use PXE
(Preboot Execution Environment) to boot remotely from a server. To
better manage your IP resources, set a different lease time for PXE
boot requests. You can configure the DHCP server to allocate an IP
address with a shorter lease time to hosts that send PXE boot
requests, so IP addresses are not leased longer than necessary.</p>
<p>A <a href="/reference/glossary/">32-bit unsigned integer</a> that represents the duration, in seconds, for which the
update is cached. Zero indicates that the update is not cached.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>pxe_lease_time is associated with the field <a href="#legacy-link-#range-use-pxe-lease-time">use_pxe_lease_time</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="recycle-leases">
<h3>recycle_leases</h3>
<dl class="wapi attribute">
<dt id="range.recycle_leases">
recycle_leases</dt>
<dd></dd></dl>

<p>If the field is set to True, the leases are kept in the Recycle Bin until one
week after expiration. Otherwise, the leases are permanently deleted.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>recycle_leases is associated with the field <a href="#legacy-link-#range-use-recycle-leases">use_recycle_leases</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="relay-agent-filter-rules">
<h3>relay_agent_filter_rules</h3>
<dl class="wapi attribute">
<dt id="range.relay_agent_filter_rules">
relay_agent_filter_rules</dt>
<dd></dd></dl>

<p>This field contains the Relay Agent filters to be applied to this range.</p>
<p>The appliance uses the matching rules of these filters to select the
address range from which it assigns a lease.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Filter rule</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="restart-if-needed">
<h3>restart_if_needed</h3>
<dl class="wapi attribute">
<dt id="range.restart_if_needed">
restart_if_needed</dt>
<dd></dd></dl>

<p>Restarts the member service.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>restart_if_needed is not readable.</p>
</section>
<section id="same-port-control-discovery-blackout">
<h3>same_port_control_discovery_blackout</h3>
<dl class="wapi attribute">
<dt id="range.same_port_control_discovery_blackout">
same_port_control_discovery_blackout</dt>
<dd></dd></dl>

<p>If the field is set to True, the discovery blackout setting will be
used for port control blackout setting.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>same_port_control_discovery_blackout is associated with the field <a href="#legacy-link-#range-use-blackout-setting">use_blackout_setting</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="server-association-type">
<h3>server_association_type</h3>
<dl class="wapi attribute">
<dt id="range.server_association_type">
server_association_type</dt>
<dd></dd></dl>

<p>The type of server that is going to serve the range.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>FAILOVER</p></li>
<li><p>MEMBER</p></li>
<li><p>MS_FAILOVER</p></li>
<li><p>MS_SERVER</p></li>
<li><p>NONE</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>NONE</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="split-member">
<h3>split_member</h3>
<dl class="wapi attribute">
<dt id="range.split_member">
split_member</dt>
<dd></dd></dl>

<p>The Microsoft member to which the split scope is assigned. See
<a href="#legacy-link-#range-split-scope-exclusion-percent">split_scope_exclusion_percent</a> for more information</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">MS DHCP server</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The split_member cannot be updated.</p>
<p>split_member is not readable.</p>
</section>
<section id="split-scope-exclusion-percent">
<h3>split_scope_exclusion_percent</h3>
<dl class="wapi attribute">
<dt id="range.split_scope_exclusion_percent">
split_scope_exclusion_percent</dt>
<dd></dd></dl>

<p>This field controls the percentage used when creating a split scope.</p>
<p>Valid values are numbers between 1 and 99. If the value is 40, it means that the
top 40% of the exclusion will be created on the DHCP range assigned to
<a href="#legacy-link-#range-ms-server">ms_server</a> and the lower 60% of the range will be assigned to DHCP range
assigned to <a href="#legacy-link-#range-split-member">split_member</a></p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The split_scope_exclusion_percent cannot be updated.</p>
<p>split_scope_exclusion_percent is not readable.</p>
</section>
<section id="start-addr">
<h3>start_addr</h3>
<dl class="wapi attribute">
<dt id="range.start_addr">
start_addr</dt>
<dd></dd></dl>

<p>The <a href="/reference/glossary/">IPv4 Address</a> starting address of the range.</p>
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
<p>The start_addr is part of the base object.</p>
</section>
<section id="static-hosts">
<h3>static_hosts</h3>
<dl class="wapi attribute">
<dt id="range.static_hosts">
static_hosts</dt>
<dd></dd></dl>

<p>The number of static DHCP addresses configured in the range.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The static_hosts cannot be updated.</p>
<p>static_hosts cannot be written.</p>
</section>
<section id="subscribe-settings">
<h3>subscribe_settings</h3>
<dl class="wapi attribute">
<dt id="range.subscribe_settings">
subscribe_settings</dt>
<dd></dd></dl>

<p>The DHCP Range Cisco ISE subscribe settings.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Cisco ISE subscribe settings struct</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>subscribe_settings is associated with the field <a href="#legacy-link-#range-use-subscribe-settings">use_subscribe_settings</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="template">
<h3>template</h3>
<dl class="wapi attribute">
<dt id="range.template">
template</dt>
<dd></dd></dl>

<p>If set on creation, the range will be created according to the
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
<section id="total-hosts">
<h3>total_hosts</h3>
<dl class="wapi attribute">
<dt id="range.total_hosts">
total_hosts</dt>
<dd></dd></dl>

<p>The total number of DHCP addresses configured in the range.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The total_hosts cannot be updated.</p>
<p>total_hosts cannot be written.</p>
</section>
<section id="unknown-clients">
<h3>unknown_clients</h3>
<dl class="wapi attribute">
<dt id="range.unknown_clients">
unknown_clients</dt>
<dd></dd></dl>

<p>Permission for unknown clients. This can be ‘Allow’ or ‘Deny’. If set to ‘Deny’,
unknown clients will be denied IP addresses.</p>
<p>Known clients include roaming hosts and clients with fixed addresses or DHCP
host entries. Unknown clients include clients that are not roaming hosts and
clients that do not have fixed addresses or DHCP host entries.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>unknown_clients is associated with the field <a href="#legacy-link-#range-use-unknown-clients">use_unknown_clients</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="update-dns-on-lease-renewal">
<h3>update_dns_on_lease_renewal</h3>
<dl class="wapi attribute">
<dt id="range.update_dns_on_lease_renewal">
update_dns_on_lease_renewal</dt>
<dd></dd></dl>

<p>This field controls whether the DHCP server updates DNS when a DHCP
lease is renewed.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>update_dns_on_lease_renewal is associated with the field <a href="#legacy-link-#range-use-update-dns-on-lease-renewal">use_update_dns_on_lease_renewal</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="use-blackout-setting">
<h3>use_blackout_setting</h3>
<dl class="wapi attribute">
<dt id="range.use_blackout_setting">
use_blackout_setting</dt>
<dd></dd></dl>

<p>Use flag for: discovery_blackout_setting
, port_control_blackout_setting, same_port_control_discovery_blackout</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-bootfile">
<h3>use_bootfile</h3>
<dl class="wapi attribute">
<dt id="range.use_bootfile">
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
<dt id="range.use_bootserver">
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
<section id="use-ddns-domainname">
<h3>use_ddns_domainname</h3>
<dl class="wapi attribute">
<dt id="range.use_ddns_domainname">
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
<section id="use-ddns-generate-hostname">
<h3>use_ddns_generate_hostname</h3>
<dl class="wapi attribute">
<dt id="range.use_ddns_generate_hostname">
use_ddns_generate_hostname</dt>
<dd></dd></dl>

<p>Use flag for: ddns_generate_hostname</p>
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
<dt id="range.use_deny_bootp">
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
<section id="use-discovery-basic-polling-settings">
<h3>use_discovery_basic_polling_settings</h3>
<dl class="wapi attribute">
<dt id="range.use_discovery_basic_polling_settings">
use_discovery_basic_polling_settings</dt>
<dd></dd></dl>

<p>Use flag for: discovery_basic_poll_settings</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-email-list">
<h3>use_email_list</h3>
<dl class="wapi attribute">
<dt id="range.use_email_list">
use_email_list</dt>
<dd></dd></dl>

<p>Use flag for: email_list</p>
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
<dt id="range.use_enable_ddns">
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
<section id="use-enable-dhcp-thresholds">
<h3>use_enable_dhcp_thresholds</h3>
<dl class="wapi attribute">
<dt id="range.use_enable_dhcp_thresholds">
use_enable_dhcp_thresholds</dt>
<dd></dd></dl>

<p>Use flag for: enable_dhcp_thresholds</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-enable-discovery">
<h3>use_enable_discovery</h3>
<dl class="wapi attribute">
<dt id="range.use_enable_discovery">
use_enable_discovery</dt>
<dd></dd></dl>

<p>Use flag for: discovery_member
, enable_discovery</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-enable-ifmap-publishing">
<h3>use_enable_ifmap_publishing</h3>
<dl class="wapi attribute">
<dt id="range.use_enable_ifmap_publishing">
use_enable_ifmap_publishing</dt>
<dd></dd></dl>

<p>Use flag for: enable_ifmap_publishing</p>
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
<dt id="range.use_ignore_dhcp_option_list_request">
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
<section id="use-ignore-id">
<h3>use_ignore_id</h3>
<dl class="wapi attribute">
<dt id="range.use_ignore_id">
use_ignore_id</dt>
<dd></dd></dl>

<p>Use flag for: ignore_id</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-known-clients">
<h3>use_known_clients</h3>
<dl class="wapi attribute">
<dt id="range.use_known_clients">
use_known_clients</dt>
<dd></dd></dl>

<p>Use flag for: known_clients</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-lease-scavenge-time">
<h3>use_lease_scavenge_time</h3>
<dl class="wapi attribute">
<dt id="range.use_lease_scavenge_time">
use_lease_scavenge_time</dt>
<dd></dd></dl>

<p>Use flag for: lease_scavenge_time</p>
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
<dt id="range.use_logic_filter_rules">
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
<dt id="range.use_ms_options">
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
<dt id="range.use_nextserver">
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
<dt id="range.use_options">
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
<dt id="range.use_pxe_lease_time">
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
<section id="use-recycle-leases">
<h3>use_recycle_leases</h3>
<dl class="wapi attribute">
<dt id="range.use_recycle_leases">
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
<section id="use-subscribe-settings">
<h3>use_subscribe_settings</h3>
<dl class="wapi attribute">
<dt id="range.use_subscribe_settings">
use_subscribe_settings</dt>
<dd></dd></dl>

<p>Use flag for: subscribe_settings</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-unknown-clients">
<h3>use_unknown_clients</h3>
<dl class="wapi attribute">
<dt id="range.use_unknown_clients">
use_unknown_clients</dt>
<dd></dd></dl>

<p>Use flag for: unknown_clients</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-update-dns-on-lease-renewal">
<h3>use_update_dns_on_lease_renewal</h3>
<dl class="wapi attribute">
<dt id="range.use_update_dns_on_lease_renewal">
use_update_dns_on_lease_renewal</dt>
<dd></dd></dl>

<p>Use flag for: update_dns_on_lease_renewal</p>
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
<section id="next-available-ip">
<h3>next_available_ip</h3>
<p>This function retrieves the next available IP in the range.</p>
<p>This function supports multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>exclude</strong> ( String array. )
A list of IP addresses to exclude.</p>
<p><strong>num</strong> ( Unsigned integer. )
The number of IP addresses you are requesting.</p>
<p><strong>Output fields</strong></p>
<p><strong>ips</strong> ( String array. )
The requested IP addresses.</p>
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
<tr class="row-even"><td><p>always_update_dns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>bootfile</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>bootserver</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>cloud_info</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>ddns_domainname</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ddns_generate_hostname</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>deny_all_clients</p></td>
<td><p>Bool</p></td>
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
<tr class="row-odd"><td><p>dhcp_utilization</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dhcp_utilization_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>disable</p></td>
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
<tr class="row-odd"><td><p>discovery_basic_poll_settings</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>discovery_blackout_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>discovery_member</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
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
<tr class="row-odd"><td><p>email_list</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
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
<tr class="row-odd"><td><p>enable_dhcp_thresholds</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_discovery</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_email_warnings</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_ifmap_publishing</p></td>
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
<tr class="row-odd"><td><p>enable_snmp_warnings</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>end_addr</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-odd"><td><p>endpoint_sources</p></td>
<td><p>[obj]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>exclude</p></td>
<td><p>[struct]</p></td>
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
<tr class="row-even"><td><p>failover_association</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>fingerprint_filter_rules</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>high_water_mark</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>high_water_mark_reset</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ignore_dhcp_option_list_request</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ignore_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ignore_mac_addresses</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>is_split_scope</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>known_clients</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>lease_scavenge_time</p></td>
<td><p>Integer</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>logic_filter_rules</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>low_water_mark</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>low_water_mark_reset</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>mac_filter_rules</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>member</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>ms_ad_user_data</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ms_options</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ms_server</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>nac_filter_rules</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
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
<td><p>Y</p></td>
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
<tr class="row-odd"><td><p>option_filter_rules</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>options</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>port_control_blackout_setting</p></td>
<td><p>struct</p></td>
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
<tr class="row-odd"><td><p>recycle_leases</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>relay_agent_filter_rules</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>restart_if_needed</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>same_port_control_discovery_blackout</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>server_association_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>split_member</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>split_scope_exclusion_percent</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>start_addr</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-odd"><td><p>static_hosts</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>subscribe_settings</p></td>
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
<tr class="row-even"><td><p>total_hosts</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>unknown_clients</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>update_dns_on_lease_renewal</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_blackout_setting</p></td>
<td><p>Bool</p></td>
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
<tr class="row-even"><td><p>use_ddns_domainname</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ddns_generate_hostname</p></td>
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
<tr class="row-odd"><td><p>use_discovery_basic_polling_settings</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_email_list</p></td>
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
<tr class="row-even"><td><p>use_enable_dhcp_thresholds</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_enable_discovery</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_enable_ifmap_publishing</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ignore_dhcp_option_list_request</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ignore_id</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_known_clients</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_lease_scavenge_time</p></td>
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
<tr class="row-even"><td><p>use_recycle_leases</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_subscribe_settings</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_unknown_clients</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_update_dns_on_lease_renewal</p></td>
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
