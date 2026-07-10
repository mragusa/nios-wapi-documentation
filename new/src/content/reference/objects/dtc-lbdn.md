---
layout: "layouts/object.njk"
title: "dtc:lbdn : DTC LBDN object."
objectName: "dtc:lbdn"
objectTitle: "DTC LBDN object"
description: "Load Balanced Domain Name (LBDN) is a Load balanced domain name record type, which is served by Infoblox Name Servers. LBDN is a qualified domain name associated with a specific service such as ftp.abc.com or www.abc.com."
sourcePath: "current/10.113.21.71/wapidoc/objects/dtc.lbdn.html"
permalink: "/reference/objects/dtc-lbdn/index.html"
---

## Purpose

Load Balanced Domain Name (LBDN) is a Load balanced domain name record type, which is served by Infoblox Name Servers. LBDN is a qualified domain name associated with a specific service such as ftp.abc.com or www.abc.com.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/dtc:lbdn` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/dtc:lbdn` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `lb_method`
- `name`
- `pools`
- `topology`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-78-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-78-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-78-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-78-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-78-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-78-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-78-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-78-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-78-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-78-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc:lbdn?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-78-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-78-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/dtc:lbdn"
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
<div id="tabs-78-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-78-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc:lbdn?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-78-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-78-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/dtc:lbdn?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-79-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-79-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-79-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-79-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-79-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-79-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-79-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-79-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-79-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-79-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "lb_method": "<lb_method>",   "name": "<name>",   "pools": "<pools>",   "topology": "<topology>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc:lbdn"
```

</div>
<div id="tabs-79-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-79-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "lb_method": "<lb_method>",
  "name": "<name>",
  "pools": "<pools>",
  "topology": "<topology>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/dtc:lbdn",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-79-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-79-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "lb_method": "<lb_method>",   "name": "<name>",   "pools": "<pools>",   "topology": "<topology>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc:lbdn"
```

</div>
<div id="tabs-79-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-79-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "lb_method": "<lb_method>",
  "name": "<name>",
  "pools": "<pools>",
  "topology": "<topology>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/dtc:lbdn"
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
    "_ref": "dtc:lbdn/<object-reference>",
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

<section id="dtc-lbdn-dtc-lbdn-object">

<p>Load Balanced Domain Name (LBDN) is a Load balanced domain name record
type, which is served by Infoblox Name Servers. LBDN is a qualified domain
name associated with a specific service such as ftp.abc.com or www.abc.com.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to dtc:lbdn are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a DTC LBDN object reference has the following components:</p>
<blockquote><ul>
<li><p>Name of DTC LBDN</p></li>
</ul>
</blockquote>
<p>Example: dtc:lbdn/ZG5zLm5ldHdvcmtfdmlldyQxMTk:DTCLBDN1</p>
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
<tr class="row-even"><td><p>lb_method</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td></td>
</tr>
<tr class="row-even"><td><p>pools</p></td>
<td><p>See the field description for more information</p></td>
</tr>
<tr class="row-odd"><td><p>topology</p></td>
<td><p>See the field description for more information</p></td>
</tr>
</tbody>
</table>
<section id="auth-zones">
<h3>auth_zones</h3>
<dl class="wapi attribute">
<dt id="dtc:lbdn.auth_zones">
auth_zones</dt>
<dd></dd></dl>

<p>List of linked auth zones.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="#legacy-link-">zone_auth</a> object array.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="auto-consolidated-monitors">
<h3>auto_consolidated_monitors</h3>
<dl class="wapi attribute">
<dt id="dtc:lbdn.auto_consolidated_monitors">
auto_consolidated_monitors</dt>
<dd></dd></dl>

<p>Flag for enabling auto managing DTC Consolidated Monitors
on related DTC Pools.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="dtc:lbdn.comment">
comment</dt>
<dd></dd></dl>

<p>Comment for the DTC LBDN; maximum 256 characters.</p>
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
<section id="disable">
<h3>disable</h3>
<dl class="wapi attribute">
<dt id="dtc:lbdn.disable">
disable</dt>
<dd></dd></dl>

<p>Determines whether the DTC LBDN is disabled or not. When this is set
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
<dt id="dtc:lbdn.extattrs">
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
<dt id="dtc:lbdn.health">
health</dt>
<dd></dd></dl>

