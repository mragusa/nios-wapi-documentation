---
layout: "layouts/object.njk"
title: "notification:rest:template : The notification REST template object."
objectName: "notification:rest:template"
objectTitle: "The notification REST template object"
description: "The notification REST template object represents settings of particular REST API template."
sourcePath: "current/10.113.21.71/wapidoc/objects/notification.rest.template.html"
permalink: "/reference/objects/notification-rest-template/index.html"
---

## Purpose

The notification REST template object represents settings of particular REST API template.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/notification:rest:template` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/notification:rest:template` | Not supported for this object. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

This object has no required create fields documented in the source reference, or creation is not supported.

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-253-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-253-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-253-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-253-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-253-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-253-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-253-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-253-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-253-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-253-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/notification:rest:template?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-253-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-253-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/notification:rest:template"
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
<div id="tabs-253-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-253-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/notification:rest:template?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-253-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-253-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/notification:rest:template?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "notification:rest:template/<object-reference>",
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

<section id="notification-rest-template-the-notification-rest-template-object">

<p>The notification REST template object represents settings of
particular REST API template.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to notification:rest:template are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the notification:rest:template object reference has the
following components:</p>
<blockquote><ul>
<li><p>The name of a template.</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>notification:rest:template/
b25lLnRlbXBsYXRlX3Jlc3RhcGkkc2V0dmVjdG9y:setvector</p>
</dd>
</dl>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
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
<p>The basic version of the object contains the field(s): <strong>content, name</strong>.</p>
<section id="action-name">
<h3>action_name</h3>
<dl class="wapi attribute">
<dt id="notification:rest:template.action_name">
action_name</dt>
<dd></dd></dl>

<p>The action name.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The action_name cannot be updated.</p>
<p>action_name cannot be written.</p>
</section>
<section id="added-on">
<h3>added_on</h3>
<dl class="wapi attribute">
<dt id="notification:rest:template.added_on">
added_on</dt>
<dd></dd></dl>

<p>The time stamp when a template was added.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The added_on cannot be updated.</p>
<p>added_on cannot be written.</p>
</section>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="notification:rest:template.comment">
comment</dt>
<dd></dd></dl>

<p>The comment for this REST API template.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="content">
<h3>content</h3>
<dl class="wapi attribute">
<dt id="notification:rest:template.content">
content</dt>
<dd></dd></dl>

<p>The JSON formatted content of a template.
The data passed by content creates parameters for a template.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The content is part of the base object.</p>
</section>
<section id="event-type">
<h3>event_type</h3>
<dl class="wapi attribute">
<dt id="notification:rest:template.event_type">
event_type</dt>
<dd></dd></dl>

<p>The event type.</p>
<p><strong>Type</strong></p>
<p>Enum values array.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>ANALYTICS_DNS_TUNNEL</p></li>
<li><p>DB_CHANGE_DHCP_FIXED_ADDRESS_IPV4</p></li>
<li><p>DB_CHANGE_DHCP_FIXED_ADDRESS_IPV6</p></li>
<li><p>DB_CHANGE_DHCP_NETWORK_IPV4</p></li>
<li><p>DB_CHANGE_DHCP_NETWORK_IPV6</p></li>
<li><p>DB_CHANGE_DHCP_RANGE_IPV4</p></li>
<li><p>DB_CHANGE_DHCP_RANGE_IPV6</p></li>
<li><p>DB_CHANGE_DNS_DISCOVERY_DATA</p></li>
<li><p>DB_CHANGE_DNS_HOST_ADDRESS_IPV4</p></li>
<li><p>DB_CHANGE_DNS_HOST_ADDRESS_IPV6</p></li>
<li><p>DB_CHANGE_DNS_RECORD</p></li>
<li><p>DB_CHANGE_DNS_ZONE</p></li>
<li><p>DHCP_LEASE</p></li>
<li><p>DNS_RPZ</p></li>
<li><p>DXL_EVENT_SUBSCRIBER</p></li>
<li><p>SCHEDULE</p></li>
<li><p>SECURITY_ADP</p></li>
<li><p>SESSION</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The event_type cannot be updated.</p>
<p>event_type cannot be written.</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="notification:rest:template.name">
name</dt>
<dd></dd></dl>

<p>The name of a notification REST template.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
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
<section id="outbound-type">
<h3>outbound_type</h3>
<dl class="wapi attribute">
<dt id="notification:rest:template.outbound_type">
outbound_type</dt>
<dd></dd></dl>

<p>The outbound type for the template.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>DXL</p></li>
<li><p>REST</p></li>
<li><p>SYSLOG</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The outbound_type cannot be updated.</p>
<p>outbound_type cannot be written.</p>
</section>
<section id="parameters">
<h3>parameters</h3>
<dl class="wapi attribute">
<dt id="notification:rest:template.parameters">
parameters</dt>
<dd></dd></dl>

<p>The notification REST template parameters.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Notification REST template parameter</a> struct array.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The parameters cannot be updated.</p>
<p>parameters cannot be written.</p>
</section>
<section id="template-type">
<h3>template_type</h3>
<dl class="wapi attribute">
<dt id="notification:rest:template.template_type">
template_type</dt>
<dd></dd></dl>

<p>The template type.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>REST_ENDPOINT</p></li>
<li><p>REST_EVENT</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The template_type cannot be updated.</p>
<p>template_type cannot be written.</p>
</section>
<section id="vendor-identifier">
<h3>vendor_identifier</h3>
<dl class="wapi attribute">
<dt id="notification:rest:template.vendor_identifier">
vendor_identifier</dt>
<dd></dd></dl>

<p>The vendor identifier.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The vendor_identifier cannot be updated.</p>
<p>vendor_identifier cannot be written.</p>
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
<tr class="row-even"><td><p>action_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>added_on</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>content</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>event_type</p></td>
<td><p>[Enum]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>outbound_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>parameters</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>template_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>vendor_identifier</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
</section>
