---
layout: "layouts/object.njk"
title: "member : Member object."
objectName: "member"
objectTitle: "Member object"
description: "This object represents the Infoblox Grid Member. Support for the Liquid Crystal Display (LCD) fields lcd_input and use_lcd_input has been deprecated from NIOS 9.0.4 onwards."
sourcePath: "current/10.113.21.71/wapidoc/objects/member.html"
permalink: "/reference/objects/member/index.html"
---

## Purpose

This object represents the Infoblox Grid Member. Support for the Liquid Crystal Display (LCD) fields lcd_input and use_lcd_input has been deprecated from NIOS 9.0.4 onwards.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/member` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/member` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `host_name`
- `ipv6_setting`
- `vip_setting`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-215-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-215-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-215-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-215-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-215-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-215-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-215-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-215-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-215-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-215-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/member?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-215-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-215-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/member"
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
<div id="tabs-215-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-215-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/member?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-215-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-215-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/member?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-216-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-216-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-216-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-216-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-216-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-216-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-216-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-216-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-216-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-216-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "host_name": "<host_name>",   "ipv6_setting": "<ipv6_setting>",   "vip_setting": "<vip_setting>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/member"
```

</div>
<div id="tabs-216-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-216-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "host_name": "<host_name>",
  "ipv6_setting": "<ipv6_setting>",
  "vip_setting": "<vip_setting>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/member",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-216-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-216-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "host_name": "<host_name>",   "ipv6_setting": "<ipv6_setting>",   "vip_setting": "<vip_setting>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/member"
```

</div>
<div id="tabs-216-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-216-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "host_name": "<host_name>",
  "ipv6_setting": "<ipv6_setting>",
  "vip_setting": "<vip_setting>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/member"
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
    "_ref": "member/<object-reference>",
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

<section id="member-member-object">

<p>This object represents the Infoblox Grid Member.
Support for the Liquid Crystal Display (LCD) fields lcd_input and use_lcd_input has been deprecated from NIOS 9.0.4 onwards.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to member are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a member object reference has the following
components:</p>
<blockquote><ul>
<li><p>The member host name.</p></li>
</ul>
</blockquote>
<p>Example: member/ZG5zLm5ldHdvcmtfdmlldyQxMTk:member.com</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Scheduling</p></li>
<li><p>CSV export</p></li>
</ul>
</section>
<section id="fields">
<h2>Fields</h2>
<p>These fields are actual members of the object;
thus, they can be requested by using _return_fields,
if the fields are readable.</p>
<p>The basic version of the object contains the field(s): <strong>config_addr_type, host_name, platform, service_type_configuration</strong>.</p>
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
<tr class="row-even"><td><p>host_name</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>ipv6_setting</p></td>
<td><p>See the field description for more information</p></td>
</tr>
<tr class="row-even"><td><p>vip_setting</p></td>
<td><p>See the field description for more information</p></td>
</tr>
</tbody>
</table>
<section id="active-position">
<h3>active_position</h3>
<dl class="wapi attribute">
<dt id="member.active_position">
active_position</dt>
<dd></dd></dl>

<p>The active server of a Grid member.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The active_position cannot be updated.</p>
<p>active_position cannot be written.</p>
</section>
<section id="additional-ip-list">
<h3>additional_ip_list</h3>
<dl class="wapi attribute">
<dt id="member.additional_ip_list">
additional_ip_list</dt>
<dd></dd></dl>

<p>The additional IP list of a Grid member.
This list contains additional interface information that can be used
at the member level.</p>
<p>Note that interface structure(s) with interface type set
to ‘MGMT’ are not supported.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">IPv6/IPv4 interfaces settings</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="automated-traffic-capture-setting">
<h3>automated_traffic_capture_setting</h3>
<dl class="wapi attribute">
<dt id="member.automated_traffic_capture_setting">
automated_traffic_capture_setting</dt>
<dd></dd></dl>

<p>Member level settings for automated traffic capture.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Automated Traffic Capture</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;destination&#39;: &#39;NONE&#39;,
&#39;include_support_bundle&#39;: False,
&#39;keep_local_copy&#39;: False,
&#39;traffic_capture_enable&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>automated_traffic_capture_setting is associated with the field <a href="#legacy-link-#member-use-automated-traffic-capture">use_automated_traffic_capture</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="bgp-as">
<h3>bgp_as</h3>
<dl class="wapi attribute">
<dt id="member.bgp_as">
bgp_as</dt>
<dd></dd></dl>

<p>The BGP configuration for anycast for a Grid member.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">BGP (Border Gateway Protocol) Autonomous System (AS)</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="member.comment">
comment</dt>
<dd></dd></dl>

<p>A descriptive comment of the Grid member.</p>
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
<section id="config-addr-type">
<h3>config_addr_type</h3>
<dl class="wapi attribute">
<dt id="member.config_addr_type">
config_addr_type</dt>
<dd></dd></dl>

