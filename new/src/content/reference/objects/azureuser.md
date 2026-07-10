---
layout: "layouts/object.njk"
title: "azureuser : Azure User object."
objectName: "azureuser"
objectTitle: "Azure User object"
description: "An Azure user object represents a specific client id and client secret pair credentials of an Azure user."
sourcePath: "current/10.113.21.71/wapidoc/objects/azureuser.html"
permalink: "/reference/objects/azureuser/index.html"
---

## Purpose

An Azure user object represents a specific client id and client secret pair credentials of an Azure user.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/azureuser` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/azureuser` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `client_id`
- `client_secret_key`
- `name`
- `tenant_id`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-27-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-27-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-27-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-27-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-27-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-27-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-27-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-27-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-27-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-27-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/azureuser?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-27-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-27-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/azureuser"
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
<div id="tabs-27-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-27-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/azureuser?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-27-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-27-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/azureuser?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-28-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-28-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-28-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-28-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-28-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-28-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-28-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-28-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-28-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-28-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "client_id": "<client_id>",   "client_secret_key": "<client_secret_key>",   "name": "<name>",   "tenant_id": "<tenant_id>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/azureuser"
```

</div>
<div id="tabs-28-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-28-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "client_id": "<client_id>",
  "client_secret_key": "<client_secret_key>",
  "name": "<name>",
  "tenant_id": "<tenant_id>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/azureuser",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-28-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-28-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "client_id": "<client_id>",   "client_secret_key": "<client_secret_key>",   "name": "<name>",   "tenant_id": "<tenant_id>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/azureuser"
```

</div>
<div id="tabs-28-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-28-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "client_id": "<client_id>",
  "client_secret_key": "<client_secret_key>",
  "name": "<name>",
  "tenant_id": "<tenant_id>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/azureuser"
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
    "_ref": "azureuser/<object-reference>",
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

<section id="azureuser-azure-user-object">

<p>An Azure user object represents a specific client id
and client secret pair credentials of an Azure user.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to azureuser are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the name server group object reference has the
following components:</p>
<ul>
<li><p>Client ID of the Azure user</p></li>
</ul>
<p>Example: azureuser/b25lLmF6dXJlX3VzZXIkMjg5N:289623f5-c9f1-42ab-b458-6f3130b92b01</p>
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
<p>The basic version of the object contains the field(s): <strong>client_id, name, tenant_id</strong>.</p>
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
<tr class="row-even"><td><p>client_id</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>client_secret_key</p></td>
<td></td>
</tr>
<tr class="row-even"><td><p>name</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>tenant_id</p></td>
<td></td>
</tr>
</tbody>
</table>
<section id="client-id">
<h3>client_id</h3>
<dl class="wapi attribute">
<dt id="azureuser.client_id">
client_id</dt>
<dd></dd></dl>

<p>The unique Client ID of this Azure user.
Maximum 255 characters.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The client_id is part of the base object.</p>
</section>
<section id="client-secret-key">
<h3>client_secret_key</h3>
<dl class="wapi attribute">
<dt id="azureuser.client_secret_key">
client_secret_key</dt>
<dd></dd></dl>

<p>The Client Secret Key for the Client ID of this user.
Maximum 255 characters.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>client_secret_key is not readable.</p>
</section>
<section id="last-used">
<h3>last_used</h3>
<dl class="wapi attribute">
<dt id="azureuser.last_used">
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
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="azureuser.name">
name</dt>
<dd></dd></dl>

<p>The Azure user name.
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
<p>The name is part of the base object.</p>
</section>
<section id="status">
<h3>status</h3>
<dl class="wapi attribute">
<dt id="azureuser.status">
status</dt>
<dd></dd></dl>

<p>Indicate the validity status of this Azure user.</p>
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
<section id="tenant-id">
<h3>tenant_id</h3>
<dl class="wapi attribute">
<dt id="azureuser.tenant_id">
tenant_id</dt>
<dd></dd></dl>

<p>The Azure Tenant ID of this Azure user.
Maximum 64 characters.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The tenant_id is part of the base object.</p>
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
<tr class="row-even"><td><p>client_id</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>client_secret_key</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>last_used</p></td>
<td><p>Timestamp</p></td>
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
<tr class="row-even"><td><p>status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>tenant_id</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
</section>
