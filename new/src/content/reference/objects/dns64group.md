---
layout: "layouts/object.njk"
title: "dns64group : DNS64 synthesis group object."
objectName: "dns64group"
objectTitle: "DNS64 synthesis group object"
description: "To support the increasing number of IPv6 and dual-stack networks, Infoblox DNS servers now support DNS64, a mechanism that synthesizes AAAA records from A records when no AAAA records exist."
sourcePath: "current/10.113.21.71/wapidoc/objects/dns64group.html"
permalink: "/reference/objects/dns64group/index.html"
---

## Purpose

To support the increasing number of IPv6 and dual-stack networks, Infoblox DNS servers now support DNS64, a mechanism that synthesizes AAAA records from A records when no AAAA records exist.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/dns64group` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/dns64group` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `name`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-73-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-73-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-73-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-73-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-73-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-73-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-73-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-73-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-73-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-73-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dns64group?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-73-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-73-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/dns64group"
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
<div id="tabs-73-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-73-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dns64group?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-73-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-73-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/dns64group?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-74-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-74-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-74-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-74-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-74-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-74-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-74-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-74-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-74-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-74-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "name": "<name>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/dns64group"
```

</div>
<div id="tabs-74-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-74-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "name": "<name>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/dns64group",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-74-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-74-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "name": "<name>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dns64group"
```

</div>
<div id="tabs-74-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-74-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "name": "<name>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/dns64group"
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
    "_ref": "dns64group/<object-reference>",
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

<section id="dns64group-dns64-synthesis-group-object">

<p>To support the increasing number of IPv6 and dual-stack networks, Infoblox
DNS servers now support DNS64, a mechanism that synthesizes AAAA records
from A records when no AAAA records exist.</p>
<p>The DNS64 synthesis group specifies the IPv6 prefix for the synthesized
AAAA records. The Infoblox DNS server provides a default DNS64 synthesis
group with the well-known prefix 64:ff9b::/96 which is reserved for
representing IPv4 addresses in the IPv6 address space.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to dns64group are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the DNS64 synthesis group object reference has
the following components:</p>
<blockquote><ul>
<li><p>The name of the DNS64 synthesis group object.</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>dns64group/
ZG5zLm9wdGlvbl9kZWZpbml0aW9uJGluZm8uLmZhbHNlLjI1Mg:group1</p>
</dd>
</dl>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>
</section>
<section id="fields">
<h2>Fields</h2>
<p>These fields are actual members of the object;
thus, they can be requested by using _return_fields,
if the fields are readable.</p>
<p>The basic version of the object contains the field(s): <strong>comment, disable, name</strong>.</p>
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
</tbody>
</table>
<section id="clients">
<h3>clients</h3>
<dl class="wapi attribute">
<dt id="dns64group.clients">
clients</dt>
<dd></dd></dl>

<p>Access Control settings that contain IPv4 and IPv6 DNS clients and
networks to which the DNS server is allowed to send synthesized AAAA
records with the specified IPv6 prefix.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Address ac</a> struct array.</p>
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
<dt id="dns64group.comment">
comment</dt>
<dd></dd></dl>

<p>The descriptive comment for the DNS64 synthesis group object.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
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
<dt id="dns64group.disable">
disable</dt>
<dd></dd></dl>

<p>Determines whether the DNS64 synthesis group is disabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The disable is part of the base object.</p>
</section>
<section id="enable-dnssec-dns64">
<h3>enable_dnssec_dns64</h3>
<dl class="wapi attribute">
<dt id="dns64group.enable_dnssec_dns64">
enable_dnssec_dns64</dt>
<dd></dd></dl>

<p>Determines whether the DNS64 synthesis of AAAA records is enabled for
DNS64 synthesis groups that request DNSSEC data.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="exclude">
<h3>exclude</h3>
<dl class="wapi attribute">
<dt id="dns64group.exclude">
exclude</dt>
<dd></dd></dl>

<p>Access Control settings that contain IPv6 addresses or prefix ranges
that cannot be used by IPv6-only hosts, such as IP addresses in the
::ffff:0:0/96 network. When DNS server retrieves an AAAA record that
contains an IPv6 address that matches an excluded address, it does not
return the AAAA record. Instead it synthesizes an AAAA record from the
A record.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Address ac</a> struct array.</p>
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
<dt id="dns64group.extattrs">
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
<section id="mapped">
<h3>mapped</h3>
<dl class="wapi attribute">
<dt id="dns64group.mapped">
mapped</dt>
<dd></dd></dl>

<p>Access Control settings that contain IPv4 addresses and networks for
which the DNS server can synthesize AAAA records with the specified
prefix.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Address ac</a> struct array.</p>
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
<dt id="dns64group.name">
name</dt>
<dd></dd></dl>

<p>The name of the DNS64 synthesis group object.</p>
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
<section id="prefix">
<h3>prefix</h3>
<dl class="wapi attribute">
<dt id="dns64group.prefix">
prefix</dt>
<dd></dd></dl>

<p>The IPv6 prefix used for the synthesized AAAA records. The prefix
length must be /32, /40, /48, /56, /64 or /96, and all bits beyond the
specified length must be zero.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>64:ff9b::/96</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul>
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
<tr class="row-even"><td><p>clients</p></td>
<td><p>[struct]</p></td>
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
<tr class="row-even"><td><p>disable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_dnssec_dns64</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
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
<tr class="row-even"><td><p>mapped</p></td>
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
<tr class="row-even"><td><p>prefix</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>= ~</p></td>
</tr>
</tbody>
</table>
</section>
</section>
