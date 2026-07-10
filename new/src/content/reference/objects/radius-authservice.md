---
layout: "layouts/object.njk"
title: "radius:authservice : The RADIUS authentication service object."
objectName: "radius:authservice"
objectTitle: "The RADIUS authentication service object"
description: "RADIUS provides authentication, accounting, and authorization functions."
sourcePath: "current/10.113.21.71/wapidoc/objects/radius.authservice.html"
permalink: "/reference/objects/radius-authservice/index.html"
---

## Purpose

RADIUS provides authentication, accounting, and authorization functions.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/radius:authservice` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/radius:authservice` | Create an object when required fields are supplied. |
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
<button id="tabs-282-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-282-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-282-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-282-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-282-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-282-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-282-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-282-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-282-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-282-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/radius:authservice?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-282-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-282-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/radius:authservice"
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
<div id="tabs-282-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-282-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/radius:authservice?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-282-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-282-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/radius:authservice?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-283-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-283-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-283-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-283-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-283-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-283-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-283-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-283-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-283-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-283-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "name": "<name>",   "servers": "<servers>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/radius:authservice"
```

</div>
<div id="tabs-283-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-283-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "name": "<name>",
  "servers": "<servers>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/radius:authservice",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-283-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-283-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "name": "<name>",   "servers": "<servers>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/radius:authservice"
```

</div>
<div id="tabs-283-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-283-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "name": "<name>",
  "servers": "<servers>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/radius:authservice"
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
    "_ref": "radius:authservice/<object-reference>",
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

<section id="radius-authservice-the-radius-authentication-service-object">

<p>RADIUS provides authentication, accounting, and authorization functions.</p>
<p>The NIOS appliance supports authentication using the following RADIUS
servers: FreeRADIUS, Microsoft, Cisco, and Funk.</p>
<p>When NIOS authenticates administrators against RADIUS servers, NIOS acts
similarly to a network access server (NAS), which is a RADIUS client
that sends authentication and accounting requests to a RADIUS server.</p>
<p>To configure NIOS to use one or more RADIUS server groups to authenticate
administrators, do the following:
1. Configure at least one RADIUS authentication server
group (authentication service)
2. Define admin groups for the admins that are authenticated by the
RADIUS servers and specify their privileges and settings
3. Add the RADIUS server groups and the admin groups that match those on
RADIUS server to authentication policy.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to radius:authservice are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of a RADIUS authentication service has the following
components:</p>
<blockquote><ul>
<li><p>The name of the RADIUS authentication service.</p></li>
</ul>
</blockquote>
<p>Example:radius:authservice/ZG5zLm5ldHdvcmtfdmlldyQxMTk:RADIUSAuth</p>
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
<dt id="radius:authservice.acct_retries">
acct_retries</dt>
<dd></dd></dl>

<p>The number of times to attempt to contact an accounting RADIUS server.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>1000</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="acct-timeout">
<h3>acct_timeout</h3>
<dl class="wapi attribute">
<dt id="radius:authservice.acct_timeout">
acct_timeout</dt>
<dd></dd></dl>

<p>The number of seconds to wait for a response from the RADIUS server.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>5000</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="auth-retries">
<h3>auth_retries</h3>
<dl class="wapi attribute">
<dt id="radius:authservice.auth_retries">
auth_retries</dt>
<dd></dd></dl>

<p>The number of times to attempt to contact an authentication RADIUS
server.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>6</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="auth-timeout">
<h3>auth_timeout</h3>
<dl class="wapi attribute">
<dt id="radius:authservice.auth_timeout">
auth_timeout</dt>
<dd></dd></dl>

<p>The number of seconds to wait for a response from the RADIUS server.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>5000</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="cache-ttl">
<h3>cache_ttl</h3>
<dl class="wapi attribute">
<dt id="radius:authservice.cache_ttl">
cache_ttl</dt>
<dd></dd></dl>

<p>The TTL of cached authentication data in seconds.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>3600</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="radius:authservice.comment">
comment</dt>
<dd></dd></dl>

<p>The RADIUS descriptive comment.</p>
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
<dt id="radius:authservice.disable">
disable</dt>
<dd></dd></dl>

<p>Determines whether the RADIUS authentication service is disabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The disable is part of the base object.</p>
</section>
<section id="enable-cache">
<h3>enable_cache</h3>
<dl class="wapi attribute">
<dt id="radius:authservice.enable_cache">
enable_cache</dt>
<dd></dd></dl>

<p>Determines whether the authentication cache is enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="mode">
<h3>mode</h3>
<dl class="wapi attribute">
<dt id="radius:authservice.mode">
mode</dt>
<dd></dd></dl>

<p>The way to contact the RADIUS server.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>HUNT_GROUP</p></li>
<li><p>ROUND_ROBIN</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>HUNT_GROUP</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="radius:authservice.name">
name</dt>
<dd></dd></dl>

<p>The RADIUS authentication service name.</p>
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
<section id="recovery-interval">
<h3>recovery_interval</h3>
<dl class="wapi attribute">
<dt id="radius:authservice.recovery_interval">
recovery_interval</dt>
<dd></dd></dl>

<p>The time period to wait before retrying a server that
has been marked as down.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>30</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="servers">
<h3>servers</h3>
<dl class="wapi attribute">
<dt id="radius:authservice.servers">
servers</dt>
<dd></dd></dl>

<p>The ordered list of RADIUS authentication servers.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">The RADIUS authentication server structure</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
</section>
<section id="function-calls">
<h2>Function Calls</h2>
<section id="check-radius-server-settings">
<h3>check_radius_server_settings</h3>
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
<p><strong>radius_authservice</strong> ( String. )
The name of the parent RADIUS authentication service.</p>
<p><strong>radius_server</strong> ( A/An <a href="/reference/structs/">The RADIUS authentication server structure</a> struct. ). This parameter is mandatory.
The RADIUS server which will be tested. The ‘disable’ flag is ignored.</p>
<p><strong>Output fields</strong></p>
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
<tr class="row-even"><td><p>cache_ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>disable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_cache</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>mode</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>recovery_interval</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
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
