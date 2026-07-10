---
layout: "layouts/object.njk"
title: "csvimporttask : CSV Import task object."
objectName: "csvimporttask"
objectTitle: "CSV Import task object"
description: "This object represents a CSV import task, if the task was created but not started by an import operation, it can be started by modifying it and assigning the value ‘START’ to the ‘action’ field."
sourcePath: "current/10.113.21.71/wapidoc/objects/csvimporttask.html"
permalink: "/reference/objects/csvimporttask/index.html"
---

## Purpose

This object represents a CSV import task, if the task was created but not started by an import operation, it can be started by modifying it and assigning the value ‘START’ to the ‘action’ field.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/csvimporttask` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/csvimporttask` | Not supported for this object. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Not supported for this object. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

This object has no required create fields documented in the source reference, or creation is not supported.

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-40-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-40-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-40-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-40-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-40-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-40-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-40-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-40-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-40-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-40-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/csvimporttask?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-40-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-40-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/csvimporttask"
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
<div id="tabs-40-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-40-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/csvimporttask?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-40-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-40-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/csvimporttask?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "csvimporttask/<object-reference>",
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

<section id="csvimporttask-csv-import-task-object">

<p>This object represents a CSV import task, if the task was created
but not started by an import operation, it can be started by modifying
it and assigning the value ‘START’ to the ‘action’ field.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to csvimporttask are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a csvimporttask object reference has the following
components:</p>
<blockquote><ul>
<li><p>The import id.</p></li>
</ul>
</blockquote>
<p>Example: csvimporttask/ZG5zLm5ldHdvcmtfdmlldyQxMTk:1</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Permissions</p></li>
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
<p>The basic version of the object contains the field(s): <strong>admin_name, end_time, file_name, file_size, import_id, lines_failed, lines_processed, lines_warning, on_error, operation, separator, start_time, status, update_method</strong>.</p>
<section id="action">
<h3>action</h3>
<dl class="wapi attribute">
<dt id="csvimporttask.action">
action</dt>
<dd></dd></dl>

<p>The action to execute.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>SAVE</p></li>
<li><p>START</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>START</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>action is not readable.</p>
</section>
<section id="admin-name">
<h3>admin_name</h3>
<dl class="wapi attribute">
<dt id="csvimporttask.admin_name">
admin_name</dt>
<dd></dd></dl>

<p>The login name of the administrator.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The admin_name is part of the base object.</p>
<p>The admin_name cannot be updated.</p>
<p>admin_name cannot be written.</p>
</section>
<section id="end-time">
<h3>end_time</h3>
<dl class="wapi attribute">
<dt id="csvimporttask.end_time">
end_time</dt>
<dd></dd></dl>

<p>The end time of this import operation.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The end_time is part of the base object.</p>
<p>The end_time cannot be updated.</p>
<p>end_time cannot be written.</p>
</section>
<section id="file-name">
<h3>file_name</h3>
<dl class="wapi attribute">
<dt id="csvimporttask.file_name">
file_name</dt>
<dd></dd></dl>

<p>The name of the file used for the import operation.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The file_name is part of the base object.</p>
<p>The file_name cannot be updated.</p>
<p>file_name cannot be written.</p>
</section>
<section id="file-size">
<h3>file_size</h3>
<dl class="wapi attribute">
<dt id="csvimporttask.file_size">
file_size</dt>
<dd></dd></dl>

<p>The size of the file used for the import operation.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The file_size is part of the base object.</p>
<p>The file_size cannot be updated.</p>
<p>file_size cannot be written.</p>
</section>
<section id="import-id">
<h3>import_id</h3>
<dl class="wapi attribute">
<dt id="csvimporttask.import_id">
import_id</dt>
<dd></dd></dl>

<p>The ID of the current import task.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The import_id is part of the base object.</p>
<p>The import_id cannot be updated.</p>
<p>import_id cannot be written.</p>
</section>
<section id="lines-failed">
<h3>lines_failed</h3>
<dl class="wapi attribute">
<dt id="csvimporttask.lines_failed">
lines_failed</dt>
<dd></dd></dl>

