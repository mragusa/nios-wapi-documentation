---
layout: "layouts/object.njk"
title: "member:threatprotection : Member threat protection object."
objectName: "member:threatprotection"
objectTitle: "Member threat protection object"
description: "This object provides information about the member threat protection settings."
sourcePath: "current/10.113.21.71/wapidoc/objects/member.threatprotection.html"
permalink: "/reference/objects/member-threatprotection/index.html"
---

## Purpose

This object provides information about the member threat protection settings.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/member:threatprotection` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/member:threatprotection` | Not supported for this object. |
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
<button id="tabs-220-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-220-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-220-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-220-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-220-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-220-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-220-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-220-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-220-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-220-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/member:threatprotection?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-220-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-220-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/member:threatprotection"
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
<div id="tabs-220-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-220-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/member:threatprotection?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-220-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-220-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/member:threatprotection?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "member:threatprotection/<object-reference>",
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

<section id="member-threatprotection-member-threat-protection-object">

<p>This object provides information about the member threat protection
settings.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to member:threatprotection are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the userprofile object reference has the
following components:</p>
<blockquote><ul>
<li><p>The name of a Grid member.</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>member:threatprotection/YXRwLm1lbWJlcl9hdHBfcHJvcGVydGllcyQw:
<WAPI_PASSWORD>.localdomain</p>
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
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="member:threatprotection.comment">
comment</dt>
<dd></dd></dl>

<p>The human readable comment for member threat protection properties.</p>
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
<section id="current-ruleset">
<h3>current_ruleset</h3>
<dl class="wapi attribute">
<dt id="member:threatprotection.current_ruleset">
current_ruleset</dt>
<dd></dd></dl>

<p>The ruleset used for threat protection.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>current_ruleset is associated with the field <a href="#legacy-link-#member-threatprotection-use-current-ruleset">use_current_ruleset</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="disable-multiple-dns-tcp-request">
<h3>disable_multiple_dns_tcp_request</h3>
<dl class="wapi attribute">
<dt id="member:threatprotection.disable_multiple_dns_tcp_request">
disable_multiple_dns_tcp_request</dt>
<dd></dd></dl>

<p>Determines if multiple BIND responses via TCP connection
is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>disable_multiple_dns_tcp_request is associated with the field <a href="#legacy-link-#member-threatprotection-use-disable-multiple-dns-tcp-request">use_disable_multiple_dns_tcp_request</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-accel-resp-before-threat-protection">
<h3>enable_accel_resp_before_threat_protection</h3>
<dl class="wapi attribute">
<dt id="member:threatprotection.enable_accel_resp_before_threat_protection">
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
<p><strong>Notes</strong></p>
<p>enable_accel_resp_before_threat_protection is associated with the field <a href="#legacy-link-#member-threatprotection-use-enable-accel-resp-before-threat-protection">use_enable_accel_resp_before_threat_protection</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-nat-rules">
<h3>enable_nat_rules</h3>
<dl class="wapi attribute">
<dt id="member:threatprotection.enable_nat_rules">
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
<p><strong>Notes</strong></p>
<p>enable_nat_rules is associated with the field <a href="#legacy-link-#member-threatprotection-use-enable-nat-rules">use_enable_nat_rules</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-service">
<h3>enable_service</h3>
<dl class="wapi attribute">
<dt id="member:threatprotection.enable_service">
enable_service</dt>
<dd></dd></dl>

<p>Determines if the Threat protection service is enabled or not.</p>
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
<dt id="member:threatprotection.events_per_second_per_rule">
events_per_second_per_rule</dt>
<dd></dd></dl>

<p>The number of events logged per second per rule.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>events_per_second_per_rule is associated with the field <a href="#legacy-link-#member-threatprotection-use-events-per-second-per-rule">use_events_per_second_per_rule</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="hardware-model">
<h3>hardware_model</h3>
<dl class="wapi attribute">
<dt id="member:threatprotection.hardware_model">
hardware_model</dt>
<dd></dd></dl>

<p>The hardware model of the member.</p>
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
<p>The hardware_model cannot be updated.</p>
<p>hardware_model cannot be written.</p>
</section>
<section id="hardware-type">
<h3>hardware_type</h3>
<dl class="wapi attribute">
<dt id="member:threatprotection.hardware_type">
hardware_type</dt>
<dd></dd></dl>

