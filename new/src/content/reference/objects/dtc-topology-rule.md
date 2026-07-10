---
layout: "layouts/object.njk"
title: "dtc:topology:rule : DTC Topology Rule object."
objectName: "dtc:topology:rule"
objectTitle: "DTC Topology Rule object"
description: "Topology rules map client IPs to pools or resources. They require the Topology DB and named labels refer to it. Can be created only as part of topology."
sourcePath: "current/10.113.21.71/wapidoc/objects/dtc.topology.rule.html"
permalink: "/reference/objects/dtc-topology-rule/index.html"
---

## Purpose

Topology rules map client IPs to pools or resources. They require the Topology DB and named labels refer to it. Can be created only as part of topology.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/dtc:topology:rule` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/dtc:topology:rule` | Not supported for this object. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Not supported for this object. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `dest_type`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-111-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-111-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-111-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-111-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-111-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-111-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-111-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-111-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-111-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-111-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc:topology:rule?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-111-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-111-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/dtc:topology:rule"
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
<div id="tabs-111-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-111-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc:topology:rule?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-111-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-111-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/dtc:topology:rule?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "dtc:topology:rule/<object-reference>",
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

<section id="dtc-topology-rule-dtc-topology-rule-object">

<p>Topology rules map client IPs to pools or resources. They require
the Topology DB and named labels refer to it. Can be created only as
part of topology.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to dtc:topology:rule are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a DTC Topology Rule object reference has the following
components:</p>
<blockquote><ul>
<li><p>Name of DTC Topology to which this rule belongs</p></li>
<li><p>Name of destination DTC Server or Pool</p></li>
</ul>
</blockquote>
<p>Example: dtc:topology:rule/ZG5zLm5ldHdvcmtfdmlldyQxMTk:DTCTopology1/Server1</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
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
<tr class="row-even"><td><p>dest_type</p></td>
<td></td>
</tr>
</tbody>
</table>
<section id="dest-type">
<h3>dest_type</h3>
<dl class="wapi attribute">
<dt id="dtc:topology:rule.dest_type">
dest_type</dt>
<dd></dd></dl>

<p>The type of the destination for this DTC Topology rule.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>POOL</p></li>
<li><p>SERVER</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="destination-link">
<h3>destination_link</h3>
<dl class="wapi attribute">
<dt id="dtc:topology:rule.destination_link">
destination_link</dt>
<dd></dd></dl>

<p>The reference to the destination DTC pool or DTC server.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="return-type">
<h3>return_type</h3>
<dl class="wapi attribute">
<dt id="dtc:topology:rule.return_type">
return_type</dt>
<dd></dd></dl>

<p>Type of the DNS response for rule.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>NOERR</p></li>
<li><p>NXDOMAIN</p></li>
<li><p>REGULAR</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>REGULAR</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="sources">
<h3>sources</h3>
<dl class="wapi attribute">
<dt id="dtc:topology:rule.sources">
sources</dt>
<dd></dd></dl>

<p>The conditions for matching sources. Should be empty to set rule as
default destination.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">DTC topology rule source</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="topology">
<h3>topology</h3>
<dl class="wapi attribute">
<dt id="dtc:topology:rule.topology">
topology</dt>
<dd></dd></dl>

<p>The DTC Topology the rule belongs to.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The topology cannot be updated.</p>
<p>topology cannot be written.</p>
</section>
<section id="valid">
<h3>valid</h3>
<dl class="wapi attribute">
<dt id="dtc:topology:rule.valid">
valid</dt>
<dd></dd></dl>

<p>True if the label in the rule exists in the current Topology DB. Always
true for SUBNET rules. Rules with non-existent labels may be configured
but will never match.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The valid cannot be updated.</p>
<p>valid cannot be written.</p>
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
<tr class="row-even"><td><p>dest_type</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>destination_link</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>return_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>sources</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>topology</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>valid</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
</section>
