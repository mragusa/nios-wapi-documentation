---
layout: "layouts/object.njk"
title: "namedacl : Named ACL object."
objectName: "namedacl"
objectTitle: "Named ACL object"
description: "A named ACL (Access Control List) is a list of IPv4/IPv6 addresses, networks, TSIG-based anonymous access controls, and other named ACLs, to which you can grant or deny permission for operations such as dynamic DNS updates or zone transfers."
sourcePath: "objects/namedacl.html"
permalink: "/reference/objects/namedacl/index.html"
---

<span id="module-namedacl"></span><span id="namedacl-named-acl-object"></span>

## Purpose

A named ACL (Access Control List) is a list of IPv4/IPv6 addresses, networks, TSIG-based anonymous access controls, and other named ACLs, to which you can grant or deny permission for operations such as dynamic DNS updates or zone transfers.

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/namedacl` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/namedacl` | Create operation against the object collection. Request body contains writable fields. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |
| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `name`

<span id="object-reference"></span>

## Object References

<p>References to namedacl are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the named ACL object reference has the following
components:</p>
<ul>
<li><p>The name of the named ACL object</p></li>
</ul>
<p>Example: namedacl/ZG5zLm5ldHdvcmtfdmlldyQxMTk:ACL1</p>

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
| [`access_list`](#field-access-list) | One of the following: Address ac struct, TSIG ac struct array. | Optional/conditional | Yes | Yes | No |
| [`comment`](#field-comment) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`exploded_access_list`](#field-exploded-access-list) | One of the following: Address ac struct, TSIG ac struct array. | Optional/conditional | Yes | No | No |
| [`extattrs`](#field-extattrs) | Extensible attributes. This field allows +/- to be specified as part of the field name when updating the object, see the following information . | Optional/conditional | Yes | Yes | Yes |
| [`name`](#field-name) | String. Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |

<section class="field-detail" aria-labelledby="field-access-list">
<span id="access-list"></span><span id="namedacl-access-list"></span><span id="namedacl.access_list"></span>

<h3 id="field-access-list"><code>access_list</code></h3>

<p>The access control list of IPv4/IPv6 addresses,
networks, TSIG-based anonymous access controls,
and other named ACLs.</p>

| Attribute | Value |
|---|---|
| Type | One of the following: Address ac struct, TSIG ac struct array. |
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



#### access_list Examples

<div class="field-examples" data-field-example="field-access-list">

Request body example:

```json
{
  "access_list": ["<access_list>"]
}
```

Response field example:

```json
{
  "_ref": "namedacl/<object-reference>",
  "access_list": ["<access_list>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="namedacl-comment"></span><span id="namedacl.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>Comment for the named ACL; maximum 256 characters.</p>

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
GET https://<host>/wapi/v2.13.7/namedacl?comment=%3Ccomment%3E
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
  "_ref": "namedacl/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-exploded-access-list">
<span id="exploded-access-list"></span><span id="namedacl-exploded-access-list"></span><span id="namedacl.exploded_access_list"></span>

<h3 id="field-exploded-access-list"><code>exploded_access_list</code></h3>

<p>The exploded access list for the named ACL. This
list displays all the access control entries in a
named ACL and its nested named ACLs, if
applicable.</p>

| Attribute | Value |
|---|---|
| Type | One of the following: Address ac struct, TSIG ac struct array. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The exploded_access_list cannot be updated.</p>
<p>exploded_access_list cannot be written.</p></div>

#### exploded_access_list Examples

<div class="field-examples" data-field-example="field-exploded-access-list">

Response field example:

```json
{
  "_ref": "namedacl/<object-reference>",
  "exploded_access_list": ["<exploded_access_list>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-extattrs">
<span id="extattrs"></span><span id="namedacl-extattrs"></span><span id="namedacl.extattrs"></span>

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
GET https://<host>/wapi/v2.13.7/namedacl?extattrs=%3Cextattrs%3E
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
  "_ref": "namedacl/<object-reference>",
  "extattrs": "<extattrs>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="namedacl-name"></span><span id="namedacl.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The name of the named ACL.</p>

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
GET https://<host>/wapi/v2.13.7/namedacl?name=%3Cname%3E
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
  "_ref": "namedacl/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

## Examples

### Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-337-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-337-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-337-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-337-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-337-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-337-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-337-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-337-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-337-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-337-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/namedacl?_return_fields=comment%2Cname&_max_results=25"
```

</div>
<div id="tabs-337-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-337-python-tab" data-language="python">

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/namedacl"
params = {"_return_fields": "comment,name", "_max_results": 25}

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
<div id="tabs-337-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-337-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/namedacl?_return_fields=comment%2Cname&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-337-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-337-powershell-tab" data-language="powershell">

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/namedacl?_return_fields=comment%2Cname&_max_results=25"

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
<button id="tabs-338-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-338-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-338-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-338-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-338-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-338-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-338-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-338-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-338-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-338-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "name": "<name>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/namedacl"
```

</div>
<div id="tabs-338-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-338-python-tab" data-language="python">

```python
import os
import requests

payload = {
  "name": "<name>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/namedacl",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-338-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-338-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "name": "<name>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/namedacl"
```

</div>
<div id="tabs-338-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-338-powershell-tab" data-language="powershell">

```powershell
$Body = @'
{
  "name": "<name>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/namedacl"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body
```

</div>
</div>

### Update Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-339-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-339-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-339-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-339-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-339-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-339-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-339-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-339-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-339-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-339-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "access_list": ["<access_list>"],   "comment": "<comment>" }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-339-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-339-python-tab" data-language="python">

```python
import os
import requests

payload = {
  "access_list": ["<access_list>"],
  "comment": "<comment>"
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
<div id="tabs-339-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-339-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "access_list": ["<access_list>"],   "comment": "<comment>" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-339-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-339-powershell-tab" data-language="powershell">

```powershell
$Body = @'
{
  "access_list": ["<access_list>"],
  "comment": "<comment>"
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
    "_ref": "namedacl/<object-reference>",
    "access_list": ["<access_list>"]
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

<h1>namedacl : Named ACL object.</h1>
<p>A named ACL (Access Control List) is a list of IPv4/IPv6 addresses,
networks, TSIG-based anonymous access controls, and other named ACLs,
to which you can grant or deny permission for operations such as
dynamic DNS updates or zone transfers.</p>



<section id="function-calls">
<h2>Function Calls</h2>
<section id="validate-acl-items">
<a id="namedacl-validate-acl-items"></a><h3>validate_acl_items</h3>
<p>This function is used to validate ACL items and return the validated
result in a CSV file format if the validation fails, and return nothing
if validation succeeds.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>token</strong> ( String. )
The token used for calling the downloadcomplete function.</p>
<p><strong>url</strong> ( String. )
For local (not remote) uploads, the URL from which the requested file
is downloaded.</p>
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
<tr class="row-even"><td><p>access_list</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>exploded_access_list</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>extattrs</p></td>
<td><p>Extattr</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>ext</p></td>
</tr>
<tr class="row-even"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
</tbody>
</table>
</section>
