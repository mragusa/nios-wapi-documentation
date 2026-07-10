---
layout: "layouts/object.njk"
title: "ldap_auth_service : The LDAP authentication service object."
objectName: "ldap_auth_service"
objectTitle: "The LDAP authentication service object"
description: "LDAP (Lightweight Directory Access Protocol) is an internet protocol for accessing distributed directory services. The appliance can authenticate admin accounts by verifying user names and passwords against LDAP. This object is used to configure the LDAP authentication service."
sourcePath: "current/10.113.21.71/wapidoc/objects/ldap_auth_service.html"
permalink: "/reference/objects/ldap-auth-service/index.html"
---

## Purpose

LDAP (Lightweight Directory Access Protocol) is an internet protocol for accessing distributed directory services. The appliance can authenticate admin accounts by verifying user names and passwords against LDAP. This object is used to configure the LDAP authentication service.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/ldap_auth_service` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/ldap_auth_service` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `ldap_user_attribute`
- `name`
- `recovery_interval`
- `retries`
- `servers`
- `timeout`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-204-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-204-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-204-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-204-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-204-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-204-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-204-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-204-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-204-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-204-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/ldap_auth_service?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-204-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-204-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/ldap_auth_service"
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
<div id="tabs-204-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-204-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/ldap_auth_service?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-204-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-204-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/ldap_auth_service?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-205-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-205-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-205-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-205-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-205-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-205-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-205-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-205-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-205-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-205-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "ldap_user_attribute": "<ldap_user_attribute>",   "name": "<name>",   "recovery_interval": "<recovery_interval>",   "retries": "<retries>",   "servers": "<servers>",   "timeout": "<timeout>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/ldap_auth_service"
```

</div>
<div id="tabs-205-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-205-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "ldap_user_attribute": "<ldap_user_attribute>",
  "name": "<name>",
  "recovery_interval": "<recovery_interval>",
  "retries": "<retries>",
  "servers": "<servers>",
  "timeout": "<timeout>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/ldap_auth_service",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-205-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-205-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "ldap_user_attribute": "<ldap_user_attribute>",   "name": "<name>",   "recovery_interval": "<recovery_interval>",   "retries": "<retries>",   "servers": "<servers>",   "timeout": "<timeout>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/ldap_auth_service"
```

</div>
<div id="tabs-205-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-205-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "ldap_user_attribute": "<ldap_user_attribute>",
  "name": "<name>",
  "recovery_interval": "<recovery_interval>",
  "retries": "<retries>",
  "servers": "<servers>",
  "timeout": "<timeout>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/ldap_auth_service"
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
    "_ref": "ldap_auth_service/<object-reference>",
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

<section id="ldap-auth-service-the-ldap-authentication-service-object">

<p>LDAP (Lightweight Directory Access Protocol) is an internet protocol for
accessing distributed directory services. The appliance can authenticate
admin accounts by verifying user names and passwords against LDAP. This
object is used to configure the LDAP authentication service.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to ldap_auth_service are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the LDAP authentication service object has following
components:</p>
<blockquote><ul>
<li><p>The name of the LDAP authentication service</p></li>
</ul>
</blockquote>
<p>Example: ldap_auth_service/ZG5zLm5ldHdvcmtfdmlldyQxMTk:LDAPAuth</p>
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
<p>The basic version of the object contains the field(s): <strong>comment, disable, ldap_user_attribute, mode, name</strong>.</p>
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
<tr class="row-even"><td><p>ldap_user_attribute</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td></td>
</tr>
<tr class="row-even"><td><p>recovery_interval</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>retries</p></td>
<td></td>
</tr>
<tr class="row-even"><td><p>servers</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>timeout</p></td>
<td></td>
</tr>
</tbody>
</table>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="ldap_auth_service.comment">
comment</dt>
<dd></dd></dl>

<p>The LDAP descriptive comment.</p>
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
<dt id="ldap_auth_service.disable">
disable</dt>
<dd></dd></dl>

