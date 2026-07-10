---
layout: "layouts/object.njk"
title: "network : DHCP Network object."
objectName: "network"
objectTitle: "DHCP Network object"
description: "When DHCP services are configured on an appliance, the network that it serves must be defined. After a network is created, you can either create all the subnets individually, or create a parent network that encompasses the subnets."
sourcePath: "current/10.113.21.71/wapidoc/objects/network.html"
permalink: "/reference/objects/network/index.html"
---

## Purpose

When DHCP services are configured on an appliance, the network that it serves must be defined. After a network is created, you can either create all the subnets individually, or create a parent network that encompasses the subnets.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/network` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/network` | Create an object when required fields are supplied. |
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
<button id="tabs-240-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-240-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-240-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-240-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-240-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-240-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-240-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-240-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-240-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-240-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/network?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-240-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-240-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/network"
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
<div id="tabs-240-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-240-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/network?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-240-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-240-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/network?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-241-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-241-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-241-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-241-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-241-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-241-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-241-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-241-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-241-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-241-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "network": "<network>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/network"
```

</div>
<div id="tabs-241-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-241-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "network": "<network>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/network",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-241-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-241-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "network": "<network>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/network"
```

</div>
<div id="tabs-241-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-241-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "network": "<network>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/network"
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
    "_ref": "network/<object-reference>",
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

<section id="network-dhcp-network-object">

<p>When DHCP services are configured on an appliance, the network that it serves
must be defined. After a network is created, you can either create all the
subnets individually, or create a parent network that encompasses the subnets.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to network are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a network object reference has the following components:</p>
<blockquote><ul>
<li><p>Address of the network</p></li>
<li><p>CIDR of the network</p></li>
<li><p>Name of the network view</p></li>
</ul>
</blockquote>
<p>Example: network/5ldHdvcmskMTEuMC4:10.0.0.0/8/external</p>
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
<section id="authority">
<h3>authority</h3>
<dl class="wapi attribute">
<dt id="network.authority">
authority</dt>
<dd></dd></dl>

<p>Authority for the DHCP network.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>authority is associated with the field <a href="#legacy-link-#network-use-authority">use_authority</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="auto-create-reversezone">
<h3>auto_create_reversezone</h3>
<dl class="wapi attribute">
<dt id="network.auto_create_reversezone">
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
<section id="bootfile">
<h3>bootfile</h3>
<dl class="wapi attribute">
<dt id="network.bootfile">
bootfile</dt>
<dd></dd></dl>

<p>The bootfile name for the network. You can configure the DHCP server to support
clients that use the boot file name option in their DHCPREQUEST messages.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>bootfile is associated with the field <a href="#legacy-link-#network-use-bootfile">use_bootfile</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="bootserver">
<h3>bootserver</h3>
<dl class="wapi attribute">
<dt id="network.bootserver">
bootserver</dt>
<dd></dd></dl>

<p>The bootserver address for the network. You can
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
<p>bootserver is associated with the field <a href="#legacy-link-#network-use-bootserver">use_bootserver</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="cloud-info">
<h3>cloud_info</h3>
<dl class="wapi attribute">
<dt id="network.cloud_info">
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
<section id="cloud-shared">
<h3>cloud_shared</h3>
<dl class="wapi attribute">
<dt id="network.cloud_shared">
cloud_shared</dt>
<dd></dd></dl>

<p>Boolean flag to indicate if the network is shared with cloud.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="network.comment">
comment</dt>
<dd></dd></dl>

<p>Comment for the network, maximum 256 characters.</p>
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
<section id="conflict-count">
<h3>conflict_count</h3>
<dl class="wapi attribute">
<dt id="network.conflict_count">
conflict_count</dt>
<dd></dd></dl>

<p>The number of conflicts discovered via network discovery.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The conflict_count cannot be updated.</p>
<p>conflict_count cannot be written.</p>
</section>
<section id="ddns-domainname">
<h3>ddns_domainname</h3>
<dl class="wapi attribute">
<dt id="network.ddns_domainname">
ddns_domainname</dt>
<dd></dd></dl>

<p>The dynamic DNS domain name the appliance uses specifically for
DDNS updates for this network.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ddns_domainname is associated with the field <a href="#legacy-link-#network-use-ddns-domainname">use_ddns_domainname</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ddns-generate-hostname">
<h3>ddns_generate_hostname</h3>
<dl class="wapi attribute">
<dt id="network.ddns_generate_hostname">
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
<p>ddns_generate_hostname is associated with the field <a href="#legacy-link-#network-use-ddns-generate-hostname">use_ddns_generate_hostname</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ddns-server-always-updates">
<h3>ddns_server_always_updates</h3>
<dl class="wapi attribute">
<dt id="network.ddns_server_always_updates">
ddns_server_always_updates</dt>
<dd></dd></dl>

