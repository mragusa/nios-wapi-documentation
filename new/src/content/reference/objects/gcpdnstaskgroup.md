---
layout: "layouts/object.njk"
title: "gcpdnstaskgroup : Gcp DNS task group object."
objectName: "gcpdnstaskgroup"
objectTitle: "Gcp DNS task group object"
description: "An Gcp DNS task group is a collection of one or more tasks allowing you to specify various zone filters to retrieve DNS zone data from Gcp DNS service using specified Gcp user credentials. Grouping these tasks together helps organize related groups of sync data, enable/disable these and manage the grid member these run on."
sourcePath: "objects/gcpdnstaskgroup.html"
permalink: "/reference/objects/gcpdnstaskgroup/index.html"
---

<span id="module-gcpdnstaskgroup"></span><span id="gcpdnstaskgroup-gcp-dns-task-group-object"></span>

## Purpose

An Gcp DNS task group is a collection of one or more tasks allowing you to specify various zone filters to retrieve DNS zone data from Gcp DNS service using specified Gcp user credentials. Grouping these tasks together helps organize related groups of sync data, enable/disable these and manage the grid member these run on.

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/gcpdnstaskgroup` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/gcpdnstaskgroup` | Create operation against the object collection. Request body contains writable fields. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |
| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `consolidated_view`
- `gcp_project_ids_file_token`
- `grid_member`
- `name`
- `network_view`

<span id="object-reference"></span>

## Object References

<p>References to gcpdnstaskgroup are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the name server group object reference has the
following components:</p>
<blockquote><ul>
<li><p>Name of the Gcp DNS task group</p></li>
</ul>
</blockquote>
<p>Example: gcpdnstaskgroup/ZG5zLmJpbmRfY25h:extdatagroup</p>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Scheduling</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