<p>Address configuration type.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>BOTH</p></li>
<li><p>IPV4</p></li>
<li><p>IPV6</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>IPV4</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The config_addr_type is part of the base object.</p>
</section>
<section id="csp-access-key">
<h3>csp_access_key</h3>
<dl class="wapi attribute">
<dt id="member.csp_access_key">
csp_access_key</dt>
<dd></dd></dl>

<p>CSP portal on-prem host access key</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="csp-member-setting">
<h3>csp_member_setting</h3>
<dl class="wapi attribute">
<dt id="member.csp_member_setting">
csp_member_setting</dt>
<dd></dd></dl>

<p>csp setting at member level. Test Setting will be performed for any change under CSP_member_setting.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">CSP Member setting</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>{}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dns-resolver-setting">
<h3>dns_resolver_setting</h3>
<dl class="wapi attribute">
<dt id="member.dns_resolver_setting">
dns_resolver_setting</dt>
<dd></dd></dl>

<p>DNS resolver setting for member.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">DNS resolver Setting</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>See the dns resolver setting struct for default values</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>dns_resolver_setting is associated with the field <a href="#legacy-link-#member-use-dns-resolver-setting">use_dns_resolver_setting</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="dscp">
<h3>dscp</h3>
<dl class="wapi attribute">
<dt id="member.dscp">
dscp</dt>
<dd></dd></dl>

<p>The DSCP (Differentiated Services Code Point) value.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>0</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>dscp is associated with the field <a href="#legacy-link-#member-use-dscp">use_dscp</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="email-setting">
<h3>email_setting</h3>
<dl class="wapi attribute">
<dt id="member.email_setting">
email_setting</dt>
<dd></dd></dl>

<p>The email setting for member.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">The email settings for the Grid member</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;enabled&#39;: False,
&#39;port_number&#39;: 25,
&#39;relay_enabled&#39;: False,
&#39;smtps&#39;: False,
&#39;use_authentication&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>email_setting is associated with the field <a href="#legacy-link-#member-use-email-setting">use_email_setting</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-ha">
<h3>enable_ha</h3>
<dl class="wapi attribute">
<dt id="member.enable_ha">
enable_ha</dt>
<dd></dd></dl>

<p>If set to True, the member has two physical nodes (HA pair).</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="enable-lom">
<h3>enable_lom</h3>
<dl class="wapi attribute">
<dt id="member.enable_lom">
enable_lom</dt>
<dd></dd></dl>

<p>Determines if the LOM functionality is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>enable_lom is associated with the field <a href="#legacy-link-#member-use-enable-lom">use_enable_lom</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-member-redirect">
<h3>enable_member_redirect</h3>
<dl class="wapi attribute">
<dt id="member.enable_member_redirect">
enable_member_redirect</dt>
<dd></dd></dl>

<p>Determines if the member will redirect GUI connections to the
Grid Master or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>enable_member_redirect is associated with the field <a href="#legacy-link-#member-use-enable-member-redirect">use_enable_member_redirect</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-ro-api-access">
<h3>enable_ro_api_access</h3>
<dl class="wapi attribute">
<dt id="member.enable_ro_api_access">
enable_ro_api_access</dt>
<dd></dd></dl>

<p>If set to True and the member object is a Grid Master Candidate,
then read-only API access is enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="extattrs">
<h3>extattrs</h3>
<dl class="wapi attribute">
<dt id="member.extattrs">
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
<section id="external-syslog-backup-servers">
<h3>external_syslog_backup_servers</h3>
<dl class="wapi attribute">
<dt id="member.external_syslog_backup_servers">
external_syslog_backup_servers</dt>
<dd></dd></dl>

<p>The list of external syslog backup servers.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">External syslog backup server</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>external_syslog_backup_servers is associated with the field <a href="#legacy-link-#member-use-external-syslog-backup-servers">use_external_syslog_backup_servers</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="external-syslog-server-enable">
<h3>external_syslog_server_enable</h3>
<dl class="wapi attribute">
<dt id="member.external_syslog_server_enable">
external_syslog_server_enable</dt>
<dd></dd></dl>

<p>Determines if external syslog servers should be enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>external_syslog_server_enable is associated with the field <a href="#legacy-link-#member-use-syslog-proxy-setting">use_syslog_proxy_setting</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ha-cloud-platform">
<h3>ha_cloud_platform</h3>
<dl class="wapi attribute">
<dt id="member.ha_cloud_platform">
ha_cloud_platform</dt>
<dd></dd></dl>

<p>Cloud platform for HA.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>AWS</p></li>
<li><p>AZURE</p></li>
<li><p>GCP</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ha-on-cloud">
<h3>ha_on_cloud</h3>
<dl class="wapi attribute">
<dt id="member.ha_on_cloud">
ha_on_cloud</dt>
<dd></dd></dl>

