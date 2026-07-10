---
layout: "layouts/object.njk"
title: "sharedrecord:cname : DNS Shared CNAME record object."
objectName: "sharedrecord:cname"
objectTitle: "DNS Shared CNAME record object"
description: "A shared CNAME (canonical name) record is similar to a regular CNAME record. The difference is that a shared CNAME record should be added to a shared record group. If the shared record group is associated with other zones, the shared CNAME record is shared among these zones."
sourcePath: "current/10.113.21.71/wapidoc/objects/sharedrecord.cname.html"
permalink: "/reference/objects/sharedrecord-cname/index.html"
---

## Purpose

A shared CNAME (canonical name) record is similar to a regular CNAME record. The difference is that a shared CNAME record should be added to a shared record group. If the shared record group is associated with other zones, the shared CNAME record is shared among these zones.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/sharedrecord:cname` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/sharedrecord:cname` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `canonical`
- `name`
- `shared_record_group`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-387-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-387-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-387-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-387-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-387-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-387-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-387-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-387-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-387-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-387-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/sharedrecord:cname?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-387-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-387-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/sharedrecord:cname"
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
<div id="tabs-387-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-387-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/sharedrecord:cname?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-387-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-387-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/sharedrecord:cname?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-388-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-388-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-388-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-388-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-388-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-388-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-388-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-388-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-388-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-388-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "canonical": "<canonical>",   "name": "<name>",   "shared_record_group": "<shared_record_group>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/sharedrecord:cname"
```

</div>
<div id="tabs-388-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-388-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "canonical": "<canonical>",
  "name": "<name>",
  "shared_record_group": "<shared_record_group>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/sharedrecord:cname",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-388-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-388-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "canonical": "<canonical>",   "name": "<name>",   "shared_record_group": "<shared_record_group>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/sharedrecord:cname"
```

</div>
<div id="tabs-388-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-388-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "canonical": "<canonical>",
  "name": "<name>",
  "shared_record_group": "<shared_record_group>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/sharedrecord:cname"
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
    "_ref": "sharedrecord:cname/<object-reference>",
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

<section id="sharedrecord-cname-dns-shared-cname-record-object">

<p>A shared CNAME (canonical name) record is similar to a regular CNAME record.
The difference is that a shared CNAME record should be added to a shared
record group. If the shared record group is associated with other zones,
the shared CNAME record is shared among these zones.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to sharedrecord:cname are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a shared CNAME record object reference has the following
components:</p>
<blockquote><ul>
<li><p>Name of the shared record</p></li>
<li><p>Name of the shared record group</p></li>
</ul>
</blockquote>
<p>Example: sharedrecord:sname/ZG5zLmJpbmRfdHh0U2Ig:some.name/sharedgroup</p>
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
<p>The basic version of the object contains the field(s): <strong>canonical, name, shared_record_group</strong>.</p>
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
<tr class="row-even"><td><p>canonical</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td></td>
</tr>
<tr class="row-even"><td><p>shared_record_group</p></td>
<td></td>
</tr>
</tbody>
</table>
<section id="canonical">
<h3>canonical</h3>
<dl class="wapi attribute">
<dt id="sharedrecord:cname.canonical">
canonical</dt>
<dd></dd></dl>

<p>Canonical name in <a href="/reference/glossary/">FQDN</a> format.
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
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The canonical is part of the base object.</p>
</section>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="sharedrecord:cname.comment">
comment</dt>
<dd></dd></dl>

<p>Comment for this shared record; maximum 256 characters.</p>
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
<dt id="sharedrecord:cname.disable">
disable</dt>
<dd></dd></dl>

<p>Determines if this shared record is disabled or not.
False means that the record is enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dns-canonical">
<h3>dns_canonical</h3>
<dl class="wapi attribute">
<dt id="sharedrecord:cname.dns_canonical">
dns_canonical</dt>
<dd></dd></dl>

<p>Canonical name in punycode format.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The dns_canonical cannot be updated.</p>
<p>dns_canonical cannot be written.</p>
</section>
<section id="dns-name">
<h3>dns_name</h3>
<dl class="wapi attribute">
<dt id="sharedrecord:cname.dns_name">
dns_name</dt>
<dd></dd></dl>

<p>The name for this shared record in punycode format.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The dns_name cannot be updated.</p>
<p>dns_name cannot be written.</p>
</section>
<section id="extattrs">
<h3>extattrs</h3>
<dl class="wapi attribute">
<dt id="sharedrecord:cname.extattrs">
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
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="sharedrecord:cname.name">
name</dt>
<dd></dd></dl>

<p>Name for this shared record.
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
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The name is part of the base object.</p>
</section>
<section id="shared-record-group">
<h3>shared_record_group</h3>
<dl class="wapi attribute">
<dt id="sharedrecord:cname.shared_record_group">
shared_record_group</dt>
<dd></dd></dl>

<p>The name of the shared record group in which the record resides.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The shared_record_group is part of the base object.</p>
</section>
<section id="ttl">
<h3>ttl</h3>
<dl class="wapi attribute">
<dt id="sharedrecord:cname.ttl">
ttl</dt>
<dd></dd></dl>

<p>The Time To Live (TTL) value for this shared record. A <a href="/reference/glossary/">32-bit unsigned integer</a>
that represents the duration, in seconds, for which the shared record
is valid (cached). Zero indicates that the shared record should not be
cached.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ttl is associated with the field <a href="#legacy-link-#sharedrecord-cname-use-ttl">use_ttl</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="use-ttl">
<h3>use_ttl</h3>
<dl class="wapi attribute">
<dt id="sharedrecord:cname.use_ttl">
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
<tr class="row-even"><td><p>canonical</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>comment</p></td>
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
<tr class="row-odd"><td><p>dns_canonical</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns_name</p></td>
<td><p>String</p></td>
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
<tr class="row-even"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>shared_record_group</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ttl</p></td>
<td><p>Unsigned int</p></td>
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
</tbody>
</table>
</section>
</section>