<p>The LBDN health information.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Health information</a> struct.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The health cannot be updated.</p>
<p>health cannot be written.</p>
</section>
<section id="lb-method">
<h3>lb_method</h3>
<dl class="wapi attribute">
<dt id="dtc:lbdn.lb_method">
lb_method</dt>
<dd></dd></dl>

<p>The load balancing method. Used to select pool.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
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
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="dtc:lbdn.name">
name</dt>
<dd></dd></dl>

<p>The display name of the DTC LBDN, not DNS related.</p>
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
<section id="patterns">
<h3>patterns</h3>
<dl class="wapi attribute">
<dt id="dtc:lbdn.patterns">
patterns</dt>
<dd></dd></dl>

<p>LBDN wildcards for pattern match.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="persistence">
<h3>persistence</h3>
<dl class="wapi attribute">
<dt id="dtc:lbdn.persistence">
persistence</dt>
<dd></dd></dl>

<p>Maximum time, in seconds, for which client specific LBDN responses
will be cached. Zero specifies no caching.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>0</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="pools">
<h3>pools</h3>
<dl class="wapi attribute">
<dt id="dtc:lbdn.pools">
pools</dt>
<dd></dd></dl>

<p>Pools linked to LBDN.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">DTC Pool link</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The field is required only when lb_method is set to other than TOPOLOGY.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="priority">
<h3>priority</h3>
<dl class="wapi attribute">
<dt id="dtc:lbdn.priority">
priority</dt>
<dd></dd></dl>

<p>The LBDN pattern match priority for “overlapping” DTC LBDN objects.
LBDNs are “overlapping” if they are simultaneously assigned to a
zone and have patterns that can match the same FQDN. The matching
LBDN with highest priority (lowest ordinal) will be used.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>1</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="topology">
<h3>topology</h3>
<dl class="wapi attribute">
<dt id="dtc:lbdn.topology">
topology</dt>
<dd></dd></dl>

<p>The topology rules for TOPOLOGY method.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Create</strong></p>
<p>The field is required only when lb_method is set to TOPOLOGY.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ttl">
<h3>ttl</h3>
<dl class="wapi attribute">
<dt id="dtc:lbdn.ttl">
ttl</dt>
<dd></dd></dl>

<p>The Time To Live (TTL) value for the DTC LBDN.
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
<p>ttl is associated with the field <a href="#legacy-link-#dtc-lbdn-use-ttl">use_ttl</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="types">
<h3>types</h3>
<dl class="wapi attribute">
<dt id="dtc:lbdn.types">
types</dt>
<dd></dd></dl>

<p>The list of resource record types supported by LBDN.</p>
<p><strong>Type</strong></p>
<p>Enum values array.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>A</p></li>
<li><p>AAAA</p></li>
<li><p>CNAME</p></li>
<li><p>NAPTR</p></li>
<li><p>SRV</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>[‘A’, ‘AAAA’]</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-ttl">
<h3>use_ttl</h3>
<dl class="wapi attribute">
<dt id="dtc:lbdn.use_ttl">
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
<section id="fqdn">
<h3>fqdn</h3>
<dl class="wapi attribute">
<dt id="dtc:lbdn.fqdn">
fqdn</dt>
<dd></dd></dl>

<p>The FQDN of the DTC LBDN.</p>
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
<section id="status-member">
<h3>status_member</h3>
<dl class="wapi attribute">
<dt id="dtc:lbdn.status_member">
status_member</dt>
<dd></dd></dl>

<p>The grid member name to search for.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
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
<tr class="row-even"><td><p>auth_zones</p></td>
<td><p>[obj]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>auto_consolidated_monitors</p></td>
<td><p>Bool</p></td>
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
<tr class="row-odd"><td><p>disable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>extattrs</p></td>
<td><p>Extattr</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>ext</p></td>
</tr>
<tr class="row-odd"><td><p>health</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>lb_method</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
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
<tr class="row-even"><td><p>patterns</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>persistence</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>pools</p></td>
<td><p>[struct]</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>priority</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>topology</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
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
<tr class="row-even"><td><p>types</p></td>
<td><p>[Enum]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ttl</p></td>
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
<tr class="row-even"><td><p>fqdn</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>status_member</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
</section>