<p>True: HA on cloud. False: HA not on cloud.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="host-name">
<h3>host_name</h3>
<dl class="wapi attribute">
<dt id="member.host_name">
host_name</dt>
<dd></dd></dl>

<p>The host name of the Grid member.</p>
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
<p>The host_name is part of the base object.</p>
</section>
<section id="ipv6-setting">
<h3>ipv6_setting</h3>
<dl class="wapi attribute">
<dt id="member.ipv6_setting">
ipv6_setting</dt>
<dd></dd></dl>

<p>IPV6 setting for member.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">IPv6 Settings</a> struct.</p>
<p><strong>Create</strong></p>
<p>At least one of vip_setting and ipv6_setting is required.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ipv6-static-routes">
<h3>ipv6_static_routes</h3>
<dl class="wapi attribute">
<dt id="member.ipv6_static_routes">
ipv6_static_routes</dt>
<dd></dd></dl>

<p>List of IPv6 static routes.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">IPv6 Network Settings</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="is-dscp-capable">
<h3>is_dscp_capable</h3>
<dl class="wapi attribute">
<dt id="member.is_dscp_capable">
is_dscp_capable</dt>
<dd></dd></dl>

<p>Determines if a Grid member supports DSCP
(Differentiated Services Code Point).</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The is_dscp_capable cannot be updated.</p>
<p>is_dscp_capable cannot be written.</p>
</section>
<section id="lan2-enabled">
<h3>lan2_enabled</h3>
<dl class="wapi attribute">
<dt id="member.lan2_enabled">
lan2_enabled</dt>
<dd></dd></dl>

<p>If this is set to “true”, the LAN2 port is enabled
as an independent port or as a port for failover purposes.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="lan2-port-setting">
<h3>lan2_port_setting</h3>
<dl class="wapi attribute">
<dt id="member.lan2_port_setting">
lan2_port_setting</dt>
<dd></dd></dl>

<p>Settings for the Grid member LAN2 port
if ‘lan2_enabled’ is set to “true”.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">LAN2 Port Setting</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="lom-network-config">
<h3>lom_network_config</h3>
<dl class="wapi attribute">
<dt id="member.lom_network_config">
lom_network_config</dt>
<dd></dd></dl>

<p>The Network configurations for LOM.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">The LOM network configuration structure</a> struct array. The array supports a maximum of 2 element(s).</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>[{&#39;is_lom_capable&#39;: False}, {&#39;is_lom_capable&#39;: False}]
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="lom-users">
<h3>lom_users</h3>
<dl class="wapi attribute">
<dt id="member.lom_users">
lom_users</dt>
<dd></dd></dl>

<p>The list of LOM users.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">The Lights Out Management (LOM) user</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="master-candidate">
<h3>master_candidate</h3>
<dl class="wapi attribute">
<dt id="member.master_candidate">
master_candidate</dt>
<dd></dd></dl>

<p>Determines if a Grid member is a Grid Master Candidate or not.
This flag enables the Grid member to assume the role of the
Grid Master as a disaster recovery measure.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="member-service-communication">
<h3>member_service_communication</h3>
<dl class="wapi attribute">
<dt id="member.member_service_communication">
member_service_communication</dt>
<dd></dd></dl>

<p>Configure communication type for various services.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Member Service Communication</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="mgmt-port-setting">
<h3>mgmt_port_setting</h3>
<dl class="wapi attribute">
<dt id="member.mgmt_port_setting">
mgmt_port_setting</dt>
<dd></dd></dl>

<p>Settings for the member MGMT port.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">MGMT Port Setting</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="mmdb-ea-build-time">
<h3>mmdb_ea_build_time</h3>
<dl class="wapi attribute">
<dt id="member.mmdb_ea_build_time">
mmdb_ea_build_time</dt>
<dd></dd></dl>

<p>Extensible attributes Topology database build time.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The mmdb_ea_build_time cannot be updated.</p>
<p>mmdb_ea_build_time cannot be written.</p>
</section>
<section id="mmdb-geoip-build-time">
<h3>mmdb_geoip_build_time</h3>
<dl class="wapi attribute">
<dt id="member.mmdb_geoip_build_time">
mmdb_geoip_build_time</dt>
<dd></dd></dl>

<p>GeoIP Topology database build time.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The mmdb_geoip_build_time cannot be updated.</p>
<p>mmdb_geoip_build_time cannot be written.</p>
</section>
<section id="nat-setting">
<h3>nat_setting</h3>
<dl class="wapi attribute">
<dt id="member.nat_setting">
nat_setting</dt>
<dd></dd></dl>

<p>NAT settings for the member.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">NAT Settings</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="node-info">
<h3>node_info</h3>
<dl class="wapi attribute">
<dt id="member.node_info">
node_info</dt>
<dd></dd></dl>