<span id="search-only-fields"></span><span id="delete-arguments"></span><span id="delete-arguments-list"></span>

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only and search-only distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`comment`](#field-comment) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`consolidate_zones`](#field-consolidate-zones) | Bool. | Optional/conditional | Yes | Yes | Yes |
| [`consolidated_view`](#field-consolidated-view) | String. Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`disabled`](#field-disabled) | Bool. | Optional/conditional | Yes | Yes | Yes |
| [`gcp_project_ids_file_token`](#field-gcp-project-ids-file-token) | String. | Required | Yes | Yes | Yes |
| [`grid_member`](#field-grid-member) | String. | Required | Yes | Yes | Yes |
| [`multiple_projects_sync_policy`](#field-multiple-projects-sync-policy) | String. Valid values are: DISCOVER_PROJECTS NONE UPLOAD_PROJECTS | Optional/conditional | Yes | Yes | Yes |
| [`name`](#field-name) | String. Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`network_view`](#field-network-view) | String. Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`network_view_mapping_policy`](#field-network-view-mapping-policy) | String. Valid values are: AUTO_CREATE DIRECT | Optional/conditional | Yes | Yes | Yes |
| [`project_id`](#field-project-id) | String. | Optional/conditional | Yes | No | Yes |
| [`projects_list`](#field-projects-list) | String. | Optional/conditional | Yes | No | Yes |
| [`sync_child_projects`](#field-sync-child-projects) | Bool. | Optional/conditional | Yes | Yes | Yes |
| [`sync_status`](#field-sync-status) | String. Valid values are: NOT_SYNCING OFFLINE OK SYNC_ERROR | Optional/conditional | Yes | No | Yes |
| [`task_list`](#field-task-list) | A/An Gcp DNS task struct array. | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="gcpdnstaskgroup-comment"></span><span id="gcpdnstaskgroup.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>Comment for the task group; maximum 256 characters.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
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

<div class="field-notes"><strong>Additional notes:</strong>

<p>The comment is part of the base object.</p></div>

#### comment Examples

<div class="field-examples" data-field-example="field-comment">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/gcpdnstaskgroup?comment=%3Ccomment%3E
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
  "_ref": "gcpdnstaskgroup/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-consolidate-zones">
<span id="consolidate-zones"></span><span id="gcpdnstaskgroup-consolidate-zones"></span><span id="gcpdnstaskgroup.consolidate_zones"></span>

<h3 id="field-consolidate-zones"><code>consolidate_zones</code></h3>

<p>Indicates if all zones need to be saved into a single view.</p>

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

<p>The consolidate_zones cannot be updated.</p></div>

#### consolidate_zones Examples

<div class="field-examples" data-field-example="field-consolidate-zones">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/gcpdnstaskgroup?consolidate_zones=%3Cconsolidate_zones%3E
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
  "_ref": "gcpdnstaskgroup/<object-reference>",
  "consolidate_zones": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-consolidated-view">
<span id="consolidated-view"></span><span id="gcpdnstaskgroup-consolidated-view"></span><span id="gcpdnstaskgroup.consolidated_view"></span>

<h3 id="field-consolidated-view"><code>consolidated_view</code></h3>

<p>Consolidate all zones into one view.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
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

#### consolidated_view Examples

<div class="field-examples" data-field-example="field-consolidated-view">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/gcpdnstaskgroup?consolidated_view=%3Cconsolidated_view%3E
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
  "_ref": "gcpdnstaskgroup/<object-reference>",
  "consolidated_view": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disabled">
<span id="disabled"></span><span id="gcpdnstaskgroup-disabled"></span><span id="gcpdnstaskgroup.disabled"></span>

<h3 id="field-disabled"><code>disabled</code></h3>

<p>Indicates if the task group is enabled or disabled.</p>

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

<p>The disabled is part of the base object.</p></div>

#### disabled Examples

<div class="field-examples" data-field-example="field-disabled">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/gcpdnstaskgroup?disabled=%3Cdisabled%3E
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
  "_ref": "gcpdnstaskgroup/<object-reference>",
  "disabled": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-gcp-project-ids-file-token">
<span id="gcp-project-ids-file-token"></span><span id="gcpdnstaskgroup-gcp-project-ids-file-token"></span><span id="gcpdnstaskgroup.gcp_project_ids_file_token"></span>

<h3 id="field-gcp-project-ids-file-token"><code>gcp_project_ids_file_token</code></h3>

<p>The Gcp project IDs file’s token.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The gcp_project_ids_file_token is required if multiple_projects_sync_policy  is set to UPLOAD_PROJECTS</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### gcp_project_ids_file_token Examples

<div class="field-examples" data-field-example="field-gcp-project-ids-file-token">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/gcpdnstaskgroup?gcp_project_ids_file_token=%3Cgcp_project_ids_file_token%3E
```

Request body example:

```json
{
  "gcp_project_ids_file_token": "<gcp_project_ids_file_token>"
}
```

Response field example:

```json
{
  "_ref": "gcpdnstaskgroup/<object-reference>",
  "gcp_project_ids_file_token": "<gcp_project_ids_file_token>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-grid-member">
<span id="grid-member"></span><span id="gcpdnstaskgroup-grid-member"></span><span id="gcpdnstaskgroup.grid_member"></span>

<h3 id="field-grid-member"><code>grid_member</code></h3>

<p>Grid member configured to run this task group.</p>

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



#### grid_member Examples

<div class="field-examples" data-field-example="field-grid-member">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/gcpdnstaskgroup?grid_member=%3Cgrid_member%3E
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
  "_ref": "gcpdnstaskgroup/<object-reference>",
  "grid_member": "<grid_member>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-multiple-projects-sync-policy">
<span id="multiple-projects-sync-policy"></span><span id="gcpdnstaskgroup-multiple-projects-sync-policy"></span><span id="gcpdnstaskgroup.multiple_projects_sync_policy"></span>

<h3 id="field-multiple-projects-sync-policy"><code>multiple_projects_sync_policy</code></h3>

<p>Discover all child projects or Upload child project ids to discover.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: DISCOVER_PROJECTS NONE UPLOAD_PROJECTS |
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



#### multiple_projects_sync_policy Examples

<div class="field-examples" data-field-example="field-multiple-projects-sync-policy">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/gcpdnstaskgroup?multiple_projects_sync_policy=%3Cmultiple_projects_sync_policy%3E
```

Request body example:

```json
{
  "multiple_projects_sync_policy": "<multiple_projects_sync_policy>"
}
```

Response field example:

```json
{
  "_ref": "gcpdnstaskgroup/<object-reference>",
  "multiple_projects_sync_policy": "<multiple_projects_sync_policy>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="gcpdnstaskgroup-name"></span><span id="gcpdnstaskgroup.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The name of this Gcp DNS sync task group.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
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

#### name Examples

<div class="field-examples" data-field-example="field-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/gcpdnstaskgroup?name=%3Cname%3E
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
  "_ref": "gcpdnstaskgroup/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-network-view">
<span id="network-view"></span><span id="gcpdnstaskgroup-network-view"></span><span id="gcpdnstaskgroup.network_view"></span>

<h3 id="field-network-view"><code>network_view</code></h3>

<p>The name of the tenant’s network view.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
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

#### network_view Examples

<div class="field-examples" data-field-example="field-network-view">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/gcpdnstaskgroup?network_view=%3Cnetwork_view%3E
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
  "_ref": "gcpdnstaskgroup/<object-reference>",
  "network_view": "<network_view>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-network-view-mapping-policy">
<span id="network-view-mapping-policy"></span><span id="gcpdnstaskgroup-network-view-mapping-policy"></span><span id="gcpdnstaskgroup.network_view_mapping_policy"></span>

<h3 id="field-network-view-mapping-policy"><code>network_view_mapping_policy</code></h3>

<p>The network view mapping policy.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: AUTO_CREATE DIRECT |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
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

#### network_view_mapping_policy Examples

<div class="field-examples" data-field-example="field-network-view-mapping-policy">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/gcpdnstaskgroup?network_view_mapping_policy=%3Cnetwork_view_mapping_policy%3E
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
  "_ref": "gcpdnstaskgroup/<object-reference>",
  "network_view_mapping_policy": "<network_view_mapping_policy>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-project-id">
<span id="project-id"></span><span id="gcpdnstaskgroup-project-id"></span><span id="gcpdnstaskgroup.project_id"></span>

<h3 id="field-project-id"><code>project_id</code></h3>

<p>The Gcp project ID associated with this task group.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The project_id is part of the base object.</p>
<p>The project_id cannot be updated.</p>
<p>project_id cannot be written.</p></div>

#### project_id Examples

<div class="field-examples" data-field-example="field-project-id">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/gcpdnstaskgroup?project_id=%3Cproject_id%3E
```

Response field example:

```json
{
  "_ref": "gcpdnstaskgroup/<object-reference>",
  "project_id": "<project_id>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-projects-list">
<span id="projects-list"></span><span id="gcpdnstaskgroup-projects-list"></span><span id="gcpdnstaskgroup.projects_list"></span>

<h3 id="field-projects-list"><code>projects_list</code></h3>

<p>The Gcp Project IDs list associated with this task.</p>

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

<p>The projects_list cannot be updated.</p>
<p>projects_list cannot be written.</p></div>

#### projects_list Examples

<div class="field-examples" data-field-example="field-projects-list">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/gcpdnstaskgroup?projects_list=%3Cprojects_list%3E
```

Response field example:

```json
{
  "_ref": "gcpdnstaskgroup/<object-reference>",
  "projects_list": "<projects_list>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-sync-child-projects">
<span id="sync-child-projects"></span><span id="gcpdnstaskgroup-sync-child-projects"></span><span id="gcpdnstaskgroup.sync_child_projects"></span>

<h3 id="field-sync-child-projects"><code>sync_child_projects</code></h3>

<p>Synchronizing child projects is enabled or disabled.</p>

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

<p>The sync_child_projects is part of the base object.</p></div>

#### sync_child_projects Examples

<div class="field-examples" data-field-example="field-sync-child-projects">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/gcpdnstaskgroup?sync_child_projects=%3Csync_child_projects%3E
```

Request body example:

```json
{
  "sync_child_projects": true
}
```

Response field example:

```json
{
  "_ref": "gcpdnstaskgroup/<object-reference>",
  "sync_child_projects": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-sync-status">
<span id="sync-status"></span><span id="gcpdnstaskgroup-sync-status"></span><span id="gcpdnstaskgroup.sync_status"></span>

<h3 id="field-sync-status"><code>sync_status</code></h3>

<p>Sync status for this task.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: NOT_SYNCING OFFLINE OK SYNC_ERROR |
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

<p>The sync_status is part of the base object.</p>
<p>The sync_status cannot be updated.</p>
<p>sync_status cannot be written.</p></div>

#### sync_status Examples

<div class="field-examples" data-field-example="field-sync-status">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/gcpdnstaskgroup?sync_status=%3Csync_status%3E
```

Response field example:

```json
{
  "_ref": "gcpdnstaskgroup/<object-reference>",
  "sync_status": "<sync_status>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-task-list">
<span id="task-list"></span><span id="gcpdnstaskgroup-task-list"></span><span id="gcpdnstaskgroup.task_list"></span>

<h3 id="field-task-list"><code>task_list</code></h3>

<p>List of Gcp DNS tasks in this group.</p>

| Attribute | Value |
|---|---|
| Type | A/An Gcp DNS task struct array. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### task_list Examples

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
  "_ref": "gcpdnstaskgroup/<object-reference>",
  "task_list": ["<task_list>"]
}
```

</div>

</section>

## Examples

### Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-194-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-194-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-194-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-194-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-194-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-194-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-194-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-194-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-194-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-194-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/gcpdnstaskgroup?_return_fields=comment%2Cdisabled%2Cname%2Cproject_id&_max_results=25"
```

</div>
<div id="tabs-194-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-194-python-tab" data-language="python">

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/gcpdnstaskgroup"
params = {"_return_fields": "comment,disabled,name,project_id", "_max_results": 25}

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
<div id="tabs-194-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-194-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/gcpdnstaskgroup?_return_fields=comment%2Cdisabled%2Cname%2Cproject_id&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-194-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-194-powershell-tab" data-language="powershell">

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/gcpdnstaskgroup?_return_fields=comment%2Cdisabled%2Cname%2Cproject_id&_max_results=25"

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

### Create Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-195-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-195-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-195-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-195-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-195-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-195-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-195-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-195-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-195-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-195-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "consolidated_view": "<consolidated_view>",   "gcp_project_ids_file_token": "<gcp_project_ids_file_token>",   "grid_member": "<grid_member>",   "name": "<name>",   "network_view": "<network_view>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/gcpdnstaskgroup"
```

</div>
<div id="tabs-195-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-195-python-tab" data-language="python">

```python
import os
import requests

payload = {
  "consolidated_view": "<consolidated_view>",
  "gcp_project_ids_file_token": "<gcp_project_ids_file_token>",
  "grid_member": "<grid_member>",
  "name": "<name>",
  "network_view": "<network_view>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/gcpdnstaskgroup",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-195-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-195-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "consolidated_view": "<consolidated_view>",   "gcp_project_ids_file_token": "<gcp_project_ids_file_token>",   "grid_member": "<grid_member>",   "name": "<name>",   "network_view": "<network_view>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/gcpdnstaskgroup"
```

</div>
<div id="tabs-195-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-195-powershell-tab" data-language="powershell">

```powershell
$Body = @'
{
  "consolidated_view": "<consolidated_view>",
  "gcp_project_ids_file_token": "<gcp_project_ids_file_token>",
  "grid_member": "<grid_member>",
  "name": "<name>",
  "network_view": "<network_view>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/gcpdnstaskgroup"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body
```

</div>
</div>

### Update Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-196-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-196-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-196-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-196-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-196-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-196-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-196-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-196-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-196-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-196-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "comment": "<comment>",   "consolidate_zones": true }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-196-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-196-python-tab" data-language="python">

```python
import os
import requests

payload = {
  "comment": "<comment>",
  "consolidate_zones": True
}

response = requests.put(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/<object-reference>",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-196-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-196-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "comment": "<comment>",   "consolidate_zones": true }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-196-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-196-powershell-tab" data-language="powershell">

```powershell
$Body = @'
{
  "comment": "<comment>",
  "consolidate_zones": true
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body
```

</div>
</div>



## Success Response

Successful collection GET requests return matching objects. Successful create, update, and delete operations commonly return an object reference string unless return-field options request an object.

```json
[
  {
    "_ref": "gcpdnstaskgroup/<object-reference>",
    "comment": "<comment>"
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

Object references are installation-specific. Search first, store the returned `_ref`, and use that value for read, update, or delete operations where those methods are documented above.

## Additional Object-Specific Notes

<h1>gcpdnstaskgroup : Gcp DNS task group object.</h1>
<p>An Gcp DNS task group is a collection of one or more tasks
allowing you to specify various zone filters to retrieve DNS
zone data from Gcp DNS service using specified Gcp user
credentials. Grouping these tasks together helps organize
related groups of sync data, enable/disable these and manage
the grid member these run on.</p>



<section id="function-calls">
<h2>Function Calls</h2>
<section id="task-control">
<a id="gcpdnstaskgroup-task-control"></a><h3>task_control</h3>
<p>This function performs action on a task. Current support is for
RUN action.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>action</strong> ( String. Valid values are: “RUN” ). This parameter is mandatory.
The task control action to perform. Currently only
start is supported.</p>
<p><strong>cloud_dns_server_type</strong> ( String. Valid values are: “AWS”, “Azure”, “GCP” ). This parameter is mandatory.
This field contains the name of the cloud provider.</p>
<p><strong>task_name</strong> ( String. ). This parameter is mandatory.
This field contains the name of the task to perform
this action on.</p>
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
<tr class="row-even"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>consolidate_zones</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>consolidated_view</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>disabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>gcp_project_ids_file_token</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>grid_member</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>multiple_projects_sync_policy</p></td>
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
<tr class="row-even"><td><p>project_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>projects_list</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>sync_child_projects</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>sync_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>task_list</p></td>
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
