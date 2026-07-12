---
layout: "layouts/object.njk"
title: "discovery:diagnostictask : The discovery diagnostic task object."
objectName: "discovery:diagnostictask"
objectTitle: "The discovery diagnostic task object"
description: "The object provides information about the discovery diagnostic task."
sourcePath: "objects/discovery.diagnostictask.html"
permalink: "/reference/objects/discovery-diagnostictask/index.html"
---

<span id="module-discovery:diagnostictask"></span><span id="discovery-diagnostictask-the-discovery-diagnostic-task-object"></span>

## Purpose

The object provides information about the discovery diagnostic task.

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/discovery:diagnostictask` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

This object has no required create fields documented in the source reference, or creation is not supported.

<span id="object-reference"></span>

## Object References

<p>References to discovery:diagnostictask are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of a discovery diagnostic task object reference has
the following components:</p>
<blockquote><ul>
<li><p>IP address of the discovery diagnostic task</p></li>
<li><p>Name of the network view</p></li>
</ul>
</blockquote>
<p>Example: discovery:diagnostictask/ZG5zLmJpbmRfY25h:12.0.30.4/default</p>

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
| [`community_string`](#field-community-string) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`debug_snmp`](#field-debug-snmp) | Bool. | Optional/conditional | Yes | Yes | No |
| [`force_test`](#field-force-test) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ip_address`](#field-ip-address) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`network_view`](#field-network-view) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`start_time`](#field-start-time) | Timestamp. | Optional/conditional | Yes | Yes | No |
| [`task_id`](#field-task-id) | String. | Optional/conditional | Yes | Yes | Yes |

<section class="field-detail" aria-labelledby="field-community-string">
<span id="community-string"></span><span id="discovery-diagnostictask-community-string"></span><span id="discovery:diagnostictask.community_string"></span>

<h3 id="field-community-string"><code>community_string</code></h3>

<p>The SNMP community string of the discovery diagnostic task.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### community_string Examples

<div class="field-examples" data-field-example="field-community-string">

Response field example:

```json
{
  "_ref": "discovery:diagnostictask/<object-reference>",
  "community_string": "<community_string>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-debug-snmp">
<span id="debug-snmp"></span><span id="discovery-diagnostictask-debug-snmp"></span><span id="discovery:diagnostictask.debug_snmp"></span>

<h3 id="field-debug-snmp"><code>debug_snmp</code></h3>

<p>The SNMP debug flag of the discovery diagnostic task.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### debug_snmp Examples

<div class="field-examples" data-field-example="field-debug-snmp">

Response field example:

```json
{
  "_ref": "discovery:diagnostictask/<object-reference>",
  "debug_snmp": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-force-test">
<span id="force-test"></span><span id="discovery-diagnostictask-force-test"></span><span id="discovery:diagnostictask.force_test"></span>

<h3 id="field-force-test"><code>force_test</code></h3>

<p>The force test flag of the discovery diagnostic task.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### force_test Examples

<div class="field-examples" data-field-example="field-force-test">

Response field example:

```json
{
  "_ref": "discovery:diagnostictask/<object-reference>",
  "force_test": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ip-address">
<span id="ip-address"></span><span id="discovery-diagnostictask-ip-address"></span><span id="discovery:diagnostictask.ip_address"></span>

<h3 id="field-ip-address"><code>ip_address</code></h3>

<p>The IP address of the discovery diagnostic task.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The ip_address is part of the base object.</p></div>

#### ip_address Examples

<div class="field-examples" data-field-example="field-ip-address">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/discovery:diagnostictask?ip_address=%3Cip_address%3E
```

Response field example:

```json
{
  "_ref": "discovery:diagnostictask/<object-reference>",
  "ip_address": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-network-view">
<span id="network-view"></span><span id="discovery-diagnostictask-network-view"></span><span id="discovery:diagnostictask.network_view"></span>

<h3 id="field-network-view"><code>network_view</code></h3>

<p>The network view name of the discovery diagnostic task.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The network_view is part of the base object.</p></div>

#### network_view Examples

<div class="field-examples" data-field-example="field-network-view">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/discovery:diagnostictask?network_view=%3Cnetwork_view%3E
```

Response field example:

```json
{
  "_ref": "discovery:diagnostictask/<object-reference>",
  "network_view": "<network_view>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-start-time">
<span id="start-time"></span><span id="discovery-diagnostictask-start-time"></span><span id="discovery:diagnostictask.start_time"></span>

<h3 id="field-start-time"><code>start_time</code></h3>

<p>The time when the discovery diagnostic task was started.</p>

| Attribute | Value |
|---|---|
| Type | Timestamp. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### start_time Examples

<div class="field-examples" data-field-example="field-start-time">

Response field example:

```json
{
  "_ref": "discovery:diagnostictask/<object-reference>",
  "start_time": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-task-id">
<span id="task-id"></span><span id="discovery-diagnostictask-task-id"></span><span id="discovery:diagnostictask.task_id"></span>

<h3 id="field-task-id"><code>task_id</code></h3>

<p>The ID of the discovery diagnostic task.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The task_id is part of the base object.</p></div>

#### task_id Examples

<div class="field-examples" data-field-example="field-task-id">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/discovery:diagnostictask?task_id=%3Ctask_id%3E
```

Response field example:

```json
{
  "_ref": "discovery:diagnostictask/<object-reference>",
  "task_id": "<task_id>"
}
```

</div>

</section>

## Examples

### Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-89-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-89-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-89-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-89-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-89-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-89-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-89-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-89-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-89-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-89-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/discovery:diagnostictask?_return_fields=ip_address%2Cnetwork_view%2Ctask_id&_max_results=25"
```

</div>
<div id="tabs-89-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-89-python-tab" data-language="python">

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/discovery:diagnostictask"
params = {"_return_fields": "ip_address,network_view,task_id", "_max_results": 25}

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
<div id="tabs-89-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-89-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/discovery:diagnostictask?_return_fields=ip_address%2Cnetwork_view%2Ctask_id&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-89-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-89-powershell-tab" data-language="powershell">

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/discovery:diagnostictask?_return_fields=ip_address%2Cnetwork_view%2Ctask_id&_max_results=25"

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
    "_ref": "discovery:diagnostictask/<object-reference>",
    "community_string": "<community_string>"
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

<h1>discovery:diagnostictask : The discovery diagnostic task object.</h1>
<p>The object provides information about the discovery diagnostic task.</p>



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
<tr class="row-even"><td><p>community_string</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>debug_snmp</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>force_test</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ip_address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>network_view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>start_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>task_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
