---
layout: "layouts/object.njk"
title: "record:host : DNS Host record object."
objectName: "record:host"
objectTitle: "DNS Host record object"
description: "A host record defines attributes for a node, such as the name-to-address and address-to-name mapping. This alleviates having to specify an A record and a PTR record separately for the same node. A host can also define aliases and DHCP fixed address nodes. The zone must be created first before adding a host record for the zone."
sourcePath: "current/10.113.21.71/wapidoc/objects/record.host.html"
permalink: "/reference/objects/record-host/index.html"
---

## Purpose

A host record defines attributes for a node, such as the name-to-address and address-to-name mapping. This alleviates having to specify an A record and a PTR record separately for the same node. A host can also define aliases and DHCP fixed address nodes. The zone must be created first before adding a host record for the zone.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/record:host` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/record:host` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `ipv4addrs`
- `ipv6addrs`
- `name`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-304-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-304-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-304-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-304-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-304-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-304-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-304-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-304-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-304-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-304-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/record:host?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-304-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-304-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/record:host"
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
<div id="tabs-304-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-304-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/record:host?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-304-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-304-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/record:host?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-305-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-305-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-305-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-305-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-305-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-305-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-305-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-305-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-305-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-305-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "ipv4addrs": "<ipv4addrs>",   "ipv6addrs": "<ipv6addrs>",   "name": "<name>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/record:host"
```

</div>
<div id="tabs-305-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-305-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "ipv4addrs": "<ipv4addrs>",
  "ipv6addrs": "<ipv6addrs>",
  "name": "<name>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/record:host",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-305-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-305-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "ipv4addrs": "<ipv4addrs>",   "ipv6addrs": "<ipv6addrs>",   "name": "<name>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/record:host"
```

</div>
<div id="tabs-305-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-305-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "ipv4addrs": "<ipv4addrs>",
  "ipv6addrs": "<ipv6addrs>",
  "name": "<name>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/record:host"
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
    "_ref": "record:host/<object-reference>",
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

<section id="record-host-dns-host-record-object">

<p>A host record defines attributes for a node, such as the
name-to-address and address-to-name mapping. This
alleviates having to specify an A record and a PTR record
separately for the same node. A host can also define
aliases and DHCP fixed address nodes. The zone must be
created first before adding a host record for the zone.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to record:host are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a Host Record object reference has the following components:</p>
<blockquote><ul>
<li><p>Name of the host record</p></li>
<li><p>Name of the view</p></li>
</ul>
</blockquote>
<p>Example: record:host/ZG5zLmhvc3QkLl9kZWZhd3QuaDE:some.name.com/default</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations when managed on Cloud Platform members:</p>
<ul>
<li><p>Function calls</p></li>
</ul>
</section>
<section id="fields">
<h2>Fields</h2>
<p>These fields are actual members of the object;
thus, they can be requested by using _return_fields,
if the fields are readable.</p>
<p>The basic version of the object contains the field(s): <strong>ipv4addrs, ipv6addrs, name, view</strong>.</p>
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
<tr class="row-even"><td><p>ipv4addrs</p></td>
<td><p>The field is required only for an IPv4 object.</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6addrs</p></td>
<td><p>The field is required only for an IPv6 object.</p></td>
</tr>
<tr class="row-even"><td><p>name</p></td>
<td></td>
</tr>
</tbody>
</table>
<section id="aliases">
<h3>aliases</h3>
<dl class="wapi attribute">
<dt id="record:host.aliases">
aliases</dt>
<dd></dd></dl>

<p>This is a list of aliases for the host. The aliases must be in <a href="/reference/glossary/">FQDN</a> format.
This value can be in unicode format.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="allow-telnet">
<h3>allow_telnet</h3>
<dl class="wapi attribute">
<dt id="record:host.allow_telnet">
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
<section id="cli-credentials">
<h3>cli_credentials</h3>
<dl class="wapi attribute">
<dt id="record:host.cli_credentials">
cli_credentials</dt>
<dd></dd></dl>