<p>This field controls whether only the DHCP server is allowed to update DNS,
regardless of the DHCP clients requests.
Note that changes for this field take effect only if ddns_use_option81 is True.</p>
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
<dt id="network.ddns_ttl">
ddns_ttl</dt>
<dd></dd></dl>

<p>The DNS update Time to Live (TTL) value of a DHCP network object.</p>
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
<p>ddns_ttl is associated with the field <a href="#legacy-link-#network-use-ddns-ttl">use_ddns_ttl</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ddns-update-fixed-addresses">
<h3>ddns_update_fixed_addresses</h3>
<dl class="wapi attribute">
<dt id="network.ddns_update_fixed_addresses">
ddns_update_fixed_addresses</dt>
<dd></dd></dl>

<p>By default, the DHCP server does not update DNS when it
allocates a fixed address to a client. You can configure
the DHCP server to update the A and PTR records of a client
with a fixed address. When this feature is enabled and the
DHCP server adds A and PTR records for a fixed address, the
DHCP server never discards the records.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ddns_update_fixed_addresses is associated with the field <a href="#legacy-link-#network-use-ddns-update-fixed-addresses">use_ddns_update_fixed_addresses</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ddns-use-option81">
<h3>ddns_use_option81</h3>
<dl class="wapi attribute">
<dt id="network.ddns_use_option81">
ddns_use_option81</dt>
<dd></dd></dl>

<p>The support for DHCP Option 81 at the network level.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ddns_use_option81 is associated with the field <a href="#legacy-link-#network-use-ddns-use-option81">use_ddns_use_option81</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="delete-reason">
<h3>delete_reason</h3>
<dl class="wapi attribute">
<dt id="network.delete_reason">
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
<section id="deny-bootp">
<h3>deny_bootp</h3>
<dl class="wapi attribute">
<dt id="network.deny_bootp">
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
<p>deny_bootp is associated with the field <a href="#legacy-link-#network-use-deny-bootp">use_deny_bootp</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="dhcp-utilization">
<h3>dhcp_utilization</h3>
<dl class="wapi attribute">
<dt id="network.dhcp_utilization">
dhcp_utilization</dt>
<dd></dd></dl>

<p>The percentage of the total DHCP utilization of the network multiplied
by 1000. This is the percentage of the total number of available IP
addresses belonging to the network versus the total number of all IP
addresses in network.</p>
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
<dt id="network.dhcp_utilization_status">
dhcp_utilization_status</dt>
<dd></dd></dl>

<p>A string describing the utilization level of the network.</p>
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
<dt id="network.disable">
disable</dt>
<dd></dd></dl>

<p>Determines whether a network is disabled or not. When this is set to False, the
network is enabled.</p>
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
<dt id="network.discover_now_status">
discover_now_status</dt>
<dd></dd></dl>

<p>Discover now status for this network.</p>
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
<section id="discovered-bgp-as">
<h3>discovered_bgp_as</h3>
<dl class="wapi attribute">
<dt id="network.discovered_bgp_as">
discovered_bgp_as</dt>
<dd></dd></dl>

<p>Number of the discovered BGP AS.</p>
<p>When multiple BGP autonomous systems
are discovered in the network,
this field displays “Multiple”.</p>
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
<p>The discovered_bgp_as cannot be updated.</p>
<p>discovered_bgp_as cannot be written.</p>
</section>
<section id="discovered-bridge-domain">
<h3>discovered_bridge_domain</h3>
<dl class="wapi attribute">
<dt id="network.discovered_bridge_domain">
discovered_bridge_domain</dt>
<dd></dd></dl>

<p>Discovered bridge domain.</p>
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
<section id="discovered-tenant">
<h3>discovered_tenant</h3>
<dl class="wapi attribute">
<dt id="network.discovered_tenant">
discovered_tenant</dt>
<dd></dd></dl>

<p>Discovered tenant.</p>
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
<section id="discovered-vlan-id">
<h3>discovered_vlan_id</h3>
<dl class="wapi attribute">
<dt id="network.discovered_vlan_id">
discovered_vlan_id</dt>
<dd></dd></dl>

<p>The identifier of the discovered VLAN.</p>
<p>When multiple VLANs are discovered in the network,
this field displays “Multiple”.</p>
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
<p>The discovered_vlan_id cannot be updated.</p>
<p>discovered_vlan_id cannot be written.</p>
</section>
<section id="discovered-vlan-name">
<h3>discovered_vlan_name</h3>
<dl class="wapi attribute">
<dt id="network.discovered_vlan_name">
discovered_vlan_name</dt>
<dd></dd></dl>

<p>The name of the discovered VLAN.</p>
<p>When multiple VLANs are discovered in the network,
this field displays “Multiple”.</p>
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
<p>The discovered_vlan_name cannot be updated.</p>
<p>discovered_vlan_name cannot be written.</p>
</section>
<section id="discovered-vrf-description">
<h3>discovered_vrf_description</h3>
<dl class="wapi attribute">
<dt id="network.discovered_vrf_description">
discovered_vrf_description</dt>
<dd></dd></dl>

