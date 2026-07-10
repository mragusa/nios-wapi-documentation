---
layout: "layouts/object.njk"
title: "ipv6range : DHCP IPv6 Range object."
objectName: "ipv6range"
objectTitle: "DHCP IPv6 Range object"
description: "A DHCP IPv6 range defines the specified range of IP addresses in an IPv6 network. A DHCP IPv6 range should be added for an IPv6 network so the Infoblox appliance can assign IP addresses within that specified range to DHCP clients. If the client is on an IPv6 network that is assigned a DHCP IPv6 range, the device distributes an available IP address from that range to the DHCP client, or to a DHCP relay agent if the request came through an agent. The DHCP IPv6 range should also be assigned with a device. If devices are in a grid, the particular member serving DHCP for the DHCP IPv6 range must be specified. If the server is an independent device, this device must be specified as the member that serves the DHCP IPv6 range."
sourcePath: "current/10.113.21.71/wapidoc/objects/ipv6range.html"
permalink: "/reference/objects/ipv6range/index.html"
---

## Purpose

A DHCP IPv6 range defines the specified range of IP addresses in an IPv6 network. A DHCP IPv6 range should be added for an IPv6 network so the Infoblox appliance can assign IP addresses within that specified range to DHCP clients. If the client is on an IPv6 network that is assigned a DHCP IPv6 range, the device distributes an available IP address from that range to the DHCP client, or to a DHCP relay agent if the request came through an agent. The DHCP IPv6 range should also be assigned with a device. If devices are in a grid, the particular member serving DHCP for the DHCP IPv6 range must be specified. If the server is an independent device, this device must be specified as the member that serves the DHCP IPv6 range.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/ipv6range` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/ipv6range` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `end_addr`
- `ipv6_end_prefix`
- `ipv6_prefix_bits`
- `ipv6_start_prefix`
- `network`
- `start_addr`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-197-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-197-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-197-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-197-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-197-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-197-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-197-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-197-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-197-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-197-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/ipv6range?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-197-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-197-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/ipv6range"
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
<div id="tabs-197-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-197-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/ipv6range?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-197-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-197-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/ipv6range?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-198-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-198-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-198-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-198-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-198-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-198-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-198-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-198-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-198-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-198-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "end_addr": "<end_addr>",   "ipv6_end_prefix": "<ipv6_end_prefix>",   "ipv6_prefix_bits": "<ipv6_prefix_bits>",   "ipv6_start_prefix": "<ipv6_start_prefix>",   "network": "<network>",   "start_addr": "<start_addr>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/ipv6range"
```

</div>
<div id="tabs-198-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-198-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "end_addr": "<end_addr>",
  "ipv6_end_prefix": "<ipv6_end_prefix>",
  "ipv6_prefix_bits": "<ipv6_prefix_bits>",
  "ipv6_start_prefix": "<ipv6_start_prefix>",
  "network": "<network>",
  "start_addr": "<start_addr>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/ipv6range",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-198-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-198-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "end_addr": "<end_addr>",   "ipv6_end_prefix": "<ipv6_end_prefix>",   "ipv6_prefix_bits": "<ipv6_prefix_bits>",   "ipv6_start_prefix": "<ipv6_start_prefix>",   "network": "<network>",   "start_addr": "<start_addr>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/ipv6range"
```

</div>
<div id="tabs-198-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-198-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "end_addr": "<end_addr>",
  "ipv6_end_prefix": "<ipv6_end_prefix>",
  "ipv6_prefix_bits": "<ipv6_prefix_bits>",
  "ipv6_start_prefix": "<ipv6_start_prefix>",
  "network": "<network>",
  "start_addr": "<start_addr>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/ipv6range"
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
    "_ref": "ipv6range/<object-reference>",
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

<section id="ipv6range-dhcp-ipv6-range-object">