<p>The CLI credentials for the host record.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">CLI credential</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="cloud-info">
<h3>cloud_info</h3>
<dl class="wapi attribute">
<dt id="record:host.cloud_info">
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
<dt id="record:host.comment">
comment</dt>
<dd></dd></dl>

<p>Comment for the record; maximum 256 characters.</p>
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
<section id="configure-for-dns">
<h3>configure_for_dns</h3>
<dl class="wapi attribute">
<dt id="record:host.configure_for_dns">
configure_for_dns</dt>
<dd></dd></dl>

<p>When configure_for_dns is false, the host does not have
parent zone information.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="creation-time">
<h3>creation_time</h3>
<dl class="wapi attribute">
<dt id="record:host.creation_time">
creation_time</dt>
<dd></dd></dl>

<p>The time of the record creation in <a href="/reference/glossary/">Epoch seconds</a> format.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The creation_time cannot be updated.</p>
<p>creation_time cannot be written.</p>
</section>
<section id="ddns-protected">
<h3>ddns_protected</h3>
<dl class="wapi attribute">
<dt id="record:host.ddns_protected">
ddns_protected</dt>
<dd></dd></dl>

<p>Determines if the DDNS updates for this record are allowed or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="device-description">
<h3>device_description</h3>
<dl class="wapi attribute">
<dt id="record:host.device_description">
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
<dt id="record:host.device_location">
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
<dt id="record:host.device_type">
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
<dt id="record:host.device_vendor">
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
<section id="disable">
<h3>disable</h3>
<dl class="wapi attribute">
<dt id="record:host.disable">
disable</dt>
<dd></dd></dl>

<p>Determines if the record is disabled or not.
False means that the record is enabled.</p>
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
<dt id="record:host.disable_discovery">
disable_discovery</dt>
<dd></dd></dl>

<p>Determines if the discovery for the record is disabled or not.
False means that the discovery is enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dns-aliases">
<h3>dns_aliases</h3>
<dl class="wapi attribute">
<dt id="record:host.dns_aliases">
dns_aliases</dt>
<dd></dd></dl>

<p>The list of aliases for the host in punycode format.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dns-name">
<h3>dns_name</h3>
<dl class="wapi attribute">
<dt id="record:host.dns_name">
dns_name</dt>
<dd></dd></dl>

<p>The name for a host record in punycode format.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The dns_name cannot be updated.</p>
<p>dns_name cannot be written.</p>
</section>
<section id="enable-immediate-discovery">
<h3>enable_immediate_discovery</h3>
<dl class="wapi attribute">
<dt id="record:host.enable_immediate_discovery">
enable_immediate_discovery</dt>
<dd></dd></dl>

<p>Determines if the discovery for the record should be immediately enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>enable_immediate_discovery is not readable.</p>
</section>
<section id="extattrs">
<h3>extattrs</h3>
<dl class="wapi attribute">
<dt id="record:host.extattrs">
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
<section id="ipv4addrs">
<h3>ipv4addrs</h3>
<dl class="wapi attribute">
<dt id="record:host.ipv4addrs">
ipv4addrs</dt>
<dd></dd></dl>

<p>This is a list of <a href="/reference/glossary/">IPv4 Addresses</a> for the host.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="#legacy-link-">record:host_ipv4addr</a> object array.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p>This field allows +/- to be specified as part of the field name when updating the object that adds or removes the specified value(s) to the list. An error will be returned if you add already existing value(s) or if you remove non-existent values(s). Note that this is  supported only if you use JSON to access the WAPI.</p>
<p><strong>Create</strong></p>
<p>The field is required only for an IPv4 object.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The ipv4addrs is part of the base object.</p>
</section>
<section id="ipv6addrs">
<h3>ipv6addrs</h3>
<dl class="wapi attribute">
<dt id="record:host.ipv6addrs">
ipv6addrs</dt>
<dd></dd></dl>

