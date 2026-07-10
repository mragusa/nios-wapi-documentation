---
layout: "layouts/object.njk"
title: "certificate:authservice : Certificate authentication service object."
objectName: "certificate:authservice"
objectTitle: "Certificate authentication service object"
description: "This object represents an certificate authentication service."
sourcePath: "current/10.113.21.71/wapidoc/objects/certificate.authservice.html"
permalink: "/reference/objects/certificate-authservice/index.html"
---

## Purpose

This object represents an certificate authentication service.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/certificate:authservice` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/certificate:authservice` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `ca_certificates`
- `name`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-38-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-38-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-38-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-38-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-38-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-38-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-38-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-38-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-38-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-38-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/certificate:authservice?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-38-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-38-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/certificate:authservice"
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
<div id="tabs-38-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-38-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/certificate:authservice?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-38-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-38-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/certificate:authservice?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-39-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-39-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-39-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-39-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-39-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-39-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-39-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-39-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-39-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-39-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "ca_certificates": "<ca_certificates>",   "name": "<name>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/certificate:authservice"
```

</div>
<div id="tabs-39-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-39-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "ca_certificates": "<ca_certificates>",
  "name": "<name>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/certificate:authservice",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-39-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-39-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "ca_certificates": "<ca_certificates>",   "name": "<name>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/certificate:authservice"
```

</div>
<div id="tabs-39-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-39-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "ca_certificates": "<ca_certificates>",
  "name": "<name>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/certificate:authservice"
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
    "_ref": "certificate:authservice/<object-reference>",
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

<section id="certificate-authservice-certificate-authentication-service-object">

<p>This object represents an certificate authentication service.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to certificate:authservice are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of the Certificate authentication service object reference
has the following components:</p>
<ul>
<li><p>The name of the certificate authentication service object.</p></li>
</ul>
<p>Example: certificate:authservice/ZG5zLm5ldHdvcmtfdmlldyQxMTk:Infoblox</p>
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
<tr class="row-even"><td><p>ca_certificates</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td></td>
</tr>
</tbody>
</table>
<section id="auto-populate-login">
<h3>auto_populate_login</h3>
<dl class="wapi attribute">
<dt id="certificate:authservice.auto_populate_login">
auto_populate_login</dt>
<dd></dd></dl>

<p>Specifies the value of the client certificate for automatically
populating the NIOS login name.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>AD_SUBJECT_ISSUER</p></li>
<li><p>SAN_EMAIL</p></li>
<li><p>SAN_UPN</p></li>
<li><p>SERIAL_NUMBER</p></li>
<li><p>S_DN_CN</p></li>
<li><p>S_DN_EMAIL</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>S_DN_CN</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ca-certificates">
<h3>ca_certificates</h3>
<dl class="wapi attribute">
<dt id="certificate:authservice.ca_certificates">
ca_certificates</dt>
<dd></dd></dl>

<p>The list of CA certificates.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="#legacy-link-">cacertificate</a> object array.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="certificate:authservice.comment">
comment</dt>
<dd></dd></dl>

<p>The descriptive comment for the certificate authentication
service.</p>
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
<dt id="certificate:authservice.disabled">
disabled</dt>
<dd></dd></dl>

<p>Determines if this certificate authentication service is enabled
or disabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-password-request">
<h3>enable_password_request</h3>
<dl class="wapi attribute">
<dt id="certificate:authservice.enable_password_request">
enable_password_request</dt>
<dd></dd></dl>

<p>Determines if username/password authentication together with
client certificate authentication is enabled or disabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-remote-lookup">
<h3>enable_remote_lookup</h3>
<dl class="wapi attribute">
<dt id="certificate:authservice.enable_remote_lookup">
enable_remote_lookup</dt>
<dd></dd></dl>

<p>Determines if the lookup for user group membership information
on remote services is enabled or disabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="max-retries">
<h3>max_retries</h3>
<dl class="wapi attribute">
<dt id="certificate:authservice.max_retries">
max_retries</dt>
<dd></dd></dl>

<p>The number of validation attempts before the appliance contacts
the next responder.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>0</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="certificate:authservice.name">
name</dt>
<dd></dd></dl>

