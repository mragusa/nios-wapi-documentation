---
layout: "layouts/object.njk"
title: "tacacsplus:authservice : The TACACS+ authentication service object."
objectName: "tacacsplus:authservice"
objectTitle: "The TACACS+ authentication service object"
description: "This object is used to supply configuration for TACACS+ authentication service."
sourcePath: "current/10.113.21.71/wapidoc/objects/tacacsplus.authservice.html"
permalink: "/reference/objects/tacacsplus-authservice/index.html"
---

## Purpose

This object is used to supply configuration for TACACS+ authentication service.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/tacacsplus:authservice` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/tacacsplus:authservice` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `name`
- `servers`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-409-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-409-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-409-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-409-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-409-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-409-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-409-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-409-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-409-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-409-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/tacacsplus:authservice?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-409-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-409-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/tacacsplus:authservice"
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
<div id="tabs-409-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-409-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/tacacsplus:authservice?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-409-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-409-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/tacacsplus:authservice?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-410-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-410-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-410-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-410-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-410-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-410-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-410-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-410-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-410-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-410-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "name": "<name>",   "servers": "<servers>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/tacacsplus:authservice"
```

</div>
<div id="tabs-410-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-410-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "name": "<name>",
  "servers": "<servers>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/tacacsplus:authservice",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-410-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-410-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "name": "<name>",   "servers": "<servers>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/tacacsplus:authservice"
```

</div>
<div id="tabs-410-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-410-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "name": "<name>",
  "servers": "<servers>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/tacacsplus:authservice"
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
    "_ref": "tacacsplus:authservice/<object-reference>",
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

<section id="tacacsplus-authservice-the-tacacs-authentication-service-object">

<p>This object is used to supply configuration for TACACS+ authentication
service.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to tacacsplus:authservice are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of a TACACS+ authentication service has the following
components:</p>
<blockquote><ul>
<li><p>The name of the TACACS+ authentication service.</p></li>
</ul>
</blockquote>
<p>Example: tacacsplus:authservice/ZG5zLm5ldHdvcmtfdmlldyQxMTk:TACACSAuth</p>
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
<p>The basic version of the object contains the field(s): <strong>comment, disable, name</strong>.</p>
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
<tr class="row-odd"><td><p>servers</p></td>
<td></td>
</tr>
</tbody>
</table>
<section id="acct-retries">
<h3>acct_retries</h3>
<dl class="wapi attribute">
<dt id="tacacsplus:authservice.acct_retries">
acct_retries</dt>
<dd></dd></dl>

<p>The number of the accounting retries before giving up and moving on to
the next server.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>0</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="acct-timeout">
<h3>acct_timeout</h3>
<dl class="wapi attribute">
<dt id="tacacsplus:authservice.acct_timeout">
acct_timeout</dt>
<dd></dd></dl>

<p>The accounting retry period in milliseconds.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>1000</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="auth-retries">
<h3>auth_retries</h3>
<dl class="wapi attribute">
<dt id="tacacsplus:authservice.auth_retries">
auth_retries</dt>
<dd></dd></dl>

<p>The number of the authentication/authorization retries before giving up
and moving on to the next server.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>0</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="auth-timeout">
<h3>auth_timeout</h3>
<dl class="wapi attribute">
<dt id="tacacsplus:authservice.auth_timeout">
auth_timeout</dt>
<dd></dd></dl>

<p>The authentication/authorization timeout period in milliseconds.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>5000</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="tacacsplus:authservice.comment">
comment</dt>
<dd></dd></dl>

<p>The TACACS+ authentication service descriptive comment.</p>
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
<section id="disable">
<h3>disable</h3>
<dl class="wapi attribute">
<dt id="tacacsplus:authservice.disable">
disable</dt>
<dd></dd></dl>

<p>Determines whether the TACACS+ authentication service object is
disabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The disable is part of the base object.</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="tacacsplus:authservice.name">
name</dt>
<dd></dd></dl>

<p>The TACACS+ authentication service name.</p>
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
<section id="servers">
<h3>servers</h3>
<dl class="wapi attribute">
<dt id="tacacsplus:authservice.servers">
servers</dt>
<dd></dd></dl>

<p>The list of the TACACS+ servers used for authentication.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">The TACACS+ server structure</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
</section>
<section id="function-calls">
<h2>Function Calls</h2>
<section id="check-tacacsplus-server-settings">
<h3>check_tacacsplus_server_settings</h3>
<p>Test connectivity to the server, authentication and accounting
settings.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>acct_timeout</strong> ( Unsigned integer. )
The accounting timeout in milliseconds.
The default value is “5000”.</p>
<p><strong>auth_timeout</strong> ( Unsigned integer. )
The authentication timeout in milliseconds.
The default value is “5000”.</p>
<p><strong>tacacsplus_authservice</strong> ( String. )
The name of the parent TACACS+ authentication service.</p>
<p><strong>tacacsplus_server</strong> ( A/An <a href="/reference/structs/">The TACACS+ server structure</a> struct. ). This parameter is mandatory.
The TACACS+ server which will be tested. The ‘disable’ flag is ignored.</p>
<p><strong>Output fields</strong></p>
<p><strong>acct_time</strong> ( Unsigned integer. )
The amount of time taken for accounting test in milliseconds.</p>
<p><strong>auth_time</strong> ( Unsigned integer. )
The amount of time taken to authentication test in milliseconds.</p>
<p><strong>error_message</strong> ( String. )
The detailed description of failure.</p>
<p><strong>overall_status</strong> ( String. Valid values are: “SUCCESS”, “FAILED” )
The overall status of the test.</p>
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
<tr class="row-even"><td><p>acct_retries</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>acct_timeout</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>auth_retries</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>auth_timeout</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>disable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>servers</p></td>
<td><p>[struct]</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
</section>