<p>This is a list of <a href="/reference/glossary/">IPv6 Addresses</a> for the host.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="#legacy-link-">record:host_ipv6addr</a> object array.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p>This field allows +/- to be specified as part of the field name when updating the object that adds or removes the specified value(s) to the list. An error will be returned if you add already existing value(s) or if you remove non-existent values(s). Note that this is  supported only if you use JSON to access the WAPI.</p>
<p><strong>Create</strong></p>
<p>The field is required only for an IPv6 object.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The ipv6addrs is part of the base object.</p>
</section>
<section id="last-queried">
<h3>last_queried</h3>
<dl class="wapi attribute">
<dt id="record:host.last_queried">
last_queried</dt>
<dd></dd></dl>

<p>The time of the last DNS query in <a href="/reference/glossary/">Epoch seconds</a> format.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The last_queried cannot be updated.</p>
<p>last_queried cannot be written.</p>
</section>
<section id="ms-ad-user-data">
<h3>ms_ad_user_data</h3>
<dl class="wapi attribute">
<dt id="record:host.ms_ad_user_data">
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
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="record:host.name">
name</dt>
<dd></dd></dl>

<p>The host name in <a href="/reference/glossary/">FQDN</a> format
This value can be in unicode format. Regular expression search is not supported
for unicode values.</p>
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
<p>The name is part of the base object.</p>
</section>
<section id="network-view">
<h3>network_view</h3>
<dl class="wapi attribute">
<dt id="record:host.network_view">
network_view</dt>
<dd></dd></dl>

<p>The name of the network view in which the host record resides.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>The default network view</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The network_view cannot be updated.</p>
</section>
<section id="restart-if-needed">
<h3>restart_if_needed</h3>
<dl class="wapi attribute">
<dt id="record:host.restart_if_needed">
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
<section id="rrset-order">
<h3>rrset_order</h3>
<dl class="wapi attribute">
<dt id="record:host.rrset_order">
rrset_order</dt>
<dd></dd></dl>

<p>The value of this field specifies the order in which
resource record sets are returned.</p>
<p>The possible values are “cyclic”, “random” and “fixed”.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>cyclic</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="snmp3-credential">
<h3>snmp3_credential</h3>
<dl class="wapi attribute">
<dt id="record:host.snmp3_credential">
snmp3_credential</dt>
<dd></dd></dl>

<p>The SNMPv3 credential for a host record.</p>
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
<dt id="record:host.snmp_credential">
snmp_credential</dt>
<dd></dd></dl>

<p>The SNMPv1 or SNMPv2 credential for a host record.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">SNMP Credential</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ttl">
<h3>ttl</h3>
<dl class="wapi attribute">
<dt id="record:host.ttl">
ttl</dt>
<dd></dd></dl>

<p>The Time To Live (TTL) value for record. A <a href="/reference/glossary/">32-bit unsigned integer</a> that represents
the duration, in seconds, for which the record is valid (cached). Zero
indicates that the record should not be cached.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ttl is associated with the field <a href="#legacy-link-#record-host-use-ttl">use_ttl</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="use-cli-credentials">
<h3>use_cli_credentials</h3>
<dl class="wapi attribute">
<dt id="record:host.use_cli_credentials">
use_cli_credentials</dt>
<dd></dd></dl>

<p>If set to true, the CLI credential will override member-level settings.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-dns-ea-inheritance">
<h3>use_dns_ea_inheritance</h3>
<dl class="wapi attribute">
<dt id="record:host.use_dns_ea_inheritance">
use_dns_ea_inheritance</dt>
<dd></dd></dl>

<p>When use_dns_ea_inheritance is True, the EA is inherited
from associated zone.</p>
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
<dt id="record:host.use_snmp3_credential">
use_snmp3_credential</dt>
<dd></dd></dl>

<p>Determines if the SNMPv3 credential should be used for the record.</p>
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
<dt id="record:host.use_snmp_credential">
use_snmp_credential</dt>
<dd></dd></dl>

<p>If set to true, the SNMP credential will override member-level settings.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-ttl">
<h3>use_ttl</h3>
<dl class="wapi attribute">
<dt id="record:host.use_ttl">
use_ttl</dt>
<dd></dd></dl>

