---
layout: "layouts/object.njk"
title: "dtc:allrecords : DTC AllRecords object."
objectName: "dtc:allrecords"
objectTitle: "DTC AllRecords object"
description: "The DTC AllRecords object is a read-only synthetic object used to retrieve records that belong to a particular DTC server."
sourcePath: "current/10.113.21.71/wapidoc/objects/dtc.allrecords.html"
permalink: "/reference/objects/dtc-allrecords/index.html"
---

## Purpose

The DTC AllRecords object is a read-only synthetic object used to retrieve records that belong to a particular DTC server.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/dtc:allrecords` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/dtc:allrecords` | Not supported for this object. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Not supported for this object. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Not supported for this object. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

This object has no required create fields documented in the source reference, or creation is not supported.

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-75-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-75-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-75-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-75-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-75-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-75-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-75-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-75-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-75-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-75-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc:allrecords?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-75-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-75-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/dtc:allrecords"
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
<div id="tabs-75-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-75-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc:allrecords?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-75-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-75-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/dtc:allrecords?_return_fields%2B=comment&_max_results=25"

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

This object is documented as not supporting create operations in the current WAPI reference. Use the read/search example to inspect existing objects.

## Success Response

Successful GET searches return a JSON list. Successful POST, PUT, and DELETE operations commonly return an object reference string unless return-field options request an object.

```json
[
  {
    "_ref": "dtc:allrecords/<object-reference>",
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

<section id="dtc-allrecords-dtc-allrecords-object">

<p>The DTC AllRecords object is a read-only synthetic object used to retrieve
records that belong to a particular DTC server.</p>
<p>Since this is a synthetic object, it is read-only by specifying search
parameters, not by specifying a reference.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to dtc:allrecords are <a href="/getting-started/overview/">object references</a>.
The common <em>name</em> part of an allrecords object reference has the following
components:</p>
<blockquote><ul>
<li><p>The name of the DTC Server object with which the record is associated</p></li>
</ul>
</blockquote>
<p>In addition, corresponding NAPTR allrecord object reference contains
following components:</p>
<blockquote><ul>
<li><p>The order parameter of the record</p></li>
<li><p>The preference of the record</p></li>
<li><p>The replacement field of the record</p></li>
</ul>
</blockquote>
<p>Example: dtc:allrecords/ZG5zLmJpbmRfY25h:dtcserver/111/222/replacement</p>
<p>A (AAAA) allrecord object references contain following components:</p>
<blockquote><ul>
<li><p>The IPv4 (IPv6) address of the host</p></li>
</ul>
</blockquote>
<dl>
<dt>Example: dtc:allrecords/ZG5zLmJpbmRfY25h:dtcserver/10.0.0.1</dt><dd><p>dtc:allrecords/ZG5zLmJpbmRfY25h:dtcserver/2001:db8::1</p>
</dd>
</dl>
<p>CNAME allrecord object reference contains following components:</p>
<blockquote><ul>
<li><p>The canonical name of the host</p></li>
</ul>
</blockquote>
<p>Example: dtc:allrecords/ZG5zLmJpbmRfY25h:dtcserver/canonical.localdomain</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Modify (update)</p></li>
<li><p>Permissions</p></li>
<li><p>Read by object reference</p></li>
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
<p>The basic version of the object contains the field(s): <strong>comment, dtc_server, type</strong>.</p>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="dtc:allrecords.comment">
comment</dt>
<dd></dd></dl>

<p>The record comment.</p>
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
<p>The comment is part of the base object.</p>
<p>The comment cannot be updated.</p>
<p>comment cannot be written.</p>
</section>
<section id="disable">
<h3>disable</h3>
<dl class="wapi attribute">
<dt id="dtc:allrecords.disable">
disable</dt>
<dd></dd></dl>

<p>The disable value determines if the record is disabled or not. “False”
means the record is enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The disable cannot be updated.</p>
<p>disable cannot be written.</p>
</section>
<section id="dtc-server">
<h3>dtc_server</h3>
<dl class="wapi attribute">
<dt id="dtc:allrecords.dtc_server">
dtc_server</dt>
<dd></dd></dl>

<p>The name of the DTC Server object with which the record is associated.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The dtc_server is part of the base object.</p>
<p>The dtc_server cannot be updated.</p>
<p>dtc_server cannot be written.</p>
</section>
<section id="record">
<h3>record</h3>
<dl class="wapi attribute">
<dt id="dtc:allrecords.record">
record</dt>
<dd></dd></dl>

<p>The record object, if supported by the WAPI. Otherwise, the value is
“None”.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The record cannot be updated.</p>
<p>record cannot be written.</p>
</section>
<section id="ttl">
<h3>ttl</h3>
<dl class="wapi attribute">
<dt id="dtc:allrecords.ttl">
ttl</dt>
<dd></dd></dl>

<p>The TTL value of the record associated with the DTC AllRecords object.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="type">
<h3>type</h3>
<dl class="wapi attribute">
<dt id="dtc:allrecords.type">
type</dt>
<dd></dd></dl>

<p>The record type. When searching for an unspecified record type, the
search is performed for all records. On retrieval, the appliance returns
“UNSUPPORTED” for unsupported records.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>ALL</p></li>
<li><p>dtc:record:a</p></li>
<li><p>dtc:record:aaaa</p></li>
<li><p>dtc:record:cname</p></li>
<li><p>dtc:record:naptr</p></li>
<li><p>dtc:record:srv</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The type is part of the base object.</p>
<p>The type cannot be updated.</p>
<p>type cannot be written.</p>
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
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>disable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dtc_server</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>record</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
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
<tr class="row-odd"><td><p>type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
</section>
