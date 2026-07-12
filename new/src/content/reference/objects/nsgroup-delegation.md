---
layout: "layouts/object.njk"
title: "nsgroup:delegation : NS group delegation object."
objectName: "nsgroup:delegation"
objectTitle: "NS group delegation object"
description: "The NS group delegation object provides delegation servers configuration for delegated zones. When you configure a name server group, you can now create a set of external name servers as a delegation name server group and assign it to delegated zones. Specifying a single delegation name server group instead of configuring multiple name servers individually for each delegated zones can significantly reduce configuration efforts."
sourcePath: "objects/nsgroup.delegation.html"
permalink: "/reference/objects/nsgroup-delegation/index.html"
---

<span id="module-nsgroup:delegation"></span><span id="nsgroup-delegation-ns-group-delegation-object"></span>

## Purpose

The NS group delegation object provides delegation servers configuration for delegated zones. When you configure a name server group, you can now create a set of external name servers as a delegation name server group and assign it to delegated zones. Specifying a single delegation name server group instead of configuring multiple name servers individually for each delegated zones can significantly reduce configuration efforts.

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/nsgroup:delegation` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/nsgroup:delegation` | Create operation against the object collection. Request body contains writable fields. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |
| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `delegate_to`
- `name`

<span id="object-reference"></span>

## Object References

<p>References to nsgroup:delegation are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the nsgroup:delegation object
reference has the following components:</p>
<blockquote><ul>
<li><p>Name of the delegated NS group.</p></li>
</ul>
</blockquote>
<p>Example: nsgroup:delegation/ZG5zLm5zX2dyb3VwJHRlc3Ruc2dlcw:testnsges</p>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Scheduling</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

<span id="search-only-fields"></span><span id="delete-arguments"></span><span id="delete-arguments-list"></span>

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only and search-only distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`comment`](#field-comment) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`delegate_to`](#field-delegate-to) | A/An External Server struct array. | Required | Yes | Yes | No |
| [`extattrs`](#field-extattrs) | Extensible attributes. This field allows +/- to be specified as part of the field name when updating the object, see the following information . | Optional/conditional | Yes | Yes | Yes |
| [`name`](#field-name) | String. | Required | Yes | Yes | Yes |

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="nsgroup-delegation-comment"></span><span id="nsgroup:delegation.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>The comment for the delegated NS group.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>



#### comment Examples

<div class="field-examples" data-field-example="field-comment">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/nsgroup:delegation?comment=%3Ccomment%3E
```

Request body example:

```json
{
  "comment": "<comment>"
}
```

Response field example:

```json
{
  "_ref": "nsgroup:delegation/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-delegate-to">
<span id="delegate-to"></span><span id="nsgroup-delegation-delegate-to"></span><span id="nsgroup:delegation.delegate_to"></span>

<h3 id="field-delegate-to"><code>delegate_to</code></h3>

<p>The list of delegated servers for the delegated NS group.</p>

| Attribute | Value |
|---|---|
| Type | A/An External Server struct array. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The delegate_to is part of the base object.</p></div>

#### delegate_to Examples

<div class="field-examples" data-field-example="field-delegate-to">

Request body example:

```json
{
  "delegate_to": ["<delegate_to>"]
}
```

Response field example:

```json
{
  "_ref": "nsgroup:delegation/<object-reference>",
  "delegate_to": ["<delegate_to>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-extattrs">
<span id="extattrs"></span><span id="nsgroup-delegation-extattrs"></span><span id="nsgroup:delegation.extattrs"></span>

<h3 id="field-extattrs"><code>extattrs</code></h3>

<p>Extensible attributes associated with the object.</p>
<p>For valid values for extensible attributes,
see <a href="/reference/extensible-attribute-reference/#extattrs-values">the following information</a>.</p>

| Attribute | Value |
|---|---|
| Type | Extensible attributes. This field allows +/- to be specified as part of the field name when updating the object, see the following information . |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>For how to search extensible attributes, see <a href="/reference/extensible-attribute-reference/#extattrs-search">the following information</a>.</p></div>



#### extattrs Examples

<div class="field-examples" data-field-example="field-extattrs">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/nsgroup:delegation?extattrs=%3Cextattrs%3E
```

Request body example:

```json
{
  "extattrs": "<extattrs>"
}
```

Response field example:

```json
{
  "_ref": "nsgroup:delegation/<object-reference>",
  "extattrs": "<extattrs>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="nsgroup-delegation-name"></span><span id="nsgroup:delegation.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The name of the delegated NS group.</p>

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
GET https://<host>/wapi/v2.13.7/nsgroup:delegation?name=%3Cname%3E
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
  "_ref": "nsgroup:delegation/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

## Examples

### Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-367-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-367-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-367-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-367-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-367-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-367-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-367-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-367-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-367-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-367-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/nsgroup:delegation?_return_fields=delegate_to%2Cname&_max_results=25"
```

</div>
<div id="tabs-367-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-367-python-tab" data-language="python">

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/nsgroup:delegation"
params = {"_return_fields": "delegate_to,name", "_max_results": 25}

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
<div id="tabs-367-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-367-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/nsgroup:delegation?_return_fields=delegate_to%2Cname&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-367-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-367-powershell-tab" data-language="powershell">

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/nsgroup:delegation?_return_fields=delegate_to%2Cname&_max_results=25"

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
<button id="tabs-368-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-368-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-368-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-368-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-368-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-368-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-368-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-368-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-368-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-368-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "delegate_to": "<delegate_to>",   "name": "<name>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/nsgroup:delegation"
```

</div>
<div id="tabs-368-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-368-python-tab" data-language="python">

```python
import os
import requests

payload = {
  "delegate_to": "<delegate_to>",
  "name": "<name>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/nsgroup:delegation",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-368-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-368-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "delegate_to": "<delegate_to>",   "name": "<name>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/nsgroup:delegation"
```

</div>
<div id="tabs-368-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-368-powershell-tab" data-language="powershell">

```powershell
$Body = @'
{
  "delegate_to": "<delegate_to>",
  "name": "<name>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/nsgroup:delegation"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body
```

</div>
</div>

### Update Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-369-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-369-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-369-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-369-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-369-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-369-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-369-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-369-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-369-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-369-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "comment": "<comment>",   "delegate_to": ["<delegate_to>"] }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-369-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-369-python-tab" data-language="python">

```python
import os
import requests

payload = {
  "comment": "<comment>",
  "delegate_to": ["<delegate_to>"]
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
<div id="tabs-369-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-369-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "comment": "<comment>",   "delegate_to": ["<delegate_to>"] }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-369-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-369-powershell-tab" data-language="powershell">

```powershell
$Body = @'
{
  "comment": "<comment>",
  "delegate_to": ["<delegate_to>"]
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
    "_ref": "nsgroup:delegation/<object-reference>",
    "comment": "<comment>"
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

<h1>nsgroup:delegation : NS group delegation object.</h1>
<p>The NS group delegation object provides delegation servers
configuration for delegated zones. When you configure a name server group,
you can now create a set of external name servers as a delegation
name server group and assign it to delegated zones. Specifying a single
delegation name server group instead of configuring multiple name
servers individually for each delegated zones can significantly reduce
configuration efforts.</p>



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
<tr class="row-odd"><td><p>delegate_to</p></td>
<td><p>[struct]</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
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
</tbody>
</table>
</section>
