---
layout: "layouts/object.njk"
title: "scheduledtask : Scheduled Task object."
objectName: "scheduledtask"
objectTitle: "Scheduled Task object"
description: "This object represents a scheduled task."
sourcePath: "current/10.113.21.71/wapidoc/objects/scheduledtask.html"
permalink: "/reference/objects/scheduledtask/index.html"
---

## Purpose

This object represents a scheduled task.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/scheduledtask` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/scheduledtask` | Not supported for this object. |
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
<button id="tabs-379-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-379-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-379-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-379-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-379-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-379-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-379-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-379-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-379-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-379-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/scheduledtask?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-379-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-379-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/scheduledtask"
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
<div id="tabs-379-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-379-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/scheduledtask?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-379-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-379-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/scheduledtask?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "scheduledtask/<object-reference>",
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

<section id="scheduledtask-scheduled-task-object">

<p>This object represents a scheduled task.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to scheduledtask are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a scheduled task object reference has the following
components:</p>
<blockquote><ul>
<li><p>The Task ID of the task</p></li>
<li><p>Execution status of the task</p></li>
</ul>
</blockquote>
<p>Example: scheduledtask/ZG5zLm5ldHdvcmtfdmlldyQxMTk:12/PENDING</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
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
<p>The basic version of the object contains the field(s): <strong>approval_status, execution_status, task_id</strong>.</p>
<section id="approval-status">
<h3>approval_status</h3>
<dl class="wapi attribute">
<dt id="scheduledtask.approval_status">
approval_status</dt>
<dd></dd></dl>

<p>The approval status of the task.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>APPROVED</p></li>
<li><p>NONE</p></li>
<li><p>PENDING</p></li>
<li><p>REJECTED</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The approval_status is part of the base object.</p>
</section>
<section id="approver">
<h3>approver</h3>
<dl class="wapi attribute">
<dt id="scheduledtask.approver">
approver</dt>
<dd></dd></dl>

<p>The approver of the task.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The approver cannot be updated.</p>
<p>approver cannot be written.</p>
</section>
<section id="approver-comment">
<h3>approver_comment</h3>
<dl class="wapi attribute">
<dt id="scheduledtask.approver_comment">
approver_comment</dt>
<dd></dd></dl>

<p>The comment specified by the approver of the task.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="automatic-restart">
<h3>automatic_restart</h3>
<dl class="wapi attribute">
<dt id="scheduledtask.automatic_restart">
automatic_restart</dt>
<dd></dd></dl>

<p>Indicates whether there will be an automatic restart when the
appliance executes the task.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="changed-objects">
<h3>changed_objects</h3>
<dl class="wapi attribute">
<dt id="scheduledtask.changed_objects">
changed_objects</dt>
<dd></dd></dl>

<p>A list of objects that are affected by the task.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Changed object information</a> struct array.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The changed_objects cannot be updated.</p>
<p>changed_objects cannot be written.</p>
</section>
<section id="dependent-tasks">
<h3>dependent_tasks</h3>
<dl class="wapi attribute">
<dt id="scheduledtask.dependent_tasks">
dependent_tasks</dt>
<dd></dd></dl>

<p>If this scheduled task has dependent tasks, their references will be
returned in this field.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="#legacy-link-#">scheduledtask</a> object array.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The dependent_tasks cannot be updated.</p>
<p>dependent_tasks cannot be written.</p>
</section>
<section id="execute-now">
<h3>execute_now</h3>
<dl class="wapi attribute">
<dt id="scheduledtask.execute_now">
execute_now</dt>
<dd></dd></dl>

<p>If this field is set to True the specified task will be
executed immediately.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>execute_now is not readable.</p>
</section>
<section id="execution-details">
<h3>execution_details</h3>
<dl class="wapi attribute">
<dt id="scheduledtask.execution_details">
execution_details</dt>
<dd></dd></dl>

<p>Messages generated by the execution of the scheduled task
after its completion.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The execution_details cannot be updated.</p>
<p>execution_details cannot be written.</p>
</section>
<section id="execution-details-type">
<h3>execution_details_type</h3>
<dl class="wapi attribute">
<dt id="scheduledtask.execution_details_type">
execution_details_type</dt>
<dd></dd></dl>

