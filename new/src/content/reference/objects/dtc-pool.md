---
layout: "layouts/object.njk"
title: "dtc:pool : DTC Pool object."
objectName: "dtc:pool"
objectTitle: "DTC Pool object"
description: "The collection of IDNS resources (virtual servers)."
sourcePath: "current/10.113.21.71/wapidoc/objects/dtc.pool.html"
permalink: "/reference/objects/dtc-pool/index.html"
---

## Purpose

The collection of IDNS resources (virtual servers).

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/dtc:pool` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/dtc:pool` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `lb_dynamic_ratio_preferred`
- `lb_preferred_method`
- `name`
- `servers`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-94-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-94-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-94-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-94-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-94-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-94-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-94-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-94-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-94-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-94-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc:pool?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-94-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-94-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/dtc:pool"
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
<div id="tabs-94-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-94-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc:pool?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-94-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-94-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/dtc:pool?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-95-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-95-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-95-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-95-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-95-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-95-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-95-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-95-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-95-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-95-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "lb_dynamic_ratio_preferred": "<lb_dynamic_ratio_preferred>",   "lb_preferred_method": "<lb_preferred_method>",   "name": "<name>",   "servers": "<servers>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc:pool"
```

</div>
<div id="tabs-95-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-95-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "lb_dynamic_ratio_preferred": "<lb_dynamic_ratio_preferred>",
  "lb_preferred_method": "<lb_preferred_method>",
  "name": "<name>",
  "servers": "<servers>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/dtc:pool",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-95-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-95-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "lb_dynamic_ratio_preferred": "<lb_dynamic_ratio_preferred>",   "lb_preferred_method": "<lb_preferred_method>",   "name": "<name>",   "servers": "<servers>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc:pool"
```

</div>
<div id="tabs-95-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-95-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "lb_dynamic_ratio_preferred": "<lb_dynamic_ratio_preferred>",
  "lb_preferred_method": "<lb_preferred_method>",
  "name": "<name>",
  "servers": "<servers>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/dtc:pool"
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
    "_ref": "dtc:pool/<object-reference>",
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

<section id="dtc-pool-dtc-pool-object">

<p>The collection of IDNS resources (virtual servers).</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to dtc:pool are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a DTC Pool object reference has the following components:</p>
<blockquote><ul>
<li><p>Name of DTC Pool</p></li>
</ul>
</blockquote>
<p>Example: dtc:pool/ZG5zLm5ldHdvcmtfdmlldyQxMTk:DTCPool1</p>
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
<p>The basic version of the object contains the field(s): <strong>comment, name</strong>.</p>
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
<tr class="row-even"><td><p>lb_dynamic_ratio_preferred</p></td>
<td><p>See the field description for more information</p></td>
</tr>
<tr class="row-odd"><td><p>lb_preferred_method</p></td>
<td></td>
</tr>
<tr class="row-even"><td><p>name</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>servers</p></td>
<td><p>See the field description for more information</p></td>
</tr>
</tbody>
</table>
<section id="auto-consolidated-monitors">
<h3>auto_consolidated_monitors</h3>
<dl class="wapi attribute">
<dt id="dtc:pool.auto_consolidated_monitors">
auto_consolidated_monitors</dt>
<dd></dd></dl>

<p>Flag for enabling auto managing DTC Consolidated Monitors in DTC Pool.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="availability">
<h3>availability</h3>
<dl class="wapi attribute">
<dt id="dtc:pool.availability">
availability</dt>
<dd></dd></dl>

<p>A resource in the pool is available if ANY, at least QUORUM, or ALL
monitors for the pool say that it is up.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>ALL</p></li>
<li><p>ANY</p></li>
<li><p>QUORUM</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>ALL</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="dtc:pool.comment">
comment</dt>
<dd></dd></dl>

<p>The comment for the DTC Pool; maximum 256 characters.</p>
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
<p><strong>Notes</strong></p>
<p>The comment is part of the base object.</p>
</section>
<section id="consolidated-monitors">
<h3>consolidated_monitors</h3>
<dl class="wapi attribute">
<dt id="dtc:pool.consolidated_monitors">
consolidated_monitors</dt>
<dd></dd></dl>

<p>List of monitors and associated members statuses of which are shared
across members and consolidated in server availability determination.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Consolidated monitor health structure</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="disable">
<h3>disable</h3>
<dl class="wapi attribute">
<dt id="dtc:pool.disable">
disable</dt>
<dd></dd></dl>

<p>Determines whether the DTC Pool is disabled or not. When this is set
to False, the fixed address is enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="extattrs">
<h3>extattrs</h3>
<dl class="wapi attribute">
<dt id="dtc:pool.extattrs">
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
<section id="health">
<h3>health</h3>
<dl class="wapi attribute">
<dt id="dtc:pool.health">
health</dt>
<dd></dd></dl>

<p>The health status.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Health information</a> struct.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The health cannot be updated.</p>
<p>health cannot be written.</p>
</section>
<section id="lb-alternate-method">
<h3>lb_alternate_method</h3>
<dl class="wapi attribute">
<dt id="dtc:pool.lb_alternate_method">
lb_alternate_method</dt>
<dd></dd></dl>

<p>The alternate load balancing method. Use this to select a method type
from the pool if the preferred method does not return any results.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>ALL_AVAILABLE</p></li>
<li><p>DYNAMIC_RATIO</p></li>
<li><p>GLOBAL_AVAILABILITY</p></li>
<li><p>NONE</p></li>
<li><p>RATIO</p></li>
<li><p>ROUND_ROBIN</p></li>
<li><p>SOURCE_IP_HASH</p></li>
<li><p>TOPOLOGY</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="lb-alternate-topology">
<h3>lb_alternate_topology</h3>
<dl class="wapi attribute">
<dt id="dtc:pool.lb_alternate_topology">
lb_alternate_topology</dt>
<dd></dd></dl>

