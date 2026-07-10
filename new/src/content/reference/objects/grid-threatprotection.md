---
layout: "layouts/object.njk"
title: "grid:threatprotection : The Grid threat protection object."
objectName: "grid:threatprotection"
objectTitle: "The Grid threat protection object"
description: "The Grid threat protection settings."
sourcePath: "current/10.113.21.71/wapidoc/objects/grid.threatprotection.html"
permalink: "/reference/objects/grid-threatprotection/index.html"
---

## Purpose

The Grid threat protection settings.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/grid:threatprotection` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/grid:threatprotection` | Not supported for this object. |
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
<button id="tabs-166-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-166-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-166-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-166-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-166-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-166-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-166-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-166-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-166-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-166-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:threatprotection?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-166-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-166-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/grid:threatprotection"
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
<div id="tabs-166-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-166-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:threatprotection?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-166-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-166-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/grid:threatprotection?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "grid:threatprotection/<object-reference>",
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

<section id="grid-threatprotection-the-grid-threat-protection-object">

<p>The Grid threat protection settings.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to grid:threatprotection are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the grid:threatprotection object reference has the
following components:</p>
<blockquote><ul>
<li><p>The name of the Grid.</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>grid:threatprotection/YXRwLmNsdXN0ZXJfYXRwX3Byb3BlcnRpZXMkMA:Infoblox</p>
</dd>
</dl>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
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
<p>The basic version of the object contains the field(s): <strong>grid_name</strong>.</p>
<section id="current-ruleset">
<h3>current_ruleset</h3>
<dl class="wapi attribute">
<dt id="grid:threatprotection.current_ruleset">
current_ruleset</dt>
<dd></dd></dl>

<p>The current Grid ruleset.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="disable-multiple-dns-tcp-request">
<h3>disable_multiple_dns_tcp_request</h3>
<dl class="wapi attribute">
<dt id="grid:threatprotection.disable_multiple_dns_tcp_request">
disable_multiple_dns_tcp_request</dt>
<dd></dd></dl>

<p>Determines if multiple BIND responses via TCP connection are disabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-accel-resp-before-threat-protection">
<h3>enable_accel_resp_before_threat_protection</h3>
<dl class="wapi attribute">
<dt id="grid:threatprotection.enable_accel_resp_before_threat_protection">
enable_accel_resp_before_threat_protection</dt>
<dd></dd></dl>

<p>Determines if DNS responses are sent from acceleration cache before
applying Threat Protection rules. Recommended for better performance
when using DNS Cache Acceleration.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-auto-download">
<h3>enable_auto_download</h3>
<dl class="wapi attribute">
<dt id="grid:threatprotection.enable_auto_download">
enable_auto_download</dt>
<dd></dd></dl>

<p>Determines if auto download service is enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-nat-rules">
<h3>enable_nat_rules</h3>
<dl class="wapi attribute">
<dt id="grid:threatprotection.enable_nat_rules">
enable_nat_rules</dt>
<dd></dd></dl>

<p>Determines if NAT (Network Address Translation) mapping for
threat protection is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-scheduled-download">
<h3>enable_scheduled_download</h3>
<dl class="wapi attribute">
<dt id="grid:threatprotection.enable_scheduled_download">
enable_scheduled_download</dt>
<dd></dd></dl>

<p>Determines if scheduled download is enabled.
The default frequency is once in every 24 hours if it is disabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="events-per-second-per-rule">
<h3>events_per_second_per_rule</h3>
<dl class="wapi attribute">
<dt id="grid:threatprotection.events_per_second_per_rule">
events_per_second_per_rule</dt>
<dd></dd></dl>

<p>The number of events logged per second per rule.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>1</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="grid-name">
<h3>grid_name</h3>
<dl class="wapi attribute">
<dt id="grid:threatprotection.grid_name">
grid_name</dt>
<dd></dd></dl>