<p>A DHCP IPv6 range defines the specified range of IP addresses in an
IPv6 network. A DHCP IPv6 range should be added for an IPv6 network
so the Infoblox appliance can assign IP addresses within that specified
range to DHCP clients. If the client is on an IPv6 network that is assigned
a DHCP IPv6 range, the device distributes an available IP address from that
range to the DHCP client, or to a DHCP relay agent if the request came
through an agent. The DHCP IPv6 range should also be assigned with
a device. If devices are in a grid, the particular member serving DHCP for
the DHCP IPv6 range must be specified. If the server is an independent
device, this device must be specified as the member that serves the DHCP
IPv6 range.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to ipv6range are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a DHCP IPv6 Range object reference has the following
components:</p>
<blockquote><ul>
<li><p>Start address of the range</p></li>
<li><p>End address of the range</p></li>
<li><p>Name of the view</p></li>
</ul>
</blockquote>
<p>Example: ipv6range/ZG5zLmJpbmRfY25h:abcd::1/abcd::10/external</p>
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
<td><p>The field is required if address_type is ADDRESS/BOTH.</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_end_prefix</p></td>
<td><p>The field is required if address_type is PREFIX/BOTH.</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_prefix_bits</p></td>
<td><p>The field is required if address_type is PREFIX/BOTH.</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_start_prefix</p></td>
<td><p>The field is required if address_type is PREFIX/BOTH.</p></td>
</tr>
<tr class="row-even"><td><p>network</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>start_addr</p></td>
<td><p>The field is required if address_type is ADDRESS/BOTH.</p></td>
</tr>
</tbody>
</table>
<section id="address-type">
<h3>address_type</h3>
<dl class="wapi attribute">
<dt id="ipv6range.address_type">
address_type</dt>
<dd></dd></dl>

<p>Type of a DHCP IPv6 Range object.
Valid values are “ADDRESS”, “PREFIX”, or “BOTH”.
When the address type is “ADDRESS”, values for the ‘start_addr’ and
‘end_addr’ members are required. When the address type is “PREFIX”,
values for ‘ipv6_start_prefix’, ‘ipv6_end_prefix’, and
‘ipv6_prefix_bits’ are required. When the address type is “BOTH”,
values for ‘start_addr’, ‘end_addr’, ‘ipv6_start_prefix’,
‘ipv6_end_prefix’, and ‘ipv6_prefix_bits’ are all required.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>ADDRESS</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="cloud-info">
<h3>cloud_info</h3>
<dl class="wapi attribute">
<dt id="ipv6range.cloud_info">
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
<dt id="ipv6range.comment">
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
<section id="disable">
<h3>disable</h3>
<dl class="wapi attribute">
<dt id="ipv6range.disable">
disable</dt>
<dd></dd></dl>

<p>Determines whether a range is disabled or not.
When this is set to False, the range is enabled.</p>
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
<dt id="ipv6range.discover_now_status">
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
<dt id="ipv6range.discovery_basic_poll_settings">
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
<p>discovery_basic_poll_settings is associated with the field <a href="#legacy-link-#ipv6range-use-discovery-basic-polling-settings">use_discovery_basic_polling_settings</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="discovery-blackout-setting">
<h3>discovery_blackout_setting</h3>
<dl class="wapi attribute">
<dt id="ipv6range.discovery_blackout_setting">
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
<p>discovery_blackout_setting is associated with the field <a href="#legacy-link-#ipv6range-use-blackout-setting">use_blackout_setting</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="discovery-member">
<h3>discovery_member</h3>
<dl class="wapi attribute">
<dt id="ipv6range.discovery_member">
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
<p>discovery_member is associated with the field <a href="#legacy-link-#ipv6range-use-enable-discovery">use_enable_discovery</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-discovery">
<h3>enable_discovery</h3>
<dl class="wapi attribute">
<dt id="ipv6range.enable_discovery">
enable_discovery</dt>
<dd></dd></dl>

<p>Determines whether a discovery is enabled or not for this range.
When this is set to False, the discovery for this range is disabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>enable_discovery is associated with the field <a href="#legacy-link-#ipv6range-use-enable-discovery">use_enable_discovery</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-immediate-discovery">
<h3>enable_immediate_discovery</h3>
<dl class="wapi attribute">
<dt id="ipv6range.enable_immediate_discovery">
enable_immediate_discovery</dt>
<dd></dd></dl>

<p>Determines if the discovery for the range should be immediately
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
<section id="end-addr">
<h3>end_addr</h3>
<dl class="wapi attribute">
<dt id="ipv6range.end_addr">
end_addr</dt>
<dd></dd></dl>

