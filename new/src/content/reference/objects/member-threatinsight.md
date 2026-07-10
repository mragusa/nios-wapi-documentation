---
layout: "layouts/object.njk"
title: "member:threatinsight : Grid member threat insight object."
objectName: "member:threatinsight"
objectTitle: "Grid member threat insight object"
description: "To mitigate DNS data exfiltration, Infoblox DNS threat insight employs analytics algorithms that analyze incoming DNS queries and responses to detect DNS tunneling traffic."
sourcePath: "current/10.113.21.71/wapidoc/objects/member.threatinsight.html"
permalink: "/reference/objects/member-threatinsight/index.html"
---

## Purpose

To mitigate DNS data exfiltration, Infoblox DNS threat insight employs analytics algorithms that analyze incoming DNS queries and responses to detect DNS tunneling traffic.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/member:threatinsight` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/member:threatinsight` | Not supported for this object. |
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
<button id="tabs-219-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-219-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-219-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-219-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-219-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-219-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-219-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-219-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-219-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-219-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/member:threatinsight?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-219-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-219-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/member:threatinsight"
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
<div id="tabs-219-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-219-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/member:threatinsight?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-219-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-219-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/member:threatinsight?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "member:threatinsight/<object-reference>",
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

<section id="member-threatinsight-grid-member-threat-insight-object">

<p>To mitigate DNS data exfiltration, Infoblox DNS threat insight employs
analytics algorithms that analyze incoming DNS queries and responses to
detect DNS tunneling traffic.</p>
<p>The Grid member threat insight object contains facilities for starting
and stopping the DNS threat insight routines as well as for monitoring
the current status of the threat insight service.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to member:threatinsight are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the Grid member threat insight object reference has
the following components:</p>
<blockquote><ul>
<li><p>The Grid member host name</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>member:threatinsight/
ZG5zLm9wdGlvbl9kZWZpbml0aW9uJGluZm8uLmZhbHNlLjI1Mg:hostname.com</p>
</dd>
</dl>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Global search (searches via <a href="#legacy-link-">the search object</a>)</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>
</section>
<section id="fields">
<h2>Fields</h2>
<p>These fields are actual members of the object;
thus, they can be requested by using _return_fields,
if the fields are readable.</p>
<p>The basic version of the object contains the field(s): <strong>host_name, ipv4_address, ipv6_address, status</strong>.</p>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="member:threatinsight.comment">
comment</dt>
<dd></dd></dl>

<p>The Grid member descriptive comment.</p>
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
<p>The comment cannot be updated.</p>
<p>comment cannot be written.</p>
</section>
<section id="enable-service">
<h3>enable_service</h3>
<dl class="wapi attribute">
<dt id="member:threatinsight.enable_service">
enable_service</dt>
<dd></dd></dl>

<p>Determines whether the threat insight service is enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="host-name">
<h3>host_name</h3>
<dl class="wapi attribute">
<dt id="member:threatinsight.host_name">
host_name</dt>
<dd></dd></dl>

<p>The Grid member host name.</p>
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
<p>The host_name is part of the base object.</p>
<p>The host_name cannot be updated.</p>
<p>host_name cannot be written.</p>
</section>
<section id="ipv4-address">
<h3>ipv4_address</h3>
<dl class="wapi attribute">
<dt id="member:threatinsight.ipv4_address">
ipv4_address</dt>
<dd></dd></dl>

<p>The <a href="/reference/glossary/">IPv4 Address</a> address of the Grid member.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The ipv4_address is part of the base object.</p>
<p>The ipv4_address cannot be updated.</p>
<p>ipv4_address cannot be written.</p>
</section>
<section id="ipv6-address">
<h3>ipv6_address</h3>
<dl class="wapi attribute">
<dt id="member:threatinsight.ipv6_address">
ipv6_address</dt>
<dd></dd></dl>

<p>The <a href="/reference/glossary/">IPv6 Address</a> address of the Grid member.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The ipv6_address is part of the base object.</p>
<p>The ipv6_address cannot be updated.</p>
<p>ipv6_address cannot be written.</p>
</section>
<section id="status">
<h3>status</h3>
<dl class="wapi attribute">
<dt id="member:threatinsight.status">
status</dt>
<dd></dd></dl>

<p>The Grid member threat insight status.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>FAILED</p></li>
<li><p>INACTIVE</p></li>
<li><p>UNKNOWN</p></li>
<li><p>WARNING</p></li>
<li><p>WORKING</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The status is part of the base object.</p>
<p>The status cannot be updated.</p>
<p>status cannot be written.</p>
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
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>enable_service</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>host_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>ipv4_address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-odd"><td><p>status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
</section>
