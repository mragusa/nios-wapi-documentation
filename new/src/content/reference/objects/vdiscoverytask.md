---
layout: "layouts/object.njk"
title: "vdiscoverytask : Discovery task object."
objectName: "vdiscoverytask"
objectTitle: "Discovery task object"
description: "This object represents vDiscovery Task."
sourcePath: "objects/vdiscoverytask.html"
permalink: "/reference/objects/vdiscoverytask/index.html"
---

<span id="module-vdiscoverytask"></span><span id="vdiscoverytask-discovery-task-object"></span>

## Object reference

<p>References to vdiscoverytask are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of a vDiscovery Task  object reference has the following
components:</p>
<ul>
<li><p>The name of the Task.</p></li>
</ul>
<p>Example: vdiscoverytask/ZG5zLmNkaXNjb3ZlcnlfdGFzayR0YXNrMTA:task10</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/vdiscoverytask` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/vdiscoverytask` | Create operation against the object collection. Request body contains writable fields. |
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

- `auto_consolidate_cloud_ea`
- `auto_consolidate_managed_tenant`
- `auto_consolidate_managed_vm`
- `auto_create_dns_hostname_template`
- `auto_create_dns_record_type`
- `cdiscovery_file_token`
- `dns_view_private_ip`
- `dns_view_public_ip`
- `domain_name`
- `driver_type`
- `identity_version`
- `member`
- `merge_data`
- `name`
- `password`
- `private_network_view_mapping_policy`
- `public_network_view_mapping_policy`
- `selected_regions`
- `service_account_file_token`
- `update_metadata`
- `use_identity`
- `username`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`accounts_list`](#field-accounts-list) | String. | Optional/conditional | Yes | No | Yes |
| [`allow_unsecured_connection`](#field-allow-unsecured-connection) | Bool. | Optional/conditional | Yes | Yes | No |
| [`auto_consolidate_cloud_ea`](#field-auto-consolidate-cloud-ea) | Bool. | Required | Yes | Yes | No |
| [`auto_consolidate_managed_tenant`](#field-auto-consolidate-managed-tenant) | Bool. | Required | Yes | Yes | No |
| [`auto_consolidate_managed_vm`](#field-auto-consolidate-managed-vm) | Bool. | Required | Yes | Yes | No |
| [`auto_create_dns_hostname_template`](#field-auto-create-dns-hostname-template) | String. | Required | Yes | Yes | No |
| [`auto_create_dns_record`](#field-auto-create-dns-record) | Bool. | Optional/conditional | Yes | Yes | No |
| [`auto_create_dns_record_type`](#field-auto-create-dns-record-type) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>A_PTR_RECORD</p></li> <li><p>HOST_RECORD</p></li> </ul> </dd> </dl> | Required | Yes | Yes | No |
| [`cdiscovery_file_token`](#field-cdiscovery-file-token) | String. | Required | Yes | Yes | Yes |
| [`comment`](#field-comment) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`credentials_type`](#field-credentials-type) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>DIRECT</p></li> <li><p>INDIRECT</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`dns_view_private_ip`](#field-dns-view-private-ip) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`dns_view_public_ip`](#field-dns-view-public-ip) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`domain_name`](#field-domain-name) | String. | Required | Yes | Yes | Yes |
| [`driver_type`](#field-driver-type) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>AWS</p></li> <li><p>AZURE</p></li> <li><p>GCP</p></li> <li><p>OPENSTACK</p></li> <li><p>VMWARE</p></li> </ul> </dd> </dl> | Required | Yes | Yes | Yes |
| [`enable_filter`](#field-enable-filter) | Bool. | Optional/conditional | Yes | Yes | Yes |
| [`enabled`](#field-enabled) | Bool. | Optional/conditional | Yes | Yes | Yes |
| [`fqdn_or_ip`](#field-fqdn-or-ip) | String. | Optional/conditional | Yes | Yes | Yes |
| [`govcloud_enabled`](#field-govcloud-enabled) | Bool. | Optional/conditional | Yes | Yes | Yes |
| [`identity_version`](#field-identity-version) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>KEYSTONE_V2</p></li> <li><p>KEYSTONE_V3</p></li> </ul> </dd> </dl> | Required | Yes | Yes | Yes |
| [`last_run`](#field-last-run) | Timestamp. | Optional/conditional | Yes | No | No |
| [`member`](#field-member) | String. | Required | Yes | Yes | Yes |
| [`merge_data`](#field-merge-data) | Bool. | Required | Yes | Yes | No |
| [`multiple_accounts_sync_policy`](#field-multiple-accounts-sync-policy) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>DISCOVER</p></li> <li><p>UPLOAD</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | Yes |
| [`name`](#field-name) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`network_filter`](#field-network-filter) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>EXCLUDE</p></li> <li><p>INCLUDE</p></li> <li><p>NONE</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | Yes |
| [`network_list`](#field-network-list) | String array. | Optional/conditional | Yes | Yes | No |
| [`password`](#field-password) | String. | Required | No | Yes | No |
| [`port`](#field-port) | Unsigned integer. | Optional/conditional | Yes | Yes | Yes |
| [`private_network_view`](#field-private-network-view) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`private_network_view_mapping_policy`](#field-private-network-view-mapping-policy) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>AUTO_CREATE</p></li> <li><p>DIRECT</p></li> </ul> </dd> </dl> | Required | Yes | Yes | Yes |
| [`protocol`](#field-protocol) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>HTTP</p></li> <li><p>HTTPS</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | Yes |
| [`public_network_view`](#field-public-network-view) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`public_network_view_mapping_policy`](#field-public-network-view-mapping-policy) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>AUTO_CREATE</p></li> <li><p>DIRECT</p></li> </ul> </dd> </dl> | Required | Yes | Yes | Yes |
| [`role_arn`](#field-role-arn) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`scheduled_run`](#field-scheduled-run) | A/An <a href="/reference/structs/#struct-setting-schedule">Schedule Setting</a> struct. | Optional/conditional | Yes | Yes | No |
| [`selected_regions`](#field-selected-regions) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`service_account_file`](#field-service-account-file) | String. | Optional/conditional | Yes | Yes | Yes |
| [`service_account_file_token`](#field-service-account-file-token) | String. | Required | Yes | Yes | Yes |
| [`state`](#field-state) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>CANCEL_COMPLETE</p></li> <li><p>CANCEL_PENDING</p></li> <li><p>COMPLETE</p></li> <li><p>ERROR</p></li> <li><p>IDLE</p></li> <li><p>READY</p></li> <li><p>RUNNING</p></li> <li><p>WARNING</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | Yes |
| [`state_msg`](#field-state-msg) | String. | Optional/conditional | Yes | No | No |
| [`sync_child_accounts`](#field-sync-child-accounts) | Bool. | Optional/conditional | Yes | Yes | Yes |
| [`update_dns_view_private_ip`](#field-update-dns-view-private-ip) | Bool. | Optional/conditional | Yes | Yes | Yes |
| [`update_dns_view_public_ip`](#field-update-dns-view-public-ip) | Bool. | Optional/conditional | Yes | Yes | Yes |
| [`update_metadata`](#field-update-metadata) | Bool. | Required | Yes | Yes | No |
| [`use_identity`](#field-use-identity) | Bool. | Required | Yes | Yes | Yes |
| [`username`](#field-username) | String. | Required | Yes | Yes | Yes |

<section class="field-detail" aria-labelledby="field-accounts-list">
<span id="accounts-list"></span><span id="vdiscoverytask-accounts-list"></span><span id="vdiscoverytask.accounts_list"></span>

<h3 id="field-accounts-list"><code>accounts_list</code></h3>

<p>The AWS Account IDs or GCP Project IDs list associated with this task.</p>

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

<p>The accounts_list cannot be updated.</p>
<p>accounts_list cannot be written.</p></div>

#### accounts_list examples

<div class="field-examples" data-field-example="field-accounts-list">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/vdiscoverytask?accounts_list=%3Caccounts_list%3E
```

Response field example:

```json
{
  "_ref": "vdiscoverytask/<object-reference>",
  "accounts_list": "<accounts_list>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-allow-unsecured-connection">
<span id="allow-unsecured-connection"></span><span id="vdiscoverytask-allow-unsecured-connection"></span><span id="vdiscoverytask.allow_unsecured_connection"></span>

<h3 id="field-allow-unsecured-connection"><code>allow_unsecured_connection</code></h3>

<p>Allow unsecured connection over HTTPS and bypass validation
of the remote SSL certificate.</p>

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



#### allow_unsecured_connection examples

<div class="field-examples" data-field-example="field-allow-unsecured-connection">

Request body example:

```json
{
  "allow_unsecured_connection": true
}
```

Response field example:

```json
{
  "_ref": "vdiscoverytask/<object-reference>",
  "allow_unsecured_connection": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-auto-consolidate-cloud-ea">
<span id="auto-consolidate-cloud-ea"></span><span id="vdiscoverytask-auto-consolidate-cloud-ea"></span><span id="vdiscoverytask.auto_consolidate_cloud_ea"></span>

<h3 id="field-auto-consolidate-cloud-ea"><code>auto_consolidate_cloud_ea</code></h3>

<p>Whether to insert or update cloud EAs with discovery data.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### auto_consolidate_cloud_ea examples

<div class="field-examples" data-field-example="field-auto-consolidate-cloud-ea">

Request body example:

```json
{
  "auto_consolidate_cloud_ea": true
}
```

Response field example:

```json
{
  "_ref": "vdiscoverytask/<object-reference>",
  "auto_consolidate_cloud_ea": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-auto-consolidate-managed-tenant">
<span id="auto-consolidate-managed-tenant"></span><span id="vdiscoverytask-auto-consolidate-managed-tenant"></span><span id="vdiscoverytask.auto_consolidate_managed_tenant"></span>

<h3 id="field-auto-consolidate-managed-tenant"><code>auto_consolidate_managed_tenant</code></h3>

<p>Whether to replace managed tenant with discovery tenant
data.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### auto_consolidate_managed_tenant examples

<div class="field-examples" data-field-example="field-auto-consolidate-managed-tenant">

Request body example:

```json
{
  "auto_consolidate_managed_tenant": true
}
```

Response field example:

```json
{
  "_ref": "vdiscoverytask/<object-reference>",
  "auto_consolidate_managed_tenant": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-auto-consolidate-managed-vm">
<span id="auto-consolidate-managed-vm"></span><span id="vdiscoverytask-auto-consolidate-managed-vm"></span><span id="vdiscoverytask.auto_consolidate_managed_vm"></span>

<h3 id="field-auto-consolidate-managed-vm"><code>auto_consolidate_managed_vm</code></h3>

<p>Whether to replace managed virtual machine with discovery vm
data.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### auto_consolidate_managed_vm examples

<div class="field-examples" data-field-example="field-auto-consolidate-managed-vm">

Request body example:

```json
{
  "auto_consolidate_managed_vm": true
}
```

Response field example:

```json
{
  "_ref": "vdiscoverytask/<object-reference>",
  "auto_consolidate_managed_vm": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-auto-create-dns-hostname-template">
<span id="auto-create-dns-hostname-template"></span><span id="vdiscoverytask-auto-create-dns-hostname-template"></span><span id="vdiscoverytask.auto_create_dns_hostname_template"></span>

<h3 id="field-auto-create-dns-hostname-template"><code>auto_create_dns_hostname_template</code></h3>

<p>Template string used to generate host name.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required when auto_create_dns_record is set.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### auto_create_dns_hostname_template examples

<div class="field-examples" data-field-example="field-auto-create-dns-hostname-template">

Request body example:

```json
{
  "auto_create_dns_hostname_template": "<auto_create_dns_hostname_template>"
}
```

Response field example:

```json
{
  "_ref": "vdiscoverytask/<object-reference>",
  "auto_create_dns_hostname_template": "<auto_create_dns_hostname_template>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-auto-create-dns-record">
<span id="auto-create-dns-record"></span><span id="vdiscoverytask-auto-create-dns-record"></span><span id="vdiscoverytask.auto_create_dns_record"></span>

<h3 id="field-auto-create-dns-record"><code>auto_create_dns_record</code></h3>

<p>Control whether to create or update DNS record using
discovered data.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### auto_create_dns_record examples

<div class="field-examples" data-field-example="field-auto-create-dns-record">

Request body example:

```json
{
  "auto_create_dns_record": true
}
```

Response field example:

```json
{
  "_ref": "vdiscoverytask/<object-reference>",
  "auto_create_dns_record": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-auto-create-dns-record-type">
<span id="auto-create-dns-record-type"></span><span id="vdiscoverytask-auto-create-dns-record-type"></span><span id="vdiscoverytask.auto_create_dns_record_type"></span>

<h3 id="field-auto-create-dns-record-type"><code>auto_create_dns_record_type</code></h3>

<p>Indicates the type of record to create if the auto create
DNS record is enabled.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>A_PTR_RECORD</p></li> <li><p>HOST_RECORD</p></li> </ul> </dd> </dl> |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required when auto_create_dns_record is set.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### auto_create_dns_record_type examples

<div class="field-examples" data-field-example="field-auto-create-dns-record-type">

Request body example:

```json
{
  "auto_create_dns_record_type": "<auto_create_dns_record_type>"
}
```

Response field example:

```json
{
  "_ref": "vdiscoverytask/<object-reference>",
  "auto_create_dns_record_type": "<auto_create_dns_record_type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cdiscovery-file-token">
<span id="cdiscovery-file-token"></span><span id="vdiscoverytask-cdiscovery-file-token"></span><span id="vdiscoverytask.cdiscovery_file_token"></span>

<h3 id="field-cdiscovery-file-token"><code>cdiscovery_file_token</code></h3>

<p>The AWS account IDs or GCP Project IDs file’s token.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The cdiscovery_file_token is required if multiple_accounts_sync_policy is set to UPLOAD</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### cdiscovery_file_token examples

<div class="field-examples" data-field-example="field-cdiscovery-file-token">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/vdiscoverytask?cdiscovery_file_token=%3Ccdiscovery_file_token%3E
```

Request body example:

```json
{
  "cdiscovery_file_token": "<cdiscovery_file_token>"
}
```

Response field example:

```json
{
  "_ref": "vdiscoverytask/<object-reference>",
  "cdiscovery_file_token": "<cdiscovery_file_token>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="vdiscoverytask-comment"></span><span id="vdiscoverytask.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>Comment on the task.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### comment examples

<div class="field-examples" data-field-example="field-comment">

Request body example:

```json
{
  "comment": "<comment>"
}
```

Response field example:

```json
{
  "_ref": "vdiscoverytask/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-credentials-type">
<span id="credentials-type"></span><span id="vdiscoverytask-credentials-type"></span><span id="vdiscoverytask.credentials_type"></span>

<h3 id="field-credentials-type"><code>credentials_type</code></h3>

<p>Credentials type used for connecting to the cloud management
platform.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>DIRECT</p></li> <li><p>INDIRECT</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### credentials_type examples

<div class="field-examples" data-field-example="field-credentials-type">

Request body example:

```json
{
  "credentials_type": "<credentials_type>"
}
```

Response field example:

```json
{
  "_ref": "vdiscoverytask/<object-reference>",
  "credentials_type": "<credentials_type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-view-private-ip">
<span id="dns-view-private-ip"></span><span id="vdiscoverytask-dns-view-private-ip"></span><span id="vdiscoverytask.dns_view_private_ip"></span>

<h3 id="field-dns-view-private-ip"><code>dns_view_private_ip</code></h3>

<p>The DNS view name for private IPs.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>If you configure this option, you must also set update_dns_view_private_ip to True. Otherwise, set update_dns_view_private_ip to False.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### dns_view_private_ip examples

<div class="field-examples" data-field-example="field-dns-view-private-ip">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/vdiscoverytask?dns_view_private_ip=%3Cdns_view_private_ip%3E
```

Request body example:

```json
{
  "dns_view_private_ip": "<dns_view_private_ip>"
}
```

Response field example:

```json
{
  "_ref": "vdiscoverytask/<object-reference>",
  "dns_view_private_ip": "<dns_view_private_ip>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-view-public-ip">
<span id="dns-view-public-ip"></span><span id="vdiscoverytask-dns-view-public-ip"></span><span id="vdiscoverytask.dns_view_public_ip"></span>

<h3 id="field-dns-view-public-ip"><code>dns_view_public_ip</code></h3>

<p>The DNS view name for public IPs.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>If you configure this option, you must also set update_dns_view_public_ip to True. Otherwise, set update_dns_view_public_ip to False.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### dns_view_public_ip examples

<div class="field-examples" data-field-example="field-dns-view-public-ip">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/vdiscoverytask?dns_view_public_ip=%3Cdns_view_public_ip%3E
```

Request body example:

```json
{
  "dns_view_public_ip": "<dns_view_public_ip>"
}
```

Response field example:

```json
{
  "_ref": "vdiscoverytask/<object-reference>",
  "dns_view_public_ip": "<dns_view_public_ip>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-domain-name">
<span id="domain-name"></span><span id="vdiscoverytask-domain-name"></span><span id="vdiscoverytask.domain_name"></span>

<h3 id="field-domain-name"><code>domain_name</code></h3>

<p>The name of the domain to use with keystone v3.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required when identity_version is KEYSTONE_V3.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>



#### domain_name examples

<div class="field-examples" data-field-example="field-domain-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/vdiscoverytask?domain_name=%3Cdomain_name%3E
```

Request body example:

```json
{
  "domain_name": "<domain_name>"
}
```

Response field example:

```json
{
  "_ref": "vdiscoverytask/<object-reference>",
  "domain_name": "<domain_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-driver-type">
<span id="driver-type"></span><span id="vdiscoverytask-driver-type"></span><span id="vdiscoverytask.driver_type"></span>

<h3 id="field-driver-type"><code>driver_type</code></h3>

<p>Type of discovery driver.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>AWS</p></li> <li><p>AZURE</p></li> <li><p>GCP</p></li> <li><p>OPENSTACK</p></li> <li><p>VMWARE</p></li> </ul> </dd> </dl> |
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



#### driver_type examples

<div class="field-examples" data-field-example="field-driver-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/vdiscoverytask?driver_type=%3Cdriver_type%3E
```

Request body example:

```json
{
  "driver_type": "<driver_type>"
}
```

Response field example:

```json
{
  "_ref": "vdiscoverytask/<object-reference>",
  "driver_type": "<driver_type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-filter">
<span id="enable-filter"></span><span id="vdiscoverytask-enable-filter"></span><span id="vdiscoverytask.enable_filter"></span>

<h3 id="field-enable-filter"><code>enable_filter</code></h3>

<p>Enable filter for cloud discovery task</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### enable_filter examples

<div class="field-examples" data-field-example="field-enable-filter">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/vdiscoverytask?enable_filter=%3Cenable_filter%3E
```

Request body example:

```json
{
  "enable_filter": true
}
```

Response field example:

```json
{
  "_ref": "vdiscoverytask/<object-reference>",
  "enable_filter": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enabled">
<span id="enabled"></span><span id="vdiscoverytask-enabled"></span><span id="vdiscoverytask.enabled"></span>

<h3 id="field-enabled"><code>enabled</code></h3>

<p>Whether to enabled the cloud discovery or not.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | True |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>True</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### enabled examples

<div class="field-examples" data-field-example="field-enabled">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/vdiscoverytask?enabled=%3Cenabled%3E
```

Request body example:

```json
{
  "enabled": true
}
```

Response field example:

```json
{
  "_ref": "vdiscoverytask/<object-reference>",
  "enabled": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-fqdn-or-ip">
<span id="fqdn-or-ip"></span><span id="vdiscoverytask-fqdn-or-ip"></span><span id="vdiscoverytask.fqdn_or_ip"></span>

<h3 id="field-fqdn-or-ip"><code>fqdn_or_ip</code></h3>

<p>FQDN or IP of the cloud management platform.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>



#### fqdn_or_ip examples

<div class="field-examples" data-field-example="field-fqdn-or-ip">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/vdiscoverytask?fqdn_or_ip=%3Cfqdn_or_ip%3E
```

Request body example:

```json
{
  "fqdn_or_ip": "<fqdn_or_ip>"
}
```

Response field example:

```json
{
  "_ref": "vdiscoverytask/<object-reference>",
  "fqdn_or_ip": "<fqdn_or_ip>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-govcloud-enabled">
<span id="govcloud-enabled"></span><span id="vdiscoverytask-govcloud-enabled"></span><span id="vdiscoverytask.govcloud_enabled"></span>

<h3 id="field-govcloud-enabled"><code>govcloud_enabled</code></h3>

<p>Indicates if gov cloud is enabled or disabled.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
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

<p>The govcloud_enabled is part of the base object.</p></div>

#### govcloud_enabled examples

<div class="field-examples" data-field-example="field-govcloud-enabled">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/vdiscoverytask?govcloud_enabled=%3Cgovcloud_enabled%3E
```

Request body example:

```json
{
  "govcloud_enabled": true
}
```

Response field example:

```json
{
  "_ref": "vdiscoverytask/<object-reference>",
  "govcloud_enabled": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-identity-version">
<span id="identity-version"></span><span id="vdiscoverytask-identity-version"></span><span id="vdiscoverytask.identity_version"></span>

<h3 id="field-identity-version"><code>identity_version</code></h3>

<p>Identity service version.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>KEYSTONE_V2</p></li> <li><p>KEYSTONE_V3</p></li> </ul> </dd> </dl> |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required when driver_type is OPENSTACK.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### identity_version examples

<div class="field-examples" data-field-example="field-identity-version">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/vdiscoverytask?identity_version=%3Cidentity_version%3E
```

Request body example:

```json
{
  "identity_version": "<identity_version>"
}
```

Response field example:

```json
{
  "_ref": "vdiscoverytask/<object-reference>",
  "identity_version": "<identity_version>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-last-run">
<span id="last-run"></span><span id="vdiscoverytask-last-run"></span><span id="vdiscoverytask.last_run"></span>

<h3 id="field-last-run"><code>last_run</code></h3>

<p>Timestamp of last run.</p>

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

<p>The last_run cannot be updated.</p>
<p>last_run cannot be written.</p></div>

#### last_run examples

<div class="field-examples" data-field-example="field-last-run">

Response field example:

```json
{
  "_ref": "vdiscoverytask/<object-reference>",
  "last_run": "<last_run>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-member">
<span id="member"></span><span id="vdiscoverytask-member"></span><span id="vdiscoverytask.member"></span>

<h3 id="field-member"><code>member</code></h3>

<p>Member on which cloud discovery will be run.</p>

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



#### member examples

<div class="field-examples" data-field-example="field-member">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/vdiscoverytask?member=%3Cmember%3E
```

Request body example:

```json
{
  "member": "<member>"
}
```

Response field example:

```json
{
  "_ref": "vdiscoverytask/<object-reference>",
  "member": "<member>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-merge-data">
<span id="merge-data"></span><span id="vdiscoverytask-merge-data"></span><span id="vdiscoverytask.merge_data"></span>

<h3 id="field-merge-data"><code>merge_data</code></h3>

<p>Whether to replace the old data with new or not.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### merge_data examples

<div class="field-examples" data-field-example="field-merge-data">

Request body example:

```json
{
  "merge_data": true
}
```

Response field example:

```json
{
  "_ref": "vdiscoverytask/<object-reference>",
  "merge_data": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-multiple-accounts-sync-policy">
<span id="multiple-accounts-sync-policy"></span><span id="vdiscoverytask-multiple-accounts-sync-policy"></span><span id="vdiscoverytask.multiple_accounts_sync_policy"></span>

<h3 id="field-multiple-accounts-sync-policy"><code>multiple_accounts_sync_policy</code></h3>

<p>Discover all child accounts or Upload child account ids to discover..</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>DISCOVER</p></li> <li><p>UPLOAD</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | DISCOVER |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>DISCOVER</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### multiple_accounts_sync_policy examples

<div class="field-examples" data-field-example="field-multiple-accounts-sync-policy">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/vdiscoverytask?multiple_accounts_sync_policy=%3Cmultiple_accounts_sync_policy%3E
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
  "_ref": "vdiscoverytask/<object-reference>",
  "multiple_accounts_sync_policy": "<multiple_accounts_sync_policy>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="vdiscoverytask-name"></span><span id="vdiscoverytask.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>Name of this cloud discovery task. Uniquely identify a task.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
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
GET https://<host>/wapi/v2.13.7/vdiscoverytask?name=%3Cname%3E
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
  "_ref": "vdiscoverytask/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-network-filter">
<span id="network-filter"></span><span id="vdiscoverytask-network-filter"></span><span id="vdiscoverytask.network_filter"></span>

<h3 id="field-network-filter"><code>network_filter</code></h3>

<p>Options to filter the networks in cdiscovery task.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>EXCLUDE</p></li> <li><p>INCLUDE</p></li> <li><p>NONE</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | NONE |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>NONE</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### network_filter examples

<div class="field-examples" data-field-example="field-network-filter">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/vdiscoverytask?network_filter=%3Cnetwork_filter%3E
```

Request body example:

```json
{
  "network_filter": "<network_filter>"
}
```

Response field example:

```json
{
  "_ref": "vdiscoverytask/<object-reference>",
  "network_filter": "<network_filter>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-network-list">
<span id="network-list"></span><span id="vdiscoverytask-network-list"></span><span id="vdiscoverytask.network_list"></span>

<h3 id="field-network-list"><code>network_list</code></h3>

<p>List of networks to filter in cdiscovery task.</p>

| Attribute | Value |
|---|---|
| Type | String array. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### network_list examples

<div class="field-examples" data-field-example="field-network-list">

Request body example:

```json
{
  "network_list": ["<network_list>"]
}
```

Response field example:

```json
{
  "_ref": "vdiscoverytask/<object-reference>",
  "network_list": ["<network_list>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-password">
<span id="password"></span><span id="vdiscoverytask-password"></span><span id="vdiscoverytask.password"></span>

<h3 id="field-password"><code>password</code></h3>

<p>Password used for connecting to the cloud management platform.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Required on create |
| Readable | No |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required when credentials_type is DIRECT.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>password is not readable.</p></div>

#### password examples

<div class="field-examples" data-field-example="field-password">

Request body example:

```json
{
  "password": "<password>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-port">
<span id="port"></span><span id="vdiscoverytask-port"></span><span id="vdiscoverytask.port"></span>

<h3 id="field-port"><code>port</code></h3>

<p>Connection port used for connecting to the cloud management
platform.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | 443 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>443</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul></div>



#### port examples

<div class="field-examples" data-field-example="field-port">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/vdiscoverytask?port=%3Cport%3E
```

Request body example:

```json
{
  "port": 10
}
```

Response field example:

```json
{
  "_ref": "vdiscoverytask/<object-reference>",
  "port": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-private-network-view">
<span id="private-network-view"></span><span id="vdiscoverytask-private-network-view"></span><span id="vdiscoverytask.private_network_view"></span>

<h3 id="field-private-network-view"><code>private_network_view</code></h3>

<p>Network view for private IPs.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### private_network_view examples

<div class="field-examples" data-field-example="field-private-network-view">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/vdiscoverytask?private_network_view=%3Cprivate_network_view%3E
```

Request body example:

```json
{
  "private_network_view": "<private_network_view>"
}
```

Response field example:

```json
{
  "_ref": "vdiscoverytask/<object-reference>",
  "private_network_view": "<private_network_view>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-private-network-view-mapping-policy">
<span id="private-network-view-mapping-policy"></span><span id="vdiscoverytask-private-network-view-mapping-policy"></span><span id="vdiscoverytask.private_network_view_mapping_policy"></span>

<h3 id="field-private-network-view-mapping-policy"><code>private_network_view_mapping_policy</code></h3>

<p>Mapping policy for the network view for private IPs in
discovery data.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>AUTO_CREATE</p></li> <li><p>DIRECT</p></li> </ul> </dd> </dl> |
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



#### private_network_view_mapping_policy examples

<div class="field-examples" data-field-example="field-private-network-view-mapping-policy">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/vdiscoverytask?private_network_view_mapping_policy=%3Cprivate_network_view_mapping_policy%3E
```

Request body example:

```json
{
  "private_network_view_mapping_policy": "<private_network_view_mapping_policy>"
}
```

Response field example:

```json
{
  "_ref": "vdiscoverytask/<object-reference>",
  "private_network_view_mapping_policy": "<private_network_view_mapping_policy>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-protocol">
<span id="protocol"></span><span id="vdiscoverytask-protocol"></span><span id="vdiscoverytask.protocol"></span>

<h3 id="field-protocol"><code>protocol</code></h3>

<p>Connection protocol used for connecting to the cloud
management platform.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>HTTP</p></li> <li><p>HTTPS</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | HTTPS |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>HTTPS</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### protocol examples

<div class="field-examples" data-field-example="field-protocol">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/vdiscoverytask?protocol=%3Cprotocol%3E
```

Request body example:

```json
{
  "protocol": "<protocol>"
}
```

Response field example:

```json
{
  "_ref": "vdiscoverytask/<object-reference>",
  "protocol": "<protocol>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-public-network-view">
<span id="public-network-view"></span><span id="vdiscoverytask-public-network-view"></span><span id="vdiscoverytask.public_network_view"></span>

<h3 id="field-public-network-view"><code>public_network_view</code></h3>

<p>Network view for public IPs.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### public_network_view examples

<div class="field-examples" data-field-example="field-public-network-view">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/vdiscoverytask?public_network_view=%3Cpublic_network_view%3E
```

Request body example:

```json
{
  "public_network_view": "<public_network_view>"
}
```

Response field example:

```json
{
  "_ref": "vdiscoverytask/<object-reference>",
  "public_network_view": "<public_network_view>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-public-network-view-mapping-policy">
<span id="public-network-view-mapping-policy"></span><span id="vdiscoverytask-public-network-view-mapping-policy"></span><span id="vdiscoverytask.public_network_view_mapping_policy"></span>

<h3 id="field-public-network-view-mapping-policy"><code>public_network_view_mapping_policy</code></h3>

<p>Mapping policy for the network view for public IPs in
discovery data.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>AUTO_CREATE</p></li> <li><p>DIRECT</p></li> </ul> </dd> </dl> |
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



#### public_network_view_mapping_policy examples

<div class="field-examples" data-field-example="field-public-network-view-mapping-policy">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/vdiscoverytask?public_network_view_mapping_policy=%3Cpublic_network_view_mapping_policy%3E
```

Request body example:

```json
{
  "public_network_view_mapping_policy": "<public_network_view_mapping_policy>"
}
```

Response field example:

```json
{
  "_ref": "vdiscoverytask/<object-reference>",
  "public_network_view_mapping_policy": "<public_network_view_mapping_policy>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-role-arn">
<span id="role-arn"></span><span id="vdiscoverytask-role-arn"></span><span id="vdiscoverytask.role_arn"></span>

<h3 id="field-role-arn"><code>role_arn</code></h3>

<p>Role ARN for syncing child accounts; maximum 128 characters.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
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
GET https://<host>/wapi/v2.13.7/vdiscoverytask?role_arn=%3Crole_arn%3E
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
  "_ref": "vdiscoverytask/<object-reference>",
  "role_arn": "<role_arn>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-scheduled-run">
<span id="scheduled-run"></span><span id="vdiscoverytask-scheduled-run"></span><span id="vdiscoverytask.scheduled_run"></span>

<h3 id="field-scheduled-run"><code>scheduled_run</code></h3>

<p>Schedule setting for cloud discovery task.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-setting-schedule">Schedule Setting</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### scheduled_run examples

<div class="field-examples" data-field-example="field-scheduled-run">

Request body example:

```json
{
  "scheduled_run": {"value":"<scheduled_run>"}
}
```

Response field example:

```json
{
  "_ref": "vdiscoverytask/<object-reference>",
  "scheduled_run": {"value":"<scheduled_run>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-selected-regions">
<span id="selected-regions"></span><span id="vdiscoverytask-selected-regions"></span><span id="vdiscoverytask.selected_regions"></span>

<h3 id="field-selected-regions"><code>selected_regions</code></h3>

<p>String containing selected regions for discovery in comma separated format.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>selected_regions is required when the driver_type is AWS.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### selected_regions examples

<div class="field-examples" data-field-example="field-selected-regions">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/vdiscoverytask?selected_regions=%3Cselected_regions%3E
```

Request body example:

```json
{
  "selected_regions": "<selected_regions>"
}
```

Response field example:

```json
{
  "_ref": "vdiscoverytask/<object-reference>",
  "selected_regions": "<selected_regions>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-service-account-file">
<span id="service-account-file"></span><span id="vdiscoverytask-service-account-file"></span><span id="vdiscoverytask.service_account_file"></span>

<h3 id="field-service-account-file"><code>service_account_file</code></h3>

<p>The service_account_file for GCP.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>



#### service_account_file examples

<div class="field-examples" data-field-example="field-service-account-file">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/vdiscoverytask?service_account_file=%3Cservice_account_file%3E
```

Request body example:

```json
{
  "service_account_file": "<service_account_file>"
}
```

Response field example:

```json
{
  "_ref": "vdiscoverytask/<object-reference>",
  "service_account_file": "<service_account_file>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-service-account-file-token">
<span id="service-account-file-token"></span><span id="vdiscoverytask-service-account-file-token"></span><span id="vdiscoverytask.service_account_file_token"></span>

<h3 id="field-service-account-file-token"><code>service_account_file_token</code></h3>

<p>Service account file’s token.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The service_account_file token is required for GCP vdiscovery jobs</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### service_account_file_token examples

<div class="field-examples" data-field-example="field-service-account-file-token">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/vdiscoverytask?service_account_file_token=%3Cservice_account_file_token%3E
```

Request body example:

```json
{
  "service_account_file_token": "<service_account_file_token>"
}
```

Response field example:

```json
{
  "_ref": "vdiscoverytask/<object-reference>",
  "service_account_file_token": "<service_account_file_token>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-state">
<span id="state"></span><span id="vdiscoverytask-state"></span><span id="vdiscoverytask.state"></span>

<h3 id="field-state"><code>state</code></h3>

<p>Current state of this task.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>CANCEL_COMPLETE</p></li> <li><p>CANCEL_PENDING</p></li> <li><p>COMPLETE</p></li> <li><p>ERROR</p></li> <li><p>IDLE</p></li> <li><p>READY</p></li> <li><p>RUNNING</p></li> <li><p>WARNING</p></li> </ul> </dd> </dl> |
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

<p>The state is part of the base object.</p>
<p>The state cannot be updated.</p>
<p>state cannot be written.</p></div>

#### state examples

<div class="field-examples" data-field-example="field-state">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/vdiscoverytask?state=%3Cstate%3E
```

Response field example:

```json
{
  "_ref": "vdiscoverytask/<object-reference>",
  "state": "<state>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-state-msg">
<span id="state-msg"></span><span id="vdiscoverytask-state-msg"></span><span id="vdiscoverytask.state_msg"></span>

<h3 id="field-state-msg"><code>state_msg</code></h3>

<p>State message of the complete discovery process.</p>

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

<p>The state_msg cannot be updated.</p>
<p>state_msg cannot be written.</p></div>

#### state_msg examples

<div class="field-examples" data-field-example="field-state-msg">

Response field example:

```json
{
  "_ref": "vdiscoverytask/<object-reference>",
  "state_msg": "<state_msg>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-sync-child-accounts">
<span id="sync-child-accounts"></span><span id="vdiscoverytask-sync-child-accounts"></span><span id="vdiscoverytask.sync_child_accounts"></span>

<h3 id="field-sync-child-accounts"><code>sync_child_accounts</code></h3>

<p>Synchronizing child accounts is enabled or disabled.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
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
GET https://<host>/wapi/v2.13.7/vdiscoverytask?sync_child_accounts=%3Csync_child_accounts%3E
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
  "_ref": "vdiscoverytask/<object-reference>",
  "sync_child_accounts": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-update-dns-view-private-ip">
<span id="update-dns-view-private-ip"></span><span id="vdiscoverytask-update-dns-view-private-ip"></span><span id="vdiscoverytask.update_dns_view_private_ip"></span>

<h3 id="field-update-dns-view-private-ip"><code>update_dns_view_private_ip</code></h3>

<p>If set to true, the appliance uses a specific DNS view for
private IPs.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### update_dns_view_private_ip examples

<div class="field-examples" data-field-example="field-update-dns-view-private-ip">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/vdiscoverytask?update_dns_view_private_ip=%3Cupdate_dns_view_private_ip%3E
```

Request body example:

```json
{
  "update_dns_view_private_ip": true
}
```

Response field example:

```json
{
  "_ref": "vdiscoverytask/<object-reference>",
  "update_dns_view_private_ip": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-update-dns-view-public-ip">
<span id="update-dns-view-public-ip"></span><span id="vdiscoverytask-update-dns-view-public-ip"></span><span id="vdiscoverytask.update_dns_view_public_ip"></span>

<h3 id="field-update-dns-view-public-ip"><code>update_dns_view_public_ip</code></h3>

<p>If set to true, the appliance uses a specific DNS view for
public IPs.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### update_dns_view_public_ip examples

<div class="field-examples" data-field-example="field-update-dns-view-public-ip">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/vdiscoverytask?update_dns_view_public_ip=%3Cupdate_dns_view_public_ip%3E
```

Request body example:

```json
{
  "update_dns_view_public_ip": true
}
```

Response field example:

```json
{
  "_ref": "vdiscoverytask/<object-reference>",
  "update_dns_view_public_ip": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-update-metadata">
<span id="update-metadata"></span><span id="vdiscoverytask-update-metadata"></span><span id="vdiscoverytask.update_metadata"></span>

<h3 id="field-update-metadata"><code>update_metadata</code></h3>

<p>Whether to update metadata as a result of this network
discovery.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### update_metadata examples

<div class="field-examples" data-field-example="field-update-metadata">

Request body example:

```json
{
  "update_metadata": true
}
```

Response field example:

```json
{
  "_ref": "vdiscoverytask/<object-reference>",
  "update_metadata": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-identity">
<span id="use-identity"></span><span id="vdiscoverytask-use-identity"></span><span id="vdiscoverytask.use_identity"></span>

<h3 id="field-use-identity"><code>use_identity</code></h3>

<p>If set true, all keystone connection will use “/identity”
endpoint and port value will be ignored.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required when driver_type is OPENSTACK. The default value is False</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### use_identity examples

<div class="field-examples" data-field-example="field-use-identity">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/vdiscoverytask?use_identity=%3Cuse_identity%3E
```

Request body example:

```json
{
  "use_identity": true
}
```

Response field example:

```json
{
  "_ref": "vdiscoverytask/<object-reference>",
  "use_identity": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-username">
<span id="username"></span><span id="vdiscoverytask-username"></span><span id="vdiscoverytask.username"></span>

<h3 id="field-username"><code>username</code></h3>

<p>Username used for connecting to the cloud management platform.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required when credentials_type is DIRECT.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>



#### username examples

<div class="field-examples" data-field-example="field-username">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/vdiscoverytask?username=%3Cusername%3E
```

Request body example:

```json
{
  "username": "<username>"
}
```

Response field example:

```json
{
  "_ref": "vdiscoverytask/<object-reference>",
  "username": "<username>"
}
```

</div>

</section>

<div class="callout info"><strong>Function calls:</strong> Call object functions with <code>POST</code> and the method-specific <code>_function</code> option. Supply documented input fields either as query arguments or in the request body, but not both. See the <a href="/getting-started/methods/#function-calls">function-call method guide</a> for the general request pattern; the function sections below remain the authoritative source for object-specific inputs, outputs, and restrictions.</div>

<section id="function-calls">
<h2>Function Calls</h2>
<section id="vdiscovery-control">
<a id="vdiscoverytask-vdiscovery-control"></a><h3>vdiscovery_control</h3>
<p>This function provides the following control to a cloud
discovery task : start a task and cancel a task.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>action</strong> ( String. Valid values are: “START”, “CANCEL” )
Action being requested.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
</section>

## Examples

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-798-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-798-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-798-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-798-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-798-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-798-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-798-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-798-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-798-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-798-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-798-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-798-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-798-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-798-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/vdiscoverytask?_return_fields=govcloud_enabled%2Cname%2Cstate%2Csync_child_accounts&_max_results=25"
```

</div>
<div id="tabs-798-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-798-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/vdiscoverytask?_return_fields=govcloud_enabled%2Cname%2Cstate%2Csync_child_accounts&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-798-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-798-python-tab" data-language="python">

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
    "vdiscoverytask",
    params={"_return_fields": "govcloud_enabled,name,state,sync_child_accounts", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-798-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-798-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/vdiscoverytask?_return_fields=govcloud_enabled%2Cname%2Cstate%2Csync_child_accounts&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-798-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-798-go-tab" data-language="go">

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

    object := newWAPIObject("vdiscoverytask", []string{"govcloud_enabled", "name", "state", "sync_child_accounts"}, nil)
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
<div id="tabs-798-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-798-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/vdiscoverytask", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "govcloud_enabled,name,state,sync_child_accounts"), ("_max_results", "25")])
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
<button id="tabs-799-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-799-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-799-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-799-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-799-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-799-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-799-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-799-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-799-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-799-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-799-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-799-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-799-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-799-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "auto_consolidate_cloud_ea": "<auto_consolidate_cloud_ea>",   "auto_consolidate_managed_tenant": "<auto_consolidate_managed_tenant>",   "auto_consolidate_managed_vm": "<auto_consolidate_managed_vm>",   "auto_create_dns_hostname_template": "<auto_create_dns_hostname_template>",   "auto_create_dns_record_type": "<auto_create_dns_record_type>",   "cdiscovery_file_token": "<cdiscovery_file_token>",   "dns_view_private_ip": "<dns_view_private_ip>",   "dns_view_public_ip": "<dns_view_public_ip>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/vdiscoverytask"
```

</div>
<div id="tabs-799-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-799-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "auto_consolidate_cloud_ea": "<auto_consolidate_cloud_ea>",   "auto_consolidate_managed_tenant": "<auto_consolidate_managed_tenant>",   "auto_consolidate_managed_vm": "<auto_consolidate_managed_vm>",   "auto_create_dns_hostname_template": "<auto_create_dns_hostname_template>",   "auto_create_dns_record_type": "<auto_create_dns_record_type>",   "cdiscovery_file_token": "<cdiscovery_file_token>",   "dns_view_private_ip": "<dns_view_private_ip>",   "dns_view_public_ip": "<dns_view_public_ip>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/vdiscoverytask"
```

</div>
<div id="tabs-799-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-799-python-tab" data-language="python">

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
  "auto_consolidate_cloud_ea": "<auto_consolidate_cloud_ea>",
  "auto_consolidate_managed_tenant": "<auto_consolidate_managed_tenant>",
  "auto_consolidate_managed_vm": "<auto_consolidate_managed_vm>",
  "auto_create_dns_hostname_template": "<auto_create_dns_hostname_template>",
  "auto_create_dns_record_type": "<auto_create_dns_record_type>",
  "cdiscovery_file_token": "<cdiscovery_file_token>",
  "dns_view_private_ip": "<dns_view_private_ip>",
  "dns_view_public_ip": "<dns_view_public_ip>"
}

# Create operations target the object collection endpoint.
response = wapi.post("vdiscoverytask", json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-799-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-799-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "auto_consolidate_cloud_ea": "<auto_consolidate_cloud_ea>",
  "auto_consolidate_managed_tenant": "<auto_consolidate_managed_tenant>",
  "auto_consolidate_managed_vm": "<auto_consolidate_managed_vm>",
  "auto_create_dns_hostname_template": "<auto_create_dns_hostname_template>",
  "auto_create_dns_record_type": "<auto_create_dns_record_type>",
  "cdiscovery_file_token": "<cdiscovery_file_token>",
  "dns_view_private_ip": "<dns_view_private_ip>",
  "dns_view_public_ip": "<dns_view_public_ip>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/vdiscoverytask"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-799-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-799-go-tab" data-language="go">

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
  "auto_consolidate_cloud_ea": "<auto_consolidate_cloud_ea>",
  "auto_consolidate_managed_tenant": "<auto_consolidate_managed_tenant>",
  "auto_consolidate_managed_vm": "<auto_consolidate_managed_vm>",
  "auto_create_dns_hostname_template": "<auto_create_dns_hostname_template>",
  "auto_create_dns_record_type": "<auto_create_dns_record_type>",
  "cdiscovery_file_token": "<cdiscovery_file_token>",
  "dns_view_private_ip": "<dns_view_private_ip>",
  "dns_view_public_ip": "<dns_view_public_ip>"
}`
    payload := map[string]interface{}{}
    if err := json.Unmarshal([]byte(payloadJSON), &payload); err != nil {
        panic(err)
    }

    object := newWAPIObject("vdiscoverytask", nil, payload)
    ref, err := conn.CreateObject(object)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-799-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-799-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/vdiscoverytask", host);
    let payload: Value = serde_json::from_str(r#"{
  "auto_consolidate_cloud_ea": "<auto_consolidate_cloud_ea>",
  "auto_consolidate_managed_tenant": "<auto_consolidate_managed_tenant>",
  "auto_consolidate_managed_vm": "<auto_consolidate_managed_vm>",
  "auto_create_dns_hostname_template": "<auto_create_dns_hostname_template>",
  "auto_create_dns_record_type": "<auto_create_dns_record_type>",
  "cdiscovery_file_token": "<cdiscovery_file_token>",
  "dns_view_private_ip": "<dns_view_private_ip>",
  "dns_view_public_ip": "<dns_view_public_ip>"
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
<button id="tabs-800-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-800-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-800-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-800-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-800-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-800-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-800-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-800-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-800-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-800-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-800-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-800-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-800-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-800-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "allow_unsecured_connection": true,   "auto_consolidate_cloud_ea": true }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-800-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-800-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "allow_unsecured_connection": true,   "auto_consolidate_cloud_ea": true }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-800-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-800-python-tab" data-language="python">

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
  "allow_unsecured_connection": True,
  "auto_consolidate_cloud_ea": True
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-800-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-800-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "allow_unsecured_connection": true,
  "auto_consolidate_cloud_ea": true
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-800-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-800-go-tab" data-language="go">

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
  "allow_unsecured_connection": true,
  "auto_consolidate_cloud_ea": true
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
<div id="tabs-800-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-800-rust-tab" data-language="rust">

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
  "allow_unsecured_connection": true,
  "auto_consolidate_cloud_ea": true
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
<button id="tabs-801-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-801-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-801-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-801-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-801-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-801-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-801-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-801-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-801-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-801-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-801-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-801-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-801-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-801-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-801-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-801-bash-tab" data-language="bash">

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
<div id="tabs-801-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-801-python-tab" data-language="python">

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
<div id="tabs-801-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-801-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-801-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-801-go-tab" data-language="go">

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
<div id="tabs-801-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-801-rust-tab" data-language="rust">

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
    "_ref": "vdiscoverytask/<object-reference>",
    "accounts_list": "<accounts_list>"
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
<tr class="row-even"><td><p>accounts_list</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>allow_unsecured_connection</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>auto_consolidate_cloud_ea</p></td>
<td><p>Bool</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>auto_consolidate_managed_tenant</p></td>
<td><p>Bool</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>auto_consolidate_managed_vm</p></td>
<td><p>Bool</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>auto_create_dns_hostname_template</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>auto_create_dns_record</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>auto_create_dns_record_type</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cdiscovery_file_token</p></td>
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
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>credentials_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns_view_private_ip</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>dns_view_public_ip</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>domain_name</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>driver_type</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>enable_filter</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>fqdn_or_ip</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>govcloud_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>identity_version</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>last_run</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>member</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>merge_data</p></td>
<td><p>Bool</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>multiple_accounts_sync_policy</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>network_filter</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>network_list</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>password</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>port</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-odd"><td><p>private_network_view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>private_network_view_mapping_policy</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>protocol</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>public_network_view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>public_network_view_mapping_policy</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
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
<tr class="row-odd"><td><p>scheduled_run</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>selected_regions</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>service_account_file</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>service_account_file_token</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>state</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>state_msg</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>sync_child_accounts</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>update_dns_view_private_ip</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>update_dns_view_public_ip</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>update_metadata</p></td>
<td><p>Bool</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_identity</p></td>
<td><p>Bool</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>username</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
</tbody>
</table>
<p>* Required in some cases, see detailed field description above.</p>
</section>
