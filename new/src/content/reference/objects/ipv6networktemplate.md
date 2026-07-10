---
layout: "layouts/object.njk"
title: "ipv6networktemplate : DHCP IPv6 network template object."
objectName: "ipv6networktemplate"
objectTitle: "DHCP IPv6 network template object"
description: "The IPv6 network template used to create IPv6 networks in a quick and consistent way. IPv6 networks created from an IPv6 network template inherit all the properties defined in the IPv6 network template, except for the comment and CIDR that can be defined in the IPv6 network."
sourcePath: "current/10.113.21.71/wapidoc/objects/ipv6networktemplate.html"
permalink: "/reference/objects/ipv6networktemplate/index.html"
---

## Purpose

The IPv6 network template used to create IPv6 networks in a quick and consistent way. IPv6 networks created from an IPv6 network template inherit all the properties defined in the IPv6 network template, except for the comment and CIDR that can be defined in the IPv6 network.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/ipv6networktemplate` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/ipv6networktemplate` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `cidr`
- `name`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-195-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-195-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-195-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-195-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-195-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-195-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-195-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-195-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-195-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-195-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/ipv6networktemplate?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-195-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-195-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/ipv6networktemplate"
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
<div id="tabs-195-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-195-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/ipv6networktemplate?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-195-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-195-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/ipv6networktemplate?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-196-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-196-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-196-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-196-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-196-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-196-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-196-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-196-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-196-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-196-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "cidr": "<cidr>",   "name": "<name>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/ipv6networktemplate"
```

</div>
<div id="tabs-196-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-196-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "cidr": "<cidr>",
  "name": "<name>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/ipv6networktemplate",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-196-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-196-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "cidr": "<cidr>",   "name": "<name>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/ipv6networktemplate"
```

</div>
<div id="tabs-196-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-196-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "cidr": "<cidr>",
  "name": "<name>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/ipv6networktemplate"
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
    "_ref": "ipv6networktemplate/<object-reference>",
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

<section id="ipv6networktemplate-dhcp-ipv6-network-template-object">

<p>The IPv6 network template used to create IPv6 networks in a quick and
consistent way.
IPv6 networks created from an IPv6 network template inherit all the properties
defined in the IPv6 network template, except for the comment and CIDR that
can be defined in the IPv6 network.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to ipv6networktemplate are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a IPv6 network template object reference has the following
components:</p>
<blockquote><ul>
<li><p>Name of the IPv6 network template</p></li>
</ul>
</blockquote>
<p>Example: ipv6networktemplate/5ldHdvcmskMTEuMC4:abcd%3A%3A/80/external</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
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
<p>The basic version of the object contains the field(s): <strong>comment, name</strong>.</p>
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
<tr class="row-even"><td><p>cidr</p></td>
<td><p>Field cidr is required if allow_any_netmask is False.</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td></td>
</tr>
</tbody>
</table>
<section id="allow-any-netmask">
<h3>allow_any_netmask</h3>
<dl class="wapi attribute">
<dt id="ipv6networktemplate.allow_any_netmask">
allow_any_netmask</dt>
<dd></dd></dl>

<p>This flag controls whether the template allows any netmask.
You must specify a netmask when creating a network using this template.
If you set this parameter to False, you must specify the “cidr” field
for the network template object.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="auto-create-reversezone">
<h3>auto_create_reversezone</h3>
<dl class="wapi attribute">
<dt id="ipv6networktemplate.auto_create_reversezone">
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
</section>
<section id="cidr">
<h3>cidr</h3>
<dl class="wapi attribute">
<dt id="ipv6networktemplate.cidr">
cidr</dt>
<dd></dd></dl>

<p>The CIDR of the network in <a href="/reference/glossary/">CIDR</a> format.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>Field cidr is required if allow_any_netmask is False.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="cloud-api-compatible">
<h3>cloud_api_compatible</h3>
<dl class="wapi attribute">
<dt id="ipv6networktemplate.cloud_api_compatible">
cloud_api_compatible</dt>
<dd></dd></dl>

