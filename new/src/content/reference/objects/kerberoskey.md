---
layout: "layouts/object.njk"
title: "kerberoskey : Kerberos key object."
objectName: "kerberoskey"
objectTitle: "Kerberos key object"
description: "GSS-TSIG (Generic Security Service Algorithm for Secret Key Transaction) is used to authenticate DDNS updates. It is a modified form of TSIG authentication that uses Kerberos v5 authentication system."
sourcePath: "objects/kerberoskey.html"
permalink: "/reference/objects/kerberoskey/index.html"
---

<span id="module-kerberoskey"></span><span id="kerberoskey-kerberos-key-object"></span>

## Purpose

GSS-TSIG (Generic Security Service Algorithm for Secret Key Transaction) is used to authenticate DDNS updates. It is a modified form of TSIG authentication that uses Kerberos v5 authentication system.

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/kerberoskey` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

This object has no required create fields documented in the source reference, or creation is not supported.

<span id="object-reference"></span>

## Object References

<p>References to kerberoskey are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the Kerberos key object reference has
following components:</p>
<blockquote><ul>
<li><p>The principal of the Kerberos key object</p></li>
<li><p>The KVNO of the Kerberos key object</p></li>
<li><p>The encryption type of the Kerberos key object</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>kerberoskey/
ZG5zLm9wdGlvbl9kZWZpbml0aW9uJGluZm8uLmZhbHNlLjI1Mg:
PRINCIPAL1/1/DES-CBC-CRC</p>
</dd>
</dl>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Modify (update)</p></li>
<li><p>Scheduling</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

<span id="search-only-fields"></span><span id="delete-arguments"></span><span id="delete-arguments-list"></span>

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only and search-only distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`domain`](#field-domain) | String. | Optional/conditional | Yes | No | Yes |
| [`enctype`](#field-enctype) | String. Valid values are: AES128-CTS-HMAC-SHA1-96 AES256-CTS-HMAC-SHA1-96 ARCFOUR-HMAC-MD5 DES-CBC-CRC DES-CBC-MD5 | Optional/conditional | Yes | No | Yes |
| [`in_use`](#field-in-use) | Bool. | Optional/conditional | Yes | No | Yes |
| [`members`](#field-members) | String array. | Optional/conditional | Yes | No | No |
| [`principal`](#field-principal) | String. | Optional/conditional | Yes | No | Yes |
| [`upload_timestamp`](#field-upload-timestamp) | Timestamp. | Optional/conditional | Yes | No | No |
| [`version`](#field-version) | Unsigned integer. | Optional/conditional | Yes | No | Yes |

<section class="field-detail" aria-labelledby="field-domain">
<span id="domain"></span><span id="kerberoskey-domain"></span><span id="kerberoskey.domain"></span>

<h3 id="field-domain"><code>domain</code></h3>

<p>The Kerberos domain name.</p>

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

<p>The domain is part of the base object.</p>
<p>The domain cannot be updated.</p>
<p>domain cannot be written.</p></div>

#### domain Examples

<div class="field-examples" data-field-example="field-domain">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/kerberoskey?domain=%3Cdomain%3E
```

Response field example:

```json
{
  "_ref": "kerberoskey/<object-reference>",
  "domain": "<domain>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enctype">
<span id="enctype"></span><span id="kerberoskey-enctype"></span><span id="kerberoskey.enctype"></span>

<h3 id="field-enctype"><code>enctype</code></h3>

<p>The Kerberos key encryption type.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: AES128-CTS-HMAC-SHA1-96 AES256-CTS-HMAC-SHA1-96 ARCFOUR-HMAC-MD5 DES-CBC-CRC DES-CBC-MD5 |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The enctype is part of the base object.</p>
<p>The enctype cannot be updated.</p>
<p>enctype cannot be written.</p></div>

#### enctype Examples

<div class="field-examples" data-field-example="field-enctype">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/kerberoskey?enctype=%3Cenctype%3E
```

Response field example:

```json
{
  "_ref": "kerberoskey/<object-reference>",
  "enctype": "<enctype>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-in-use">
<span id="in-use"></span><span id="kerberoskey-in-use"></span><span id="kerberoskey.in_use"></span>

<h3 id="field-in-use"><code>in_use</code></h3>

<p>Determines whether the Kerberos key is assigned to the Grid or Grid
member.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The in_use is part of the base object.</p>
<p>The in_use cannot be updated.</p>
<p>in_use cannot be written.</p></div>

#### in_use Examples

<div class="field-examples" data-field-example="field-in-use">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/kerberoskey?in_use=%3Cin_use%3E
```