<p>The number of lines that encountered an error.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The lines_failed is part of the base object.</p>
<p>The lines_failed cannot be updated.</p>
<p>lines_failed cannot be written.</p>
</section>
<section id="lines-processed">
<h3>lines_processed</h3>
<dl class="wapi attribute">
<dt id="csvimporttask.lines_processed">
lines_processed</dt>
<dd></dd></dl>

<p>The number of lines that have been processed.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The lines_processed is part of the base object.</p>
<p>The lines_processed cannot be updated.</p>
<p>lines_processed cannot be written.</p>
</section>
<section id="lines-warning">
<h3>lines_warning</h3>
<dl class="wapi attribute">
<dt id="csvimporttask.lines_warning">
lines_warning</dt>
<dd></dd></dl>

<p>The number of lines that encountered a warning.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The lines_warning is part of the base object.</p>
<p>The lines_warning cannot be updated.</p>
<p>lines_warning cannot be written.</p>
</section>
<section id="on-error">
<h3>on_error</h3>
<dl class="wapi attribute">
<dt id="csvimporttask.on_error">
on_error</dt>
<dd></dd></dl>

<p>The action to take when an error is encountered.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>CONTINUE</p></li>
<li><p>STOP</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>STOP</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The on_error is part of the base object.</p>
</section>
<section id="operation">
<h3>operation</h3>
<dl class="wapi attribute">
<dt id="csvimporttask.operation">
operation</dt>
<dd></dd></dl>

<p>The operation to execute.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>CUSTOM</p></li>
<li><p>DELETE</p></li>
<li><p>INSERT</p></li>
<li><p>REPLACE</p></li>
<li><p>UPDATE</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>INSERT</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The operation is part of the base object.</p>
</section>
<section id="separator">
<h3>separator</h3>
<dl class="wapi attribute">
<dt id="csvimporttask.separator">
separator</dt>
<dd></dd></dl>

<p>The separator to be used for the data in the CSV file.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>COMMA</p></li>
<li><p>SEMICOLON</p></li>
<li><p>SPACE</p></li>
<li><p>TAB</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The separator is part of the base object.</p>
<p>The separator cannot be updated.</p>
<p>separator cannot be written.</p>
</section>
<section id="start-time">
<h3>start_time</h3>
<dl class="wapi attribute">
<dt id="csvimporttask.start_time">
start_time</dt>
<dd></dd></dl>

<p>The start time of the import operation.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The start_time is part of the base object.</p>
<p>The start_time cannot be updated.</p>
<p>start_time cannot be written.</p>
</section>
<section id="status">
<h3>status</h3>
<dl class="wapi attribute">
<dt id="csvimporttask.status">
status</dt>
<dd></dd></dl>

<p>The status of the import operation</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>COMPLETED</p></li>
<li><p>FAILED</p></li>
<li><p>PENDING</p></li>
<li><p>RUNNING</p></li>
<li><p>STOPPED</p></li>
<li><p>TEST_COMPLETED</p></li>
<li><p>TEST_FAILED</p></li>
<li><p>TEST_RUNNING</p></li>
<li><p>TEST_STOPPED</p></li>
<li><p>UPLOADED</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The status is part of the base object.</p>
<p>The status cannot be updated.</p>
<p>status cannot be written.</p>
</section>
<section id="update-method">
<h3>update_method</h3>
<dl class="wapi attribute">
<dt id="csvimporttask.update_method">
update_method</dt>
<dd></dd></dl>

<p>The update method to be used for the operation.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>MERGE</p></li>
<li><p>OVERRIDE</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>OVERRIDE</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The update_method is part of the base object.</p>
</section>
</section>
<section id="function-calls">
<h2>Function Calls</h2>
<section id="stop">
<h3>stop</h3>
<p>This function stops the current CSV import task.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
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
<tr class="row-even"><td><p>action</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>admin_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>end_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>file_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>file_size</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>import_id</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>lines_failed</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>lines_processed</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>lines_warning</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>on_error</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>operation</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>separator</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>start_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>update_method</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
</section>