<p>This flag controls whether this template can be used to create
network objects in a cloud-computing deployment.</p>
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
<dt id="ipv6networktemplate.comment">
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
<dt id="ipv6networktemplate.ddns_domainname">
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
<p>ddns_domainname is associated with the field <a href="#legacy-link-#ipv6networktemplate-use-ddns-domainname">use_ddns_domainname</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ddns-enable-option-fqdn">
<h3>ddns_enable_option_fqdn</h3>
<dl class="wapi attribute">
<dt id="ipv6networktemplate.ddns_enable_option_fqdn">
ddns_enable_option_fqdn</dt>
<dd></dd></dl>

<p>Use this method to set or retrieve the ddns_enable_option_fqdn flag of
a DHCP IPv6 Network object. This method controls whether the FQDN
option sent by the client is to be used, or if the server can
automatically generate the FQDN.
This setting overrides the upper-level settings.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ddns_enable_option_fqdn is associated with the field <a href="#legacy-link-#ipv6networktemplate-use-ddns-enable-option-fqdn">use_ddns_enable_option_fqdn</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ddns-generate-hostname">
<h3>ddns_generate_hostname</h3>
<dl class="wapi attribute">
<dt id="ipv6networktemplate.ddns_generate_hostname">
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
<p>ddns_generate_hostname is associated with the field <a href="#legacy-link-#ipv6networktemplate-use-ddns-generate-hostname">use_ddns_generate_hostname</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ddns-server-always-updates">
<h3>ddns_server_always_updates</h3>
<dl class="wapi attribute">
<dt id="ipv6networktemplate.ddns_server_always_updates">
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
<dt id="ipv6networktemplate.ddns_ttl">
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
<p>ddns_ttl is associated with the field <a href="#legacy-link-#ipv6networktemplate-use-ddns-ttl">use_ddns_ttl</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="delegated-member">
<h3>delegated_member</h3>
<dl class="wapi attribute">
<dt id="ipv6networktemplate.delegated_member">
delegated_member</dt>
<dd></dd></dl>

<p>Reference the Cloud Platform Appliance to which authority of the object
should be delegated when the object is created using the template.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Grid member serving DHCP</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="domain-name">
<h3>domain_name</h3>
<dl class="wapi attribute">
<dt id="ipv6networktemplate.domain_name">
domain_name</dt>
<dd></dd></dl>

<p>Use this method to set or retrieve the domain_name
value of a DHCP IPv6 Network object.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>domain_name is associated with the field <a href="#legacy-link-#ipv6networktemplate-use-domain-name">use_domain_name</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="domain-name-servers">
<h3>domain_name_servers</h3>
<dl class="wapi attribute">
<dt id="ipv6networktemplate.domain_name_servers">
domain_name_servers</dt>
<dd></dd></dl>

<p>Use this method to set or retrieve the dynamic DNS updates flag
of a DHCP IPv6 Network object. The DHCP server can send DDNS updates to
DNS servers in the same Grid and to external DNS servers.
This setting overrides the member level settings.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p>This field allows +/- to be specified as part of the field name when updating the object that adds or removes the specified value(s) to the list. An error will be returned if you add already existing value(s) or if you remove non-existent values(s). Note that this is  supported only if you use JSON to access the WAPI.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>domain_name_servers is associated with the field <a href="#legacy-link-#ipv6networktemplate-use-domain-name-servers">use_domain_name_servers</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-ddns">
<h3>enable_ddns</h3>
<dl class="wapi attribute">
<dt id="ipv6networktemplate.enable_ddns">
enable_ddns</dt>
<dd></dd></dl>

<p>The dynamic DNS updates flag of a DHCP IPv6 network object.
If set to True, the DHCP server sends DDNS updates to DNS servers in
the same Grid, and to external DNS servers.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>enable_ddns is associated with the field <a href="#legacy-link-#ipv6networktemplate-use-enable-ddns">use_enable_ddns</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="extattrs">
<h3>extattrs</h3>
<dl class="wapi attribute">
<dt id="ipv6networktemplate.extattrs">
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
<section id="fixed-address-templates">
<h3>fixed_address_templates</h3>
<dl class="wapi attribute">
<dt id="ipv6networktemplate.fixed_address_templates">
fixed_address_templates</dt>
<dd></dd></dl>

