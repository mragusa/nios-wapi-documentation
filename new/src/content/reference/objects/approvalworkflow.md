---
layout: "layouts/object.njk"
title: "approvalworkflow : The approval workflow object."
objectName: "approvalworkflow"
objectTitle: "The approval workflow object"
description: "The approval workflow object supports routing certain core network service tasks submitted by an admin group to another approval. You can add an admin group to an approval workflow and define the group as a submitter or an approver group. You can also define when and to whom e-mail notifications must be sent, and configure options such as whether the submitters or approvers must enter a comment or a ticket number when they submit tasks for approval. Approval workflows are useful when you want to control tasks that require reviews."
sourcePath: "objects/approvalworkflow.html"
permalink: "/reference/objects/approvalworkflow/index.html"
---

<span id="module-approvalworkflow"></span><span id="approvalworkflow-the-approval-workflow-object"></span>

## Object reference

<p>References to approvalworkflow are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the approval workflow object reference has the
following components:</p>
<blockquote><ul>
<li><p>Submitter group name</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>approvalworkflow/
ZG5zLm9wdGlvbl9kZWZpbml0aW9uJGluZm8uLmZhbHNlLjI1Mg:group-1</p>
</dd>
</dl>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/approvalworkflow` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/approvalworkflow` | Create operation against the object collection. Request body contains writable fields. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |
| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

