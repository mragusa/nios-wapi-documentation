---
layout: "layouts/object.njk"
title: "upgradestatus : The upgrade status object."
objectName: "upgradestatus"
objectTitle: "The upgrade status object"
description: "The Upgrade Status object is used to view the upgrade status of Infoblox Grid elements."
sourcePath: "objects/upgradestatus.html"
permalink: "/reference/objects/upgradestatus/index.html"
---

<span id="module-upgradestatus"></span><span id="upgradestatus-the-upgrade-status-object"></span>

<section id="note">
<h2>Note</h2>
<p>Parameter type is required for object searches.</p>
</section>

## Object reference

<p>References to upgradestatus are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the upgradestatus object reference has the
following components:</p>
<blockquote><ul>
<li><p>Name of the element of the Grid</p></li>
<li><p>Upgrade status of which was requested.</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>upgradestatus/Li51c2VyX3Byb2ZpbGUkMjI:Infoblox</p>
</dd>
</dl>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/upgradestatus` | Collection query. Returns matching objects; request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Modify (update)</p></li>
<li><p>Read by object reference</p></li>
<li><p>Global search (searches via <a href="#legacy-link">the search object</a>)</p></li>
<li><p>Scheduling</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

This object has no required create fields documented in the source reference, or creation is not supported.

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`allow_distribution`](#field-allow-distribution) | Bool. | Optional/conditional | Yes | No | No |
| [`allow_distribution_scheduling`](#field-allow-distribution-scheduling) | Bool. | Optional/conditional | Yes | No | No |
| [`allow_upgrade`](#field-allow-upgrade) | Bool. | Optional/conditional | Yes | No | No |
| [`allow_upgrade_cancel`](#field-allow-upgrade-cancel) | Bool. | Optional/conditional | Yes | No | No |
| [`allow_upgrade_pause`](#field-allow-upgrade-pause) | Bool. | Optional/conditional | Yes | No | No |
| [`allow_upgrade_resume`](#field-allow-upgrade-resume) | Bool. | Optional/conditional | Yes | No | No |
| [`allow_upgrade_scheduling`](#field-allow-upgrade-scheduling) | Bool. | Optional/conditional | Yes | No | No |
| [`allow_upgrade_test`](#field-allow-upgrade-test) | Bool. | Optional/conditional | Yes | No | No |
| [`allow_upload`](#field-allow-upload) | Bool. | Optional/conditional | Yes | No | No |
| [`alternate_version`](#field-alternate-version) | String. | Optional/conditional | Yes | No | No |
| [`comment`](#field-comment) | String. | Optional/conditional | Yes | No | No |
| [`current_version`](#field-current-version) | String. | Optional/conditional | Yes | No | No |
| [`current_version_summary`](#field-current-version-summary) | String. | Optional/conditional | Yes | No | No |
| [`distribution_schedule_active`](#field-distribution-schedule-active) | Bool. | Optional/conditional | Yes | No | No |
| [`distribution_schedule_time`](#field-distribution-schedule-time) | Timestamp. | Optional/conditional | Yes | No | No |
| [`distribution_state`](#field-distribution-state) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>COMPLETED</p></li> <li><p>NONE</p></li> <li><p>PROGRESSING</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | No |
| [`distribution_version`](#field-distribution-version) | String. | Optional/conditional | Yes | No | No |
| [`distribution_version_summary`](#field-distribution-version-summary) | String. | Optional/conditional | Yes | No | No |
| [`element_status`](#field-element-status) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>FAILED</p></li> <li><p>OFFLINE</p></li> <li><p>WARNING</p></li> <li><p>WORKING</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | No |
| [`grid_state`](#field-grid-state) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>DEFAULT</p></li> <li><p>DISTRIBUTING</p></li> <li><p>DISTRIBUTING_COMPLETE</p></li> <li><p>DISTRIBUTING_ENDED</p></li> <li><p>DISTRIBUTING_FAILED</p></li> <li><p>DISTRIBUTING_PAUSED</p></li> <li><p>DOWNGRADING_COMPLETE</p></li> <li><p>DOWNGRADING_FAILED</p></li> <li><p>NONE</p></li> <li><p>REVERTING</p></li> <li><p>REVERTING_COMPLETE</p></li> <li><p>REVERTING_FAILED</p></li> <li><p>TEST_UPGRADING</p></li> <li><p>UPGRADING</p></li> <li><p>UPGRADING_COMPLETE</p></li> <li><p>UPGRADING_FAILED</p></li> <li><p>UPGRADING_PAUSED</p></li> <li><p>UPLOADED</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | No |
| [`group_state`](#field-group-state) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>GROUP_DISTRIBUTING</p></li> <li><p>GROUP_DISTRIBUTING_COMPLETE</p></li> <li><p>GROUP_DISTRIBUTING_FAILED</p></li> <li><p>GROUP_DISTRIBUTING_WAITING</p></li> <li><p>GROUP_NONE</p></li> <li><p>GROUP_UPGRADING</p></li> <li><p>GROUP_UPGRADING_COMPLETE</p></li> <li><p>GROUP_UPGRADING_WAITING</p></li> <li><p>UPGRADE_STARTED</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | No |
| [`ha_status`](#field-ha-status) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>ACTIVE</p></li> <li><p>NOT_CONFIGURED</p></li> <li><p>PASSIVE</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | No |
| [`hotfixes`](#field-hotfixes) | A/An <a href="/reference/structs/#struct-hotfix">Upgrade process hotfix</a> struct array. | Optional/conditional | Yes | No | No |
| [`ipv4_address`](#field-ipv4-address) | String. | Optional/conditional | Yes | No | No |
| [`ipv6_address`](#field-ipv6-address) | String. | Optional/conditional | Yes | No | No |
| [`member`](#field-member) | String. | Optional/conditional | Yes | No | Yes |
| [`message`](#field-message) | String. | Optional/conditional | Yes | No | No |
| [`pnode_role`](#field-pnode-role) | String. | Optional/conditional | Yes | No | No |
| [`reverted`](#field-reverted) | Bool. | Optional/conditional | Yes | No | No |
| [`status_time`](#field-status-time) | Timestamp. | Optional/conditional | Yes | No | No |
| [`status_value`](#field-status-value) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>COMPLETED</p></li> <li><p>FAILURE</p></li> <li><p>NOT_CONNECTED</p></li> <li><p>NO_STATUS</p></li> <li><p>PROGRESSING</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | No |
| [`status_value_update_time`](#field-status-value-update-time) | Timestamp. | Optional/conditional | Yes | No | No |
| [`steps`](#field-steps) | A/An <a href="/reference/structs/#struct-upgradestep">Upgrade process step</a> struct array. | Optional/conditional | Yes | No | No |
| [`steps_completed`](#field-steps-completed) | Integer. | Optional/conditional | Yes | No | No |
| [`steps_total`](#field-steps-total) | Integer. | Optional/conditional | Yes | No | No |
| [`subelement_type`](#field-subelement-type) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>GROUP</p></li> <li><p>PNODE</p></li> <li><p>VNODE</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | Yes |
| [`subelements_completed`](#field-subelements-completed) | Integer. | Optional/conditional | Yes | No | No |
| [`subelements_status`](#field-subelements-status) | A/An <a href="/reference/objects/upgradestatus/#">upgradestatus</a> object array.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | Yes | No |
| [`subelements_total`](#field-subelements-total) | Integer. | Optional/conditional | Yes | No | No |
| [`type`](#field-type) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>GRID</p></li> <li><p>GROUP</p></li> <li><p>PNODE</p></li> <li><p>VNODE</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | Yes |
| [`upgrade_group`](#field-upgrade-group) | String. | Optional/conditional | Yes | No | Yes |
| [`upgrade_schedule_active`](#field-upgrade-schedule-active) | Bool. | Optional/conditional | Yes | No | No |
| [`upgrade_state`](#field-upgrade-state) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>NONE</p></li> <li><p>PROGRESSING</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | No |
| [`upgrade_test_status`](#field-upgrade-test-status) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>COMPLETED</p></li> <li><p>FAILED</p></li> <li><p>NONE</p></li> <li><p>PROGRESSING</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | No |
| [`upload_version`](#field-upload-version) | String. | Optional/conditional | Yes | No | No |
| [`upload_version_summary`](#field-upload-version-summary) | String. | Optional/conditional | Yes | No | No |

<section class="field-detail" aria-labelledby="field-allow-distribution">
<span id="allow-distribution"></span><span id="upgradestatus-allow-distribution"></span><span id="upgradestatus.allow_distribution"></span>

<h3 id="field-allow-distribution"><code>allow_distribution</code></h3>

<p>Determines if distribution is allowed for the Grid.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The allow_distribution cannot be updated.</p>
<p>allow_distribution cannot be written.</p></div>

#### allow_distribution examples

<div class="field-examples" data-field-example="field-allow-distribution">

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "allow_distribution": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-allow-distribution-scheduling">
<span id="allow-distribution-scheduling"></span><span id="upgradestatus-allow-distribution-scheduling"></span><span id="upgradestatus.allow_distribution_scheduling"></span>

<h3 id="field-allow-distribution-scheduling"><code>allow_distribution_scheduling</code></h3>

<p>Determines if distribution scheduling is allowed.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The allow_distribution_scheduling cannot be updated.</p>
<p>allow_distribution_scheduling cannot be written.</p></div>

#### allow_distribution_scheduling examples

<div class="field-examples" data-field-example="field-allow-distribution-scheduling">

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "allow_distribution_scheduling": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-allow-upgrade">
<span id="allow-upgrade"></span><span id="upgradestatus-allow-upgrade"></span><span id="upgradestatus.allow_upgrade"></span>

<h3 id="field-allow-upgrade"><code>allow_upgrade</code></h3>

<p>Determines if upgrade is allowed for the Grid.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The allow_upgrade cannot be updated.</p>
<p>allow_upgrade cannot be written.</p></div>

#### allow_upgrade examples

<div class="field-examples" data-field-example="field-allow-upgrade">

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "allow_upgrade": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-allow-upgrade-cancel">
<span id="allow-upgrade-cancel"></span><span id="upgradestatus-allow-upgrade-cancel"></span><span id="upgradestatus.allow_upgrade_cancel"></span>

<h3 id="field-allow-upgrade-cancel"><code>allow_upgrade_cancel</code></h3>

<p>Determines if the Grid is allowed to cancel an upgrade.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The allow_upgrade_cancel cannot be updated.</p>
<p>allow_upgrade_cancel cannot be written.</p></div>

#### allow_upgrade_cancel examples

<div class="field-examples" data-field-example="field-allow-upgrade-cancel">

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "allow_upgrade_cancel": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-allow-upgrade-pause">
<span id="allow-upgrade-pause"></span><span id="upgradestatus-allow-upgrade-pause"></span><span id="upgradestatus.allow_upgrade_pause"></span>

<h3 id="field-allow-upgrade-pause"><code>allow_upgrade_pause</code></h3>

<p>Determines if the Grid is allowed to pause an upgrade.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The allow_upgrade_pause cannot be updated.</p>
<p>allow_upgrade_pause cannot be written.</p></div>

#### allow_upgrade_pause examples

<div class="field-examples" data-field-example="field-allow-upgrade-pause">

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "allow_upgrade_pause": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-allow-upgrade-resume">
<span id="allow-upgrade-resume"></span><span id="upgradestatus-allow-upgrade-resume"></span><span id="upgradestatus.allow_upgrade_resume"></span>

<h3 id="field-allow-upgrade-resume"><code>allow_upgrade_resume</code></h3>

<p>Determines if the Grid is allowed to resume an upgrade.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The allow_upgrade_resume cannot be updated.</p>
<p>allow_upgrade_resume cannot be written.</p></div>

#### allow_upgrade_resume examples

<div class="field-examples" data-field-example="field-allow-upgrade-resume">

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "allow_upgrade_resume": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-allow-upgrade-scheduling">
<span id="allow-upgrade-scheduling"></span><span id="upgradestatus-allow-upgrade-scheduling"></span><span id="upgradestatus.allow_upgrade_scheduling"></span>

<h3 id="field-allow-upgrade-scheduling"><code>allow_upgrade_scheduling</code></h3>

<p>Determine if the Grid is allowed to schedule an upgrade.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The allow_upgrade_scheduling cannot be updated.</p>
<p>allow_upgrade_scheduling cannot be written.</p></div>

#### allow_upgrade_scheduling examples

<div class="field-examples" data-field-example="field-allow-upgrade-scheduling">

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "allow_upgrade_scheduling": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-allow-upgrade-test">
<span id="allow-upgrade-test"></span><span id="upgradestatus-allow-upgrade-test"></span><span id="upgradestatus.allow_upgrade_test"></span>

<h3 id="field-allow-upgrade-test"><code>allow_upgrade_test</code></h3>

<p>Determines if the Grid is allowed to test an upgrade.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The allow_upgrade_test cannot be updated.</p>
<p>allow_upgrade_test cannot be written.</p></div>

#### allow_upgrade_test examples

<div class="field-examples" data-field-example="field-allow-upgrade-test">

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "allow_upgrade_test": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-allow-upload">
<span id="allow-upload"></span><span id="upgradestatus-allow-upload"></span><span id="upgradestatus.allow_upload"></span>

<h3 id="field-allow-upload"><code>allow_upload</code></h3>

<p>Determine if the Grid is allowed to upload a build.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The allow_upload cannot be updated.</p>
<p>allow_upload cannot be written.</p></div>

#### allow_upload examples

<div class="field-examples" data-field-example="field-allow-upload">

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "allow_upload": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-alternate-version">
<span id="alternate-version"></span><span id="upgradestatus-alternate-version"></span><span id="upgradestatus.alternate_version"></span>

<h3 id="field-alternate-version"><code>alternate_version</code></h3>

<p>The alternative version.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The alternate_version is part of the base object.</p>
<p>The alternate_version cannot be updated.</p>
<p>alternate_version cannot be written.</p></div>

#### alternate_version examples

<div class="field-examples" data-field-example="field-alternate-version">

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "alternate_version": "<alternate_version>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="upgradestatus-comment"></span><span id="upgradestatus.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>Comment in readable format for an upgrade group a or virtual node.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The comment is part of the base object.</p>
<p>The comment cannot be updated.</p>
<p>comment cannot be written.</p></div>

#### comment examples

<div class="field-examples" data-field-example="field-comment">

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-current-version">
<span id="current-version"></span><span id="upgradestatus-current-version"></span><span id="upgradestatus.current_version"></span>

<h3 id="field-current-version"><code>current_version</code></h3>

<p>The current version.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The current_version is part of the base object.</p>
<p>The current_version cannot be updated.</p>
<p>current_version cannot be written.</p></div>

#### current_version examples

<div class="field-examples" data-field-example="field-current-version">

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "current_version": "<current_version>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-current-version-summary">
<span id="current-version-summary"></span><span id="upgradestatus-current-version-summary"></span><span id="upgradestatus.current_version_summary"></span>

<h3 id="field-current-version-summary"><code>current_version_summary</code></h3>

<p>Current version summary for the ‘type’ requested.
This field can be requested for the Grid, a certain group that
has virtual nodes as subelements, or for the overall group status.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The current_version_summary cannot be updated.</p>
<p>current_version_summary cannot be written.</p></div>

#### current_version_summary examples

<div class="field-examples" data-field-example="field-current-version-summary">

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "current_version_summary": "<current_version_summary>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-distribution-schedule-active">
<span id="distribution-schedule-active"></span><span id="upgradestatus-distribution-schedule-active"></span><span id="upgradestatus.distribution_schedule_active"></span>

<h3 id="field-distribution-schedule-active"><code>distribution_schedule_active</code></h3>

<p>Determines if the distribution schedule is active for the Grid.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The distribution_schedule_active cannot be updated.</p>
<p>distribution_schedule_active cannot be written.</p></div>

#### distribution_schedule_active examples

<div class="field-examples" data-field-example="field-distribution-schedule-active">

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "distribution_schedule_active": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-distribution-schedule-time">
<span id="distribution-schedule-time"></span><span id="upgradestatus-distribution-schedule-time"></span><span id="upgradestatus.distribution_schedule_time"></span>

<h3 id="field-distribution-schedule-time"><code>distribution_schedule_time</code></h3>

<p>The Grid master distribution schedule time.</p>

| Attribute | Value |
|---|---|
| Type | Timestamp. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The distribution_schedule_time cannot be updated.</p>
<p>distribution_schedule_time cannot be written.</p></div>

#### distribution_schedule_time examples

<div class="field-examples" data-field-example="field-distribution-schedule-time">

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "distribution_schedule_time": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-distribution-state">
<span id="distribution-state"></span><span id="upgradestatus-distribution-state"></span><span id="upgradestatus.distribution_state"></span>

<h3 id="field-distribution-state"><code>distribution_state</code></h3>

<p>The current state of distribution process.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>COMPLETED</p></li> <li><p>NONE</p></li> <li><p>PROGRESSING</p></li> </ul> </dd> </dl> |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The distribution_state cannot be updated.</p>
<p>distribution_state cannot be written.</p></div>

#### distribution_state examples

<div class="field-examples" data-field-example="field-distribution-state">

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "distribution_state": "<distribution_state>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-distribution-version">
<span id="distribution-version"></span><span id="upgradestatus-distribution-version"></span><span id="upgradestatus.distribution_version"></span>

<h3 id="field-distribution-version"><code>distribution_version</code></h3>

<p>The version that is distributed.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The distribution_version is part of the base object.</p>
<p>The distribution_version cannot be updated.</p>
<p>distribution_version cannot be written.</p></div>

#### distribution_version examples

<div class="field-examples" data-field-example="field-distribution-version">

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "distribution_version": "<distribution_version>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-distribution-version-summary">
<span id="distribution-version-summary"></span><span id="upgradestatus-distribution-version-summary"></span><span id="upgradestatus.distribution_version_summary"></span>

<h3 id="field-distribution-version-summary"><code>distribution_version_summary</code></h3>

<p>Distribution version summary for the ‘type’ requested.
This field can be requested for the Grid, a certain group that
has virtual nodes as subelements, or for the overall group status.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The distribution_version_summary cannot be updated.</p>
<p>distribution_version_summary cannot be written.</p></div>

#### distribution_version_summary examples

<div class="field-examples" data-field-example="field-distribution-version-summary">

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "distribution_version_summary": "<distribution_version_summary>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-element-status">
<span id="element-status"></span><span id="upgradestatus-element-status"></span><span id="upgradestatus.element_status"></span>

<h3 id="field-element-status"><code>element_status</code></h3>

<p>The status of a certain element with regards to the type requested.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>FAILED</p></li> <li><p>OFFLINE</p></li> <li><p>WARNING</p></li> <li><p>WORKING</p></li> </ul> </dd> </dl> |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The element_status is part of the base object.</p>
<p>The element_status cannot be updated.</p>
<p>element_status cannot be written.</p></div>

#### element_status examples

<div class="field-examples" data-field-example="field-element-status">

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "element_status": "<element_status>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-grid-state">
<span id="grid-state"></span><span id="upgradestatus-grid-state"></span><span id="upgradestatus.grid_state"></span>

<h3 id="field-grid-state"><code>grid_state</code></h3>

<p>The state of the Grid.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>DEFAULT</p></li> <li><p>DISTRIBUTING</p></li> <li><p>DISTRIBUTING_COMPLETE</p></li> <li><p>DISTRIBUTING_ENDED</p></li> <li><p>DISTRIBUTING_FAILED</p></li> <li><p>DISTRIBUTING_PAUSED</p></li> <li><p>DOWNGRADING_COMPLETE</p></li> <li><p>DOWNGRADING_FAILED</p></li> <li><p>NONE</p></li> <li><p>REVERTING</p></li> <li><p>REVERTING_COMPLETE</p></li> <li><p>REVERTING_FAILED</p></li> <li><p>TEST_UPGRADING</p></li> <li><p>UPGRADING</p></li> <li><p>UPGRADING_COMPLETE</p></li> <li><p>UPGRADING_FAILED</p></li> <li><p>UPGRADING_PAUSED</p></li> <li><p>UPLOADED</p></li> </ul> </dd> </dl> |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The grid_state is part of the base object.</p>
<p>The grid_state cannot be updated.</p>
<p>grid_state cannot be written.</p></div>

#### grid_state examples

<div class="field-examples" data-field-example="field-grid-state">

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "grid_state": "<grid_state>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-group-state">
<span id="group-state"></span><span id="upgradestatus-group-state"></span><span id="upgradestatus.group_state"></span>

<h3 id="field-group-state"><code>group_state</code></h3>

<p>The state of a group.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>GROUP_DISTRIBUTING</p></li> <li><p>GROUP_DISTRIBUTING_COMPLETE</p></li> <li><p>GROUP_DISTRIBUTING_FAILED</p></li> <li><p>GROUP_DISTRIBUTING_WAITING</p></li> <li><p>GROUP_NONE</p></li> <li><p>GROUP_UPGRADING</p></li> <li><p>GROUP_UPGRADING_COMPLETE</p></li> <li><p>GROUP_UPGRADING_WAITING</p></li> <li><p>UPGRADE_STARTED</p></li> </ul> </dd> </dl> |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The group_state is part of the base object.</p>
<p>The group_state cannot be updated.</p>
<p>group_state cannot be written.</p></div>

#### group_state examples

<div class="field-examples" data-field-example="field-group-state">

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "group_state": "<group_state>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ha-status">
<span id="ha-status"></span><span id="upgradestatus-ha-status"></span><span id="upgradestatus.ha_status"></span>

<h3 id="field-ha-status"><code>ha_status</code></h3>

<p>Status of the HA pair.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>ACTIVE</p></li> <li><p>NOT_CONFIGURED</p></li> <li><p>PASSIVE</p></li> </ul> </dd> </dl> |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The ha_status is part of the base object.</p>
<p>The ha_status cannot be updated.</p>
<p>ha_status cannot be written.</p></div>

#### ha_status examples

<div class="field-examples" data-field-example="field-ha-status">

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "ha_status": "<ha_status>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-hotfixes">
<span id="hotfixes"></span><span id="upgradestatus-hotfixes"></span><span id="upgradestatus.hotfixes"></span>

<h3 id="field-hotfixes"><code>hotfixes</code></h3>

<p>The list of hotfixes.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-hotfix">Upgrade process hotfix</a> struct array. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The hotfixes is part of the base object.</p>
<p>The hotfixes cannot be updated.</p>
<p>hotfixes cannot be written.</p></div>

#### hotfixes examples

<div class="field-examples" data-field-example="field-hotfixes">

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "hotfixes": ["<hotfixes>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv4-address">
<span id="ipv4-address"></span><span id="upgradestatus-ipv4-address"></span><span id="upgradestatus.ipv4_address"></span>

<h3 id="field-ipv4-address"><code>ipv4_address</code></h3>

<p>The <a href="/reference/glossary/#glossary-ipv4addr">IPv4 Address</a> of virtual node or physical one.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The ipv4_address is part of the base object.</p>
<p>The ipv4_address cannot be updated.</p>
<p>ipv4_address cannot be written.</p></div>

#### ipv4_address examples

<div class="field-examples" data-field-example="field-ipv4-address">

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "ipv4_address": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-address">
<span id="ipv6-address"></span><span id="upgradestatus-ipv6-address"></span><span id="upgradestatus.ipv6_address"></span>

<h3 id="field-ipv6-address"><code>ipv6_address</code></h3>

<p>The <a href="/reference/glossary/#glossary-ipv6addr">IPv6 Address</a> of virtual node or physical one.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The ipv6_address is part of the base object.</p>
<p>The ipv6_address cannot be updated.</p>
<p>ipv6_address cannot be written.</p></div>

#### ipv6_address examples

<div class="field-examples" data-field-example="field-ipv6-address">

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "ipv6_address": "2001:db8::10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-member">
<span id="member"></span><span id="upgradestatus-member"></span><span id="upgradestatus.member"></span>

<h3 id="field-member"><code>member</code></h3>

<p>Member that participates in the upgrade process.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The member is part of the base object.</p>
<p>The member cannot be updated.</p>
<p>member cannot be written.</p></div>

#### member examples

<div class="field-examples" data-field-example="field-member">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/upgradestatus?member=%3Cmember%3E
```

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "member": "<member>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-message">
<span id="message"></span><span id="upgradestatus-message"></span><span id="upgradestatus.message"></span>

