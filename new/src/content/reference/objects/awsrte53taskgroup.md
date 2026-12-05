---
layout: "layouts/object.njk"
title: "awsrte53taskgroup : AWS Route53 task group object."
objectName: "awsrte53taskgroup"
objectTitle: "AWS Route53 task group object"
description: "An AWS Route53 task group is a collection of one or more tasks allowing you to specify various zone filters to retrieve DNS zone data from AWS Route53 service using specified AWS user credentials. Grouping these tasks together helps organize related groups of sync data, enable/disable these and manage the grid member these run on."
sourcePath: "objects/awsrte53taskgroup.html"
permalink: "/reference/objects/awsrte53taskgroup/index.html"
---

<span id="module-awsrte53taskgroup"></span><span id="awsrte53taskgroup-aws-route53-task-group-object"></span>

## Object reference

<p>References to awsrte53taskgroup are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the name server group object reference has the
following components:</p>
<blockquote><ul>
<li><p>Name of the AWS Route53 task group</p></li>
</ul>
</blockquote>
<p>Example: awsrte53taskgroup/ZG5zLmJpbmRfY25h:extdatagroup</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/awsrte53taskgroup` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/awsrte53taskgroup` | Create operation against the object collection. Request body contains writable fields. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |
| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are omitted from this table.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Scheduling</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

