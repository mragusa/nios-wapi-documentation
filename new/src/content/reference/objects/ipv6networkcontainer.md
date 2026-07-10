---
layout: "layouts/object.njk"
title: "ipv6networkcontainer : DHCP IPv6NetworkContainer object."
objectName: "ipv6networkcontainer"
objectTitle: "DHCP IPv6NetworkContainer object"
description: "A network can contain child networks. The network that contains child networks is called a network container. This object encapsulates an IPv6 network container object."
sourcePath: "current/10.113.21.71/wapidoc/objects/ipv6networkcontainer.html"
permalink: "/reference/objects/ipv6networkcontainer/index.html"
---

## Purpose

A network can contain child networks. The network that contains child networks is called a network container. This object encapsulates an IPv6 network container object.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/ipv6networkcontainer` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/ipv6networkcontainer` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `network`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-193-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-193-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-193-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-193-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-193-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-193-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-193-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-193-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-193-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-193-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/ipv6networkcontainer?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-193-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-193-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/ipv6networkcontainer"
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
<div id="tabs-193-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-193-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/ipv6networkcontainer?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-193-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-193-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/ipv6networkcontainer?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-194-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-194-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-194-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-194-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-194-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-194-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-194-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-194-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-194-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-194-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "network": "<network>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/ipv6networkcontainer"
```

</div>
<div id="tabs-194-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-194-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "network": "<network>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/ipv6networkcontainer",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-194-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-194-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "network": "<network>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/ipv6networkcontainer"
```

</div>
<div id="tabs-194-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-194-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "network": "<network>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/ipv6networkcontainer"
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
    "_ref": "ipv6networkcontainer/<object-reference>",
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

<section id="ipv6networkcontainer-dhcp-ipv6networkcontainer-object">

<p>A network can contain child networks. The network that contains child
networks is called a network container. This object encapsulates an IPv6 network
container object.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to ipv6networkcontainer are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a nc object reference has the following components:</p>
<blockquote><ul>
<li><p>Address of the network container</p></li>
<li><p>CIDR for the network container</p></li>
<li><p>Name of the network view</p></li>
</ul>
</blockquote>
<p>Example: ipv6networkcontainer/5ldHdvcmskMTEuMC4:abcd%3A%3A/80/external</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>CSV export</p></li>
</ul>
</section>
<section id="fields">
<h2>Fields</h2>
<p>These fields are actual members of the object;
thus, they can be requested by using _return_fields,
if the fields are readable.</p>
<p>The basic version of the object contains the field(s): <strong>comment, network, network_view</strong>.</p>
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
<tr class="row-even"><td><p>network</p></td>
<td></td>
</tr>
</tbody>
</table>
<section id="auto-create-reversezone">
<h3>auto_create_reversezone</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.auto_create_reversezone">
auto_create_reversezone</dt>
<dd></dd></dl>

<p>This flag controls whether reverse zones are automatically created
when the network is added.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The auto_create_reversezone cannot be updated.</p>
<p>auto_create_reversezone is not readable.</p>
</section>
<section id="cloud-info">
<h3>cloud_info</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.cloud_info">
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
<dt id="ipv6networkcontainer.comment">
comment</dt>
<dd></dd></dl>

<p>Comment for the network; maximum 256 characters.</p>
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
<dt id="ipv6networkcontainer.ddns_domainname">
ddns_domainname</dt>
<dd></dd></dl>

<p>The dynamic DNS domain name the appliance uses specifically for
DDNS updates for this network container.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ddns_domainname is associated with the field <a href="#legacy-link-#ipv6networkcontainer-use-ddns-domainname">use_ddns_domainname</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ddns-enable-option-fqdn">
<h3>ddns_enable_option_fqdn</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.ddns_enable_option_fqdn">
ddns_enable_option_fqdn</dt>
<dd></dd></dl>

<p>Use this method to set or retrieve the ddns_enable_option_fqdn flag of
a DHCP IPv6 Network Container object. This method controls whether the
FQDN option sent by the client is to be used, or if the server can
automatically generate the FQDN.
This setting overrides the upper-level settings.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ddns_enable_option_fqdn is associated with the field <a href="#legacy-link-#ipv6networkcontainer-use-ddns-enable-option-fqdn">use_ddns_enable_option_fqdn</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ddns-generate-hostname">
<h3>ddns_generate_hostname</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.ddns_generate_hostname">
ddns_generate_hostname</dt>
<dd></dd></dl>

