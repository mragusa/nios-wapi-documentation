---
layout: "layouts/object.njk"
title: "notification:rest:endpoint : The notification RESTful endpoint object."
objectName: "notification:rest:endpoint"
objectTitle: "The notification RESTful endpoint object"
description: "The notification REST endpoint object represents settings of particular REST API endpoint."
sourcePath: "current/10.113.21.71/wapidoc/objects/notification.rest.endpoint.html"
permalink: "/reference/objects/notification-rest-endpoint/index.html"
---

## Purpose

The notification REST endpoint object represents settings of particular REST API endpoint.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/notification:rest:endpoint` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/notification:rest:endpoint` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `name`
- `outbound_member_type`
- `uri`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-251-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-251-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-251-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-251-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-251-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-251-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-251-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-251-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-251-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-251-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/notification:rest:endpoint?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-251-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-251-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/notification:rest:endpoint"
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
<div id="tabs-251-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-251-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/notification:rest:endpoint?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-251-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-251-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/notification:rest:endpoint?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-252-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-252-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-252-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-252-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-252-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-252-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-252-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-252-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-252-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-252-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "name": "<name>",   "outbound_member_type": "<outbound_member_type>",   "uri": "<uri>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/notification:rest:endpoint"
```

</div>
<div id="tabs-252-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-252-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "name": "<name>",
  "outbound_member_type": "<outbound_member_type>",
  "uri": "<uri>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/notification:rest:endpoint",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-252-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-252-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "name": "<name>",   "outbound_member_type": "<outbound_member_type>",   "uri": "<uri>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/notification:rest:endpoint"
```

</div>
<div id="tabs-252-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-252-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "name": "<name>",
  "outbound_member_type": "<outbound_member_type>",
  "uri": "<uri>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/notification:rest:endpoint"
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
    "_ref": "notification:rest:endpoint/<object-reference>",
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

<section id="notification-rest-endpoint-the-notification-restful-endpoint-object">

<p>The notification REST endpoint object represents settings of
particular REST API endpoint.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to notification:rest:endpoint are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the notification:rest:endpoint object reference has the
following components:</p>
<blockquote><ul>
<li><p>The name of an endpoint.</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>notification:rest:endpoint/b25lLmVuZHBvaW50JDMzOQ:wintermute</p>
</dd>
</dl>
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
<p>The basic version of the object contains the field(s): <strong>name, outbound_member_type, uri</strong>.</p>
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
<tr class="row-odd"><td><p>outbound_member_type</p></td>
<td></td>
</tr>
<tr class="row-even"><td><p>uri</p></td>
<td></td>
</tr>
</tbody>
</table>
<section id="client-certificate-subject">
<h3>client_certificate_subject</h3>
<dl class="wapi attribute">
<dt id="notification:rest:endpoint.client_certificate_subject">
client_certificate_subject</dt>
<dd></dd></dl>

<p>The client certificate subject of a notification REST endpoint.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The client_certificate_subject cannot be updated.</p>
<p>client_certificate_subject cannot be written.</p>
</section>
<section id="client-certificate-token">
<h3>client_certificate_token</h3>
<dl class="wapi attribute">
<dt id="notification:rest:endpoint.client_certificate_token">
client_certificate_token</dt>
<dd></dd></dl>

<p>The token returned by <a href="#legacy-link-#fileop-uploadinit">the uploadinit function call in object fileop</a>
for a notification REST endpoit client certificate.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>client_certificate_token is not readable.</p>
</section>
<section id="client-certificate-valid-from">
<h3>client_certificate_valid_from</h3>
<dl class="wapi attribute">
<dt id="notification:rest:endpoint.client_certificate_valid_from">
client_certificate_valid_from</dt>
<dd></dd></dl>

<p>The timestamp when client certificate for a notification REST endpoint
was created.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The client_certificate_valid_from cannot be updated.</p>
<p>client_certificate_valid_from cannot be written.</p>
</section>
<section id="client-certificate-valid-to">
<h3>client_certificate_valid_to</h3>
<dl class="wapi attribute">
<dt id="notification:rest:endpoint.client_certificate_valid_to">
client_certificate_valid_to</dt>
<dd></dd></dl>

<p>The timestamp when client certificate for a notification REST endpoint
expires.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The client_certificate_valid_to cannot be updated.</p>
<p>client_certificate_valid_to cannot be written.</p>
</section>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="notification:rest:endpoint.comment">
comment</dt>
<dd></dd></dl>

<p>The comment of a notification REST endpoint.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="extattrs">
<h3>extattrs</h3>
<dl class="wapi attribute">
<dt id="notification:rest:endpoint.extattrs">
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
<section id="log-level">
<h3>log_level</h3>
<dl class="wapi attribute">
<dt id="notification:rest:endpoint.log_level">
log_level</dt>
<dd></dd></dl>