Response field example:

```json
{
  "_ref": "kerberoskey/<object-reference>",
  "in_use": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-members">
<span id="members"></span><span id="kerberoskey-members"></span><span id="kerberoskey.members"></span>

<h3 id="field-members"><code>members</code></h3>

<p>The list of hostnames and services of Grid members where the key is
assigned or Grid/DHCP4 or Grid/DHCP6 or Grid/DNS.</p>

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

<p>The members cannot be updated.</p>
<p>members cannot be written.</p></div>

#### members Examples

<div class="field-examples" data-field-example="field-members">

Response field example:

```json
{
  "_ref": "kerberoskey/<object-reference>",
  "members": ["<members>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-principal">
<span id="principal"></span><span id="kerberoskey-principal"></span><span id="kerberoskey.principal"></span>

<h3 id="field-principal"><code>principal</code></h3>

<p>The principal of the Kerberos key object.</p>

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

<p>The principal is part of the base object.</p>
<p>The principal cannot be updated.</p>
<p>principal cannot be written.</p></div>

#### principal Examples

<div class="field-examples" data-field-example="field-principal">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/kerberoskey?principal=%3Cprincipal%3E
```

Response field example:

```json
{
  "_ref": "kerberoskey/<object-reference>",
  "principal": "<principal>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-upload-timestamp">
<span id="upload-timestamp"></span><span id="kerberoskey-upload-timestamp"></span><span id="kerberoskey.upload_timestamp"></span>

<h3 id="field-upload-timestamp"><code>upload_timestamp</code></h3>

<p>The timestamp of the Kerberos key upload operation.</p>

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

<p>The upload_timestamp cannot be updated.</p>
<p>upload_timestamp cannot be written.</p></div>

#### upload_timestamp Examples

<div class="field-examples" data-field-example="field-upload-timestamp">

Response field example:

```json
{
  "_ref": "kerberoskey/<object-reference>",
  "upload_timestamp": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-version">
<span id="version"></span><span id="kerberoskey-version"></span><span id="kerberoskey.version"></span>

<h3 id="field-version"><code>version</code></h3>

<p>The Kerberos key version number (KVNO).</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The version is part of the base object.</p>
<p>The version cannot be updated.</p>
<p>version cannot be written.</p></div>

#### version Examples

<div class="field-examples" data-field-example="field-version">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/kerberoskey?version=%3Cversion%3E
```

Response field example:

```json
{
  "_ref": "kerberoskey/<object-reference>",
  "version": 10
}
```

</div>

</section>

## Examples

### Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-288-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-288-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-288-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-288-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-288-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-288-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-288-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-288-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-288-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-288-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/kerberoskey?_return_fields=domain%2Cenctype%2Cin_use%2Cprincipal&_max_results=25"
```

</div>
<div id="tabs-288-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-288-python-tab" data-language="python">

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/kerberoskey"
params = {"_return_fields": "domain,enctype,in_use,principal", "_max_results": 25}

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
<div id="tabs-288-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-288-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/kerberoskey?_return_fields=domain%2Cenctype%2Cin_use%2Cprincipal&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-288-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-288-powershell-tab" data-language="powershell">

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/kerberoskey?_return_fields=domain%2Cenctype%2Cin_use%2Cprincipal&_max_results=25"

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
    "_ref": "kerberoskey/<object-reference>",
    "domain": "<domain>"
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

<h1>kerberoskey : Kerberos key object.</h1>
<p>GSS-TSIG (Generic Security Service Algorithm for Secret Key Transaction)
is used to authenticate DDNS updates. It is a modified form of TSIG
authentication that uses Kerberos v5 authentication system.</p>
<p>You can configure the appliance to accept GSS-TSIG signed DDNS updates
from a single client or multiple clients that belong to different AD
domains in which each domain have a unique GSS-TSIG key. You can also
configure the appliance to support one or multiple GSS-TSIG keys for each
of Grid members.</p>
<p>The Kerberos key object represents the GSS-TSIG key used to authenticate
clients for GSS-TSIG signed DDNS updates.</p>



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
<tr class="row-even"><td><p>domain</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>enctype</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>in_use</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>members</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>principal</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>upload_timestamp</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>version</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
</tbody>
</table>
</section>
