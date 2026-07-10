---
layout: "layouts/object.njk"
title: "ipv6rangetemplate : IPv6 DHCP Range template object."
objectName: "ipv6rangetemplate"
objectTitle: "IPv6 DHCP Range template object"
description: "The IPv6 range template used to create an IPv6 range object in a quick and consistent way. The DHCP IPv6 range created from the DHCP IPv6 range template will inherit the properties defined in this template."
sourcePath: "current/10.113.21.71/wapidoc/objects/ipv6rangetemplate.html"
permalink: "/reference/objects/ipv6rangetemplate/index.html"
---

## Purpose

The IPv6 range template used to create an IPv6 range object in a quick and consistent way. The DHCP IPv6 range created from the DHCP IPv6 range template will inherit the properties defined in this template.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/ipv6rangetemplate` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/ipv6rangetemplate` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `name`
- `number_of_addresses`
- `offset`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-199-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-199-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-199-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-199-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-199-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-199-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-199-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-199-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-199-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-199-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/ipv6rangetemplate?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-199-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-199-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/ipv6rangetemplate"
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
<div id="tabs-199-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-199-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/ipv6rangetemplate?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-199-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-199-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/ipv6rangetemplate?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-200-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-200-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-200-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-200-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-200-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-200-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-200-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-200-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-200-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-200-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "name": "<name>",   "number_of_addresses": "<number_of_addresses>",   "offset": "<offset>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/ipv6rangetemplate"
```

</div>
<div id="tabs-200-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-200-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "name": "<name>",
  "number_of_addresses": "<number_of_addresses>",
  "offset": "<offset>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/ipv6rangetemplate",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-200-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-200-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "name": "<name>",   "number_of_addresses": "<number_of_addresses>",   "offset": "<offset>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/ipv6rangetemplate"
```

</div>
<div id="tabs-200-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-200-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "name": "<name>",
  "number_of_addresses": "<number_of_addresses>",
  "offset": "<offset>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/ipv6rangetemplate"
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
    "_ref": "ipv6rangetemplate/<object-reference>",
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

<section id="ipv6rangetemplate-ipv6-dhcp-range-template-object">

<p>The IPv6 range template used to create an IPv6 range object in a quick and
consistent way. The DHCP IPv6 range created from the DHCP IPv6 range
template will inherit the properties defined in this template.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to ipv6rangetemplate are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the IPv6 DHCP Range template object reference has the
following components:</p>
<blockquote><ul>
<li><p>Name of the IPv6 DHCP Range template.</p></li>
</ul>
</blockquote>
<p>Example: ipv6rangetemplate/ZG5zLmJpbmRfY25h:templatename</p>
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
<p>The basic version of the object contains the field(s): <strong>comment, name, number_of_addresses, offset</strong>.</p>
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
<tr class="row-even"><td><p>name</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>number_of_addresses</p></td>
<td></td>
</tr>
<tr class="row-even"><td><p>offset</p></td>
<td></td>
</tr>
</tbody>
</table>
<section id="cloud-api-compatible">
<h3>cloud_api_compatible</h3>
<dl class="wapi attribute">
<dt id="ipv6rangetemplate.cloud_api_compatible">
cloud_api_compatible</dt>
<dd></dd></dl>

<p>Determines whether the IPv6 DHCP range template can be used to create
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
<dt id="ipv6rangetemplate.comment">
comment</dt>
<dd></dd></dl>

<p>The IPv6 DHCP range template descriptive comment.</p>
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
<p><strong>Notes</strong></p>
<p>The comment is part of the base object.</p>
</section>
<section id="delegated-member">
<h3>delegated_member</h3>
<dl class="wapi attribute">
<dt id="ipv6rangetemplate.delegated_member">
delegated_member</dt>
<dd></dd></dl>

