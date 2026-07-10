---
layout: "layouts/object.njk"
title: "request : WAPI handler object."
objectName: "request"
objectTitle: "WAPI handler object"
description: "This object allows the control of WAPI through a single entry point. The object supports only the POST method and does not support URI arguments."
sourcePath: "current/10.113.21.71/wapidoc/objects/request.html"
permalink: "/reference/objects/request/index.html"
---

## Purpose

This object allows the control of WAPI through a single entry point. The object supports only the POST method and does not support URI arguments.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/request` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/request` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Not supported for this object. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Not supported for this object. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

This object has no required create fields documented in the source reference, or creation is not supported.

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-366-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-366-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-366-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-366-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-366-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-366-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-366-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-366-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-366-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-366-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/request?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-366-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-366-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/request"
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
<div id="tabs-366-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-366-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/request?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-366-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-366-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/request?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-367-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-367-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-367-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-367-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-367-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-367-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-367-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-367-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-367-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-367-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{}' \
  "https://${WAPI_HOST}/wapi/v2.13.7/request"
```

</div>
<div id="tabs-367-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-367-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/request",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-367-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-367-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{}'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/request"
```

</div>
<div id="tabs-367-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-367-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/request"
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
    "_ref": "request/<object-reference>",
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

<section id="request-wapi-handler-object">

<p>This object allows the control of WAPI through a single entry point.
The object supports only the POST method and does not support URI arguments.</p>
<p><strong>Single object body requests</strong></p>
<p>The following fields are supported for single object body requests:</p>
<table class="docutils align-default">
<colgroup>
<col />
<col />
</colgroup>
<thead>
<tr class="row-odd"><th class="head"><p>Field</p></th>
<th class="head"><p>Description</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even"><td><p>data</p></td>
<td><p>Dictionary. Data that is dependent on the method and is
sent in the body of a normal WAPI request.</p></td>
</tr>
<tr class="row-odd"><td><p>args</p></td>
<td><p>Dictionary. Arguments for object body requests. These
arguments are appended to the URI in a normal WAPI
request, such as _max_results, _return_fields, etc.</p></td>
</tr>
<tr class="row-even"><td><p>method</p></td>
<td><p>String. Method of the operation (see below for more
information).</p></td>
</tr>
<tr class="row-odd"><td><p>object</p></td>
<td><p>String. The object used for the operation. For a normal
WAPI, this can either be an object type such as ‘network’
for a GET operation, or a WAPI object such as
‘network/dAs4…’ for a PUT operation.</p></td>
</tr>
</tbody>
</table>
<p>Single object body requests can be used for any supported WAPI operations,
including scheduling and approval. Scheduling and approval specific options
should be added to the arguments field of the request.</p>
<p>Only HTTP methods (GET, PUT, DELETE and POST) are valid methods for the
single object body requests.</p>
<p>For a single object body request example, see <a href="/reference/request-body-samples/">the sample code section
in the manual</a>.</p>
<p><strong>Multiple object body requests</strong></p>
<p>Multiple object body requests are composed of a list of single requests.
Each single request supports the same fields as the single object body
request (with some limitations) and the following fields:</p>
<table class="docutils align-default">
<colgroup>
<col />
<col />
</colgroup>
<thead>
<tr class="row-odd"><th class="head"><p>Field</p></th>
<th class="head"><p>Description</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even"><td><p>enable_substitution</p></td>
<td><p>Boolean. Determines if the variables created in the
stated request can be used for the current operation.</p></td>
</tr>
<tr class="row-odd"><td><p>assign_state</p></td>
<td><p>Dictionary. Fields of the result object in the current
operation, which should be saved in the request state
object for the next operation in the multiple object
body request. This also supports saving the extensible
attribute value and a specific array member. See below
for more information.</p></td>
</tr>
<tr class="row-even"><td><p>discard</p></td>
<td><p>Boolean. Result of the current operation will be
skipped and will not be added to the returned result
list.</p></td>
</tr>
</tbody>
</table>
<p>Only the following arguments are supported for each individual request:
‘_function’, ‘_schema’, ‘_return_fields’, ‘_return_fields+’,
‘_return_as_object’, ‘_max_results’.</p>
<p>If the ‘assign_state’ field is set, ‘_return_as_object’ will be
automatically added to the request arguments.</p>
<p>In addition to the standard HTTP methods, single request inside a multiple
object body request can be set to these values:</p>
<table class="docutils align-default">
<colgroup>
<col />
<col />
</colgroup>
<thead>
<tr class="row-odd"><th class="head"><p>Method</p></th>
<th class="head"><p>Description</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even"><td><p>STATE:ASSIGN</p></td>
<td><p>Copy fields in the data object to the state object.</p></td>
</tr>
<tr class="row-odd"><td><p>STATE:DISPLAY</p></td>
<td><p>Added the state object to the returned result list.</p></td>
</tr>
</tbody>
</table>
<p>For a multiple object body request example, see <a href="/reference/request-body-samples/">the sample code
section in the manual</a>.</p>
<p>To save the extensible attribute value to the request state object, the
‘extattrs’ field must be specified in the ‘_return_fields’ argument.
To select and save a specific extensible attribute, prefix the extensible
attribute name with an asterisk (*).
See <a href="/reference/request-body-samples/">an example in the manual</a>.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>This object does not support references.</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Delete</p></li>
<li><p>Read (retrieve)</p></li>
<li><p>Modify (update)</p></li>
<li><p>Function calls</p></li>
<li><p>Permissions</p></li>
<li><p>Global search (searches via <a href="#legacy-link-">the search object</a>)</p></li>
<li><p>Scheduling</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>
</section>
</section>
