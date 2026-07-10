---
layout: "layouts/object.njk"
title: "mssuperscope : Microsoft DHCP superscope object."
objectName: "mssuperscope"
objectTitle: "Microsoft DHCP superscope object"
description: "This object represents a superscope feature of Microsoft DHCP server. You can use a superscope to group and activate multiple ranges via a single object."
sourcePath: "current/10.113.21.71/wapidoc/objects/mssuperscope.html"
permalink: "/reference/objects/mssuperscope/index.html"
---

## Purpose

This object represents a superscope feature of Microsoft DHCP server. You can use a superscope to group and activate multiple ranges via a single object.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/mssuperscope` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/mssuperscope` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `name`
- `ranges`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-233-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-233-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-233-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-233-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-233-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-233-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-233-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-233-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-233-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-233-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/mssuperscope?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-233-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-233-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/mssuperscope"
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
<div id="tabs-233-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-233-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/mssuperscope?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-233-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-233-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/mssuperscope?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-234-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-234-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-234-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-234-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-234-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-234-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-234-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-234-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-234-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-234-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "name": "<name>",   "ranges": "<ranges>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/mssuperscope"
```

</div>
<div id="tabs-234-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-234-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "name": "<name>",
  "ranges": "<ranges>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/mssuperscope",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-234-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-234-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "name": "<name>",   "ranges": "<ranges>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/mssuperscope"
```

</div>
<div id="tabs-234-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-234-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "name": "<name>",
  "ranges": "<ranges>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/mssuperscope"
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
    "_ref": "mssuperscope/<object-reference>",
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

<section id="mssuperscope-microsoft-dhcp-superscope-object">

<p>This object represents a superscope feature of Microsoft DHCP server.
You can use a superscope to group and activate multiple ranges via
a single object.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to mssuperscope are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the Microsoft DHCP superscope object reference has
the following components:</p>
<blockquote><ul>
<li><p>The name of the Microsoft DHCP superscope</p></li>
<li><p>The name of the network view where the Microsoft DHCP superscope
resides</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>mssuperscope/ZG5zLmJpbmRfY25h:scopename/networkviewname</p>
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
<p>The basic version of the object contains the field(s): <strong>disable, name, network_view</strong>.</p>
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
<tr class="row-odd"><td><p>ranges</p></td>
<td></td>
</tr>
</tbody>
</table>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="mssuperscope.comment">
comment</dt>
<dd></dd></dl>

<p>The superscope descriptive comment.</p>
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
<section id="dhcp-utilization">
<h3>dhcp_utilization</h3>
<dl class="wapi attribute">
<dt id="mssuperscope.dhcp_utilization">
dhcp_utilization</dt>
<dd></dd></dl>

<p>The percentage of the total DHCP usage of the ranges in the superscope.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The dhcp_utilization cannot be updated.</p>
<p>dhcp_utilization cannot be written.</p>
</section>
<section id="dhcp-utilization-status">
<h3>dhcp_utilization_status</h3>
<dl class="wapi attribute">
<dt id="mssuperscope.dhcp_utilization_status">
dhcp_utilization_status</dt>
<dd></dd></dl>

<p>Utilization level of the DHCP range objects that belong to the
superscope.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>FULL</p></li>
<li><p>HIGH</p></li>
<li><p>LOW</p></li>
<li><p>NORMAL</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The dhcp_utilization_status cannot be updated.</p>
<p>dhcp_utilization_status cannot be written.</p>
</section>
<section id="disable">
<h3>disable</h3>
<dl class="wapi attribute">
<dt id="mssuperscope.disable">
disable</dt>
<dd></dd></dl>

<p>Determines whether the superscope is disabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The disable is part of the base object.</p>
</section>
<section id="dynamic-hosts">
<h3>dynamic_hosts</h3>
<dl class="wapi attribute">
<dt id="mssuperscope.dynamic_hosts">
dynamic_hosts</dt>
<dd></dd></dl>

