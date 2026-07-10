---
layout: "layouts/object.njk"
title: "extensibleattributedef : Extensible Attribute Definition object."
objectName: "extensibleattributedef"
objectTitle: "Extensible Attribute Definition object"
description: "The Extensible Attribute Definition object is used to retrieve the definition of an extensible attribute."
sourcePath: "current/10.113.21.71/wapidoc/objects/extensibleattributedef.html"
permalink: "/reference/objects/extensibleattributedef/index.html"
---

## Purpose

The Extensible Attribute Definition object is used to retrieve the definition of an extensible attribute.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/extensibleattributedef` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/extensibleattributedef` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `name`
- `type`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-114-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-114-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-114-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-114-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-114-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-114-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-114-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-114-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-114-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-114-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/extensibleattributedef?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-114-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-114-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/extensibleattributedef"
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
<div id="tabs-114-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-114-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/extensibleattributedef?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-114-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-114-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/extensibleattributedef?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-115-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-115-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-115-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-115-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-115-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-115-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-115-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-115-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-115-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-115-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "name": "<name>",   "type": "<type>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/extensibleattributedef"
```

</div>
<div id="tabs-115-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-115-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "name": "<name>",
  "type": "<type>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/extensibleattributedef",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-115-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-115-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "name": "<name>",   "type": "<type>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/extensibleattributedef"
```

</div>
<div id="tabs-115-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-115-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "name": "<name>",
  "type": "<type>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/extensibleattributedef"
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
    "_ref": "extensibleattributedef/<object-reference>",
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

<section id="extensibleattributedef-extensible-attribute-definition-object">

<p>The Extensible Attribute Definition object is used to retrieve the
definition of an extensible attribute.</p>
<p>Defined attributes can be associated with other Infoblox objects: DHCP Fixed
Address, DHCP Fixed Address Template, DHCP Network, DHCP Network Template,
DHCP Range, DHCP Range Template, DNS Host, DHCP Failover and DNS Zone
objects that support extensible attributes</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to extensibleattributedef are <a href="/getting-started/overview/">object references</a>.</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Global search (searches via <a href="#legacy-link-">the search object</a>)</p></li>
<li><p>Scheduling</p></li>
<li><p>CSV export</p></li>
</ul>
</section>
<section id="fields">
<h2>Fields</h2>
<p>These fields are actual members of the object;
thus, they can be requested by using _return_fields,
if the fields are readable.</p>
<p>The basic version of the object contains the field(s): <strong>comment, default_value, name, type</strong>.</p>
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
</tbody>
</table>
<section id="allowed-object-types">
<h3>allowed_object_types</h3>
<dl class="wapi attribute">
<dt id="extensibleattributedef.allowed_object_types">
allowed_object_types</dt>
<dd></dd></dl>

<p>The object types this extensible attribute
is allowed to associate with.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="extensibleattributedef.comment">
comment</dt>
<dd></dd></dl>

<p>Comment for the Extensible Attribute Definition;
maximum 256 characters.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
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
<section id="default-value">
<h3>default_value</h3>
<dl class="wapi attribute">
<dt id="extensibleattributedef.default_value">
default_value</dt>
<dd></dd></dl>

<p>Default value used to pre-populate the attribute value in the GUI.
For email, URL, and string types, the value is a string with
a maximum of 256 characters. For an integer, the value is an integer
from -2147483648 through 2147483647. For a date, the value is
the number of seconds that have elapsed since January 1st, 1970 UTC.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The default_value is part of the base object.</p>
</section>
<section id="descendants-action">
<h3>descendants_action</h3>
<dl class="wapi attribute">
<dt id="extensibleattributedef.descendants_action">
descendants_action</dt>
<dd></dd></dl>

<p>This option describes the action that must be taken on
the extensible attribute by its descendant
in case the ‘Inheritable’ flag is set.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Descendants</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>descendants_action is not readable.</p>
</section>
<section id="flags">
<h3>flags</h3>
<dl class="wapi attribute">
<dt id="extensibleattributedef.flags">
flags</dt>
<dd></dd></dl>

<p>This field contains extensible attribute flags. Possible values:
(A)udited, (C)loud API, Cloud (G)master, (I)nheritable,
(L)isted, (M)andatory value, MGM (P)rivate, (R)ead Only,
(S)ort enum values, Multiple (V)alues
If there are two or more flags in the field,
you must list them according to the order they are listed above.</p>
<p>For example, ‘CR’ is a valid value for the ‘flags’ field
because C = Cloud API is listed before R = Read only.
However, the value ‘RC’ is invalid because
the order for the ‘flags’ field is broken.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="list-values">
<h3>list_values</h3>
<dl class="wapi attribute">
<dt id="extensibleattributedef.list_values">
list_values</dt>
<dd></dd></dl>

<p>List of Values.
Applicable if the extensible attribute type is ENUM.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">List of values</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="max">
<h3>max</h3>
<dl class="wapi attribute">
<dt id="extensibleattributedef.max">
max</dt>
<dd></dd></dl>

<p>Maximum allowed value of extensible attribute.
Applicable if the extensible attribute type is INTEGER.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="min">
<h3>min</h3>
<dl class="wapi attribute">
<dt id="extensibleattributedef.min">
min</dt>
<dd></dd></dl>

<p>Minimum allowed value of extensible attribute.
Applicable if the extensible attribute type is INTEGER.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="extensibleattributedef.name">
name</dt>
<dd></dd></dl>

<p>The name of the Extensible Attribute Definition.</p>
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
<section id="namespace">
<h3>namespace</h3>
<dl class="wapi attribute">
<dt id="extensibleattributedef.namespace">
namespace</dt>
<dd></dd></dl>

<p>Namespace for the Extensible Attribute Definition.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>CLOUD</p></li>
<li><p>CLOUD_GM</p></li>
<li><p>MSADSITES</p></li>
<li><p>RIPE</p></li>
<li><p>default</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The namespace cannot be updated.</p>
<p>namespace cannot be written.</p>
</section>
<section id="type">
<h3>type</h3>
<dl class="wapi attribute">
<dt id="extensibleattributedef.type">
type</dt>
<dd></dd></dl>

<p>Type for the Extensible Attribute Definition.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>DATE</p></li>
<li><p>EMAIL</p></li>
<li><p>ENUM</p></li>
<li><p>INTEGER</p></li>
<li><p>STRING</p></li>
<li><p>URL</p></li>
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
<p>The type is part of the base object.</p>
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
<tr class="row-even"><td><p>allowed_object_types</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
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
<tr class="row-even"><td><p>default_value</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>descendants_action</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>flags</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>list_values</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>max</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>min</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>namespace</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>type</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
</section>
