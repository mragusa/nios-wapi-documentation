---
layout: "layouts/object.njk"
title: "hostnamerewritepolicy : Hostname rewrite policy object."
objectName: "hostnamerewritepolicy"
objectTitle: "Hostname rewrite policy object"
description: "A hostname rewrite policy object represents the set of valid characters as well as replacement characters for names that do not conform to the policy."
sourcePath: "objects/hostnamerewritepolicy.html"
permalink: "/reference/objects/hostnamerewritepolicy/index.html"
---

<span id="module-hostnamerewritepolicy"></span><span id="hostnamerewritepolicy-hostname-rewrite-policy-object"></span>

## Purpose

A hostname rewrite policy object represents the set of valid characters as well as replacement characters for names that do not conform to the policy.

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/hostnamerewritepolicy` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `name`
- `replacement_character`
- `valid_characters`

<span id="object-reference"></span>

## Object References

<p>References to hostnamerewritepolicy are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the hostnamerewritepolicy object reference has the
following components:</p>
<blockquote><ul>
<li><p>The name of the hostname rewrite policy object.</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>hostnamerewritepolicy/
ZG5zLm9wdGlvbl9kZWZpbml0aW9uJGluZm8uLmZhbHNlLjI1Mg:Default</p>
</dd>
</dl>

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
| [`is_default`](#field-is-default) | Bool. | Optional/conditional | Yes | No | No |
| [`name`](#field-name) | String. Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`pre_defined`](#field-pre-defined) | Bool. | Optional/conditional | Yes | No | No |
| [`replacement_character`](#field-replacement-character) | String. | Required | Yes | Yes | No |
| [`valid_characters`](#field-valid-characters) | String. | Required | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-is-default">
<span id="is-default"></span><span id="hostnamerewritepolicy-is-default"></span><span id="hostnamerewritepolicy.is_default"></span>

<h3 id="field-is-default"><code>is_default</code></h3>

<p>True if the policy is the Grid default.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The is_default cannot be updated.</p>
<p>is_default cannot be written.</p></div>

#### is_default Examples

<div class="field-examples" data-field-example="field-is-default">

Response field example:

```json
{
  "_ref": "hostnamerewritepolicy/<object-reference>",
  "is_default": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="hostnamerewritepolicy-name"></span><span id="hostnamerewritepolicy.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The name of a hostname rewrite policy object.</p>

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
GET https://<host>/wapi/v2.13.7/hostnamerewritepolicy?name=%3Cname%3E
```

Response field example:

```json
{
  "_ref": "hostnamerewritepolicy/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-pre-defined">
<span id="pre-defined"></span><span id="hostnamerewritepolicy-pre-defined"></span><span id="hostnamerewritepolicy.pre_defined"></span>

<h3 id="field-pre-defined"><code>pre_defined</code></h3>

<p>Determines whether the policy is a predefined one.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The pre_defined cannot be updated.</p>
<p>pre_defined cannot be written.</p></div>

#### pre_defined Examples

<div class="field-examples" data-field-example="field-pre-defined">

Response field example:

```json
{
  "_ref": "hostnamerewritepolicy/<object-reference>",
  "pre_defined": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-replacement-character">
<span id="replacement-character"></span><span id="hostnamerewritepolicy-replacement-character"></span><span id="hostnamerewritepolicy.replacement_character"></span>

<h3 id="field-replacement-character"><code>replacement_character</code></h3>

<p>The replacement character for symbols in hostnames that do not conform
to the hostname policy.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The replacement_character is part of the base object.</p></div>

#### replacement_character Examples

<div class="field-examples" data-field-example="field-replacement-character">

Response field example:

```json
{
  "_ref": "hostnamerewritepolicy/<object-reference>",
  "replacement_character": "<replacement_character>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-valid-characters">
<span id="valid-characters"></span><span id="hostnamerewritepolicy-valid-characters"></span><span id="hostnamerewritepolicy.valid_characters"></span>

<h3 id="field-valid-characters"><code>valid_characters</code></h3>

<p>The set of valid characters represented in string format.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The valid_characters is part of the base object.</p></div>

#### valid_characters Examples

<div class="field-examples" data-field-example="field-valid-characters">

Response field example:

```json
{
  "_ref": "hostnamerewritepolicy/<object-reference>",
  "valid_characters": "<valid_characters>"
}
```

</div>

</section>

## Examples

### Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-238-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-238-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-238-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-238-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-238-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-238-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-238-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-238-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-238-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-238-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/hostnamerewritepolicy?_return_fields=name%2Creplacement_character%2Cvalid_characters&_max_results=25"
```

</div>
<div id="tabs-238-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-238-python-tab" data-language="python">

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/hostnamerewritepolicy"
params = {"_return_fields": "name,replacement_character,valid_characters", "_max_results": 25}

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
<div id="tabs-238-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-238-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/hostnamerewritepolicy?_return_fields=name%2Creplacement_character%2Cvalid_characters&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-238-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-238-powershell-tab" data-language="powershell">

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/hostnamerewritepolicy?_return_fields=name%2Creplacement_character%2Cvalid_characters&_max_results=25"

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
    "_ref": "hostnamerewritepolicy/<object-reference>",
    "is_default": true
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

<h1>hostnamerewritepolicy : Hostname rewrite policy object.</h1>
<p>A hostname rewrite policy object represents the set of valid characters
as well as replacement characters for names that do not conform to the
policy.</p>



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
<tr class="row-even"><td><p>is_default</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>pre_defined</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>replacement_character</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>valid_characters</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
