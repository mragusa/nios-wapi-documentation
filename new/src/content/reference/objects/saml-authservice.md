---
layout: "layouts/object.njk"
title: "saml:authservice : SAML authentication service object."
objectName: "saml:authservice"
objectTitle: "SAML authentication service object"
description: "This object represents SAML authentication service."
sourcePath: "objects/saml.authservice.html"
permalink: "/reference/objects/saml-authservice/index.html"
---

<span id="module-saml:authservice"></span><span id="saml-authservice-saml-authentication-service-object"></span>

## Purpose

This object represents SAML authentication service.

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/saml:authservice` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/saml:authservice` | Create operation against the object collection. Request body contains writable fields. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |
| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `idp`
- `name`

<span id="object-reference"></span>

## Object References

<p>References to saml:authservice are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of the SAML authentication service object reference
has the following components:</p>
<ul>
<li><p>The name of the SAML authentication service object.</p></li>
</ul>
<p>Example: saml:authservice/ZG5zLm5ldHdvcmtfdmlldyQxMTk:Infoblox</p>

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
| [`idp`](#field-idp) | A/An The SAML Identity Provider structure struct. | Required | Yes | Yes | No |
| [`name`](#field-name) | String. Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`session_timeout`](#field-session-timeout) | Unsigned integer. | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="saml-authservice-comment"></span><span id="saml:authservice.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>The descriptive comment for the SAML authentication service.</p>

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
GET https://<host>/wapi/v2.13.7/saml:authservice?comment=%3Ccomment%3E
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
  "_ref": "saml:authservice/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-idp">
<span id="idp"></span><span id="saml-authservice-idp"></span><span id="saml:authservice.idp"></span>

<h3 id="field-idp"><code>idp</code></h3>

<p>The SAML Identity Provider to use for authentication.</p>

| Attribute | Value |
|---|---|
| Type | A/An The SAML Identity Provider structure struct. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### idp Examples

<div class="field-examples" data-field-example="field-idp">

Request body example:

```json
{
  "idp": {"value":"<idp>"}
}
```

Response field example:

```json
{
  "_ref": "saml:authservice/<object-reference>",
  "idp": {"value":"<idp>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="saml-authservice-name"></span><span id="saml:authservice.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The name of the SAML authentication service.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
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
GET https://<host>/wapi/v2.13.7/saml:authservice?name=%3Cname%3E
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
  "_ref": "saml:authservice/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-session-timeout">
<span id="session-timeout"></span><span id="saml-authservice-session-timeout"></span><span id="saml:authservice.session_timeout"></span>

<h3 id="field-session-timeout"><code>session_timeout</code></h3>

<p>The session timeout in seconds.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 1800 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>1800</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### session_timeout Examples

<div class="field-examples" data-field-example="field-session-timeout">

Request body example:

```json
{
  "session_timeout": 10
}
```

Response field example:

```json
{
  "_ref": "saml:authservice/<object-reference>",
  "session_timeout": 10
}
```

</div>

</section>

## Examples

### Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-544-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-544-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-544-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-544-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-544-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-544-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-544-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-544-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-544-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-544-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/saml:authservice?_return_fields=name&_max_results=25"
```

</div>
<div id="tabs-544-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-544-python-tab" data-language="python">

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/saml:authservice"
params = {"_return_fields": "name", "_max_results": 25}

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
<div id="tabs-544-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-544-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/saml:authservice?_return_fields=name&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-544-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-544-powershell-tab" data-language="powershell">

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/saml:authservice?_return_fields=name&_max_results=25"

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
<button id="tabs-545-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-545-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-545-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-545-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-545-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-545-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-545-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-545-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-545-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-545-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "idp": "<idp>",   "name": "<name>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/saml:authservice"
```

</div>
<div id="tabs-545-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-545-python-tab" data-language="python">

```python
import os
import requests

payload = {
  "idp": "<idp>",
  "name": "<name>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/saml:authservice",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-545-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-545-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "idp": "<idp>",   "name": "<name>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/saml:authservice"
```

</div>
<div id="tabs-545-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-545-powershell-tab" data-language="powershell">

```powershell
$Body = @'
{
  "idp": "<idp>",
  "name": "<name>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/saml:authservice"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body
```

</div>
</div>

### Update Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-546-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-546-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-546-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-546-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-546-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-546-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-546-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-546-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-546-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-546-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "comment": "<comment>",   "idp": {"value":"<idp>"} }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-546-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-546-python-tab" data-language="python">

```python
import os
import requests

payload = {
  "comment": "<comment>",
  "idp": {"value":"<idp>"}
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
<div id="tabs-546-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-546-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "comment": "<comment>",   "idp": {"value":"<idp>"} }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-546-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-546-powershell-tab" data-language="powershell">

```powershell
$Body = @'
{
  "comment": "<comment>",
  "idp": {"value":"<idp>"}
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
    "_ref": "saml:authservice/<object-reference>",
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

<h1>saml:authservice : SAML authentication service object.</h1>
<p>This object represents SAML authentication service.</p>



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
<tr class="row-odd"><td><p>idp</p></td>
<td><p>struct</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>session_timeout</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