<p>Description of the discovered VRF.</p>
<p>When multiple VRFs are discovered in the network,
this field displays “Multiple”.</p>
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
<p>The discovered_vrf_description cannot be updated.</p>
<p>discovered_vrf_description cannot be written.</p>
</section>
<section id="discovered-vrf-name">
<h3>discovered_vrf_name</h3>
<dl class="wapi attribute">
<dt id="network.discovered_vrf_name">
discovered_vrf_name</dt>
<dd></dd></dl>

<p>The name of the discovered VRF.</p>
<p>When multiple VRFs are discovered in the network,
this field displays “Multiple”.</p>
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
<p>The discovered_vrf_name cannot be updated.</p>
<p>discovered_vrf_name cannot be written.</p>
</section>
<section id="discovered-vrf-rd">
<h3>discovered_vrf_rd</h3>
<dl class="wapi attribute">
<dt id="network.discovered_vrf_rd">
discovered_vrf_rd</dt>
<dd></dd></dl>

<p>Route distinguisher of the discovered VRF.</p>
<p>When multiple VRFs are discovered in the network,
this field displays “Multiple”.</p>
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
<p>The discovered_vrf_rd cannot be updated.</p>
<p>discovered_vrf_rd cannot be written.</p>
</section>
<section id="discovery-basic-poll-settings">
<h3>discovery_basic_poll_settings</h3>
<dl class="wapi attribute">
<dt id="network.discovery_basic_poll_settings">
discovery_basic_poll_settings</dt>
<dd></dd></dl>

<p>The discovery basic poll settings for this network.</p>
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
<p>discovery_basic_poll_settings is associated with the field <a href="#legacy-link-#network-use-discovery-basic-polling-settings">use_discovery_basic_polling_settings</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="discovery-blackout-setting">
<h3>discovery_blackout_setting</h3>
<dl class="wapi attribute">
<dt id="network.discovery_blackout_setting">
discovery_blackout_setting</dt>
<dd></dd></dl>

