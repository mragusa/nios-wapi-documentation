---
layout: "layouts/object.njk"
title: "smartfolder:personal : Personal Smart Folder object."
objectName: "smartfolder:personal"
objectTitle: "Personal Smart Folder object"
description: "Smart Folders are used to organize your core network services data. Depending on your administrative roles and business needs, you can filter your data object types, names, extensible attributes and discovered data and then place the filtered results in a Smart Folder."
sourcePath: "current/10.113.21.71/wapidoc/objects/smartfolder.personal.html"
permalink: "/reference/objects/smartfolder-personal/index.html"
---

## Purpose

Smart Folders are used to organize your core network services data. Depending on your administrative roles and business needs, you can filter your data object types, names, extensible attributes and discovered data and then place the filtered results in a Smart Folder.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/smartfolder:personal` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/smartfolder:personal` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `name`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-400-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-400-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-400-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-400-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-400-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-400-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-400-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-400-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-400-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-400-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/smartfolder:personal?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-400-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-400-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/smartfolder:personal"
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
<div id="tabs-400-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-400-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/smartfolder:personal?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-400-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-400-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/smartfolder:personal?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-401-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-401-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-401-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-401-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-401-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-401-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-401-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-401-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-401-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-401-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "name": "<name>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/smartfolder:personal"
```

</div>
<div id="tabs-401-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-401-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "name": "<name>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/smartfolder:personal",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-401-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-401-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "name": "<name>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/smartfolder:personal"
```

</div>
<div id="tabs-401-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-401-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "name": "<name>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/smartfolder:personal"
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
    "_ref": "smartfolder:personal/<object-reference>",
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

<section id="smartfolder-personal-personal-smart-folder-object">

<p>Smart Folders are used to organize your core network services data.
Depending on your administrative roles and business needs, you can filter
your data object types, names, extensible attributes and discovered data
and then place the filtered results in a Smart Folder.</p>
<p>The personal Smart Folder is used to Smart Folders available only to a
administrator that have created the Smart Folder.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to smartfolder:personal are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the personal Smart Folder object reference has the
following components:</p>
<blockquote><ul>
<li><p>The name of the personal Smart Folder</p></li>
<li><p>Flag that indicates whether personal Smart Folder is a Global Smart         Folder shortcut</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>smartfolder:personal/
ZG5zLm9wdGlvbl9kZWZpbml0aW9uJGluZm8uLmZhbHNlLjI1Mg:SF1/false</p>
</dd>
</dl>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Global search (searches via <a href="#legacy-link-">the search object</a>)</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>
</section>
<section id="fields">
<h2>Fields</h2>
<p>These fields are actual members of the object;
thus, they can be requested by using _return_fields,
if the fields are readable.</p>
<p>The basic version of the object contains the field(s): <strong>comment, is_shortcut, name</strong>.</p>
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
</tbody>
</table>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="smartfolder:personal.comment">
comment</dt>
<dd></dd></dl>

<p>The personal Smart Folder descriptive comment.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The comment is part of the base object.</p>
</section>
<section id="group-bys">
<h3>group_bys</h3>
<dl class="wapi attribute">
<dt id="smartfolder:personal.group_bys">
group_bys</dt>
<dd></dd></dl>

<p>The personal Smart Folder groupping rules.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Smart Folder group by structure</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="is-shortcut">
<h3>is_shortcut</h3>
<dl class="wapi attribute">
<dt id="smartfolder:personal.is_shortcut">
is_shortcut</dt>
<dd></dd></dl>

<p>Determines whether the personal Smart Folder is a shortcut.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The is_shortcut is part of the base object.</p>
<p>The is_shortcut cannot be updated.</p>
<p>is_shortcut cannot be written.</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="smartfolder:personal.name">
name</dt>
<dd></dd></dl>

<p>The personal Smart Folder name.</p>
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
<p>The name is part of the base object.</p>
</section>
<section id="query-items">
<h3>query_items</h3>
<dl class="wapi attribute">
<dt id="smartfolder:personal.query_items">
query_items</dt>
<dd></dd></dl>

<p>The personal Smart Folder filter queries.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Smart Folder query item structure</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>[ { &#39;field_type&#39;: &#39;NORMAL&#39;,
&#39;name&#39;: &#39;type&#39;,
&#39;op_match&#39;: True,
&#39;operator&#39;: &#39;EQ&#39;,
&#39;value&#39;: {&#39;value_string&#39;: &#39;Network/Zone/Range/Member&#39;},
&#39;value_type&#39;: &#39;ENUM&#39;}]
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
</section>
<section id="function-calls">
<h2>Function Calls</h2>
<section id="save-as">
<h3>save_as</h3>
<p>This function is used to create a shortcut to a Personal Smart Folder
or to create a complete copy of the Personal Smart Folder and save it
either as another Personal Smart Folder or as a Global Smart Folder.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>global_flag</strong> ( Bool. )
Determines whether to save Smart Folder as Global Smart Folder.
The default value is “False”.</p>
<p><strong>is_shortcut</strong> ( Bool. )
Determines whether the complete copy of the Smart Folder will be
created or only a shortcut.
The default value is “False”.</p>
<p><strong>name</strong> ( String. )
The newly created Smart Folder name.
The default value is “None”.</p>
<p><strong>Output fields</strong></p>
<p><strong>result</strong> ( String. )
The resulting Smart Folder object.</p>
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
<tr class="row-even"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>group_bys</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>is_shortcut</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>query_items</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
</section>