<p>The alternate topology for load balancing.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="lb-dynamic-ratio-alternate">
<h3>lb_dynamic_ratio_alternate</h3>
<dl class="wapi attribute">
<dt id="dtc:pool.lb_dynamic_ratio_alternate">
lb_dynamic_ratio_alternate</dt>
<dd></dd></dl>

<p>The DTC Pool settings for dynamic ratio when it’s selected as
alternate method.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Dynamic Ratio Setting for DTC Pool</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;invert_monitor_metric&#39;: False,
&#39;method&#39;: &#39;MONITOR&#39;,
&#39;monitor_weighing&#39;: &#39;RATIO&#39;}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="lb-dynamic-ratio-preferred">
<h3>lb_dynamic_ratio_preferred</h3>
<dl class="wapi attribute">
<dt id="dtc:pool.lb_dynamic_ratio_preferred">
lb_dynamic_ratio_preferred</dt>
<dd></dd></dl>

<p>The DTC Pool settings for dynamic ratio when it’s selected as
preferred method.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Dynamic Ratio Setting for DTC Pool</a> struct.</p>
<p><strong>Create</strong></p>
<p>The field is required only when lb_preferred_method is set to DYNAMIC_RATIO.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="lb-preferred-method">
<h3>lb_preferred_method</h3>
<dl class="wapi attribute">
<dt id="dtc:pool.lb_preferred_method">
lb_preferred_method</dt>
<dd></dd></dl>

<p>The preferred load balancing method. Use this to select a method
type from the pool.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>ALL_AVAILABLE</p></li>
<li><p>DYNAMIC_RATIO</p></li>
<li><p>GLOBAL_AVAILABILITY</p></li>
<li><p>RATIO</p></li>
<li><p>ROUND_ROBIN</p></li>
<li><p>SOURCE_IP_HASH</p></li>
<li><p>TOPOLOGY</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="lb-preferred-topology">
<h3>lb_preferred_topology</h3>
<dl class="wapi attribute">
<dt id="dtc:pool.lb_preferred_topology">
lb_preferred_topology</dt>
<dd></dd></dl>

<p>The preferred topology for load balancing.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="monitors">
<h3>monitors</h3>
<dl class="wapi attribute">
<dt id="dtc:pool.monitors">
monitors</dt>
<dd></dd></dl>

<p>The monitors related to pool.</p>
<p><strong>Type</strong></p>
<p>An array of the following objects: <a href="#legacy-link-">dtc:monitor:http</a>, <a href="#legacy-link-">dtc:monitor:icmp</a>, <a href="#legacy-link-">dtc:monitor:tcp</a>, <a href="#legacy-link-">dtc:monitor:pdp</a>, <a href="#legacy-link-">dtc:monitor:sip</a>, <a href="#legacy-link-">dtc:monitor:snmp</a>.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="dtc:pool.name">
name</dt>
<dd></dd></dl>

<p>The DTC Pool display name.</p>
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
<section id="quorum">
<h3>quorum</h3>
<dl class="wapi attribute">
<dt id="dtc:pool.quorum">
quorum</dt>
<dd></dd></dl>

<p>For availability mode QUORUM, at least this many monitors must report
the resource as up for it to be available</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="servers">
<h3>servers</h3>
<dl class="wapi attribute">
<dt id="dtc:pool.servers">
servers</dt>
<dd></dd></dl>

<p>The servers related to the pool.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">DTC Server link</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The field is required only when lb_method is set to other than TOPOLOGY.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ttl">
<h3>ttl</h3>
<dl class="wapi attribute">
<dt id="dtc:pool.ttl">
ttl</dt>
<dd></dd></dl>

<p>The Time To Live (TTL) value for the DTC Pool.
A <a href="/reference/glossary/">32-bit unsigned integer</a> that represents the duration, in seconds,
for which the record is valid (cached).
Zero indicates that the record should not be cached.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ttl is associated with the field <a href="#legacy-link-#dtc-pool-use-ttl">use_ttl</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="use-ttl">
<h3>use_ttl</h3>
<dl class="wapi attribute">
<dt id="dtc:pool.use_ttl">
use_ttl</dt>
<dd></dd></dl>

<p>Use flag for: ttl</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
</section>
<section id="search-only-fields">
<h2>Search-only Fields</h2>
<p>These fields are used only for searching. They are not actual members of the object and therefore the server does not return these fields with this name unless they are nested return fields.</p>
<section id="status-member">
<h3>status_member</h3>
<dl class="wapi attribute">
<dt id="dtc:pool.status_member">
status_member</dt>
<dd></dd></dl>

<p>The name of the status member to search for.</p>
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
<p>status_member is a search-only field.</p>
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
<tr class="row-even"><td><p>auto_consolidated_monitors</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>availability</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>consolidated_monitors</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>disable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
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
<tr class="row-even"><td><p>health</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>lb_alternate_method</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>lb_alternate_topology</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>lb_dynamic_ratio_alternate</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>lb_dynamic_ratio_preferred</p></td>
<td><p>struct</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>lb_preferred_method</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>lb_preferred_topology</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>monitors</p></td>
<td><p>obj</p></td>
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
<tr class="row-odd"><td><p>quorum</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>servers</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ttl</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
<p>* Required in some cases, see detailed field description above.</p>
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
<tr class="row-even"><td><p>status_member</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
</tbody>
</table>
</section>
</section>
