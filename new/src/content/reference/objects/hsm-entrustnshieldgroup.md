---
layout: "layouts/object.njk"
title: "hsm:entrustnshieldgroup : The Entrust nShield Harware Security Module group object."
objectName: "hsm:entrustnshieldgroup"
objectTitle: "The Entrust nShield Harware Security Module group object"
description: "You can integrate a Grid with a third-party, network-attached Hardware Security Modules (HSMs) for secure private key storage and generation, and zone-signing offloading. Infoblox appliances support integration with either Thales Luna HSMs or Entrust nShield HSMs. When using a network-attached HSM, you can provide tight physical access control, allowing only selected security personnel to physically access the HSM that stores the DNSSEC keys."
sourcePath: "current/10.113.21.71/wapidoc/objects/hsm.entrustnshieldgroup.html"
permalink: "/reference/objects/hsm-entrustnshieldgroup/index.html"
---

## Purpose

You can integrate a Grid with a third-party, network-attached Hardware Security Modules (HSMs) for secure private key storage and generation, and zone-signing offloading. Infoblox appliances support integration with either Thales Luna HSMs or Entrust nShield HSMs. When using a network-attached HSM, you can provide tight physical access control, allowing only selected security personnel to physically access the HSM that stores the DNSSEC keys.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/hsm:entrustnshieldgroup` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/hsm:entrustnshieldgroup` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `card_name`
- `entrustnshield_hsm`
- `key_server_ip`
- `name`
- `pass_phrase`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-170-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-170-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-170-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-170-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-170-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-170-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-170-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-170-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-170-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-170-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/hsm:entrustnshieldgroup?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-170-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-170-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/hsm:entrustnshieldgroup"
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
<div id="tabs-170-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-170-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/hsm:entrustnshieldgroup?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-170-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-170-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/hsm:entrustnshieldgroup?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-171-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-171-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-171-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-171-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-171-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-171-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-171-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-171-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-171-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-171-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "card_name": "<card_name>",   "entrustnshield_hsm": "<entrustnshield_hsm>",   "key_server_ip": "<key_server_ip>",   "name": "<name>",   "pass_phrase": "<pass_phrase>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/hsm:entrustnshieldgroup"
```

</div>
<div id="tabs-171-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-171-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "card_name": "<card_name>",
  "entrustnshield_hsm": "<entrustnshield_hsm>",
  "key_server_ip": "<key_server_ip>",
  "name": "<name>",
  "pass_phrase": "<pass_phrase>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/hsm:entrustnshieldgroup",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-171-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-171-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "card_name": "<card_name>",   "entrustnshield_hsm": "<entrustnshield_hsm>",   "key_server_ip": "<key_server_ip>",   "name": "<name>",   "pass_phrase": "<pass_phrase>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/hsm:entrustnshieldgroup"
```

</div>
<div id="tabs-171-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-171-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "card_name": "<card_name>",
  "entrustnshield_hsm": "<entrustnshield_hsm>",
  "key_server_ip": "<key_server_ip>",
  "name": "<name>",
  "pass_phrase": "<pass_phrase>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/hsm:entrustnshieldgroup"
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
    "_ref": "hsm:entrustnshieldgroup/<object-reference>",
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

<section id="hsm-entrustnshieldgroup-the-entrust-nshield-harware-security-module-group-object">

<p>You can integrate a Grid with a third-party, network-attached Hardware
Security Modules (HSMs) for secure private key storage and generation, and
zone-signing offloading. Infoblox appliances support integration with
either Thales Luna HSMs or Entrust nShield HSMs. When using a network-attached HSM, you
can provide tight physical access control, allowing only selected security
personnel to physically access the HSM that stores the DNSSEC keys.</p>
<p>The Entrust nShield Hardware Security Module (HSM) group represents the collection
of Entrust nShield HSM devices that are used for private key storage and
generation.</p>
<p>Note that you can create one Entrust nShield HSM group in the Grid.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to hsm:entrustnshieldgroup are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the Entrust nShield HSM object reference has the following
components:</p>
<blockquote><ul>
<li><p>The Entrust nShield HSM group name</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>hsm:entrustnshieldgroup/
ZG5zLm9wdGlvbl9kZWZpbml0aW9uJGluZm8uLmZhbHNlLjI1Mg:group1</p>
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
<p>The basic version of the object contains the field(s): <strong>comment, key_server_ip, name</strong>.</p>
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
<tr class="row-even"><td><p>card_name</p></td>
<td><p>See the field description for more information</p></td>
</tr>
<tr class="row-odd"><td><p>entrustnshield_hsm</p></td>
<td></td>
</tr>
<tr class="row-even"><td><p>key_server_ip</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td></td>
</tr>
<tr class="row-even"><td><p>pass_phrase</p></td>
<td><p>See the field description for more information</p></td>
</tr>
</tbody>
</table>
<section id="card-name">
<h3>card_name</h3>
<dl class="wapi attribute">
<dt id="hsm:entrustnshieldgroup.card_name">
card_name</dt>
<dd></dd></dl>

