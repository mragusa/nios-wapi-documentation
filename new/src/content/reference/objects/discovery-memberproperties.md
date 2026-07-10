---
layout: "layouts/object.njk"
title: "discovery:memberproperties : The Grid discovery member properties object."
objectName: "discovery:memberproperties"
objectTitle: "The Grid discovery member properties object"
description: "The object provides information about the Grid member discovery properties."
sourcePath: "current/10.113.21.71/wapidoc/objects/discovery.memberproperties.html"
permalink: "/reference/objects/discovery-memberproperties/index.html"
---

## Purpose

The object provides information about the Grid member discovery properties.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/discovery:memberproperties` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/discovery:memberproperties` | Not supported for this object. |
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
<button id="tabs-67-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-67-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-67-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-67-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-67-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-67-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-67-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-67-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-67-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-67-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/discovery:memberproperties?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-67-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-67-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/discovery:memberproperties"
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
<div id="tabs-67-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-67-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/discovery:memberproperties?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-67-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-67-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/discovery:memberproperties?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "discovery:memberproperties/<object-reference>",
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

<section id="discovery-memberproperties-the-grid-discovery-member-properties-object">

<p>The object provides information about the Grid member discovery properties.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to discovery:memberproperties are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the discovery:memberproperties object reference has the
following components:</p>
<blockquote><ul>
<li><p>The name of the discovery member.</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>discovery:memberproperties/
ZGlzY292ZXJ5Lm1lbWJlcl9kaXNjb3ZlcnlfcHJvcGVydGllcyQxMg:
test_discovery.com</p>
</dd>
</dl>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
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
<p>The basic version of the object contains the field(s): <strong>discovery_member</strong>.</p>
<section id="address">
<h3>address</h3>
<dl class="wapi attribute">
<dt id="discovery:memberproperties.address">
address</dt>
<dd></dd></dl>

<p>The Grid member address IP address.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The address cannot be updated.</p>
<p>address cannot be written.</p>
</section>
<section id="cli-credentials">
<h3>cli_credentials</h3>
<dl class="wapi attribute">
<dt id="discovery:memberproperties.cli_credentials">
cli_credentials</dt>
<dd></dd></dl>

<p>Discovery CLI credentials.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">CLI credential</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>The default values is inherited from the Grid</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>cli_credentials is associated with the field <a href="#legacy-link-#discovery-memberproperties-use-cli-credentials">use_cli_credentials</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="default-seed-routers">
<h3>default_seed_routers</h3>
<dl class="wapi attribute">
<dt id="discovery:memberproperties.default_seed_routers">
default_seed_routers</dt>
<dd></dd></dl>

<p>Default seed routers.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">The seed router structure</a> struct array.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The default_seed_routers cannot be updated.</p>
<p>default_seed_routers cannot be written.</p>
</section>
<section id="discovery-member">
<h3>discovery_member</h3>
<dl class="wapi attribute">
<dt id="discovery:memberproperties.discovery_member">
discovery_member</dt>
<dd></dd></dl>

<p>The name of the network discovery Grid member.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The discovery_member is part of the base object.</p>
<p>The discovery_member cannot be updated.</p>
<p>discovery_member cannot be written.</p>
</section>
<section id="enable-service">
<h3>enable_service</h3>
<dl class="wapi attribute">
<dt id="discovery:memberproperties.enable_service">
enable_service</dt>
<dd></dd></dl>

<p>Determines if the discovery service is enabled.</p>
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
<section id="gateway-seed-routers">
<h3>gateway_seed_routers</h3>
<dl class="wapi attribute">
<dt id="discovery:memberproperties.gateway_seed_routers">
gateway_seed_routers</dt>
<dd></dd></dl>

<p>Gateway seed routers.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">The seed router structure</a> struct array.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The gateway_seed_routers cannot be updated.</p>
<p>gateway_seed_routers cannot be written.</p>
</section>
<section id="is-sa">
<h3>is_sa</h3>
<dl class="wapi attribute">
<dt id="discovery:memberproperties.is_sa">
is_sa</dt>
<dd></dd></dl>

