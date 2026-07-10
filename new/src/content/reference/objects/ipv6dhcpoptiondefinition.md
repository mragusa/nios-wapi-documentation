---
layout: "layouts/object.njk"
title: "ipv6dhcpoptiondefinition : DHCP IPv6 option definition object."
objectName: "ipv6dhcpoptiondefinition"
objectTitle: "DHCP IPv6 option definition object"
description: "An IPv6 option definition defines a DHCP IPv6 option within a specific IPv6 option space. A custom IPv6 option can be defined in the predefined DHCP IPv6 option space or in the user-defined vendor IPv6 option space. To define an IPv6 option, add the IPv6 option definition to the required IPv6 option space."
sourcePath: "current/10.113.21.71/wapidoc/objects/ipv6dhcpoptiondefinition.html"
permalink: "/reference/objects/ipv6dhcpoptiondefinition/index.html"
---

## Purpose

An IPv6 option definition defines a DHCP IPv6 option within a specific IPv6 option space. A custom IPv6 option can be defined in the predefined DHCP IPv6 option space or in the user-defined vendor IPv6 option space. To define an IPv6 option, add the IPv6 option definition to the required IPv6 option space.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/ipv6dhcpoptiondefinition` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/ipv6dhcpoptiondefinition` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `code`
- `name`
- `type`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-181-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-181-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-181-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-181-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-181-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-181-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-181-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-181-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-181-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-181-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/ipv6dhcpoptiondefinition?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-181-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-181-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/ipv6dhcpoptiondefinition"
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
<div id="tabs-181-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-181-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/ipv6dhcpoptiondefinition?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-181-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-181-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/ipv6dhcpoptiondefinition?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-182-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-182-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-182-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-182-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-182-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-182-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-182-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-182-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-182-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-182-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "code": "<code>",   "name": "<name>",   "type": "<type>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/ipv6dhcpoptiondefinition"
```

</div>
<div id="tabs-182-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-182-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "code": "<code>",
  "name": "<name>",
  "type": "<type>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/ipv6dhcpoptiondefinition",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-182-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-182-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "code": "<code>",   "name": "<name>",   "type": "<type>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/ipv6dhcpoptiondefinition"
```

</div>
<div id="tabs-182-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-182-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "code": "<code>",
  "name": "<name>",
  "type": "<type>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/ipv6dhcpoptiondefinition"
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
    "_ref": "ipv6dhcpoptiondefinition/<object-reference>",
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

<section id="ipv6dhcpoptiondefinition-dhcp-ipv6-option-definition-object">

<p>An IPv6 option definition defines a DHCP IPv6 option within a specific
IPv6 option space.
A custom IPv6 option can be defined in the predefined DHCP IPv6 option
space or in the user-defined vendor IPv6 option space. To define an
IPv6 option, add the IPv6 option definition to the required IPv6 option
space.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to ipv6dhcpoptiondefinition are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the ipv6dhcpoptiondefinition object reference has the
following components:</p>
<blockquote><ul>
<li><p>The name of the DHCP IPv6 option definition object.</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>ipv6dhcpoptiondefinition/
ZG5zLm9wdGlvbl9kZWZpbml0aW9uJGluZm8uLmZhbHNlLjI1Mg:first</p>
</dd>
</dl>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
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
<p>The basic version of the object contains the field(s): <strong>code, name, type</strong>.</p>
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
<tr class="row-even"><td><p>code</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td></td>
</tr>
<tr class="row-even"><td><p>type</p></td>
<td></td>
</tr>
</tbody>
</table>
<section id="code">
<h3>code</h3>
<dl class="wapi attribute">
<dt id="ipv6dhcpoptiondefinition.code">
code</dt>
<dd></dd></dl>

<p>The code of a DHCP IPv6 option definition object.
An option code number is used to identify the DHCP option.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The code is part of the base object.</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="ipv6dhcpoptiondefinition.name">
name</dt>
<dd></dd></dl>

<p>The name of a DHCP IPv6 option definition object.</p>
<p><strong>Type</strong></p>
<p>String.</p>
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
<section id="space">
<h3>space</h3>
<dl class="wapi attribute">
<dt id="ipv6dhcpoptiondefinition.space">
space</dt>
<dd></dd></dl>

<p>The space of a DHCP option definition object.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>DHCPv6</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="type">
<h3>type</h3>
<dl class="wapi attribute">
<dt id="ipv6dhcpoptiondefinition.type">
type</dt>
<dd></dd></dl>

<p>The data type of the Grid DHCP IPv6 option.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>16-bit signed integer</p></li>
<li><p>16-bit unsigned integer</p></li>
<li><p>32-bit signed integer</p></li>
<li><p>32-bit unsigned integer</p></li>
<li><p>8-bit signed integer</p></li>
<li><p>8-bit unsigned integer</p></li>
<li><p>8-bit unsigned integer (1,2,4,8)</p></li>
<li><p>array of 16-bit integer</p></li>
<li><p>array of 16-bit unsigned integer</p></li>
<li><p>array of 32-bit integer</p></li>
<li><p>array of 32-bit unsigned integer</p></li>
<li><p>array of 8-bit integer</p></li>
<li><p>array of 8-bit unsigned integer</p></li>
<li><p>array of ip-address</p></li>
<li><p>boolean</p></li>
<li><p>boolean array of ip-address</p></li>
<li><p>boolean-text</p></li>
<li><p>domain-list</p></li>
<li><p>domain-name</p></li>
<li><p>ip-address</p></li>
<li><p>string</p></li>
<li><p>text</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The type is part of the base object.</p>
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
<tr class="row-even"><td><p>code</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>space</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>type</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
</section>