<p>The type of details generated by the execution of the scheduled task
after its completion.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>NONE</p></li>
<li><p>WARNING</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The execution_details_type cannot be updated.</p>
<p>execution_details_type cannot be written.</p>
</section>
<section id="execution-status">
<h3>execution_status</h3>
<dl class="wapi attribute">
<dt id="scheduledtask.execution_status">
execution_status</dt>
<dd></dd></dl>

<p>The execution status of the task.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>COMPLETED</p></li>
<li><p>FAILED</p></li>
<li><p>PENDING</p></li>
<li><p>WAITING_EXECUTION</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The execution_status is part of the base object.</p>
<p>The execution_status cannot be updated.</p>
<p>execution_status cannot be written.</p>
</section>
<section id="execution-time">
<h3>execution_time</h3>
<dl class="wapi attribute">
<dt id="scheduledtask.execution_time">
execution_time</dt>
<dd></dd></dl>

<p>The time when the appliance executed the task.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The execution_time cannot be updated.</p>
<p>execution_time cannot be written.</p>
</section>
<section id="is-network-insight-task">
<h3>is_network_insight_task</h3>
<dl class="wapi attribute">
<dt id="scheduledtask.is_network_insight_task">
is_network_insight_task</dt>
<dd></dd></dl>

<p>Indicates whether this is a Network Insight scheduled task.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The is_network_insight_task cannot be updated.</p>
<p>is_network_insight_task cannot be written.</p>
</section>
<section id="member">
<h3>member</h3>
<dl class="wapi attribute">
<dt id="scheduledtask.member">
member</dt>
<dd></dd></dl>

<p>The member where this task was created.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The member cannot be updated.</p>
<p>member cannot be written.</p>
</section>
<section id="predecessor-task">
<h3>predecessor_task</h3>
<dl class="wapi attribute">
<dt id="scheduledtask.predecessor_task">
predecessor_task</dt>
<dd></dd></dl>

<p>If this scheduled task has a predecessor task set, its reference
will be returned in this field.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The predecessor_task cannot be updated.</p>
<p>predecessor_task cannot be written.</p>
</section>
<section id="re-execute-task">
<h3>re_execute_task</h3>
<dl class="wapi attribute">
<dt id="scheduledtask.re_execute_task">
re_execute_task</dt>
<dd></dd></dl>

<p>If set to True, if the scheduled task is a Network Insight task
and it failed, a new task will be cloned from this task and re-executed.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="scheduled-time">
<h3>scheduled_time</h3>
<dl class="wapi attribute">
<dt id="scheduledtask.scheduled_time">
scheduled_time</dt>
<dd></dd></dl>

<p>The time when the task is scheduled to occur.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>The scheduled time</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul>
</section>
<section id="submit-time">
<h3>submit_time</h3>
<dl class="wapi attribute">
<dt id="scheduledtask.submit_time">
submit_time</dt>
<dd></dd></dl>

<p>The time when the task was submitted.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The submit_time cannot be updated.</p>
<p>submit_time cannot be written.</p>
</section>
<section id="submitter">
<h3>submitter</h3>
<dl class="wapi attribute">
<dt id="scheduledtask.submitter">
submitter</dt>
<dd></dd></dl>

<p>The submitter of the task.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The submitter cannot be updated.</p>
<p>submitter cannot be written.</p>
</section>
<section id="submitter-comment">
<h3>submitter_comment</h3>
<dl class="wapi attribute">
<dt id="scheduledtask.submitter_comment">
submitter_comment</dt>
<dd></dd></dl>

<p>The comment specified by the submitter of the task.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="task-id">
<h3>task_id</h3>
<dl class="wapi attribute">
<dt id="scheduledtask.task_id">
task_id</dt>
<dd></dd></dl>

<p>The task ID.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The task_id is part of the base object.</p>
<p>The task_id cannot be updated.</p>
<p>task_id cannot be written.</p>
</section>
<section id="task-type">
<h3>task_type</h3>
<dl class="wapi attribute">
<dt id="scheduledtask.task_type">
task_type</dt>
<dd></dd></dl>

<p>The task type.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>OBJECT_CHANGE</p></li>
<li><p>PORT_CONTROL</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The task_type cannot be updated.</p>
<p>task_type cannot be written.</p>
</section>
<section id="ticket-number">
<h3>ticket_number</h3>
<dl class="wapi attribute">
<dt id="scheduledtask.ticket_number">
ticket_number</dt>
<dd></dd></dl>

