---
layout: "layouts/object.njk"
title: "zone_auth_discrepancy : Zone discrepancy information object."
objectName: "zone_auth_discrepancy"
objectTitle: "Zone discrepancy information object"
description: "This object contains information about discrepancies found when performing a DNS integrity check for a zone."
sourcePath: "current/10.113.21.71/wapidoc/objects/zone_auth_discrepancy.html"
permalink: "/reference/objects/zone-auth-discrepancy/index.html"
---

## Purpose

This object contains information about discrepancies found when performing a DNS integrity check for a zone.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/zone_auth_discrepancy` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/zone_auth_discrepancy` | Not supported for this object. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Not supported for this object. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Not supported for this object. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

This object has no required create fields documented in the source reference, or creation is not supported.

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-445-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-445-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-445-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-445-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-445-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-445-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-445-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-445-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-445-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-445-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/zone_auth_discrepancy?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-445-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-445-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/zone_auth_discrepancy"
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
<div id="tabs-445-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-445-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/zone_auth_discrepancy?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-445-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-445-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/zone_auth_discrepancy?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "zone_auth_discrepancy/<object-reference>",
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

<section id="zone-auth-discrepancy-zone-discrepancy-information-object">

<p>This object contains information about discrepancies found when performing
a DNS integrity check for a zone.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to zone_auth_discrepancy are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a DNS Auth Zone discrepancy object reference has the
following components:</p>
<blockquote><ul>
<li><p>The FQDN of the zone being checked.</p></li>
<li><p>The name of the view in which the zone being checked resides.</p></li>
</ul>
</blockquote>
<p>Example: zone_auth_discrepancy/ZG5zLmhvc3QkLl9kZWZhd3QuaDE:zone.com/default</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Modify (update)</p></li>
<li><p>Permissions</p></li>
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
<p>The basic version of the object contains the field(s): <strong>description, severity, timestamp, zone</strong>.</p>
<section id="description">
<h3>description</h3>
<dl class="wapi attribute">
<dt id="zone_auth_discrepancy.description">
description</dt>
<dd></dd></dl>

<p>Information about the discrepancy.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The description is part of the base object.</p>
<p>The description cannot be updated.</p>
<p>description cannot be written.</p>
</section>
<section id="severity">
<h3>severity</h3>
<dl class="wapi attribute">
<dt id="zone_auth_discrepancy.severity">
severity</dt>
<dd></dd></dl>

<p>The severity of the discrepancy reported.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>CRITICAL</p></li>
<li><p>INFORMATIONAL</p></li>
<li><p>NORMAL</p></li>
<li><p>SEVERE</p></li>
<li><p>WARNING</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The severity is part of the base object.</p>
<p>The severity cannot be updated.</p>
<p>severity cannot be written.</p>
</section>
<section id="timestamp">
<h3>timestamp</h3>
<dl class="wapi attribute">
<dt id="zone_auth_discrepancy.timestamp">
timestamp</dt>
<dd></dd></dl>

<p>The time when the DNS integrity check was last run for this zone.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The timestamp is part of the base object.</p>
<p>The timestamp cannot be updated.</p>
<p>timestamp cannot be written.</p>
</section>
<section id="zone">
<h3>zone</h3>
<dl class="wapi attribute">
<dt id="zone_auth_discrepancy.zone">
zone</dt>
<dd></dd></dl>

<p>The reference of the zone during a search. Otherwise, this is the zone
object of the zone to which the discrepancy refers.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The zone is part of the base object.</p>
<p>The zone cannot be updated.</p>
<p>zone cannot be written.</p>
</section>
</section>
<section id="search-only-fields">
<h2>Search-only Fields</h2>
<p>These fields are used only for searching. They are not actual members of the object and therefore the server does not return these fields with this name unless they are nested return fields.</p>
<section id="fqdn">
<h3>fqdn</h3>
<dl class="wapi attribute">
<dt id="zone_auth_discrepancy.fqdn">
fqdn</dt>
<dd></dd></dl>

<p>The FQDN of the zone to be searched.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>fqdn is a search-only field.</p>
</section>
<section id="view">
<h3>view</h3>
<dl class="wapi attribute">
<dt id="zone_auth_discrepancy.view">
view</dt>
<dd></dd></dl>

<p>The name of the view in which the zone being searched resides. This
search parameter is invalid if specified without a FQDN.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>view is a search-only field.</p>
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
<tr class="row-even"><td><p>description</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>severity</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>timestamp</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>zone</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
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
<tr class="row-even"><td><p>fqdn</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>view</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
</section>