<p>Determines if the LDAP authentication service is disabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The disable is part of the base object.</p>
</section>
<section id="ea-mapping">
<h3>ea_mapping</h3>
<dl class="wapi attribute">
<dt id="ldap_auth_service.ea_mapping">
ea_mapping</dt>
<dd></dd></dl>

<p>The mapping LDAP fields to extensible attributes.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">The LDAP extensible attribute mapping</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ldap-group-attribute">
<h3>ldap_group_attribute</h3>
<dl class="wapi attribute">
<dt id="ldap_auth_service.ldap_group_attribute">
ldap_group_attribute</dt>
<dd></dd></dl>

<p>The name of the LDAP attribute that defines group membership.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>memberOf</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ldap-group-authentication-type">
<h3>ldap_group_authentication_type</h3>
<dl class="wapi attribute">
<dt id="ldap_auth_service.ldap_group_authentication_type">
ldap_group_authentication_type</dt>
<dd></dd></dl>

<p>The LDAP group authentication type.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>GROUP_ATTRIBUTE</p></li>
<li><p>POSIX_GROUP</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>GROUP_ATTRIBUTE</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ldap-user-attribute">
<h3>ldap_user_attribute</h3>
<dl class="wapi attribute">
<dt id="ldap_auth_service.ldap_user_attribute">
ldap_user_attribute</dt>
<dd></dd></dl>

<p>The LDAP userid attribute that is used for search.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The ldap_user_attribute is part of the base object.</p>
</section>
<section id="mode">
<h3>mode</h3>
<dl class="wapi attribute">
<dt id="ldap_auth_service.mode">
mode</dt>
<dd></dd></dl>

<p>The LDAP authentication mode.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>ORDERED_LIST</p></li>
<li><p>ROUND_ROBIN</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>ORDERED_LIST</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The mode is part of the base object.</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="ldap_auth_service.name">
name</dt>
<dd></dd></dl>

<p>The LDAP authentication service name.</p>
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
<dt id="ldap_auth_service.recovery_interval">
recovery_interval</dt>
<dd></dd></dl>

<p>The period of time in seconds to wait before trying to contact a LDAP
server that has been marked as ‘DOWN’.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="retries">
<h3>retries</h3>
<dl class="wapi attribute">
<dt id="ldap_auth_service.retries">
retries</dt>
<dd></dd></dl>

<p>The maximum number of LDAP authentication attempts.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="search-scope">
<h3>search_scope</h3>
<dl class="wapi attribute">
<dt id="ldap_auth_service.search_scope">
search_scope</dt>
<dd></dd></dl>

<p>The starting point of the LDAP search.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>BASE</p></li>
<li><p>ONELEVEL</p></li>
<li><p>SUBTREE</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>ONELEVEL</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="servers">
<h3>servers</h3>
<dl class="wapi attribute">
<dt id="ldap_auth_service.servers">
servers</dt>
<dd></dd></dl>

<p>The list of LDAP servers used for authentication.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">The LDAP server structure</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="timeout">
<h3>timeout</h3>
<dl class="wapi attribute">
<dt id="ldap_auth_service.timeout">
timeout</dt>
<dd></dd></dl>

<p>The LDAP authentication timeout in seconds.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
</section>
<section id="function-calls">
<h2>Function Calls</h2>
<section id="check-ldap-server-settings">
<h3>check_ldap_server_settings</h3>
<p>Test connectivity to LDAP server.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>ldap_authservice</strong> ( String. )
The name of the parent LDAP authentication service.</p>
<p><strong>ldap_server</strong> ( A/An <a href="/reference/structs/">The LDAP server structure</a> struct. ). This parameter is mandatory.
The LDAP server which will be tested. The ‘disable’ flag is ignored.</p>
<p><strong>timeout</strong> ( Unsigned integer. )
The timeout in seconds.
The default value is “5”.</p>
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
<tr class="row-even"><td><p>ea_mapping</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ldap_group_attribute</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ldap_group_authentication_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ldap_user_attribute</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>mode</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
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
<tr class="row-even"><td><p>recovery_interval</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>retries</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>search_scope</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>servers</p></td>
<td><p>[struct]</p></td>
<td><p>Y</p></td>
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
