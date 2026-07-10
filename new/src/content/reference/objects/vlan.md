---
layout: "layouts/object.njk"
title: "vlan : VLAN object."
objectName: "vlan"
objectTitle: "VLAN object"
description: "WAPI object reference and examples."
sourcePath: "current/10.113.21.71/wapidoc/objects/vlan.html"
permalink: "/reference/objects/vlan/index.html"
---

## Purpose

WAPI object reference and examples.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/vlan` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/vlan` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `id`
- `name`
- `parent`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-437-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-437-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-437-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-437-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-437-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-437-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-437-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-437-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-437-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-437-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/vlan?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-437-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-437-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/vlan"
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
<div id="tabs-437-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-437-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/vlan?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-437-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-437-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/vlan?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-438-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-438-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-438-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-438-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-438-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-438-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-438-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-438-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-438-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-438-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "id": "<id>",   "name": "<name>",   "parent": "<parent>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/vlan"
```

</div>
<div id="tabs-438-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-438-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "id": "<id>",
  "name": "<name>",
  "parent": "<parent>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/vlan",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-438-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-438-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "id": "<id>",   "name": "<name>",   "parent": "<parent>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/vlan"
```

</div>
<div id="tabs-438-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-438-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "id": "<id>",
  "name": "<name>",
  "parent": "<parent>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/vlan"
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
    "_ref": "vlan/<object-reference>",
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

<section id="vlan-vlan-object">

<section id="object-reference">
<h2>Object Reference</h2>
<p>References to vlan are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the vlan object reference has the
following components:</p>
<blockquote><ul>
<li><p>Name of VLAN View or/and VLAN Range to which this VLAN belongs.</p></li>
<li><p>Name of the VLAN.</p></li>
<li><p>Id of the VLAN.</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>vlan/ZG5zLnZsYW4kLmNvbS5pbmZvYmxveC5kbn:vl_view1/vlan1/1
vlan/ZG5zLnZsYW4kLmNvbS5pbmZvYmxveC5kbn:vl_view1/vl_range1/vlan1/1</p>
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
<p>The basic version of the object contains the field(s): <strong>id, name, parent</strong>.</p>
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
<tr class="row-even"><td><p>id</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td></td>
</tr>
<tr class="row-even"><td><p>parent</p></td>
<td></td>
</tr>
</tbody>
</table>
<section id="assigned-to">
<h3>assigned_to</h3>
<dl class="wapi attribute">
<dt id="vlan.assigned_to">
assigned_to</dt>
<dd></dd></dl>

<p>List of objects VLAN is assigned to.</p>
<p><strong>Type</strong></p>
<p>An array of the following objects: <a href="#legacy-link-">network</a>, <a href="#legacy-link-">ipv6network</a>.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The assigned_to cannot be updated.</p>
<p>assigned_to cannot be written.</p>
</section>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="vlan.comment">
comment</dt>
<dd></dd></dl>

<p>A descriptive comment for this VLAN.</p>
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
<section id="contact">
<h3>contact</h3>
<dl class="wapi attribute">
<dt id="vlan.contact">
contact</dt>
<dd></dd></dl>

<p>Contact information for person/team managing or using VLAN.</p>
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
<section id="department">
<h3>department</h3>
<dl class="wapi attribute">
<dt id="vlan.department">
department</dt>
<dd></dd></dl>

<p>Department where VLAN is used.</p>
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
<section id="description">
<h3>description</h3>
<dl class="wapi attribute">
<dt id="vlan.description">
description</dt>
<dd></dd></dl>

<p>Description for the VLAN object, may be potentially used
for longer VLAN names.</p>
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
<section id="extattrs">
<h3>extattrs</h3>
<dl class="wapi attribute">
<dt id="vlan.extattrs">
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
<section id="id">
<h3>id</h3>
<dl class="wapi attribute">
<dt id="vlan.id">
id</dt>
<dd></dd></dl>

