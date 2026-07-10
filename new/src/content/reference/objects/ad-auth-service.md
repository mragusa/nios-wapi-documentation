---
layout: "layouts/object.njk"
title: "ad_auth_service : Active Directory Authentication Service object."
objectName: "ad_auth_service"
objectTitle: "Active Directory Authentication Service object"
description: "This object allows you to specify an Active Directory (AD) authentication method and the AD authentication servers that Infoblox uses to authenticate administrators."
sourcePath: "current/10.113.21.71/wapidoc/objects/ad_auth_service.html"
permalink: "/reference/objects/ad-auth-service/index.html"
---

## Purpose

This object allows you to specify an Active Directory (AD) authentication method and the AD authentication servers that Infoblox uses to authenticate administrators.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/ad_auth_service` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/ad_auth_service` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `ad_domain`
- `domain_controllers`
- `name`
- `timeout`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-6-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-6-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-6-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-6-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-6-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-6-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-6-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-6-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-6-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-6-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/ad_auth_service?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-6-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-6-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/ad_auth_service"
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
<div id="tabs-6-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-6-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/ad_auth_service?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-6-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-6-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/ad_auth_service?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-7-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-7-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-7-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-7-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-7-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-7-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-7-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-7-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-7-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-7-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "ad_domain": "<ad_domain>",   "domain_controllers": "<domain_controllers>",   "name": "<name>",   "timeout": "<timeout>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/ad_auth_service"
```

</div>
<div id="tabs-7-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-7-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "ad_domain": "<ad_domain>",
  "domain_controllers": "<domain_controllers>",
  "name": "<name>",
  "timeout": "<timeout>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/ad_auth_service",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-7-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-7-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "ad_domain": "<ad_domain>",   "domain_controllers": "<domain_controllers>",   "name": "<name>",   "timeout": "<timeout>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/ad_auth_service"
```

</div>
<div id="tabs-7-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-7-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "ad_domain": "<ad_domain>",
  "domain_controllers": "<domain_controllers>",
  "name": "<name>",
  "timeout": "<timeout>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/ad_auth_service"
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
    "_ref": "ad_auth_service/<object-reference>",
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

<section id="ad-auth-service-active-directory-authentication-service-object">

<p>This object allows you to specify an Active Directory (AD) authentication
method and the AD authentication servers that Infoblox uses to authenticate
administrators.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to ad_auth_service are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of the Active Directory Authentication Service object
reference has the following components:</p>
<ul>
<li><p>The name of the Active Directory authentication service.</p></li>
</ul>
<p>Example: ad_auth_service/ZG5zLm5ldHdvcmtfdmlldyQxMTk:Infoblox</p>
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
<p>The basic version of the object contains the field(s): <strong>name</strong>.</p>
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
<tr class="row-even"><td><p>ad_domain</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>domain_controllers</p></td>
<td></td>
</tr>
<tr class="row-even"><td><p>name</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>timeout</p></td>
<td></td>
</tr>
</tbody>
</table>
<section id="ad-domain">
<h3>ad_domain</h3>
<dl class="wapi attribute">
<dt id="ad_auth_service.ad_domain">
ad_domain</dt>
<dd></dd></dl>

<p>The Active Directory domain to which this server belongs.</p>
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
</section>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="ad_auth_service.comment">
comment</dt>
<dd></dd></dl>

<p>The descriptive comment for the AD authentication service.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
</section>
<section id="disabled">
<h3>disabled</h3>
<dl class="wapi attribute">
<dt id="ad_auth_service.disabled">
disabled</dt>
<dd></dd></dl>

<p>Determines if Active Directory Authentication Service is disabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="domain-controllers">
<h3>domain_controllers</h3>
<dl class="wapi attribute">
<dt id="ad_auth_service.domain_controllers">
domain_controllers</dt>
<dd></dd></dl>

<p>The AD authentication server list.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Active Directory Authentication Server</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="ad_auth_service.name">
name</dt>
<dd></dd></dl>

<p>The AD authentication service name.</p>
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
<section id="nested-group-querying">
<h3>nested_group_querying</h3>
<dl class="wapi attribute">
<dt id="ad_auth_service.nested_group_querying">
nested_group_querying</dt>
<dd></dd></dl>

<p>Determines whether the nested group querying is enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="timeout">
<h3>timeout</h3>
<dl class="wapi attribute">
<dt id="ad_auth_service.timeout">
timeout</dt>
<dd></dd></dl>

<p>The number of seconds that the appliance waits for a response
from the AD server.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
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
<tr class="row-even"><td><p>ad_domain</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>disabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>domain_controllers</p></td>
<td><p>[struct]</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>nested_group_querying</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>timeout</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
</section>
