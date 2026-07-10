---
layout: "layouts/object.njk"
title: "recordnamepolicy : Record name policy object."
objectName: "recordnamepolicy"
objectTitle: "Record name policy object"
description: "You can enforce naming policy for the hostnames of A, AAAA, Host, MX, NS and bulk host records based on user-defined or default patterns. For MX and NS records, the hostname restrictions apply to the text in the RDATA field of the resource record name. Records that you created before you enabled the hostname checking policy need not to comply with the hostname restriction that you specify."
sourcePath: "current/10.113.21.71/wapidoc/objects/recordnamepolicy.html"
permalink: "/reference/objects/recordnamepolicy/index.html"
---

## Purpose

You can enforce naming policy for the hostnames of A, AAAA, Host, MX, NS and bulk host records based on user-defined or default patterns. For MX and NS records, the hostname restrictions apply to the text in the RDATA field of the resource record name. Records that you created before you enabled the hostname checking policy need not to comply with the hostname restriction that you specify.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/recordnamepolicy` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/recordnamepolicy` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `name`
- `regex`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-364-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-364-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-364-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-364-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-364-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-364-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-364-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-364-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-364-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-364-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/recordnamepolicy?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-364-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-364-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/recordnamepolicy"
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
<div id="tabs-364-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-364-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/recordnamepolicy?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-364-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-364-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/recordnamepolicy?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-365-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-365-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-365-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-365-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-365-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-365-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-365-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-365-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-365-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-365-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "name": "<name>",   "regex": "<regex>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/recordnamepolicy"
```

</div>
<div id="tabs-365-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-365-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "name": "<name>",
  "regex": "<regex>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/recordnamepolicy",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-365-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-365-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "name": "<name>",   "regex": "<regex>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/recordnamepolicy"
```

</div>
<div id="tabs-365-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-365-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "name": "<name>",
  "regex": "<regex>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/recordnamepolicy"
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
    "_ref": "recordnamepolicy/<object-reference>",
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

<section id="recordnamepolicy-record-name-policy-object">

<p>You can enforce naming policy for the hostnames of A, AAAA, Host, MX, NS
and bulk host records based on user-defined or default patterns. For MX
and NS records, the hostname restrictions apply to the text in the RDATA
field of the resource record name. Records that you created before you
enabled the hostname checking policy need not to comply with the hostname
restriction that you specify.</p>
<p>The record name policy object contains configuration of the regular
expression hostnames should comply with.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to recordnamepolicy are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the record name policy object reference has
following components:</p>
<blockquote><ul>
<li><p>The name of the record name policy object.</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>recordnamepolicy/
ZG5zLm9wdGlvbl9kZWZpbml0aW9uJGluZm8uLmZhbHNlLjI1Mg:Default</p>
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
<p>The basic version of the object contains the field(s): <strong>is_default, name, regex</strong>.</p>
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
<tr class="row-odd"><td><p>regex</p></td>
<td></td>
</tr>
</tbody>
</table>
<section id="is-default">
<h3>is_default</h3>
<dl class="wapi attribute">
<dt id="recordnamepolicy.is_default">
is_default</dt>
<dd></dd></dl>

<p>Determines whether the record name policy is Grid default.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The is_default is part of the base object.</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="recordnamepolicy.name">
name</dt>
<dd></dd></dl>

<p>The name of the record name policy object.</p>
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
<section id="pre-defined">
<h3>pre_defined</h3>
<dl class="wapi attribute">
<dt id="recordnamepolicy.pre_defined">
pre_defined</dt>
<dd></dd></dl>

<p>Determines whether the record name policy is a predefined one.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The pre_defined cannot be updated.</p>
<p>pre_defined cannot be written.</p>
</section>
<section id="regex">
<h3>regex</h3>
<dl class="wapi attribute">
<dt id="recordnamepolicy.regex">
regex</dt>
<dd></dd></dl>

<p>The POSIX regular expression the record names should match in order to
comply with the record name policy.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The regex is part of the base object.</p>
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
<tr class="row-even"><td><p>is_default</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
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
<tr class="row-odd"><td><p>regex</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
</section>