<p>The <a href="/reference/glossary/">IPv6 Address</a> end address of the DHCP IPv6 range.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The field is required if address_type is ADDRESS/BOTH.</p>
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
<dt id="ipv6range.endpoint_sources">
endpoint_sources</dt>
<dd></dd></dl>

<p>The endpoints that provides data for the DHCP IPv6 Range object.</p>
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
<dt id="ipv6range.exclude">
exclude</dt>
<dd></dd></dl>

<p>These are ranges of IP addresses that the appliance does not use
to assign to clients. You can use these exclusion addresses as static
IP addresses. They contain the start and end addresses of the exclusion
range, and optionally,information about this exclusion range.</p>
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
<dt id="ipv6range.extattrs">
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
<section id="ipv6-end-prefix">
<h3>ipv6_end_prefix</h3>
<dl class="wapi attribute">
<dt id="ipv6range.ipv6_end_prefix">
ipv6_end_prefix</dt>
<dd></dd></dl>

<p>The <a href="/reference/glossary/">IPv6 Address</a> end prefix of the DHCP IPv6 range.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The field is required if address_type is PREFIX/BOTH.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="ipv6-prefix-bits">
<h3>ipv6_prefix_bits</h3>
<dl class="wapi attribute">
<dt id="ipv6range.ipv6_prefix_bits">
ipv6_prefix_bits</dt>
<dd></dd></dl>

<p>Prefix bits of the DHCP IPv6 range.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The field is required if address_type is PREFIX/BOTH.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="ipv6-start-prefix">
<h3>ipv6_start_prefix</h3>
<dl class="wapi attribute">
<dt id="ipv6range.ipv6_start_prefix">
ipv6_start_prefix</dt>
<dd></dd></dl>

<p>The <a href="/reference/glossary/">IPv6 Address</a> starting prefix of the DHCP IPv6 range.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The field is required if address_type is PREFIX/BOTH.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="logic-filter-rules">
<h3>logic_filter_rules</h3>
<dl class="wapi attribute">
<dt id="ipv6range.logic_filter_rules">
logic_filter_rules</dt>
<dd></dd></dl>

<p>This field contains the logic filters to be applied to this IPv6 range.
This list corresponds to the match rules that are written to the DHCPv6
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
<p>logic_filter_rules is associated with the field <a href="#legacy-link-#ipv6range-use-logic-filter-rules">use_logic_filter_rules</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="member">
<h3>member</h3>
<dl class="wapi attribute">
<dt id="ipv6range.member">
member</dt>
<dd></dd></dl>

<p>The member that will provide service for this range.</p>
<p><a href="#legacy-link-#ipv6range-server-association-type">server_association_type</a> needs to be set to ‘MEMBER’ if you want
the server specified here to serve the range.
For searching by this field you should use a HTTP method that
contains a body (POST or PUT) with :ref:
<cite>Dhcp Member structure&lt;struct:dhcpmember&gt;</cite>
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
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="ipv6range.name">
name</dt>
<dd></dd></dl>

<p>This field contains the name of the Microsoft scope.</p>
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
</ul>
</section>
<section id="network">
<h3>network</h3>
<dl class="wapi attribute">
<dt id="ipv6range.network">
network</dt>
<dd></dd></dl>

<p>The network this range belongs to,
in <a href="/reference/glossary/">IPv6 Address</a>/<a href="/reference/glossary/">CIDR</a> format.</p>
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
<p>The network is part of the base object.</p>
</section>
<section id="network-view">
<h3>network_view</h3>
<dl class="wapi attribute">
<dt id="ipv6range.network_view">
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
<section id="option-filter-rules">
<h3>option_filter_rules</h3>
<dl class="wapi attribute">
<dt id="ipv6range.option_filter_rules">
option_filter_rules</dt>
<dd></dd></dl>

<p>This field contains the Option filters to be applied to this IPv6 range.
The appliance uses the matching rules of these filters to select the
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
<section id="port-control-blackout-setting">
<h3>port_control_blackout_setting</h3>
<dl class="wapi attribute">
<dt id="ipv6range.port_control_blackout_setting">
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
<p>port_control_blackout_setting is associated with the field <a href="#legacy-link-#ipv6range-use-blackout-setting">use_blackout_setting</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="recycle-leases">
<h3>recycle_leases</h3>
<dl class="wapi attribute">
<dt id="ipv6range.recycle_leases">
recycle_leases</dt>
<dd></dd></dl>

