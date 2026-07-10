---
layout: "layouts/object.njk"
title: "tftpfiledir : TFTP file or directory object."
objectName: "tftpfiledir"
objectTitle: "TFTP file or directory object"
description: "The TFTP file/directory object provides facilities for creating a directory structure for file distribution, modifying the directory name and permission, creating virtual TFTP root directories, and browsing the contents of the directories."
sourcePath: "current/10.113.21.71/wapidoc/objects/tftpfiledir.html"
permalink: "/reference/objects/tftpfiledir/index.html"
---

## Purpose

The TFTP file/directory object provides facilities for creating a directory structure for file distribution, modifying the directory name and permission, creating virtual TFTP root directories, and browsing the contents of the directories.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/tftpfiledir` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/tftpfiledir` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `name`
- `type`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-412-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-412-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-412-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-412-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-412-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-412-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-412-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-412-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-412-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-412-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/tftpfiledir?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-412-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-412-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/tftpfiledir"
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
<div id="tabs-412-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-412-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/tftpfiledir?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-412-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-412-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/tftpfiledir?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-413-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-413-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-413-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-413-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-413-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-413-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-413-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-413-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-413-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-413-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "name": "<name>",   "type": "<type>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/tftpfiledir"
```

</div>
<div id="tabs-413-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-413-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "name": "<name>",
  "type": "<type>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/tftpfiledir",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-413-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-413-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "name": "<name>",   "type": "<type>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/tftpfiledir"
```

</div>
<div id="tabs-413-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-413-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "name": "<name>",
  "type": "<type>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/tftpfiledir"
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
    "_ref": "tftpfiledir/<object-reference>",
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

<section id="tftpfiledir-tftp-file-or-directory-object">

<p>The TFTP file/directory object provides facilities for creating a
directory structure for file distribution, modifying the directory name
and permission, creating virtual TFTP root directories, and browsing the
contents of the directories.</p>
<section id="note">
<h2>Note</h2>
<p>Parameter directory is required for object searches.</p>
</section>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to tftpfiledir are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the TFTP file/directory object reference has the
following components:</p>
<blockquote><ul>
<li><p>The type of TFTP file or directory entity</p></li>
<li><p>The name of the TFTP file or directory entity</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>tftpfiledir/
ZG5zLm9wdGlvbl9kZWZpbml0aW9uJGluZm8uLmZhbHNlLjI1Mg:dir1</p>
</dd>
</dl>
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
<p>The basic version of the object contains the field(s): <strong>directory, name, type</strong>.</p>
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
<tr class="row-even"><td><p>name</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>type</p></td>
<td></td>
</tr>
</tbody>
</table>
<section id="directory">
<h3>directory</h3>
<dl class="wapi attribute">
<dt id="tftpfiledir.directory">
directory</dt>
<dd></dd></dl>

<p>The path to the directory that contains file or subdirectory.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>/</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The directory is part of the base object.</p>
<p>The directory cannot be updated.</p>
</section>
<section id="is-synced-to-gm">
<h3>is_synced_to_gm</h3>
<dl class="wapi attribute">
<dt id="tftpfiledir.is_synced_to_gm">
is_synced_to_gm</dt>
<dd></dd></dl>

<p>Determines whether the TFTP entity is synchronized to Grid Master.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The is_synced_to_gm cannot be updated.</p>
<p>is_synced_to_gm cannot be written.</p>
</section>
<section id="last-modify">
<h3>last_modify</h3>
<dl class="wapi attribute">
<dt id="tftpfiledir.last_modify">
last_modify</dt>
<dd></dd></dl>

<p>The time when the file or directory was last modified.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The last_modify cannot be updated.</p>
<p>last_modify cannot be written.</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="tftpfiledir.name">
name</dt>
<dd></dd></dl>

<p>The TFTP directory or file name.</p>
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
<section id="type">
<h3>type</h3>
<dl class="wapi attribute">
<dt id="tftpfiledir.type">
type</dt>
<dd></dd></dl>

<p>The type of TFTP file system entity (directory or file).</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>DIRECTORY</p></li>
<li><p>FILE</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The type is part of the base object.</p>
<p>The type cannot be updated.</p>
</section>
<section id="vtftp-dir-members">
<h3>vtftp_dir_members</h3>
<dl class="wapi attribute">
<dt id="tftpfiledir.vtftp_dir_members">
vtftp_dir_members</dt>
<dd></dd></dl>

<p>The replication members with TFTP client addresses where this virtual
folder is applicable.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Virtual TFTP directory member</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
</section>
<section id="search-only-fields">
<h2>Search-only Fields</h2>
<p>These fields are used only for searching. They are not actual members of the object and therefore the server does not return these fields with this name unless they are nested return fields.</p>
<section id="recursive">
<h3>recursive</h3>
<dl class="wapi attribute">
<dt id="tftpfiledir.recursive">
recursive</dt>
<dd></dd></dl>

<p>Determines whether the recursive read is performed on directory.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>recursive is a search-only field.</p>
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
<tr class="row-even"><td><p>directory</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>is_synced_to_gm</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>last_modify</p></td>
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
<tr class="row-even"><td><p>type</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>vtftp_dir_members</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
<section id="search-only-fields-list">
<h2>Search-only Fields List</h2>
<table class="docutils align-default">
<colgroup>
<col />
<col />
<col />
</colgroup>
<thead>
<tr class="row-odd"><th class="head"><p>Field</p></th>
<th class="head"><p>Type</p></th>
<th class="head"><p>Search</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even"><td><p>recursive</p></td>
<td><p>Bool</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
</section>
