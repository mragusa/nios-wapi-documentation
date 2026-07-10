---
layout: "layouts/object.njk"
title: "macfilteraddress : MAC Filter Address object."
objectName: "macfilteraddress"
objectTitle: "MAC Filter Address object"
description: "MAC filter address is part of the MAC filter."
sourcePath: "current/10.113.21.71/wapidoc/objects/macfilteraddress.html"
permalink: "/reference/objects/macfilteraddress/index.html"
---

## Purpose

MAC filter address is part of the MAC filter.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/macfilteraddress` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/macfilteraddress` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `filter`
- `mac`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-209-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-209-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-209-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-209-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-209-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-209-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-209-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-209-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-209-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-209-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/macfilteraddress?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-209-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-209-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/macfilteraddress"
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
<div id="tabs-209-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-209-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/macfilteraddress?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-209-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-209-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/macfilteraddress?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-210-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-210-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-210-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-210-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-210-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-210-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-210-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-210-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-210-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-210-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "filter": "<filter>",   "mac": "<mac>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/macfilteraddress"
```

</div>
<div id="tabs-210-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-210-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "filter": "<filter>",
  "mac": "<mac>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/macfilteraddress",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-210-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-210-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "filter": "<filter>",   "mac": "<mac>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/macfilteraddress"
```

</div>
<div id="tabs-210-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-210-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "filter": "<filter>",
  "mac": "<mac>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/macfilteraddress"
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
    "_ref": "macfilteraddress/<object-reference>",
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

<section id="macfilteraddress-mac-filter-address-object">

<p>MAC filter address is part of the MAC filter.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to macfilteraddress are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a macfilteraddress object reference has the following
components:</p>
<blockquote><ul>
<li><p>MAC Address</p></li>
<li><p>Name of the MAC filter to which this address belongs</p></li>
</ul>
</blockquote>
<p>Example: macfilteraddress/ZG5OjQ0OjU1OjY2:11%3A22%3A33%3A44%3A55%3A66/macf1</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Permissions</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>
</section>
<section id="fields">
<h2>Fields</h2>
<p>These fields are actual members of the object;
thus, they can be requested by using _return_fields,
if the fields are readable.</p>
<p>The basic version of the object contains the field(s): <strong>authentication_time, comment, expiration_time, filter, guest_custom_field1, guest_custom_field2, guest_custom_field3, guest_custom_field4, guest_email, guest_first_name, guest_last_name, guest_middle_name, guest_phone, is_registered_user, mac, never_expires, reserved_for_infoblox, username</strong>.</p>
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
<tr class="row-even"><td><p>filter</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>mac</p></td>
<td></td>
</tr>
</tbody>
</table>
<section id="authentication-time">
<h3>authentication_time</h3>
<dl class="wapi attribute">
<dt id="macfilteraddress.authentication_time">
authentication_time</dt>
<dd></dd></dl>

<p>The absolute UNIX time (in seconds) since the address was last
authenticated.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The authentication_time is part of the base object.</p>
</section>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="macfilteraddress.comment">
comment</dt>
<dd></dd></dl>

<p>Comment for the MAC filter address; maximum 256 characters.</p>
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
<section id="expiration-time">
<h3>expiration_time</h3>
<dl class="wapi attribute">
<dt id="macfilteraddress.expiration_time">
expiration_time</dt>
<dd></dd></dl>

<p>The absolute UNIX time (in seconds) until the address expires.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The expiration_time is part of the base object.</p>
</section>
<section id="extattrs">
<h3>extattrs</h3>
<dl class="wapi attribute">
<dt id="macfilteraddress.extattrs">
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
<section id="filter">
<h3>filter</h3>
<dl class="wapi attribute">
<dt id="macfilteraddress.filter">
filter</dt>
<dd></dd></dl>

<p>Name of the MAC filter to which this address belongs.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The filter is part of the base object.</p>
</section>
<section id="fingerprint">
<h3>fingerprint</h3>
<dl class="wapi attribute">
<dt id="macfilteraddress.fingerprint">
fingerprint</dt>
<dd></dd></dl>

<p>DHCP fingerprint for the address.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The fingerprint cannot be updated.</p>
<p>fingerprint cannot be written.</p>
</section>
<section id="guest-custom-field1">
<h3>guest_custom_field1</h3>
<dl class="wapi attribute">
<dt id="macfilteraddress.guest_custom_field1">
guest_custom_field1</dt>
<dd></dd></dl>

<p>Guest custom field 1.</p>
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
<p>The guest_custom_field1 is part of the base object.</p>
</section>
<section id="guest-custom-field2">
<h3>guest_custom_field2</h3>
<dl class="wapi attribute">
<dt id="macfilteraddress.guest_custom_field2">
guest_custom_field2</dt>
<dd></dd></dl>

