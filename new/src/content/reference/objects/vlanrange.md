---
layout: "layouts/object.njk"
title: "vlanrange : VLAN Range object."
objectName: "vlanrange"
objectTitle: "VLAN Range object"
description: "WAPI object reference and examples."
sourcePath: "current/10.113.21.71/wapidoc/objects/vlanrange.html"
permalink: "/reference/objects/vlanrange/index.html"
---

## Purpose

WAPI object reference and examples.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/vlanrange` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/vlanrange` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `end_vlan_id`
- `name`
- `pre_create_vlan`
- `start_vlan_id`
- `vlan_name_prefix`
- `vlan_view`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-439-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-439-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-439-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-439-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-439-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-439-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-439-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-439-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-439-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-439-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/vlanrange?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-439-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-439-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/vlanrange"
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
<div id="tabs-439-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-439-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/vlanrange?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-439-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-439-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/vlanrange?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-440-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-440-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-440-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-440-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-440-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-440-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-440-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-440-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-440-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-440-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "end_vlan_id": "<end_vlan_id>",   "name": "<name>",   "pre_create_vlan": "<pre_create_vlan>",   "start_vlan_id": "<start_vlan_id>",   "vlan_name_prefix": "<vlan_name_prefix>",   "vlan_view": "<vlan_view>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/vlanrange"
```

</div>
<div id="tabs-440-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-440-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "end_vlan_id": "<end_vlan_id>",
  "name": "<name>",
  "pre_create_vlan": "<pre_create_vlan>",
  "start_vlan_id": "<start_vlan_id>",
  "vlan_name_prefix": "<vlan_name_prefix>",
  "vlan_view": "<vlan_view>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/vlanrange",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-440-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-440-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "end_vlan_id": "<end_vlan_id>",   "name": "<name>",   "pre_create_vlan": "<pre_create_vlan>",   "start_vlan_id": "<start_vlan_id>",   "vlan_name_prefix": "<vlan_name_prefix>",   "vlan_view": "<vlan_view>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/vlanrange"
```

</div>
<div id="tabs-440-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-440-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "end_vlan_id": "<end_vlan_id>",
  "name": "<name>",
  "pre_create_vlan": "<pre_create_vlan>",
  "start_vlan_id": "<start_vlan_id>",
  "vlan_name_prefix": "<vlan_name_prefix>",
  "vlan_view": "<vlan_view>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/vlanrange"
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
    "_ref": "vlanrange/<object-reference>",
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

<section id="vlanrange-vlan-range-object">

<section id="object-reference">
<h2>Object Reference</h2>
<p>References to vlanrange are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the vlanrange object reference has the
following components:</p>
<blockquote><ul>
<li><p>Name of the VLAN View to which this VLAN Range belongs.</p></li>
<li><p>Name of the VLAN Range.</p></li>
<li><p>Start vlan id of the VLAN Range.</p></li>
<li><p>End vlan id of the VLAN Range.</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>vlanrange/ZG5zLm5ldHdvcmskMTAuMC4wLjAvMjQvMA:vl_view1/vl_range1/1/10</p>
</dd>
</dl>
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
<p>The basic version of the object contains the field(s): <strong>end_vlan_id, name, start_vlan_id, vlan_view</strong>.</p>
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
<tr class="row-even"><td><p>end_vlan_id</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td></td>
</tr>
<tr class="row-even"><td><p>pre_create_vlan</p></td>
<td><p>This can be specified only on creation</p></td>
</tr>
<tr class="row-odd"><td><p>start_vlan_id</p></td>
<td></td>
</tr>
<tr class="row-even"><td><p>vlan_name_prefix</p></td>
<td><p>This can be specified only on creation</p></td>
</tr>
<tr class="row-odd"><td><p>vlan_view</p></td>
<td></td>
</tr>
</tbody>
</table>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="vlanrange.comment">
comment</dt>
<dd></dd></dl>