<p>The Grid name.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The grid_name is part of the base object.</p>
<p>The grid_name cannot be updated.</p>
<p>grid_name cannot be written.</p>
</section>
<section id="last-checked-for-update">
<h3>last_checked_for_update</h3>
<dl class="wapi attribute">
<dt id="grid:threatprotection.last_checked_for_update">
last_checked_for_update</dt>
<dd></dd></dl>

<p>The time when the Grid last checked for updates.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The last_checked_for_update cannot be updated.</p>
<p>last_checked_for_update cannot be written.</p>
</section>
<section id="last-rule-update-timestamp">
<h3>last_rule_update_timestamp</h3>
<dl class="wapi attribute">
<dt id="grid:threatprotection.last_rule_update_timestamp">
last_rule_update_timestamp</dt>
<dd></dd></dl>

<p>The last rule update timestamp.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The last_rule_update_timestamp cannot be updated.</p>
<p>last_rule_update_timestamp cannot be written.</p>
</section>
<section id="last-rule-update-version">
<h3>last_rule_update_version</h3>
<dl class="wapi attribute">
<dt id="grid:threatprotection.last_rule_update_version">
last_rule_update_version</dt>
<dd></dd></dl>

<p>The version of last rule update.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The last_rule_update_version cannot be updated.</p>
<p>last_rule_update_version cannot be written.</p>
</section>
<section id="nat-rules">
<h3>nat_rules</h3>
<dl class="wapi attribute">
<dt id="grid:threatprotection.nat_rules">
nat_rules</dt>
<dd></dd></dl>

<p>The list of NAT mapping rules for threat protection.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">NAT Threat Protection Rule</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="outbound-settings">
<h3>outbound_settings</h3>
<dl class="wapi attribute">
<dt id="grid:threatprotection.outbound_settings">
outbound_settings</dt>
<dd></dd></dl>

<p>Outbound settings for ATP events.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Outbound settings for ATP events</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>{&#39;enable_query_fqdn&#39;: False, &#39;query_fqdn_limit&#39;: 2}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="rule-update-policy">
<h3>rule_update_policy</h3>
<dl class="wapi attribute">
<dt id="grid:threatprotection.rule_update_policy">
rule_update_policy</dt>
<dd></dd></dl>

<p>The update rule policy.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>AUTOMATIC</p></li>
<li><p>MANUAL</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>AUTOMATIC</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="scheduled-download">
<h3>scheduled_download</h3>
<dl class="wapi attribute">
<dt id="grid:threatprotection.scheduled_download">
scheduled_download</dt>
<dd></dd></dl>

<p>The schedule setting for automatic rule update.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Schedule Setting</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
</section>
<section id="function-calls">
<h2>Function Calls</h2>
<section id="atp-object-reset">
<h3>atp_object_reset</h3>
<p>This function is used to invoke a factory reset on an ATP object.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>atp_object</strong> ( String. ). This parameter is mandatory.
The reference to object to reset. It can be a rule, ruleset,
or a category.</p>
<p><strong>delete_custom_rules</strong> ( Bool. ). This parameter is mandatory.
Determines if custom rules will be deleted. Applicable only if
atp_object is a ruleset or a category.
The default value is “False”.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="test-atp-server-connectivity">
<h3>test_atp_server_connectivity</h3>
<p>This function is used to test the connectivity to the ATP server.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>error_messages</strong> ( String array. )
List of errors that occured.</p>
<p><strong>overall_status</strong> ( String. Valid values are: “SUCCESS”, “FAILED” )
Overall status of the test.</p>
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
<tr class="row-even"><td><p>current_ruleset</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>disable_multiple_dns_tcp_request</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_accel_resp_before_threat_protection</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_auto_download</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_nat_rules</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_scheduled_download</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>events_per_second_per_rule</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>grid_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>last_checked_for_update</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>last_rule_update_timestamp</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>last_rule_update_version</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>nat_rules</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>outbound_settings</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>rule_update_policy</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>scheduled_download</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
</section>