<p>Use flag for: ttl</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="view">
<h3>view</h3>
<dl class="wapi attribute">
<dt id="record:host.view">
view</dt>
<dd></dd></dl>

<p>The name of the DNS view in which the record resides. Example: “external”.</p>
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
<p>The view is part of the base object.</p>
</section>
<section id="zone">
<h3>zone</h3>
<dl class="wapi attribute">
<dt id="record:host.zone">
zone</dt>
<dd></dd></dl>

<p>The name of the zone in which the record resides. Example: “zone.com”.
If a view is not specified when searching by zone, the default view is used.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The zone cannot be updated.</p>
<p>zone cannot be written.</p>
</section>
</section>
<section id="search-only-fields">
<h2>Search-only Fields</h2>
<p>These fields are used only for searching. They are not actual members of the object and therefore the server does not return these fields with this name unless they are nested return fields.</p>
<section id="alias">
<h3>alias</h3>
<dl class="wapi attribute">
<dt id="record:host.alias">
alias</dt>
<dd></dd></dl>

<p>The alias to search for.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>alias is a search-only field.</p>
</section>
<section id="ipv4addr">
<h3>ipv4addr</h3>
<dl class="wapi attribute">
<dt id="record:host.ipv4addr">
ipv4addr</dt>
<dd></dd></dl>

<p>The <a href="/reference/glossary/">IPv4 Address</a> to search for.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘&lt;=’ (less than search)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>ipv4addr is a search-only field.</p>
</section>
<section id="ipv6addr">
<h3>ipv6addr</h3>
<dl class="wapi attribute">
<dt id="record:host.ipv6addr">
ipv6addr</dt>
<dd></dd></dl>

<p>The <a href="/reference/glossary/">IPv6 Address</a> to search for.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘&lt;=’ (less than search)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>ipv6addr is a search-only field.</p>
</section>
<section id="mac">
<h3>mac</h3>
<dl class="wapi attribute">
<dt id="record:host.mac">
mac</dt>
<dd></dd></dl>

<p>The MAC address to search for.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>mac is a search-only field.</p>
</section>
<section id="network">
<h3>network</h3>
<dl class="wapi attribute">
<dt id="record:host.network">
network</dt>
<dd></dd></dl>

<p>Search-only field to perform host searches based on provided network.
Expects network in <a href="/reference/glossary/">FQDN</a>/<a href="/reference/glossary/">CIDR</a> format.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>network is a search-only field.</p>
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
<tr class="row-even"><td><p>aliases</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>allow_telnet</p></td>
<td><p>Bool</p></td>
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
<tr class="row-odd"><td><p>cloud_info</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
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
<tr class="row-odd"><td><p>configure_for_dns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>creation_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ddns_protected</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>device_description</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>device_location</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>device_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>device_vendor</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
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
<tr class="row-even"><td><p>dns_aliases</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_immediate_discovery</p></td>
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
<tr class="row-even"><td><p>ipv4addrs</p></td>
<td><p>[obj]</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6addrs</p></td>
<td><p>[obj]</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>last_queried</p></td>
<td><p>Timestamp</p></td>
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
<tr class="row-even"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>network_view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>restart_if_needed</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>rrset_order</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>snmp3_credential</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>snmp_credential</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_cli_credentials</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_dns_ea_inheritance</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_snmp3_credential</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_snmp_credential</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ttl</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>zone</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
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
<tr class="row-even"><td><p>alias</p></td>
<td><p>String</p></td>
<td><p>! : ~</p></td>
</tr>
<tr class="row-odd"><td><p>ipv4addr</p></td>
<td><p>String</p></td>
<td><p>! : &lt; &gt; ~</p></td>
</tr>
<tr class="row-even"><td><p>ipv6addr</p></td>
<td><p>String</p></td>
<td><p>! : &lt; &gt; ~</p></td>
</tr>
<tr class="row-odd"><td><p>mac</p></td>
<td><p>String</p></td>
<td><p>! : ~</p></td>
</tr>
<tr class="row-even"><td><p>network</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
</section>
