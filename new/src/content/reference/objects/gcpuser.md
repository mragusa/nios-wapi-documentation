---
layout: "layouts/object.njk"
title: "gcpuser : GCP User object."
objectName: "gcpuser"
objectTitle: "GCP User object"
description: "An GCP user object represents a specific client id and client secret pair credentials of an GCP user."
sourcePath: "current/10.113.21.71/wapidoc/objects/gcpuser.html"
permalink: "/reference/objects/gcpuser/index.html"
---

## Purpose

An GCP user object represents a specific client id and client secret pair credentials of an GCP user.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/gcpuser` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/gcpuser` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `user_name`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-139-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-139-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-139-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-139-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-139-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-139-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-139-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-139-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-139-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-139-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/gcpuser?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-139-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-139-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/gcpuser"
params = {"_return_fields+": "comment", "_max_results": 25}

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
<div id="tabs-139-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-139-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/gcpuser?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-139-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-139-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/gcpuser?_return_fields%2B=comment&_max_results=25"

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

## Create Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-140-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-140-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-140-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-140-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-140-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-140-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-140-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-140-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-140-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-140-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "user_name": "<user_name>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/gcpuser"
```

</div>
<div id="tabs-140-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-140-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "user_name": "<user_name>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/gcpuser",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-140-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-140-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "user_name": "<user_name>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/gcpuser"
```

