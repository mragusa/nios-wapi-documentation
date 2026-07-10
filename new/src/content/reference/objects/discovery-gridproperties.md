---
layout: "layouts/object.njk"
title: "discovery:gridproperties : The Grid discovery properties object."
objectName: "discovery:gridproperties"
objectTitle: "The Grid discovery properties object"
description: "The object provides information about the Grid discovery properties."
sourcePath: "current/10.113.21.71/wapidoc/objects/discovery.gridproperties.html"
permalink: "/reference/objects/discovery-gridproperties/index.html"
---

## Purpose

The object provides information about the Grid discovery properties.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/discovery:gridproperties` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/discovery:gridproperties` | Not supported for this object. |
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
<button id="tabs-65-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-65-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-65-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-65-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-65-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-65-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-65-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-65-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-65-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-65-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/discovery:gridproperties?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-65-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-65-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/discovery:gridproperties"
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
<div id="tabs-65-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-65-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/discovery:gridproperties?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-65-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-65-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/discovery:gridproperties?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "discovery:gridproperties/<object-reference>",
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

<section id="discovery-gridproperties-the-grid-discovery-properties-object">

<p>The object provides information about the Grid discovery properties.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to discovery:gridproperties are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the discovery:gridproperties object reference has the
following components:</p>
<blockquote><ul>
<li><p>The grid name.</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>discovery:gridproperties/
ZGlzY292ZXJ5LmNsdXN0ZXJfZGlzY292ZXJ5X3Byb3BlcnRpZXMkMA:Infoblox</p>
</dd>
</dl>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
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
<p>The basic version of the object contains the field(s): <strong>grid_name</strong>.</p>
<section id="advanced-polling-settings">
<h3>advanced_polling_settings</h3>
<dl class="wapi attribute">
<dt id="discovery:gridproperties.advanced_polling_settings">
advanced_polling_settings</dt>
<dd></dd></dl>

<p>Discovery advanced polling settings.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">The advanced polling settings structure</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;arp_aggregate_limit&#39;: 30,
&#39;arp_cache_refresh_interval&#39;: 300,
&#39;dhcp_router_as_seed&#39;: True,
&#39;disable_discovery_outside_ipam&#39;: False,
&#39;enable_purge_expired_endhost_data&#39;: True,
&#39;ping_retries&#39;: 2,
&#39;ping_sweep_interval&#39;: 86400,
&#39;ping_timeout&#39;: 1000,
&#39;polling_authenticate_snmpv2c_or_later_only&#39;: True,
&#39;purge_expired_device_data&#39;: 7,
&#39;purge_expired_endhost_data&#39;: 86400,
&#39;route_limit&#39;: 3000,
&#39;syslog_ipam_events&#39;: False,
&#39;syslog_network_events&#39;: True,
&#39;tcp_scan_technique&#39;: &#39;SYN&#39;}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="advanced-sdn-polling-settings">
<h3>advanced_sdn_polling_settings</h3>
<dl class="wapi attribute">
<dt id="discovery:gridproperties.advanced_sdn_polling_settings">
advanced_sdn_polling_settings</dt>
<dd></dd></dl>

<p>Discovery advanced polling settings.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">The advanced SDN polling settings structure</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;disable_sdn_discovery_outside_ipam&#39;: False,
&#39;networks_mapping_policy&#39;: &#39;DISABLED&#39;}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="advisor-settings">
<h3>advisor_settings</h3>
<dl class="wapi attribute">
<dt id="discovery:gridproperties.advisor_settings">
advisor_settings</dt>
<dd></dd></dl>

<p>Advisor settings.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Advisor Settings structure</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;auth_type&#39;: &#39;TOKEN&#39;,
&#39;enable_proxy&#39;: False,
&#39;execution_hour&#39;: 3,
&#39;execution_interval&#39;: 86400,
&#39;min_severity&#39;: &#39;8.0&#39;,
&#39;use_proxy_username_passwd&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="auto-conversion-settings">
<h3>auto_conversion_settings</h3>
<dl class="wapi attribute">
<dt id="discovery:gridproperties.auto_conversion_settings">
auto_conversion_settings</dt>
<dd></dd></dl>

