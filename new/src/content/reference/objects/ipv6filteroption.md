---
layout: "layouts/object.njk"
title: "ipv6filteroption : DHCP filter option object."
objectName: "ipv6filteroption"
objectTitle: "DHCP filter option object"
description: "In the ISC DHCP terms, it defines a class of clients that match a particular (option, value) pair. To define an option filter, add an Option to the IPv6 DHCP Filter object."
sourcePath: "objects/ipv6filteroption.html"
permalink: "/reference/objects/ipv6filteroption/index.html"
---

<span id="module-ipv6filteroption"></span><span id="ipv6filteroption-dhcp-filter-option-object"></span>

## Purpose

In the ISC DHCP terms, it defines a class of clients that match a particular (option, value) pair. To define an option filter, add an Option to the IPv6 DHCP Filter object.

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/ipv6filteroption` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/ipv6filteroption` | Create operation against the object collection. Request body contains writable fields. |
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

<p>References to ipv6filteroption are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the filteroption object reference has the
following components:</p>
<blockquote><ul>
<li><p>Name of the IPv6 Filter Option object</p></li>
</ul>
</blockquote>
<p>Example: ipv6filteroption/ZG5zLm5ldHdvcmtfdmlldyQxMTk:default</p>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Permissions</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

<span id="search-only-fields"></span><span id="delete-arguments"></span><span id="delete-arguments-list"></span>

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only and search-only distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`apply_as_class`](#field-apply-as-class) | Bool. | Optional/conditional | Yes | Yes | No |
| [`comment`](#field-comment) | String. | Optional/conditional | Yes | Yes | Yes |
| [`expression`](#field-expression) | String. | Optional/conditional | Yes | Yes | No |
| [`extattrs`](#field-extattrs) | Extensible attributes. This field allows +/- to be specified as part of the field name when updating the object, see the following information . | Optional/conditional | Yes | Yes | Yes |
| [`lease_time`](#field-lease-time) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`name`](#field-name) | String. | Required | Yes | Yes | Yes |
| [`option_list`](#field-option-list) | A/An DHCP option struct array. | Optional/conditional | Yes | Yes | No |
| [`option_space`](#field-option-space) | String. | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-apply-as-class">
<span id="apply-as-class"></span><span id="ipv6filteroption-apply-as-class"></span><span id="ipv6filteroption.apply_as_class"></span>

<h3 id="field-apply-as-class"><code>apply_as_class</code></h3>

<p>Determines if apply as class is enabled or not. If this flag is set to
“true” the filter is treated as global DHCP class, e.g it is written to
DHCPv6 configuration file even if it is not present in any DHCP range.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | True |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>True</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### apply_as_class Examples

<div class="field-examples" data-field-example="field-apply-as-class">

Request body example:

```json
{
  "apply_as_class": true
}
```

Response field example:

```json
{
  "_ref": "ipv6filteroption/<object-reference>",
  "apply_as_class": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="ipv6filteroption-comment"></span><span id="ipv6filteroption.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>The descriptive comment of a DHCP IPv6 filter option object.</p>

| Attribute | Value |
|---|---|
| Type | String. |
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
GET https://<host>/wapi/v2.13.7/ipv6filteroption?comment=%3Ccomment%3E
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
  "_ref": "ipv6filteroption/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-expression">
<span id="expression"></span><span id="ipv6filteroption-expression"></span><span id="ipv6filteroption.expression"></span>

<h3 id="field-expression"><code>expression</code></h3>

<p>The conditional expression of a DHCP IPv6 filter option object.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### expression Examples

<div class="field-examples" data-field-example="field-expression">

Request body example:

```json
{
  "expression": "<expression>"
}
```

Response field example:

```json
{
  "_ref": "ipv6filteroption/<object-reference>",
  "expression": "<expression>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-extattrs">
<span id="extattrs"></span><span id="ipv6filteroption-extattrs"></span><span id="ipv6filteroption.extattrs"></span>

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
GET https://<host>/wapi/v2.13.7/ipv6filteroption?extattrs=%3Cextattrs%3E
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
  "_ref": "ipv6filteroption/<object-reference>",
  "extattrs": "<extattrs>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-lease-time">
<span id="lease-time"></span><span id="ipv6filteroption-lease-time"></span><span id="ipv6filteroption.lease_time"></span>

<h3 id="field-lease-time"><code>lease_time</code></h3>

<p>Determines the lease time of a DHCP IPv6 filter option object.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### lease_time Examples

<div class="field-examples" data-field-example="field-lease-time">

Request body example:

```json
{
  "lease_time": 10
}
```

Response field example:

```json
{
  "_ref": "ipv6filteroption/<object-reference>",
  "lease_time": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="ipv6filteroption-name"></span><span id="ipv6filteroption.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The name of a DHCP IPv6 option filter object.</p>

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
GET https://<host>/wapi/v2.13.7/ipv6filteroption?name=%3Cname%3E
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
  "_ref": "ipv6filteroption/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-option-list">
<span id="option-list"></span><span id="ipv6filteroption-option-list"></span><span id="ipv6filteroption.option_list"></span>

<h3 id="field-option-list"><code>option_list</code></h3>

<p>An array of <a href="/reference/structs/#struct-dhcpoption">DHCP option</a> structs
that lists the DHCP options associated with the object.</p>

| Attribute | Value |
|---|---|
| Type | A/An DHCP option struct array. |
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



#### option_list Examples

<div class="field-examples" data-field-example="field-option-list">

Request body example:

```json
{
  "option_list": ["<option_list>"]
}
```

Response field example:

```json
{
  "_ref": "ipv6filteroption/<object-reference>",
  "option_list": ["<option_list>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-option-space">
<span id="option-space"></span><span id="ipv6filteroption-option-space"></span><span id="ipv6filteroption.option_space"></span>

<h3 id="field-option-space"><code>option_space</code></h3>

<p>The option space of a DHCP IPv6 filter option object.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | DHCPv6 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>DHCPv6</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### option_space Examples

<div class="field-examples" data-field-example="field-option-space">

Request body example:

```json
{
  "option_space": "<option_space>"
}
```

Response field example:

```json
{
  "_ref": "ipv6filteroption/<object-reference>",
  "option_space": "<option_space>"
}
```

</div>

</section>

## Examples

### Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-261-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-261-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-261-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-261-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-261-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-261-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-261-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-261-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-261-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-261-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/ipv6filteroption?_return_fields=comment%2Cname&_max_results=25"
```

</div>
<div id="tabs-261-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-261-python-tab" data-language="python">

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/ipv6filteroption"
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
<div id="tabs-261-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-261-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/ipv6filteroption?_return_fields=comment%2Cname&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-261-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-261-powershell-tab" data-language="powershell">

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/ipv6filteroption?_return_fields=comment%2Cname&_max_results=25"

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
<button id="tabs-262-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-262-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-262-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-262-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-262-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-262-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-262-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-262-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-262-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-262-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "name": "<name>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/ipv6filteroption"
```

</div>
<div id="tabs-262-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-262-python-tab" data-language="python">

```python
import os
import requests

payload = {
  "name": "<name>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/ipv6filteroption",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-262-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-262-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "name": "<name>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/ipv6filteroption"
```

</div>
<div id="tabs-262-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-262-powershell-tab" data-language="powershell">

```powershell
$Body = @'
{
  "name": "<name>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/ipv6filteroption"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body
```

</div>
</div>

### Update Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-263-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-263-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-263-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-263-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-263-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-263-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-263-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-263-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-263-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-263-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "apply_as_class": true,   "comment": "<comment>" }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-263-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-263-python-tab" data-language="python">

```python
import os
import requests

payload = {
  "apply_as_class": True,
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
<div id="tabs-263-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-263-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "apply_as_class": true,   "comment": "<comment>" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-263-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-263-powershell-tab" data-language="powershell">

```powershell
$Body = @'
{
  "apply_as_class": true,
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
    "_ref": "ipv6filteroption/<object-reference>",
    "apply_as_class": true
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

<h1>ipv6filteroption : DHCP filter option object.</h1>
<p>In the ISC DHCP terms, it defines a class of clients that match a particular
(option, value) pair. To define an option filter, add an Option to the IPv6
DHCP Filter object.</p>
<p>Only superuser can add/modify/delete IPv6 option filters.</p>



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
<tr class="row-even"><td><p>apply_as_class</p></td>
<td><p>Bool</p></td>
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
<tr class="row-even"><td><p>expression</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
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
<tr class="row-even"><td><p>lease_time</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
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
<tr class="row-even"><td><p>option_list</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>option_space</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