<p>The discovery blackout setting for this network.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Blackout Setting</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>{&#39;enable_blackout&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>discovery_blackout_setting is associated with the field <a href="#legacy-link-#network-use-blackout-setting">use_blackout_setting</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="discovery-engine-type">
<h3>discovery_engine_type</h3>
<dl class="wapi attribute">
<dt id="network.discovery_engine_type">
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
<dt id="network.discovery_member">
discovery_member</dt>
<dd></dd></dl>

<p>The member that will run discovery for this network.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>discovery_member is associated with the field <a href="#legacy-link-#network-use-enable-discovery">use_enable_discovery</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="dynamic-hosts">
<h3>dynamic_hosts</h3>
<dl class="wapi attribute">
<dt id="network.dynamic_hosts">
dynamic_hosts</dt>
<dd></dd></dl>

<p>The total number of DHCP leases issued for the network.</p>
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
<dt id="network.email_list">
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
<p>email_list is associated with the field <a href="#legacy-link-#network-use-email-list">use_email_list</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-ddns">
<h3>enable_ddns</h3>
<dl class="wapi attribute">
<dt id="network.enable_ddns">
enable_ddns</dt>
<dd></dd></dl>

<p>The dynamic DNS updates flag of a DHCP network object. If set to True, the DHCP
server sends DDNS updates to DNS servers in the same Grid, and to external DNS
servers.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>enable_ddns is associated with the field <a href="#legacy-link-#network-use-enable-ddns">use_enable_ddns</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-dhcp-thresholds">
<h3>enable_dhcp_thresholds</h3>
<dl class="wapi attribute">
<dt id="network.enable_dhcp_thresholds">
enable_dhcp_thresholds</dt>
<dd></dd></dl>

<p>Determines if DHCP thresholds are enabled for the network.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>enable_dhcp_thresholds is associated with the field <a href="#legacy-link-#network-use-enable-dhcp-thresholds">use_enable_dhcp_thresholds</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-discovery">
<h3>enable_discovery</h3>
<dl class="wapi attribute">
<dt id="network.enable_discovery">
enable_discovery</dt>
<dd></dd></dl>

<p>Determines whether a discovery is enabled or not for this network. When this is
set to False, the network discovery is disabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>enable_discovery is associated with the field <a href="#legacy-link-#network-use-enable-discovery">use_enable_discovery</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-email-warnings">
<h3>enable_email_warnings</h3>
<dl class="wapi attribute">
<dt id="network.enable_email_warnings">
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
<dt id="network.enable_ifmap_publishing">
enable_ifmap_publishing</dt>
<dd></dd></dl>

<p>Determines if IFMAP publishing is enabled for the network.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>enable_ifmap_publishing is associated with the field <a href="#legacy-link-#network-use-enable-ifmap-publishing">use_enable_ifmap_publishing</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-immediate-discovery">
<h3>enable_immediate_discovery</h3>
<dl class="wapi attribute">
<dt id="network.enable_immediate_discovery">
enable_immediate_discovery</dt>
<dd></dd></dl>

<p>Determines if the discovery for the network should be immediately enabled.</p>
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
<dt id="network.enable_pxe_lease_time">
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
<dt id="network.enable_snmp_warnings">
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
<section id="endpoint-sources">
<h3>endpoint_sources</h3>
<dl class="wapi attribute">
<dt id="network.endpoint_sources">
endpoint_sources</dt>
<dd></dd></dl>

<p>The endpoints that provides data for the DHCP Network object.</p>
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
<dt id="network.extattrs">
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
<dt id="network.federated_realms">
federated_realms</dt>
<dd></dd></dl>

<p>This field contains the federated realms associated to this network</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Federated Realms</a> struct array.</p>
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
<dt id="network.high_water_mark">
high_water_mark</dt>
<dd></dd></dl>

<p>The percentage of DHCP network usage threshold above which network usage is not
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
<dt id="network.high_water_mark_reset">
high_water_mark_reset</dt>
<dd></dd></dl>

<p>The percentage of DHCP network usage below which the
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
<dt id="network.ignore_dhcp_option_list_request">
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
<p>ignore_dhcp_option_list_request is associated with the field <a href="#legacy-link-#network-use-ignore-dhcp-option-list-request">use_ignore_dhcp_option_list_request</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ignore-id">
<h3>ignore_id</h3>
<dl class="wapi attribute">
<dt id="network.ignore_id">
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
<p>ignore_id is associated with the field <a href="#legacy-link-#network-use-ignore-id">use_ignore_id</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ignore-mac-addresses">
<h3>ignore_mac_addresses</h3>
<dl class="wapi attribute">
<dt id="network.ignore_mac_addresses">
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
<section id="ipam-email-addresses">
<h3>ipam_email_addresses</h3>
<dl class="wapi attribute">
<dt id="network.ipam_email_addresses">
ipam_email_addresses</dt>
<dd></dd></dl>

<p>The e-mail lists to which the appliance sends IPAM threshold alarm
e-mail messages.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ipam_email_addresses is associated with the field <a href="#legacy-link-#network-use-ipam-email-addresses">use_ipam_email_addresses</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ipam-threshold-settings">
<h3>ipam_threshold_settings</h3>
<dl class="wapi attribute">
<dt id="network.ipam_threshold_settings">
ipam_threshold_settings</dt>
<dd></dd></dl>

<p>The IPAM Threshold settings for this network.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">IPAM Threshold Settings</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>{&#39;reset_value&#39;: 85, &#39;trigger_value&#39;: 95}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ipam_threshold_settings is associated with the field <a href="#legacy-link-#network-use-ipam-threshold-settings">use_ipam_threshold_settings</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ipam-trap-settings">
<h3>ipam_trap_settings</h3>
<dl class="wapi attribute">
<dt id="network.ipam_trap_settings">
ipam_trap_settings</dt>
<dd></dd></dl>

<p>The IPAM Trap settings for this network.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">IPAM Trap Settings</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>{&#39;enable_email_warnings&#39;: False, &#39;enable_snmp_warnings&#39;: True}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ipam_trap_settings is associated with the field <a href="#legacy-link-#network-use-ipam-trap-settings">use_ipam_trap_settings</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ipv4addr">
<h3>ipv4addr</h3>
<dl class="wapi attribute">
<dt id="network.ipv4addr">
ipv4addr</dt>
<dd></dd></dl>

<p>The <a href="/reference/glossary/">IPv4 Address</a> of the network.</p>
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
<section id="last-rir-registration-update-sent">
<h3>last_rir_registration_update_sent</h3>
<dl class="wapi attribute">
<dt id="network.last_rir_registration_update_sent">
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
<dt id="network.last_rir_registration_update_status">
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
<section id="lease-scavenge-time">
<h3>lease_scavenge_time</h3>
<dl class="wapi attribute">
<dt id="network.lease_scavenge_time">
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
<p>lease_scavenge_time is associated with the field <a href="#legacy-link-#network-use-lease-scavenge-time">use_lease_scavenge_time</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="logic-filter-rules">
<h3>logic_filter_rules</h3>
<dl class="wapi attribute">
<dt id="network.logic_filter_rules">
logic_filter_rules</dt>
<dd></dd></dl>

<p>This field contains the logic filters to be applied on the this network.</p>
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
<p>logic_filter_rules is associated with the field <a href="#legacy-link-#network-use-logic-filter-rules">use_logic_filter_rules</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="low-water-mark">
<h3>low_water_mark</h3>
<dl class="wapi attribute">
<dt id="network.low_water_mark">
low_water_mark</dt>
<dd></dd></dl>

<p>The percentage of DHCP network usage below which the Infoblox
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
<dt id="network.low_water_mark_reset">
low_water_mark_reset</dt>
<dd></dd></dl>

<p>The percentage of DHCP network usage threshold below which network usage is not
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
<section id="members">
<h3>members</h3>
<dl class="wapi attribute">
<dt id="network.members">
members</dt>
<dd></dd></dl>

<p>A list of members or Microsoft (r) servers that serve DHCP for this network.</p>
<blockquote><p>All members in the array must be of the same type.
The struct type must be indicated in each element, by
setting the “_struct” member to the struct type.</p>
</blockquote>
<p><strong>Type</strong></p>
<p>One of the following: <a href="/reference/structs/">Grid member serving DHCP</a> struct, <a href="/reference/structs/">MS DHCP server</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="mgm-private">
<h3>mgm_private</h3>
<dl class="wapi attribute">
<dt id="network.mgm_private">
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
<p>mgm_private is associated with the field <a href="#legacy-link-#network-use-mgm-private">use_mgm_private</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="mgm-private-overridable">
<h3>mgm_private_overridable</h3>
<dl class="wapi attribute">
<dt id="network.mgm_private_overridable">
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
<dt id="network.ms_ad_user_data">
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
<section id="netmask">
<h3>netmask</h3>
<dl class="wapi attribute">
<dt id="network.netmask">
netmask</dt>
<dd></dd></dl>

<p>The netmask of the network in <a href="/reference/glossary/">CIDR</a> format.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="network">
<h3>network</h3>
<dl class="wapi attribute">
<dt id="network.network">
network</dt>
<dd></dd></dl>

<p>The network address in <a href="/reference/glossary/">IPv4 Address</a>/<a href="/reference/glossary/">CIDR</a> format. For regular
expression searches, only the <a href="/reference/glossary/">IPv4 Address</a> portion is supported.
Searches for the <a href="/reference/glossary/">CIDR</a> portion is always an exact match.</p>
<p>For example, both network containers 10.0.0.0/8 and 20.1.0.0/16 are matched
by expression ‘.0’ and only 20.1.0.0/16 is matched by ‘.0/16’.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<blockquote><blockquote><p>The field also supports automatic selection of the next available
network with selected CIDR in the specified network or network
container. You can specify the network or network container in the
following ways:</p>
<p>Using a network or network container WAPI reference:</p>
<ul>
<li><p>func:nextavailablenetwork:&lt;reference&gt;,&lt;CIDR&gt;</p></li>
</ul>
<p>Using a network lookup (if the view is not specified, the default
view will be used):</p>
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
<li><p>func:nextavailablenetwork:network/ZG54dfgsrDFEFfsfsLzA:10.0.0.0/8/default,16</p></li>
<li><p>func:nextavailablenetwork:10.0.0.0/8,16</p></li>
<li><p>func:nextavailablenetwork:10.0.0.0/8,external,16</p></li>
</ul>
</blockquote>
<p>This field can also be retrieved from a function call as part of an object
insertion. The supported function calls for this field are:</p>
<blockquote><ul>
<li><p><a href="#legacy-link-#network-next-available-network">the next_available_network function call in object network</a> (default parameters: <strong>{‘num’: 1}</strong>)</p></li>
<li><p><a href="#legacy-link-#networkcontainer-next-available-network">the next_available_network function call in object networkcontainer</a> (default parameters: <strong>{‘num’: 1}</strong>)</p></li>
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
<dt id="network.network_container">
network_container</dt>
<dd></dd></dl>

<p>The network container to which this network belongs (if any).</p>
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
<dt id="network.network_view">
network_view</dt>
<dd></dd></dl>

<p>The name of the network view in which this network resides.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>The default Network view</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The network_view is part of the base object.</p>
<p>The network_view cannot be updated.</p>
</section>
<section id="nextserver">
<h3>nextserver</h3>
<dl class="wapi attribute">
<dt id="network.nextserver">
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
<p>nextserver is associated with the field <a href="#legacy-link-#network-use-nextserver">use_nextserver</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="options">
<h3>options</h3>
<dl class="wapi attribute">
<dt id="network.options">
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
<p>options is associated with the field <a href="#legacy-link-#network-use-options">use_options</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="port-control-blackout-setting">
<h3>port_control_blackout_setting</h3>
<dl class="wapi attribute">
<dt id="network.port_control_blackout_setting">
port_control_blackout_setting</dt>
<dd></dd></dl>

<p>The port control blackout setting for this network.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Blackout Setting</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>{&#39;enable_blackout&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>port_control_blackout_setting is associated with the field <a href="#legacy-link-#network-use-blackout-setting">use_blackout_setting</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="pxe-lease-time">
<h3>pxe_lease_time</h3>
<dl class="wapi attribute">
<dt id="network.pxe_lease_time">
pxe_lease_time</dt>
<dd></dd></dl>

<p>The PXE lease time value of a DHCP Network object. Some hosts use PXE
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
<p>pxe_lease_time is associated with the field <a href="#legacy-link-#network-use-pxe-lease-time">use_pxe_lease_time</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="recycle-leases">
<h3>recycle_leases</h3>
<dl class="wapi attribute">
<dt id="network.recycle_leases">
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
<p>recycle_leases is associated with the field <a href="#legacy-link-#network-use-recycle-leases">use_recycle_leases</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="restart-if-needed">
<h3>restart_if_needed</h3>
<dl class="wapi attribute">
<dt id="network.restart_if_needed">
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
<dt id="network.rir">
rir</dt>
<dd></dd></dl>

<p>The registry (RIR) that allocated the network address space.</p>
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
<dt id="network.rir_organization">
rir_organization</dt>
<dd></dd></dl>

<p>The RIR organization assoicated with the network.</p>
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
<dt id="network.rir_registration_action">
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
<dt id="network.rir_registration_status">
rir_registration_status</dt>
<dd></dd></dl>

<p>The registration status of the network in RIR.</p>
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
<dt id="network.same_port_control_discovery_blackout">
same_port_control_discovery_blackout</dt>
<dd></dd></dl>

<p>If the field is set to True, the discovery blackout setting will be used
for port control blackout setting.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>same_port_control_discovery_blackout is associated with the field <a href="#legacy-link-#network-use-blackout-setting">use_blackout_setting</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="send-rir-request">
<h3>send_rir_request</h3>
<dl class="wapi attribute">
<dt id="network.send_rir_request">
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
<section id="static-hosts">
<h3>static_hosts</h3>
<dl class="wapi attribute">
<dt id="network.static_hosts">
static_hosts</dt>
<dd></dd></dl>

<p>The number of static DHCP addresses configured in the network.</p>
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
<dt id="network.subscribe_settings">
subscribe_settings</dt>
<dd></dd></dl>

<p>The DHCP Network Cisco ISE subscribe settings.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Cisco ISE subscribe settings struct</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>subscribe_settings is associated with the field <a href="#legacy-link-#network-use-subscribe-settings">use_subscribe_settings</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="template">
<h3>template</h3>
<dl class="wapi attribute">
<dt id="network.template">
template</dt>
<dd></dd></dl>

<p>If set on creation, the network is created according to the values
specified in the selected template.</p>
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
<dt id="network.total_hosts">
total_hosts</dt>
<dd></dd></dl>

<p>The total number of DHCP addresses configured in the network.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The total_hosts cannot be updated.</p>
<p>total_hosts cannot be written.</p>
</section>
<section id="unmanaged">
<h3>unmanaged</h3>
<dl class="wapi attribute">
<dt id="network.unmanaged">
unmanaged</dt>
<dd></dd></dl>

<p>Determines whether the DHCP IPv4 Network is unmanaged or not.</p>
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
<section id="unmanaged-count">
<h3>unmanaged_count</h3>
<dl class="wapi attribute">
<dt id="network.unmanaged_count">
unmanaged_count</dt>
<dd></dd></dl>

<p>The number of unmanaged IP addresses as discovered by network
discovery.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The unmanaged_count cannot be updated.</p>
<p>unmanaged_count cannot be written.</p>
</section>
<section id="update-dns-on-lease-renewal">
<h3>update_dns_on_lease_renewal</h3>
<dl class="wapi attribute">
<dt id="network.update_dns_on_lease_renewal">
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
<p>update_dns_on_lease_renewal is associated with the field <a href="#legacy-link-#network-use-update-dns-on-lease-renewal">use_update_dns_on_lease_renewal</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="use-authority">
<h3>use_authority</h3>
<dl class="wapi attribute">
<dt id="network.use_authority">
use_authority</dt>
<dd></dd></dl>

<p>Use flag for: authority</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-blackout-setting">
<h3>use_blackout_setting</h3>
<dl class="wapi attribute">
<dt id="network.use_blackout_setting">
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
<dt id="network.use_bootfile">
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
<dt id="network.use_bootserver">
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
<dt id="network.use_ddns_domainname">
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
<dt id="network.use_ddns_generate_hostname">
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
<dt id="network.use_ddns_ttl">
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
<section id="use-ddns-update-fixed-addresses">
<h3>use_ddns_update_fixed_addresses</h3>
<dl class="wapi attribute">
<dt id="network.use_ddns_update_fixed_addresses">
use_ddns_update_fixed_addresses</dt>
<dd></dd></dl>

<p>Use flag for: ddns_update_fixed_addresses</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-ddns-use-option81">
<h3>use_ddns_use_option81</h3>
<dl class="wapi attribute">
<dt id="network.use_ddns_use_option81">
use_ddns_use_option81</dt>
<dd></dd></dl>

<p>Use flag for: ddns_use_option81</p>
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
<dt id="network.use_deny_bootp">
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
<dt id="network.use_discovery_basic_polling_settings">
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
<dt id="network.use_email_list">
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
<dt id="network.use_enable_ddns">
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
<dt id="network.use_enable_dhcp_thresholds">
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
<dt id="network.use_enable_discovery">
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
<dt id="network.use_enable_ifmap_publishing">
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
<dt id="network.use_ignore_dhcp_option_list_request">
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
<dt id="network.use_ignore_id">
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
<section id="use-ipam-email-addresses">
<h3>use_ipam_email_addresses</h3>
<dl class="wapi attribute">
<dt id="network.use_ipam_email_addresses">
use_ipam_email_addresses</dt>
<dd></dd></dl>

<p>Use flag for: ipam_email_addresses</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-ipam-threshold-settings">
<h3>use_ipam_threshold_settings</h3>
<dl class="wapi attribute">
<dt id="network.use_ipam_threshold_settings">
use_ipam_threshold_settings</dt>
<dd></dd></dl>

<p>Use flag for: ipam_threshold_settings</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-ipam-trap-settings">
<h3>use_ipam_trap_settings</h3>
<dl class="wapi attribute">
<dt id="network.use_ipam_trap_settings">
use_ipam_trap_settings</dt>
<dd></dd></dl>

<p>Use flag for: ipam_trap_settings</p>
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
<dt id="network.use_lease_scavenge_time">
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
<dt id="network.use_logic_filter_rules">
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
<dt id="network.use_mgm_private">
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
<section id="use-nextserver">
<h3>use_nextserver</h3>
<dl class="wapi attribute">
<dt id="network.use_nextserver">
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
<dt id="network.use_options">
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
<dt id="network.use_pxe_lease_time">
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
<dt id="network.use_recycle_leases">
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
<dt id="network.use_subscribe_settings">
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
<dt id="network.use_update_dns_on_lease_renewal">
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
<section id="use-zone-associations">
<h3>use_zone_associations</h3>
<dl class="wapi attribute">
<dt id="network.use_zone_associations">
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
<dt id="network.utilization">
utilization</dt>
<dd></dd></dl>

<p>The network utilization in percentage.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The utilization cannot be updated.</p>
<p>utilization cannot be written.</p>
</section>
<section id="utilization-update">
<h3>utilization_update</h3>
<dl class="wapi attribute">
<dt id="network.utilization_update">
utilization_update</dt>
<dd></dd></dl>

<p>The timestamp when the utilization statistics were last updated.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The utilization_update cannot be updated.</p>
<p>utilization_update cannot be written.</p>
</section>
<section id="vlans">
<h3>vlans</h3>
<dl class="wapi attribute">
<dt id="network.vlans">
vlans</dt>
<dd></dd></dl>

<p>List of VLANs assigned to Network.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">VLAN link</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="zone-associations">
<h3>zone_associations</h3>
<dl class="wapi attribute">
<dt id="network.zone_associations">
zone_associations</dt>
<dd></dd></dl>

<p>The list of zones associated with this network.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Zone association</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>zone_associations is associated with the field <a href="#legacy-link-#network-use-zone-associations">use_zone_associations</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
</section>
<section id="function-calls">
<h2>Function Calls</h2>
<section id="expand-network">
<h3>expand_network</h3>
<p>This function reduces the subnet masks of a network by joining all
networks that fall under it. All the ranges and fixed addresses of the original
networks are reparented to the new joined network. Any network containers that
fall inside the bounds of the joined network are removed. The member
assignments for all the encompassed networks are joined together. The default
router, broadcast address, and subnet mask overrided from the joined network,
including the ranges and fixed addresses, are all cleaned up.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>auto_create_reversezone</strong> ( Bool. )
Determines whether or not to automatically create reverse-mapping zones.</p>
<p><strong>option_delete_ea</strong> ( String. Valid values are: “RETAIN”, “REMOVE” )
The option to be applied on deleted networks with existing extensible attribute.</p>
<p><strong>prefix</strong> ( Unsigned integer. ). This parameter is mandatory.
The netmask of the networks after the expand operation.</p>
<p><strong>Output fields</strong></p>
<p><strong>network</strong> ( String. )
The reference to the resulting network that is created after the expand
operation.</p>
</section>
<section id="next-available-ip">
<h3>next_available_ip</h3>
<p>This function retrieves the next available IP in the network.</p>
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
<section id="next-available-network">
<h3>next_available_network</h3>
<p>This function will retrieve the next available network in the network.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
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
<section id="next-available-vlan">
<h3>next_available_vlan</h3>
<p>This function retrieves the next available VLANs for
network to assign by given VLAN View/Range as parent.</p>
<p>This function supports multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>exclude</strong> ( String array. )
A list of VLAN IDs to exclude.</p>
<p><strong>num</strong> ( Unsigned integer. )
The number of VLANs you are requesting.</p>
<p><strong>Output fields</strong></p>
<p><strong>vlans</strong> ( A/An <a href="#legacy-link-">vlan</a> object array. )
The requested VLANs.
The default value is “[]”.</p>
</section>
<section id="resize">
<h3>resize</h3>
<p>This function will resize the current network.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>auto_create_reversezone</strong> ( Bool. )
Determines whether or not to automatically create reverse-mapping zones.</p>
<p><strong>prefix</strong> ( Unsigned integer. ). This parameter is mandatory.
The netmask of the network after resizing.</p>
<p><strong>reason</strong> ( String. )
The reason for resizing the network.</p>
<p><strong>send_rir_request</strong> ( Bool. )
Determines if it is required to send a request to update RIR registration.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="split-network">
<h3>split_network</h3>
<p>This function will split the current network into multiple smaller networks.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>add_all_subnetworks</strong> ( Bool. )
If this flag is True, then all possible subnets will be added.
Otherwise, only networks with fixed addresses will be added.</p>
<p><strong>auto_create_reversezone</strong> ( Bool. )
Determines whether or not to automatically create reverse-mapping zones
for the subnets.</p>
<p><strong>inherit_attributes</strong> ( Bool. )
Determines if extensible attributes from the pre-split network will be
inherited by the resulting networks.</p>
<p><strong>prefix</strong> ( Unsigned integer. ). This parameter is mandatory.
The appropriate subnet mask for each subnet created after splitting
the network.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
</section>
<section id="search-only-fields">
<h2>Search-only Fields</h2>
<p>These fields are used only for searching. They are not actual members of the object and therefore the server does not return these fields with this name unless they are nested return fields.</p>
<section id="contains-address">
<h3>contains_address</h3>
<dl class="wapi attribute">
<dt id="network.contains_address">
contains_address</dt>
<dd></dd></dl>

<p>When specified in searches, the returned network is the smallest
network that contains this <a href="/reference/glossary/">IPv4 Address</a>.</p>
<p>If specified, all other search attributes are ignored, except for
network_view.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>contains_address is a search-only field.</p>
</section>
<section id="member">
<h3>member</h3>
<dl class="wapi attribute">
<dt id="network.member">
member</dt>
<dd></dd></dl>

<p>Used for searching networks by members that serve the network.
The input value must be “dhcpmember,ipv4address[,name]”
to search by Grid DHCP member by its IPv4 address, or
“ipv6dhcpmember,ipv6address[,name]”
to search by Grid DHCP member by its IPv6 address, or
“msdhcpserver,ipv4address” to search by Microsoft DHCP server.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>member is a search-only field.</p>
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
<tr class="row-even"><td><p>authority</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>auto_create_reversezone</p></td>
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
<tr class="row-even"><td><p>cloud_info</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>cloud_shared</p></td>
<td><p>Bool</p></td>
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
<tr class="row-odd"><td><p>conflict_count</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ddns_domainname</p></td>
<td><p>String</p></td>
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
<tr class="row-even"><td><p>ddns_update_fixed_addresses</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ddns_use_option81</p></td>
<td><p>Bool</p></td>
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
<tr class="row-odd"><td><p>deny_bootp</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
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
<tr class="row-even"><td><p>disable</p></td>
<td><p>Bool</p></td>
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
<tr class="row-even"><td><p>discovered_bgp_as</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_bridge_domain</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_tenant</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_vlan_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_vlan_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_vrf_description</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_vrf_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_vrf_rd</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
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
<tr class="row-odd"><td><p>high_water_mark</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>high_water_mark_reset</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ignore_dhcp_option_list_request</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ignore_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ignore_mac_addresses</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipam_email_addresses</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipam_threshold_settings</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipam_trap_settings</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv4addr</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>last_rir_registration_update_sent</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>last_rir_registration_update_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>lease_scavenge_time</p></td>
<td><p>Integer</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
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
<tr class="row-even"><td><p>low_water_mark</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>low_water_mark_reset</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>members</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>mgm_private</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>mgm_private_overridable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ms_ad_user_data</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>netmask</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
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
<tr class="row-even"><td><p>port_control_blackout_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>pxe_lease_time</p></td>
<td><p>Unsigned int</p></td>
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
<tr class="row-even"><td><p>static_hosts</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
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
<tr class="row-odd"><td><p>total_hosts</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>unmanaged</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>unmanaged_count</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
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
<tr class="row-odd"><td><p>use_authority</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_blackout_setting</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_bootfile</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_bootserver</p></td>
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
<tr class="row-even"><td><p>use_ddns_update_fixed_addresses</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ddns_use_option81</p></td>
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
<tr class="row-odd"><td><p>use_ipam_email_addresses</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ipam_threshold_settings</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ipam_trap_settings</p></td>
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
<tr class="row-even"><td><p>use_mgm_private</p></td>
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
<tr class="row-even"><td><p>use_update_dns_on_lease_renewal</p></td>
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
<tr class="row-odd"><td><p>utilization_update</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>vlans</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>zone_associations</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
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
<tr class="row-even"><td><p>contains_address</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>member</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
</section>
