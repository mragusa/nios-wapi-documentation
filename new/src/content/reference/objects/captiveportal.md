---
layout: "layouts/object.njk"
title: "captiveportal : Captive portal object."
objectName: "captiveportal"
objectTitle: "Captive portal object"
description: "This object represents the captive portal configuration."
sourcePath: "current/10.113.21.71/wapidoc/objects/captiveportal.html"
permalink: "/reference/objects/captiveportal/index.html"
---

## Purpose

This object represents the captive portal configuration.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/captiveportal` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/captiveportal` | Not supported for this object. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Not supported for this object. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

This object has no required create fields documented in the source reference, or creation is not supported.

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-37-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-37-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-37-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-37-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-37-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-37-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-37-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-37-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-37-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-37-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/captiveportal?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-37-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-37-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/captiveportal"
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
<div id="tabs-37-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-37-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/captiveportal?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-37-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-37-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/captiveportal?_return_fields%2B=comment&_max_results=25"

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

This object is documented as not supporting create operations in the current WAPI reference. Use the read/search example to inspect existing objects.

## Success Response

Successful GET searches return a JSON list. Successful POST, PUT, and DELETE operations commonly return an object reference string unless return-field options request an object.

```json
[
  {
    "_ref": "captiveportal/<object-reference>",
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

<section id="captiveportal-captive-portal-object">

<p>This object represents the captive portal configuration.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to captiveportal are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a captive portal object reference has the following
components:</p>
<ul>
<li><p>The name of the member on which captive portal is located.</p></li>
</ul>
<p>Example: captiveportal/ZG5zLm5ldHdvcmtfdmlldyQxMTk:member.com</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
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
<p>The basic version of the object contains the field(s): <strong>name</strong>.</p>
<section id="authn-server-group">
<h3>authn_server_group</h3>
<dl class="wapi attribute">
<dt id="captiveportal.authn_server_group">
authn_server_group</dt>
<dd></dd></dl>

<p>The authentication server group assigned to
this captive portal.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="company-name">
<h3>company_name</h3>
<dl class="wapi attribute">
<dt id="captiveportal.company_name">
company_name</dt>
<dd></dd></dl>

<p>The company name that appears in the guest registration page.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-syslog-auth-failure">
<h3>enable_syslog_auth_failure</h3>
<dl class="wapi attribute">
<dt id="captiveportal.enable_syslog_auth_failure">
enable_syslog_auth_failure</dt>
<dd></dd></dl>

<p>Determines if authentication failures are logged to syslog or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-syslog-auth-success">
<h3>enable_syslog_auth_success</h3>
<dl class="wapi attribute">
<dt id="captiveportal.enable_syslog_auth_success">
enable_syslog_auth_success</dt>
<dd></dd></dl>

<p>Determines if successful authentications are logged to syslog or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-user-type">
<h3>enable_user_type</h3>
<dl class="wapi attribute">
<dt id="captiveportal.enable_user_type">
enable_user_type</dt>
<dd></dd></dl>

<p>The type of user to be enabled for the captive portal.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>AUTHENTICATED</p></li>
<li><p>BOTH</p></li>
<li><p>GUEST</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>AUTHENTICATED</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="encryption">
<h3>encryption</h3>
<dl class="wapi attribute">
<dt id="captiveportal.encryption">
encryption</dt>
<dd></dd></dl>

<p>The encryption the captive portal uses.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>NONE</p></li>
<li><p>SSL</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>NONE</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="files">
<h3>files</h3>
<dl class="wapi attribute">
<dt id="captiveportal.files">
files</dt>
<dd></dd></dl>

<p>The list of files associated with the captive portal.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Captive portal file</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="guest-custom-field1-name">
<h3>guest_custom_field1_name</h3>
<dl class="wapi attribute">
<dt id="captiveportal.guest_custom_field1_name">
guest_custom_field1_name</dt>
<dd></dd></dl>

<p>The name of the custom field that you are adding to the
guest registration page.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="guest-custom-field1-required">
<h3>guest_custom_field1_required</h3>
<dl class="wapi attribute">
<dt id="captiveportal.guest_custom_field1_required">
guest_custom_field1_required</dt>
<dd></dd></dl>

<p>Determines if the custom field is required or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="guest-custom-field2-name">
<h3>guest_custom_field2_name</h3>
<dl class="wapi attribute">
<dt id="captiveportal.guest_custom_field2_name">
guest_custom_field2_name</dt>
<dd></dd></dl>

<p>The name of the custom field that you are adding to
the guest registration page.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="guest-custom-field2-required">
<h3>guest_custom_field2_required</h3>
<dl class="wapi attribute">
<dt id="captiveportal.guest_custom_field2_required">
guest_custom_field2_required</dt>
<dd></dd></dl>

<p>Determines if the custom field is required or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="guest-custom-field3-name">
<h3>guest_custom_field3_name</h3>
<dl class="wapi attribute">
<dt id="captiveportal.guest_custom_field3_name">
guest_custom_field3_name</dt>
<dd></dd></dl>

<p>The name of the custom field that you are adding
to the guest registration page.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="guest-custom-field3-required">
<h3>guest_custom_field3_required</h3>
<dl class="wapi attribute">
<dt id="captiveportal.guest_custom_field3_required">
guest_custom_field3_required</dt>
<dd></dd></dl>

<p>Determines if the custom field is required or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="guest-custom-field4-name">
<h3>guest_custom_field4_name</h3>
<dl class="wapi attribute">
<dt id="captiveportal.guest_custom_field4_name">
guest_custom_field4_name</dt>
<dd></dd></dl>

<p>The name of the custom field that you are adding to the
guest registration page.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="guest-custom-field4-required">
<h3>guest_custom_field4_required</h3>
<dl class="wapi attribute">
<dt id="captiveportal.guest_custom_field4_required">
guest_custom_field4_required</dt>
<dd></dd></dl>

<p>Determines if the custom field is required or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="guest-email-required">
<h3>guest_email_required</h3>
<dl class="wapi attribute">
<dt id="captiveportal.guest_email_required">
guest_email_required</dt>
<dd></dd></dl>

<p>Determines if the email address of the guest is required or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="guest-first-name-required">
<h3>guest_first_name_required</h3>
<dl class="wapi attribute">
<dt id="captiveportal.guest_first_name_required">
guest_first_name_required</dt>
<dd></dd></dl>

<p>Determines if the first name of the guest is required or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="guest-last-name-required">
<h3>guest_last_name_required</h3>
<dl class="wapi attribute">
<dt id="captiveportal.guest_last_name_required">
guest_last_name_required</dt>
<dd></dd></dl>

<p>Determines if the last name of the guest is required or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="guest-middle-name-required">
<h3>guest_middle_name_required</h3>
<dl class="wapi attribute">
<dt id="captiveportal.guest_middle_name_required">
guest_middle_name_required</dt>
<dd></dd></dl>

<p>Determines if the middle name of the guest is required or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="guest-phone-required">
<h3>guest_phone_required</h3>
<dl class="wapi attribute">
<dt id="captiveportal.guest_phone_required">
guest_phone_required</dt>
<dd></dd></dl>

<p>Determines if the phone number of the guest is required or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="helpdesk-message">
<h3>helpdesk_message</h3>
<dl class="wapi attribute">
<dt id="captiveportal.helpdesk_message">
helpdesk_message</dt>
<dd></dd></dl>

<p>The helpdesk message that appears in the guest registration page.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="listen-address-ip">
<h3>listen_address_ip</h3>
<dl class="wapi attribute">
<dt id="captiveportal.listen_address_ip">
listen_address_ip</dt>
<dd></dd></dl>

<p>Determines the IP address on which the captive portal listens.
Valid if listen address type is ‘IP’.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="listen-address-type">
<h3>listen_address_type</h3>
<dl class="wapi attribute">
<dt id="captiveportal.listen_address_type">
listen_address_type</dt>
<dd></dd></dl>

<p>Determines the type of the IP address on which the captive portal
listens.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>IP</p></li>
<li><p>LAN2</p></li>
<li><p>VIP</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>VIP</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="captiveportal.name">
name</dt>
<dd></dd></dl>

<p>The hostname of the Grid member that hosts the captive portal.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The name is part of the base object.</p>
<p>The name cannot be updated.</p>
<p>name cannot be written.</p>
</section>
<section id="network-view">
<h3>network_view</h3>
<dl class="wapi attribute">
<dt id="captiveportal.network_view">
network_view</dt>
<dd></dd></dl>

<p>The network view of the captive portal.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>default</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="port">
<h3>port</h3>
<dl class="wapi attribute">
<dt id="captiveportal.port">
port</dt>
<dd></dd></dl>

<p>The TCP port used by the Captive Portal service. The port is required
when the Captive Portal service is enabled.
Valid values are between 1 and 63999. Please note that setting
the port number to 80 or 443 might impact performance.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>4433</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="service-enabled">
<h3>service_enabled</h3>
<dl class="wapi attribute">
<dt id="captiveportal.service_enabled">
service_enabled</dt>
<dd></dd></dl>

<p>Determines if the captive portal service is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="syslog-auth-failure-level">
<h3>syslog_auth_failure_level</h3>
<dl class="wapi attribute">
<dt id="captiveportal.syslog_auth_failure_level">
syslog_auth_failure_level</dt>
<dd></dd></dl>

<p>The syslog level at which authentication failures are logged.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>ALERT</p></li>
<li><p>CRIT</p></li>
<li><p>DEBUG</p></li>
<li><p>EMERG</p></li>
<li><p>ERR</p></li>
<li><p>INFO</p></li>
<li><p>NOTICE</p></li>
<li><p>WARNING</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>INFO</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="syslog-auth-success-level">
<h3>syslog_auth_success_level</h3>
<dl class="wapi attribute">
<dt id="captiveportal.syslog_auth_success_level">
syslog_auth_success_level</dt>
<dd></dd></dl>

<p>The syslog level at which successful authentications are logged.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>ALERT</p></li>
<li><p>CRIT</p></li>
<li><p>DEBUG</p></li>
<li><p>EMERG</p></li>
<li><p>ERR</p></li>
<li><p>INFO</p></li>
<li><p>NOTICE</p></li>
<li><p>WARNING</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>INFO</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="welcome-message">
<h3>welcome_message</h3>
<dl class="wapi attribute">
<dt id="captiveportal.welcome_message">
welcome_message</dt>
<dd></dd></dl>

<p>The welcome message that appears in the guest registration page.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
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
<tr class="row-even"><td><p>authn_server_group</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>company_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_syslog_auth_failure</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_syslog_auth_success</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_user_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>encryption</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>files</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>guest_custom_field1_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>guest_custom_field1_required</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>guest_custom_field2_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>guest_custom_field2_required</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>guest_custom_field3_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>guest_custom_field3_required</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>guest_custom_field4_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>guest_custom_field4_required</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>guest_email_required</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>guest_first_name_required</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>guest_last_name_required</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>guest_middle_name_required</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>guest_phone_required</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>helpdesk_message</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>listen_address_ip</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>listen_address_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>network_view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>port</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>service_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>syslog_auth_failure_level</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>syslog_auth_success_level</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>welcome_message</p></td>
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