<p>Automatic conversion settings.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">This struct contains settings for automatic conversion</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="basic-polling-settings">
<h3>basic_polling_settings</h3>
<dl class="wapi attribute">
<dt id="discovery:gridproperties.basic_polling_settings">
basic_polling_settings</dt>
<dd></dd></dl>

<p>Discovery basic polling settings.</p>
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
</section>
<section id="basic-sdn-polling-settings">
<h3>basic_sdn_polling_settings</h3>
<dl class="wapi attribute">
<dt id="discovery:gridproperties.basic_sdn_polling_settings">
basic_sdn_polling_settings</dt>
<dd></dd></dl>

<p>Discovery basic polling settings.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Basic SDN Poll Settings</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;end_host_polling&#39;: &#39;PERIODIC&#39;,
&#39;end_host_polling_interval&#39;: 3600,
&#39;sdn_discovery&#39;: True}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="cli-credentials">
<h3>cli_credentials</h3>
<dl class="wapi attribute">
<dt id="discovery:gridproperties.cli_credentials">
cli_credentials</dt>
<dd></dd></dl>

<p>Discovery CLI credentials.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">CLI credential</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="device-hints">
<h3>device_hints</h3>
<dl class="wapi attribute">
<dt id="discovery:gridproperties.device_hints">
device_hints</dt>
<dd></dd></dl>

<p>Device Hints.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">This struct contains Device Hint</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="discovery-blackout-setting">
<h3>discovery_blackout_setting</h3>
<dl class="wapi attribute">
<dt id="discovery:gridproperties.discovery_blackout_setting">
discovery_blackout_setting</dt>
<dd></dd></dl>

