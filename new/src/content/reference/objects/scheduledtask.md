---
layout: "layouts/object.njk"
title: "scheduledtask : Scheduled Task object."
objectName: "scheduledtask"
objectTitle: "Scheduled Task object"
description: "This object represents a scheduled task."
sourcePath: "objects/scheduledtask.html"
permalink: "/reference/objects/scheduledtask/index.html"
---

<span id="module-scheduledtask"></span><span id="scheduledtask-scheduled-task-object"></span>

## Object reference

<p>References to scheduledtask are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of a scheduled task object reference has the following
components:</p>
<blockquote><ul>
<li><p>The Task ID of the task</p></li>
<li><p>Execution status of the task</p></li>
</ul>
</blockquote>
<p>Example: scheduledtask/ZG5zLm5ldHdvcmtfdmlldyQxMTk:12/PENDING</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/scheduledtask` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |
| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are omitted from this table.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Permissions</p></li>
<li><p>Global search (searches via <a href="#legacy-link">the search object</a>)</p></li>
<li><p>Scheduling</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

This object has no required create fields documented in the source reference, or creation is not supported.

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`approval_status`](#field-approval-status) | String. Valid values are: APPROVED NONE PENDING REJECTED | Optional/conditional | Yes | Yes | Yes |
| [`approver`](#field-approver) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`approver_comment`](#field-approver-comment) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`automatic_restart`](#field-automatic-restart) | Bool. | Optional/conditional | Yes | Yes | No |
| [`changed_objects`](#field-changed-objects) | A <a href="/reference/structs/#struct-changedobject">Changed object information</a> struct array. | Optional/conditional | Yes | No | No |
| [`dependent_tasks`](#field-dependent-tasks) | A <a href="/reference/objects/scheduledtask/#">scheduledtask</a> object array. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | No | No |
| [`execute_now`](#field-execute-now) | Bool. | Optional/conditional | No | Yes | No |
| [`execution_details`](#field-execution-details) | String array. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`execution_details_type`](#field-execution-details-type) | String. Valid values are: NONE WARNING | Optional/conditional | Yes | No | No |
| [`execution_status`](#field-execution-status) | String. Valid values are: COMPLETED FAILED PENDING WAITING_EXECUTION | Optional/conditional | Yes | No | Yes |
| [`execution_time`](#field-execution-time) | Timestamp. | Optional/conditional | Yes | No | Yes |
| [`is_network_insight_task`](#field-is-network-insight-task) | Bool. | Optional/conditional | Yes | No | No |
| [`member`](#field-member) | String. | Optional/conditional | Yes | No | Yes |
| [`predecessor_task`](#field-predecessor-task) | String. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | No | No |
| [`re_execute_task`](#field-re-execute-task) | Bool. | Optional/conditional | Yes | Yes | No |
| [`scheduled_time`](#field-scheduled-time) | Timestamp. | Optional/conditional | Yes | Yes | Yes |
| [`submit_time`](#field-submit-time) | Timestamp. | Optional/conditional | Yes | No | Yes |
| [`submitter`](#field-submitter) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`submitter_comment`](#field-submitter-comment) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`task_id`](#field-task-id) | Unsigned integer. | Optional/conditional | Yes | No | Yes |
| [`task_type`](#field-task-type) | String. Valid values are: OBJECT_CHANGE PORT_CONTROL | Optional/conditional | Yes | No | No |
| [`ticket_number`](#field-ticket-number) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |

<section class="field-detail" aria-labelledby="field-approval-status">
<span id="approval-status"></span><span id="scheduledtask-approval-status"></span><span id="scheduledtask.approval_status"></span>

<h3 id="field-approval-status"><code>approval_status</code></h3>

<p>The approval status of the task.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: APPROVED NONE PENDING REJECTED |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The approval_status is part of the base object.</p></div>

#### approval_status examples

<div class="field-examples" data-field-example="field-approval-status">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/scheduledtask?approval_status=%3Capproval_status%3E
```

Request body example:

```json
{
  "approval_status": "<approval_status>"
}
```

Response field example:

