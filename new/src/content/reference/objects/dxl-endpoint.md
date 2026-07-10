---
layout: "layouts/object.njk"
title: "dxl:endpoint : The Data Exchange Layer endpoint object."
objectName: "dxl:endpoint"
objectTitle: "The Data Exchange Layer endpoint object"
description: "The DXL endpoint object represents the settings of a particular DXL endpoint."
sourcePath: "current/10.113.21.71/wapidoc/objects/dxl.endpoint.html"
permalink: "/reference/objects/dxl-endpoint/index.html"
---

## Purpose

The DXL endpoint object represents the settings of a particular DXL endpoint.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/dxl:endpoint` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/dxl:endpoint` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `brokers`
- `brokers_import_token`
- `client_certificate_token`
- `name`
- `outbound_member_type`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-112-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-112-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-112-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-112-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-112-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-112-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-112-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-112-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-112-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-112-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dxl:endpoint?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-112-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-112-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/dxl:endpoint"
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
<div id="tabs-112-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-112-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dxl:endpoint?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-112-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-112-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/dxl:endpoint?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-113-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-113-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-113-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-113-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-113-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-113-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-113-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-113-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-113-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-113-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "brokers": "<brokers>",   "brokers_import_token": "<brokers_import_token>",   "client_certificate_token": "<client_certificate_token>",   "name": "<name>",   "outbound_member_type": "<outbound_member_type>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/dxl:endpoint"
```

</div>
<div id="tabs-113-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-113-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "brokers": "<brokers>",
  "brokers_import_token": "<brokers_import_token>",
  "client_certificate_token": "<client_certificate_token>",
  "name": "<name>",
  "outbound_member_type": "<outbound_member_type>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/dxl:endpoint",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-113-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-113-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "brokers": "<brokers>",   "brokers_import_token": "<brokers_import_token>",   "client_certificate_token": "<client_certificate_token>",   "name": "<name>",   "outbound_member_type": "<outbound_member_type>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dxl:endpoint"
```

</div>
<div id="tabs-113-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-113-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "brokers": "<brokers>",
  "brokers_import_token": "<brokers_import_token>",
  "client_certificate_token": "<client_certificate_token>",
  "name": "<name>",
  "outbound_member_type": "<outbound_member_type>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/dxl:endpoint"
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
    "_ref": "dxl:endpoint/<object-reference>",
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

<section id="dxl-endpoint-the-data-exchange-layer-endpoint-object">

<p>The DXL endpoint object represents the settings of a particular DXL
endpoint.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to dxl:endpoint are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the dxl:endpoint object reference has the
following components:</p>
<blockquote><ul>
<li><p>The name of an endpoint.</p></li>
</ul>
</blockquote>
<p>Example: dxl:endpoint/b25lLmVuZHBvaW50JDMzOQ:wintermute</p>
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
<p>The basic version of the object contains the field(s): <strong>disable, name, outbound_member_type</strong>.</p>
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
<tr class="row-even"><td><p>brokers</p></td>
<td><p>See the field description for more information</p></td>
</tr>
<tr class="row-odd"><td><p>brokers_import_token</p></td>
<td><p>See the field description for more information</p></td>
</tr>
<tr class="row-even"><td><p>client_certificate_token</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td></td>
</tr>
<tr class="row-even"><td><p>outbound_member_type</p></td>
<td></td>
</tr>
</tbody>
</table>
<section id="brokers">
<h3>brokers</h3>
<dl class="wapi attribute">
<dt id="dxl:endpoint.brokers">
brokers</dt>
<dd></dd></dl>

<p>The list of DXL endpoint brokers. Note that you cannot specify
brokers and brokers_import_token at the same time.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">The Data Exchange Layer endpoint broker structure</a> struct array.</p>
<p><strong>Create</strong></p>
<p>A brokers value is required when brokers_import_token is not defined.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="brokers-import-token">
<h3>brokers_import_token</h3>
<dl class="wapi attribute">
<dt id="dxl:endpoint.brokers_import_token">
brokers_import_token</dt>
<dd></dd></dl>

<p>The token returned by <a href="#legacy-link-#fileop-uploadinit">the uploadinit function call in object fileop</a> for a DXL broker
configuration file. Note that you cannot specify brokers and
brokers_import_token at the same time.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>brokers_import_token is required when brokers value is not defined.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>brokers_import_token is not readable.</p>
</section>
<section id="client-certificate-subject">
<h3>client_certificate_subject</h3>
<dl class="wapi attribute">
<dt id="dxl:endpoint.client_certificate_subject">
client_certificate_subject</dt>
<dd></dd></dl>