<p>The node information list with detailed status
report on the operations of the Grid Member,
mgmt_port_setting must be enabled when configuring
the MGMT Port using the node_info field.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Node Info</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>[{}]
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ntp-setting">
<h3>ntp_setting</h3>
<dl class="wapi attribute">
<dt id="member.ntp_setting">
ntp_setting</dt>
<dd></dd></dl>

<p>The member Network Time Protocol (NTP) settings.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">The member Network Time Protocol (NTP) settings structure</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;enable_external_ntp_servers&#39;: False,
&#39;enable_ntp&#39;: False,
&#39;exclude_grid_master_ntp_server&#39;: False,
&#39;local_ntp_stratum:&#39;: 15,
&#39;ntp_acl&#39;: {&#39;ac_list&#39;: [], &#39;acl_type&#39;: &#39;NONE&#39;, &#39;service&#39;: &#39;TIME&#39;},
&#39;ntp_keys&#39;: [],
&#39;ntp_kod&#39;: False,
&#39;ntp_servers&#39;: [],
&#39;use_default_stratum:&#39;: True,
&#39;use_local_ntp_stratum&#39;: False,
&#39;use_ntp_acl&#39;: False,
&#39;use_ntp_keys&#39;: False,
&#39;use_ntp_kod&#39;: False,
&#39;use_ntp_servers&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ospf-list">
<h3>ospf_list</h3>
<dl class="wapi attribute">
<dt id="member.ospf_list">
ospf_list</dt>
<dd></dd></dl>

<p>The OSPF area configuration (for anycast)
list for a Grid member.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">OSPF Settings</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="passive-ha-arp-enabled">
<h3>passive_ha_arp_enabled</h3>
<dl class="wapi attribute">
<dt id="member.passive_ha_arp_enabled">
passive_ha_arp_enabled</dt>
<dd></dd></dl>

<p>The ARP protocol setting on the passive node of an HA pair.
If you do not specify a value, the default value is “false”.
You can only set this value to “true” if the member is an
HA pair.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="platform">
<h3>platform</h3>
<dl class="wapi attribute">
<dt id="member.platform">
platform</dt>
<dd></dd></dl>

<p>Hardware Platform.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>CISCO</p></li>
<li><p>IBVM</p></li>
<li><p>INFOBLOX</p></li>
<li><p>RIVERBED</p></li>
<li><p>VNIOS</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>INFOBLOX</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The platform is part of the base object.</p>
</section>
<section id="pre-provisioning">
<h3>pre_provisioning</h3>
<dl class="wapi attribute">
<dt id="member.pre_provisioning">
pre_provisioning</dt>
<dd></dd></dl>

<p>Pre-provisioning information.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Pre-provisioning Settings</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="preserve-if-owns-delegation">
<h3>preserve_if_owns_delegation</h3>
<dl class="wapi attribute">
<dt id="member.preserve_if_owns_delegation">
preserve_if_owns_delegation</dt>
<dd></dd></dl>

<p>Set this flag to “true” to prevent the deletion of
the member if any delegated object remains attached to it.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="remote-console-access-enable">
<h3>remote_console_access_enable</h3>
<dl class="wapi attribute">
<dt id="member.remote_console_access_enable">
remote_console_access_enable</dt>
<dd></dd></dl>

<p>If set to True, superuser admins can access the Infoblox CLI from a
remote location using an SSH (Secure Shell) v2 client.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>remote_console_access_enable is associated with the field <a href="#legacy-link-#member-use-remote-console-access-enable">use_remote_console_access_enable</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="router-id">
<h3>router_id</h3>
<dl class="wapi attribute">
<dt id="member.router_id">
router_id</dt>
<dd></dd></dl>

<p>Virutal router identifier. Provide this ID if “ha_enabled”
is set to “true”. This is a unique VRID number (from 1 to 255)
for the local subnet.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="service-status">
<h3>service_status</h3>
<dl class="wapi attribute">
<dt id="member.service_status">
service_status</dt>
<dd></dd></dl>

<p>The service status list of a grid member.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Member Service Status</a> struct array.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The service_status cannot be updated.</p>
<p>service_status cannot be written.</p>
</section>
<section id="service-type-configuration">
<h3>service_type_configuration</h3>
<dl class="wapi attribute">
<dt id="member.service_type_configuration">
service_type_configuration</dt>
<dd></dd></dl>

<p>Configure all services to the given type.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>ALL_V4</p></li>
<li><p>ALL_V6</p></li>
<li><p>CUSTOM</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>ALL_V4</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The service_type_configuration is part of the base object.</p>
</section>
<section id="snmp-setting">
<h3>snmp_setting</h3>
<dl class="wapi attribute">
<dt id="member.snmp_setting">
snmp_setting</dt>
<dd></dd></dl>