</div>
<div id="tabs-140-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-140-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "user_name": "<user_name>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/gcpuser"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body
```

</div>
</div>

## Success Response

Successful GET searches return a JSON list. Successful POST, PUT, and DELETE operations commonly return an object reference string unless return-field options request an object.

```json
[
  {
    "_ref": "gcpuser/<object-reference>",
    "comment": "Example object returned by WAPI"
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

Object references are installation-specific. Search first, store the returned `_ref`, and use that value for read, update, or delete operations.

## Migrated Reference

<section id="gcpuser-gcp-user-object">

<p>An GCP user object represents a specific client id
and client secret pair credentials of an GCP user.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to gcpuser are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the name server group object reference has the
following components:</p>
<ul>
<li><p>Client ID of the GCP user</p></li>
</ul>
<p>Example: gcpuser/b25lLmF6dXJlX3VzZXIkMjg5N:289623f5-c9f1-42ab-b458-6f3130b92b01</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Scheduling</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>
</section>
<section id="fields">
<h2>Fields</h2>
<p>These fields are actual members of the object;
thus, they can be requested by using _return_fields,
if the fields are readable.</p>
<p>The basic version of the object contains the field(s): <strong>auth_provider_x509_cert_url, auth_uri, client_email, client_id, client_x509_cert_url, file_name, private_key_id, project_id, token_uri, type, user_name</strong>.</p>
<p>The following fields are required to create this object:</p>
<table class="docutils align-default">
<colgroup>
<col />
<col />
</colgroup>
<thead>
<tr class="row-odd"><th class="head"><p>Field</p></th>
<th class="head"><p>Notes</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even"><td><p>user_name</p></td>
<td></td>
</tr>
</tbody>
</table>
<section id="auth-provider-x509-cert-url">
<h3>auth_provider_x509_cert_url</h3>
<dl class="wapi attribute">
<dt id="gcpuser.auth_provider_x509_cert_url">
auth_provider_x509_cert_url</dt>
<dd></dd></dl>

<p>The URL where the public key certificates provided by the authentication provider can be retrieved..
Maximum 255 characters.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The auth_provider_x509_cert_url is part of the base object.</p>
<p>The auth_provider_x509_cert_url cannot be updated.</p>
<p>auth_provider_x509_cert_url cannot be written.</p>
</section>
<section id="auth-uri">
<h3>auth_uri</h3>
<dl class="wapi attribute">
<dt id="gcpuser.auth_uri">
auth_uri</dt>
<dd></dd></dl>

<p>The URI where authentication requests should be directed..
Maximum 255 characters.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The auth_uri is part of the base object.</p>
<p>The auth_uri cannot be updated.</p>
<p>auth_uri cannot be written.</p>
</section>
<section id="client-email">
<h3>client_email</h3>
<dl class="wapi attribute">
<dt id="gcpuser.client_email">
client_email</dt>
<dd></dd></dl>

<p>The email address associated with the service account.
Maximum 255 characters.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The client_email is part of the base object.</p>
<p>The client_email cannot be updated.</p>
<p>client_email cannot be written.</p>
</section>
<section id="client-id">
<h3>client_id</h3>
<dl class="wapi attribute">
<dt id="gcpuser.client_id">
client_id</dt>
<dd></dd></dl>

<p>The unique identifier for the service account.
Maximum 64 characts.er</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The client_id is part of the base object.</p>
<p>The client_id cannot be updated.</p>
<p>client_id cannot be written.</p>
</section>
<section id="client-x509-cert-url">
<h3>client_x509_cert_url</h3>
<dl class="wapi attribute">
<dt id="gcpuser.client_x509_cert_url">
client_x509_cert_url</dt>
<dd></dd></dl>

<p>The URL where the public key certificate for the service account can be retrieved.
Maximum 255 characters.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The client_x509_cert_url is part of the base object.</p>
<p>The client_x509_cert_url cannot be updated.</p>
<p>client_x509_cert_url cannot be written.</p>
</section>
<section id="file-name">
<h3>file_name</h3>
<dl class="wapi attribute">
<dt id="gcpuser.file_name">
file_name</dt>
<dd></dd></dl>

<p>GCP client credentials file name..
Maximum 255 characters.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The file_name is part of the base object.</p>
<p>The file_name cannot be updated.</p>
<p>file_name cannot be written.</p>
</section>
<section id="last-used">
<h3>last_used</h3>
<dl class="wapi attribute">
<dt id="gcpuser.last_used">
last_used</dt>
<dd></dd></dl>

<p>The timestamp when this Azure user credentials was last used.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The last_used cannot be updated.</p>
<p>last_used cannot be written.</p>
</section>
<section id="private-key">
<h3>private_key</h3>
<dl class="wapi attribute">
<dt id="gcpuser.private_key">
private_key</dt>
<dd></dd></dl>

<p>The private key used for authentication.
Maximum 255 characters.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The private_key cannot be updated.</p>
<p>private_key cannot be written.</p>
</section>
<section id="private-key-id">
<h3>private_key_id</h3>
<dl class="wapi attribute">
<dt id="gcpuser.private_key_id">
private_key_id</dt>
<dd></dd></dl>

<p>The identifier for the private key associated with the service account.
Maximum 64 characters.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The private_key_id is part of the base object.</p>
<p>The private_key_id cannot be updated.</p>
<p>private_key_id cannot be written.</p>
</section>
<section id="project-id">
<h3>project_id</h3>
<dl class="wapi attribute">
<dt id="gcpuser.project_id">
project_id</dt>
<dd></dd></dl>

<p>The ID of the GCP project associated with the service account.
Maximum 64 characters.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The project_id is part of the base object.</p>
<p>The project_id cannot be updated.</p>
<p>project_id cannot be written.</p>
</section>
<section id="status">
<h3>status</h3>
<dl class="wapi attribute">
<dt id="gcpuser.status">
status</dt>
<dd></dd></dl>

<p>Indicate the validity status of this GCP user.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>SUCCESSFUL</p></li>
<li><p>UNSUCCESSFUL</p></li>
<li><p>UNUSED</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The status cannot be updated.</p>
<p>status cannot be written.</p>
</section>
<section id="token-uri">
<h3>token_uri</h3>
<dl class="wapi attribute">
<dt id="gcpuser.token_uri">
token_uri</dt>
<dd></dd></dl>

<p>The URI where token requests should be directed..
Maximum 255 characters.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The token_uri is part of the base object.</p>
<p>The token_uri cannot be updated.</p>
<p>token_uri cannot be written.</p>
</section>
<section id="type">
<h3>type</h3>
<dl class="wapi attribute">
<dt id="gcpuser.type">
type</dt>
<dd></dd></dl>

<p>Specifies the type of the credential.
Maximum 255 characters.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The type is part of the base object.</p>
<p>The type cannot be updated.</p>
<p>type cannot be written.</p>
</section>
<section id="user-name">
<h3>user_name</h3>
<dl class="wapi attribute">
<dt id="gcpuser.user_name">
user_name</dt>
<dd></dd></dl>

<p>The GCP client’s user name.
Maximum 64 characters.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The user_name is part of the base object.</p>
<p>user_name is not readable.</p>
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
<tr class="row-even"><td><p>auth_provider_x509_cert_url</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>auth_uri</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>client_email</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>client_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>client_x509_cert_url</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>file_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>last_used</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>private_key</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>private_key_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>project_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>token_uri</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>user_name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
</tbody>
</table>
</section>
</section>