<p>The client certificate subject of a DXL endpoint.</p>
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
<dt id="dxl:endpoint.client_certificate_token">
client_certificate_token</dt>
<dd></dd></dl>

<p>The token returned by <a href="#legacy-link-#fileop-uploadinit">the uploadinit function call in object fileop</a>
for a DXL endpoint client certificate.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>client_certificate_token is not readable.</p>
</section>
<section id="client-certificate-valid-from">
<h3>client_certificate_valid_from</h3>
<dl class="wapi attribute">
<dt id="dxl:endpoint.client_certificate_valid_from">
client_certificate_valid_from</dt>
<dd></dd></dl>

<p>The timestamp when client certificate for a DXL endpoint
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
<dt id="dxl:endpoint.client_certificate_valid_to">
client_certificate_valid_to</dt>
<dd></dd></dl>

<p>The timestamp when the client certificate for a DXL endpoint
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
<dt id="dxl:endpoint.comment">
comment</dt>
<dd></dd></dl>

<p>The comment of a DXL endpoint.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="disable">
<h3>disable</h3>
<dl class="wapi attribute">
<dt id="dxl:endpoint.disable">
disable</dt>
<dd></dd></dl>

<p>Determines whether a DXL endpoint is disabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The disable is part of the base object.</p>
</section>
<section id="extattrs">
<h3>extattrs</h3>
<dl class="wapi attribute">
<dt id="dxl:endpoint.extattrs">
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
<dt id="dxl:endpoint.log_level">
log_level</dt>
<dd></dd></dl>

<p>The log level for a DXL endpoint.</p>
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
<dt id="dxl:endpoint.name">
name</dt>
<dd></dd></dl>

<p>The name of a DXL endpoint.</p>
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
<dt id="dxl:endpoint.outbound_member_type">
outbound_member_type</dt>
<dd></dd></dl>

<p>The outbound member that will generate events.</p>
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
<dt id="dxl:endpoint.outbound_members">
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
<section id="template-instance">
<h3>template_instance</h3>
<dl class="wapi attribute">
<dt id="dxl:endpoint.template_instance">
template_instance</dt>
<dd></dd></dl>

<p>The DXL template instance. You cannot change the parameters of the
DXL endpoint template instance.</p>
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
<dt id="dxl:endpoint.timeout">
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
<section id="topics">
<h3>topics</h3>
<dl class="wapi attribute">
<dt id="dxl:endpoint.topics">
topics</dt>
<dd></dd></dl>

<p>DXL topics</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="vendor-identifier">
<h3>vendor_identifier</h3>
<dl class="wapi attribute">
<dt id="dxl:endpoint.vendor_identifier">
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
<dt id="dxl:endpoint.wapi_user_name">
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
<dt id="dxl:endpoint.wapi_user_password">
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
<section id="test-broker-connectivity">
<h3>test_broker_connectivity</h3>
<p>Use this function to test the DXL endpoint broker connectivity.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>broker</strong> ( A/An <a href="/reference/structs/">The Data Exchange Layer endpoint broker structure</a> struct. ). This parameter is mandatory.
The DXL endpoint broker that is the subject for the
connectivity test.</p>
<p><strong>client_certificate_token</strong> ( String. )
The token returned by <a href="#legacy-link-#fileop-uploadinit">the uploadinit function call in object fileop</a>
for a DXL endpoint client certificate.</p>
<p><strong>endpoint</strong> ( String. )
The DXL Endpoint name.</p>
<p><strong>Output fields</strong></p>
<p><strong>error_message</strong> ( String. )
The test connectivity failed error message.</p>
<p><strong>overall_status</strong> ( String. Valid values are: “FAILED”, “SUCCESS” )
The overall status of the connectivity test.</p>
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
<tr class="row-even"><td><p>brokers</p></td>
<td><p>[struct]</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>brokers_import_token</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>client_certificate_subject</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>client_certificate_token</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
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
<tr class="row-odd"><td><p>disable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>extattrs</p></td>
<td><p>Extattr</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>ext</p></td>
</tr>
<tr class="row-odd"><td><p>log_level</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>outbound_member_type</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>outbound_members</p></td>
<td><p>[String]</p></td>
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
<tr class="row-odd"><td><p>topics</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>vendor_identifier</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>wapi_user_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>wapi_user_password</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
<p>* Required in some cases, see detailed field description above.</p>
</section>
</section>