<p>A descriptive comment for this VLAN Range.</p>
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
<section id="end-vlan-id">
<h3>end_vlan_id</h3>
<dl class="wapi attribute">
<dt id="vlanrange.end_vlan_id">
end_vlan_id</dt>
<dd></dd></dl>

<p>End ID for VLAN Range.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The end_vlan_id is part of the base object.</p>
</section>
<section id="extattrs">
<h3>extattrs</h3>
<dl class="wapi attribute">
<dt id="vlanrange.extattrs">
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
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="vlanrange.name">
name</dt>
<dd></dd></dl>

<p>Name of the VLAN Range.</p>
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
<section id="pre-create-vlan">
<h3>pre_create_vlan</h3>
<dl class="wapi attribute">
<dt id="vlanrange.pre_create_vlan">
pre_create_vlan</dt>
<dd></dd></dl>

<p>If set on creation VLAN objects will be created
once VLAN Range created.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The field is required and can be specifiedonly on creation.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="start-vlan-id">
<h3>start_vlan_id</h3>
<dl class="wapi attribute">
<dt id="vlanrange.start_vlan_id">
start_vlan_id</dt>
<dd></dd></dl>

<p>Start ID for VLAN Range.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The start_vlan_id is part of the base object.</p>
</section>
<section id="vlan-name-prefix">
<h3>vlan_name_prefix</h3>
<dl class="wapi attribute">
<dt id="vlanrange.vlan_name_prefix">
vlan_name_prefix</dt>
<dd></dd></dl>

<p>If set on creation prefix string will be used for VLAN name.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The field is required and can be specifiedonly on creation.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="vlan-view">
<h3>vlan_view</h3>
<dl class="wapi attribute">
<dt id="vlanrange.vlan_view">
vlan_view</dt>
<dd></dd></dl>

<p>The VLAN View to which this VLAN Range belongs.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The vlan_view is part of the base object.</p>
</section>
</section>
<section id="function-calls">
<h2>Function Calls</h2>
<section id="next-available-vlan-id">
<h3>next_available_vlan_id</h3>
<p>This function retrieves the next available VLAN IDs in the VLAN Range.</p>
<p>This function supports multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>exclude</strong> ( String array. )
A list of VLAN IDs to exclude.</p>
<p><strong>num</strong> ( Unsigned integer. )
The number of VLAN IDs you are requesting.</p>
<p><strong>Output fields</strong></p>
<p><strong>vlan_ids</strong> ( String array. )
The requested VLAN IDs addresses.</p>
</section>
</section>
<section id="delete-arguments">
<h2>Delete arguments</h2>
<p>These fields are used only as delete arguments. They are not actual members of the object and therefore will never be returned by the server with this name unless they are nested return fields.</p>
<section id="delete-vlans">
<h3>delete_vlans</h3>
<dl class="wapi attribute">
<dt id="vlanrange.delete_vlans">
delete_vlans</dt>
<dd></dd></dl>

<p>Vlans delete option. Determines whether all child objects should
be removed alongside with the VLAN Range or child objects should
be assigned to another parental VLAN Range/View. By default child
objects are re-parented.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Notes</strong></p>
<p>delete_vlans is a delete argument.</p>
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
<tr class="row-odd"><td><p>end_vlan_id</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-even"><td><p>extattrs</p></td>
<td><p>Extattr</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>ext</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>pre_create_vlan</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>start_vlan_id</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-even"><td><p>vlan_name_prefix</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>vlan_view</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
<section id="delete-arguments-list">
<h2>Delete Arguments List</h2>
<table class="docutils align-default">
<colgroup>
<col />
<col />
</colgroup>
<thead>
<tr class="row-odd"><th class="head"><p>Argument</p></th>
<th class="head"><p>Type</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even"><td><p>delete_vlans</p></td>
<td><p>Bool</p></td>
</tr>
</tbody>
</table>
</section>
</section>