<p>VLAN ID value.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<blockquote><blockquote><p>The field also supports automatic selection of the next available
VLAN ID in the specified vlanview or vlanrange. You can specify
the vlanview or vlanrange in the following way:</p>
<p>Using a vlanview or vlanrange WAPI reference:</p>
<ul>
<li><p>func:nextavailablevlanid:&lt;reference&gt;</p></li>
</ul>
<p>Scheduled and approval operations are not supported when
using the automatic VLAN ID selection.</p>
<p>When you specify a vlanview/vlanrange for automatic
VLAN ID selection, you should also add a parent field in the
object to be inserted with the same vlanview/vlanrange
because the vlanview/vlanrange for automatic VLAN ID
selection is not used for the actual object
insertion.</p>
<p>NOTE: Automatic selection is supported only for JSON and XML
requests.</p>
<p>Examples:</p>
<ul>
<li><p>func:nextavailablevlanid:vlanview/ZG5zLnZsYW5fdmlldyRW:vl_view1/1/100</p></li>
<li><p>func:nextavailablevlanid:vlanrange/ZG5zLm5ldHdvcmskMTAu:vl_view1/vl_range1/1/10</p></li>
</ul>
</blockquote>
<p>This field can also be retrieved from a function call as part of an object
insertion. The supported function calls for this field are:</p>
<blockquote><ul>
<li><p><a href="#legacy-link-#vlanview-next-available-vlan-id">the next_available_vlan_id function call in object vlanview</a> (default parameters: <strong>{‘num’: 1}</strong>)</p></li>
<li><p><a href="#legacy-link-#vlanrange-next-available-vlan-id">the next_available_vlan_id function call in object vlanrange</a> (default parameters: <strong>{‘num’: 1}</strong>)</p></li>
</ul>
</blockquote>
<p>To find out if the function can be called when _object_parameters matches
multiple objects, see the function documentation.</p>
<p>The default parameters are passed to the specified function call and can be
overridden by passing different values for the same parameter in
_parameters.</p>
<p>To execute the function call, a dictionary must be set in this field with
the following parameters:</p>
<blockquote><table class="docutils align-default">
<colgroup>
<col />
<col />
<col />
</colgroup>
<thead>
<tr class="row-odd"><th class="head"><p>Mandatory</p></th>
<th class="head"><p>Name</p></th>
<th class="head"><p>Comment</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even"><td><p>Y</p></td>
<td><p><strong>_object_function</strong></p></td>
<td><p>The name of the function.</p></td>
</tr>
<tr class="row-odd"><td><p>Y</p></td>
<td><p><strong>_result_field</strong></p></td>
<td><p>The field in which the function returns its result.</p></td>
</tr>
<tr class="row-even"><td><p>See comment</p></td>
<td><p><strong>_object</strong></p></td>
<td><p>The WAPI object type on which the function calls. Either _object or _object_ref must be set.</p></td>
</tr>
<tr class="row-odd"><td><p>See comment</p></td>
<td><p><strong>_object_ref</strong></p></td>
<td><p>A WAPI object reference on which the function calls. Either _object or _object_ref must be set.</p></td>
</tr>
<tr class="row-even"><td><p>N</p></td>
<td><p><strong>_parameters</strong></p></td>
<td><p>The parameters to be passed to the function.</p></td>
</tr>
<tr class="row-odd"><td><p>See comment</p></td>
<td><p><strong>_object_parameters</strong></p></td>
<td><p>The parameters used for the object search, mandatory if _object is set.</p></td>
</tr>
</tbody>
</table>
</blockquote>
<p>As part of the insertion, the object identified by _object and
_object_parameters will be fetched, and the function identified by
_object_function will be called with the parameters specified in
_parameters. The result of this function will be retrieved and the field of
this function specified in _result_field will be extracted and used as the
value for this field.</p>
<p>Note that if the function call returns a list, and the field requires a
single value, the first value on the list will be used.</p>
<p>The following example uses a value for the ‘next_available_ip’ field in the
9.0.0.0/8 network, excluding IP addresses 9.0.0.1 and 9.0.0.2:</p>
<pre class="code-block"><code>{
    &#39;_object_function&#39;: &#39;next_available_ip&#39;,
    &#39;_parameters&#39;: {
        &#39;exclude&#39;: [&#39;9.0.0.1&#39;, &#39;9.0.0.2&#39;],
    },
    &#39;_result_field&#39;: &#39;ips&#39;,
    &#39;_object&#39;: &#39;network&#39;,
    &#39;_object_parameters&#39;: {
        &#39;network&#39;: &#39;9.0.0.0/8&#39;,
        &#39;network_view&#39;: &#39;newdefaultnv&#39;,
    }
}
</code></pre>
<p>Note this function call might not be valid for this particular
field, this is just an example.</p>
</blockquote>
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
<p>The id is part of the base object.</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="vlan.name">
name</dt>
<dd></dd></dl>

<p>Name of the VLAN.</p>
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
<section id="parent">
<h3>parent</h3>
<dl class="wapi attribute">
<dt id="vlan.parent">
parent</dt>
<dd></dd></dl>

<p>The VLAN View or VLAN Range to which this VLAN belongs.</p>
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
<p>The parent is part of the base object.</p>
</section>
<section id="reserved">
<h3>reserved</h3>
<dl class="wapi attribute">
<dt id="vlan.reserved">
reserved</dt>
<dd></dd></dl>

<p>When set VLAN can only be assigned to IPAM object manually.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="status">
<h3>status</h3>
<dl class="wapi attribute">
<dt id="vlan.status">
status</dt>
<dd></dd></dl>

<p>Status of VLAN object. Can be Assigned, Unassigned, Reserved.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>ASSIGNED</p></li>
<li><p>RESERVED</p></li>
<li><p>UNASSIGNED</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The status cannot be updated.</p>
<p>status cannot be written.</p>
</section>
</section>
<section id="search-only-fields">
<h2>Search-only Fields</h2>
<p>These fields are used only for searching. They are not actual members of the object and therefore the server does not return these fields with this name unless they are nested return fields.</p>
<section id="get-associations">
<h3>get_associations</h3>
<dl class="wapi attribute">
<dt id="vlan.get_associations">
get_associations</dt>
<dd></dd></dl>

<p>Option to return all associated VLANs from other VLAN Ranges.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>get_associations is a search-only field.</p>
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
<tr class="row-even"><td><p>assigned_to</p></td>
<td><p>obj</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>contact</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>department</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>description</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>extattrs</p></td>
<td><p>Extattr</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>ext</p></td>
</tr>
<tr class="row-even"><td><p>id</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>parent</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>reserved</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
<section id="search-only-fields-list">
<h2>Search-only Fields List</h2>
<table class="docutils align-default">
<colgroup>
<col />
<col />
<col />
</colgroup>
<thead>
<tr class="row-odd"><th class="head"><p>Field</p></th>
<th class="head"><p>Type</p></th>
<th class="head"><p>Search</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even"><td><p>get_associations</p></td>
<td><p>Bool</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
</section>