<p>If this field is set to True, the DHCP server generates a hostname
and updates DNS with it when the DHCP client request
does not contain a hostname.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ddns_generate_hostname is associated with the field <a href="#legacy-link-#ipv6networkcontainer-use-ddns-generate-hostname">use_ddns_generate_hostname</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ddns-server-always-updates">
<h3>ddns_server_always_updates</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.ddns_server_always_updates">
ddns_server_always_updates</dt>
<dd></dd></dl>

<p>This field controls whether the DHCP server is allowed to update DNS,
regardless of the DHCP client requests.
Note that changes for this field take effect only if
ddns_enable_option_fqdn is True.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ddns-ttl">
<h3>ddns_ttl</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.ddns_ttl">
ddns_ttl</dt>
<dd></dd></dl>

<p>The DNS update Time to Live (TTL) value of a DHCP network container
object.</p>
<p>The TTL is a <a href="/reference/glossary/">32-bit unsigned integer</a> that represents the duration, in seconds,
for which the update is cached. Zero indicates that the update is not
cached.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>0</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ddns_ttl is associated with the field <a href="#legacy-link-#ipv6networkcontainer-use-ddns-ttl">use_ddns_ttl</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="delete-reason">
<h3>delete_reason</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.delete_reason">
delete_reason</dt>
<dd></dd></dl>

<p>The reason for deleting the RIR registration request.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>delete_reason is not readable.</p>
</section>
<section id="discover-now-status">
<h3>discover_now_status</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.discover_now_status">
discover_now_status</dt>
<dd></dd></dl>

<p>Discover now status for this network container.</p>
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
<dt id="ipv6networkcontainer.discovery_basic_poll_settings">
discovery_basic_poll_settings</dt>
<dd></dd></dl>

<p>The discovery basic poll settings for this network container.</p>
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
<p>discovery_basic_poll_settings is associated with the field <a href="#legacy-link-#ipv6networkcontainer-use-discovery-basic-polling-settings">use_discovery_basic_polling_settings</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="discovery-blackout-setting">
<h3>discovery_blackout_setting</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.discovery_blackout_setting">
discovery_blackout_setting</dt>
<dd></dd></dl>