<p>The Grid Member SNMP settings.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">SNMP setting</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>See the SNMP settings struct for default values</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>snmp_setting is associated with the field <a href="#legacy-link-#member-use-snmp-setting">use_snmp_setting</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="static-routes">
<h3>static_routes</h3>
<dl class="wapi attribute">
<dt id="member.static_routes">
static_routes</dt>
<dd></dd></dl>

<p>List of static routes.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Network settings</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="support-access-enable">
<h3>support_access_enable</h3>
<dl class="wapi attribute">
<dt id="member.support_access_enable">
support_access_enable</dt>
<dd></dd></dl>

<p>Determines if support access for the Grid member should be enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>support_access_enable is associated with the field <a href="#legacy-link-#member-use-support-access-enable">use_support_access_enable</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="support-access-info">
<h3>support_access_info</h3>
<dl class="wapi attribute">
<dt id="member.support_access_info">
support_access_info</dt>
<dd></dd></dl>

<p>The information string for support access.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The support_access_info cannot be updated.</p>
<p>support_access_info cannot be written.</p>
</section>
<section id="syslog-proxy-setting">
<h3>syslog_proxy_setting</h3>
<dl class="wapi attribute">
<dt id="member.syslog_proxy_setting">
syslog_proxy_setting</dt>
<dd></dd></dl>

<p>The Grid Member syslog proxy settings.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Syslog proxy settings</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>See the syslog proxy settings struct for default values</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>syslog_proxy_setting is associated with the field <a href="#legacy-link-#member-use-syslog-proxy-setting">use_syslog_proxy_setting</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="syslog-servers">
<h3>syslog_servers</h3>
<dl class="wapi attribute">
<dt id="member.syslog_servers">
syslog_servers</dt>
<dd></dd></dl>

<p>The list of external syslog servers.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Syslog server</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>syslog_servers is associated with the field <a href="#legacy-link-#member-use-syslog-proxy-setting">use_syslog_proxy_setting</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="syslog-size">
<h3>syslog_size</h3>
<dl class="wapi attribute">
<dt id="member.syslog_size">
syslog_size</dt>
<dd></dd></dl>

<p>The maximum size for the syslog file expressed in megabytes.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>300</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>syslog_size is associated with the field <a href="#legacy-link-#member-use-syslog-proxy-setting">use_syslog_proxy_setting</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="threshold-traps">
<h3>threshold_traps</h3>
<dl class="wapi attribute">
<dt id="member.threshold_traps">
threshold_traps</dt>
<dd></dd></dl>

<p>Determines the list of threshold traps.
The user can only change the values for each trap or remove traps.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">The Grid SNMP threshold trap structure</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>All threshold traps</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>threshold_traps is associated with the field <a href="#legacy-link-#member-use-threshold-traps">use_threshold_traps</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="time-zone">
<h3>time_zone</h3>
<dl class="wapi attribute">
<dt id="member.time_zone">
time_zone</dt>
<dd></dd></dl>

<p>The time zone of the Grid member. The UTC string that represents
the time zone, such as “Asia/Kolkata”.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>UTC</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>time_zone is associated with the field <a href="#legacy-link-#member-use-time-zone">use_time_zone</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="traffic-capture-auth-dns-setting">
<h3>traffic_capture_auth_dns_setting</h3>
<dl class="wapi attribute">
<dt id="member.traffic_capture_auth_dns_setting">
traffic_capture_auth_dns_setting</dt>
<dd></dd></dl>

<p>Grid level settings for enabling authoritative DNS latency
thresholds for automated traffic capture.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Member level settings for traffic based on authoritative DNS</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;auth_dns_latency_listen_on_source&#39;: &#39;VIP_V4&#39;,
&#39;auth_dns_latency_trigger_enable&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>traffic_capture_auth_dns_setting is associated with the field <a href="#legacy-link-#member-use-traffic-capture-auth-dns">use_traffic_capture_auth_dns</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="traffic-capture-chr-setting">
<h3>traffic_capture_chr_setting</h3>
<dl class="wapi attribute">
<dt id="member.traffic_capture_chr_setting">
traffic_capture_chr_setting</dt>
<dd></dd></dl>