<p>The hardware type of the member.</p>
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
<p>The hardware_type cannot be updated.</p>
<p>hardware_type cannot be written.</p>
</section>
<section id="host-name">
<h3>host_name</h3>
<dl class="wapi attribute">
<dt id="member:threatprotection.host_name">
host_name</dt>
<dd></dd></dl>

<p>A Grid member name.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The host_name cannot be updated.</p>
<p>host_name cannot be written.</p>
</section>
<section id="ipv4address">
<h3>ipv4address</h3>
<dl class="wapi attribute">
<dt id="member:threatprotection.ipv4address">
ipv4address</dt>
<dd></dd></dl>

<p>The IPv4 address of member threat protection service.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The ipv4address cannot be updated.</p>
<p>ipv4address cannot be written.</p>
</section>
<section id="ipv6address">
<h3>ipv6address</h3>
<dl class="wapi attribute">
<dt id="member:threatprotection.ipv6address">
ipv6address</dt>
<dd></dd></dl>

<p>The IPv6 address of member threat protection service.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The ipv6address cannot be updated.</p>
<p>ipv6address cannot be written.</p>
</section>
<section id="nat-rules">
<h3>nat_rules</h3>
<dl class="wapi attribute">
<dt id="member:threatprotection.nat_rules">
nat_rules</dt>
<dd></dd></dl>

<p>The list of NAT rules.</p>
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
<dt id="member:threatprotection.outbound_settings">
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
<p><strong>Notes</strong></p>
<p>outbound_settings is associated with the field <a href="#legacy-link-#member-threatprotection-use-outbound-settings">use_outbound_settings</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="profile">
<h3>profile</h3>
<dl class="wapi attribute">
<dt id="member:threatprotection.profile">
profile</dt>
<dd></dd></dl>

<p>The Threat Protection profile associated with the member.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="use-current-ruleset">
<h3>use_current_ruleset</h3>
<dl class="wapi attribute">
<dt id="member:threatprotection.use_current_ruleset">
use_current_ruleset</dt>
<dd></dd></dl>

<p>Use flag for: current_ruleset</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-disable-multiple-dns-tcp-request">
<h3>use_disable_multiple_dns_tcp_request</h3>
<dl class="wapi attribute">
<dt id="member:threatprotection.use_disable_multiple_dns_tcp_request">
use_disable_multiple_dns_tcp_request</dt>
<dd></dd></dl>

<p>Use flag for: disable_multiple_dns_tcp_request</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-enable-accel-resp-before-threat-protection">
<h3>use_enable_accel_resp_before_threat_protection</h3>
<dl class="wapi attribute">
<dt id="member:threatprotection.use_enable_accel_resp_before_threat_protection">
use_enable_accel_resp_before_threat_protection</dt>
<dd></dd></dl>

<p>Use flag for: enable_accel_resp_before_threat_protection</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-enable-nat-rules">
<h3>use_enable_nat_rules</h3>
<dl class="wapi attribute">
<dt id="member:threatprotection.use_enable_nat_rules">
use_enable_nat_rules</dt>
<dd></dd></dl>

<p>Use flag for: enable_nat_rules</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-events-per-second-per-rule">
<h3>use_events_per_second_per_rule</h3>
<dl class="wapi attribute">
<dt id="member:threatprotection.use_events_per_second_per_rule">
use_events_per_second_per_rule</dt>
<dd></dd></dl>

<p>Use flag for: events_per_second_per_rule</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-outbound-settings">
<h3>use_outbound_settings</h3>
<dl class="wapi attribute">
<dt id="member:threatprotection.use_outbound_settings">
use_outbound_settings</dt>
<dd></dd></dl>

<p>Use flag for: outbound_settings</p>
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
<tr class="row-even"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>current_ruleset</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>disable_multiple_dns_tcp_request</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_accel_resp_before_threat_protection</p></td>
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
<tr class="row-odd"><td><p>enable_service</p></td>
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
<tr class="row-odd"><td><p>hardware_model</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>hardware_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>host_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>ipv4address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>nat_rules</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>outbound_settings</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>profile</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>use_current_ruleset</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_disable_multiple_dns_tcp_request</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_enable_accel_resp_before_threat_protection</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_enable_nat_rules</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_events_per_second_per_rule</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_outbound_settings</p></td>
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
