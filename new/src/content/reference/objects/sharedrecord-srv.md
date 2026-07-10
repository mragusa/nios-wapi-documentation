---
layout: "layouts/object.njk"
title: "sharedrecord:srv : DNS Shared SRV record object."
objectName: "sharedrecord:srv"
objectTitle: "DNS Shared SRV record object"
description: "A shared SRV (service) record is similar to a regular SRV record. It provides information about available services. The difference is that a shared SRV record should be added to a shared record group. If the shared record group is associated with other zones, the shared SRV record is shared among these zones."
sourcePath: "current/10.113.21.71/wapidoc/objects/sharedrecord.srv.html"
permalink: "/reference/objects/sharedrecord-srv/index.html"
---

## Purpose

A shared SRV (service) record is similar to a regular SRV record. It provides information about available services. The difference is that a shared SRV record should be added to a shared record group. If the shared record group is associated with other zones, the shared SRV record is shared among these zones.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/sharedrecord:srv` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/sharedrecord:srv` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `name`
- `port`
- `priority`
- `shared_record_group`
- `target`
- `weight`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-391-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-391-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-391-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-391-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-391-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-391-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-391-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-391-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-391-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-391-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/sharedrecord:srv?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-391-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-391-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/sharedrecord:srv"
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
<div id="tabs-391-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-391-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/sharedrecord:srv?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-391-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-391-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/sharedrecord:srv?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-392-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-392-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-392-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-392-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-392-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-392-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-392-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-392-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-392-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-392-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "name": "<name>",   "port": "<port>",   "priority": "<priority>",   "shared_record_group": "<shared_record_group>",   "target": "<target>",   "weight": "<weight>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/sharedrecord:srv"
```

</div>
<div id="tabs-392-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-392-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "name": "<name>",
  "port": "<port>",
  "priority": "<priority>",
  "shared_record_group": "<shared_record_group>",
  "target": "<target>",
  "weight": "<weight>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/sharedrecord:srv",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-392-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-392-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "name": "<name>",   "port": "<port>",   "priority": "<priority>",   "shared_record_group": "<shared_record_group>",   "target": "<target>",   "weight": "<weight>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/sharedrecord:srv"
```

</div>
<div id="tabs-392-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-392-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "name": "<name>",
  "port": "<port>",
  "priority": "<priority>",
  "shared_record_group": "<shared_record_group>",
  "target": "<target>",
  "weight": "<weight>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/sharedrecord:srv"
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
    "_ref": "sharedrecord:srv/<object-reference>",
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

<section id="sharedrecord-srv-dns-shared-srv-record-object">

<p>A shared SRV (service) record is similar to a regular SRV record. It provides
information about available services. The difference is that a shared SRV
record should be added to a shared record group. If the shared record group is
associated with other zones, the shared SRV record is shared among these zones.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to sharedrecord:srv are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a shared SRV record object reference has the following
components:</p>
<blockquote><ul>
<li><p>Name of the shared record</p></li>
<li><p>Name of the shared record group</p></li>
</ul>
</blockquote>
<p>Example: sharedrecord:srv/ZG5zLmJpbmRfdHh0U2Ig:some.name/sharedgroup</p>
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
<p>The basic version of the object contains the field(s): <strong>name, port, priority, shared_record_group, target, weight</strong>.</p>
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
<tr class="row-odd"><td><p>port</p></td>
<td></td>
</tr>
<tr class="row-even"><td><p>priority</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>shared_record_group</p></td>
<td></td>
</tr>
<tr class="row-even"><td><p>target</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>weight</p></td>
<td></td>
</tr>
</tbody>
</table>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="sharedrecord:srv.comment">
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
<dt id="sharedrecord:srv.disable">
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
<section id="dns-name">
<h3>dns_name</h3>
<dl class="wapi attribute">
<dt id="sharedrecord:srv.dns_name">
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
<section id="dns-target">
<h3>dns_target</h3>
<dl class="wapi attribute">
<dt id="sharedrecord:srv.dns_target">
dns_target</dt>
<dd></dd></dl>

<p>The name for a shared SRV record in punycode format.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The dns_target cannot be updated.</p>
<p>dns_target cannot be written.</p>
</section>
<section id="extattrs">
<h3>extattrs</h3>
<dl class="wapi attribute">
<dt id="sharedrecord:srv.extattrs">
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
<dt id="sharedrecord:srv.name">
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
<section id="port">
<h3>port</h3>
<dl class="wapi attribute">
<dt id="sharedrecord:srv.port">
port</dt>
<dd></dd></dl>

<p>The port of the shared SRV record. Valid values are from 0 to 65535
(inclusive), in <a href="/reference/glossary/">32-bit unsigned integer</a> format.</p>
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
<p>The port is part of the base object.</p>
</section>
<section id="priority">
<h3>priority</h3>
<dl class="wapi attribute">
<dt id="sharedrecord:srv.priority">
priority</dt>
<dd></dd></dl>

<p>The priority of the shared SRV record. Valid values are from 0 to 65535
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
<p>The priority is part of the base object.</p>
</section>
<section id="shared-record-group">
<h3>shared_record_group</h3>
<dl class="wapi attribute">
<dt id="sharedrecord:srv.shared_record_group">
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
<section id="target">
<h3>target</h3>
<dl class="wapi attribute">
<dt id="sharedrecord:srv.target">
target</dt>
<dd></dd></dl>

<p>The target of the shared SRV record in <a href="/reference/glossary/">FQDN</a> format.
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
<p>The target is part of the base object.</p>
</section>
<section id="ttl">
<h3>ttl</h3>
<dl class="wapi attribute">
<dt id="sharedrecord:srv.ttl">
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
<p>ttl is associated with the field <a href="#legacy-link-#sharedrecord-srv-use-ttl">use_ttl</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="use-ttl">
<h3>use_ttl</h3>
<dl class="wapi attribute">
<dt id="sharedrecord:srv.use_ttl">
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
<section id="weight">
<h3>weight</h3>
<dl class="wapi attribute">
<dt id="sharedrecord:srv.weight">
weight</dt>
<dd></dd></dl>

<p>The weight of the shared SRV record. Valid values are from 0 to 65535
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
<p>The weight is part of the base object.</p>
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
<tr class="row-even"><td><p>dns_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns_target</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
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
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>port</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>priority</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>&lt; = &gt;</p></td>
</tr>
<tr class="row-even"><td><p>shared_record_group</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>target</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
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
<tr class="row-even"><td><p>weight</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>&lt; = &gt;</p></td>
</tr>
</tbody>
</table>
</section>
</section>
