---
layout: "layouts/object.njk"
title: "db_objects : The DB Objects object."
objectName: "db_objects"
objectTitle: "The DB Objects object"
description: "The DB Objects object is used to search for changes in objects of the Infoblox Grid."
sourcePath: "current/10.113.21.71/wapidoc/objects/db_objects.html"
permalink: "/reference/objects/db-objects/index.html"
---

## Purpose

The DB Objects object is used to search for changes in objects of the Infoblox Grid.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/db_objects` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/db_objects` | Not supported for this object. |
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
<button id="tabs-43-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-43-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-43-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-43-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-43-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-43-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-43-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-43-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-43-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-43-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/db_objects?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-43-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-43-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/db_objects"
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
<div id="tabs-43-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-43-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/db_objects?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-43-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-43-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/db_objects?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "db_objects/<object-reference>",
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

<section id="db-objects-the-db-objects-object">

<p>The DB Objects object is used to search for changes in objects
of the Infoblox Grid.</p>
<section id="note">
<h2>Note</h2>
<p>You must specify the parameter start_sequence_id for incremental sync
searches. Absence of start_sequence_id triggers reading records with
revision_id greater than zero. All object fields are returned when you
set all_object_types_supported_in_version search field, but do not specify
the _return_fields option.</p>
</section>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to db_objects are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the DB Objects object reference has the
following components:</p>
<blockquote><ul>
<li><p>The sequence id.</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>db_objects/Li51c2VyX3Byb2ZpbGUkMjI:322:32</p>
</dd>
</dl>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Modify (update)</p></li>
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
<p>The basic version of the object contains the field(s): <strong>last_sequence_id, object, object_type, unique_id</strong>.</p>
<section id="last-sequence-id">
<h3>last_sequence_id</h3>
<dl class="wapi attribute">
<dt id="db_objects.last_sequence_id">
last_sequence_id</dt>
<dd></dd></dl>

<p>The last returned sequence ID.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The last_sequence_id is part of the base object.</p>
<p>The last_sequence_id cannot be updated.</p>
<p>last_sequence_id cannot be written.</p>
</section>
<section id="object">
<h3>object</h3>
<dl class="wapi attribute">
<dt id="db_objects.object">
object</dt>
<dd></dd></dl>

<p>The record object when supported by WAPI. Otherwise, the value is
“None”.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The object is part of the base object.</p>
<p>The object cannot be updated.</p>
<p>object cannot be written.</p>
</section>
<section id="object-type">
<h3>object_type</h3>
<dl class="wapi attribute">
<dt id="db_objects.object_type">
object_type</dt>
<dd></dd></dl>

<p>The object type. This is undefined if the object is not supported.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The object_type is part of the base object.</p>
<p>The object_type cannot be updated.</p>
<p>object_type cannot be written.</p>
</section>
<section id="unique-id">
<h3>unique_id</h3>
<dl class="wapi attribute">
<dt id="db_objects.unique_id">
unique_id</dt>
<dd></dd></dl>

<p>The unique ID of the requested object.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The unique_id is part of the base object.</p>
<p>The unique_id cannot be updated.</p>
<p>unique_id cannot be written.</p>
</section>
</section>
<section id="search-only-fields">
<h2>Search-only Fields</h2>
<p>These fields are used only for searching. They are not actual members of the object and therefore the server does not return these fields with this name unless they are nested return fields.</p>
<section id="all-object-types-supported-in-version">
<h3>all_object_types_supported_in_version</h3>
<dl class="wapi attribute">
<dt id="db_objects.all_object_types_supported_in_version">
all_object_types_supported_in_version</dt>
<dd></dd></dl>

<p>You can use this search parameter to search for all objects supported
in the specified WAPI. You must specify only one of the following
search parameters: object_types, all_object_types_supported_in_version.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>2.13.7</p></li>
<li><p>2.5</p></li>
<li><p>2.7</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>all_object_types_supported_in_version is a search-only field.</p>
</section>
<section id="exclude-deleted">
<h3>exclude_deleted</h3>
<dl class="wapi attribute">
<dt id="db_objects.exclude_deleted">
exclude_deleted</dt>
<dd></dd></dl>

<p>Determines whether deleted objects must be excluded or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>exclude_deleted is a search-only field.</p>
</section>
<section id="object-types">
<h3>object_types</h3>
<dl class="wapi attribute">
<dt id="db_objects.object_types">
object_types</dt>
<dd></dd></dl>

<p>The object types to search for. You must specify only one
of the following search parameters: object_types,
all_object_types_supported_in_version.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>object_types is a search-only field.</p>
</section>
<section id="start-sequence-id">
<h3>start_sequence_id</h3>
<dl class="wapi attribute">
<dt id="db_objects.start_sequence_id">
start_sequence_id</dt>
<dd></dd></dl>

<p>The start sequence ID to search for.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>start_sequence_id is a search-only field.</p>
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
<tr class="row-even"><td><p>last_sequence_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>object</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>object_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>unique_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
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
<tr class="row-even"><td><p>all_object_types_supported_in_version</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>exclude_deleted</p></td>
<td><p>Bool</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>object_types</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>start_sequence_id</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
</section>