- `approval_group`
- `submitter_group`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`approval_group`](#field-approval-group) | String. | Required | Yes | Yes | Yes |
| [`approval_notify_to`](#field-approval-notify-to) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>APPROVER</p></li> <li><p>BOTH</p></li> <li><p>SUBMITTER</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`approved_notify_to`](#field-approved-notify-to) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>APPROVER</p></li> <li><p>BOTH</p></li> <li><p>SUBMITTER</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`approver_comment`](#field-approver-comment) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>OPTIONAL</p></li> <li><p>REQUIRED</p></li> <li><p>UNUSED</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`enable_approval_notify`](#field-enable-approval-notify) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_approved_notify`](#field-enable-approved-notify) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_failed_notify`](#field-enable-failed-notify) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_notify_group`](#field-enable-notify-group) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_notify_user`](#field-enable-notify-user) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_rejected_notify`](#field-enable-rejected-notify) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_rescheduled_notify`](#field-enable-rescheduled-notify) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_succeeded_notify`](#field-enable-succeeded-notify) | Bool. | Optional/conditional | Yes | Yes | No |
| [`extattrs`](#field-extattrs) | Extensible attributes.</p> <p>This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. | Optional/conditional | Yes | Yes | Yes |
| [`failed_notify_to`](#field-failed-notify-to) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>APPROVER</p></li> <li><p>BOTH</p></li> <li><p>SUBMITTER</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`rejected_notify_to`](#field-rejected-notify-to) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>APPROVER</p></li> <li><p>BOTH</p></li> <li><p>SUBMITTER</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`rescheduled_notify_to`](#field-rescheduled-notify-to) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>APPROVER</p></li> <li><p>BOTH</p></li> <li><p>SUBMITTER</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`submitter_comment`](#field-submitter-comment) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>OPTIONAL</p></li> <li><p>REQUIRED</p></li> <li><p>UNUSED</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`submitter_group`](#field-submitter-group) | String. | Required | Yes | Yes | Yes |
| [`succeeded_notify_to`](#field-succeeded-notify-to) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>APPROVER</p></li> <li><p>BOTH</p></li> <li><p>SUBMITTER</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`ticket_number`](#field-ticket-number) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>OPTIONAL</p></li> <li><p>REQUIRED</p></li> <li><p>UNUSED</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-approval-group">
<span id="approval-group"></span><span id="approvalworkflow-approval-group"></span><span id="approvalworkflow.approval_group"></span>

<h3 id="field-approval-group"><code>approval_group</code></h3>

<p>The approval administration group.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The approval_group is part of the base object.</p></div>

#### approval_group examples

<div class="field-examples" data-field-example="field-approval-group">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/approvalworkflow?approval_group=%3Capproval_group%3E
```

Request body example:

```json
{
  "approval_group": "<approval_group>"
}
```

Response field example:

```json
{
  "_ref": "approvalworkflow/<object-reference>",
  "approval_group": "<approval_group>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-approval-notify-to">
<span id="approval-notify-to"></span><span id="approvalworkflow-approval-notify-to"></span><span id="approvalworkflow.approval_notify_to"></span>

<h3 id="field-approval-notify-to"><code>approval_notify_to</code></h3>

<p>The destination for approval task notifications.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>APPROVER</p></li> <li><p>BOTH</p></li> <li><p>SUBMITTER</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | BOTH |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>BOTH</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### approval_notify_to examples

<div class="field-examples" data-field-example="field-approval-notify-to">

Request body example:

```json
{
  "approval_notify_to": "<approval_notify_to>"
}
```

Response field example:

```json
{
  "_ref": "approvalworkflow/<object-reference>",
  "approval_notify_to": "<approval_notify_to>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-approved-notify-to">
<span id="approved-notify-to"></span><span id="approvalworkflow-approved-notify-to"></span><span id="approvalworkflow.approved_notify_to"></span>

<h3 id="field-approved-notify-to"><code>approved_notify_to</code></h3>

<p>The destination for approved task notifications.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>APPROVER</p></li> <li><p>BOTH</p></li> <li><p>SUBMITTER</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | BOTH |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>BOTH</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### approved_notify_to examples

<div class="field-examples" data-field-example="field-approved-notify-to">

Request body example:

```json
{
  "approved_notify_to": "<approved_notify_to>"
}
```

Response field example:

```json
{
  "_ref": "approvalworkflow/<object-reference>",
  "approved_notify_to": "<approved_notify_to>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-approver-comment">
<span id="approver-comment"></span><span id="approvalworkflow-approver-comment"></span><span id="approvalworkflow.approver_comment"></span>

<h3 id="field-approver-comment"><code>approver_comment</code></h3>

<p>The requirement for the comment when an approver approves a submitted
task.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>OPTIONAL</p></li> <li><p>REQUIRED</p></li> <li><p>UNUSED</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | UNUSED |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>UNUSED</em>.</p></div>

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
  "_ref": "approvalworkflow/<object-reference>",
  "approver_comment": "<approver_comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-approval-notify">
<span id="enable-approval-notify"></span><span id="approvalworkflow-enable-approval-notify"></span><span id="approvalworkflow.enable_approval_notify"></span>

<h3 id="field-enable-approval-notify"><code>enable_approval_notify</code></h3>

<p>Determines whether approval task notifications are enabled.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | True |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>True</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### enable_approval_notify examples

<div class="field-examples" data-field-example="field-enable-approval-notify">

Request body example:

```json
{
  "enable_approval_notify": true
}
```

Response field example:

```json
{
  "_ref": "approvalworkflow/<object-reference>",
  "enable_approval_notify": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-approved-notify">
<span id="enable-approved-notify"></span><span id="approvalworkflow-enable-approved-notify"></span><span id="approvalworkflow.enable_approved_notify"></span>

<h3 id="field-enable-approved-notify"><code>enable_approved_notify</code></h3>

<p>Determines whether approved task notifications are enabled.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | True |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>True</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### enable_approved_notify examples

<div class="field-examples" data-field-example="field-enable-approved-notify">

Request body example:

```json
{
  "enable_approved_notify": true
}
```

Response field example:

```json
{
  "_ref": "approvalworkflow/<object-reference>",
  "enable_approved_notify": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-failed-notify">
<span id="enable-failed-notify"></span><span id="approvalworkflow-enable-failed-notify"></span><span id="approvalworkflow.enable_failed_notify"></span>

<h3 id="field-enable-failed-notify"><code>enable_failed_notify</code></h3>

<p>Determines whether failed task notifications are enabled.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | True |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>True</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### enable_failed_notify examples

<div class="field-examples" data-field-example="field-enable-failed-notify">

Request body example:

```json
{
  "enable_failed_notify": true
}
```

Response field example:

```json
{
  "_ref": "approvalworkflow/<object-reference>",
  "enable_failed_notify": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-notify-group">
<span id="enable-notify-group"></span><span id="approvalworkflow-enable-notify-group"></span><span id="approvalworkflow.enable_notify_group"></span>

<h3 id="field-enable-notify-group"><code>enable_notify_group</code></h3>

<p>Determines whether e-mail notifications to admin group’s e-mail
address are enabled.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | True |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>True</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### enable_notify_group examples

<div class="field-examples" data-field-example="field-enable-notify-group">

Request body example:

```json
{
  "enable_notify_group": true
}
```

Response field example:

```json
{
  "_ref": "approvalworkflow/<object-reference>",
  "enable_notify_group": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-notify-user">
<span id="enable-notify-user"></span><span id="approvalworkflow-enable-notify-user"></span><span id="approvalworkflow.enable_notify_user"></span>

<h3 id="field-enable-notify-user"><code>enable_notify_user</code></h3>

<p>Determines whether e-mail notifications to an admin member’s e-mail
address are enabled.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### enable_notify_user examples

<div class="field-examples" data-field-example="field-enable-notify-user">

Request body example:

```json
{
  "enable_notify_user": true
}
```

Response field example:

```json
{
  "_ref": "approvalworkflow/<object-reference>",
  "enable_notify_user": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-rejected-notify">
<span id="enable-rejected-notify"></span><span id="approvalworkflow-enable-rejected-notify"></span><span id="approvalworkflow.enable_rejected_notify"></span>

<h3 id="field-enable-rejected-notify"><code>enable_rejected_notify</code></h3>

<p>Determines whether rejected task notifications are enabled.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | True |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>True</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### enable_rejected_notify examples

<div class="field-examples" data-field-example="field-enable-rejected-notify">

Request body example:

```json
{
  "enable_rejected_notify": true
}
```

Response field example:

```json
{
  "_ref": "approvalworkflow/<object-reference>",
  "enable_rejected_notify": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-rescheduled-notify">
<span id="enable-rescheduled-notify"></span><span id="approvalworkflow-enable-rescheduled-notify"></span><span id="approvalworkflow.enable_rescheduled_notify"></span>

<h3 id="field-enable-rescheduled-notify"><code>enable_rescheduled_notify</code></h3>

<p>Determines whether rescheduled task notifications are enabled.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | True |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>True</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### enable_rescheduled_notify examples

<div class="field-examples" data-field-example="field-enable-rescheduled-notify">

Request body example:

```json
{
  "enable_rescheduled_notify": true
}
```

Response field example:

```json
{
  "_ref": "approvalworkflow/<object-reference>",
  "enable_rescheduled_notify": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-succeeded-notify">
<span id="enable-succeeded-notify"></span><span id="approvalworkflow-enable-succeeded-notify"></span><span id="approvalworkflow.enable_succeeded_notify"></span>

<h3 id="field-enable-succeeded-notify"><code>enable_succeeded_notify</code></h3>

<p>Determines whether succeeded task notifications are enabled.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | True |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>True</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### enable_succeeded_notify examples

<div class="field-examples" data-field-example="field-enable-succeeded-notify">

Request body example:

```json
{
  "enable_succeeded_notify": true
}
```

Response field example:

```json
{
  "_ref": "approvalworkflow/<object-reference>",
  "enable_succeeded_notify": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-extattrs">
<span id="extattrs"></span><span id="approvalworkflow-extattrs"></span><span id="approvalworkflow.extattrs"></span>

<h3 id="field-extattrs"><code>extattrs</code></h3>

<p>Extensible attributes associated with the object.</p>
<p>For valid values for extensible attributes,
see <a href="/reference/extensible-attribute-reference/#extattrs-values">the following information</a>.</p>

| Attribute | Value |
|---|---|
| Type | Extensible attributes.</p> <p>This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>For how to search extensible attributes, see <a href="/reference/extensible-attribute-reference/#extattrs-search">the following information</a>.</p></div>



#### extattrs examples

<div class="field-examples" data-field-example="field-extattrs">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/approvalworkflow?extattrs=%3Cextattrs%3E
```

Request body example:

```json
{
  "extattrs": "<extattrs>"
}
```

Response field example:

```json
{
  "_ref": "approvalworkflow/<object-reference>",
  "extattrs": "<extattrs>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-failed-notify-to">
<span id="failed-notify-to"></span><span id="approvalworkflow-failed-notify-to"></span><span id="approvalworkflow.failed_notify_to"></span>

<h3 id="field-failed-notify-to"><code>failed_notify_to</code></h3>

<p>The destination for failed task notifications.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>APPROVER</p></li> <li><p>BOTH</p></li> <li><p>SUBMITTER</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | BOTH |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>BOTH</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### failed_notify_to examples

<div class="field-examples" data-field-example="field-failed-notify-to">

Request body example:

```json
{
  "failed_notify_to": "<failed_notify_to>"
}
```

Response field example:

```json
{
  "_ref": "approvalworkflow/<object-reference>",
  "failed_notify_to": "<failed_notify_to>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-rejected-notify-to">
<span id="rejected-notify-to"></span><span id="approvalworkflow-rejected-notify-to"></span><span id="approvalworkflow.rejected_notify_to"></span>

<h3 id="field-rejected-notify-to"><code>rejected_notify_to</code></h3>

<p>The destination for rejected task notifications.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>APPROVER</p></li> <li><p>BOTH</p></li> <li><p>SUBMITTER</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | BOTH |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>BOTH</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### rejected_notify_to examples

<div class="field-examples" data-field-example="field-rejected-notify-to">

Request body example:

```json
{
  "rejected_notify_to": "<rejected_notify_to>"
}
```

Response field example:

```json
{
  "_ref": "approvalworkflow/<object-reference>",
  "rejected_notify_to": "<rejected_notify_to>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-rescheduled-notify-to">
<span id="rescheduled-notify-to"></span><span id="approvalworkflow-rescheduled-notify-to"></span><span id="approvalworkflow.rescheduled_notify_to"></span>

<h3 id="field-rescheduled-notify-to"><code>rescheduled_notify_to</code></h3>

<p>The destination for rescheduled task notifications.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>APPROVER</p></li> <li><p>BOTH</p></li> <li><p>SUBMITTER</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | BOTH |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>BOTH</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### rescheduled_notify_to examples

<div class="field-examples" data-field-example="field-rescheduled-notify-to">

Request body example:

```json
{
  "rescheduled_notify_to": "<rescheduled_notify_to>"
}
```

Response field example:

```json
{
  "_ref": "approvalworkflow/<object-reference>",
  "rescheduled_notify_to": "<rescheduled_notify_to>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-submitter-comment">
<span id="submitter-comment"></span><span id="approvalworkflow-submitter-comment"></span><span id="approvalworkflow.submitter_comment"></span>

<h3 id="field-submitter-comment"><code>submitter_comment</code></h3>

<p>The requirement for the comment when a submitter submits a task
for approval.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>OPTIONAL</p></li> <li><p>REQUIRED</p></li> <li><p>UNUSED</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | UNUSED |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>UNUSED</em>.</p></div>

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
  "_ref": "approvalworkflow/<object-reference>",
  "submitter_comment": "<submitter_comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-submitter-group">
<span id="submitter-group"></span><span id="approvalworkflow-submitter-group"></span><span id="approvalworkflow.submitter_group"></span>

<h3 id="field-submitter-group"><code>submitter_group</code></h3>

<p>The submitter admininstration group.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The submitter_group is part of the base object.</p>
<p>The submitter_group cannot be updated.</p></div>

#### submitter_group examples

<div class="field-examples" data-field-example="field-submitter-group">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/approvalworkflow?submitter_group=%3Csubmitter_group%3E
```

Request body example:

```json
{
  "submitter_group": "<submitter_group>"
}
```

Response field example:

```json
{
  "_ref": "approvalworkflow/<object-reference>",
  "submitter_group": "<submitter_group>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-succeeded-notify-to">
<span id="succeeded-notify-to"></span><span id="approvalworkflow-succeeded-notify-to"></span><span id="approvalworkflow.succeeded_notify_to"></span>

<h3 id="field-succeeded-notify-to"><code>succeeded_notify_to</code></h3>

<p>The destination for succeeded task notifications.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>APPROVER</p></li> <li><p>BOTH</p></li> <li><p>SUBMITTER</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | BOTH |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>BOTH</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### succeeded_notify_to examples

<div class="field-examples" data-field-example="field-succeeded-notify-to">

Request body example:

```json
{
  "succeeded_notify_to": "<succeeded_notify_to>"
}
```

Response field example:

```json
{
  "_ref": "approvalworkflow/<object-reference>",
  "succeeded_notify_to": "<succeeded_notify_to>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ticket-number">
<span id="ticket-number"></span><span id="approvalworkflow-ticket-number"></span><span id="approvalworkflow.ticket_number"></span>

<h3 id="field-ticket-number"><code>ticket_number</code></h3>

<p>The requirement for the ticket number when a submitter submits a task
for approval.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>OPTIONAL</p></li> <li><p>REQUIRED</p></li> <li><p>UNUSED</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | UNUSED |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>UNUSED</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ticket_number examples

<div class="field-examples" data-field-example="field-ticket-number">

Request body example:

```json
{
  "ticket_number": "<ticket_number>"
}
```

Response field example:

```json
{
  "_ref": "approvalworkflow/<object-reference>",
  "ticket_number": "<ticket_number>"
}
```

</div>

</section>

## Examples

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-26-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-26-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-26-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-26-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-26-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-26-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-26-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-26-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-26-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-26-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-26-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-26-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-26-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-26-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/approvalworkflow?_return_fields=approval_group%2Csubmitter_group&_max_results=25"
```

</div>
<div id="tabs-26-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-26-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/approvalworkflow?_return_fields=approval_group%2Csubmitter_group&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-26-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-26-python-tab" data-language="python">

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
    "approvalworkflow",
    params={"_return_fields": "approval_group,submitter_group", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-26-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-26-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/approvalworkflow?_return_fields=approval_group%2Csubmitter_group&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-26-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-26-go-tab" data-language="go">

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

    object := newWAPIObject("approvalworkflow", []string{"approval_group", "submitter_group"}, nil)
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
<div id="tabs-26-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-26-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/approvalworkflow", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "approval_group,submitter_group"), ("_max_results", "25")])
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

### Create example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-27-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-27-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-27-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-27-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-27-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-27-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-27-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-27-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-27-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-27-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-27-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-27-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-27-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-27-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "approval_group": "<approval_group>",   "submitter_group": "<submitter_group>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/approvalworkflow"
```

</div>
<div id="tabs-27-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-27-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "approval_group": "<approval_group>",   "submitter_group": "<submitter_group>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/approvalworkflow"
```

</div>
<div id="tabs-27-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-27-python-tab" data-language="python">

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

# Replace placeholder payload values with valid data for your Grid.
payload = {
  "approval_group": "<approval_group>",
  "submitter_group": "<submitter_group>"
}

# Create operations target the object collection endpoint.
response = wapi.post("approvalworkflow", json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-27-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-27-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "approval_group": "<approval_group>",
  "submitter_group": "<submitter_group>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/approvalworkflow"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-27-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-27-go-tab" data-language="go">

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

    payloadJSON := `{
  "approval_group": "<approval_group>",
  "submitter_group": "<submitter_group>"
}`
    payload := map[string]interface{}{}
    if err := json.Unmarshal([]byte(payloadJSON), &payload); err != nil {
        panic(err)
    }

    object := newWAPIObject("approvalworkflow", nil, payload)
    ref, err := conn.CreateObject(object)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-27-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-27-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/approvalworkflow", host);
    let payload: Value = serde_json::from_str(r#"{
  "approval_group": "<approval_group>",
  "submitter_group": "<submitter_group>"
}"#)?;

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .post(url)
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

### Update example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-28-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-28-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-28-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-28-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-28-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-28-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-28-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-28-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-28-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-28-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-28-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-28-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-28-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-28-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "approval_group": "<approval_group>",   "approval_notify_to": "<approval_notify_to>" }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-28-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-28-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "approval_group": "<approval_group>",   "approval_notify_to": "<approval_notify_to>" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-28-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-28-python-tab" data-language="python">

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
  "approval_group": "<approval_group>",
  "approval_notify_to": "<approval_notify_to>"
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-28-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-28-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "approval_group": "<approval_group>",
  "approval_notify_to": "<approval_notify_to>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-28-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-28-go-tab" data-language="go">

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
  "approval_group": "<approval_group>",
  "approval_notify_to": "<approval_notify_to>"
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
<div id="tabs-28-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-28-rust-tab" data-language="rust">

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
  "approval_group": "<approval_group>",
  "approval_notify_to": "<approval_notify_to>"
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
<button id="tabs-29-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-29-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-29-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-29-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-29-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-29-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-29-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-29-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-29-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-29-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-29-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-29-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-29-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-29-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-29-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-29-bash-tab" data-language="bash">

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
<div id="tabs-29-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-29-python-tab" data-language="python">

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
<div id="tabs-29-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-29-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-29-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-29-go-tab" data-language="go">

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
<div id="tabs-29-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-29-rust-tab" data-language="rust">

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

Successful collection GET requests return matching objects. Successful create, update, and delete operations commonly return an object reference string unless return-field options request an object.

```json
[
  {
    "_ref": "approvalworkflow/<object-reference>",
    "approval_group": "<approval_group>"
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
<tr class="row-even"><td><p>approval_group</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>approval_notify_to</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>approved_notify_to</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>approver_comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_approval_notify</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_approved_notify</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_failed_notify</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_notify_group</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_notify_user</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_rejected_notify</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_rescheduled_notify</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_succeeded_notify</p></td>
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
<tr class="row-odd"><td><p>failed_notify_to</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>rejected_notify_to</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>rescheduled_notify_to</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>submitter_comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>submitter_group</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>succeeded_notify_to</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ticket_number</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