<p>The name of the certificate authentication service.</p>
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
<section id="ocsp-check">
<h3>ocsp_check</h3>
<dl class="wapi attribute">
<dt id="certificate:authservice.ocsp_check">
ocsp_check</dt>
<dd></dd></dl>

<p>Specifies the source of OCSP settings.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>AIA_AND_MANUAL</p></li>
<li><p>AIA_ONLY</p></li>
<li><p>DISABLED</p></li>
<li><p>MANUAL</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>MANUAL</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ocsp-responders">
<h3>ocsp_responders</h3>
<dl class="wapi attribute">
<dt id="certificate:authservice.ocsp_responders">
ocsp_responders</dt>
<dd></dd></dl>

<p>An ordered list of OCSP responders that are part of the
certificate authentication service.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">OCSP Responder</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="recovery-interval">
<h3>recovery_interval</h3>
<dl class="wapi attribute">
<dt id="certificate:authservice.recovery_interval">
recovery_interval</dt>
<dd></dd></dl>

<p>The period of time the appliance waits before it attempts
to contact a responder that is out of service again.
The value must be between 1 and 600 seconds.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>30</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="remote-lookup-password">
<h3>remote_lookup_password</h3>
<dl class="wapi attribute">
<dt id="certificate:authservice.remote_lookup_password">
remote_lookup_password</dt>
<dd></dd></dl>

<p>The password for the service account.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>remote_lookup_password is not readable.</p>
</section>
<section id="remote-lookup-service">
<h3>remote_lookup_service</h3>
<dl class="wapi attribute">
<dt id="certificate:authservice.remote_lookup_service">
remote_lookup_service</dt>
<dd></dd></dl>

<p>The service that will be used for remote lookup.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="remote-lookup-username">
<h3>remote_lookup_username</h3>
<dl class="wapi attribute">
<dt id="certificate:authservice.remote_lookup_username">
remote_lookup_username</dt>
<dd></dd></dl>

<p>The username for the service account.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="response-timeout">
<h3>response_timeout</h3>
<dl class="wapi attribute">
<dt id="certificate:authservice.response_timeout">
response_timeout</dt>
<dd></dd></dl>

<p>The validation timeout period in milliseconds.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>1000</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="trust-model">
<h3>trust_model</h3>
<dl class="wapi attribute">
<dt id="certificate:authservice.trust_model">
trust_model</dt>
<dd></dd></dl>

<p>The OCSP trust model.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>DELEGATED</p></li>
<li><p>DIRECT</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>DIRECT</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="user-match-type">
<h3>user_match_type</h3>
<dl class="wapi attribute">
<dt id="certificate:authservice.user_match_type">
user_match_type</dt>
<dd></dd></dl>

<p>Specifies how to search for a user.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>AUTO_MATCH</p></li>
<li><p>DIRECT_MATCH</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>AUTO_MATCH</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
</section>
<section id="function-calls">
<h2>Function Calls</h2>
<section id="test-ocsp-responder-settings">
<h3>test_ocsp_responder_settings</h3>
<p>Use this function to test OCSP responder configuration.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>certificate_auth_service</strong> ( String. )
The certificate authentication service name.</p>
<p><strong>ocsp_responder</strong> ( A/An <a href="/reference/structs/">OCSP Responder</a> struct. ). This parameter is mandatory.
The OCSP responder to test.</p>
<p><strong>Output fields</strong></p>
<p><strong>result</strong> ( String. Valid values are: “CANNOT_RESOLVE_FQDN”, “CANNOT_CONNECT”, “FAILED_TEST”, “TEST_OK” )
The result of the OCSP responder settings testing.</p>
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
<tr class="row-even"><td><p>auto_populate_login</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ca_certificates</p></td>
<td><p>[obj]</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>disabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_password_request</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_remote_lookup</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>max_retries</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>ocsp_check</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ocsp_responders</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>recovery_interval</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>remote_lookup_password</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>remote_lookup_service</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>remote_lookup_username</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>response_timeout</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>trust_model</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>user_match_type</p></td>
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
