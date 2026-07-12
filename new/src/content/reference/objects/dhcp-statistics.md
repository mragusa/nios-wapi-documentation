---
layout: "layouts/object.njk"
title: "dhcp:statistics : DHCP Statistics object."
objectName: "dhcp:statistics"
objectTitle: "DHCP Statistics object"
description: "DHCP Statistics object is used to display information about DHCP utilization status, number of static and dynamic hosts, overall DHCP utilization in percentage. DHCP Statistics object supports references on following objects: network, range, sharednetwork, msserver:dhcp, member:dhcpproperties."
sourcePath: "objects/dhcp.statistics.html"
permalink: "/reference/objects/dhcp-statistics/index.html"
---

<span id="module-dhcp:statistics"></span><span id="dhcp-statistics-dhcp-statistics-object"></span>

## Purpose

DHCP Statistics object is used to display information about DHCP utilization status, number of static and dynamic hosts, overall DHCP utilization in percentage. DHCP Statistics object supports references on following objects: network, range, sharednetwork, msserver:dhcp, member:dhcpproperties.

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/dhcp:statistics` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

This object has no required create fields documented in the source reference, or creation is not supported.

<span id="object-reference"></span>

## Object References

<p>References to dhcp:statistics are <a href="/getting-started/overview/#glossary-references">object references</a>.
There is no <em>name</em> part in a DHCP statistics object reference.</p>
<p>Example: dhcp:statistics/5ldHdvcmskMTEuMC4</p>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Modify (update)</p></li>
<li><p>Permissions</p></li>
<li><p>Global search (searches via <a href="#legacy-link">the search object</a>)</p></li>
<li><p>Scheduling</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

<span id="search-only-fields"></span><span id="delete-arguments"></span><span id="delete-arguments-list"></span>

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only and search-only distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`dhcp_utilization`](#field-dhcp-utilization) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`dhcp_utilization_status`](#field-dhcp-utilization-status) | String. Valid values are: FULL HIGH LOW NORMAL | Optional/conditional | Yes | No | No |
| [`dynamic_hosts`](#field-dynamic-hosts) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`static_hosts`](#field-static-hosts) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`total_hosts`](#field-total-hosts) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`statistics_object`](#field-statistics-object) | String. This field supports nested return fields as described here . | Search-only | No | No | Yes |

<section class="field-detail" aria-labelledby="field-dhcp-utilization">
<span id="dhcp-utilization"></span><span id="dhcp-statistics-dhcp-utilization"></span><span id="dhcp:statistics.dhcp_utilization"></span>

<h3 id="field-dhcp-utilization"><code>dhcp_utilization</code></h3>

<p>The percentage of the total DHCP utilization of DHCP objects multiplied
by 1000. This is the percentage of the total number of available IP
addresses belonging to the object versus the total number of all IP
addresses in object.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The dhcp_utilization is part of the base object.</p>
<p>The dhcp_utilization cannot be updated.</p>
<p>dhcp_utilization cannot be written.</p></div>

#### dhcp_utilization Examples

<div class="field-examples" data-field-example="field-dhcp-utilization">

Response field example:

```json
{
  "_ref": "dhcp:statistics/<object-reference>",
  "dhcp_utilization": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dhcp-utilization-status">
<span id="dhcp-utilization-status"></span><span id="dhcp-statistics-dhcp-utilization-status"></span><span id="dhcp:statistics.dhcp_utilization_status"></span>

<h3 id="field-dhcp-utilization-status"><code>dhcp_utilization_status</code></h3>

<p>A string describing the utilization level of the DHCP object.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: FULL HIGH LOW NORMAL |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The dhcp_utilization_status is part of the base object.</p>
<p>The dhcp_utilization_status cannot be updated.</p>
<p>dhcp_utilization_status cannot be written.</p></div>

#### dhcp_utilization_status Examples

<div class="field-examples" data-field-example="field-dhcp-utilization-status">

Response field example:

```json
{
  "_ref": "dhcp:statistics/<object-reference>",
  "dhcp_utilization_status": "<dhcp_utilization_status>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dynamic-hosts">
<span id="dynamic-hosts"></span><span id="dhcp-statistics-dynamic-hosts"></span><span id="dhcp:statistics.dynamic_hosts"></span>

<h3 id="field-dynamic-hosts"><code>dynamic_hosts</code></h3>

<p>The total number of DHCP leases issued for the DHCP object.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The dynamic_hosts is part of the base object.</p>
<p>The dynamic_hosts cannot be updated.</p>
<p>dynamic_hosts cannot be written.</p></div>

#### dynamic_hosts Examples

<div class="field-examples" data-field-example="field-dynamic-hosts">

Response field example:

```json
{
  "_ref": "dhcp:statistics/<object-reference>",
  "dynamic_hosts": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-static-hosts">
<span id="static-hosts"></span><span id="dhcp-statistics-static-hosts"></span><span id="dhcp:statistics.static_hosts"></span>

<h3 id="field-static-hosts"><code>static_hosts</code></h3>

<p>The number of static DHCP addresses configured in the DHCP object.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The static_hosts is part of the base object.</p>
<p>The static_hosts cannot be updated.</p>
<p>static_hosts cannot be written.</p></div>

#### static_hosts Examples

<div class="field-examples" data-field-example="field-static-hosts">

Response field example:

```json
{
  "_ref": "dhcp:statistics/<object-reference>",
  "static_hosts": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-total-hosts">
<span id="total-hosts"></span><span id="dhcp-statistics-total-hosts"></span><span id="dhcp:statistics.total_hosts"></span>

<h3 id="field-total-hosts"><code>total_hosts</code></h3>

<p>The total number of DHCP addresses configured in the DHCP object.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The total_hosts is part of the base object.</p>
<p>The total_hosts cannot be updated.</p>
<p>total_hosts cannot be written.</p></div>

#### total_hosts Examples

<div class="field-examples" data-field-example="field-total-hosts">

Response field example:

```json
{
  "_ref": "dhcp:statistics/<object-reference>",
  "total_hosts": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-statistics-object">
<span id="statistics-object"></span><span id="dhcp-statistics-statistics-object"></span><span id="dhcp:statistics.statistics_object"></span>

<h3 id="field-statistics-object"><code>statistics_object</code></h3>

<p>The DHCP object to browse DHCP statistics for.</p>

| Attribute | Value |
|---|---|
| Type | String. This field supports nested return fields as described here . |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>statistics_object is a search-only field.</p></div>

#### statistics_object Examples

<div class="field-examples" data-field-example="field-statistics-object">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/dhcp:statistics?statistics_object=%3Cstatistics_object%3E
```

</div>

</section>

## Examples

### Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-69-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-69-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-69-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-69-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-69-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-69-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-69-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-69-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-69-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-69-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dhcp:statistics?_return_fields=dhcp_utilization%2Cdhcp_utilization_status%2Cdynamic_hosts%2Cstatic_hosts&_max_results=25"
```

</div>
<div id="tabs-69-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-69-python-tab" data-language="python">

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/dhcp:statistics"
params = {"_return_fields": "dhcp_utilization,dhcp_utilization_status,dynamic_hosts,static_hosts", "_max_results": 25}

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
<div id="tabs-69-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-69-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dhcp:statistics?_return_fields=dhcp_utilization%2Cdhcp_utilization_status%2Cdynamic_hosts%2Cstatic_hosts&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-69-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-69-powershell-tab" data-language="powershell">

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/dhcp:statistics?_return_fields=dhcp_utilization%2Cdhcp_utilization_status%2Cdynamic_hosts%2Cstatic_hosts&_max_results=25"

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

### Create Example

This object is documented as not supporting create operations in the current WAPI reference.

### Update Example

This object is documented as not supporting update operations in the current WAPI reference.



## Success Response

Successful collection GET requests return matching objects. Successful create, update, and delete operations commonly return an object reference string unless return-field options request an object.

```json
[
  {
    "_ref": "dhcp:statistics/<object-reference>",
    "dhcp_utilization": 10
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

Object references are installation-specific. Search first, store the returned `_ref`, and use that value for read, update, or delete operations where those methods are documented above.

## Additional Object-Specific Notes

<h1>dhcp:statistics : DHCP Statistics object.</h1>
<p>DHCP Statistics object is used to display information about DHCP utilization
status, number of static and dynamic hosts, overall DHCP utilization in
percentage. DHCP Statistics object supports references on following objects:
network, range, sharednetwork, msserver:dhcp, member:dhcpproperties.</p>
<p>Note that get by reference is not allowed for this object. Search result
returns the dhcp:statistics object itself (not a list).</p>
<p>Note that read by reference is not supported.</p>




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
<tr class="row-even"><td><p>dhcp_utilization</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dhcp_utilization_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dynamic_hosts</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>static_hosts</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>total_hosts</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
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
<tr class="row-even"><td><p>statistics_object</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