<h3 id="field-message"><code>message</code></h3>

<p>The Grid message.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The message is part of the base object.</p>
<p>The message cannot be updated.</p>
<p>message cannot be written.</p></div>

#### message examples

<div class="field-examples" data-field-example="field-message">

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "message": "<message>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-pnode-role">
<span id="pnode-role"></span><span id="upgradestatus-pnode-role"></span><span id="upgradestatus.pnode_role"></span>

<h3 id="field-pnode-role"><code>pnode_role</code></h3>

<p>Status of the physical node in the HA pair.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The pnode_role is part of the base object.</p>
<p>The pnode_role cannot be updated.</p>
<p>pnode_role cannot be written.</p></div>

#### pnode_role examples

<div class="field-examples" data-field-example="field-pnode-role">

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "pnode_role": "<pnode_role>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-reverted">
<span id="reverted"></span><span id="upgradestatus-reverted"></span><span id="upgradestatus.reverted"></span>

<h3 id="field-reverted"><code>reverted</code></h3>

<p>Determines if the upgrade process is reverted.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The reverted is part of the base object.</p>
<p>The reverted cannot be updated.</p>
<p>reverted cannot be written.</p></div>

#### reverted examples

<div class="field-examples" data-field-example="field-reverted">

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "reverted": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-status-time">
<span id="status-time"></span><span id="upgradestatus-status-time"></span><span id="upgradestatus.status_time"></span>