<p>The list of IPv6 fixed address templates assigned to this IPv6 network
template object. When you create an IPv6 network based on an
IPv6 network template object that contains IPv6 fixed address templates,
the IPv6 fixed addresses are created based on the associated
IPv6 fixed address templates.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ipv6prefix">
<h3>ipv6prefix</h3>
<dl class="wapi attribute">
<dt id="ipv6networktemplate.ipv6prefix">
ipv6prefix</dt>
<dd></dd></dl>

<p>The <a href="/reference/glossary/">IPv6 Address</a> prefix of the DHCP IPv6 network.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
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
<dt id="ipv6networktemplate.logic_filter_rules">
logic_filter_rules</dt>
<dd></dd></dl>

<p>This field contains the logic filters to be applied on this IPv6 network
template.</p>
<p>This list corresponds to the match rules that are written to the DHCPv6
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
<p>logic_filter_rules is associated with the field <a href="#legacy-link-#ipv6networktemplate-use-logic-filter-rules">use_logic_filter_rules</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="members">
<h3>members</h3>
<dl class="wapi attribute">
<dt id="ipv6networktemplate.members">
members</dt>
<dd></dd></dl>

<p>A list of members that serve DHCP for the network.</p>
<p>All members in the array must be of the same type.
The struct type must be indicated in each element, by
setting the “_struct” member to the struct type.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Grid member serving DHCP</a> struct array.</p>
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
<dt id="ipv6networktemplate.name">
name</dt>
<dd></dd></dl>

<p>The name of this IPv6 network template.</p>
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
<section id="options">
<h3>options</h3>
<dl class="wapi attribute">
<dt id="ipv6networktemplate.options">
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
<p>options is associated with the field <a href="#legacy-link-#ipv6networktemplate-use-options">use_options</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="preferred-lifetime">
<h3>preferred_lifetime</h3>
<dl class="wapi attribute">
<dt id="ipv6networktemplate.preferred_lifetime">
preferred_lifetime</dt>
<dd></dd></dl>

<p>Use this method to set or retrieve the preferred lifetime
value of a DHCP IPv6 Network object.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>27000</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>preferred_lifetime is associated with the field <a href="#legacy-link-#ipv6networktemplate-use-preferred-lifetime">use_preferred_lifetime</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="range-templates">
<h3>range_templates</h3>
<dl class="wapi attribute">
<dt id="ipv6networktemplate.range_templates">
range_templates</dt>
<dd></dd></dl>

<p>The list of IPv6 address range templates assigned to this IPv6 network
template object. When you create an IPv6 network based on
an IPv6 network template object that contains IPv6 range templates,
the IPv6 address ranges are created based on the associated
IPv6 address range templates.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="recycle-leases">
<h3>recycle_leases</h3>
<dl class="wapi attribute">
<dt id="ipv6networktemplate.recycle_leases">
recycle_leases</dt>
<dd></dd></dl>

<p>If the field is set to True, the leases are kept in the Recycle Bin
until one week after expiration. Otherwise, the leases are permanently
deleted.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>recycle_leases is associated with the field <a href="#legacy-link-#ipv6networktemplate-use-recycle-leases">use_recycle_leases</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="rir">
<h3>rir</h3>
<dl class="wapi attribute">
<dt id="ipv6networktemplate.rir">
rir</dt>
<dd></dd></dl>

<p>The registry (RIR) that allocated the IPv6 network address space.</p>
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
<dt id="ipv6networktemplate.rir_organization">
rir_organization</dt>
<dd></dd></dl>

<p>The RIR organization associated with the IPv6 network.</p>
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
<dt id="ipv6networktemplate.rir_registration_action">
rir_registration_action</dt>
<dd></dd></dl>

<p>The action for the RIR registration.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>CREATE</p></li>
<li><p>NONE</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>NONE</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="rir-registration-status">
<h3>rir_registration_status</h3>
<dl class="wapi attribute">
<dt id="ipv6networktemplate.rir_registration_status">
rir_registration_status</dt>
<dd></dd></dl>

