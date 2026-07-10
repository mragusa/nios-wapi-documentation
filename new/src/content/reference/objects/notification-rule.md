---
layout: "layouts/object.njk"
title: "notification:rule : Notification rule object."
objectName: "notification:rule"
objectTitle: "Notification rule object"
description: "Notification rule specifies the server to which this rule is applicable, certain conditions (i.e. triggers), and the action to be taken when the rule is hit. It also specifies where this rule engine is configured to be run."
sourcePath: "current/10.113.21.71/wapidoc/objects/notification.rule.html"
permalink: "/reference/objects/notification-rule/index.html"
---

## Purpose

Notification rule specifies the server to which this rule is applicable, certain conditions (i.e. triggers), and the action to be taken when the rule is hit. It also specifies where this rule engine is configured to be run.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/notification:rule` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/notification:rule` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `event_type`
- `expression_list`
- `name`
- `notification_action`
- `notification_target`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-254-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-254-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-254-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-254-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-254-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-254-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-254-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-254-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-254-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-254-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/notification:rule?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-254-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-254-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/notification:rule"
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
<div id="tabs-254-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-254-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/notification:rule?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-254-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-254-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/notification:rule?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-255-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-255-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-255-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-255-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-255-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-255-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-255-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-255-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-255-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-255-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "event_type": "<event_type>",   "expression_list": "<expression_list>",   "name": "<name>",   "notification_action": "<notification_action>",   "notification_target": "<notification_target>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/notification:rule"
```

</div>
<div id="tabs-255-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-255-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "event_type": "<event_type>",
  "expression_list": "<expression_list>",
  "name": "<name>",
  "notification_action": "<notification_action>",
  "notification_target": "<notification_target>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/notification:rule",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-255-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-255-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "event_type": "<event_type>",   "expression_list": "<expression_list>",   "name": "<name>",   "notification_action": "<notification_action>",   "notification_target": "<notification_target>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/notification:rule"
```

</div>
<div id="tabs-255-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-255-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "event_type": "<event_type>",
  "expression_list": "<expression_list>",
  "name": "<name>",
  "notification_action": "<notification_action>",
  "notification_target": "<notification_target>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/notification:rule"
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
    "_ref": "notification:rule/<object-reference>",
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

<section id="notification-rule-notification-rule-object">

<p>Notification rule specifies the server to which this rule is applicable,
certain conditions (i.e. triggers), and the action to be taken when the
rule is hit. It also specifies where this rule engine is configured to
be run.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to notification:rule are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of a notification rule reference has the following components:</p>
<blockquote><ul>
<li><p>The name of the notification rule</p></li>
</ul>
</blockquote>
<p>Example: notification:rule/ZG5zLm5ldHdvcmtfdmlldyQxMTk:rule1</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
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
<p>The basic version of the object contains the field(s): <strong>event_type, name, notification_action, notification_target</strong>.</p>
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
<tr class="row-even"><td><p>event_type</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>expression_list</p></td>
<td></td>
</tr>
<tr class="row-even"><td><p>name</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>notification_action</p></td>
<td></td>
</tr>
<tr class="row-even"><td><p>notification_target</p></td>
<td></td>
</tr>
</tbody>
</table>
<section id="all-members">
<h3>all_members</h3>
<dl class="wapi attribute">
<dt id="notification:rule.all_members">
all_members</dt>
<dd></dd></dl>

<p>Determines whether the notification rule is applied on all members or
not. When this is set to False, the notification rule is applied only
on selected_members.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="notification:rule.comment">
comment</dt>
<dd></dd></dl>

<p>The notification rule descriptive comment.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
</section>
<section id="disable">
<h3>disable</h3>
<dl class="wapi attribute">
<dt id="notification:rule.disable">
disable</dt>
<dd></dd></dl>

<p>Determines whether a notification rule is disabled or not.
When this is set to False, the notification rule is enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-event-deduplication">
<h3>enable_event_deduplication</h3>
<dl class="wapi attribute">
<dt id="notification:rule.enable_event_deduplication">
enable_event_deduplication</dt>
<dd></dd></dl>

<p>Determines whether the notification rule for event deduplication is
enabled. Note that to enable event deduplication, you must set at
least one deduplication field.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-event-deduplication-log">
<h3>enable_event_deduplication_log</h3>
<dl class="wapi attribute">
<dt id="notification:rule.enable_event_deduplication_log">
enable_event_deduplication_log</dt>
<dd></dd></dl>

<p>Determines whether the notification rule for the event deduplication
syslog is enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="event-deduplication-fields">
<h3>event_deduplication_fields</h3>
<dl class="wapi attribute">
<dt id="notification:rule.event_deduplication_fields">
event_deduplication_fields</dt>
<dd></dd></dl>