<h3 id="field-status-time"><code>status_time</code></h3>

<p>The status time.</p>

| Attribute | Value |
|---|---|
| Type | Timestamp. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The status_time cannot be updated.</p>
<p>status_time cannot be written.</p></div>

#### status_time examples

<div class="field-examples" data-field-example="field-status-time">

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "status_time": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-status-value">
<span id="status-value"></span><span id="upgradestatus-status-value"></span><span id="upgradestatus.status_value"></span>

<h3 id="field-status-value"><code>status_value</code></h3>

<p>Status of a certain group, virtual node or physical node.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>COMPLETED</p></li> <li><p>FAILURE</p></li> <li><p>NOT_CONNECTED</p></li> <li><p>NO_STATUS</p></li> <li><p>PROGRESSING</p></li> </ul> </dd> </dl> |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The status_value is part of the base object.</p>
<p>The status_value cannot be updated.</p>
<p>status_value cannot be written.</p></div>

#### status_value examples

<div class="field-examples" data-field-example="field-status-value">

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "status_value": "<status_value>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-status-value-update-time">
<span id="status-value-update-time"></span><span id="upgradestatus-status-value-update-time"></span><span id="upgradestatus.status_value_update_time"></span>

<h3 id="field-status-value-update-time"><code>status_value_update_time</code></h3>