<p>The total number of DHCP leases issued for the DHCP range objects
that belong to the superscope.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The dynamic_hosts cannot be updated.</p>
<p>dynamic_hosts cannot be written.</p>
</section>
<section id="extattrs">
<h3>extattrs</h3>
<dl class="wapi attribute">
<dt id="mssuperscope.extattrs">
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
<section id="high-water-mark">
<h3>high_water_mark</h3>
<dl class="wapi attribute">
<dt id="mssuperscope.high_water_mark">
high_water_mark</dt>
<dd></dd></dl>

<p>The percentage value for DHCP range usage after which an alarm
will be active.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The high_water_mark cannot be updated.</p>
<p>high_water_mark cannot be written.</p>
</section>
<section id="high-water-mark-reset">
<h3>high_water_mark_reset</h3>
<dl class="wapi attribute">
<dt id="mssuperscope.high_water_mark_reset">
high_water_mark_reset</dt>
<dd></dd></dl>

<p>The percentage value for DHCP range usage after which an alarm
will be reset.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The high_water_mark_reset cannot be updated.</p>
<p>high_water_mark_reset cannot be written.</p>
</section>
<section id="low-water-mark">
<h3>low_water_mark</h3>
<dl class="wapi attribute">
<dt id="mssuperscope.low_water_mark">
low_water_mark</dt>
<dd></dd></dl>

<p>The percentage value for DHCP range usage below which an alarm
will be active.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The low_water_mark cannot be updated.</p>
<p>low_water_mark cannot be written.</p>
</section>
<section id="low-water-mark-reset">
<h3>low_water_mark_reset</h3>
<dl class="wapi attribute">
<dt id="mssuperscope.low_water_mark_reset">
low_water_mark_reset</dt>
<dd></dd></dl>

<p>The percentage value for DHCP range usage below which an alarm
will be reset.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The low_water_mark_reset cannot be updated.</p>
<p>low_water_mark_reset cannot be written.</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="mssuperscope.name">
name</dt>
<dd></dd></dl>

<p>The name of the Microsoft DHCP superscope.</p>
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
<section id="network-view">
<h3>network_view</h3>
<dl class="wapi attribute">
<dt id="mssuperscope.network_view">
network_view</dt>
<dd></dd></dl>

<p>The name of the network view in which the superscope resides.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>The default network view</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The network_view is part of the base object.</p>
</section>
<section id="ranges">
<h3>ranges</h3>
<dl class="wapi attribute">
<dt id="mssuperscope.ranges">
ranges</dt>
<dd></dd></dl>

<p>The list of DHCP ranges that are associated with the superscope.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="#legacy-link-">range</a> object array.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="static-hosts">
<h3>static_hosts</h3>
<dl class="wapi attribute">
<dt id="mssuperscope.static_hosts">
static_hosts</dt>
<dd></dd></dl>

<p>The number of static DHCP addresses configured in DHCP range objects
that belong to the superscope.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The static_hosts cannot be updated.</p>
<p>static_hosts cannot be written.</p>
</section>
<section id="total-hosts">
<h3>total_hosts</h3>
<dl class="wapi attribute">
<dt id="mssuperscope.total_hosts">
total_hosts</dt>
<dd></dd></dl>

<p>The total number of DHCP addresses configured in DHCP range objects
that belong to the superscope.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The total_hosts cannot be updated.</p>
<p>total_hosts cannot be written.</p>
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
<tr class="row-odd"><td><p>dhcp_utilization</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dhcp_utilization_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>disable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dynamic_hosts</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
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
<tr class="row-even"><td><p>high_water_mark</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>high_water_mark_reset</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>low_water_mark</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>low_water_mark_reset</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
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
<tr class="row-odd"><td><p>network_view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>ranges</p></td>
<td><p>[obj]</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>static_hosts</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>total_hosts</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
</section>