<p>Determines if the standalone mode for discovery network monitor is
enabled or not.</p>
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
<section id="role">
<h3>role</h3>
<dl class="wapi attribute">
<dt id="discovery:memberproperties.role">
role</dt>
<dd></dd></dl>

<p>Discovery member role.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>DNM</p></li>
<li><p>DNP</p></li>
<li><p>NONE</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>The default values could be ‘DNM’ or ‘DNP, its value depends on member creation order</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="scan-interfaces">
<h3>scan_interfaces</h3>
<dl class="wapi attribute">
<dt id="discovery:memberproperties.scan_interfaces">
scan_interfaces</dt>
<dd></dd></dl>

<p>Discovery networks to which the member is assigned.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">The discovery scan interface structure</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>[{&#39;network_view&#39;: &#39;default&#39;, &#39;scan_virtual_ip&#39;: None, &#39;type&#39;: &#39;LAN1&#39;}]
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="sdn-configs">
<h3>sdn_configs</h3>
<dl class="wapi attribute">
<dt id="discovery:memberproperties.sdn_configs">
sdn_configs</dt>
<dd></dd></dl>

<p>List of SDN/SDWAN controller configurations.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">The SDN/SDWAN configuration structure</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="seed-routers">
<h3>seed_routers</h3>
<dl class="wapi attribute">
<dt id="discovery:memberproperties.seed_routers">
seed_routers</dt>
<dd></dd></dl>

<p>Seed routers.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">The seed router structure</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="snmpv1v2-credentials">
<h3>snmpv1v2_credentials</h3>
<dl class="wapi attribute">
<dt id="discovery:memberproperties.snmpv1v2_credentials">
snmpv1v2_credentials</dt>
<dd></dd></dl>

<p>Discovery SNMP v1 and v2 credentials.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">SNMP Credential</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>The default values is inherited from the Grid</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>snmpv1v2_credentials is associated with the field <a href="#legacy-link-#discovery-memberproperties-use-snmpv1v2-credentials">use_snmpv1v2_credentials</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="snmpv3-credentials">
<h3>snmpv3_credentials</h3>
<dl class="wapi attribute">
<dt id="discovery:memberproperties.snmpv3_credentials">
snmpv3_credentials</dt>
<dd></dd></dl>

<p>Discovery SNMP v3 credentials.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">SNMP v3 Credential</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>The default values is inherited from the Grid</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>snmpv3_credentials is associated with the field <a href="#legacy-link-#discovery-memberproperties-use-snmpv3-credentials">use_snmpv3_credentials</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="use-cli-credentials">
<h3>use_cli_credentials</h3>
<dl class="wapi attribute">
<dt id="discovery:memberproperties.use_cli_credentials">
use_cli_credentials</dt>
<dd></dd></dl>

<p>Use flag for: cli_credentials</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-snmpv1v2-credentials">
<h3>use_snmpv1v2_credentials</h3>
<dl class="wapi attribute">
<dt id="discovery:memberproperties.use_snmpv1v2_credentials">
use_snmpv1v2_credentials</dt>
<dd></dd></dl>

<p>Use flag for: snmpv1v2_credentials</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-snmpv3-credentials">
<h3>use_snmpv3_credentials</h3>
<dl class="wapi attribute">
<dt id="discovery:memberproperties.use_snmpv3_credentials">
use_snmpv3_credentials</dt>
<dd></dd></dl>

<p>Use flag for: snmpv3_credentials</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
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
<tr class="row-even"><td><p>address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>cli_credentials</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>default_seed_routers</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>discovery_member</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>enable_service</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>gateway_seed_routers</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>is_sa</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>role</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>scan_interfaces</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>sdn_configs</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>seed_routers</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>snmpv1v2_credentials</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>snmpv3_credentials</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_cli_credentials</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_snmpv1v2_credentials</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_snmpv3_credentials</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
</section>
