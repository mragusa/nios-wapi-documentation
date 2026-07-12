---
layout: "layouts/object.njk"
title: "dhcpoptiondefinition : DHCP option definition object."
objectName: "dhcpoptiondefinition"
objectTitle: "DHCP option definition object"
description: "An option definition defines a DHCP option within a specific option space. A custom option can be defined in the predefined DHCP option space or in the user-defined vendor option space. To define an option, add the option definition to the required option space."
sourcePath: "objects/dhcpoptiondefinition.html"
permalink: "/reference/objects/dhcpoptiondefinition/index.html"
---

<span id="module-dhcpoptiondefinition"></span><span id="dhcpoptiondefinition-dhcp-option-definition-object"></span>

## Purpose

An option definition defines a DHCP option within a specific option space. A custom option can be defined in the predefined DHCP option space or in the user-defined vendor option space. To define an option, add the option definition to the required option space.

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/dhcpoptiondefinition` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/dhcpoptiondefinition` | Create operation against the object collection. Request body contains writable fields. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |
| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `code`
- `name`
- `type`

<span id="object-reference"></span>

## Object References

<p>References to dhcpoptiondefinition are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the dhcpoptiondefinition object reference has the
following components:</p>
<blockquote><ul>
<li><p>The name of the DHCP option definition object.</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>dhcpoptiondefinition/
ZG5zLm9wdGlvbl9kZWZpbml0aW9uJGluZm8uLmZhbHNlLjI1Mg:first</p>
</dd>
</dl>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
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
| [`code`](#field-code) | Unsigned integer. | Required | Yes | Yes | Yes |
| [`name`](#field-name) | String. | Required | Yes | Yes | Yes |
| [`space`](#field-space) | String. | Optional/conditional | Yes | Yes | Yes |
| [`type`](#field-type) | String. Valid values are: 16-bit signed integer 16-bit unsigned integer 32-bit signed integer 32-bit unsigned integer 64-bit unsigned integer 8-bit signed integer 8-bit unsigned integer 8-bit unsigned integer (1,2,4,8) array of 16-bit integer array of 16-bit unsigned integer array of 32-bit integer array of 32-bit unsigned integer array of 64-bit unsigned integer array of 8-bit integer array of 8-bit unsigned integer array of ip-address array of ip-address pair array of string binary boolean boolean array of ip-address boolean-text domain-list domain-name encapsulated ip-address string text | Required | Yes | Yes | Yes |

<section class="field-detail" aria-labelledby="field-code">
<span id="code"></span><span id="dhcpoptiondefinition-code"></span><span id="dhcpoptiondefinition.code"></span>

<h3 id="field-code"><code>code</code></h3>

<p>The code of a DHCP option definition object.
An option code number is used to identify the DHCP option.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The code is part of the base object.</p></div>

#### code Examples

<div class="field-examples" data-field-example="field-code">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/dhcpoptiondefinition?code=%3Ccode%3E
```

Request body example:

```json
{
  "code": 10
}
```

Response field example:

```json
{
  "_ref": "dhcpoptiondefinition/<object-reference>",
  "code": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="dhcpoptiondefinition-name"></span><span id="dhcpoptiondefinition.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The name of a DHCP option definition object.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The name is part of the base object.</p></div>

#### name Examples

<div class="field-examples" data-field-example="field-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/dhcpoptiondefinition?name=%3Cname%3E
```

Request body example:

```json
{
  "name": "<name>"
}
```

Response field example:

```json
{
  "_ref": "dhcpoptiondefinition/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-space">
<span id="space"></span><span id="dhcpoptiondefinition-space"></span><span id="dhcpoptiondefinition.space"></span>

<h3 id="field-space"><code>space</code></h3>

<p>The space of a DHCP option definition object.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | DHCP |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>DHCP</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### space Examples

<div class="field-examples" data-field-example="field-space">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/dhcpoptiondefinition?space=%3Cspace%3E
```

Request body example:

```json
{
  "space": "<space>"
}
```

Response field example:

```json
{
  "_ref": "dhcpoptiondefinition/<object-reference>",
  "space": "<space>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-type">
<span id="type"></span><span id="dhcpoptiondefinition-type"></span><span id="dhcpoptiondefinition.type"></span>

<h3 id="field-type"><code>type</code></h3>

<p>The data type of the Grid DHCP option.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: 16-bit signed integer 16-bit unsigned integer 32-bit signed integer 32-bit unsigned integer 64-bit unsigned integer 8-bit signed integer 8-bit unsigned integer 8-bit unsigned integer (1,2,4,8) array of 16-bit integer array of 16-bit unsigned integer array of 32-bit integer array of 32-bit unsigned integer array of 64-bit unsigned integer array of 8-bit integer array of 8-bit unsigned integer array of ip-address array of ip-address pair array of string binary boolean boolean array of ip-address boolean-text domain-list domain-name encapsulated ip-address string text |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The type is part of the base object.</p></div>

#### type Examples

<div class="field-examples" data-field-example="field-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/dhcpoptiondefinition?type=%3Ctype%3E
```

Request body example:

```json
{
  "type": true
}
```

Response field example:

```json
{
  "_ref": "dhcpoptiondefinition/<object-reference>",
  "type": true
}
```

</div>

</section>

## Examples

### Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-73-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-73-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-73-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-73-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-73-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-73-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-73-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-73-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-73-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-73-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dhcpoptiondefinition?_return_fields=code%2Cname%2Ctype&_max_results=25"
```

</div>
<div id="tabs-73-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-73-python-tab" data-language="python">

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/dhcpoptiondefinition"
params = {"_return_fields": "code,name,type", "_max_results": 25}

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
<div id="tabs-73-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-73-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dhcpoptiondefinition?_return_fields=code%2Cname%2Ctype&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-73-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-73-powershell-tab" data-language="powershell">

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/dhcpoptiondefinition?_return_fields=code%2Cname%2Ctype&_max_results=25"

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

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-74-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-74-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-74-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-74-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-74-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-74-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-74-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-74-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-74-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-74-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "code": "<code>",   "name": "<name>",   "type": "<type>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/dhcpoptiondefinition"
```

</div>
<div id="tabs-74-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-74-python-tab" data-language="python">

```python
import os
import requests

payload = {
  "code": "<code>",
  "name": "<name>",
  "type": "<type>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/dhcpoptiondefinition",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-74-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-74-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "code": "<code>",   "name": "<name>",   "type": "<type>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dhcpoptiondefinition"
```

</div>
<div id="tabs-74-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-74-powershell-tab" data-language="powershell">

```powershell
$Body = @'
{
  "code": "<code>",
  "name": "<name>",
  "type": "<type>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/dhcpoptiondefinition"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body
```

</div>
</div>

### Update Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-75-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-75-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-75-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-75-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-75-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-75-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-75-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-75-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-75-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-75-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "code": 10,   "name": "<name>" }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-75-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-75-python-tab" data-language="python">

```python
import os
import requests

payload = {
  "code": 10,
  "name": "<name>"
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
<div id="tabs-75-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-75-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "code": 10,   "name": "<name>" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-75-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-75-powershell-tab" data-language="powershell">

```powershell
$Body = @'
{
  "code": 10,
  "name": "<name>"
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
    "_ref": "dhcpoptiondefinition/<object-reference>",
    "code": 10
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

<h1>dhcpoptiondefinition : DHCP option definition object.</h1>
<p>An option definition defines a DHCP option within a specific option space.
A custom option can be defined in the predefined DHCP option space or
in the user-defined vendor option space. To define an option, add the
option definition to the required option space.</p>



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
<tr class="row-even"><td><p>code</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>space</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>type</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
