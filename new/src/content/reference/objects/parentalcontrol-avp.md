---
layout: "layouts/object.njk"
title: "parentalcontrol:avp : The parental control AVP object."
objectName: "parentalcontrol:avp"
objectTitle: "The parental control AVP object"
description: "The accounting attribute value pair object is used to extract accounting information from accounting protocols logs."
sourcePath: "current/10.113.21.71/wapidoc/objects/parentalcontrol.avp.html"
permalink: "/reference/objects/parentalcontrol-avp/index.html"
---

## Purpose

The accounting attribute value pair object is used to extract accounting information from accounting protocols logs.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/parentalcontrol:avp` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/parentalcontrol:avp` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `name`
- `type`
- `value_type`
- `vendor_id`
- `vendor_type`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-269-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-269-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-269-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-269-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-269-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-269-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-269-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-269-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-269-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-269-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/parentalcontrol:avp?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-269-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-269-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/parentalcontrol:avp"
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
<div id="tabs-269-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-269-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/parentalcontrol:avp?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-269-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-269-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/parentalcontrol:avp?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-270-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-270-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-270-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-270-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-270-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-270-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-270-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-270-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-270-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-270-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "name": "<name>",   "type": "<type>",   "value_type": "<value_type>",   "vendor_id": "<vendor_id>",   "vendor_type": "<vendor_type>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/parentalcontrol:avp"
```

</div>
<div id="tabs-270-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-270-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "name": "<name>",
  "type": "<type>",
  "value_type": "<value_type>",
  "vendor_id": "<vendor_id>",
  "vendor_type": "<vendor_type>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/parentalcontrol:avp",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-270-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-270-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "name": "<name>",   "type": "<type>",   "value_type": "<value_type>",   "vendor_id": "<vendor_id>",   "vendor_type": "<vendor_type>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/parentalcontrol:avp"
```

</div>
<div id="tabs-270-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-270-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "name": "<name>",
  "type": "<type>",
  "value_type": "<value_type>",
  "vendor_id": "<vendor_id>",
  "vendor_type": "<vendor_type>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/parentalcontrol:avp"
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
    "_ref": "parentalcontrol:avp/<object-reference>",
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

<section id="parentalcontrol-avp-the-parental-control-avp-object">

<p>The accounting attribute value pair object is used to extract
accounting information from accounting protocols logs.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to parentalcontrol:avp are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the parentalcontrol:avp object reference has the
following components:</p>
<blockquote><ul>
<li><p>The name of the AVP.</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>parentalcontrol:avp/
b25lLmltY19hY2NvdW50aW5nX2F2cCR0ZXRyYW5vZGU:tetranode</p>
</dd>
</dl>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>
</section>
<section id="fields">
<h2>Fields</h2>
<p>These fields are actual members of the object;
thus, they can be requested by using _return_fields,
if the fields are readable.</p>
<p>The basic version of the object contains the field(s): <strong>name, type, value_type</strong>.</p>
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
<tr class="row-odd"><td><p>type</p></td>
<td></td>
</tr>
<tr class="row-even"><td><p>value_type</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>vendor_id</p></td>
<td><p>You must specify vendor_id when type is 26.</p></td>
</tr>
<tr class="row-even"><td><p>vendor_type</p></td>
<td><p>You must specify vendor_type when type is 26.</p></td>
</tr>
</tbody>
</table>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:avp.comment">
comment</dt>
<dd></dd></dl>

<p>The comment for the AVP.</p>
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
<section id="domain-types">
<h3>domain_types</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:avp.domain_types">
domain_types</dt>
<dd></dd></dl>

<p>The list of domains applicable to AVP.</p>
<p><strong>Type</strong></p>
<p>Enum values array.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>ANCILLARY</p></li>
<li><p>IP_SPACE_DIS</p></li>
<li><p>NAS_CONTEXT</p></li>
<li><p>SUBS_ID</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="is-restricted">
<h3>is_restricted</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:avp.is_restricted">
is_restricted</dt>
<dd></dd></dl>

<p>Determines if AVP is restricted to domains.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:avp.name">
name</dt>
<dd></dd></dl>

<p>The name of AVP.</p>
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
<section id="type">
<h3>type</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:avp.type">
type</dt>
<dd></dd></dl>

<p>The type of AVP as per RFC 2865/2866.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The type is part of the base object.</p>
</section>
<section id="user-defined">
<h3>user_defined</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:avp.user_defined">
user_defined</dt>
<dd></dd></dl>

<p>Determines if AVP was defined by user.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The user_defined cannot be updated.</p>
<p>user_defined cannot be written.</p>
</section>
<section id="value-type">
<h3>value_type</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:avp.value_type">
value_type</dt>
<dd></dd></dl>

<p>The type of value.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>BYTE</p></li>
<li><p>DATE</p></li>
<li><p>INTEGER</p></li>
<li><p>INTEGER64</p></li>
<li><p>IPADDR</p></li>
<li><p>IPV6ADDR</p></li>
<li><p>IPV6IFID</p></li>
<li><p>IPV6PREFIX</p></li>
<li><p>OCTETS</p></li>
<li><p>SHORT</p></li>
<li><p>STRING</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The value_type is part of the base object.</p>
</section>
<section id="vendor-id">
<h3>vendor_id</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:avp.vendor_id">
vendor_id</dt>
<dd></dd></dl>

<p>The vendor ID as per RFC 2865/2866.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>You must specify vendor_id when type is 26.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="vendor-type">
<h3>vendor_type</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:avp.vendor_type">
vendor_type</dt>
<dd></dd></dl>

<p>The vendor type as per RFC 2865/2866.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>You must specify vendor_type when type is 26.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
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
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>domain_types</p></td>
<td><p>[Enum]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>is_restricted</p></td>
<td><p>Bool</p></td>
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
<tr class="row-even"><td><p>type</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>user_defined</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>value_type</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>vendor_id</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>vendor_type</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
<p>* Required in some cases, see detailed field description above.</p>
</section>
</section>