<p>If the field is set to True, the leases are kept in the Recycle
Bin until one week after expiration. Otherwise, the leases are
permanently deleted.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>recycle_leases is associated with the field <a href="#legacy-link-#ipv6range-use-recycle-leases">use_recycle_leases</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="restart-if-needed">
<h3>restart_if_needed</h3>
<dl class="wapi attribute">
<dt id="ipv6range.restart_if_needed">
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
<dt id="ipv6range.same_port_control_discovery_blackout">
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
<p>same_port_control_discovery_blackout is associated with the field <a href="#legacy-link-#ipv6range-use-blackout-setting">use_blackout_setting</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="server-association-type">
<h3>server_association_type</h3>
<dl class="wapi attribute">
<dt id="ipv6range.server_association_type">
server_association_type</dt>
<dd></dd></dl>

<p>The type of server that is going to serve the range. Valid values are:</p>
<blockquote><ul>
<li><p>MEMBER</p></li>
<li><p>NONE</p></li>
</ul>
</blockquote>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>NONE</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="start-addr">
<h3>start_addr</h3>
<dl class="wapi attribute">
<dt id="ipv6range.start_addr">
start_addr</dt>
<dd></dd></dl>

<p>The <a href="/reference/glossary/">IPv6 Address</a> starting address of the DHCP IPv6 range.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The field is required if address_type is ADDRESS/BOTH.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The start_addr is part of the base object.</p>
</section>
<section id="subscribe-settings">
<h3>subscribe_settings</h3>
<dl class="wapi attribute">
<dt id="ipv6range.subscribe_settings">
subscribe_settings</dt>
<dd></dd></dl>

<p>The DHCP IPv6 Range Cisco ISE subscribe settings.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Cisco ISE subscribe settings struct</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>subscribe_settings is associated with the field <a href="#legacy-link-#ipv6range-use-subscribe-settings">use_subscribe_settings</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="template">
<h3>template</h3>
<dl class="wapi attribute">
<dt id="ipv6range.template">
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
<section id="use-blackout-setting">
<h3>use_blackout_setting</h3>
<dl class="wapi attribute">
<dt id="ipv6range.use_blackout_setting">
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
<section id="use-discovery-basic-polling-settings">
<h3>use_discovery_basic_polling_settings</h3>
<dl class="wapi attribute">
<dt id="ipv6range.use_discovery_basic_polling_settings">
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
<section id="use-enable-discovery">
<h3>use_enable_discovery</h3>
<dl class="wapi attribute">
<dt id="ipv6range.use_enable_discovery">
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
<section id="use-logic-filter-rules">
<h3>use_logic_filter_rules</h3>
<dl class="wapi attribute">
<dt id="ipv6range.use_logic_filter_rules">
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
<section id="use-recycle-leases">
<h3>use_recycle_leases</h3>
<dl class="wapi attribute">
<dt id="ipv6range.use_recycle_leases">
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
<dt id="ipv6range.use_subscribe_settings">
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
<tr class="row-even"><td><p>address_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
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
<tr class="row-even"><td><p>enable_discovery</p></td>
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
<tr class="row-even"><td><p>end_addr</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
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
<tr class="row-even"><td><p>ipv6_end_prefix</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_prefix_bits</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_start_prefix</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-odd"><td><p>logic_filter_rules</p></td>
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
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>network</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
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
<tr class="row-even"><td><p>option_filter_rules</p></td>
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
<tr class="row-even"><td><p>recycle_leases</p></td>
<td><p>Bool</p></td>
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
<tr class="row-even"><td><p>start_addr</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-odd"><td><p>subscribe_settings</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>template</p></td>
<td><p>String</p></td>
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
<tr class="row-even"><td><p>use_discovery_basic_polling_settings</p></td>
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
<tr class="row-even"><td><p>use_logic_filter_rules</p></td>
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
<tr class="row-even"><td><p>use_subscribe_settings</p></td>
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
