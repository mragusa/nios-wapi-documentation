---
layout: "layouts/object.njk"
title: "adminuser : Admin User object."
objectName: "adminuser"
objectTitle: "Admin User object"
description: "An admin account provides access to the Infoblox appliance. An admin account inherits the privileges and properties of the group to which it belongs."
sourcePath: "current/10.113.21.71/wapidoc/objects/adminuser.html"
permalink: "/reference/objects/adminuser/index.html"
---

## Purpose

An admin account provides access to the Infoblox appliance. An admin account inherits the privileges and properties of the group to which it belongs.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/adminuser` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/adminuser` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `admin_groups`
- `name`
- `password`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-12-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-12-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-12-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-12-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-12-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-12-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-12-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-12-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-12-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-12-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/adminuser?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-12-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-12-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/adminuser"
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
<div id="tabs-12-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-12-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/adminuser?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-12-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-12-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/adminuser?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-13-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-13-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-13-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-13-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-13-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-13-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-13-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-13-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-13-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-13-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "admin_groups": "<admin_groups>",   "name": "<name>",   "password": "<password>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/adminuser"
```

</div>
<div id="tabs-13-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-13-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "admin_groups": "<admin_groups>",
  "name": "<name>",
  "password": "<password>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/adminuser",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-13-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-13-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "admin_groups": "<admin_groups>",   "name": "<name>",   "password": "<password>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/adminuser"
```

</div>
<div id="tabs-13-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-13-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "admin_groups": "<admin_groups>",
  "name": "<name>",
  "password": "<password>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/adminuser"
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
    "_ref": "adminuser/<object-reference>",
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

<section id="adminuser-admin-user-object">

<p>An admin account provides access to the Infoblox appliance.
An admin account inherits the privileges and properties of the group
to which it belongs.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to adminuser are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a dmin User properties object reference has the following
components:</p>
<ul>
<li><p>The name of the admin user</p></li>
</ul>
<p>Example: adminuser/ZG5zLm5ldHdvcmtfdmlldyQxMTk:user1</p>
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
<p>The basic version of the object contains the field(s): <strong>admin_groups, comment, name</strong>.</p>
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
<tr class="row-even"><td><p>admin_groups</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td></td>
</tr>
<tr class="row-even"><td><p>password</p></td>
<td><p>See the field description for more information</p></td>
</tr>
</tbody>
</table>
<section id="admin-groups">
<h3>admin_groups</h3>
<dl class="wapi attribute">
<dt id="adminuser.admin_groups">
admin_groups</dt>
<dd></dd></dl>

<p>The names of the Admin Groups to which this Admin User belongs.
Currently, this is limited to only one Admin Group.</p>
<p><strong>Type</strong></p>
<p>String array. The array supports a maximum of 1 element(s).</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The admin_groups is part of the base object.</p>
</section>
<section id="auth-method">
<h3>auth_method</h3>
<dl class="wapi attribute">
<dt id="adminuser.auth_method">
auth_method</dt>
<dd></dd></dl>

<p>Determines the way of authentication</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>KEYPAIR</p></li>
<li><p>KEYPAIR_PASSWORD</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>KEYPAIR</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="auth-type">
<h3>auth_type</h3>
<dl class="wapi attribute">
<dt id="adminuser.auth_type">
auth_type</dt>
<dd></dd></dl>

<p>The authentication type for the admin user.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>LOCAL</p></li>
<li><p>REMOTE</p></li>
<li><p>SAML</p></li>
<li><p>SAML_LOCAL</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>LOCAL</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ca-certificate-issuer">
<h3>ca_certificate_issuer</h3>
<dl class="wapi attribute">
<dt id="adminuser.ca_certificate_issuer">
ca_certificate_issuer</dt>
<dd></dd></dl>

<p>The CA certificate that is used for user lookup
during authentication.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="client-certificate-serial-number">
<h3>client_certificate_serial_number</h3>
<dl class="wapi attribute">
<dt id="adminuser.client_certificate_serial_number">
client_certificate_serial_number</dt>
<dd></dd></dl>

<p>The serial number of the client certificate.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="adminuser.comment">
comment</dt>
<dd></dd></dl>

<p>Comment for the admin user; maximum 256 characters.</p>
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
<p><strong>Notes</strong></p>
<p>The comment is part of the base object.</p>
</section>
<section id="disable">
<h3>disable</h3>
<dl class="wapi attribute">
<dt id="adminuser.disable">
disable</dt>
<dd></dd></dl>

