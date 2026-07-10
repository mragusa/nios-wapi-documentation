---
layout: "layouts/object.njk"
title: "fingerprint : DHCP Fingerprint object."
objectName: "fingerprint"
objectTitle: "DHCP Fingerprint object"
description: "The DHCP Fingerprint object is part of the Fingerprint filter."
sourcePath: "current/10.113.21.71/wapidoc/objects/fingerprint.html"
permalink: "/reference/objects/fingerprint/index.html"
---

## Purpose

The DHCP Fingerprint object is part of the Fingerprint filter.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/fingerprint` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/fingerprint` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `device_class`
- `ipv6_option_sequence`
- `name`
- `option_sequence`
- `vendor_id`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-129-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-129-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-129-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-129-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-129-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-129-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-129-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-129-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-129-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-129-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/fingerprint?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-129-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-129-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/fingerprint"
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
<div id="tabs-129-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-129-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/fingerprint?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-129-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-129-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/fingerprint?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-130-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-130-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-130-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-130-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-130-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-130-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-130-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-130-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-130-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-130-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "device_class": "<device_class>",   "ipv6_option_sequence": "<ipv6_option_sequence>",   "name": "<name>",   "option_sequence": "<option_sequence>",   "vendor_id": "<vendor_id>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/fingerprint"
```

</div>
<div id="tabs-130-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-130-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "device_class": "<device_class>",
  "ipv6_option_sequence": "<ipv6_option_sequence>",
  "name": "<name>",
  "option_sequence": "<option_sequence>",
  "vendor_id": "<vendor_id>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/fingerprint",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-130-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-130-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "device_class": "<device_class>",   "ipv6_option_sequence": "<ipv6_option_sequence>",   "name": "<name>",   "option_sequence": "<option_sequence>",   "vendor_id": "<vendor_id>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/fingerprint"
```

</div>
<div id="tabs-130-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-130-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "device_class": "<device_class>",
  "ipv6_option_sequence": "<ipv6_option_sequence>",
  "name": "<name>",
  "option_sequence": "<option_sequence>",
  "vendor_id": "<vendor_id>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/fingerprint"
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
    "_ref": "fingerprint/<object-reference>",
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

<section id="fingerprint-dhcp-fingerprint-object">

<p>The DHCP Fingerprint object is part of the Fingerprint filter.</p>
<p>Only ‘CUSTOM’ fingerprint can be added or modified. The ‘STANDARD’
fingerprint can be disabled only.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to fingerprint are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a fingerprint object reference has the following
components:</p>
<blockquote><ul>
<li><p>Name of the Fingerprint object</p></li>
</ul>
</blockquote>
<p>Example: fingerprint/SW5mb2Jsb3ggQXBwbGlhbmNl:Infoblox%20Appliance</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object cannot be managed on Cloud Platform members.</p>
</section>
<section id="fields">
<h2>Fields</h2>
<p>These fields are actual members of the object;
thus, they can be requested by using _return_fields,
if the fields are readable.</p>
<p>The basic version of the object contains the field(s): <strong>comment, device_class, name</strong>.</p>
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
<tr class="row-even"><td><p>device_class</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>ipv6_option_sequence</p></td>
<td><p>See the field description for more information</p></td>
</tr>
<tr class="row-even"><td><p>name</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>option_sequence</p></td>
<td><p>See the field description for more information</p></td>
</tr>
<tr class="row-even"><td><p>vendor_id</p></td>
<td><p>See the field description for more information</p></td>
</tr>
</tbody>
</table>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="fingerprint.comment">
comment</dt>
<dd></dd></dl>

<p>Comment for the Fingerprint; maximum 256 characters.</p>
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
<section id="device-class">
<h3>device_class</h3>
<dl class="wapi attribute">
<dt id="fingerprint.device_class">
device_class</dt>
<dd></dd></dl>

<p>A class of DHCP Fingerprint object; maximum 256 characters.</p>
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
<p>The device_class is part of the base object.</p>
</section>
<section id="disable">
<h3>disable</h3>
<dl class="wapi attribute">
<dt id="fingerprint.disable">
disable</dt>
<dd></dd></dl>

<p>Determines if the DHCP Fingerprint object is disabled or not.</p>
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
<dt id="fingerprint.extattrs">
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
<section id="ipv6-option-sequence">
<h3>ipv6_option_sequence</h3>
<dl class="wapi attribute">
<dt id="fingerprint.ipv6_option_sequence">
ipv6_option_sequence</dt>
<dd></dd></dl>

<p>A list (comma separated list) of IPv6 option number sequences of the
device or operating system.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The field is required if neither option_sequence nor vendor_id is specified.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="fingerprint.name">
name</dt>
<dd></dd></dl>

<p>Name of the DHCP Fingerprint object.</p>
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
<section id="option-sequence">
<h3>option_sequence</h3>
<dl class="wapi attribute">
<dt id="fingerprint.option_sequence">
option_sequence</dt>
<dd></dd></dl>

<p>A list (comma separated list) of IPv4 option number sequences of the
device or operating system.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The field is required if neither ipv6_option_sequence nor vendor_id is specified.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="type">
<h3>type</h3>
<dl class="wapi attribute">
<dt id="fingerprint.type">
type</dt>
<dd></dd></dl>

<p>The type of the DHCP Fingerprint object.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>CUSTOM</p></li>
<li><p>STANDARD</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>CUSTOM</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="vendor-id">
<h3>vendor_id</h3>
<dl class="wapi attribute">
<dt id="fingerprint.vendor_id">
vendor_id</dt>
<dd></dd></dl>

<p>A list of vendor IDs of the device or operating system.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The field is required if neither option_sequence nor ipv6_option_sequence is specified.</p>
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
<tr class="row-even"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>device_class</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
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
<tr class="row-odd"><td><p>extattrs</p></td>
<td><p>Extattr</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>ext</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_option_sequence</p></td>
<td><p>[String]</p></td>
<td><p>Y*</p></td>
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
<tr class="row-even"><td><p>option_sequence</p></td>
<td><p>[String]</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>vendor_id</p></td>
<td><p>[String]</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
<p>* Required in some cases, see detailed field description above.</p>
</section>
</section>