<p>The task ticket number.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The ticket_number cannot be updated.</p>
<p>ticket_number cannot be written.</p>
</section>
</section>
<section id="search-only-fields">
<h2>Search-only Fields</h2>
<p>These fields are used only for searching. They are not actual members of the object and therefore the server does not return these fields with this name unless they are nested return fields.</p>
<section id="changed-objects-action">
<h3>changed_objects.action</h3>
<dl class="wapi attribute">
<dt id="scheduledtask.changed_objects.action">
changed_objects.action</dt>
<dd></dd></dl>

<p>The action to search for, valid values are:</p>
<ul>
<li><p>Convert IPv4 Lease</p></li>
<li><p>Delete</p></li>
<li><p>Restart Services</p></li>
<li><p>Add</p></li>
<li><p>Convert IPv6 Lease</p></li>
<li><p>Lock/Unlock Zone</p></li>
<li><p>Reset Grid</p></li>
<li><p>Configure Grid</p></li>
<li><p>Restart Services</p></li>
<li><p>Network Discovery</p></li>
<li><p>Upgrade Grid</p></li>
<li><p>Modify</p></li>
</ul>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>changed_objects.action is a search-only field.</p>
</section>
<section id="changed-objects-name">
<h3>changed_objects.name</h3>
<dl class="wapi attribute">
<dt id="scheduledtask.changed_objects.name">
changed_objects.name</dt>
<dd></dd></dl>

<p>The name of the changed object</p>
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
<p>changed_objects.name is a search-only field.</p>
</section>
<section id="changed-objects-object-type">
<h3>changed_objects.object_type</h3>
<dl class="wapi attribute">
<dt id="scheduledtask.changed_objects.object_type">
changed_objects.object_type</dt>
<dd></dd></dl>

<p>The WAPI object type of the specified object.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>changed_objects.object_type is a search-only field.</p>
</section>
<section id="changed-objects-type">
<h3>changed_objects.type</h3>
<dl class="wapi attribute">
<dt id="scheduledtask.changed_objects.type">
changed_objects.type</dt>
<dd></dd></dl>

<p>The object type. Following are samples of valid type values:</p>
<ul>
<li><p>A Record</p></li>
<li><p>AAAA Record</p></li>
<li><p>Authoritative Zone</p></li>
<li><p>Bulk Host</p></li>
<li><p>CNAME Record</p></li>
<li><p>Delegated Zone</p></li>
<li><p>DHCP Range</p></li>
<li><p>DNAME Record</p></li>
<li><p>DNS View</p></li>
<li><p>Fixed Address</p></li>
<li><p>Forward Zone</p></li>
<li><p>Host Record</p></li>
<li><p>IPv4 Network</p></li>
<li><p>IPv4 Network Container</p></li>
<li><p>IPv6 Network</p></li>
<li><p>IPv6 Network Container</p></li>
<li><p>MX Record</p></li>
<li><p>NS Record</p></li>
<li><p>PTR Record</p></li>
<li><p>Reservation</p></li>
<li><p>Roaming Host</p></li>
<li><p>Shared A Record</p></li>
<li><p>Shared AAAA Record</p></li>
<li><p>Shared MX Record</p></li>
<li><p>Shared Network</p></li>
<li><p>Shared Record Group</p></li>
<li><p>Shared SRV Record</p></li>
<li><p>Shared TXT Record</p></li>
<li><p>SRV Record</p></li>
<li><p>Stub Zone</p></li>
<li><p>TXT Record</p></li>
</ul>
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
<p>changed_objects.type is a search-only field.</p>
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
<tr class="row-even"><td><p>approval_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>approver</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>approver_comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>automatic_restart</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>changed_objects</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dependent_tasks</p></td>
<td><p>[obj]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>execute_now</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>execution_details</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>execution_details_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>execution_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>execution_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>&lt; = &gt;</p></td>
</tr>
<tr class="row-odd"><td><p>is_network_insight_task</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>member</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>predecessor_task</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>re_execute_task</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>scheduled_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>&lt; = &gt;</p></td>
</tr>
<tr class="row-even"><td><p>submit_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>&lt; = &gt;</p></td>
</tr>
<tr class="row-odd"><td><p>submitter</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>submitter_comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>task_id</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>task_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ticket_number</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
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
<tr class="row-even"><td><p>changed_objects.action</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>changed_objects.name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>changed_objects.object_type</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>changed_objects.type</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
</tbody>
</table>
</section>
</section>
