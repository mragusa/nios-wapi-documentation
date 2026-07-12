---
layout: "layouts/object.njk"
title: "parentalcontrol:blockingpolicy : Parental control blocking policy object."
objectName: "parentalcontrol:blockingpolicy"
objectTitle: "Parental control blocking policy object"
description: "This object represents a set of parental control properties for blocking policy."
sourcePath: "objects/parentalcontrol.blockingpolicy.html"
permalink: "/reference/objects/parentalcontrol-blockingpolicy/index.html"
---

<span id="module-parentalcontrol:blockingpolicy"></span><span id="parentalcontrol-blockingpolicy-parental-control-blocking-policy-object"></span>

## Purpose

This object represents a set of parental control properties for blocking policy.

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/parentalcontrol:blockingpolicy` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/parentalcontrol:blockingpolicy` | Create operation against the object collection. Request body contains writable fields. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |
| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `name`
- `value`

<span id="object-reference"></span>

## Object References

<p>References to parentalcontrol:blockingpolicy are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the parentalcontrol:blockingpolicy object
reference has the following components:</p>
<blockquote><ul>
<li><p>The name of the blocking policy.</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><dl>
<dt>“parentalcontrol:blockingpolicy/</dt><dd><p>b25lLmltY19ibG9ja2luZ19wb2xpY3kkQmxvY2tpbmc:Blocking”</p>
</dd>
</dl>
</dd>
</dl>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Global search (searches via <a href="#legacy-link">the search object</a>)</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

<span id="search-only-fields"></span><span id="delete-arguments"></span><span id="delete-arguments-list"></span>

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only and search-only distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`name`](#field-name) | String. Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`value`](#field-value) | String. Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="parentalcontrol-blockingpolicy-name"></span><span id="parentalcontrol:blockingpolicy.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The name of the blocking policy.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The name is part of the base object.</p></div>

#### name Examples

<div class="field-examples" data-field-example="field-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/parentalcontrol:blockingpolicy?name=%3Cname%3E
```

Request body example:

```json
{
  "name": "<name>"
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:blockingpolicy/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-value">
<span id="value"></span><span id="parentalcontrol-blockingpolicy-value"></span><span id="parentalcontrol:blockingpolicy.value"></span>

<h3 id="field-value"><code>value</code></h3>

<p>The 32 bit hex value of the blocking policy.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The value is part of the base object.</p></div>

#### value Examples

<div class="field-examples" data-field-example="field-value">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/parentalcontrol:blockingpolicy?value=%3Cvalue%3E
```

Request body example:

```json
{
  "value": "<value>"
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:blockingpolicy/<object-reference>",
  "value": "<value>"
}
```

</div>

</section>

## Examples

### Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-391-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-391-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-391-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-391-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-391-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-391-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-391-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-391-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-391-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-391-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/parentalcontrol:blockingpolicy?_return_fields=name%2Cvalue&_max_results=25"
```

</div>
<div id="tabs-391-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-391-python-tab" data-language="python">

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/parentalcontrol:blockingpolicy"
params = {"_return_fields": "name,value", "_max_results": 25}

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
<div id="tabs-391-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-391-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/parentalcontrol:blockingpolicy?_return_fields=name%2Cvalue&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-391-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-391-powershell-tab" data-language="powershell">

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/parentalcontrol:blockingpolicy?_return_fields=name%2Cvalue&_max_results=25"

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
<button id="tabs-392-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-392-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-392-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-392-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-392-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-392-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-392-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-392-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-392-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-392-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "name": "<name>",   "value": "<value>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/parentalcontrol:blockingpolicy"
```

</div>
<div id="tabs-392-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-392-python-tab" data-language="python">

```python
import os
import requests

payload = {
  "name": "<name>",
  "value": "<value>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/parentalcontrol:blockingpolicy",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-392-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-392-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "name": "<name>",   "value": "<value>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/parentalcontrol:blockingpolicy"
```

</div>
<div id="tabs-392-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-392-powershell-tab" data-language="powershell">

```powershell
$Body = @'
{
  "name": "<name>",
  "value": "<value>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/parentalcontrol:blockingpolicy"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body
```

</div>
</div>

### Update Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-393-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-393-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-393-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-393-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-393-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-393-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-393-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-393-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-393-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-393-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "name": "<name>",   "value": "<value>" }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-393-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-393-python-tab" data-language="python">

```python
import os
import requests

payload = {
  "name": "<name>",
  "value": "<value>"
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
<div id="tabs-393-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-393-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "name": "<name>",   "value": "<value>" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-393-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-393-powershell-tab" data-language="powershell">

```powershell
$Body = @'
{
  "name": "<name>",
  "value": "<value>"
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
    "_ref": "parentalcontrol:blockingpolicy/<object-reference>",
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

<h1>parentalcontrol:blockingpolicy : Parental control blocking policy object.</h1>
<p>This object represents a set of parental control properties for
blocking policy.</p>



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
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>value</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