<p>The Entrust nShield HSM softcard name.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>You must specify card_name when protection is set to ‘SOFTCARD’.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="hsm:entrustnshieldgroup.comment">
comment</dt>
<dd></dd></dl>

<p>The Entrust nShield HSM group comment.</p>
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
<section id="entrustnshield-hsm">
<h3>entrustnshield_hsm</h3>
<dl class="wapi attribute">
<dt id="hsm:entrustnshieldgroup.entrustnshield_hsm">
entrustnshield_hsm</dt>
<dd></dd></dl>

<p>The list of Entrust nShield HSM devices.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Entrust nShield Hardware Security Module</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="key-server-ip">
<h3>key_server_ip</h3>
<dl class="wapi attribute">
<dt id="hsm:entrustnshieldgroup.key_server_ip">
key_server_ip</dt>
<dd></dd></dl>

<p>The remote file server (RFS) <a href="/reference/glossary/">IPv4 Address</a>.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The key_server_ip is part of the base object.</p>
</section>
<section id="key-server-port">
<h3>key_server_port</h3>
<dl class="wapi attribute">
<dt id="hsm:entrustnshieldgroup.key_server_port">
key_server_port</dt>
<dd></dd></dl>

<p>The remote file server (RFS) port.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>9004</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="hsm:entrustnshieldgroup.name">
name</dt>
<dd></dd></dl>

<p>The Entrust nShield HSM group name.</p>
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
<section id="pass-phrase">
<h3>pass_phrase</h3>
<dl class="wapi attribute">
<dt id="hsm:entrustnshieldgroup.pass_phrase">
pass_phrase</dt>
<dd></dd></dl>

<p>The password phrase used to unlock the Entrust nShield HSM keystore.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>You must specify pass_phrase when protection is set to ‘SOFTCARD’.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>pass_phrase is not readable.</p>
</section>
<section id="protection">
<h3>protection</h3>
<dl class="wapi attribute">
<dt id="hsm:entrustnshieldgroup.protection">
protection</dt>
<dd></dd></dl>

<p>The level of protection that the HSM group uses for the DNSSEC
key data.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>MODULE</p></li>
<li><p>SOFTCARD</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>MODULE</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="status">
<h3>status</h3>
<dl class="wapi attribute">
<dt id="hsm:entrustnshieldgroup.status">
status</dt>
<dd></dd></dl>

<p>The status of all Entrust nShield HSM devices in the group.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>DOWN</p></li>
<li><p>UP</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The status cannot be updated.</p>
<p>status cannot be written.</p>
</section>
</section>
<section id="function-calls">
<h2>Function Calls</h2>
<section id="refresh-hsm">
<h3>refresh_hsm</h3>
<p>This function is used to synchronize the HSM Entrust nShield configuration
of HSM Entrust nShield devices.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>results</strong> ( String. Valid values are: “PASSED”, “INACTIVE”, “FAILED” )
The result of the HSM synchronization operation.</p>
</section>
<section id="test-hsm-status">
<h3>test_hsm_status</h3>
<p>This function is used to test and verify HSM Entrust nShield functionallity
(key pair request, predefined blob signing) via the utilities
of the vendor.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>results</strong> ( String. Valid values are: “PASSED”, “INACTIVE”, “KEY_GEN”, “SIGNING” )
The result of the HSM status test operation.</p>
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
<tr class="row-even"><td><p>card_name</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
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
<tr class="row-even"><td><p>entrustnshield_hsm</p></td>
<td><p>[struct]</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>key_server_ip</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>key_server_port</p></td>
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
<tr class="row-even"><td><p>pass_phrase</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>protection</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
<p>* Required in some cases, see detailed field description above.</p>
</section>
</section>
