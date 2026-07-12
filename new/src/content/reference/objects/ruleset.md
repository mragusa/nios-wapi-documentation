---
layout: "layouts/object.njk"
title: "ruleset : DNS Ruleset object."
objectName: "ruleset"
objectTitle: "DNS Ruleset object"
description: "Represents a Ruleset object, which is a collection of rules that is used to match domain names."
sourcePath: "objects/ruleset.html"
permalink: "/reference/objects/ruleset/index.html"
---

<span id="module-ruleset"></span><span id="ruleset-dns-ruleset-object"></span>

## Purpose

Represents a Ruleset object, which is a collection of rules that is used to match domain names.

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/ruleset` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/ruleset` | Create operation against the object collection. Request body contains writable fields. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |
| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `name`
- `type`

<span id="object-reference"></span>

## Object References

<p>References to ruleset are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the ruleset object reference has the
following components:</p>
<blockquote><ul>
<li><p>Name of the Ruleset object</p></li>
<li><p>Type of the Ruleset object</p></li>
</ul>
</blockquote>
<p>Example: ruleset/ZG5zLm5ldHdvcmtfdmlldyQxMTk:default/NXDOMAIN</p>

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
| [`disabled`](#field-disabled) | Bool. | Optional/conditional | Yes | Yes | Yes |
| [`name`](#field-name) | String. | Required | Yes | Yes | Yes |
| [`nxdomain_rules`](#field-nxdomain-rules) | A/An Rule of Ruleset struct array. | Optional/conditional | Yes | Yes | No |
| [`type`](#field-type) | String. Valid values are: BLACKLIST NXDOMAIN | Required | Yes | Yes | Yes |

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="ruleset-comment"></span><span id="ruleset.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>Descriptive comment about the Ruleset object.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>The comment is part of the base object.</p></div>

#### comment Examples

<div class="field-examples" data-field-example="field-comment">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/ruleset?comment=%3Ccomment%3E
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
  "_ref": "ruleset/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disabled">
<span id="disabled"></span><span id="ruleset-disabled"></span><span id="ruleset.disabled"></span>

<h3 id="field-disabled"><code>disabled</code></h3>

<p>The flag that indicates if the Ruleset object is disabled.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The disabled is part of the base object.</p></div>

#### disabled Examples

<div class="field-examples" data-field-example="field-disabled">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/ruleset?disabled=%3Cdisabled%3E
```

Request body example:

```json
{
  "disabled": true
}
```

Response field example:

```json
{
  "_ref": "ruleset/<object-reference>",
  "disabled": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="ruleset-name"></span><span id="ruleset.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The name of this Ruleset object.</p>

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
GET https://<host>/wapi/v2.13.7/ruleset?name=%3Cname%3E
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
  "_ref": "ruleset/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-nxdomain-rules">
<span id="nxdomain-rules"></span><span id="ruleset-nxdomain-rules"></span><span id="ruleset.nxdomain_rules"></span>

<h3 id="field-nxdomain-rules"><code>nxdomain_rules</code></h3>

<p>The list of Rules assigned to this Ruleset object. Rules can be set only
when the Ruleset type is set to “NXDOMAIN”.</p>

| Attribute | Value |
|---|---|
| Type | A/An Rule of Ruleset struct array. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### nxdomain_rules Examples

<div class="field-examples" data-field-example="field-nxdomain-rules">

Request body example:

```json
{
  "nxdomain_rules": ["<nxdomain_rules>"]
}
```

Response field example:

```json
{
  "_ref": "ruleset/<object-reference>",
  "nxdomain_rules": ["<nxdomain_rules>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-type">
<span id="type"></span><span id="ruleset-type"></span><span id="ruleset.type"></span>

<h3 id="field-type"><code>type</code></h3>

<p>The type of this Ruleset object.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: BLACKLIST NXDOMAIN |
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
GET https://<host>/wapi/v2.13.7/ruleset?type=%3Ctype%3E
```

Request body example:

```json
{
  "type": ["<type>"]
}
```

Response field example:

```json
{
  "_ref": "ruleset/<object-reference>",
  "type": ["<type>"]
}
```

</div>

</section>

## Examples

### Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-541-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-541-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-541-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-541-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-541-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-541-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-541-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-541-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-541-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-541-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/ruleset?_return_fields=comment%2Cdisabled%2Cname%2Ctype&_max_results=25"
```

</div>
<div id="tabs-541-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-541-python-tab" data-language="python">

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/ruleset"
params = {"_return_fields": "comment,disabled,name,type", "_max_results": 25}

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
<div id="tabs-541-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-541-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/ruleset?_return_fields=comment%2Cdisabled%2Cname%2Ctype&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-541-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-541-powershell-tab" data-language="powershell">

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/ruleset?_return_fields=comment%2Cdisabled%2Cname%2Ctype&_max_results=25"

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
<button id="tabs-542-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-542-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-542-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-542-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-542-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-542-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-542-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-542-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-542-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-542-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "name": "<name>",   "type": "<type>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/ruleset"
```

</div>
<div id="tabs-542-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-542-python-tab" data-language="python">

```python
import os
import requests

payload = {
  "name": "<name>",
  "type": "<type>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/ruleset",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-542-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-542-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "name": "<name>",   "type": "<type>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/ruleset"
```

</div>
<div id="tabs-542-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-542-powershell-tab" data-language="powershell">

```powershell
$Body = @'
{
  "name": "<name>",
  "type": "<type>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/ruleset"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body
```

</div>
</div>

### Update Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-543-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-543-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-543-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-543-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-543-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-543-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-543-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-543-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-543-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-543-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "comment": "<comment>",   "disabled": true }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-543-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-543-python-tab" data-language="python">

```python
import os
import requests

payload = {
  "comment": "<comment>",
  "disabled": True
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
<div id="tabs-543-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-543-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "comment": "<comment>",   "disabled": true }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-543-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-543-powershell-tab" data-language="powershell">

```powershell
$Body = @'
{
  "comment": "<comment>",
  "disabled": true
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
    "_ref": "ruleset/<object-reference>",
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

<h1>ruleset : DNS Ruleset object.</h1>
<p>Represents a Ruleset object, which is a collection of rules that is
used to match domain names.</p>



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
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>disabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>nxdomain_rules</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>type</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