<p>Guest custom field 2.</p>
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
<p>The guest_custom_field2 is part of the base object.</p>
</section>
<section id="guest-custom-field3">
<h3>guest_custom_field3</h3>
<dl class="wapi attribute">
<dt id="macfilteraddress.guest_custom_field3">
guest_custom_field3</dt>
<dd></dd></dl>

<p>Guest custom field 3.</p>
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
<p>The guest_custom_field3 is part of the base object.</p>
</section>
<section id="guest-custom-field4">
<h3>guest_custom_field4</h3>
<dl class="wapi attribute">
<dt id="macfilteraddress.guest_custom_field4">
guest_custom_field4</dt>
<dd></dd></dl>

<p>Guest custom field 4.</p>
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
<p>The guest_custom_field4 is part of the base object.</p>
</section>
<section id="guest-email">
<h3>guest_email</h3>
<dl class="wapi attribute">
<dt id="macfilteraddress.guest_email">
guest_email</dt>
<dd></dd></dl>

<p>Guest e-mail.</p>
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
<p>The guest_email is part of the base object.</p>
</section>
<section id="guest-first-name">
<h3>guest_first_name</h3>
<dl class="wapi attribute">
<dt id="macfilteraddress.guest_first_name">
guest_first_name</dt>
<dd></dd></dl>

<p>Guest first name.</p>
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
<p>The guest_first_name is part of the base object.</p>
</section>
<section id="guest-last-name">
<h3>guest_last_name</h3>
<dl class="wapi attribute">
<dt id="macfilteraddress.guest_last_name">
guest_last_name</dt>
<dd></dd></dl>

<p>Guest last name.</p>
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
<p>The guest_last_name is part of the base object.</p>
</section>
<section id="guest-middle-name">
<h3>guest_middle_name</h3>
<dl class="wapi attribute">
<dt id="macfilteraddress.guest_middle_name">
guest_middle_name</dt>
<dd></dd></dl>

<p>Guest middle name.</p>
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
<p>The guest_middle_name is part of the base object.</p>
</section>
<section id="guest-phone">
<h3>guest_phone</h3>
<dl class="wapi attribute">
<dt id="macfilteraddress.guest_phone">
guest_phone</dt>
<dd></dd></dl>

<p>Guest phone number.</p>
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
<p>The guest_phone is part of the base object.</p>
</section>
<section id="is-registered-user">
<h3>is_registered_user</h3>
<dl class="wapi attribute">
<dt id="macfilteraddress.is_registered_user">
is_registered_user</dt>
<dd></dd></dl>

<p>Determines if the user has been authenticated or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The is_registered_user is part of the base object.</p>
<p>The is_registered_user cannot be updated.</p>
<p>is_registered_user cannot be written.</p>
</section>
<section id="mac">
<h3>mac</h3>
<dl class="wapi attribute">
<dt id="macfilteraddress.mac">
mac</dt>
<dd></dd></dl>

<p>MAC Address.</p>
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
</ul>
<p><strong>Notes</strong></p>
<p>The mac is part of the base object.</p>
</section>
<section id="never-expires">
<h3>never_expires</h3>
<dl class="wapi attribute">
<dt id="macfilteraddress.never_expires">
never_expires</dt>
<dd></dd></dl>

<p>Determines if MAC address expiration is enabled or disabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The never_expires is part of the base object.</p>
</section>
<section id="reserved-for-<WAPI_PASSWORD>">
<h3>reserved_for_infoblox</h3>
<dl class="wapi attribute">
<dt id="macfilteraddress.reserved_for_infoblox">
reserved_for_infoblox</dt>
<dd></dd></dl>

<p>Reserved for future use.</p>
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
<p>The reserved_for_infoblox is part of the base object.</p>
</section>
<section id="username">
<h3>username</h3>
<dl class="wapi attribute">
<dt id="macfilteraddress.username">
username</dt>
<dd></dd></dl>

<p>Username for authenticated DHCP purposes.</p>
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
<p>The username is part of the base object.</p>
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
<tr class="row-even"><td><p>authentication_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-odd"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>expiration_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-odd"><td><p>extattrs</p></td>
<td><p>Extattr</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>ext</p></td>
</tr>
<tr class="row-even"><td><p>filter</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-odd"><td><p>fingerprint</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>guest_custom_field1</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>guest_custom_field2</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>guest_custom_field3</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>guest_custom_field4</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>guest_email</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>guest_first_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>guest_last_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>guest_middle_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>guest_phone</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>is_registered_user</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>mac</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-odd"><td><p>never_expires</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>reserved_for_infoblox</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>username</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
</tbody>
</table>
</section>
</section>
