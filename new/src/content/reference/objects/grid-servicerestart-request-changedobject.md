---
layout: "layouts/object.njk"
title: "grid:servicerestart:request:changedobject : Grid service restart request changed object."
objectName: "grid:servicerestart:request:changedobject"
objectTitle: "Grid service restart request changed object"
description: "The Grid service restart request changed object provides information about changes that are waiting for the restart."
sourcePath: "objects/grid.servicerestart.request.changedobject.html"
permalink: "/reference/objects/grid-servicerestart-request-changedobject/index.html"
---

<span id="module-grid:servicerestart:request:changedobject"></span><span id="grid-servicerestart-request-changedobject-grid-service-restart-request-changed-object"></span>

## Purpose

The Grid service restart request changed object provides information about changes that are waiting for the restart.

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/grid:servicerestart:request:changedobject` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

This object has no required create fields documented in the source reference, or creation is not supported.

<span id="object-reference"></span>

## Object References

<p>References to grid:servicerestart:request:changedobject are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of a Grid service restart request changed object
reference has the following components:</p>
<blockquote><ul>
<li><p>The ‘changedobject’ string</p></li>
</ul>
</blockquote>
<p>Example: grid:servicerestart:request:changedobject/ZGldHdsvcmxMTk:changedobject</p>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Modify (update)</p></li>
<li><p>Global search (searches via <a href="#legacy-link">the search object</a>)</p></li>
<li><p>Scheduling</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

<span id="search-only-fields"></span><span id="delete-arguments"></span><span id="delete-arguments-list"></span>

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only and search-only distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`action`](#field-action) | String. Valid values are: CALLED CREATED DELETED LOGIN_ALLOWED LOGIN_DENIED LOGOUT MESSAGE MODIFIED | Optional/conditional | Yes | No | No |
| [`changed_properties`](#field-changed-properties) | String array. | Optional/conditional | Yes | No | No |
| [`changed_time`](#field-changed-time) | Timestamp. | Optional/conditional | Yes | No | No |
| [`object_name`](#field-object-name) | String. | Optional/conditional | Yes | No | No |
| [`object_type`](#field-object-type) | String. | Optional/conditional | Yes | No | No |
| [`user_name`](#field-user-name) | String. | Optional/conditional | Yes | No | Yes |
| [`service`](#field-service) | String. Valid values are: ALL DHCP DNS | Search-only | No | No | Yes |
| [`source`](#field-source) | String. This field supports nested return fields as described here . | Search-only | No | No | Yes |

<section class="field-detail" aria-labelledby="field-action">
<span id="action"></span><span id="grid-servicerestart-request-changedobject-action"></span><span id="grid:servicerestart:request:changedobject.action"></span>

<h3 id="field-action"><code>action</code></h3>

<p>The operation on the changed object.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: CALLED CREATED DELETED LOGIN_ALLOWED LOGIN_DENIED LOGOUT MESSAGE MODIFIED |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The action is part of the base object.</p>
<p>The action cannot be updated.</p>
<p>action cannot be written.</p></div>

#### action Examples

<div class="field-examples" data-field-example="field-action">

Response field example:

```json
{
  "_ref": "grid:servicerestart:request:changedobject/<object-reference>",
  "action": "<action>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-changed-properties">
<span id="changed-properties"></span><span id="grid-servicerestart-request-changedobject-changed-properties"></span><span id="grid:servicerestart:request:changedobject.changed_properties"></span>

<h3 id="field-changed-properties"><code>changed_properties</code></h3>

<p>The list of changed properties in the object.</p>

| Attribute | Value |
|---|---|
| Type | String array. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The changed_properties is part of the base object.</p>
<p>The changed_properties cannot be updated.</p>
<p>changed_properties cannot be written.</p></div>

#### changed_properties Examples

<div class="field-examples" data-field-example="field-changed-properties">

Response field example:

```json
{
  "_ref": "grid:servicerestart:request:changedobject/<object-reference>",
  "changed_properties": ["<changed_properties>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-changed-time">
<span id="changed-time"></span><span id="grid-servicerestart-request-changedobject-changed-time"></span><span id="grid:servicerestart:request:changedobject.changed_time"></span>

<h3 id="field-changed-time"><code>changed_time</code></h3>

<p>The time when the object was changed.</p>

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

<p>The changed_time is part of the base object.</p>
<p>The changed_time cannot be updated.</p>
<p>changed_time cannot be written.</p></div>

#### changed_time Examples

<div class="field-examples" data-field-example="field-changed-time">

Response field example:

```json
{
  "_ref": "grid:servicerestart:request:changedobject/<object-reference>",
  "changed_time": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-object-name">
<span id="object-name"></span><span id="grid-servicerestart-request-changedobject-object-name"></span><span id="grid:servicerestart:request:changedobject.object_name"></span>

<h3 id="field-object-name"><code>object_name</code></h3>

<p>The name of the changed object.</p>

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

<p>The object_name is part of the base object.</p>
<p>The object_name cannot be updated.</p>
<p>object_name cannot be written.</p></div>

#### object_name Examples

<div class="field-examples" data-field-example="field-object-name">

Response field example:

```json
{
  "_ref": "grid:servicerestart:request:changedobject/<object-reference>",
  "object_name": "<object_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-object-type">
<span id="object-type"></span><span id="grid-servicerestart-request-changedobject-object-type"></span><span id="grid:servicerestart:request:changedobject.object_type"></span>

<h3 id="field-object-type"><code>object_type</code></h3>

<p>The type of the changed object. This is undefined if the
object is not supported.</p>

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

<p>The object_type is part of the base object.</p>
<p>The object_type cannot be updated.</p>
<p>object_type cannot be written.</p></div>

#### object_type Examples

<div class="field-examples" data-field-example="field-object-type">

Response field example:

```json
{
  "_ref": "grid:servicerestart:request:changedobject/<object-reference>",
  "object_type": "<object_type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-user-name">
<span id="user-name"></span><span id="grid-servicerestart-request-changedobject-user-name"></span><span id="grid:servicerestart:request:changedobject.user_name"></span>

<h3 id="field-user-name"><code>user_name</code></h3>

<p>The name of the user who changed the object properties.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The user_name is part of the base object.</p>
<p>The user_name cannot be updated.</p>
<p>user_name cannot be written.</p></div>

#### user_name Examples

<div class="field-examples" data-field-example="field-user-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/grid:servicerestart:request:changedobject?user_name=%3Cuser_name%3E
```

Response field example:

```json
{
  "_ref": "grid:servicerestart:request:changedobject/<object-reference>",
  "user_name": "<user_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-service">
<span id="service"></span><span id="grid-servicerestart-request-changedobject-service"></span><span id="grid:servicerestart:request:changedobject.service"></span>

<h3 id="field-service"><code>service</code></h3>

<p>The service that is waiting for restart.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: ALL DHCP DNS |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>service is a search-only field.</p></div>

#### service Examples

<div class="field-examples" data-field-example="field-service">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/grid:servicerestart:request:changedobject?service=%3Cservice%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-source">
<span id="source"></span><span id="grid-servicerestart-request-changedobject-source"></span><span id="grid:servicerestart:request:changedobject.source"></span>

<h3 id="field-source"><code>source</code></h3>

<p>The ref to source object (grid:servicerestart:group or member)
of the changes.</p>

| Attribute | Value |
|---|---|
| Type | String. This field supports nested return fields as described here . |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>source is a search-only field.</p></div>

#### source Examples

<div class="field-examples" data-field-example="field-source">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/grid:servicerestart:request:changedobject?source=%3Csource%3E
```

</div>

</section>

## Examples

### Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-230-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-230-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-230-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-230-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-230-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-230-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-230-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-230-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-230-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-230-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:servicerestart:request:changedobject?_return_fields=action%2Cchanged_properties%2Cchanged_time%2Cobject_name&_max_results=25"
```

</div>
<div id="tabs-230-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-230-python-tab" data-language="python">

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/grid:servicerestart:request:changedobject"
params = {"_return_fields": "action,changed_properties,changed_time,object_name", "_max_results": 25}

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
<div id="tabs-230-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-230-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:servicerestart:request:changedobject?_return_fields=action%2Cchanged_properties%2Cchanged_time%2Cobject_name&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-230-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-230-powershell-tab" data-language="powershell">

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/grid:servicerestart:request:changedobject?_return_fields=action%2Cchanged_properties%2Cchanged_time%2Cobject_name&_max_results=25"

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

### Create Example

This object is documented as not supporting create operations in the current WAPI reference.

### Update Example

This object is documented as not supporting update operations in the current WAPI reference.



## Success Response

Successful collection GET requests return matching objects. Successful create, update, and delete operations commonly return an object reference string unless return-field options request an object.

```json
[
  {
    "_ref": "grid:servicerestart:request:changedobject/<object-reference>",
    "action": "<action>"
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

Object references are installation-specific. Search first, store the returned `_ref`, and use that value for read, update, or delete operations where those methods are documented above.

## Additional Object-Specific Notes

<h1>grid:servicerestart:request:changedobject : Grid service restart request changed object.</h1>
<p>The Grid service restart request changed object provides information
about changes that are waiting for the restart.</p>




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
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>changed_properties</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>changed_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>object_name</p></td>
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
<tr class="row-odd"><td><p>user_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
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
<tr class="row-even"><td><p>service</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>source</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
