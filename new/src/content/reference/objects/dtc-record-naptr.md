---
layout: "layouts/object.njk"
title: "dtc:record:naptr : DTC NAPTR Record object."
objectName: "dtc:record:naptr"
objectTitle: "DTC NAPTR Record object"
description: "A DTC NAPTR object represents a DNS Traffic Control Naming Authority Pointer (DTC NAPTR) resource record. This resource record specifies a regular expression-based rewrite rule that, when applied to an existing string, produces a new domain name or URI."
sourcePath: "current/10.113.21.71/wapidoc/objects/dtc.record.naptr.html"
permalink: "/reference/objects/dtc-record-naptr/index.html"
---

## Purpose

A DTC NAPTR object represents a DNS Traffic Control Naming Authority Pointer (DTC NAPTR) resource record. This resource record specifies a regular expression-based rewrite rule that, when applied to an existing string, produces a new domain name or URI.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/dtc:record:naptr` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/dtc:record:naptr` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `dtc_server`
- `order`
- `preference`
- `replacement`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-102-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-102-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-102-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-102-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-102-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-102-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-102-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-102-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-102-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-102-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc:record:naptr?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-102-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-102-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/dtc:record:naptr"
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
<div id="tabs-102-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-102-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc:record:naptr?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-102-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-102-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/dtc:record:naptr?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-103-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-103-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-103-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-103-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-103-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-103-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-103-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-103-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-103-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-103-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "dtc_server": "<dtc_server>",   "order": "<order>",   "preference": "<preference>",   "replacement": "<replacement>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc:record:naptr"
```

</div>
<div id="tabs-103-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-103-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "dtc_server": "<dtc_server>",
  "order": "<order>",
  "preference": "<preference>",
  "replacement": "<replacement>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/dtc:record:naptr",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-103-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-103-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "dtc_server": "<dtc_server>",   "order": "<order>",   "preference": "<preference>",   "replacement": "<replacement>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc:record:naptr"
```

</div>
<div id="tabs-103-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-103-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "dtc_server": "<dtc_server>",
  "order": "<order>",
  "preference": "<preference>",
  "replacement": "<replacement>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/dtc:record:naptr"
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
    "_ref": "dtc:record:naptr/<object-reference>",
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

<section id="dtc-record-naptr-dtc-naptr-record-object">

<p>A DTC NAPTR object represents a DNS Traffic Control Naming Authority
Pointer (DTC NAPTR) resource record. This resource record specifies a
regular expression-based rewrite rule that, when applied to an existing
string, produces a new domain name or URI.</p>
<section id="note">
<h2>Note</h2>
<p>Parameter dtc_server is required for object searches.</p>
</section>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to dtc:record:naptr are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the DTC NAPTR Record object reference has the
following components:</p>
<blockquote><ul>
<li><p>The name of the DTC Server object with which the record is associated</p></li>
<li><p>The order parameter of the record</p></li>
<li><p>The preference of the record</p></li>
<li><p>The replacement field of the record</p></li>
</ul>
</blockquote>
<p>Example: dtc:record:naptr/ZG5zLmJpbmRfY25h:dtcserver/111/222/replacement</p>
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
<p>The basic version of the object contains the field(s): <strong>dtc_server, order, preference, regexp, replacement, services</strong>.</p>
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
<tr class="row-even"><td><p>dtc_server</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>order</p></td>
<td></td>
</tr>
<tr class="row-even"><td><p>preference</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>replacement</p></td>
<td></td>
</tr>
</tbody>
</table>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="dtc:record:naptr.comment">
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
<section id="disable">
<h3>disable</h3>
<dl class="wapi attribute">
<dt id="dtc:record:naptr.disable">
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
<section id="dtc-server">
<h3>dtc_server</h3>
<dl class="wapi attribute">
<dt id="dtc:record:naptr.dtc_server">
dtc_server</dt>
<dd></dd></dl>

<p>The name of the DTC Server object with which the DTC record
is associated.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The dtc_server is part of the base object.</p>
<p>The dtc_server cannot be updated.</p>
</section>
<section id="flags">
<h3>flags</h3>
<dl class="wapi attribute">
<dt id="dtc:record:naptr.flags">
flags</dt>
<dd></dd></dl>

<p>The flags used to control the interpretation of the fields for an NAPTR
record object. Supported values for the flags field are “U”, “S”, “P”
and “A”.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>An empty string</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
</section>
<section id="order">
<h3>order</h3>
<dl class="wapi attribute">
<dt id="dtc:record:naptr.order">
order</dt>
<dd></dd></dl>

<p>The order parameter of the NAPTR records. This parameter specifies the
order in which the NAPTR rules are applied when multiple rules are
present. Valid values are from 0 to 65535 (inclusive),
in <a href="/reference/glossary/">32-bit unsigned integer</a> format.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The order is part of the base object.</p>
</section>
<section id="preference">
<h3>preference</h3>
<dl class="wapi attribute">
<dt id="dtc:record:naptr.preference">
preference</dt>
<dd></dd></dl>

<p>The preference of the NAPTR record. The preference field determines the
order the NAPTR records are processed when multiple records with the
same order parameter are present. Valid values are from 0 to 65535
(inclusive), in <a href="/reference/glossary/">32-bit unsigned integer</a> format.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The preference is part of the base object.</p>
</section>
<section id="regexp">
<h3>regexp</h3>
<dl class="wapi attribute">
<dt id="dtc:record:naptr.regexp">
regexp</dt>
<dd></dd></dl>

<p>The regular expression-based rewriting rule of the NAPTR record. This
should be a POSIX compliant regular expression, including the
substitution rule and flags. Refer to RFC 2915 for the field syntax
details.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>An empty string</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The regexp is part of the base object.</p>
</section>
<section id="replacement">
<h3>replacement</h3>
<dl class="wapi attribute">
<dt id="dtc:record:naptr.replacement">
replacement</dt>
<dd></dd></dl>

<p>The replacement field of the NAPTR record object. For nonterminal NAPTR
records, this field specifies the next domain name to look up.
This value can be in unicode format.</p>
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
</ul>
<p><strong>Notes</strong></p>
<p>The replacement is part of the base object.</p>
</section>
<section id="services">
<h3>services</h3>
<dl class="wapi attribute">
<dt id="dtc:record:naptr.services">
services</dt>
<dd></dd></dl>

<p>The services field of the NAPTR record object; maximum 128 characters.
The services field contains protocol and service identifiers, such as
“http+E2U” or “SIPS+D2T”.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>An empty string</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The services is part of the base object.</p>
</section>
<section id="ttl">
<h3>ttl</h3>
<dl class="wapi attribute">
<dt id="dtc:record:naptr.ttl">
ttl</dt>
<dd></dd></dl>

<p>The Time to Live (TTL) value.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ttl is associated with the field <a href="#legacy-link-#dtc-record-naptr-use-ttl">use_ttl</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="use-ttl">
<h3>use_ttl</h3>
<dl class="wapi attribute">
<dt id="dtc:record:naptr.use_ttl">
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
<tr class="row-even"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>disable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dtc_server</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>flags</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>order</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>&lt; = &gt;</p></td>
</tr>
<tr class="row-odd"><td><p>preference</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>&lt; = &gt;</p></td>
</tr>
<tr class="row-even"><td><p>regexp</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>replacement</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>services</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ttl</p></td>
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