<p>The list of fields that must be used in the notification rule for
event deduplication.</p>
<p><strong>Type</strong></p>
<p>Enum values array.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>DISCOVERER</p></li>
<li><p>DUID</p></li>
<li><p>DXL_TOPIC</p></li>
<li><p>IP_ADDRESS</p></li>
<li><p>MAC_ADDRESS</p></li>
<li><p>NETWORK</p></li>
<li><p>NETWORK_VIEW</p></li>
<li><p>OPERATION_TYPE</p></li>
<li><p>QUERY_FQDN</p></li>
<li><p>QUERY_NAME</p></li>
<li><p>QUERY_TYPE</p></li>
<li><p>RPZ_POLICY</p></li>
<li><p>RPZ_TYPE</p></li>
<li><p>RULE_ACTION</p></li>
<li><p>RULE_CATEGORY</p></li>
<li><p>RULE_SEVERITY</p></li>
<li><p>RULE_SID</p></li>
<li><p>SOURCE_IP</p></li>
<li><p>SOURCE_PORT</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="event-deduplication-lookback-period">
<h3>event_deduplication_lookback_period</h3>
<dl class="wapi attribute">
<dt id="notification:rule.event_deduplication_lookback_period">
event_deduplication_lookback_period</dt>
<dd></dd></dl>

<p>The lookback period for the notification rule for event deduplication.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>600</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="event-priority">
<h3>event_priority</h3>
<dl class="wapi attribute">
<dt id="notification:rule.event_priority">
event_priority</dt>
<dd></dd></dl>

<p>Event priority.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>NORMAL</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
</section>
<section id="event-type">
<h3>event_type</h3>
<dl class="wapi attribute">
<dt id="notification:rule.event_type">
event_type</dt>
<dd></dd></dl>

<p>The notification rule event type.</p>
<p><strong>Type</strong></p>
<p>String.</p>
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
<li><p>DHCP_LEASES</p></li>
<li><p>DNS_RPZ</p></li>
<li><p>DXL_EVENT_SUBSCRIBER</p></li>
<li><p>IPAM</p></li>
<li><p>SCHEDULE</p></li>
<li><p>SECURITY_ADP</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The event_type is part of the base object.</p>
</section>
<section id="expression-list">
<h3>expression_list</h3>
<dl class="wapi attribute">
<dt id="notification:rule.expression_list">
expression_list</dt>
<dd></dd></dl>

<p>The notification rule expression list.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Notification rule expression operand</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="notification:rule.name">
name</dt>
<dd></dd></dl>

<p>The notification rule name.</p>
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
<p>The name cannot be updated.</p>
</section>
<section id="notification-action">
<h3>notification_action</h3>
<dl class="wapi attribute">
<dt id="notification:rule.notification_action">
notification_action</dt>
<dd></dd></dl>

<p>The notification rule action is applied if
expression list evaluates to True.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>CISCOISE_PUBLISH</p></li>
<li><p>CISCOISE_QUARANTINE</p></li>
<li><p>RESTAPI_TEMPLATE_INSTANCE</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The notification_action is part of the base object.</p>
</section>
<section id="notification-target">
<h3>notification_target</h3>
<dl class="wapi attribute">
<dt id="notification:rule.notification_target">
notification_target</dt>
<dd></dd></dl>

<p>The notification target.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The notification_target is part of the base object.</p>
</section>
<section id="publish-settings">
<h3>publish_settings</h3>
<dl class="wapi attribute">
<dt id="notification:rule.publish_settings">
publish_settings</dt>
<dd></dd></dl>

<p>The publish settings.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Cisco ISE publish settings struct</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>publish_settings is associated with the field <a href="#legacy-link-#notification-rule-use-publish-settings">use_publish_settings</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="scheduled-event">
<h3>scheduled_event</h3>
<dl class="wapi attribute">
<dt id="notification:rule.scheduled_event">
scheduled_event</dt>
<dd></dd></dl>

<p>Schedule setting that must be specified if event_type is SCHEDULE.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Schedule Setting</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="selected-members">
<h3>selected_members</h3>
<dl class="wapi attribute">
<dt id="notification:rule.selected_members">
selected_members</dt>
<dd></dd></dl>

<p>The list of the members on which the notification rule is applied.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="template-instance">
<h3>template_instance</h3>
<dl class="wapi attribute">
<dt id="notification:rule.template_instance">
template_instance</dt>
<dd></dd></dl>

<p>The notification REST template instance.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Notification REST template instance</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-publish-settings">
<h3>use_publish_settings</h3>
<dl class="wapi attribute">
<dt id="notification:rule.use_publish_settings">
use_publish_settings</dt>
<dd></dd></dl>

<p>Use flag for: publish_settings</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
</section>
<section id="function-calls">
<h2>Function Calls</h2>
<section id="trigger-outbound">
<h3>trigger_outbound</h3>
<p>Test notification rules by user created event.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>event_text</strong> ( String. ). This parameter is mandatory.
The event to trigger notification rule in a JSON text string.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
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
<tr class="row-even"><td><p>all_members</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>disable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_event_deduplication</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_event_deduplication_log</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>event_deduplication_fields</p></td>
<td><p>[Enum]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>event_deduplication_lookback_period</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>event_priority</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>event_type</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>expression_list</p></td>
<td><p>[struct]</p></td>
<td><p>Y</p></td>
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
<tr class="row-odd"><td><p>notification_action</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>notification_target</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>publish_settings</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>scheduled_event</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>selected_members</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>template_instance</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_publish_settings</p></td>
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