<p>The registration status of the IPv6 network in RIR.</p>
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
<section id="send-rir-request">
<h3>send_rir_request</h3>
<dl class="wapi attribute">
<dt id="ipv6networktemplate.send_rir_request">
send_rir_request</dt>
<dd></dd></dl>

<p>Determines whether to send the RIR registration request.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="update-dns-on-lease-renewal">
<h3>update_dns_on_lease_renewal</h3>
<dl class="wapi attribute">
<dt id="ipv6networktemplate.update_dns_on_lease_renewal">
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
<p>update_dns_on_lease_renewal is associated with the field <a href="#legacy-link-#ipv6networktemplate-use-update-dns-on-lease-renewal">use_update_dns_on_lease_renewal</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="use-ddns-domainname">
<h3>use_ddns_domainname</h3>
<dl class="wapi attribute">
<dt id="ipv6networktemplate.use_ddns_domainname">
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
<dt id="ipv6networktemplate.use_ddns_enable_option_fqdn">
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
<dt id="ipv6networktemplate.use_ddns_generate_hostname">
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
<dt id="ipv6networktemplate.use_ddns_ttl">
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
<section id="use-domain-name">
<h3>use_domain_name</h3>
<dl class="wapi attribute">
<dt id="ipv6networktemplate.use_domain_name">
use_domain_name</dt>
<dd></dd></dl>

<p>Use flag for: domain_name</p>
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
<dt id="ipv6networktemplate.use_domain_name_servers">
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
<dt id="ipv6networktemplate.use_enable_ddns">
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
<section id="use-logic-filter-rules">
<h3>use_logic_filter_rules</h3>
<dl class="wapi attribute">
<dt id="ipv6networktemplate.use_logic_filter_rules">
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
<section id="use-options">
<h3>use_options</h3>
<dl class="wapi attribute">
<dt id="ipv6networktemplate.use_options">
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
<dt id="ipv6networktemplate.use_preferred_lifetime">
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
<section id="use-recycle-leases">
<h3>use_recycle_leases</h3>
<dl class="wapi attribute">
<dt id="ipv6networktemplate.use_recycle_leases">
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
<section id="use-update-dns-on-lease-renewal">
<h3>use_update_dns_on_lease_renewal</h3>
<dl class="wapi attribute">
<dt id="ipv6networktemplate.use_update_dns_on_lease_renewal">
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
<dt id="ipv6networktemplate.use_valid_lifetime">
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
<section id="valid-lifetime">
<h3>valid_lifetime</h3>
<dl class="wapi attribute">
<dt id="ipv6networktemplate.valid_lifetime">
valid_lifetime</dt>
<dd></dd></dl>

<p>Use this method to set or retrieve the valid lifetime
value of a DHCP IPv6 Network object.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>43200</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>valid_lifetime is associated with the field <a href="#legacy-link-#ipv6networktemplate-use-valid-lifetime">use_valid_lifetime</a> (see <a href="/reference/glossary/">use flag</a>).</p>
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
<tr class="row-even"><td><p>allow_any_netmask</p></td>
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
<tr class="row-even"><td><p>cidr</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>cloud_api_compatible</p></td>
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
<tr class="row-even"><td><p>delegated_member</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>domain_name</p></td>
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
<tr class="row-even"><td><p>extattrs</p></td>
<td><p>Extattr</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>ext</p></td>
</tr>
<tr class="row-odd"><td><p>fixed_address_templates</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6prefix</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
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
<tr class="row-even"><td><p>members</p></td>
<td><p>[struct]</p></td>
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
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>options</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>preferred_lifetime</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>range_templates</p></td>
<td><p>[String]</p></td>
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
<tr class="row-even"><td><p>send_rir_request</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>update_dns_on_lease_renewal</p></td>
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
<tr class="row-even"><td><p>use_domain_name</p></td>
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
<tr class="row-odd"><td><p>use_logic_filter_rules</p></td>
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
<tr class="row-even"><td><p>use_recycle_leases</p></td>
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
<tr class="row-odd"><td><p>valid_lifetime</p></td>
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
</section>