<p>The log level for a notification REST endpoint.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>DEBUG</p></li>
<li><p>ERROR</p></li>
<li><p>INFO</p></li>
<li><p>WARNING</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>WARNING</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="notification:rest:endpoint.name">
name</dt>
<dd></dd></dl>

<p>The name of a notification REST endpoint.</p>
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
<section id="outbound-member-type">
<h3>outbound_member_type</h3>
<dl class="wapi attribute">
<dt id="notification:rest:endpoint.outbound_member_type">
outbound_member_type</dt>
<dd></dd></dl>

<p>The outbound member which will generate an event.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>GM</p></li>
<li><p>MEMBER</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The outbound_member_type is part of the base object.</p>
</section>
<section id="outbound-members">
<h3>outbound_members</h3>
<dl class="wapi attribute">
<dt id="notification:rest:endpoint.outbound_members">
outbound_members</dt>
<dd></dd></dl>

<p>The list of members for outbound events.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="password">
<h3>password</h3>
<dl class="wapi attribute">
<dt id="notification:rest:endpoint.password">
password</dt>
<dd></dd></dl>

<p>The password of the user that can log into a notification REST
endpoint.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>password is not readable.</p>
</section>
<section id="server-cert-validation">
<h3>server_cert_validation</h3>
<dl class="wapi attribute">
<dt id="notification:rest:endpoint.server_cert_validation">
server_cert_validation</dt>
<dd></dd></dl>

<p>The server certificate validation type.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>CA_CERT</p></li>
<li><p>CA_CERT_NO_HOSTNAME</p></li>
<li><p>NO_VALIDATION</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>CA_CERT</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="sync-disabled">
<h3>sync_disabled</h3>
<dl class="wapi attribute">
<dt id="notification:rest:endpoint.sync_disabled">
sync_disabled</dt>
<dd></dd></dl>

<p>Determines if the sync process is disabled for a
notification REST endpoint.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="template-instance">
<h3>template_instance</h3>
<dl class="wapi attribute">
<dt id="notification:rest:endpoint.template_instance">
template_instance</dt>
<dd></dd></dl>

<p>The notification REST template instance. The parameters of
REST API endpoint template instance are prohibited to change.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Notification REST template instance</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="timeout">
<h3>timeout</h3>
<dl class="wapi attribute">
<dt id="notification:rest:endpoint.timeout">
timeout</dt>
<dd></dd></dl>

<p>The timeout of session management (in seconds).</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>30</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="uri">
<h3>uri</h3>
<dl class="wapi attribute">
<dt id="notification:rest:endpoint.uri">
uri</dt>
<dd></dd></dl>

<p>The URI of a notification REST endpoint.</p>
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
<p>The uri is part of the base object.</p>
</section>
<section id="username">
<h3>username</h3>
<dl class="wapi attribute">
<dt id="notification:rest:endpoint.username">
username</dt>
<dd></dd></dl>

<p>The username of the user that can log into a notification REST
endpoint.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="vendor-identifier">
<h3>vendor_identifier</h3>
<dl class="wapi attribute">
<dt id="notification:rest:endpoint.vendor_identifier">
vendor_identifier</dt>
<dd></dd></dl>

<p>The vendor identifier.</p>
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
</section>
<section id="wapi-user-name">
<h3>wapi_user_name</h3>
<dl class="wapi attribute">
<dt id="notification:rest:endpoint.wapi_user_name">
wapi_user_name</dt>
<dd></dd></dl>

<p>The user name for WAPI integration.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="wapi-user-password">
<h3>wapi_user_password</h3>
<dl class="wapi attribute">
<dt id="notification:rest:endpoint.wapi_user_password">
wapi_user_password</dt>
<dd></dd></dl>

<p>The user password for WAPI integration.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>wapi_user_password is not readable.</p>
</section>
</section>
<section id="function-calls">
<h2>Function Calls</h2>
<section id="clear-outbound-worker-log">
<h3>clear_outbound_worker_log</h3>
<p>Use this function to clear the outbound worker log for the endpoint.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>error_message</strong> ( String. )
The error message.</p>
<p><strong>overall_status</strong> ( String. Valid values are: “FAILED”, “SUCCESS” )
The overall status of clearing procedure.</p>
</section>
<section id="test-connection">
<h3>test_connection</h3>
<p>Test connectivity to the REST API endpoint.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>error_message</strong> ( String. )
The test connectivity failed error message.</p>
<p><strong>overall_status</strong> ( String. Valid values are: “FAILED”, “SUCCESS” )
The overall status of connectivity test.</p>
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
<tr class="row-even"><td><p>client_certificate_subject</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>client_certificate_token</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>client_certificate_valid_from</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>client_certificate_valid_to</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>comment</p></td>
<td><p>String</p></td>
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
<tr class="row-even"><td><p>log_level</p></td>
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
<tr class="row-even"><td><p>outbound_member_type</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>outbound_members</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>password</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>server_cert_validation</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>sync_disabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>template_instance</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>timeout</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>uri</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>username</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>vendor_identifier</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>wapi_user_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>wapi_user_password</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
</section>