<p>Member level settings for enabling DNS cache hit ratio threshold
for automated traffic capture.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Grid level Traffic capture chr setting</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>{&#39;chr_trigger_enable&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>traffic_capture_chr_setting is associated with the field <a href="#legacy-link-#member-use-traffic-capture-chr">use_traffic_capture_chr</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="traffic-capture-qps-setting">
<h3>traffic_capture_qps_setting</h3>
<dl class="wapi attribute">
<dt id="member.traffic_capture_qps_setting">
traffic_capture_qps_setting</dt>
<dd></dd></dl>

<p>Member level settings for enabling DNS query per second threshold
for automated traffic capture.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Grid level traffic capture QPS setting</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>{&#39;qps_trigger_enable&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>traffic_capture_qps_setting is associated with the field <a href="#legacy-link-#member-use-traffic-capture-qps">use_traffic_capture_qps</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="traffic-capture-rec-dns-setting">
<h3>traffic_capture_rec_dns_setting</h3>
<dl class="wapi attribute">
<dt id="member.traffic_capture_rec_dns_setting">
traffic_capture_rec_dns_setting</dt>
<dd></dd></dl>

<p>Grid level settings for enabling recursive DNS latency thresholds
for automated traffic capture.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Grid level settings for traffic capture based on recursive</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;kpi_monitored_domains&#39;: [],
&#39;rec_dns_latency_listen_on_source&#39;: &#39;VIP_V4&#39;,
&#39;rec_dns_latency_trigger_enable&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>traffic_capture_rec_dns_setting is associated with the field <a href="#legacy-link-#member-use-traffic-capture-rec-dns">use_traffic_capture_rec_dns</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="traffic-capture-rec-queries-setting">
<h3>traffic_capture_rec_queries_setting</h3>
<dl class="wapi attribute">
<dt id="member.traffic_capture_rec_queries_setting">
traffic_capture_rec_queries_setting</dt>
<dd></dd></dl>

<p>Grid level settings for enabling count for concurrent outgoing
recursive queries for automated traffic capture.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Grid level settings for traffic capture based on recursive</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>{&#39;recursive_clients_count_trigger_enable&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>traffic_capture_rec_queries_setting is associated with the field <a href="#legacy-link-#member-use-traffic-capture-rec-queries">use_traffic_capture_rec_queries</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="trap-notifications">
<h3>trap_notifications</h3>
<dl class="wapi attribute">
<dt id="member.trap_notifications">
trap_notifications</dt>
<dd></dd></dl>

<p>Determines configuration of the trap notifications.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">The Grid SNMP trap notification structure</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>All trap notifications</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>trap_notifications is associated with the field <a href="#legacy-link-#member-use-trap-notifications">use_trap_notifications</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="upgrade-group">
<h3>upgrade_group</h3>
<dl class="wapi attribute">
<dt id="member.upgrade_group">
upgrade_group</dt>
<dd></dd></dl>

<p>The name of the upgrade group to which this Grid
member belongs.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>Default</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-automated-traffic-capture">
<h3>use_automated_traffic_capture</h3>
<dl class="wapi attribute">
<dt id="member.use_automated_traffic_capture">
use_automated_traffic_capture</dt>
<dd></dd></dl>

<p>This flag is the use flag for enabling automated traffic capture
based on DNS cache ratio thresholds.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-dns-resolver-setting">
<h3>use_dns_resolver_setting</h3>
<dl class="wapi attribute">
<dt id="member.use_dns_resolver_setting">
use_dns_resolver_setting</dt>
<dd></dd></dl>

<p>Use flag for: dns_resolver_setting</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-dscp">
<h3>use_dscp</h3>
<dl class="wapi attribute">
<dt id="member.use_dscp">
use_dscp</dt>
<dd></dd></dl>

<p>Use flag for: dscp</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-email-setting">
<h3>use_email_setting</h3>
<dl class="wapi attribute">
<dt id="member.use_email_setting">
use_email_setting</dt>
<dd></dd></dl>

<p>Use flag for: email_setting</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-enable-lom">
<h3>use_enable_lom</h3>
<dl class="wapi attribute">
<dt id="member.use_enable_lom">
use_enable_lom</dt>
<dd></dd></dl>

<p>Use flag for: enable_lom</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-enable-member-redirect">
<h3>use_enable_member_redirect</h3>
<dl class="wapi attribute">
<dt id="member.use_enable_member_redirect">
use_enable_member_redirect</dt>
<dd></dd></dl>

<p>Use flag for: enable_member_redirect</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-external-syslog-backup-servers">
<h3>use_external_syslog_backup_servers</h3>
<dl class="wapi attribute">
<dt id="member.use_external_syslog_backup_servers">
use_external_syslog_backup_servers</dt>
<dd></dd></dl>

<p>Use flag for: external_syslog_backup_servers</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-remote-console-access-enable">
<h3>use_remote_console_access_enable</h3>
<dl class="wapi attribute">
<dt id="member.use_remote_console_access_enable">
use_remote_console_access_enable</dt>
<dd></dd></dl>

<p>Use flag for: remote_console_access_enable</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-snmp-setting">
<h3>use_snmp_setting</h3>
<dl class="wapi attribute">
<dt id="member.use_snmp_setting">
use_snmp_setting</dt>
<dd></dd></dl>

<p>Use flag for: snmp_setting</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-support-access-enable">
<h3>use_support_access_enable</h3>
<dl class="wapi attribute">
<dt id="member.use_support_access_enable">
use_support_access_enable</dt>
<dd></dd></dl>

<p>Use flag for: support_access_enable</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-syslog-proxy-setting">
<h3>use_syslog_proxy_setting</h3>
<dl class="wapi attribute">
<dt id="member.use_syslog_proxy_setting">
use_syslog_proxy_setting</dt>
<dd></dd></dl>

<p>Use flag for: external_syslog_server_enable
, syslog_servers, syslog_proxy_setting, syslog_size</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-threshold-traps">
<h3>use_threshold_traps</h3>
<dl class="wapi attribute">
<dt id="member.use_threshold_traps">
use_threshold_traps</dt>
<dd></dd></dl>

<p>Use flag for: threshold_traps</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-time-zone">
<h3>use_time_zone</h3>
<dl class="wapi attribute">
<dt id="member.use_time_zone">
use_time_zone</dt>
<dd></dd></dl>

<p>Use flag for: time_zone</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-traffic-capture-auth-dns">
<h3>use_traffic_capture_auth_dns</h3>
<dl class="wapi attribute">
<dt id="member.use_traffic_capture_auth_dns">
use_traffic_capture_auth_dns</dt>
<dd></dd></dl>

<p>This flag is the use flag for enabling automated traffic capture
based on authorative DNS latency.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-traffic-capture-chr">
<h3>use_traffic_capture_chr</h3>
<dl class="wapi attribute">
<dt id="member.use_traffic_capture_chr">
use_traffic_capture_chr</dt>
<dd></dd></dl>

<p>This flag is the use flag for automated traffic capture settings
at member level.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-traffic-capture-qps">
<h3>use_traffic_capture_qps</h3>
<dl class="wapi attribute">
<dt id="member.use_traffic_capture_qps">
use_traffic_capture_qps</dt>
<dd></dd></dl>

<p>This flag is the use flag for enabling automated traffic capture
based on DNS querie per second thresholds.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-traffic-capture-rec-dns">
<h3>use_traffic_capture_rec_dns</h3>
<dl class="wapi attribute">
<dt id="member.use_traffic_capture_rec_dns">
use_traffic_capture_rec_dns</dt>
<dd></dd></dl>

<p>This flag is the use flag for enabling automated traffic capture
based on recursive DNS latency.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-traffic-capture-rec-queries">
<h3>use_traffic_capture_rec_queries</h3>
<dl class="wapi attribute">
<dt id="member.use_traffic_capture_rec_queries">
use_traffic_capture_rec_queries</dt>
<dd></dd></dl>

<p>This flag is the use flag for enabling automated traffic capture
based on outgoing recursive queries.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-trap-notifications">
<h3>use_trap_notifications</h3>
<dl class="wapi attribute">
<dt id="member.use_trap_notifications">
use_trap_notifications</dt>
<dd></dd></dl>

<p>Use flag for: trap_notifications</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-v4-vrrp">
<h3>use_v4_vrrp</h3>
<dl class="wapi attribute">
<dt id="member.use_v4_vrrp">
use_v4_vrrp</dt>
<dd></dd></dl>

<p>Specify “true” to use VRRPv4 or “false” to use VRRPv6.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="vip-setting">
<h3>vip_setting</h3>
<dl class="wapi attribute">
<dt id="member.vip_setting">
vip_setting</dt>
<dd></dd></dl>

<p>The network settings for the Grid member.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Network settings</a> struct.</p>
<p><strong>Create</strong></p>
<p>At least one of vip_setting and ipv6_setting is required.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="vpn-mtu">
<h3>vpn_mtu</h3>
<dl class="wapi attribute">
<dt id="member.vpn_mtu">
vpn_mtu</dt>
<dd></dd></dl>

<p>The VPN maximum transmission unit (MTU).</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>1450</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
</section>
<section id="function-calls">
<h2>Function Calls</h2>
<section id="capture-traffic-control">
<h3>capture_traffic_control</h3>
<p>Starts/Stops a traffic capture session on the specified member node.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>action</strong> ( String. Valid values are: “START”, “STOP” ). This parameter is mandatory.
The traffic capture action.</p>
<p><strong>interface</strong> ( String. Valid values are: “ALL”, “HA”, “LAN1”, “LAN2”, “MGMT” ). This parameter is mandatory.
The interface on which the traffic is captured.</p>
<p><strong>seconds_to_run</strong> ( Unsigned integer. )
The number of seconds for which the traffic capture
is going to run.
The default value is “30”.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="capture-traffic-status">
<h3>capture_traffic_status</h3>
<p>Gets traffic capture status on the specified member node.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>file_exists</strong> ( Bool. )
Determines if the capture file for the member exist or not.</p>
<p><strong>file_size</strong> ( Unsigned integer. )
The size of the traffic capture file for the member.</p>
<p><strong>status</strong> ( String. Valid values are: “STOPPED”, “RUNNING”, “UNKNOWN” )
The status of the capture operation for the member.</p>
</section>
<section id="create-token">
<h3>create_token</h3>
<p>Creates tokens for all available physical nodes
on the member (virtual_node) and returns an array
of records for pnode_token (physical_oid, token,
and token_exp_date).</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>pnode_tokens</strong> ( A/An <a href="/reference/structs/">Pysical Node Token</a> struct array. )
An array of tokens. One token for each physical node of
the Grid member.</p>
</section>
<section id="member-admin-operation">
<h3>member_admin_operation</h3>
<p>Performs requested admin operation on the specified member node.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>operation</strong> ( String. Valid values are: “FORCE_FAILOVER” ). This parameter is mandatory.
The operation to be performed on the member.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="read-token">
<h3>read_token</h3>
<p>Returns tokens for all available physical nodes
on the member (virtual_node).</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>pnode_tokens</strong> ( A/An <a href="/reference/structs/">Pysical Node Token</a> struct array. )
An array of tokens. One token for each physical node of
the Grid member.</p>
</section>
<section id="requestrestartservicestatus">
<h3>requestrestartservicestatus</h3>
<p>Use this function to request the Member service status.
This function will refresh <a href="#legacy-link-">the restartservicestatus object</a>.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>service_option</strong> ( String. Valid values are: “ALL”, “DHCP”, “DNS” )
This field indicates the services for which you want to
request status.
The default value is “ALL”.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="restartservices">
<h3>restartservices</h3>
<p>This function controls the Member services.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>restart_option</strong> ( String. Valid values are: “FORCE_RESTART”, “RESTART_IF_NEEDED” ). This parameter is mandatory.
This field controls whether services are restarted
unconditionally or when needed.</p>
<p><strong>service_option</strong> ( String. Valid values are: “ALL”, “DHCP”, “DNS” ). This parameter is mandatory.
This field indicates the services that the appliance
restarts.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
</section>
<section id="search-only-fields">
<h2>Search-only Fields</h2>
<p>These fields are used only for searching. They are not actual members of the object and therefore the server does not return these fields with this name unless they are nested return fields.</p>
<section id="ipv4-address">
<h3>ipv4_address</h3>
<dl class="wapi attribute">
<dt id="member.ipv4_address">
ipv4_address</dt>
<dd></dd></dl>

<p>The member’s <a href="/reference/glossary/">IPv4 Address</a>.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>ipv4_address is a search-only field.</p>
</section>
<section id="ipv6-address">
<h3>ipv6_address</h3>
<dl class="wapi attribute">
<dt id="member.ipv6_address">
ipv6_address</dt>
<dd></dd></dl>

<p>The member’s <a href="/reference/glossary/">IPv6 Address</a>.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>ipv6_address is a search-only field.</p>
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
<tr class="row-even"><td><p>active_position</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>additional_ip_list</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>automated_traffic_capture_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>bgp_as</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>config_addr_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>csp_access_key</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>csp_member_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns_resolver_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dscp</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>email_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_ha</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>enable_lom</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_member_redirect</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_ro_api_access</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>extattrs</p></td>
<td><p>Extattr</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>ext</p></td>
</tr>
<tr class="row-even"><td><p>external_syslog_backup_servers</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>external_syslog_server_enable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ha_cloud_platform</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ha_on_cloud</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>host_name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_setting</p></td>
<td><p>struct</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_static_routes</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>is_dscp_capable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>lan2_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>lan2_port_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>lom_network_config</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>lom_users</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>master_candidate</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>member_service_communication</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>mgmt_port_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>mmdb_ea_build_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>mmdb_geoip_build_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>nat_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>node_info</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ntp_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ospf_list</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>passive_ha_arp_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>platform</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>pre_provisioning</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>preserve_if_owns_delegation</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>remote_console_access_enable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>router_id</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>service_status</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>service_type_configuration</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>snmp_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>static_routes</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>support_access_enable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>support_access_info</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>syslog_proxy_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>syslog_servers</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>syslog_size</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>threshold_traps</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>time_zone</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>traffic_capture_auth_dns_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>traffic_capture_chr_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>traffic_capture_qps_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>traffic_capture_rec_dns_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>traffic_capture_rec_queries_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>trap_notifications</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>upgrade_group</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_automated_traffic_capture</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_dns_resolver_setting</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_dscp</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_email_setting</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_enable_lom</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_enable_member_redirect</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_external_syslog_backup_servers</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_remote_console_access_enable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_snmp_setting</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_support_access_enable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_syslog_proxy_setting</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_threshold_traps</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_time_zone</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_traffic_capture_auth_dns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_traffic_capture_chr</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_traffic_capture_qps</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_traffic_capture_rec_dns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_traffic_capture_rec_queries</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_trap_notifications</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_v4_vrrp</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>vip_setting</p></td>
<td><p>struct</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>vpn_mtu</p></td>
<td><p>Unsigned int</p></td>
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
<tr class="row-even"><td><p>ipv4_address</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_address</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
</section>
