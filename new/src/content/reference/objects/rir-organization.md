---
layout: "layouts/object.njk"
title: "rir:organization : Regional Internet Registry organization object."
objectName: "rir:organization"
objectTitle: "Regional Internet Registry organization object"
description: "An RIR organization provides information about an entity that has registered a network resource in the RIPE database. This entity can be a company (such as an ISP), a nonprofit group, or an individual. You can add RIR organizations defined in the RIPE database and start managing their data through NIOS."
sourcePath: "current/10.113.21.71/wapidoc/objects/rir.organization.html"
permalink: "/reference/objects/rir-organization/index.html"
---

## Purpose

An RIR organization provides information about an entity that has registered a network resource in the RIPE database. This entity can be a company (such as an ISP), a nonprofit group, or an individual. You can add RIR organizations defined in the RIPE database and start managing their data through NIOS.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/rir:organization` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/rir:organization` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `extattrs`
- `id`
- `maintainer`
- `name`
- `password`
- `rir`
- `sender_email`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-370-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-370-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-370-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-370-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-370-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-370-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-370-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-370-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-370-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-370-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/rir:organization?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-370-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-370-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/rir:organization"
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
<div id="tabs-370-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-370-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/rir:organization?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-370-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-370-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/rir:organization?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-371-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-371-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-371-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-371-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-371-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-371-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-371-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-371-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-371-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-371-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "extattrs": "<extattrs>",   "id": "<id>",   "maintainer": "<maintainer>",   "name": "<name>",   "password": "<password>",   "rir": "<rir>",   "sender_email": "<sender_email>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/rir:organization"
```

</div>
<div id="tabs-371-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-371-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "extattrs": "<extattrs>",
  "id": "<id>",
  "maintainer": "<maintainer>",
  "name": "<name>",
  "password": "<password>",
  "rir": "<rir>",
  "sender_email": "<sender_email>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/rir:organization",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-371-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-371-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "extattrs": "<extattrs>",   "id": "<id>",   "maintainer": "<maintainer>",   "name": "<name>",   "password": "<password>",   "rir": "<rir>",   "sender_email": "<sender_email>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/rir:organization"
```

</div>
<div id="tabs-371-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-371-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "extattrs": "<extattrs>",
  "id": "<id>",
  "maintainer": "<maintainer>",
  "name": "<name>",
  "password": "<password>",
  "rir": "<rir>",
  "sender_email": "<sender_email>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/rir:organization"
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
    "_ref": "rir:organization/<object-reference>",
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

<section id="rir-organization-regional-internet-registry-organization-object">

<p>An RIR organization provides information about an entity that has
registered a network resource in the RIPE database. This entity can be a
company (such as an ISP), a nonprofit group, or an individual. You can add
RIR organizations defined in the RIPE database and start managing their
data through NIOS.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to rir:organization are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the rir:organization object reference has the following
components:</p>
<blockquote><ul>
<li><p>The name of Regional Internet Registry</p></li>
<li><p>The RIR organization identifier</p></li>
<li><p>The name of the RIR organization</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>rir/ZG5zLm9wdGlvbl9kZWZpbml0aW9uJGluZm8uLmZhbHNlLjI1Mg:RIPE/
ORG-MC2-RIPE/rir_org1</p>
</dd>
</dl>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>
</section>
<section id="fields">
<h2>Fields</h2>
<p>These fields are actual members of the object;
thus, they can be requested by using _return_fields,
if the fields are readable.</p>
<p>The basic version of the object contains the field(s): <strong>id, maintainer, name, rir, sender_email</strong>.</p>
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
<tr class="row-even"><td><p>extattrs</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>id</p></td>
<td></td>
</tr>
<tr class="row-even"><td><p>maintainer</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td></td>
</tr>
<tr class="row-even"><td><p>password</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>rir</p></td>
<td></td>
</tr>
<tr class="row-even"><td><p>sender_email</p></td>
<td></td>
</tr>
</tbody>
</table>
<section id="extattrs">
<h3>extattrs</h3>
<dl class="wapi attribute">
<dt id="rir:organization.extattrs">
extattrs</dt>
<dd></dd></dl>

<p>Extensible attributes associated with the object.</p>
<p>For valid values for extensible attributes,
see <a href="/workflows/extensible-attributes/">the following information</a>.</p>
<p><strong>Type</strong></p>
<p>Extensible attributes.</p>
<p>This field allows +/- to be specified as part of the field name when updating the object, see <a href="/workflows/extensible-attributes/">the following information</a>.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>For how to search extensible attributes, see <a href="/workflows/extensible-attributes/">the following information</a>.</p>
</section>
<section id="id">
<h3>id</h3>
<dl class="wapi attribute">
<dt id="rir:organization.id">
id</dt>
<dd></dd></dl>

<p>The RIR organization identifier.</p>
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
<p>The id is part of the base object.</p>
</section>
<section id="maintainer">
<h3>maintainer</h3>
<dl class="wapi attribute">
<dt id="rir:organization.maintainer">
maintainer</dt>
<dd></dd></dl>

<p>The RIR organization maintainer.</p>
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
<p>The maintainer is part of the base object.</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="rir:organization.name">
name</dt>
<dd></dd></dl>

<p>The RIR organization name.</p>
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
<section id="password">
<h3>password</h3>
<dl class="wapi attribute">
<dt id="rir:organization.password">
password</dt>
<dd></dd></dl>

<p>The password for the maintainer of RIR organization.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>password is not readable.</p>
</section>
<section id="rir">
<h3>rir</h3>
<dl class="wapi attribute">
<dt id="rir:organization.rir">
rir</dt>
<dd></dd></dl>

<p>The RIR associated with RIR organization.</p>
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
<p>The rir is part of the base object.</p>
</section>
<section id="sender-email">
<h3>sender_email</h3>
<dl class="wapi attribute">
<dt id="rir:organization.sender_email">
sender_email</dt>
<dd></dd></dl>

<p>The sender e-mail address for RIR organization.</p>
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
<p>The sender_email is part of the base object.</p>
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
<tr class="row-even"><td><p>extattrs</p></td>
<td><p>Extattr</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>ext</p></td>
</tr>
<tr class="row-odd"><td><p>id</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>maintainer</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>password</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>rir</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>sender_email</p></td>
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