<p>Determines whether the admin user is disabled or not. When this is set
to False, the admin user is enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="email">
<h3>email</h3>
<dl class="wapi attribute">
<dt id="adminuser.email">
email</dt>
<dd></dd></dl>

<p>The e-mail address for the admin user.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-certificate-authentication">
<h3>enable_certificate_authentication</h3>
<dl class="wapi attribute">
<dt id="adminuser.enable_certificate_authentication">
enable_certificate_authentication</dt>
<dd></dd></dl>

<p>Determines whether the user is allowed to log in only with the
certificate. Regular username/password authentication will be
disabled for this user.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="extattrs">
<h3>extattrs</h3>
<dl class="wapi attribute">
<dt id="adminuser.extattrs">
extattrs</dt>
<dd></dd></dl>

<p>Extensible attributes associated with the object.</p>
<p>For valid values for extensible attributes,
see <a href="/workflows/extensible-attributes/">the following information</a>.</p>
<p><strong>Type</strong></p>
<p>Extensible attributes.</p>
<p>This field allows +/- to be specified as part of the field name when updating the object, see <a href="/workflows/extensible-attributes/">the following information</a>.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>For how to search extensible attributes, see <a href="/workflows/extensible-attributes/">the following information</a>.</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="adminuser.name">
name</dt>
<dd></dd></dl>

<p>The name of the admin user.</p>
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
<dt id="adminuser.password">
password</dt>
<dd></dd></dl>

<p>The password for the administrator to use when logging in.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The password field is required if auth_type is not REMOTE or SAML.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>password is not readable.</p>
</section>
<section id="ssh-keys">
<h3>ssh_keys</h3>
<dl class="wapi attribute">
<dt id="adminuser.ssh_keys">
ssh_keys</dt>
<dd></dd></dl>

<p>List of ssh keys for a particular user.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">‘List of ssh keys for a particular user</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="status">
<h3>status</h3>
<dl class="wapi attribute">
<dt id="adminuser.status">
status</dt>
<dd></dd></dl>

<p>Status of the user account.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>ACTIVE</p></li>
<li><p>DISABLED</p></li>
<li><p>INACTIVE</p></li>
<li><p>LOCKED</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The status cannot be updated.</p>
<p>status cannot be written.</p>
</section>
<section id="time-zone">
<h3>time_zone</h3>
<dl class="wapi attribute">
<dt id="adminuser.time_zone">
time_zone</dt>
<dd></dd></dl>

<p>The time zone for this admin user.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>UTC</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>time_zone is associated with the field <a href="#legacy-link-#adminuser-use-time-zone">use_time_zone</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="use-ssh-keys">
<h3>use_ssh_keys</h3>
<dl class="wapi attribute">
<dt id="adminuser.use_ssh_keys">
use_ssh_keys</dt>
<dd></dd></dl>

<dl>
<dt>,</dt><dd><p>Enable/disable the ssh keypair authentication.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-time-zone">
<h3>use_time_zone</h3>
<dl class="wapi attribute">
<dt id="adminuser.use_time_zone">
use_time_zone</dt>
<dd></dd></dl>

<p>Use flag for: time_zone</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
</section>
<section id="search-only-fields">
<h2>Search-only Fields</h2>
<p>These fields are used only for searching. They are not actual members of the object and therefore the server does not return these fields with this name unless they are nested return fields.</p>
<section id="role">
<h3>role</h3>
<dl class="wapi attribute">
<dt id="adminuser.role">
role</dt>
<dd></dd></dl>

<p>The Role name to search for.
If an empty string is specified, all users without Roles will be
searched.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>role is a search-only field.</p>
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
<tr class="row-even"><td><p>admin_groups</p></td>
<td><p>[String]</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>auth_method</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>auth_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ca_certificate_issuer</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>client_certificate_serial_number</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>= ~</p></td>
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
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>email</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_certificate_authentication</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>extattrs</p></td>
<td><p>Extattr</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>ext</p></td>
</tr>
<tr class="row-even"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>password</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ssh_keys</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>time_zone</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ssh_keys</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_time_zone</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
<p>* Required in some cases, see detailed field description above.</p>
</section>
<section id="search-only-fields-list">
<h2>Search-only Fields List</h2>
<table class="docutils align-default">
<colgroup>
<col />
<col />
<col />
</colgroup>
<thead>
<tr class="row-odd"><th class="head"><p>Field</p></th>
<th class="head"><p>Type</p></th>
<th class="head"><p>Search</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even"><td><p>role</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
</section>