<p>The vConnector member that the object should be delegated to when
created from the IPv6 DHCP range template.
I assume that vConnector refers to VMware vConnector.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Grid member serving DHCP</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="exclude">
<h3>exclude</h3>
<dl class="wapi attribute">
<dt id="ipv6rangetemplate.exclude">
exclude</dt>
<dd></dd></dl>

<p>These are ranges of IPv6 addresses that the appliance does not use to
assign to clients. You can use these excluded addresses as static
IPv6 addresses. They contain the start and end addresses of the
excluded range, and optionally, information about this excluded
range.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Exclusion range template</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="logic-filter-rules">
<h3>logic_filter_rules</h3>
<dl class="wapi attribute">
<dt id="ipv6rangetemplate.logic_filter_rules">
logic_filter_rules</dt>
<dd></dd></dl>

<p>This field contains the logic filters to be applied on this IPv6 range.</p>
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
<p>logic_filter_rules is associated with the field <a href="#legacy-link-#ipv6rangetemplate-use-logic-filter-rules">use_logic_filter_rules</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="member">
<h3>member</h3>
<dl class="wapi attribute">
<dt id="ipv6rangetemplate.member">
member</dt>
<dd></dd></dl>

<p>The member that will provide service for the IPv6 DHCP range.</p>
<p>Set <a href="#legacy-link-#ipv6rangetemplate-server-association-type">server_association_type</a> to ‘MEMBER’ if you want the
server specified here to serve the range. For searching by this
field, use an HTTP method that contains a body (POST or
PUT) with <a href="/reference/structs/">MS DHCP server structure</a> and the
request should have option _method=GET.</p>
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
<dt id="ipv6rangetemplate.name">
name</dt>
<dd></dd></dl>

<p>Name of the IPv6 DHCP range template.</p>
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
<section id="number-of-addresses">
<h3>number_of_addresses</h3>
<dl class="wapi attribute">
<dt id="ipv6rangetemplate.number_of_addresses">
number_of_addresses</dt>
<dd></dd></dl>

<p>The number of addresses for the IPv6 DHCP range.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The number_of_addresses is part of the base object.</p>
</section>
<section id="offset">
<h3>offset</h3>
<dl class="wapi attribute">
<dt id="ipv6rangetemplate.offset">
offset</dt>
<dd></dd></dl>

<p>The start address offset for the IPv6 DHCP range.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The offset is part of the base object.</p>
</section>
<section id="option-filter-rules">
<h3>option_filter_rules</h3>
<dl class="wapi attribute">
<dt id="ipv6rangetemplate.option_filter_rules">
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
<section id="recycle-leases">
<h3>recycle_leases</h3>
<dl class="wapi attribute">
<dt id="ipv6rangetemplate.recycle_leases">
recycle_leases</dt>
<dd></dd></dl>

<p>Determines whether the leases are kept in Recycle Bin until one week
after expiry. If this is set to False, the leases are permanently
deleted.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>recycle_leases is associated with the field <a href="#legacy-link-#ipv6rangetemplate-use-recycle-leases">use_recycle_leases</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="server-association-type">
<h3>server_association_type</h3>
<dl class="wapi attribute">
<dt id="ipv6rangetemplate.server_association_type">
server_association_type</dt>
<dd></dd></dl>

<p>The type of server that is going to serve the IPv6 DHCP range.</p>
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
<section id="use-logic-filter-rules">
<h3>use_logic_filter_rules</h3>
<dl class="wapi attribute">
<dt id="ipv6rangetemplate.use_logic_filter_rules">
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
<dt id="ipv6rangetemplate.use_recycle_leases">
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
<tr class="row-even"><td><p>cloud_api_compatible</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>delegated_member</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>exclude</p></td>
<td><p>[struct]</p></td>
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
<tr class="row-odd"><td><p>member</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>number_of_addresses</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>offset</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>option_filter_rules</p></td>
<td><p>[struct]</p></td>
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
<tr class="row-odd"><td><p>server_association_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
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
</tbody>
</table>
</section>
</section>
