---
layout: "layouts/object.njk"
title: "discovery:credentialgroup : The Credential group object."
objectName: "discovery:credentialgroup"
objectTitle: "The Credential group object"
description: "This object provides information about the Credential group."
sourcePath: "objects/discovery.credentialgroup.html"
permalink: "/reference/objects/discovery-credentialgroup/index.html"
---

<span id="module-discovery:credentialgroup"></span><span id="discovery-credentialgroup-the-credential-group-object"></span>

## Purpose

This object provides information about the Credential group.

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/discovery:credentialgroup` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/discovery:credentialgroup` | Create operation against the object collection. Request body contains writable fields. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |
| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

This object has no required create fields documented in the source reference, or creation is not supported.

<span id="object-reference"></span>

## Object References

<p>References to discovery:credentialgroup are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>Example: discovery:credentialgroup/ZGlzY292ZXJ5LmNyZWRlbnRpYWxfZ3JvdXAkMTU:default</p>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Global search (searches via <a href="#legacy-link">the search object</a>)</p></li>
<li><p>Scheduling</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

<span id="search-only-fields"></span><span id="delete-arguments"></span><span id="delete-arguments-list"></span>

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only and search-only distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`name`](#field-name) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="discovery-credentialgroup-name"></span><span id="discovery:credentialgroup.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The name of the Credential group.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The name is part of the base object.</p></div>

#### name Examples

<div class="field-examples" data-field-example="field-name">

Request body example:

```json
{
  "name": "<name>"
}
```

Response field example:

```json
{
  "_ref": "discovery:credentialgroup/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

## Examples

### Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-79-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-79-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-79-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-79-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-79-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-79-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-79-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-79-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-79-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-79-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/discovery:credentialgroup?_return_fields=name&_max_results=25"
```

</div>
<div id="tabs-79-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-79-python-tab" data-language="python">

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/discovery:credentialgroup"
params = {"_return_fields": "name", "_max_results": 25}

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
<div id="tabs-79-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-79-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/discovery:credentialgroup?_return_fields=name&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-79-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-79-powershell-tab" data-language="powershell">

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/discovery:credentialgroup?_return_fields=name&_max_results=25"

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

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-80-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-80-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-80-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-80-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-80-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-80-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-80-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-80-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-80-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-80-curl-tab" data-language="curl">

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
<div id="tabs-80-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-80-python-tab" data-language="python">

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
<div id="tabs-80-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-80-bash-tab" data-language="bash">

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
<div id="tabs-80-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-80-powershell-tab" data-language="powershell">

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

### Update Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-81-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-81-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-81-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-81-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-81-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-81-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-81-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-81-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-81-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-81-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "name": "<name>" }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-81-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-81-python-tab" data-language="python">

```python
import os
import requests

payload = {
  "name": "<name>"
}

response = requests.put(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/<object-reference>",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-81-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-81-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "name": "<name>" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-81-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-81-powershell-tab" data-language="powershell">

```powershell
$Body = @'
{
  "name": "<name>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body
```

</div>
</div>



## Success Response

Successful collection GET requests return matching objects. Successful create, update, and delete operations commonly return an object reference string unless return-field options request an object.

```json
[
  {
    "_ref": "discovery:credentialgroup/<object-reference>",
    "name": "<name>"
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

<h1>discovery:credentialgroup : The Credential group object.</h1>
<p>This object provides information about the Credential group.</p>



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