<p>Discovery blackout setting.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Blackout Setting</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>{&#39;enable_blackout&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dns-lookup-option">
<h3>dns_lookup_option</h3>
<dl class="wapi attribute">
<dt id="discovery:gridproperties.dns_lookup_option">
dns_lookup_option</dt>
<dd></dd></dl>

<p>The type of the devices the DNS processor operates on.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>ALL</p></li>
<li><p>INFRAONLY</p></li>
<li><p>OFF</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>INFRAONLY</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dns-lookup-throttle">
<h3>dns_lookup_throttle</h3>
<dl class="wapi attribute">
<dt id="discovery:gridproperties.dns_lookup_throttle">
dns_lookup_throttle</dt>
<dd></dd></dl>

<p>The percentage of available capacity the DNS processor operates at.</p>
<p>Valid values are unsigned integer between 1 and 100, inclusive.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>100</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-advisor">
<h3>enable_advisor</h3>
<dl class="wapi attribute">
<dt id="discovery:gridproperties.enable_advisor">
enable_advisor</dt>
<dd></dd></dl>

<p>Advisor application enabled/disabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-auto-conversion">
<h3>enable_auto_conversion</h3>
<dl class="wapi attribute">
<dt id="discovery:gridproperties.enable_auto_conversion">
enable_auto_conversion</dt>
<dd></dd></dl>

<p>The flag that enables automatic conversion of discovered data.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-auto-updates">
<h3>enable_auto_updates</h3>
<dl class="wapi attribute">
<dt id="discovery:gridproperties.enable_auto_updates">
enable_auto_updates</dt>
<dd></dd></dl>

<p>The flag that enables updating discovered data for managed objects.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="grid-name">
<h3>grid_name</h3>
<dl class="wapi attribute">
<dt id="discovery:gridproperties.grid_name">
grid_name</dt>
<dd></dd></dl>

<p>The Grid name.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The grid_name is part of the base object.</p>
<p>The grid_name cannot be updated.</p>
<p>grid_name cannot be written.</p>
</section>
<section id="ignore-conflict-duration">
<h3>ignore_conflict_duration</h3>
<dl class="wapi attribute">
<dt id="discovery:gridproperties.ignore_conflict_duration">
ignore_conflict_duration</dt>
<dd></dd></dl>

<p>Determines the timeout to ignore the discovery conflict duration
(in seconds).</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>86400</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="port-control-blackout-setting">
<h3>port_control_blackout_setting</h3>
<dl class="wapi attribute">
<dt id="discovery:gridproperties.port_control_blackout_setting">
port_control_blackout_setting</dt>
<dd></dd></dl>

<p>Port control blackout setting.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Blackout Setting</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>{&#39;enable_blackout&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ports">
<h3>ports</h3>
<dl class="wapi attribute">
<dt id="discovery:gridproperties.ports">
ports</dt>
<dd></dd></dl>

<p>Ports to scan.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">The discovery port structure</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  [ {&#39;comment&#39;: &#39;tcpmux&#39;, &#39;port&#39;: 1, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;echo&#39;, &#39;port&#39;: 7, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;discard&#39;, &#39;port&#39;: 9, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;systat&#39;, &#39;port&#39;: 11, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;daytime&#39;, &#39;port&#39;: 13, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;qotd&#39;, &#39;port&#39;: 17, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;chargen&#39;, &#39;port&#39;: 19, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;ftp-data&#39;, &#39;port&#39;: 20, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;ftp&#39;, &#39;port&#39;: 21, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;ssh&#39;, &#39;port&#39;: 22, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;telnet&#39;, &#39;port&#39;: 23, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;smtp&#39;, &#39;port&#39;: 25, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;time&#39;, &#39;port&#39;: 37, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;nameserver&#39;, &#39;port&#39;: 42, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;domain&#39;, &#39;port&#39;: 53, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;bootps&#39;, &#39;port&#39;: 67, &#39;type&#39;: &#39;UDP&#39;},
{&#39;comment&#39;: &#39;bootps&#39;, &#39;port&#39;: 67, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;bootpc&#39;, &#39;port&#39;: 68, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;tftp&#39;, &#39;port&#39;: 69, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;http&#39;, &#39;port&#39;: 80, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;kerberos&#39;, &#39;port&#39;: 88, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;linuxconf&#39;, &#39;port&#39;: 98, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;pop2&#39;, &#39;port&#39;: 109, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;pop3&#39;, &#39;port&#39;: 110, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;sunrpc&#39;, &#39;port&#39;: 111, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;sftp&#39;, &#39;port&#39;: 115, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;ntp&#39;, &#39;port&#39;: 123, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;netbios-ns&#39;, &#39;port&#39;: 137, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;netbios-dgm&#39;, &#39;port&#39;: 138, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;netbios-ssn&#39;, &#39;port&#39;: 139, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;imap&#39;, &#39;port&#39;: 143, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;snmp&#39;, &#39;port&#39;: 161, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;imap3&#39;, &#39;port&#39;: 220, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;bgmp&#39;, &#39;port&#39;: 264, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;https&#39;, &#39;port&#39;: 443, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;smpts&#39;, &#39;port&#39;: 465, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;printer&#39;, &#39;port&#39;: 515, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;socks&#39;, &#39;port&#39;: 1080, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;mysql&#39;, &#39;port&#39;: 3306, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;postgres&#39;, &#39;port&#39;: 5432, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;x11&#39;, &#39;port&#39;: 6000, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;ircd&#39;, &#39;port&#39;: 6667, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;webcache&#39;, &#39;port&#39;: 8080, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;jetdirect&#39;, &#39;port&#39;: 9100, &#39;type&#39;: &#39;TCP&#39;}]
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="same-port-control-discovery-blackout">
<h3>same_port_control_discovery_blackout</h3>
<dl class="wapi attribute">
<dt id="discovery:gridproperties.same_port_control_discovery_blackout">
same_port_control_discovery_blackout</dt>
<dd></dd></dl>

<p>Determines if the same port control is used for discovery blackout.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="snmpv1v2-credentials">
<h3>snmpv1v2_credentials</h3>
<dl class="wapi attribute">
<dt id="discovery:gridproperties.snmpv1v2_credentials">
snmpv1v2_credentials</dt>
<dd></dd></dl>

<p>Discovery SNMP v1 and v2 credentials.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">SNMP Credential</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="snmpv3-credentials">
<h3>snmpv3_credentials</h3>
<dl class="wapi attribute">
<dt id="discovery:gridproperties.snmpv3_credentials">
snmpv3_credentials</dt>
<dd></dd></dl>

<p>Discovery SNMP v3 credentials.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">SNMP v3 Credential</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="unmanaged-ips-limit">
<h3>unmanaged_ips_limit</h3>
<dl class="wapi attribute">
<dt id="discovery:gridproperties.unmanaged_ips_limit">
unmanaged_ips_limit</dt>
<dd></dd></dl>

<p>Limit of discovered unmanaged IP address which determines how
frequently the user is notified about the new unmanaged IP address in
a particular network.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>20</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="unmanaged-ips-timeout">
<h3>unmanaged_ips_timeout</h3>
<dl class="wapi attribute">
<dt id="discovery:gridproperties.unmanaged_ips_timeout">
unmanaged_ips_timeout</dt>
<dd></dd></dl>

<p>Determines the timeout between two notifications (in seconds) about
the new unmanaged IP address in a particular network. The value must
be between 60 seconds and the number of seconds remaining to Jan 2038.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>300</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="vrf-mapping-policy">
<h3>vrf_mapping_policy</h3>
<dl class="wapi attribute">
<dt id="discovery:gridproperties.vrf_mapping_policy">
vrf_mapping_policy</dt>
<dd></dd></dl>

<p>The policy type used to define the behavior of the VRF mapping.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>NONE</p></li>
<li><p>RULE_AND_INTERNAL_BASED</p></li>
<li><p>RULE_BASED</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>NONE</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="vrf-mapping-rules">
<h3>vrf_mapping_rules</h3>
<dl class="wapi attribute">
<dt id="discovery:gridproperties.vrf_mapping_rules">
vrf_mapping_rules</dt>
<dd></dd></dl>

<p>VRF mapping rules.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">This struct contains VRF Mapping Rule</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
</section>
<section id="function-calls">
<h2>Function Calls</h2>
<section id="advisor-run-now">
<h3>advisor_run_now</h3>
<p>This function is used to launch Advisor immediately</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>exec_status</strong> ( String. )
OK if funccall succeeded, otherwise ERROR.</p>
</section>
<section id="advisor-test-connection">
<h3>advisor_test_connection</h3>
<p>This function is used to test connection to Advisor central</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>address</strong> ( String. ). This parameter is mandatory.
Host name or ip address of the Advisor server</p>
<p><strong>auth_token</strong> ( String. )
Advisor AUTH token</p>
<p><strong>auth_type</strong> ( String. Valid values are: “TOKEN”, “CREDS” ). This parameter is mandatory.
Authentication type used for Advisor server</p>
<p><strong>enable_proxy</strong> ( Bool. )
Use proxy server if true.</p>
<p><strong>min_severity</strong> ( String. ). This parameter is mandatory.
Advisor minimal severity</p>
<p><strong>network_interface_type</strong> ( String. Valid values are: “MGMT”, “LAN1”, “LAN2”, “VLAN” ). This parameter is mandatory.
The type of the network interface on consolidator member.</p>
<p><strong>network_interface_virtual_ip</strong> ( String. )
The interface for Advisor application on consolidator member.</p>
<p><strong>password</strong> ( String. )
Password for Advisor server</p>
<p><strong>port</strong> ( Unsigned integer. ). This parameter is mandatory.
Port number the Advisor server listens on</p>
<p><strong>proxy_address</strong> ( String. )
Host name or ip address of the proxy server.</p>
<p><strong>proxy_password</strong> ( String. )
Proxy password.</p>
<p><strong>proxy_port</strong> ( Unsigned integer. )
Port number the proxy listens on.</p>
<p><strong>proxy_username</strong> ( String. )
Proxy username.</p>
<p><strong>use_proxy_username_passwd</strong> ( Bool. )
Is proxy authorization required?</p>
<p><strong>username</strong> ( String. )
Username for Advisor server</p>
<p><strong>Output fields</strong></p>
<p><strong>last_exec_details</strong> ( String. )
Details of the last execution attempt of Advisor.
Describes the error or warning with a string</p>
<p><strong>last_exec_status</strong> ( String. Valid values are: “OK”, “WARNING”, “ERROR” )
Result of the last execution attempt of Advisor</p>
<p><strong>last_exec_time</strong> ( Timestamp. )
Timestamp of the Advisor last execution attempt’</p>
</section>
<section id="diagnostic">
<h3>diagnostic</h3>
<p>This function is used to execute a discovery diagnostic to help
determine why a specific device is presenting difficulties in
discovery.</p>
<p>For example, a given device may be reachable but may show an overall
status of Failed in the Discovery Status GUI dialog. Discovery
diagnostic steps through a complete discovery process based on the
configuration on the Probe member to which the device is assigned.
The diagnostic runs all the way from fetching the SNMP object ID
information to the ARP table reading and to ICMP pings and traceroutes.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>address</strong> ( String. ). This parameter is mandatory.
The IPv4 or IPv6 address of the device on which you want to perform
the test. The discovery diagnostic runs a full discovery procedure
against the specified IP address.</p>
<p><strong>community_string</strong> ( String. )
The community string for the device if the required SNMP credential is
not currently configured for the discovery member. It may not be
necessary to enter a community string if the device is already
discovered by NIOS and is a managed device.</p>
<p><strong>discovery_member</strong> ( String. )
Host name of the discovery member to use.
You must specify a discovery member or a network view.</p>
<p><strong>enable_snmp_debug</strong> ( Bool. )
Determines whether SNMP debug is enabled.
The default value is “True”.</p>
<p><strong>force_test</strong> ( Bool. )
Determines if a diagnostic against the device is forced.</p>
<p><strong>network_view</strong> ( String. )
Network view in which the IP address resides. NIOS conducts a
discovery diagnostic for the IP address in the selected network view.
You must specify a discovery member or a network view.</p>
<p><strong>Output fields</strong></p>
<p><strong>session_id</strong> ( String. )
The diagnostic session ID which can be used to retrieve status.</p>
</section>
<section id="diagnostic-status">
<h3>diagnostic_status</h3>
<p>This function is used to retrieve diagnostic status.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>session_id</strong> ( String. ). This parameter is mandatory.
Session ID returned by the diagnostic function call.</p>
<p><strong>start</strong> ( Integer. ). This parameter is mandatory.
Start position of the text to return or be returned.</p>
<p><strong>Output fields</strong></p>
<p><strong>end</strong> ( Integer. )
End position of the resulting text string.</p>
<p><strong>session_id</strong> ( String. )
Session ID returned by the diagnostic function call.</p>
<p><strong>start</strong> ( Integer. )
Start position of the text to return or be returned.</p>
<p><strong>status</strong> ( String. Valid values are: “INPROGRESS”, “COMPLETED”, “FAILED” )
Status of the diagnostic.</p>
<p><strong>text</strong> ( String. )
The resulting text string.</p>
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
<tr class="row-even"><td><p>advanced_polling_settings</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>advanced_sdn_polling_settings</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>advisor_settings</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>auto_conversion_settings</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>basic_polling_settings</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>basic_sdn_polling_settings</p></td>
<td><p>struct</p></td>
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
<tr class="row-odd"><td><p>device_hints</p></td>
<td><p>[struct]</p></td>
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
<tr class="row-odd"><td><p>dns_lookup_option</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns_lookup_throttle</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_advisor</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_auto_conversion</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_auto_updates</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>grid_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ignore_conflict_duration</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>port_control_blackout_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ports</p></td>
<td><p>[struct]</p></td>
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
<tr class="row-odd"><td><p>snmpv1v2_credentials</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>snmpv3_credentials</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>unmanaged_ips_limit</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>unmanaged_ips_timeout</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>vrf_mapping_policy</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>vrf_mapping_rules</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
</section>
