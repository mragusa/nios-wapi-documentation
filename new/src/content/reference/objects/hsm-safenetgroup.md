---
layout: "layouts/object.njk"
title: "hsm:safenetgroup : The Hardware Security Module SafeNet group object."
objectName: "hsm:safenetgroup"
objectTitle: "The Hardware Security Module SafeNet group object"
description: "Deprecated. You need to use Thales Luna Object instead. You can integrate a Grid with a third-party, network-attached Hardware Security Modules (HSMs) for secure private key storage and generation, and zone-signing offloading. Infoblox appliances support integration with either SafeNet HSMs or Thales HSMs. When using a network-attached HSM, you can provide tight physical access control, allowing only selected security personnel to physically access the HSM that stores the DNSSEC keys."
sourcePath: "current/10.113.21.71/wapidoc/objects/hsm.safenetgroup.html"
permalink: "/reference/objects/hsm-safenetgroup/index.html"
---

## Purpose

Deprecated. You need to use Thales Luna Object instead. You can integrate a Grid with a third-party, network-attached Hardware Security Modules (HSMs) for secure private key storage and generation, and zone-signing offloading. Infoblox appliances support integration with either SafeNet HSMs or Thales HSMs. When using a network-attached HSM, you can provide tight physical access control, allowing only selected security personnel to physically access the HSM that stores the DNSSEC keys.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/hsm:safenetgroup` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/hsm:safenetgroup` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `hsm_safenet`
- `hsm_version`
- `name`
- `pass_phrase`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-172-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-172-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-172-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-172-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-172-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-172-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-172-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-172-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-172-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-172-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/hsm:safenetgroup?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-172-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-172-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/hsm:safenetgroup"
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
<div id="tabs-172-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-172-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/hsm:safenetgroup?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-172-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-172-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/hsm:safenetgroup?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-173-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-173-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-173-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-173-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-173-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-173-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-173-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-173-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-173-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-173-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "hsm_safenet": "<hsm_safenet>",   "hsm_version": "<hsm_version>",   "name": "<name>",   "pass_phrase": "<pass_phrase>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/hsm:safenetgroup"
```

</div>
<div id="tabs-173-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-173-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "hsm_safenet": "<hsm_safenet>",
  "hsm_version": "<hsm_version>",
  "name": "<name>",
  "pass_phrase": "<pass_phrase>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/hsm:safenetgroup",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-173-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-173-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "hsm_safenet": "<hsm_safenet>",   "hsm_version": "<hsm_version>",   "name": "<name>",   "pass_phrase": "<pass_phrase>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/hsm:safenetgroup"
```

</div>
<div id="tabs-173-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-173-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "hsm_safenet": "<hsm_safenet>",
  "hsm_version": "<hsm_version>",
  "name": "<name>",
  "pass_phrase": "<pass_phrase>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/hsm:safenetgroup"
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
    "_ref": "hsm:safenetgroup/<object-reference>",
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

<section id="hsm-safenetgroup-the-hardware-security-module-safenet-group-object">

<p>Deprecated. You need to use Thales Luna Object instead.
You can integrate a Grid with a third-party, network-attached Hardware
Security Modules (HSMs) for secure private key storage and generation, and
zone-signing offloading. Infoblox appliances support integration with
either SafeNet HSMs or Thales HSMs. When using a network-attached HSM, you
can provide tight physical access control, allowing only selected security
personnel to physically access the HSM that stores the DNSSEC keys.</p>
<p>The Hardware Security Module (HSM) SafeNet group represents the collection
of HSM SafeeNet devices that are used for private key storage and
generation.</p>
<p>Note that you can create one HSM SafeNet group in the Grid.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to hsm:safenetgroup are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the Theales HSM object reference has the following
components:</p>
<blockquote><ul>
<li><p>The HSM SafeNet group name</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>hsm:safenetgroup/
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
<p>The basic version of the object contains the field(s): <strong>comment, hsm_version, name</strong>.</p>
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
<tr class="row-even"><td><p>hsm_safenet</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>hsm_version</p></td>
<td></td>
</tr>
<tr class="row-even"><td><p>name</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>pass_phrase</p></td>
<td></td>
</tr>
</tbody>
</table>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="hsm:safenetgroup.comment">
comment</dt>
<dd></dd></dl>

<p>The HSM SafeNet group comment.</p>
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
<section id="group-sn">
<h3>group_sn</h3>
<dl class="wapi attribute">
<dt id="hsm:safenetgroup.group_sn">
group_sn</dt>
<dd></dd></dl>

<p>The HSM SafeNet group serial number.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The group_sn cannot be updated.</p>
<p>group_sn cannot be written.</p>
</section>
<section id="hsm-safenet">
<h3>hsm_safenet</h3>
<dl class="wapi attribute">
<dt id="hsm:safenetgroup.hsm_safenet">
hsm_safenet</dt>
<dd></dd></dl>

<p>The list of HSM SafeNet devices.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">SafeNet Hardware Security Module</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="hsm-version">
<h3>hsm_version</h3>
<dl class="wapi attribute">
<dt id="hsm:safenetgroup.hsm_version">
hsm_version</dt>
<dd></dd></dl>

<p>The HSM SafeNet version.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>LunaSA_4</p></li>
<li><p>LunaSA_5</p></li>
<li><p>LunaSA_6</p></li>
<li><p>LunaSA_7</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The hsm_version is part of the base object.</p>
<p>The hsm_version cannot be updated.</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="hsm:safenetgroup.name">
name</dt>
<dd></dd></dl>

<p>The HSM SafeNet group name.</p>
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
<dt id="hsm:safenetgroup.pass_phrase">
pass_phrase</dt>
<dd></dd></dl>

<p>The pass phrase used to unlock the HSM SafeNet keystore.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>pass_phrase is not readable.</p>
</section>
<section id="status">
<h3>status</h3>
<dl class="wapi attribute">
<dt id="hsm:safenetgroup.status">
status</dt>
<dd></dd></dl>

<p>The status of all HSM SafeNet devices in the group.</p>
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
<p>This function is used to synchronize the HSM SafeNet configuration
of the HSM SafeNet devices.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>results</strong> ( String. Valid values are: “PASSED”, “INACTIVE”, “FAILED” )
The result of the HSM synchronization operation.</p>
</section>
<section id="test-hsm-status">
<h3>test_hsm_status</h3>
<p>This function is used to test and verify HSM SafeNet functionallity
(key pair request, predefined blob signing) via the utilities of the
vendor.</p>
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
<tr class="row-even"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>group_sn</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>hsm_safenet</p></td>
<td><p>[struct]</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>hsm_version</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>pass_phrase</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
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
</section>
</section>