<p>Timestamp of when the status was updated.</p>

| Attribute | Value |
|---|---|
| Type | Timestamp. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The status_value_update_time is part of the base object.</p>
<p>The status_value_update_time cannot be updated.</p>
<p>status_value_update_time cannot be written.</p></div>

#### status_value_update_time examples

<div class="field-examples" data-field-example="field-status-value-update-time">

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "status_value_update_time": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-steps">
<span id="steps"></span><span id="upgradestatus-steps"></span><span id="upgradestatus.steps"></span>

<h3 id="field-steps"><code>steps</code></h3>

<p>The list of upgrade process steps.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-upgradestep">Upgrade process step</a> struct array. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The steps is part of the base object.</p>
<p>The steps cannot be updated.</p>
<p>steps cannot be written.</p></div>

#### steps examples

<div class="field-examples" data-field-example="field-steps">

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "steps": ["<steps>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-steps-completed">
<span id="steps-completed"></span><span id="upgradestatus-steps-completed"></span><span id="upgradestatus.steps_completed"></span>

<h3 id="field-steps-completed"><code>steps_completed</code></h3>

<p>The number of steps done.</p>

| Attribute | Value |
|---|---|
| Type | Integer. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The steps_completed is part of the base object.</p>
<p>The steps_completed cannot be updated.</p>
<p>steps_completed cannot be written.</p></div>

#### steps_completed examples

<div class="field-examples" data-field-example="field-steps-completed">

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "steps_completed": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-steps-total">
<span id="steps-total"></span><span id="upgradestatus-steps-total"></span><span id="upgradestatus.steps_total"></span>

<h3 id="field-steps-total"><code>steps_total</code></h3>

<p>Total number steps in the upgrade process.</p>

| Attribute | Value |
|---|---|
| Type | Integer. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The steps_total is part of the base object.</p>
<p>The steps_total cannot be updated.</p>
<p>steps_total cannot be written.</p></div>

#### steps_total examples

<div class="field-examples" data-field-example="field-steps-total">

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "steps_total": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-subelement-type">
<span id="subelement-type"></span><span id="upgradestatus-subelement-type"></span><span id="upgradestatus.subelement_type"></span>

<h3 id="field-subelement-type"><code>subelement_type</code></h3>

<p>The type of subelements to be requested. If ‘type’ is ‘GROUP’, or
‘VNODE’, then ‘upgrade_group’ or ‘member’ should have proper values for
an operation to return data specific for the values passed.
Otherwise, overall data is returned for every group or physical node.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>GROUP</p></li> <li><p>PNODE</p></li> <li><p>VNODE</p></li> </ul> </dd> </dl> |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The subelement_type cannot be updated.</p>
<p>subelement_type cannot be written.</p></div>

#### subelement_type examples

<div class="field-examples" data-field-example="field-subelement-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/upgradestatus?subelement_type=%3Csubelement_type%3E
```

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "subelement_type": "<subelement_type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-subelements-completed">
<span id="subelements-completed"></span><span id="upgradestatus-subelements-completed"></span><span id="upgradestatus.subelements_completed"></span>

<h3 id="field-subelements-completed"><code>subelements_completed</code></h3>

<p>Number of subelements that have accomplished an upgrade.</p>

| Attribute | Value |
|---|---|
| Type | Integer. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The subelements_completed cannot be updated.</p>
<p>subelements_completed cannot be written.</p></div>

#### subelements_completed examples

<div class="field-examples" data-field-example="field-subelements-completed">

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "subelements_completed": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-subelements-status">
<span id="subelements-status"></span><span id="upgradestatus-subelements-status"></span><span id="upgradestatus.subelements_status"></span>

<h3 id="field-subelements-status"><code>subelements_status</code></h3>

<p>The upgrade process information of subelements.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/objects/upgradestatus/#">upgradestatus</a> object array.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### subelements_status examples

<div class="field-examples" data-field-example="field-subelements-status">

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "subelements_status": ["<subelements_status>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-subelements-total">
<span id="subelements-total"></span><span id="upgradestatus-subelements-total"></span><span id="upgradestatus.subelements_total"></span>

<h3 id="field-subelements-total"><code>subelements_total</code></h3>

<p>Number of subelements number in a certain group, virtual node,
or the Grid.</p>

| Attribute | Value |
|---|---|
| Type | Integer. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The subelements_total cannot be updated.</p>
<p>subelements_total cannot be written.</p></div>

#### subelements_total examples

<div class="field-examples" data-field-example="field-subelements-total">

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "subelements_total": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-type">
<span id="type"></span><span id="upgradestatus-type"></span><span id="upgradestatus.type"></span>

<h3 id="field-type"><code>type</code></h3>

<p>The type of upper level elements to be requested.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>GRID</p></li> <li><p>GROUP</p></li> <li><p>PNODE</p></li> <li><p>VNODE</p></li> </ul> </dd> </dl> |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The type is part of the base object.</p>
<p>The type cannot be updated.</p>
<p>type cannot be written.</p></div>

#### type examples

<div class="field-examples" data-field-example="field-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/upgradestatus?type=%3Ctype%3E
```

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "type": "<type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-upgrade-group">
<span id="upgrade-group"></span><span id="upgradestatus-upgrade-group"></span><span id="upgradestatus.upgrade_group"></span>

<h3 id="field-upgrade-group"><code>upgrade_group</code></h3>

<p>Upgrade group that participates in the upgrade process.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The upgrade_group is part of the base object.</p>
<p>The upgrade_group cannot be updated.</p>
<p>upgrade_group cannot be written.</p></div>

#### upgrade_group examples

<div class="field-examples" data-field-example="field-upgrade-group">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/upgradestatus?upgrade_group=%3Cupgrade_group%3E
```

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "upgrade_group": "<upgrade_group>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-upgrade-schedule-active">
<span id="upgrade-schedule-active"></span><span id="upgradestatus-upgrade-schedule-active"></span><span id="upgradestatus.upgrade_schedule_active"></span>

<h3 id="field-upgrade-schedule-active"><code>upgrade_schedule_active</code></h3>

<p>Determines if the upgrade schedule is active.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The upgrade_schedule_active cannot be updated.</p>
<p>upgrade_schedule_active cannot be written.</p></div>

#### upgrade_schedule_active examples

<div class="field-examples" data-field-example="field-upgrade-schedule-active">

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "upgrade_schedule_active": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-upgrade-state">
<span id="upgrade-state"></span><span id="upgradestatus-upgrade-state"></span><span id="upgradestatus.upgrade_state"></span>

<h3 id="field-upgrade-state"><code>upgrade_state</code></h3>

<p>The upgrade state of the Grid.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>NONE</p></li> <li><p>PROGRESSING</p></li> </ul> </dd> </dl> |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The upgrade_state is part of the base object.</p>
<p>The upgrade_state cannot be updated.</p>
<p>upgrade_state cannot be written.</p></div>

#### upgrade_state examples

<div class="field-examples" data-field-example="field-upgrade-state">

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "upgrade_state": "<upgrade_state>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-upgrade-test-status">
<span id="upgrade-test-status"></span><span id="upgradestatus-upgrade-test-status"></span><span id="upgradestatus.upgrade_test_status"></span>

<h3 id="field-upgrade-test-status"><code>upgrade_test_status</code></h3>

<p>The upgrade test status of the Grid.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>COMPLETED</p></li> <li><p>FAILED</p></li> <li><p>NONE</p></li> <li><p>PROGRESSING</p></li> </ul> </dd> </dl> |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The upgrade_test_status is part of the base object.</p>
<p>The upgrade_test_status cannot be updated.</p>
<p>upgrade_test_status cannot be written.</p></div>

#### upgrade_test_status examples

<div class="field-examples" data-field-example="field-upgrade-test-status">

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "upgrade_test_status": "<upgrade_test_status>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-upload-version">
<span id="upload-version"></span><span id="upgradestatus-upload-version"></span><span id="upgradestatus.upload_version"></span>

<h3 id="field-upload-version"><code>upload_version</code></h3>

<p>The version that is uploaded.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The upload_version is part of the base object.</p>
<p>The upload_version cannot be updated.</p>
<p>upload_version cannot be written.</p></div>

#### upload_version examples

<div class="field-examples" data-field-example="field-upload-version">

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "upload_version": "<upload_version>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-upload-version-summary">
<span id="upload-version-summary"></span><span id="upgradestatus-upload-version-summary"></span><span id="upgradestatus.upload_version_summary"></span>

<h3 id="field-upload-version-summary"><code>upload_version_summary</code></h3>

<p>Upload version summary for the ‘type’ requested.
This field can be requested for the Grid, a certain group that
has virtual nodes as subelements, or overall group status.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The upload_version_summary cannot be updated.</p>
<p>upload_version_summary cannot be written.</p></div>

#### upload_version_summary examples

<div class="field-examples" data-field-example="field-upload-version-summary">

Response field example:

```json
{
  "_ref": "upgradestatus/<object-reference>",
  "upload_version_summary": "<upload_version_summary>"
}
```

</div>

</section>

## Examples

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-795-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-795-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-795-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-795-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-795-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-795-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-795-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-795-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-795-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-795-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-795-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-795-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-795-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-795-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/upgradestatus?_return_fields=alternate_version%2Ccomment%2Ccurrent_version%2Cdistribution_version&_max_results=25"
```

</div>
<div id="tabs-795-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-795-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/upgradestatus?_return_fields=alternate_version%2Ccomment%2Ccurrent_version%2Cdistribution_version&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-795-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-795-python-tab" data-language="python">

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
    "upgradestatus",
    params={"_return_fields": "alternate_version,comment,current_version,distribution_version", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-795-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-795-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/upgradestatus?_return_fields=alternate_version%2Ccomment%2Ccurrent_version%2Cdistribution_version&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-795-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-795-go-tab" data-language="go">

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

    object := newWAPIObject("upgradestatus", []string{"alternate_version", "comment", "current_version", "distribution_version"}, nil)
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
<div id="tabs-795-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-795-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/upgradestatus", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "alternate_version,comment,current_version,distribution_version"), ("_max_results", "25")])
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

