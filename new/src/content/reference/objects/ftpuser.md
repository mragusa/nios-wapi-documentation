---
layout: "layouts/object.njk"
title: "ftpuser : FTP user object."
objectName: "ftpuser"
objectTitle: "FTP user object"
description: "The FTP user represents the user accounts to be used with the FTP client."
sourcePath: "current/10.113.21.71/wapidoc/objects/ftpuser.html"
permalink: "/reference/objects/ftpuser/index.html"
---

## Purpose

The FTP user represents the user accounts to be used with the FTP client.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/ftpuser` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/ftpuser` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `create_home_dir`
- `home_dir`
- `password`
- `username`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-135-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-135-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-135-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-135-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-135-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-135-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-135-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-135-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-135-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-135-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/ftpuser?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-135-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-135-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/ftpuser"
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
<div id="tabs-135-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-135-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/ftpuser?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-135-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-135-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/ftpuser?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-136-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-136-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-136-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-136-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-136-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-136-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-136-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-136-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-136-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-136-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "create_home_dir": "<create_home_dir>",   "home_dir": "<home_dir>",   "password": "<password>",   "username": "<username>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/ftpuser"
```

</div>
<div id="tabs-136-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-136-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "create_home_dir": "<create_home_dir>",
  "home_dir": "<home_dir>",
  "password": "<password>",
  "username": "<username>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/ftpuser",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-136-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-136-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "create_home_dir": "<create_home_dir>",   "home_dir": "<home_dir>",   "password": "<password>",   "username": "<username>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/ftpuser"
```

</div>
<div id="tabs-136-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-136-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "create_home_dir": "<create_home_dir>",
  "home_dir": "<home_dir>",
  "password": "<password>",
  "username": "<username>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/ftpuser"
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
    "_ref": "ftpuser/<object-reference>",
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

<section id="ftpuser-ftp-user-object">

<p>The FTP user represents the user accounts to be used with the FTP client.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to ftpuser are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the FTP user object reference has the following
components:</p>
<blockquote><ul>
<li><p>The FTP username</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>ftpuser/
ZG5zLm9wdGlvbl9kZWZpbml0aW9uJGluZm8uLmZhbHNlLjI1Mg:user1</p>
</dd>
</dl>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Scheduling</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>
</section>
<section id="fields">
<h2>Fields</h2>
<p>These fields are actual members of the object;
thus, they can be requested by using _return_fields,
if the fields are readable.</p>
<p>The basic version of the object contains the field(s): <strong>username</strong>.</p>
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
<tr class="row-even"><td><p>create_home_dir</p></td>
<td><p>See the field description for more information</p></td>
</tr>
<tr class="row-odd"><td><p>home_dir</p></td>
<td><p>See the field description for more information</p></td>
</tr>
<tr class="row-even"><td><p>password</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>username</p></td>
<td></td>
</tr>
</tbody>
</table>
<section id="create-home-dir">
<h3>create_home_dir</h3>
<dl class="wapi attribute">
<dt id="ftpuser.create_home_dir">
create_home_dir</dt>
<dd></dd></dl>

<p>Determines whether to create the home directory with the user name or
to use the existing directory as the home directory.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>You cannot specify home_dir when create_home_dir is set to True</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The create_home_dir cannot be updated.</p>
<p>create_home_dir is not readable.</p>
</section>
<section id="extattrs">
<h3>extattrs</h3>
<dl class="wapi attribute">
<dt id="ftpuser.extattrs">
extattrs</dt>
<dd></dd></dl>

<p>Extensible attributes associated with the object.</p>
<p>For valid values for extensible attributes,
see <a href="/workflows/extensible-attributes/">the following information</a>.</p>
<p><strong>Type</strong></p>
<p>Extensible attributes.</p>
<p>This field allows +/- to be specified as part of the field name when updating the object, see <a href="/workflows/extensible-attributes/">the following information</a>.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>For how to search extensible attributes, see <a href="/workflows/extensible-attributes/">the following information</a>.</p>
</section>
<section id="home-dir">
<h3>home_dir</h3>
<dl class="wapi attribute">
<dt id="ftpuser.home_dir">
home_dir</dt>
<dd></dd></dl>

<p>The absolute path of the FTP user’s home directory.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>You must specify home_dir when create_home_dir is set to False</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The home_dir cannot be updated.</p>
</section>
<section id="password">
<h3>password</h3>
<dl class="wapi attribute">
<dt id="ftpuser.password">
password</dt>
<dd></dd></dl>

<p>The FTP user password.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>password is not readable.</p>
</section>
<section id="permission">
<h3>permission</h3>
<dl class="wapi attribute">
<dt id="ftpuser.permission">
permission</dt>
<dd></dd></dl>

<p>The FTP user permission.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>RO</p></li>
<li><p>RW</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>RO</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="username">
<h3>username</h3>
<dl class="wapi attribute">
<dt id="ftpuser.username">
username</dt>
<dd></dd></dl>

<p>The FTP user name.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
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
<p>The username is part of the base object.</p>
<p>The username cannot be updated.</p>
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
<tr class="row-even"><td><p>create_home_dir</p></td>
<td><p>Bool</p></td>
<td><p>Y*</p></td>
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
<tr class="row-even"><td><p>home_dir</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>password</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>permission</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>username</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
</tbody>
</table>
<p>* Required in some cases, see detailed field description above.</p>
</section>
</section>
