---
layout: "layouts/object.njk"
title: "discovery:credentialgroup : The Credential group object."
objectName: "discovery:credentialgroup"
objectTitle: "The Credential group object"
description: "This object provides information about the Credential group."
sourcePath: "current/10.113.21.71/wapidoc/objects/discovery.credentialgroup.html"
permalink: "/reference/objects/discovery-credentialgroup/index.html"
---

## Purpose

This object provides information about the Credential group.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/discovery:credentialgroup` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/discovery:credentialgroup` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

This object has no required create fields documented in the source reference, or creation is not supported.

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-57-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-57-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-57-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-57-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-57-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-57-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-57-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-57-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-57-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-57-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/discovery:credentialgroup?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-57-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-57-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/discovery:credentialgroup"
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
<div id="tabs-57-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-57-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/discovery:credentialgroup?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-57-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-57-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/discovery:credentialgroup?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-58-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-58-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-58-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-58-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-58-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-58-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-58-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-58-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-58-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-58-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{}' \
  "https://${WAPI_HOST}/wapi/v2.13.7/discovery:credentialgroup"
```

</div>
<div id="tabs-58-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-58-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/discovery:credentialgroup",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-58-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-58-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{}'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/discovery:credentialgroup"
```

</div>
<div id="tabs-58-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-58-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/discovery:credentialgroup"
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
    "_ref": "discovery:credentialgroup/<object-reference>",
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

<section id="discovery-credentialgroup-the-credential-group-object">

<p>This object provides information about the Credential group.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to discovery:credentialgroup are <a href="/getting-started/overview/">object references</a>.</p>
<p>Example: discovery:credentialgroup/ZGlzY292ZXJ5LmNyZWRlbnRpYWxfZ3JvdXAkMTU:default</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Global search (searches via <a href="#legacy-link-">the search object</a>)</p></li>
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
<p>The basic version of the object contains the field(s): <strong>name</strong>.</p>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="discovery:credentialgroup.name">
name</dt>
<dd></dd></dl>

<p>The name of the Credential group.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The name is part of the base object.</p>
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
<tr class="row-even"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
</section>
