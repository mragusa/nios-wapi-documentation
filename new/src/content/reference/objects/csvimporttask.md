---
layout: "layouts/object.njk"
title: "csvimporttask : CSV Import task object."
objectName: "csvimporttask"
objectTitle: "CSV Import task object"
description: "This object represents a CSV import task, if the task was created but not started by an import operation, it can be started by modifying it and assigning the value ‘START’ to the ‘action’ field."
sourcePath: "objects/csvimporttask.html"
permalink: "/reference/objects/csvimporttask/index.html"
---

<span id="module-csvimporttask"></span><span id="csvimporttask-csv-import-task-object"></span>

## Object reference

<p>References to csvimporttask are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of a csvimporttask object reference has the following
components:</p>
<blockquote><ul>
<li><p>The import id.</p></li>
</ul>
</blockquote>
<p>Example: csvimporttask/ZG5zLm5ldHdvcmtfdmlldyQxMTk:1</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/csvimporttask` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Permissions</p></li>
<li><p>Global search (searches via <a href="#legacy-link">the search object</a>)</p></li>
<li><p>Scheduling</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

This object has no required create fields documented in the source reference, or creation is not supported.

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`action`](#field-action) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>SAVE</p></li> <li><p>START</p></li> </ul> </dd> </dl> | Optional/conditional | No | Yes | No |
| [`admin_name`](#field-admin-name) | String. | Optional/conditional | Yes | No | No |
| [`end_time`](#field-end-time) | Timestamp. | Optional/conditional | Yes | No | No |
| [`file_name`](#field-file-name) | String. | Optional/conditional | Yes | No | No |
| [`file_size`](#field-file-size) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`import_id`](#field-import-id) | Unsigned integer. | Optional/conditional | Yes | No | Yes |
| [`lines_failed`](#field-lines-failed) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`lines_processed`](#field-lines-processed) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`lines_warning`](#field-lines-warning) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`on_error`](#field-on-error) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>CONTINUE</p></li> <li><p>STOP</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`operation`](#field-operation) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>CUSTOM</p></li> <li><p>DELETE</p></li> <li><p>INSERT</p></li> <li><p>REPLACE</p></li> <li><p>UPDATE</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`separator`](#field-separator) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>COMMA</p></li> <li><p>SEMICOLON</p></li> <li><p>SPACE</p></li> <li><p>TAB</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | No |
| [`start_time`](#field-start-time) | Timestamp. | Optional/conditional | Yes | No | No |
| [`status`](#field-status) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>COMPLETED</p></li> <li><p>FAILED</p></li> <li><p>PENDING</p></li> <li><p>RUNNING</p></li> <li><p>STOPPED</p></li> <li><p>TEST_COMPLETED</p></li> <li><p>TEST_FAILED</p></li> <li><p>TEST_RUNNING</p></li> <li><p>TEST_STOPPED</p></li> <li><p>UPLOADED</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | No |
| [`update_method`](#field-update-method) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>MERGE</p></li> <li><p>OVERRIDE</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-action">
<span id="action"></span><span id="csvimporttask-action"></span><span id="csvimporttask.action"></span>

<h3 id="field-action"><code>action</code></h3>

<p>The action to execute.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>SAVE</p></li> <li><p>START</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | No |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | START |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>START</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>action is not readable.</p></div>

#### action examples

<div class="field-examples" data-field-example="field-action">

Request body example:

```json
{
  "action": "<action>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-admin-name">
<span id="admin-name"></span><span id="csvimporttask-admin-name"></span><span id="csvimporttask.admin_name"></span>

<h3 id="field-admin-name"><code>admin_name</code></h3>

<p>The login name of the administrator.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The admin_name is part of the base object.</p>
<p>The admin_name cannot be updated.</p>
<p>admin_name cannot be written.</p></div>

#### admin_name examples

<div class="field-examples" data-field-example="field-admin-name">

Response field example:

```json
{
  "_ref": "csvimporttask/<object-reference>",
  "admin_name": "<admin_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-end-time">
<span id="end-time"></span><span id="csvimporttask-end-time"></span><span id="csvimporttask.end_time"></span>

<h3 id="field-end-time"><code>end_time</code></h3>

<p>The end time of this import operation.</p>

| Attribute | Value |
|---|---|
| Type | Timestamp. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The end_time is part of the base object.</p>
<p>The end_time cannot be updated.</p>
<p>end_time cannot be written.</p></div>

#### end_time examples

<div class="field-examples" data-field-example="field-end-time">

Response field example:

```json
{
  "_ref": "csvimporttask/<object-reference>",
  "end_time": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-file-name">
<span id="file-name"></span><span id="csvimporttask-file-name"></span><span id="csvimporttask.file_name"></span>

<h3 id="field-file-name"><code>file_name</code></h3>

<p>The name of the file used for the import operation.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The file_name is part of the base object.</p>
<p>The file_name cannot be updated.</p>
<p>file_name cannot be written.</p></div>

#### file_name examples

<div class="field-examples" data-field-example="field-file-name">

Response field example:

```json
{
  "_ref": "csvimporttask/<object-reference>",
  "file_name": "<file_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-file-size">
<span id="file-size"></span><span id="csvimporttask-file-size"></span><span id="csvimporttask.file_size"></span>

<h3 id="field-file-size"><code>file_size</code></h3>

<p>The size of the file used for the import operation.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The file_size is part of the base object.</p>
<p>The file_size cannot be updated.</p>
<p>file_size cannot be written.</p></div>

#### file_size examples

<div class="field-examples" data-field-example="field-file-size">

Response field example:

```json
{
  "_ref": "csvimporttask/<object-reference>",
  "file_size": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-import-id">
<span id="import-id"></span><span id="csvimporttask-import-id"></span><span id="csvimporttask.import_id"></span>

<h3 id="field-import-id"><code>import_id</code></h3>

<p>The ID of the current import task.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The import_id is part of the base object.</p>
<p>The import_id cannot be updated.</p>
<p>import_id cannot be written.</p></div>

#### import_id examples

<div class="field-examples" data-field-example="field-import-id">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/csvimporttask?import_id=%3Cimport_id%3E
```

Response field example:

```json
{
  "_ref": "csvimporttask/<object-reference>",
  "import_id": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-lines-failed">
<span id="lines-failed"></span><span id="csvimporttask-lines-failed"></span><span id="csvimporttask.lines_failed"></span>

<h3 id="field-lines-failed"><code>lines_failed</code></h3>

<p>The number of lines that encountered an error.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The lines_failed is part of the base object.</p>
<p>The lines_failed cannot be updated.</p>
<p>lines_failed cannot be written.</p></div>

#### lines_failed examples

<div class="field-examples" data-field-example="field-lines-failed">

Response field example:

```json
{
  "_ref": "csvimporttask/<object-reference>",
  "lines_failed": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-lines-processed">
<span id="lines-processed"></span><span id="csvimporttask-lines-processed"></span><span id="csvimporttask.lines_processed"></span>

<h3 id="field-lines-processed"><code>lines_processed</code></h3>

<p>The number of lines that have been processed.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The lines_processed is part of the base object.</p>
<p>The lines_processed cannot be updated.</p>
<p>lines_processed cannot be written.</p></div>

#### lines_processed examples

<div class="field-examples" data-field-example="field-lines-processed">

Response field example:

```json
{
  "_ref": "csvimporttask/<object-reference>",
  "lines_processed": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-lines-warning">
<span id="lines-warning"></span><span id="csvimporttask-lines-warning"></span><span id="csvimporttask.lines_warning"></span>

<h3 id="field-lines-warning"><code>lines_warning</code></h3>

<p>The number of lines that encountered a warning.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The lines_warning is part of the base object.</p>
<p>The lines_warning cannot be updated.</p>
<p>lines_warning cannot be written.</p></div>

#### lines_warning examples

<div class="field-examples" data-field-example="field-lines-warning">

Response field example:

```json
{
  "_ref": "csvimporttask/<object-reference>",
  "lines_warning": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-on-error">
<span id="on-error"></span><span id="csvimporttask-on-error"></span><span id="csvimporttask.on_error"></span>

<h3 id="field-on-error"><code>on_error</code></h3>

<p>The action to take when an error is encountered.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>CONTINUE</p></li> <li><p>STOP</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | STOP |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>STOP</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The on_error is part of the base object.</p></div>

#### on_error examples

<div class="field-examples" data-field-example="field-on-error">

Request body example:

```json
{
  "on_error": "<on_error>"
}
```

Response field example:

```json
{
  "_ref": "csvimporttask/<object-reference>",
  "on_error": "<on_error>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-operation">
<span id="operation"></span><span id="csvimporttask-operation"></span><span id="csvimporttask.operation"></span>

<h3 id="field-operation"><code>operation</code></h3>

<p>The operation to execute.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>CUSTOM</p></li> <li><p>DELETE</p></li> <li><p>INSERT</p></li> <li><p>REPLACE</p></li> <li><p>UPDATE</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | INSERT |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>INSERT</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The operation is part of the base object.</p></div>

#### operation examples

<div class="field-examples" data-field-example="field-operation">

Request body example:

```json
{
  "operation": "<operation>"
}
```

Response field example:

```json
{
  "_ref": "csvimporttask/<object-reference>",
  "operation": "<operation>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-separator">
<span id="separator"></span><span id="csvimporttask-separator"></span><span id="csvimporttask.separator"></span>

<h3 id="field-separator"><code>separator</code></h3>

<p>The separator to be used for the data in the CSV file.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>COMMA</p></li> <li><p>SEMICOLON</p></li> <li><p>SPACE</p></li> <li><p>TAB</p></li> </ul> </dd> </dl> |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The separator is part of the base object.</p>
<p>The separator cannot be updated.</p>
<p>separator cannot be written.</p></div>

#### separator examples

<div class="field-examples" data-field-example="field-separator">

Response field example:

```json
{
  "_ref": "csvimporttask/<object-reference>",
  "separator": "<separator>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-start-time">
<span id="start-time"></span><span id="csvimporttask-start-time"></span><span id="csvimporttask.start_time"></span>

<h3 id="field-start-time"><code>start_time</code></h3>

<p>The start time of the import operation.</p>

| Attribute | Value |
|---|---|
| Type | Timestamp. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The start_time is part of the base object.</p>
<p>The start_time cannot be updated.</p>
<p>start_time cannot be written.</p></div>

#### start_time examples

<div class="field-examples" data-field-example="field-start-time">

Response field example:

```json
{
  "_ref": "csvimporttask/<object-reference>",
  "start_time": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-status">
<span id="status"></span><span id="csvimporttask-status"></span><span id="csvimporttask.status"></span>

<h3 id="field-status"><code>status</code></h3>

<p>The status of the import operation</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>COMPLETED</p></li> <li><p>FAILED</p></li> <li><p>PENDING</p></li> <li><p>RUNNING</p></li> <li><p>STOPPED</p></li> <li><p>TEST_COMPLETED</p></li> <li><p>TEST_FAILED</p></li> <li><p>TEST_RUNNING</p></li> <li><p>TEST_STOPPED</p></li> <li><p>UPLOADED</p></li> </ul> </dd> </dl> |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The status is part of the base object.</p>
<p>The status cannot be updated.</p>
<p>status cannot be written.</p></div>

#### status examples

<div class="field-examples" data-field-example="field-status">

Response field example:

```json
{
  "_ref": "csvimporttask/<object-reference>",
  "status": "<status>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-update-method">
<span id="update-method"></span><span id="csvimporttask-update-method"></span><span id="csvimporttask.update_method"></span>

<h3 id="field-update-method"><code>update_method</code></h3>

<p>The update method to be used for the operation.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>MERGE</p></li> <li><p>OVERRIDE</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | OVERRIDE |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>OVERRIDE</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The update_method is part of the base object.</p></div>

#### update_method examples

<div class="field-examples" data-field-example="field-update-method">

Request body example:

```json
{
  "update_method": "2026-01-01T00:00:00Z"
}
```

Response field example:

```json
{
  "_ref": "csvimporttask/<object-reference>",
  "update_method": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<div class="callout info"><strong>Function calls:</strong> Call object functions with <code>POST</code> and the method-specific <code>_function</code> option. Supply documented input fields either as query arguments or in the request body, but not both. See the <a href="/getting-started/methods/#function-calls">function-call method guide</a> for the general request pattern; the function sections below remain the authoritative source for object-specific inputs, outputs, and restrictions.</div>

<section id="function-calls">
<h2>Function Calls</h2>
<section id="stop">
<a id="csvimporttask-stop"></a><h3>stop</h3>
<p>This function stops the current CSV import task.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
</section>

## Examples

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-69-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-69-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-69-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-69-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-69-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-69-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-69-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-69-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-69-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-69-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-69-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-69-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-69-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-69-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/csvimporttask?_return_fields=admin_name%2Cend_time%2Cfile_name%2Cfile_size&_max_results=25"
```

</div>
<div id="tabs-69-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-69-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Require connection settings at runtime instead of hard-coding credentials.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

# Search the collection endpoint and return a small field set.
response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/csvimporttask?_return_fields=admin_name%2Cend_time%2Cfile_name%2Cfile_size&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-69-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-69-python-tab" data-language="python">

```python
import os

from ibx_sdk.nios.gift import Gift

# Keep connection settings in the environment so credentials are not stored in
# the example. WAPI_HOST should be the Grid Manager hostname or IP address.
wapi = Gift(
    grid_mgr=os.environ["WAPI_HOST"],
    wapi_ver=os.environ.get("WAPI_VERSION", "2.13.7"),
    ssl_verify=os.environ.get("WAPI_CA_BUNDLE", True),
    timeout=30,
)
wapi.connect(username=os.environ["WAPI_USERNAME"], password=os.environ["WAPI_PASSWORD"])

# Query the object collection and request only fields used by this example.
response = wapi.get(
    "csvimporttask",
    params={"_return_fields": "admin_name,end_time,file_name,file_size", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-69-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-69-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/csvimporttask?_return_fields=admin_name%2Cend_time%2Cfile_name%2Cfile_size&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-69-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-69-go-tab" data-language="go">

```go
package main

import (
    "encoding/json"
    "fmt"
    "os"
    "strings"

    ibclient "github.com/infobloxopen/infoblox-go-client/v2"
)

type wapiObject struct {
    objectType   string
    returnFields []string
    eaSearch     ibclient.EASearch
    payload      map[string]interface{}
}

func newWAPIObject(objectType string, returnFields []string, payload map[string]interface{}) *wapiObject {
    return &wapiObject{objectType: objectType, returnFields: returnFields, payload: payload}
}

func (obj *wapiObject) ObjectType() string { return obj.objectType }
func (obj *wapiObject) ReturnFields() []string { return obj.returnFields }
func (obj *wapiObject) EaSearch() ibclient.EASearch { return obj.eaSearch }
func (obj *wapiObject) SetReturnFields(fields []string) { obj.returnFields = fields }
func (obj *wapiObject) MarshalJSON() ([]byte, error) { return json.Marshal(obj.payload) }

func envDefault(name, fallback string) string {
    if value := strings.TrimSpace(os.Getenv(name)); value != "" {
        return value
    }
    return fallback
}

func newConnector() (*ibclient.Connector, error) {
    hostConfig := ibclient.HostConfig{
        Scheme:  envDefault("WAPI_SCHEME", "https"),
        Host:    os.Getenv("WAPI_HOST"),
        Version: envDefault("WAPI_VERSION", "2.13.7"),
        Port:    envDefault("WAPI_PORT", "443"),
    }
    authConfig := ibclient.AuthConfig{
        Username: os.Getenv("WAPI_USERNAME"),
        Password: os.Getenv("WAPI_PASSWORD"),
    }
    transportConfig := ibclient.NewTransportConfig(envDefault("WAPI_SSL_VERIFY", "true"), 30, 10)
    return ibclient.NewConnector(hostConfig, authConfig, transportConfig, &ibclient.WapiRequestBuilder{}, &ibclient.WapiHttpRequestor{})
}

func main() {
    conn, err := newConnector()
    if err != nil {
        panic(err)
    }
    defer conn.Logout()

    object := newWAPIObject("csvimporttask", []string{"admin_name", "end_time", "file_name", "file_size"}, nil)
    query := ibclient.NewQueryParams(false, map[string]string{"_max_results": "25"})

    var result []map[string]interface{}
    err = conn.GetObject(object, "", query, &result)
    if err != nil {
        panic(err)
    }
    fmt.Printf("%+v\n", result)
}
```

</div>
<div id="tabs-69-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-69-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/csvimporttask", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "admin_name,end_time,file_name,file_size"), ("_max_results", "25")])
        .header("Accept", "application/json")
        .send()?
        .error_for_status()?;

    let body: Value = response.json()?;
    println!("{}", serde_json::to_string_pretty(&body)?);
    Ok(())
}
```

</div>
</div>

### Create example

This object is documented as not supporting create operations in the current WAPI reference.

### Update example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-70-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-70-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-70-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-70-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-70-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-70-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-70-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-70-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-70-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-70-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-70-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-70-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-70-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-70-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "action": "<action>",   "on_error": "<on_error>" }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-70-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-70-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "action": "<action>",   "on_error": "<on_error>" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-70-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-70-python-tab" data-language="python">

```python
import os

from ibx_sdk.nios.gift import Gift

# Keep connection settings in the environment so credentials are not stored in
# the example. WAPI_HOST should be the Grid Manager hostname or IP address.
wapi = Gift(
    grid_mgr=os.environ["WAPI_HOST"],
    wapi_ver=os.environ.get("WAPI_VERSION", "2.13.7"),
    ssl_verify=os.environ.get("WAPI_CA_BUNDLE", True),
    timeout=30,
)
wapi.connect(username=os.environ["WAPI_USERNAME"], password=os.environ["WAPI_PASSWORD"])

# PUT requires a concrete object reference, not an object collection URL.
# Set WAPI_OBJECT_REF to the _ref returned by a prior search.
payload = {
  "action": "<action>",
  "on_error": "<on_error>"
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-70-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-70-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "action": "<action>",
  "on_error": "<on_error>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-70-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-70-go-tab" data-language="go">

```go
package main

import (
    "encoding/json"
    "fmt"
    "os"
    "strings"

    ibclient "github.com/infobloxopen/infoblox-go-client/v2"
)

type wapiObject struct {
    objectType   string
    returnFields []string
    eaSearch     ibclient.EASearch
    payload      map[string]interface{}
}

func newWAPIObject(objectType string, returnFields []string, payload map[string]interface{}) *wapiObject {
    return &wapiObject{objectType: objectType, returnFields: returnFields, payload: payload}
}

func (obj *wapiObject) ObjectType() string { return obj.objectType }
func (obj *wapiObject) ReturnFields() []string { return obj.returnFields }
func (obj *wapiObject) EaSearch() ibclient.EASearch { return obj.eaSearch }
func (obj *wapiObject) SetReturnFields(fields []string) { obj.returnFields = fields }
func (obj *wapiObject) MarshalJSON() ([]byte, error) { return json.Marshal(obj.payload) }

func envDefault(name, fallback string) string {
    if value := strings.TrimSpace(os.Getenv(name)); value != "" {
        return value
    }
    return fallback
}

func newConnector() (*ibclient.Connector, error) {
    hostConfig := ibclient.HostConfig{
        Scheme:  envDefault("WAPI_SCHEME", "https"),
        Host:    os.Getenv("WAPI_HOST"),
        Version: envDefault("WAPI_VERSION", "2.13.7"),
        Port:    envDefault("WAPI_PORT", "443"),
    }
    authConfig := ibclient.AuthConfig{
        Username: os.Getenv("WAPI_USERNAME"),
        Password: os.Getenv("WAPI_PASSWORD"),
    }
    transportConfig := ibclient.NewTransportConfig(envDefault("WAPI_SSL_VERIFY", "true"), 30, 10)
    return ibclient.NewConnector(hostConfig, authConfig, transportConfig, &ibclient.WapiRequestBuilder{}, &ibclient.WapiHttpRequestor{})
}

func main() {
    conn, err := newConnector()
    if err != nil {
        panic(err)
    }
    defer conn.Logout()

    objectRef := envDefault("WAPI_OBJECT_REF", "<object-reference>")
    payloadJSON := `{
  "action": "<action>",
  "on_error": "<on_error>"
}`
    payload := map[string]interface{}{}
    if err := json.Unmarshal([]byte(payloadJSON), &payload); err != nil {
        panic(err)
    }

    ref, err := conn.UpdateObject(newWAPIObject("object-reference", nil, payload), objectRef)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-70-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-70-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/<object-reference>", host);
    let payload: Value = serde_json::from_str(r#"{
  "action": "<action>",
  "on_error": "<on_error>"
}"#)?;

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .put(url)
        .basic_auth(username, Some(password))
        .header("Accept", "application/json")
        .json(&payload)
        .send()?
        .error_for_status()?;

    let body: Value = response.json().unwrap_or_else(|_| json!({}));
    println!("{}", serde_json::to_string_pretty(&body)?);
    Ok(())
}
```

</div>
</div>

### Delete example

This object is documented as not supporting delete operations in the current WAPI reference.



## Usage guidance

### Success response

Successful collection GET requests return matching objects. Successful create, update, and delete operations commonly return an object reference string unless return-field options request an object.

```json
[
  {
    "_ref": "csvimporttask/<object-reference>",
    "admin_name": "<admin_name>"
  }
]
```

### Error guidance

| Status | Common Cause | Action |
|---|---|---|
| 400 | Invalid field, invalid search modifier, malformed JSON, or unsupported operation. | Check field names, required fields, and object restrictions. |
| 401 | Missing or incorrect credentials. | Verify authentication variables and account status. |
| 403 | User lacks permission for this object or operation. | Review WAPI user permissions. |
| 404 | Object reference was not found. | Search again and use the returned `_ref`. |
| 500 | Appliance-side failure. | Retry if safe and collect the returned error body for troubleshooting. |

### Pagination, filtering, and return fields

Use `_return_fields` to restrict fields, `_return_fields+` to add fields, `_max_results` to limit results, and `_paging=1&_return_as_object=1` for large result sets.

### Object reference handling

Object references are installation-specific. Search first, store the returned `_ref`, and use that value for read, update, or delete operations where those methods are documented above.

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
