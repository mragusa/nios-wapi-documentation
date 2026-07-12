---
layout: "layouts/object.njk"
title: "grid:cloudapi : Grid Cloud API object."
objectName: "grid:cloudapi"
objectTitle: "Grid Cloud API object"
description: "This object represents the Cloud Grid."
sourcePath: "objects/grid.cloudapi.html"
permalink: "/reference/objects/grid-cloudapi/index.html"
---

<span id="module-grid:cloudapi"></span><span id="grid-cloudapi-grid-cloud-api-object"></span>

## Purpose

This object represents the Cloud Grid.

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/grid:cloudapi` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

This object has no required create fields documented in the source reference, or creation is not supported.

<span id="object-reference"></span>

## Object References

<p>References to grid:cloudapi are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of a Grid Cloud API object reference has the following
components:</p>
<blockquote><ul>
<li><p>The ‘grid’ string</p></li>
</ul>
</blockquote>
<p>Example: grid:cloudapi/ZGldHdvcmtfdmlldyQxMTk:grid</p>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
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
| [`allow_api_admins`](#field-allow-api-admins) | String. Valid values are: ALL LIST NONE | Optional/conditional | Yes | Yes | No |
| [`allowed_api_admins`](#field-allowed-api-admins) | A/An Cloud user struct array. | Optional/conditional | Yes | Yes | No |
| [`enable_recycle_bin`](#field-enable-recycle-bin) | Bool. | Optional/conditional | Yes | Yes | No |
| [`gateway_config`](#field-gateway-config) | A/An Gateway config struct. | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-allow-api-admins">
<span id="allow-api-admins"></span><span id="grid-cloudapi-allow-api-admins"></span><span id="grid:cloudapi.allow_api_admins"></span>

<h3 id="field-allow-api-admins"><code>allow_api_admins</code></h3>

<p>Defines administrators who can perform cloud API requests on the Grid
Master. The valid value is NONE (no administrator), ALL (all
administrators), or LIST (administrators on the ACL).</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: ALL LIST NONE |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The allow_api_admins is part of the base object.</p></div>

#### allow_api_admins Examples

<div class="field-examples" data-field-example="field-allow-api-admins">

Request body example:

```json
{
  "allow_api_admins": ["<allow_api_admins>"]
}
```

Response field example:

```json
{
  "_ref": "grid:cloudapi/<object-reference>",
  "allow_api_admins": ["<allow_api_admins>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-allowed-api-admins">
<span id="allowed-api-admins"></span><span id="grid-cloudapi-allowed-api-admins"></span><span id="grid:cloudapi.allowed_api_admins"></span>

<h3 id="field-allowed-api-admins"><code>allowed_api_admins</code></h3>

<p>The list of administrators who can perform cloud API requests on the
Cloud Platform Appliance.</p>

| Attribute | Value |
|---|---|
| Type | A/An Cloud user struct array. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The allowed_api_admins is part of the base object.</p></div>

#### allowed_api_admins Examples

<div class="field-examples" data-field-example="field-allowed-api-admins">

Request body example:

```json
{
  "allowed_api_admins": ["<allowed_api_admins>"]
}
```

Response field example:

```json
{
  "_ref": "grid:cloudapi/<object-reference>",
  "allowed_api_admins": ["<allowed_api_admins>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-recycle-bin">
<span id="enable-recycle-bin"></span><span id="grid-cloudapi-enable-recycle-bin"></span><span id="grid:cloudapi.enable_recycle_bin"></span>

<h3 id="field-enable-recycle-bin"><code>enable_recycle_bin</code></h3>

<p>Determines whether the recycle bin for deleted cloud objects is enabled
or not on the Grid Master.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>The enable_recycle_bin is part of the base object.</p></div>

#### enable_recycle_bin Examples

<div class="field-examples" data-field-example="field-enable-recycle-bin">

Request body example:

```json
{
  "enable_recycle_bin": true
}
```

Response field example:

```json
{
  "_ref": "grid:cloudapi/<object-reference>",
  "enable_recycle_bin": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-gateway-config">
<span id="gateway-config"></span><span id="grid-cloudapi-gateway-config"></span><span id="grid:cloudapi.gateway_config"></span>

<h3 id="field-gateway-config"><code>gateway_config</code></h3>

<p>Structure containing all the information related to Gateway
configuration for the Grid Master</p>

| Attribute | Value |
|---|---|
| Type | A/An Gateway config struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### gateway_config Examples

<div class="field-examples" data-field-example="field-gateway-config">

Request body example:

```json
{
  "gateway_config": {"value":"<gateway_config>"}
}
```

Response field example:

```json
{
  "_ref": "grid:cloudapi/<object-reference>",
  "gateway_config": {"value":"<gateway_config>"}
}
```

</div>

</section>

## Examples

### Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-206-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-206-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-206-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-206-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-206-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-206-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-206-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-206-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-206-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-206-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:cloudapi?_return_fields=allow_api_admins%2Callowed_api_admins%2Cenable_recycle_bin&_max_results=25"
```

</div>
<div id="tabs-206-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-206-python-tab" data-language="python">

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/grid:cloudapi"
params = {"_return_fields": "allow_api_admins,allowed_api_admins,enable_recycle_bin", "_max_results": 25}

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
<div id="tabs-206-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-206-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:cloudapi?_return_fields=allow_api_admins%2Callowed_api_admins%2Cenable_recycle_bin&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-206-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-206-powershell-tab" data-language="powershell">

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/grid:cloudapi?_return_fields=allow_api_admins%2Callowed_api_admins%2Cenable_recycle_bin&_max_results=25"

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

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-207-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-207-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-207-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-207-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-207-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-207-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-207-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-207-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-207-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-207-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "allow_api_admins": ["<allow_api_admins>"],   "allowed_api_admins": ["<allowed_api_admins>"] }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-207-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-207-python-tab" data-language="python">

```python
import os
import requests

payload = {
  "allow_api_admins": ["<allow_api_admins>"],
  "allowed_api_admins": ["<allowed_api_admins>"]
}

response = requests.put(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/<object-reference>",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-207-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-207-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "allow_api_admins": ["<allow_api_admins>"],   "allowed_api_admins": ["<allowed_api_admins>"] }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-207-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-207-powershell-tab" data-language="powershell">

```powershell
$Body = @'
{
  "allow_api_admins": ["<allow_api_admins>"],
  "allowed_api_admins": ["<allowed_api_admins>"]
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body
```

</div>
</div>



## Success Response

Successful collection GET requests return matching objects. Successful create, update, and delete operations commonly return an object reference string unless return-field options request an object.

```json
[
  {
    "_ref": "grid:cloudapi/<object-reference>",
    "allow_api_admins": ["<allow_api_admins>"]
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

<h1>grid:cloudapi : Grid Cloud API object.</h1>
<p>This object represents the Cloud Grid.</p>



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
<tr class="row-even"><td><p>allow_api_admins</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>allowed_api_admins</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_recycle_bin</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>gateway_config</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