- `aws_account_ids_file_token`
- `consolidated_view`
- `grid_member`
- `name`
- `network_view`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`account_id`](#field-account-id) | String. | Optional/conditional | Yes | No | Yes |
| [`accounts_list`](#field-accounts-list) | String. | Optional/conditional | Yes | No | Yes |
| [`aws_account_ids_file_token`](#field-aws-account-ids-file-token) | String. | Required | Yes | Yes | Yes |
| [`comment`](#field-comment) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`consolidate_zones`](#field-consolidate-zones) | Bool. | Optional/conditional | Yes | Yes | Yes |
| [`consolidated_view`](#field-consolidated-view) | String. Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`disabled`](#field-disabled) | Bool. | Optional/conditional | Yes | Yes | Yes |
| [`grid_member`](#field-grid-member) | String. | Required | Yes | Yes | Yes |
| [`multiple_accounts_sync_policy`](#field-multiple-accounts-sync-policy) | String. Valid values are: DISCOVER_CHILDREN NONE UPLOAD_CHILDREN | Optional/conditional | Yes | Yes | Yes |
| [`name`](#field-name) | String. Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`network_view`](#field-network-view) | String. Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`network_view_mapping_policy`](#field-network-view-mapping-policy) | String. Valid values are: AUTO_CREATE DIRECT | Optional/conditional | Yes | Yes | Yes |
| [`role_arn`](#field-role-arn) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`sync_child_accounts`](#field-sync-child-accounts) | Bool. | Optional/conditional | Yes | Yes | Yes |
| [`sync_status`](#field-sync-status) | String. Valid values are: ERROR NEW OK WARNING | Optional/conditional | Yes | No | Yes |
| [`task_list`](#field-task-list) | An <a href="/reference/structs/#struct-awsrte53task">AWS Route53 task</a> struct array. | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-account-id">
<span id="account-id"></span><span id="awsrte53taskgroup-account-id"></span><span id="awsrte53taskgroup.account_id"></span>

<h3 id="field-account-id"><code>account_id</code></h3>

<p>The AWS Account ID associated with this task group.</p>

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

<p>The account_id is part of the base object.</p>
<p>The account_id cannot be updated.</p>
<p>account_id cannot be written.</p></div>

#### account_id examples

<div class="field-examples" data-field-example="field-account-id">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/awsrte53taskgroup?account_id=%3Caccount_id%3E
```

Response field example:

```json
{
  "_ref": "awsrte53taskgroup/<object-reference>",
  "account_id": "<account_id>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-accounts-list">
<span id="accounts-list"></span><span id="awsrte53taskgroup-accounts-list"></span><span id="awsrte53taskgroup.accounts_list"></span>

<h3 id="field-accounts-list"><code>accounts_list</code></h3>

<p>The AWS Account IDs list associated with this task group.</p>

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

<p>The accounts_list cannot be updated.</p>
<p>accounts_list cannot be written.</p></div>

#### accounts_list examples

<div class="field-examples" data-field-example="field-accounts-list">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/awsrte53taskgroup?accounts_list=%3Caccounts_list%3E
```

Response field example:

```json
{
  "_ref": "awsrte53taskgroup/<object-reference>",
  "accounts_list": "<accounts_list>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-aws-account-ids-file-token">
<span id="aws-account-ids-file-token"></span><span id="awsrte53taskgroup-aws-account-ids-file-token"></span><span id="awsrte53taskgroup.aws_account_ids_file_token"></span>

<h3 id="field-aws-account-ids-file-token"><code>aws_account_ids_file_token</code></h3>

<p>The AWS account IDs file’s token.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The aws_account_ids_file_token is required if multiple_accounts_sync_policy is set to UPLOAD_CHILDREN</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### aws_account_ids_file_token examples

<div class="field-examples" data-field-example="field-aws-account-ids-file-token">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/awsrte53taskgroup?aws_account_ids_file_token=%3Caws_account_ids_file_token%3E
```

Request body example:

```json
{
  "aws_account_ids_file_token": "<aws_account_ids_file_token>"
}
```

Response field example:

```json
{
  "_ref": "awsrte53taskgroup/<object-reference>",
  "aws_account_ids_file_token": "<aws_account_ids_file_token>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="awsrte53taskgroup-comment"></span><span id="awsrte53taskgroup.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>Comment for the task group; maximum 256 characters.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The comment is part of the base object.</p></div>

#### comment examples

<div class="field-examples" data-field-example="field-comment">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/awsrte53taskgroup?comment=%3Ccomment%3E
```

Request body example:

```json
{
  "comment": "<comment>"
}
```

Response field example:

```json
{
  "_ref": "awsrte53taskgroup/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-consolidate-zones">
<span id="consolidate-zones"></span><span id="awsrte53taskgroup-consolidate-zones"></span><span id="awsrte53taskgroup.consolidate_zones"></span>

<h3 id="field-consolidate-zones"><code>consolidate_zones</code></h3>

<p>Indicates if all zones need to be saved into a single view.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The consolidate_zones cannot be updated.</p></div>

#### consolidate_zones examples

<div class="field-examples" data-field-example="field-consolidate-zones">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/awsrte53taskgroup?consolidate_zones=%3Cconsolidate_zones%3E
```

Request body example:

```json
{
  "consolidate_zones": true
}
```

Response field example:

```json
{
  "_ref": "awsrte53taskgroup/<object-reference>",
  "consolidate_zones": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-consolidated-view">
<span id="consolidated-view"></span><span id="awsrte53taskgroup-consolidated-view"></span><span id="awsrte53taskgroup.consolidated_view"></span>

<h3 id="field-consolidated-view"><code>consolidated_view</code></h3>

<p>The name of the DNS view for consolidating zones.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The consolidated view is required if consolidate_zones is set and network_view_mapping_policy is DIRECT</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The consolidated_view cannot be updated.</p></div>

#### consolidated_view examples

<div class="field-examples" data-field-example="field-consolidated-view">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/awsrte53taskgroup?consolidated_view=%3Cconsolidated_view%3E
```

Request body example:

```json
{
  "consolidated_view": "2026-01-01T00:00:00Z"
}
```

Response field example:

```json
{
  "_ref": "awsrte53taskgroup/<object-reference>",
  "consolidated_view": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disabled">
<span id="disabled"></span><span id="awsrte53taskgroup-disabled"></span><span id="awsrte53taskgroup.disabled"></span>

<h3 id="field-disabled"><code>disabled</code></h3>

<p>Indicates if the task group is enabled or disabled.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The disabled is part of the base object.</p></div>

#### disabled examples

<div class="field-examples" data-field-example="field-disabled">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/awsrte53taskgroup?disabled=%3Cdisabled%3E
```

Request body example:

```json
{
  "disabled": true
}
```

Response field example:

```json
{
  "_ref": "awsrte53taskgroup/<object-reference>",
  "disabled": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-grid-member">
<span id="grid-member"></span><span id="awsrte53taskgroup-grid-member"></span><span id="awsrte53taskgroup.grid_member"></span>

<h3 id="field-grid-member"><code>grid_member</code></h3>

<p>Member on which the tasks in this task group will be run.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### grid_member examples

<div class="field-examples" data-field-example="field-grid-member">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/awsrte53taskgroup?grid_member=%3Cgrid_member%3E
```

Request body example:

```json
{
  "grid_member": "<grid_member>"
}
```

Response field example:

```json
{
  "_ref": "awsrte53taskgroup/<object-reference>",
  "grid_member": "<grid_member>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-multiple-accounts-sync-policy">
<span id="multiple-accounts-sync-policy"></span><span id="awsrte53taskgroup-multiple-accounts-sync-policy"></span><span id="awsrte53taskgroup.multiple_accounts_sync_policy"></span>

<h3 id="field-multiple-accounts-sync-policy"><code>multiple_accounts_sync_policy</code></h3>

<p>Discover all child accounts or Upload child account ids to discover..</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: DISCOVER_CHILDREN NONE UPLOAD_CHILDREN |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | NONE |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>NONE</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### multiple_accounts_sync_policy examples

<div class="field-examples" data-field-example="field-multiple-accounts-sync-policy">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/awsrte53taskgroup?multiple_accounts_sync_policy=%3Cmultiple_accounts_sync_policy%3E
```

Request body example:

```json
{
  "multiple_accounts_sync_policy": "<multiple_accounts_sync_policy>"
}
```

Response field example:

```json
{
  "_ref": "awsrte53taskgroup/<object-reference>",
  "multiple_accounts_sync_policy": "<multiple_accounts_sync_policy>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="awsrte53taskgroup-name"></span><span id="awsrte53taskgroup.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The name of this AWS Route53 sync task group.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The name is part of the base object.</p></div>

#### name examples

<div class="field-examples" data-field-example="field-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/awsrte53taskgroup?name=%3Cname%3E
```

Request body example:

```json
{
  "name": "<name>"
}
```

Response field example:

```json
{
  "_ref": "awsrte53taskgroup/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-network-view">
<span id="network-view"></span><span id="awsrte53taskgroup-network-view"></span><span id="awsrte53taskgroup.network_view"></span>

<h3 id="field-network-view"><code>network_view</code></h3>

<p>The name of the tenant’s network view.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The network view required if network_view_mapping_policy is set to DIRECT</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The network_view cannot be updated.</p></div>

#### network_view examples

<div class="field-examples" data-field-example="field-network-view">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/awsrte53taskgroup?network_view=%3Cnetwork_view%3E
```

Request body example:

```json
{
  "network_view": "<network_view>"
}
```

Response field example:

```json
{
  "_ref": "awsrte53taskgroup/<object-reference>",
  "network_view": "<network_view>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-network-view-mapping-policy">
<span id="network-view-mapping-policy"></span><span id="awsrte53taskgroup-network-view-mapping-policy"></span><span id="awsrte53taskgroup.network_view_mapping_policy"></span>

<h3 id="field-network-view-mapping-policy"><code>network_view_mapping_policy</code></h3>

<p>The network view mapping policy.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: AUTO_CREATE DIRECT |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | AUTO_CREATE |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>AUTO_CREATE</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The network_view_mapping_policy cannot be updated.</p></div>

#### network_view_mapping_policy examples

<div class="field-examples" data-field-example="field-network-view-mapping-policy">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/awsrte53taskgroup?network_view_mapping_policy=%3Cnetwork_view_mapping_policy%3E
```

Request body example:

```json
{
  "network_view_mapping_policy": "<network_view_mapping_policy>"
}
```

Response field example:

```json
{
  "_ref": "awsrte53taskgroup/<object-reference>",
  "network_view_mapping_policy": "<network_view_mapping_policy>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-role-arn">
<span id="role-arn"></span><span id="awsrte53taskgroup-role-arn"></span><span id="awsrte53taskgroup.role_arn"></span>

<h3 id="field-role-arn"><code>role_arn</code></h3>

<p>Role ARN for syncing child accounts; maximum 128 characters.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>



#### role_arn examples

<div class="field-examples" data-field-example="field-role-arn">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/awsrte53taskgroup?role_arn=%3Crole_arn%3E
```

Request body example:

```json
{
  "role_arn": "<role_arn>"
}
```

Response field example:

```json
{
  "_ref": "awsrte53taskgroup/<object-reference>",
  "role_arn": "<role_arn>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-sync-child-accounts">
<span id="sync-child-accounts"></span><span id="awsrte53taskgroup-sync-child-accounts"></span><span id="awsrte53taskgroup.sync_child_accounts"></span>

<h3 id="field-sync-child-accounts"><code>sync_child_accounts</code></h3>

<p>Synchronizing child accounts is enabled or disabled.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The sync_child_accounts is part of the base object.</p></div>

#### sync_child_accounts examples

<div class="field-examples" data-field-example="field-sync-child-accounts">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/awsrte53taskgroup?sync_child_accounts=%3Csync_child_accounts%3E
```

Request body example:

```json
{
  "sync_child_accounts": true
}
```

Response field example:

```json
{
  "_ref": "awsrte53taskgroup/<object-reference>",
  "sync_child_accounts": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-sync-status">
<span id="sync-status"></span><span id="awsrte53taskgroup-sync-status"></span><span id="awsrte53taskgroup.sync_status"></span>

<h3 id="field-sync-status"><code>sync_status</code></h3>

<p>Indicate the overall sync status of this task group.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: ERROR NEW OK WARNING |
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

<p>The sync_status is part of the base object.</p>
<p>The sync_status cannot be updated.</p>
<p>sync_status cannot be written.</p></div>

#### sync_status examples

<div class="field-examples" data-field-example="field-sync-status">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/awsrte53taskgroup?sync_status=%3Csync_status%3E
```

Response field example:

```json
{
  "_ref": "awsrte53taskgroup/<object-reference>",
  "sync_status": "<sync_status>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-task-list">
<span id="task-list"></span><span id="awsrte53taskgroup-task-list"></span><span id="awsrte53taskgroup.task_list"></span>

<h3 id="field-task-list"><code>task_list</code></h3>

<p>List of AWS Route53 tasks in this group.</p>

| Attribute | Value |
|---|---|
| Type | An <a href="/reference/structs/#struct-awsrte53task">AWS Route53 task</a> struct array. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### task_list examples

<div class="field-examples" data-field-example="field-task-list">

Request body example:

```json
{
  "task_list": ["<task_list>"]
}
```

Response field example:

```json
{
  "_ref": "awsrte53taskgroup/<object-reference>",
  "task_list": ["<task_list>"]
}
```

</div>

</section>

<div class="callout info"><strong>Function calls:</strong> Call object functions with <code>POST</code> and the method-specific <code>_function</code> option. Supply documented input fields either as query arguments or in the request body, but not both. See the <a href="/getting-started/methods/#function-calls">function-call method guide</a> for the general request pattern; the function sections below remain the authoritative source for object-specific inputs, outputs, and restrictions.</div>

<section id="function-calls">
<h2>Function Calls</h2>
<section id="task-control">
<a id="awsrte53taskgroup-task-control"></a><h3>task_control</h3>
<p>This function performs action on a task. Current support is for
RUN action.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>action</strong> ( String. Valid values are: “RUN” ). This parameter is mandatory.
The task control action to perform. Currently only
start is supported.</p>
<p><strong>cloud_dns_server_type</strong> ( String. Valid values are: “AWS”, “Azure” ). This parameter is mandatory.
This field containes the name of the cloud provider.</p>
<p><strong>task_name</strong> ( String. ). This parameter is mandatory.
This field containes the name of the task to perform
this action on.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-32-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-32-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-32-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-32-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-32-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-32-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-32-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-32-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-32-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-32-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-32-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-32-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-32-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-32-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/awsrte53taskgroup?_return_fields=account_id%2Ccomment%2Cdisabled%2Cname&_max_results=25"
```

</div>
<div id="tabs-32-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-32-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/awsrte53taskgroup?_return_fields=account_id%2Ccomment%2Cdisabled%2Cname&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-32-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-32-python-tab" data-language="python">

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
    "awsrte53taskgroup",
    params={"_return_fields": "account_id,comment,disabled,name", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-32-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-32-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/awsrte53taskgroup?_return_fields=account_id%2Ccomment%2Cdisabled%2Cname&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-32-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-32-go-tab" data-language="go">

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

    object := newWAPIObject("awsrte53taskgroup", []string{"account_id", "comment", "disabled", "name"}, nil)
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
<div id="tabs-32-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-32-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/awsrte53taskgroup", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "account_id,comment,disabled,name"), ("_max_results", "25")])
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

The Search section for `comment` documents regex support. The pattern `^(example1|example2)$` selects either complete value, not a literal list: replace these illustrative values with appropriate data. Matches depend on actual Grid data and may be empty.

Read-only GET URL template (replace the host; the WAPI version matches the legacy capability evidence):

```text
https://GRID_HOST/wapi/v2.13.7/awsrte53taskgroup?comment%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

### Create example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-33-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-33-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-33-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-33-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-33-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-33-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-33-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-33-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-33-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-33-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-33-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-33-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-33-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-33-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "aws_account_ids_file_token": "<aws_account_ids_file_token>",   "consolidated_view": "<consolidated_view>",   "grid_member": "<grid_member>",   "name": "<name>",   "network_view": "<network_view>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/awsrte53taskgroup"
```

</div>
<div id="tabs-33-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-33-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "aws_account_ids_file_token": "<aws_account_ids_file_token>",   "consolidated_view": "<consolidated_view>",   "grid_member": "<grid_member>",   "name": "<name>",   "network_view": "<network_view>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/awsrte53taskgroup"
```

</div>
<div id="tabs-33-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-33-python-tab" data-language="python">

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
  "aws_account_ids_file_token": "<aws_account_ids_file_token>",
  "consolidated_view": "<consolidated_view>",
  "grid_member": "<grid_member>",
  "name": "<name>",
  "network_view": "<network_view>"
}

# Create operations target the object collection endpoint.
response = wapi.post("awsrte53taskgroup", json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-33-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-33-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "aws_account_ids_file_token": "<aws_account_ids_file_token>",
  "consolidated_view": "<consolidated_view>",
  "grid_member": "<grid_member>",
  "name": "<name>",
  "network_view": "<network_view>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/awsrte53taskgroup"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-33-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-33-go-tab" data-language="go">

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
  "aws_account_ids_file_token": "<aws_account_ids_file_token>",
  "consolidated_view": "<consolidated_view>",
  "grid_member": "<grid_member>",
  "name": "<name>",
  "network_view": "<network_view>"
}`
    payload := map[string]interface{}{}
    if err := json.Unmarshal([]byte(payloadJSON), &payload); err != nil {
        panic(err)
    }

    object := newWAPIObject("awsrte53taskgroup", nil, payload)
    ref, err := conn.CreateObject(object)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-33-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-33-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/awsrte53taskgroup", host);
    let payload: Value = serde_json::from_str(r#"{
  "aws_account_ids_file_token": "<aws_account_ids_file_token>",
  "consolidated_view": "<consolidated_view>",
  "grid_member": "<grid_member>",
  "name": "<name>",
  "network_view": "<network_view>"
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
<button id="tabs-34-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-34-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-34-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-34-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-34-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-34-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-34-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-34-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-34-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-34-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-34-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-34-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-34-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-34-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "aws_account_ids_file_token": "<aws_account_ids_file_token>",   "comment": "<comment>" }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-34-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-34-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "aws_account_ids_file_token": "<aws_account_ids_file_token>",   "comment": "<comment>" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-34-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-34-python-tab" data-language="python">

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
  "aws_account_ids_file_token": "<aws_account_ids_file_token>",
  "comment": "<comment>"
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-34-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-34-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "aws_account_ids_file_token": "<aws_account_ids_file_token>",
  "comment": "<comment>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-34-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-34-go-tab" data-language="go">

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
  "aws_account_ids_file_token": "<aws_account_ids_file_token>",
  "comment": "<comment>"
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
<div id="tabs-34-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-34-rust-tab" data-language="rust">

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
  "aws_account_ids_file_token": "<aws_account_ids_file_token>",
  "comment": "<comment>"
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
<button id="tabs-35-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-35-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-35-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-35-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-35-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-35-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-35-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-35-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-35-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-35-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-35-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-35-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-35-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-35-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-35-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-35-bash-tab" data-language="bash">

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
<div id="tabs-35-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-35-python-tab" data-language="python">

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
<div id="tabs-35-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-35-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-35-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-35-go-tab" data-language="go">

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
<div id="tabs-35-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-35-rust-tab" data-language="rust">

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

Successful collection GET requests return matching objects. Successful create operations commonly return an object reference string unless return-field options request an object. Successful update operations commonly return an object reference string unless return-field options request an object. Successful delete operations commonly return the deleted object reference string.

```json
[
  {
    "_ref": "awsrte53taskgroup/<object-reference>",
    "account_id": "<account_id>"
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
<tr class="row-even"><td><p>account_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>accounts_list</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>aws_account_ids_file_token</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>consolidate_zones</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>consolidated_view</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>disabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>grid_member</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>multiple_accounts_sync_policy</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>network_view</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>network_view_mapping_policy</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>role_arn</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>sync_child_accounts</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>sync_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>task_list</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
<p>* Required in some cases, see detailed field description above.</p>
</section>