```json
{
  "_ref": "scheduledtask/<object-reference>",
  "approval_status": "<approval_status>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-approver">
<span id="approver"></span><span id="scheduledtask-approver"></span><span id="scheduledtask.approver"></span>

<h3 id="field-approver"><code>approver</code></h3>

<p>The approver of the task.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The approver cannot be updated.</p>
<p>approver cannot be written.</p></div>

#### approver examples

<div class="field-examples" data-field-example="field-approver">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/scheduledtask?approver=%3Capprover%3E
```

Response field example:

```json
{
  "_ref": "scheduledtask/<object-reference>",
  "approver": "<approver>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-approver-comment">
<span id="approver-comment"></span><span id="scheduledtask-approver-comment"></span><span id="scheduledtask.approver_comment"></span>

<h3 id="field-approver-comment"><code>approver_comment</code></h3>

<p>The comment specified by the approver of the task.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### approver_comment examples

<div class="field-examples" data-field-example="field-approver-comment">

Request body example:

```json
{
  "approver_comment": "<approver_comment>"
}
```

Response field example:

```json
{
  "_ref": "scheduledtask/<object-reference>",
  "approver_comment": "<approver_comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-automatic-restart">
<span id="automatic-restart"></span><span id="scheduledtask-automatic-restart"></span><span id="scheduledtask.automatic_restart"></span>

<h3 id="field-automatic-restart"><code>automatic_restart</code></h3>

<p>Indicates whether there will be an automatic restart when the
appliance executes the task.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### automatic_restart examples

<div class="field-examples" data-field-example="field-automatic-restart">

Request body example:

```json
{
  "automatic_restart": true
}
```

Response field example:

```json
{
  "_ref": "scheduledtask/<object-reference>",
  "automatic_restart": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-changed-objects">
<span id="changed-objects"></span><span id="scheduledtask-changed-objects"></span><span id="scheduledtask.changed_objects"></span>

<h3 id="field-changed-objects"><code>changed_objects</code></h3>

<p>A list of objects that are affected by the task.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-changedobject">Changed object information</a> struct array. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The changed_objects cannot be updated.</p>
<p>changed_objects cannot be written.</p></div>

#### changed_objects examples

<div class="field-examples" data-field-example="field-changed-objects">

Response field example:

```json
{
  "_ref": "scheduledtask/<object-reference>",
  "changed_objects": ["<changed_objects>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dependent-tasks">
<span id="dependent-tasks"></span><span id="scheduledtask-dependent-tasks"></span><span id="scheduledtask.dependent_tasks"></span>

<h3 id="field-dependent-tasks"><code>dependent_tasks</code></h3>

<p>If this scheduled task has dependent tasks, their references will be
returned in this field.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/objects/scheduledtask/#">scheduledtask</a> object array. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The dependent_tasks cannot be updated.</p>
<p>dependent_tasks cannot be written.</p></div>

#### dependent_tasks examples

<div class="field-examples" data-field-example="field-dependent-tasks">

Response field example:

```json
{
  "_ref": "scheduledtask/<object-reference>",
  "dependent_tasks": ["<dependent_tasks>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-execute-now">
<span id="execute-now"></span><span id="scheduledtask-execute-now"></span><span id="scheduledtask.execute_now"></span>

<h3 id="field-execute-now"><code>execute_now</code></h3>

<p>If this field is set to True the specified task will be
executed immediately.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | No |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>execute_now is not readable.</p></div>

#### execute_now examples

<div class="field-examples" data-field-example="field-execute-now">

Request body example:

```json
{
  "execute_now": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-execution-details">
<span id="execution-details"></span><span id="scheduledtask-execution-details"></span><span id="scheduledtask.execution_details"></span>

<h3 id="field-execution-details"><code>execution_details</code></h3>

<p>Messages generated by the execution of the scheduled task
after its completion.</p>

| Attribute | Value |
|---|---|
| Type | String array. Values with leading or trailing white space are not valid for this field. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The execution_details cannot be updated.</p>
<p>execution_details cannot be written.</p></div>

#### execution_details examples

<div class="field-examples" data-field-example="field-execution-details">

Response field example:

```json
{
  "_ref": "scheduledtask/<object-reference>",
  "execution_details": ["<execution_details>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-execution-details-type">
<span id="execution-details-type"></span><span id="scheduledtask-execution-details-type"></span><span id="scheduledtask.execution_details_type"></span>

<h3 id="field-execution-details-type"><code>execution_details_type</code></h3>

<p>The type of details generated by the execution of the scheduled task
after its completion.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: NONE WARNING |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The execution_details_type cannot be updated.</p>
<p>execution_details_type cannot be written.</p></div>

#### execution_details_type examples

<div class="field-examples" data-field-example="field-execution-details-type">

Response field example:

```json
{
  "_ref": "scheduledtask/<object-reference>",
  "execution_details_type": "<execution_details_type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-execution-status">
<span id="execution-status"></span><span id="scheduledtask-execution-status"></span><span id="scheduledtask.execution_status"></span>

<h3 id="field-execution-status"><code>execution_status</code></h3>

<p>The execution status of the task.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: COMPLETED FAILED PENDING WAITING_EXECUTION |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The execution_status is part of the base object.</p>
<p>The execution_status cannot be updated.</p>
<p>execution_status cannot be written.</p></div>

#### execution_status examples

<div class="field-examples" data-field-example="field-execution-status">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/scheduledtask?execution_status=%3Cexecution_status%3E
```

Response field example:

```json
{
  "_ref": "scheduledtask/<object-reference>",
  "execution_status": "<execution_status>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-execution-time">
<span id="execution-time"></span><span id="scheduledtask-execution-time"></span><span id="scheduledtask.execution_time"></span>

<h3 id="field-execution-time"><code>execution_time</code></h3>

<p>The time when the appliance executed the task.</p>

| Attribute | Value |
|---|---|
| Type | Timestamp. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The execution_time cannot be updated.</p>
<p>execution_time cannot be written.</p></div>

#### execution_time examples

<div class="field-examples" data-field-example="field-execution-time">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/scheduledtask?execution_time=%3Cexecution_time%3E
```

Response field example:

```json
{
  "_ref": "scheduledtask/<object-reference>",
  "execution_time": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-is-network-insight-task">
<span id="is-network-insight-task"></span><span id="scheduledtask-is-network-insight-task"></span><span id="scheduledtask.is_network_insight_task"></span>

<h3 id="field-is-network-insight-task"><code>is_network_insight_task</code></h3>

<p>Indicates whether this is a Network Insight scheduled task.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The is_network_insight_task cannot be updated.</p>
<p>is_network_insight_task cannot be written.</p></div>

#### is_network_insight_task examples

<div class="field-examples" data-field-example="field-is-network-insight-task">

Response field example:

```json
{
  "_ref": "scheduledtask/<object-reference>",
  "is_network_insight_task": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-member">
<span id="member"></span><span id="scheduledtask-member"></span><span id="scheduledtask.member"></span>

<h3 id="field-member"><code>member</code></h3>

<p>The member where this task was created.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The member cannot be updated.</p>
<p>member cannot be written.</p></div>

#### member examples

<div class="field-examples" data-field-example="field-member">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/scheduledtask?member=%3Cmember%3E
```

Response field example:

```json
{
  "_ref": "scheduledtask/<object-reference>",
  "member": "<member>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-predecessor-task">
<span id="predecessor-task"></span><span id="scheduledtask-predecessor-task"></span><span id="scheduledtask.predecessor_task"></span>

<h3 id="field-predecessor-task"><code>predecessor_task</code></h3>

<p>If this scheduled task has a predecessor task set, its reference
will be returned in this field.</p>

| Attribute | Value |
|---|---|
| Type | String. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The predecessor_task cannot be updated.</p>
<p>predecessor_task cannot be written.</p></div>

#### predecessor_task examples

<div class="field-examples" data-field-example="field-predecessor-task">

Response field example:

```json
{
  "_ref": "scheduledtask/<object-reference>",
  "predecessor_task": "<predecessor_task>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-re-execute-task">
<span id="re-execute-task"></span><span id="scheduledtask-re-execute-task"></span><span id="scheduledtask.re_execute_task"></span>

<h3 id="field-re-execute-task"><code>re_execute_task</code></h3>

<p>If set to True, if the scheduled task is a Network Insight task
and it failed, a new task will be cloned from this task and re-executed.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### re_execute_task examples

<div class="field-examples" data-field-example="field-re-execute-task">

Request body example:

```json
{
  "re_execute_task": true
}
```

Response field example:

```json
{
  "_ref": "scheduledtask/<object-reference>",
  "re_execute_task": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-scheduled-time">
<span id="scheduled-time"></span><span id="scheduledtask-scheduled-time"></span><span id="scheduledtask.scheduled_time"></span>

<h3 id="field-scheduled-time"><code>scheduled_time</code></h3>

<p>The time when the task is scheduled to occur.</p>

| Attribute | Value |
|---|---|
| Type | Timestamp. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | The scheduled time |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>The scheduled time</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul></div>



#### scheduled_time examples

<div class="field-examples" data-field-example="field-scheduled-time">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/scheduledtask?scheduled_time=%3Cscheduled_time%3E
```

Request body example:

```json
{
  "scheduled_time": "2026-01-01T00:00:00Z"
}
```

Response field example:

```json
{
  "_ref": "scheduledtask/<object-reference>",
  "scheduled_time": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-submit-time">
<span id="submit-time"></span><span id="scheduledtask-submit-time"></span><span id="scheduledtask.submit_time"></span>

<h3 id="field-submit-time"><code>submit_time</code></h3>

<p>The time when the task was submitted.</p>

| Attribute | Value |
|---|---|
| Type | Timestamp. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The submit_time cannot be updated.</p>
<p>submit_time cannot be written.</p></div>

#### submit_time examples

<div class="field-examples" data-field-example="field-submit-time">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/scheduledtask?submit_time=%3Csubmit_time%3E
```

Response field example:

```json
{
  "_ref": "scheduledtask/<object-reference>",
  "submit_time": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-submitter">
<span id="submitter"></span><span id="scheduledtask-submitter"></span><span id="scheduledtask.submitter"></span>

<h3 id="field-submitter"><code>submitter</code></h3>

<p>The submitter of the task.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The submitter cannot be updated.</p>
<p>submitter cannot be written.</p></div>

#### submitter examples

<div class="field-examples" data-field-example="field-submitter">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/scheduledtask?submitter=%3Csubmitter%3E
```

Response field example:

```json
{
  "_ref": "scheduledtask/<object-reference>",
  "submitter": "<submitter>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-submitter-comment">
<span id="submitter-comment"></span><span id="scheduledtask-submitter-comment"></span><span id="scheduledtask.submitter_comment"></span>

<h3 id="field-submitter-comment"><code>submitter_comment</code></h3>

<p>The comment specified by the submitter of the task.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### submitter_comment examples

<div class="field-examples" data-field-example="field-submitter-comment">

Request body example:

```json
{
  "submitter_comment": "<submitter_comment>"
}
```

Response field example:

```json
{
  "_ref": "scheduledtask/<object-reference>",
  "submitter_comment": "<submitter_comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-task-id">
<span id="task-id"></span><span id="scheduledtask-task-id"></span><span id="scheduledtask.task_id"></span>

<h3 id="field-task-id"><code>task_id</code></h3>

<p>The task ID.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The task_id is part of the base object.</p>
<p>The task_id cannot be updated.</p>
<p>task_id cannot be written.</p></div>

#### task_id examples

<div class="field-examples" data-field-example="field-task-id">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/scheduledtask?task_id=%3Ctask_id%3E
```

Response field example:

```json
{
  "_ref": "scheduledtask/<object-reference>",
  "task_id": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-task-type">
<span id="task-type"></span><span id="scheduledtask-task-type"></span><span id="scheduledtask.task_type"></span>

<h3 id="field-task-type"><code>task_type</code></h3>

<p>The task type.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: OBJECT_CHANGE PORT_CONTROL |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The task_type cannot be updated.</p>
<p>task_type cannot be written.</p></div>

#### task_type examples

<div class="field-examples" data-field-example="field-task-type">

Response field example:

```json
{
  "_ref": "scheduledtask/<object-reference>",
  "task_type": "<task_type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ticket-number">
<span id="ticket-number"></span><span id="scheduledtask-ticket-number"></span><span id="scheduledtask.ticket_number"></span>

<h3 id="field-ticket-number"><code>ticket_number</code></h3>

<p>The task ticket number.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The ticket_number cannot be updated.</p>
<p>ticket_number cannot be written.</p></div>

#### ticket_number examples

<div class="field-examples" data-field-example="field-ticket-number">

Response field example:

```json
{
  "_ref": "scheduledtask/<object-reference>",
  "ticket_number": "<ticket_number>"
}
```

</div>

</section>

## Search-only fields

Every documented legacy search-only field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`changed_objects.action`](#field-changed-objects-action) | String. | Search-only | No | No | Yes |
| [`changed_objects.name`](#field-changed-objects-name) | String. | Search-only | No | No | Yes |
| [`changed_objects.object_type`](#field-changed-objects-object-type) | String. | Search-only | No | No | Yes |
| [`changed_objects.type`](#field-changed-objects-type) | String. | Search-only | No | No | Yes |

<section class="field-detail" aria-labelledby="field-changed-objects-action">
<span id="changed-objects-action"></span><span id="scheduledtask-changed-objects-action"></span><span id="scheduledtask.changed_objects.action"></span>

<h3 id="field-changed-objects-action"><code>changed_objects.action</code></h3>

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

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable on update | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>changed_objects.action is a search-only field.</p></div>

#### changed_objects.action examples

<div class="field-examples" data-field-example="field-changed-objects-action">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/scheduledtask?changed_objects.action=%3Cchanged_objects.action%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-changed-objects-name">
<span id="changed-objects-name"></span><span id="scheduledtask-changed-objects-name"></span><span id="scheduledtask.changed_objects.name"></span>

<h3 id="field-changed-objects-name"><code>changed_objects.name</code></h3>

<p>The name of the changed object</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable on update | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>changed_objects.name is a search-only field.</p></div>

#### changed_objects.name examples

<div class="field-examples" data-field-example="field-changed-objects-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/scheduledtask?changed_objects.name=%3Cchanged_objects.name%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-changed-objects-object-type">
<span id="changed-objects-object-type"></span><span id="scheduledtask-changed-objects-object-type"></span><span id="scheduledtask.changed_objects.object_type"></span>

<h3 id="field-changed-objects-object-type"><code>changed_objects.object_type</code></h3>

<p>The WAPI object type of the specified object.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable on update | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>changed_objects.object_type is a search-only field.</p></div>

#### changed_objects.object_type examples

<div class="field-examples" data-field-example="field-changed-objects-object-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/scheduledtask?changed_objects.object_type=%3Cchanged_objects.object_type%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-changed-objects-type">
<span id="changed-objects-type"></span><span id="scheduledtask-changed-objects-type"></span><span id="scheduledtask.changed_objects.type"></span>

<h3 id="field-changed-objects-type"><code>changed_objects.type</code></h3>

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

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable on update | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>changed_objects.type is a search-only field.</p></div>

#### changed_objects.type examples

<div class="field-examples" data-field-example="field-changed-objects-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/scheduledtask?changed_objects.type=%3Cchanged_objects.type%3E
```

</div>

</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-695-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-695-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-695-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-695-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-695-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-695-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-695-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-695-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-695-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-695-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-695-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-695-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-695-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-695-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/scheduledtask?_return_fields=approval_status%2Cexecution_status%2Ctask_id&_max_results=25"
```

</div>
<div id="tabs-695-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-695-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Require connection settings at runtime instead of hard-coding credentials.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

# Search the collection endpoint and return a small field set.
response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/scheduledtask?_return_fields=approval_status%2Cexecution_status%2Ctask_id&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-695-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-695-python-tab" data-language="python">

```python
import os

from ibx_sdk.nios.gift import Gift

# Keep connection settings in the environment so credentials are not stored in
# the example. WAPI_HOST should be the Grid Manager hostname or IP address.
wapi = Gift(
    grid_mgr=os.environ["WAPI_HOST"],
    wapi_ver=os.environ.get("WAPI_VERSION", "2.13.7"),
    ssl_verify=os.environ.get("WAPI_CA_BUNDLE", True),
    timeout=30,
)
wapi.connect(username=os.environ["WAPI_USERNAME"], password=os.environ["WAPI_PASSWORD"])

# Query the object collection and request only fields used by this example.
response = wapi.get(
    "scheduledtask",
    params={"_return_fields": "approval_status,execution_status,task_id", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-695-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-695-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/scheduledtask?_return_fields=approval_status%2Cexecution_status%2Ctask_id&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-695-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-695-go-tab" data-language="go">

```go
package main

import (
    "encoding/json"
    "fmt"
    "os"
    "strings"

    ibclient "github.com/infobloxopen/infoblox-go-client/v2"
)

type wapiObject struct {
    objectType   string
    returnFields []string
    eaSearch     ibclient.EASearch
    payload      map[string]interface{}
}

func newWAPIObject(objectType string, returnFields []string, payload map[string]interface{}) *wapiObject {
    return &wapiObject{objectType: objectType, returnFields: returnFields, payload: payload}
}

func (obj *wapiObject) ObjectType() string { return obj.objectType }
func (obj *wapiObject) ReturnFields() []string { return obj.returnFields }
func (obj *wapiObject) EaSearch() ibclient.EASearch { return obj.eaSearch }
func (obj *wapiObject) SetReturnFields(fields []string) { obj.returnFields = fields }
func (obj *wapiObject) MarshalJSON() ([]byte, error) { return json.Marshal(obj.payload) }

func envDefault(name, fallback string) string {
    if value := strings.TrimSpace(os.Getenv(name)); value != "" {
        return value
    }
    return fallback
}

func newConnector() (*ibclient.Connector, error) {
    hostConfig := ibclient.HostConfig{
        Scheme:  envDefault("WAPI_SCHEME", "https"),
        Host:    os.Getenv("WAPI_HOST"),
        Version: envDefault("WAPI_VERSION", "2.13.7"),
        Port:    envDefault("WAPI_PORT", "443"),
    }
    authConfig := ibclient.AuthConfig{
        Username: os.Getenv("WAPI_USERNAME"),
        Password: os.Getenv("WAPI_PASSWORD"),
    }
    transportConfig := ibclient.NewTransportConfig(envDefault("WAPI_SSL_VERIFY", "true"), 30, 10)
    return ibclient.NewConnector(hostConfig, authConfig, transportConfig, &ibclient.WapiRequestBuilder{}, &ibclient.WapiHttpRequestor{})
}

func main() {
    conn, err := newConnector()
    if err != nil {
        panic(err)
    }
    defer conn.Logout()

    object := newWAPIObject("scheduledtask", []string{"approval_status", "execution_status", "task_id"}, nil)
    query := ibclient.NewQueryParams(false, map[string]string{"_max_results": "25"})

    var result []map[string]interface{}
    err = conn.GetObject(object, "", query, &result)
    if err != nil {
        panic(err)
    }
    fmt.Printf("%+v\n", result)
}
```

</div>
<div id="tabs-695-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-695-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/scheduledtask", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "approval_status,execution_status,task_id"), ("_max_results", "25")])
        .header("Accept", "application/json")
        .send()?
        .error_for_status()?;

    let body: Value = response.json()?;
    println!("{}", serde_json::to_string_pretty(&body)?);
    Ok(())
}
```

</div>
</div>

### Regular-expression search

Field capability evidence here is from the **WAPI 2.13.7 legacy source snapshot**; migration to 2.14 has not yet been validated. Per-field documented search modifiers are authoritative.

See [Search and inheritance](/getting-started/search-and-inheritance/) for shared guidance. A search may return multiple instances of this object type; it is not a cross-object-type search.

Never use regex as an unchecked mutation target. Review all results, verify each intended object's identity and permissions, and use its explicit `_ref` only for separately approved changes.

The Search section for `approver` documents regex support. The pattern `^(example1|example2)$` selects either complete value, not a literal list: replace these illustrative values with appropriate data. Matches depend on actual Grid data and may be empty.

Read-only GET URL template (replace the host; the WAPI version matches the legacy capability evidence):

```text
https://GRID_HOST/wapi/v2.13.7/scheduledtask?approver%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

### Create example

This object is documented as not supporting create operations in the current WAPI reference.

### Update example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-696-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-696-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-696-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-696-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-696-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-696-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-696-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-696-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-696-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-696-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-696-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-696-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-696-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-696-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "approval_status": "<approval_status>",   "approver_comment": "<approver_comment>" }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-696-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-696-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "approval_status": "<approval_status>",   "approver_comment": "<approver_comment>" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-696-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-696-python-tab" data-language="python">

```python
import os

from ibx_sdk.nios.gift import Gift

# Keep connection settings in the environment so credentials are not stored in
# the example. WAPI_HOST should be the Grid Manager hostname or IP address.
wapi = Gift(
    grid_mgr=os.environ["WAPI_HOST"],
    wapi_ver=os.environ.get("WAPI_VERSION", "2.13.7"),
    ssl_verify=os.environ.get("WAPI_CA_BUNDLE", True),
    timeout=30,
)
wapi.connect(username=os.environ["WAPI_USERNAME"], password=os.environ["WAPI_PASSWORD"])

# PUT requires a concrete object reference, not an object collection URL.
# Set WAPI_OBJECT_REF to the _ref returned by a prior search.
payload = {
  "approval_status": "<approval_status>",
  "approver_comment": "<approver_comment>"
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-696-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-696-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "approval_status": "<approval_status>",
  "approver_comment": "<approver_comment>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-696-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-696-go-tab" data-language="go">

```go
package main

import (
    "encoding/json"
    "fmt"
    "os"
    "strings"

    ibclient "github.com/infobloxopen/infoblox-go-client/v2"
)

type wapiObject struct {
    objectType   string
    returnFields []string
    eaSearch     ibclient.EASearch
    payload      map[string]interface{}
}

func newWAPIObject(objectType string, returnFields []string, payload map[string]interface{}) *wapiObject {
    return &wapiObject{objectType: objectType, returnFields: returnFields, payload: payload}
}

func (obj *wapiObject) ObjectType() string { return obj.objectType }
func (obj *wapiObject) ReturnFields() []string { return obj.returnFields }
func (obj *wapiObject) EaSearch() ibclient.EASearch { return obj.eaSearch }
func (obj *wapiObject) SetReturnFields(fields []string) { obj.returnFields = fields }
func (obj *wapiObject) MarshalJSON() ([]byte, error) { return json.Marshal(obj.payload) }

func envDefault(name, fallback string) string {
    if value := strings.TrimSpace(os.Getenv(name)); value != "" {
        return value
    }
    return fallback
}

func newConnector() (*ibclient.Connector, error) {
    hostConfig := ibclient.HostConfig{
        Scheme:  envDefault("WAPI_SCHEME", "https"),
        Host:    os.Getenv("WAPI_HOST"),
        Version: envDefault("WAPI_VERSION", "2.13.7"),
        Port:    envDefault("WAPI_PORT", "443"),
    }
    authConfig := ibclient.AuthConfig{
        Username: os.Getenv("WAPI_USERNAME"),
        Password: os.Getenv("WAPI_PASSWORD"),
    }
    transportConfig := ibclient.NewTransportConfig(envDefault("WAPI_SSL_VERIFY", "true"), 30, 10)
    return ibclient.NewConnector(hostConfig, authConfig, transportConfig, &ibclient.WapiRequestBuilder{}, &ibclient.WapiHttpRequestor{})
}

func main() {
    conn, err := newConnector()
    if err != nil {
        panic(err)
    }
    defer conn.Logout()

    objectRef := envDefault("WAPI_OBJECT_REF", "<object-reference>")
    payloadJSON := `{
  "approval_status": "<approval_status>",
  "approver_comment": "<approver_comment>"
}`
    payload := map[string]interface{}{}
    if err := json.Unmarshal([]byte(payloadJSON), &payload); err != nil {
        panic(err)
    }

    ref, err := conn.UpdateObject(newWAPIObject("object-reference", nil, payload), objectRef)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-696-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-696-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/<object-reference>", host);
    let payload: Value = serde_json::from_str(r#"{
  "approval_status": "<approval_status>",
  "approver_comment": "<approver_comment>"
}"#)?;

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .put(url)
        .basic_auth(username, Some(password))
        .header("Accept", "application/json")
        .json(&payload)
        .send()?
        .error_for_status()?;

    let body: Value = response.json().unwrap_or_else(|_| json!({}));
    println!("{}", serde_json::to_string_pretty(&body)?);
    Ok(())
}
```

</div>
</div>

### Delete example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-697-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-697-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-697-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-697-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-697-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-697-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-697-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-697-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-697-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-697-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-697-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-697-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-697-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-697-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-697-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-697-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-697-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-697-python-tab" data-language="python">

```python
import os

from ibx_sdk.nios.gift import Gift

# Keep connection settings in the environment so credentials are not stored in
# the example. WAPI_HOST should be the Grid Manager hostname or IP address.
wapi = Gift(
    grid_mgr=os.environ["WAPI_HOST"],
    wapi_ver=os.environ.get("WAPI_VERSION", "2.13.7"),
    ssl_verify=os.environ.get("WAPI_CA_BUNDLE", True),
    timeout=30,
)
wapi.connect(username=os.environ["WAPI_USERNAME"], password=os.environ["WAPI_PASSWORD"])

# DELETE requires a concrete object reference, not an object collection URL.
# Delete only references created or approved for your test workflow.
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.delete(object_ref)
response.raise_for_status()
print(response.text)
```

</div>
<div id="tabs-697-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-697-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-697-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-697-go-tab" data-language="go">

```go
package main

import (
    "encoding/json"
    "fmt"
    "os"
    "strings"

    ibclient "github.com/infobloxopen/infoblox-go-client/v2"
)

type wapiObject struct {
    objectType   string
    returnFields []string
    eaSearch     ibclient.EASearch
    payload      map[string]interface{}
}

func newWAPIObject(objectType string, returnFields []string, payload map[string]interface{}) *wapiObject {
    return &wapiObject{objectType: objectType, returnFields: returnFields, payload: payload}
}

func (obj *wapiObject) ObjectType() string { return obj.objectType }
func (obj *wapiObject) ReturnFields() []string { return obj.returnFields }
func (obj *wapiObject) EaSearch() ibclient.EASearch { return obj.eaSearch }
func (obj *wapiObject) SetReturnFields(fields []string) { obj.returnFields = fields }
func (obj *wapiObject) MarshalJSON() ([]byte, error) { return json.Marshal(obj.payload) }

func envDefault(name, fallback string) string {
    if value := strings.TrimSpace(os.Getenv(name)); value != "" {
        return value
    }
    return fallback
}

func newConnector() (*ibclient.Connector, error) {
    hostConfig := ibclient.HostConfig{
        Scheme:  envDefault("WAPI_SCHEME", "https"),
        Host:    os.Getenv("WAPI_HOST"),
        Version: envDefault("WAPI_VERSION", "2.13.7"),
        Port:    envDefault("WAPI_PORT", "443"),
    }
    authConfig := ibclient.AuthConfig{
        Username: os.Getenv("WAPI_USERNAME"),
        Password: os.Getenv("WAPI_PASSWORD"),
    }
    transportConfig := ibclient.NewTransportConfig(envDefault("WAPI_SSL_VERIFY", "true"), 30, 10)
    return ibclient.NewConnector(hostConfig, authConfig, transportConfig, &ibclient.WapiRequestBuilder{}, &ibclient.WapiHttpRequestor{})
}

func main() {
    conn, err := newConnector()
    if err != nil {
        panic(err)
    }
    defer conn.Logout()

    objectRef := envDefault("WAPI_OBJECT_REF", "<object-reference>")
    ref, err := conn.DeleteObject(objectRef)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-697-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-697-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/<object-reference>", host);

    Client::builder()
        .timeout(Duration::from_secs(30))
        .build()?
        .delete(url)
        .basic_auth(username, Some(password))
        .send()?
        .error_for_status()?;

    Ok(())
}
```

</div>
</div>



## Usage guidance

### Success response

Successful collection GET requests return matching objects. Successful update operations commonly return an object reference string unless return-field options request an object. Successful delete operations commonly return the deleted object reference string.

```json
[
  {
    "_ref": "scheduledtask/<object-reference>",
    "approval_status": "<approval_status>"
  }
]
```

### Error guidance

| Status | Common Cause | Action |
|---|---|---|
| 400 | Invalid field, invalid search modifier, malformed JSON, or unsupported operation. | Check field names, required fields, and object restrictions. |
| 401 | Missing or incorrect credentials. | Verify authentication variables and account status. |
| 403 | User lacks permission for this object or operation. | Review WAPI user permissions. |
| 404 | Object reference was not found. | Search again and use the returned `_ref`. |
| 500 | Appliance-side failure. | Retry if safe and collect the returned error body for troubleshooting. |

### Pagination, filtering, and return fields

Use `_return_fields` to restrict fields, `_return_fields+` to add fields, `_max_results` to limit results, and `_paging=1&_return_as_object=1` for large result sets.

### Object reference handling

Object references are installation-specific. Search first, store the returned `_ref`, and use that value for read, update, or delete operations where those methods are documented above.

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