<p>The discovery blackout setting for this network container.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Blackout Setting</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>{&#39;enable_blackout&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>discovery_blackout_setting is associated with the field <a href="#legacy-link-#ipv6networkcontainer-use-blackout-setting">use_blackout_setting</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="discovery-engine-type">
<h3>discovery_engine_type</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.discovery_engine_type">
discovery_engine_type</dt>
<dd></dd></dl>

<p>The network discovery engine type.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>NETMRI</p></li>
<li><p>NETWORK_INSIGHT</p></li>
<li><p>NONE</p></li>
<li><p>UNKNOWN</p></li>
<li><p>VDISCOVERY</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The discovery_engine_type cannot be updated.</p>
<p>discovery_engine_type cannot be written.</p>
</section>
<section id="discovery-member">
<h3>discovery_member</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.discovery_member">
discovery_member</dt>
<dd></dd></dl>

<p>The member that will run discovery for this network
container.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>discovery_member is associated with the field <a href="#legacy-link-#ipv6networkcontainer-use-enable-discovery">use_enable_discovery</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="domain-name-servers">
<h3>domain_name_servers</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.domain_name_servers">
domain_name_servers</dt>
<dd></dd></dl>

<p>Use this method to set or retrieve the dynamic DNS updates flag
of a DHCP IPv6 Network Container object. The DHCP server can send DDNS
updates to DNS servers in the same Grid and to external DNS servers.
This setting overrides the member level settings.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p>This field allows +/- to be specified as part of the field name when updating the object that adds or removes the specified value(s) to the list. An error will be returned if you add already existing value(s) or if you remove non-existent values(s). Note that this is  supported only if you use JSON to access the WAPI.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>domain_name_servers is associated with the field <a href="#legacy-link-#ipv6networkcontainer-use-domain-name-servers">use_domain_name_servers</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-ddns">
<h3>enable_ddns</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.enable_ddns">
enable_ddns</dt>
<dd></dd></dl>

<p>The dynamic DNS updates flag of a DHCP IPv6 network container object.
If set to True, the DHCP server sends DDNS updates to DNS servers in
the same Grid, and to external DNS servers.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>enable_ddns is associated with the field <a href="#legacy-link-#ipv6networkcontainer-use-enable-ddns">use_enable_ddns</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-discovery">
<h3>enable_discovery</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.enable_discovery">
enable_discovery</dt>
<dd></dd></dl>

<p>Determines whether a discovery is enabled or not for this network
container. When this is set to False, the network container discovery
is disabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>enable_discovery is associated with the field <a href="#legacy-link-#ipv6networkcontainer-use-enable-discovery">use_enable_discovery</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-immediate-discovery">
<h3>enable_immediate_discovery</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.enable_immediate_discovery">
enable_immediate_discovery</dt>
<dd></dd></dl>

<p>Determines if the discovery for the network container should be
immediately enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>enable_immediate_discovery is not readable.</p>
</section>
<section id="endpoint-sources">
<h3>endpoint_sources</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.endpoint_sources">
endpoint_sources</dt>
<dd></dd></dl>

<p>The endpoints that provides data for the DHCP IPv6 Network Container.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="#legacy-link-">pxgrid:endpoint</a> object array.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The endpoint_sources cannot be updated.</p>
<p>endpoint_sources cannot be written.</p>
</section>
<section id="extattrs">
<h3>extattrs</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.extattrs">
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
<section id="federated-realms">
<h3>federated_realms</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.federated_realms">
federated_realms</dt>
<dd></dd></dl>

<p>This field contains the federated realms associated to this network container.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Federated Realms</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="last-rir-registration-update-sent">
<h3>last_rir_registration_update_sent</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.last_rir_registration_update_sent">
last_rir_registration_update_sent</dt>
<dd></dd></dl>

<p>The timestamp when the last RIR registration update was sent.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The last_rir_registration_update_sent cannot be updated.</p>
<p>last_rir_registration_update_sent cannot be written.</p>
</section>
<section id="last-rir-registration-update-status">
<h3>last_rir_registration_update_status</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.last_rir_registration_update_status">
last_rir_registration_update_status</dt>
<dd></dd></dl>

<p>Last RIR registration update status.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The last_rir_registration_update_status cannot be updated.</p>
<p>last_rir_registration_update_status cannot be written.</p>
</section>
<section id="logic-filter-rules">
<h3>logic_filter_rules</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.logic_filter_rules">
logic_filter_rules</dt>
<dd></dd></dl>

<p>This field contains the logic filters to be applied on the this network
container.</p>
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
<p>logic_filter_rules is associated with the field <a href="#legacy-link-#ipv6networkcontainer-use-logic-filter-rules">use_logic_filter_rules</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="mgm-private">
<h3>mgm_private</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.mgm_private">
mgm_private</dt>
<dd></dd></dl>

<p>This field controls whether this object is synchronized with the
Multi-Grid Master. If this field is set to True, objects are not
synchronized.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>mgm_private is associated with the field <a href="#legacy-link-#ipv6networkcontainer-use-mgm-private">use_mgm_private</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="mgm-private-overridable">
<h3>mgm_private_overridable</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.mgm_private_overridable">
mgm_private_overridable</dt>
<dd></dd></dl>

<p>This field is assumed to be True unless filled by any conforming
objects, such as Network, IPv6 Network, Network Container, IPv6 Network
Container, and Network View. This value is set to False if mgm_private
is set to True in the parent object.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The mgm_private_overridable cannot be updated.</p>
<p>mgm_private_overridable cannot be written.</p>
</section>
<section id="ms-ad-user-data">
<h3>ms_ad_user_data</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.ms_ad_user_data">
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
<section id="network">
<h3>network</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.network">
network</dt>
<dd></dd></dl>

<p>The network address in <a href="/reference/glossary/">IPv6 Address</a>/<a href="/reference/glossary/">CIDR</a> format. For
regular expression searches, only the <a href="/reference/glossary/">IPv6 Address</a> portion
is supported. Searches for the <a href="/reference/glossary/">CIDR</a> portion is always an
exact match.</p>
<p>For example, both network containers 16::0/28 and 26::0/24 are matched
by expression ‘.6’ and only 26::0/24 is matched by ‘.6/24’.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<blockquote><blockquote><p>The field also supports automatic selection of the next available
network with selected CIDR in the specified IPv6 network or network
container. You can specify the IPv6 network or network container in
the following ways:</p>
<p>Using a IPv6 network or network container WAPI reference:</p>
<ul>
<li><p>func:nextavailablenetwork:&lt;reference&gt;,&lt;CIDR&gt;</p></li>
</ul>
<p>Using a IPv6 network lookup (if the view is not specified, the
default view will be used):</p>
<ul>
<li><p>func:nextavailablenetwork:&lt;network&gt;[,&lt;network view&gt;],&lt;CIDR&gt;</p></li>
</ul>
<p>Scheduled and approval operations are not supported when
using the automatic network selection.</p>
<p>If you specify a network view for automatic network selection,
you should also add a network_view field in the object to be
inserted with the same network view because the network view
for automatic network selection is not used for the actual object
insertion.</p>
<p>If the grid has multiple network views, it is recommended to
specify the network view information in the input data when
calling the next_available_network function and also specify
the same network view for the actual object insertion.</p>
<p>NOTE: Automatic selection is supported only for JSON and XML
requests.</p>
<p>Examples:</p>
<ul>
<li><p>func:nextavailablenetwork:ipv6network/ZG54dfgsrDFEFfsfsLzA:1000::/8/default,16</p></li>
<li><p>func:nextavailablenetwork:1000::/8,16</p></li>
<li><p>func:nextavailablenetwork:1000::/8,external,16</p></li>
</ul>
</blockquote>
<p>This field can also be retrieved from a function call as part of an object
insertion. The supported function calls for this field are:</p>
<blockquote><ul>
<li><p><a href="#legacy-link-#ipv6networkcontainer-next-available-network">the next_available_network function call in object ipv6networkcontainer</a> (default parameters: <strong>{‘num’: 1}</strong>)</p></li>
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
<p>The network is part of the base object.</p>
</section>
<section id="network-container">
<h3>network_container</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.network_container">
network_container</dt>
<dd></dd></dl>

<p>The network container to which this network belongs, if any.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The network_container cannot be updated.</p>
<p>network_container cannot be written.</p>
</section>
<section id="network-view">
<h3>network_view</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.network_view">
network_view</dt>
<dd></dd></dl>

<p>The name of the network view in which this network resides.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>The default DNS view</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The network_view is part of the base object.</p>
</section>
<section id="options">
<h3>options</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.options">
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
<p>options is associated with the field <a href="#legacy-link-#ipv6networkcontainer-use-options">use_options</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="port-control-blackout-setting">
<h3>port_control_blackout_setting</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.port_control_blackout_setting">
port_control_blackout_setting</dt>
<dd></dd></dl>

<p>The port control blackout setting for this network container.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Blackout Setting</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>{&#39;enable_blackout&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>port_control_blackout_setting is associated with the field <a href="#legacy-link-#ipv6networkcontainer-use-blackout-setting">use_blackout_setting</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="preferred-lifetime">
<h3>preferred_lifetime</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.preferred_lifetime">
preferred_lifetime</dt>
<dd></dd></dl>

<p>Use this method to set or retrieve the preferred lifetime
value of a DHCP IPv6 Network Container object.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>27000</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>preferred_lifetime is associated with the field <a href="#legacy-link-#ipv6networkcontainer-use-preferred-lifetime">use_preferred_lifetime</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="restart-if-needed">
<h3>restart_if_needed</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.restart_if_needed">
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
<section id="rir">
<h3>rir</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.rir">
rir</dt>
<dd></dd></dl>

<p>The registry (RIR) that allocated the IPv6 network container address
space.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>NONE</p></li>
<li><p>RIPE</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The rir cannot be updated.</p>
<p>rir cannot be written.</p>
</section>
<section id="rir-organization">
<h3>rir_organization</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.rir_organization">
rir_organization</dt>
<dd></dd></dl>

<p>The RIR organization associated with the IPv6 network container.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="rir-registration-action">
<h3>rir_registration_action</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.rir_registration_action">
rir_registration_action</dt>
<dd></dd></dl>

<p>The RIR registration action.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>CREATE</p></li>
<li><p>DELETE</p></li>
<li><p>MODIFY</p></li>
<li><p>NONE</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>rir_registration_action is not readable.</p>
</section>
<section id="rir-registration-status">
<h3>rir_registration_status</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.rir_registration_status">
rir_registration_status</dt>
<dd></dd></dl>

<p>The registration status of the IPv6 network container in RIR.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>NOT_REGISTERED</p></li>
<li><p>REGISTERED</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>NOT_REGISTERED</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="same-port-control-discovery-blackout">
<h3>same_port_control_discovery_blackout</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.same_port_control_discovery_blackout">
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
<p>same_port_control_discovery_blackout is associated with the field <a href="#legacy-link-#ipv6networkcontainer-use-blackout-setting">use_blackout_setting</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="send-rir-request">
<h3>send_rir_request</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.send_rir_request">
send_rir_request</dt>
<dd></dd></dl>

<p>Determines whether to send the RIR registration request.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>send_rir_request is not readable.</p>
</section>
<section id="subscribe-settings">
<h3>subscribe_settings</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.subscribe_settings">
subscribe_settings</dt>
<dd></dd></dl>

<p>The DHCP IPv6 Network Container Cisco ISE subscribe settings.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Cisco ISE subscribe settings struct</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>subscribe_settings is associated with the field <a href="#legacy-link-#ipv6networkcontainer-use-subscribe-settings">use_subscribe_settings</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="unmanaged">
<h3>unmanaged</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.unmanaged">
unmanaged</dt>
<dd></dd></dl>

<p>Determines whether the network container is unmanaged or not.</p>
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
<section id="update-dns-on-lease-renewal">
<h3>update_dns_on_lease_renewal</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.update_dns_on_lease_renewal">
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
<p>update_dns_on_lease_renewal is associated with the field <a href="#legacy-link-#ipv6networkcontainer-use-update-dns-on-lease-renewal">use_update_dns_on_lease_renewal</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="use-blackout-setting">
<h3>use_blackout_setting</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.use_blackout_setting">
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
<section id="use-ddns-domainname">
<h3>use_ddns_domainname</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.use_ddns_domainname">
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
<section id="use-ddns-enable-option-fqdn">
<h3>use_ddns_enable_option_fqdn</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.use_ddns_enable_option_fqdn">
use_ddns_enable_option_fqdn</dt>
<dd></dd></dl>

<p>Use flag for: ddns_enable_option_fqdn</p>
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
<dt id="ipv6networkcontainer.use_ddns_generate_hostname">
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
<section id="use-ddns-ttl">
<h3>use_ddns_ttl</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.use_ddns_ttl">
use_ddns_ttl</dt>
<dd></dd></dl>

<p>Use flag for: ddns_ttl</p>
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
<dt id="ipv6networkcontainer.use_discovery_basic_polling_settings">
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
<section id="use-domain-name-servers">
<h3>use_domain_name_servers</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.use_domain_name_servers">
use_domain_name_servers</dt>
<dd></dd></dl>

<p>Use flag for: domain_name_servers</p>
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
<dt id="ipv6networkcontainer.use_enable_ddns">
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
<section id="use-enable-discovery">
<h3>use_enable_discovery</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.use_enable_discovery">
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
<dt id="ipv6networkcontainer.use_logic_filter_rules">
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
<section id="use-mgm-private">
<h3>use_mgm_private</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.use_mgm_private">
use_mgm_private</dt>
<dd></dd></dl>

<p>Use flag for: mgm_private</p>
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
<dt id="ipv6networkcontainer.use_options">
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
<section id="use-preferred-lifetime">
<h3>use_preferred_lifetime</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.use_preferred_lifetime">
use_preferred_lifetime</dt>
<dd></dd></dl>

<p>Use flag for: preferred_lifetime</p>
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
<dt id="ipv6networkcontainer.use_subscribe_settings">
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
<section id="use-update-dns-on-lease-renewal">
<h3>use_update_dns_on_lease_renewal</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.use_update_dns_on_lease_renewal">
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
<section id="use-valid-lifetime">
<h3>use_valid_lifetime</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.use_valid_lifetime">
use_valid_lifetime</dt>
<dd></dd></dl>

<p>Use flag for: valid_lifetime</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-zone-associations">
<h3>use_zone_associations</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.use_zone_associations">
use_zone_associations</dt>
<dd></dd></dl>

<p>Use flag for: zone_associations</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="utilization">
<h3>utilization</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.utilization">
utilization</dt>
<dd></dd></dl>

<p>The network container utilization in percentage.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The utilization cannot be updated.</p>
<p>utilization cannot be written.</p>
</section>
<section id="valid-lifetime">
<h3>valid_lifetime</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.valid_lifetime">
valid_lifetime</dt>
<dd></dd></dl>

<p>Use this method to set or retrieve the valid lifetime
value of a DHCP IPv6 Network Container object.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>43200</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>valid_lifetime is associated with the field <a href="#legacy-link-#ipv6networkcontainer-use-valid-lifetime">use_valid_lifetime</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="zone-associations">
<h3>zone_associations</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.zone_associations">
zone_associations</dt>
<dd></dd></dl>

<p>The list of zones associated with this network container.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Zone association</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>zone_associations is associated with the field <a href="#legacy-link-#ipv6networkcontainer-use-zone-associations">use_zone_associations</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
</section>
<section id="function-calls">
<h2>Function Calls</h2>
<section id="next-available-network">
<h3>next_available_network</h3>
<p>This function will retrieve the next available network
in the network container.</p>
<p>This function supports multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>cidr</strong> ( Unsigned integer. )
The <a href="/reference/glossary/">CIDR</a> of the requested network(s). This is a required
parameter.</p>
<p><strong>exclude</strong> ( String array. )
An array of networks you want to exclude from the results.</p>
<p><strong>num</strong> ( Unsigned integer. )
The number of networks you are requesting.</p>
<p><strong>Output fields</strong></p>
<p><strong>networks</strong> ( String array. )
The requested network(s).</p>
</section>
</section>
<section id="delete-arguments">
<h2>Delete arguments</h2>
<p>These fields are used only as delete arguments. They are not actual members of the object and therefore will never be returned by the server with this name unless they are nested return fields.</p>
<section id="remove-subnets">
<h3>remove_subnets</h3>
<dl class="wapi attribute">
<dt id="ipv6networkcontainer.remove_subnets">
remove_subnets</dt>
<dd></dd></dl>

<p>Remove subnets delete option. Determines whether all child objects
should be removed alongside with the IPv6 network container or
child objects should be assigned to another parental container.
By default child objects are deleted with this network container.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Notes</strong></p>
<p>remove_subnets is a delete argument.</p>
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
<tr class="row-even"><td><p>auto_create_reversezone</p></td>
<td><p>Bool</p></td>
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
<tr class="row-even"><td><p>ddns_enable_option_fqdn</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ddns_generate_hostname</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ddns_server_always_updates</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ddns_ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>delete_reason</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>discover_now_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>discovery_basic_poll_settings</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>discovery_blackout_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>discovery_engine_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>discovery_member</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>domain_name_servers</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_ddns</p></td>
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
<tr class="row-odd"><td><p>enable_immediate_discovery</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>endpoint_sources</p></td>
<td><p>[obj]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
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
<tr class="row-even"><td><p>federated_realms</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>last_rir_registration_update_sent</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>last_rir_registration_update_status</p></td>
<td><p>String</p></td>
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
<tr class="row-even"><td><p>mgm_private</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>mgm_private_overridable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ms_ad_user_data</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>network</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>network_container</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>network_view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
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
<tr class="row-even"><td><p>preferred_lifetime</p></td>
<td><p>Unsigned int</p></td>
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
<tr class="row-even"><td><p>rir</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>rir_organization</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>rir_registration_action</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>rir_registration_status</p></td>
<td><p>String</p></td>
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
<tr class="row-odd"><td><p>send_rir_request</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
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
<tr class="row-odd"><td><p>unmanaged</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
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
<tr class="row-even"><td><p>use_ddns_domainname</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ddns_enable_option_fqdn</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ddns_generate_hostname</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ddns_ttl</p></td>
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
<tr class="row-odd"><td><p>use_domain_name_servers</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_enable_ddns</p></td>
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
<tr class="row-odd"><td><p>use_mgm_private</p></td>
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
<tr class="row-odd"><td><p>use_preferred_lifetime</p></td>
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
<tr class="row-odd"><td><p>use_update_dns_on_lease_renewal</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_valid_lifetime</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_zone_associations</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>utilization</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>valid_lifetime</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>zone_associations</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
<section id="delete-arguments-list">
<h2>Delete Arguments List</h2>
<table class="docutils align-default">
<colgroup>
<col />
<col />
</colgroup>
<thead>
<tr class="row-odd"><th class="head"><p>Argument</p></th>
<th class="head"><p>Type</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even"><td><p>remove_subnets</p></td>
<td><p>Bool</p></td>
</tr>
</tbody>
</table>
</section>
</section>