This object is documented as not supporting create operations in the current WAPI reference.

### Update example

This object is documented as not supporting update operations in the current WAPI reference.

### Delete example

This object is documented as not supporting delete operations in the current WAPI reference.



## Usage guidance

### Success response

Successful collection GET requests return matching objects. Successful create, update, and delete operations commonly return an object reference string unless return-field options request an object.

```json
[
  {
    "_ref": "upgradestatus/<object-reference>",
    "allow_distribution": true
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

The legacy reference does not support standard object-reference read, update, or delete operations for this object. Use the documented collection query, search-only, or request-body behavior instead.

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
<tr class="row-even"><td><p>allow_distribution</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>allow_distribution_scheduling</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>allow_upgrade</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>allow_upgrade_cancel</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>allow_upgrade_pause</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>allow_upgrade_resume</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>allow_upgrade_scheduling</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>allow_upgrade_test</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>allow_upload</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>alternate_version</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>current_version</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>current_version_summary</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>distribution_schedule_active</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>distribution_schedule_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>distribution_state</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>distribution_version</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>distribution_version_summary</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>element_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>grid_state</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>group_state</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ha_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>hotfixes</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv4_address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>member</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>message</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>pnode_role</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>reverted</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>status_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>status_value</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>status_value_update_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>steps</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>steps_completed</p></td>
<td><p>Integer</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>steps_total</p></td>
<td><p>Integer</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>subelement_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>subelements_completed</p></td>
<td><p>Integer</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>subelements_status</p></td>
<td><p>[obj]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>subelements_total</p></td>
<td><p>Integer</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>upgrade_group</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>upgrade_schedule_active</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>upgrade_state</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>upgrade_test_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>upload_version</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>upload_version_summary</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
