---
layout: "layouts/object.njk"
title: "awsuser : AWS User object."
objectName: "awsuser"
objectTitle: "AWS User object"
description: "An AWS user object represents a specific access key and secret key pair credentials of an AWS user."
sourcePath: "current/10.113.21.71/wapidoc/objects/awsuser.html"
permalink: "/reference/objects/awsuser/index.html"
---

## Purpose

An AWS user object represents a specific access key and secret key pair credentials of an AWS user.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/awsuser` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/awsuser` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `access_key_id`
- `account_id`
- `name`
- `secret_access_key`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-23-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-23-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-23-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-23-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-23-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-23-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-23-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-23-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-23-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-23-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/awsuser?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-23-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-23-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/awsuser"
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
<div id="tabs-23-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-23-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/awsuser?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-23-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-23-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/awsuser?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-24-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-24-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-24-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-24-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-24-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-24-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-24-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-24-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-24-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-24-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "access_key_id": "<access_key_id>",   "account_id": "<account_id>",   "name": "<name>",   "secret_access_key": "<secret_access_key>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/awsuser"
```

</div>
<div id="tabs-24-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-24-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "access_key_id": "<access_key_id>",
  "account_id": "<account_id>",
  "name": "<name>",
  "secret_access_key": "<secret_access_key>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/awsuser",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-24-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-24-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "access_key_id": "<access_key_id>",   "account_id": "<account_id>",   "name": "<name>",   "secret_access_key": "<secret_access_key>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/awsuser"
```

</div>
<div id="tabs-24-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-24-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "access_key_id": "<access_key_id>",
  "account_id": "<account_id>",
  "name": "<name>",
  "secret_access_key": "<secret_access_key>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/awsuser"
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
    "_ref": "awsuser/<object-reference>",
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

<section id="awsuser-aws-user-object">

<p>An AWS user object represents a specific access key
and secret key pair credentials of an AWS user.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to awsuser are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the name server group object reference has the
following components:</p>
<ul>
<li><p>Access key ID of the AWS user</p></li>
</ul>
<p>Example: awsuser/ZG5zLmJpbmRfY25h:AKIAIY5E3YKTIIDGJKKQ</p>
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
<p>The basic version of the object contains the field(s): <strong>access_key_id, account_id, govcloud_enabled, name</strong>.</p>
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
<tr class="row-even"><td><p>access_key_id</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>account_id</p></td>
<td></td>
</tr>
<tr class="row-even"><td><p>name</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>secret_access_key</p></td>
<td></td>
</tr>
</tbody>
</table>
<section id="access-key-id">
<h3>access_key_id</h3>
<dl class="wapi attribute">
<dt id="awsuser.access_key_id">
access_key_id</dt>
<dd></dd></dl>

<p>The unique Access Key ID of this AWS user.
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
<p>The access_key_id is part of the base object.</p>
</section>
<section id="account-id">
<h3>account_id</h3>
<dl class="wapi attribute">
<dt id="awsuser.account_id">
account_id</dt>
<dd></dd></dl>

<p>The AWS Account ID of this AWS user.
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
<p>The account_id is part of the base object.</p>
</section>
<section id="govcloud-enabled">
<h3>govcloud_enabled</h3>
<dl class="wapi attribute">
<dt id="awsuser.govcloud_enabled">
govcloud_enabled</dt>
<dd></dd></dl>

<p>Indicates if gov cloud is enabled or disabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The govcloud_enabled is part of the base object.</p>
</section>
<section id="last-used">
<h3>last_used</h3>
<dl class="wapi attribute">
<dt id="awsuser.last_used">
last_used</dt>
<dd></dd></dl>

<p>The timestamp when this AWS user credentials was last used.</p>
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
<dt id="awsuser.name">
name</dt>
<dd></dd></dl>

<p>The AWS user name.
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
<section id="nios-user-name">
<h3>nios_user_name</h3>
<dl class="wapi attribute">
<dt id="awsuser.nios_user_name">
nios_user_name</dt>
<dd></dd></dl>

<p>The NIOS user name mapped to this AWS user.
Maximum 64 characters.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
</section>
<section id="secret-access-key">
<h3>secret_access_key</h3>
<dl class="wapi attribute">
<dt id="awsuser.secret_access_key">
secret_access_key</dt>
<dd></dd></dl>

<p>The Secret Access Key for the Access Key ID of this user.
Maximum 255 characters.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>secret_access_key is not readable.</p>
</section>
<section id="status">
<h3>status</h3>
<dl class="wapi attribute">
<dt id="awsuser.status">
status</dt>
<dd></dd></dl>

<p>Indicate the validity status of this AWS user.</p>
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
<tr class="row-even"><td><p>access_key_id</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>account_id</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>govcloud_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>last_used</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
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
<tr class="row-odd"><td><p>nios_user_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>secret_access_key</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
</section>
