---
layout: "layouts/object.njk"
title: "userprofile : User profile object."
objectName: "userprofile"
objectTitle: "User profile object"
description: "The user profile of the admin who has logged in."
sourcePath: "objects/userprofile.html"
permalink: "/reference/objects/userprofile/index.html"
---

<span id="module-userprofile"></span><span id="userprofile-user-profile-object"></span>

## Object reference

<p>References to userprofile are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the userprofile object reference has the
following components:</p>
<blockquote><ul>
<li><p>The name of the user who has logged in.</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>userprofile/Li51c2VyX3Byb2ZpbGUkMjI:admin</p>
</dd>
</dl>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/userprofile` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are omitted from this table.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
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
| [`active_dashboard_type`](#field-active-dashboard-type) | String. Valid values are: INFO TASK | Optional/conditional | Yes | Yes | No |
| [`admin_group`](#field-admin-group) | String. | Optional/conditional | Yes | No | No |
| [`days_to_expire`](#field-days-to-expire) | Integer. | Optional/conditional | Yes | No | No |
| [`email`](#field-email) | String. | Optional/conditional | Yes | Yes | No |
| [`global_search_on_ea`](#field-global-search-on-ea) | Bool. | Optional/conditional | Yes | Yes | No |
| [`global_search_on_ni_data`](#field-global-search-on-ni-data) | Bool. | Optional/conditional | Yes | Yes | No |
| [`grid_admin_groups`](#field-grid-admin-groups) | String array. | Optional/conditional | Yes | No | No |
| [`last_login`](#field-last-login) | Timestamp. | Optional/conditional | Yes | No | No |
| [`lb_tree_nodes_at_gen_level`](#field-lb-tree-nodes-at-gen-level) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`lb_tree_nodes_at_last_level`](#field-lb-tree-nodes-at-last-level) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`max_count_widgets`](#field-max-count-widgets) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`name`](#field-name) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`old_password`](#field-old-password) | String. | Optional/conditional | No | Yes | No |
| [`password`](#field-password) | String. | Optional/conditional | No | Yes | No |
| [`table_size`](#field-table-size) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`time_zone`](#field-time-zone) | String. | Optional/conditional | Yes | Yes | No |
| [`use_time_zone`](#field-use-time-zone) | Bool. | Optional/conditional | Yes | Yes | No |
| [`user_type`](#field-user-type) | String. Valid values are: LOCAL REMOTE | Optional/conditional | Yes | No | No |

<section class="field-detail" aria-labelledby="field-active-dashboard-type">
<span id="active-dashboard-type"></span><span id="userprofile-active-dashboard-type"></span><span id="userprofile.active_dashboard_type"></span>

<h3 id="field-active-dashboard-type"><code>active_dashboard_type</code></h3>

<p>Determines the active dashboard type.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: INFO TASK |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### active_dashboard_type examples

<div class="field-examples" data-field-example="field-active-dashboard-type">

Request body example:

```json
{
  "active_dashboard_type": "<active_dashboard_type>"
}
```

Response field example:

```json
{
  "_ref": "userprofile/<object-reference>",
  "active_dashboard_type": "<active_dashboard_type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-admin-group">
<span id="admin-group"></span><span id="userprofile-admin-group"></span><span id="userprofile.admin_group"></span>

<h3 id="field-admin-group"><code>admin_group</code></h3>

<p>The Admin Group object to which the admin belongs.
An admin user can belong to only one admin group at a time.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The admin_group cannot be updated.</p>
<p>admin_group cannot be written.</p></div>

#### admin_group examples

<div class="field-examples" data-field-example="field-admin-group">

Response field example:

```json
{
  "_ref": "userprofile/<object-reference>",
  "admin_group": "<admin_group>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-days-to-expire">
<span id="days-to-expire"></span><span id="userprofile-days-to-expire"></span><span id="userprofile.days_to_expire"></span>

<h3 id="field-days-to-expire"><code>days_to_expire</code></h3>

<p>The number of days left before the admin’s password expires.</p>

| Attribute | Value |
|---|---|
| Type | Integer. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The days_to_expire cannot be updated.</p>
<p>days_to_expire cannot be written.</p></div>

#### days_to_expire examples

<div class="field-examples" data-field-example="field-days-to-expire">

Response field example:

```json
{
  "_ref": "userprofile/<object-reference>",
  "days_to_expire": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-email">
<span id="email"></span><span id="userprofile-email"></span><span id="userprofile.email"></span>

<h3 id="field-email"><code>email</code></h3>

<p>The email address of the admin.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### email examples

<div class="field-examples" data-field-example="field-email">

Request body example:

```json
{
  "email": "<email>"
}
```

Response field example:

```json
{
  "_ref": "userprofile/<object-reference>",
  "email": "<email>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-global-search-on-ea">
<span id="global-search-on-ea"></span><span id="userprofile-global-search-on-ea"></span><span id="userprofile.global_search_on_ea"></span>

<h3 id="field-global-search-on-ea"><code>global_search_on_ea</code></h3>

<p>Determines if extensible attribute values will be returned by
global search or not.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### global_search_on_ea examples

<div class="field-examples" data-field-example="field-global-search-on-ea">

Request body example:

```json
{
  "global_search_on_ea": true
}
```

Response field example:

```json
{
  "_ref": "userprofile/<object-reference>",
  "global_search_on_ea": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-global-search-on-ni-data">
<span id="global-search-on-ni-data"></span><span id="userprofile-global-search-on-ni-data"></span><span id="userprofile.global_search_on_ni_data"></span>

<h3 id="field-global-search-on-ni-data"><code>global_search_on_ni_data</code></h3>

<p>Determines if global search will search for network insight
devices and interfaces or not.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### global_search_on_ni_data examples

<div class="field-examples" data-field-example="field-global-search-on-ni-data">

Request body example:

```json
{
  "global_search_on_ni_data": true
}
```

Response field example:

```json
{
  "_ref": "userprofile/<object-reference>",
  "global_search_on_ni_data": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-grid-admin-groups">
<span id="grid-admin-groups"></span><span id="userprofile-grid-admin-groups"></span><span id="userprofile.grid_admin_groups"></span>

<h3 id="field-grid-admin-groups"><code>grid_admin_groups</code></h3>

<p>List of Admin Group objects that the current user is mapped to.</p>

| Attribute | Value |
|---|---|
| Type | String array. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The grid_admin_groups cannot be updated.</p>
<p>grid_admin_groups cannot be written.</p></div>

#### grid_admin_groups examples

<div class="field-examples" data-field-example="field-grid-admin-groups">

Response field example:

```json
{
  "_ref": "userprofile/<object-reference>",
  "grid_admin_groups": ["<grid_admin_groups>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-last-login">
<span id="last-login"></span><span id="userprofile-last-login"></span><span id="userprofile.last_login"></span>

<h3 id="field-last-login"><code>last_login</code></h3>

<p>The timestamp when the admin last logged in.</p>

| Attribute | Value |
|---|---|
| Type | Timestamp. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The last_login cannot be updated.</p>
<p>last_login cannot be written.</p></div>

#### last_login examples

<div class="field-examples" data-field-example="field-last-login">

Response field example:

```json
{
  "_ref": "userprofile/<object-reference>",
  "last_login": "<last_login>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-lb-tree-nodes-at-gen-level">
<span id="lb-tree-nodes-at-gen-level"></span><span id="userprofile-lb-tree-nodes-at-gen-level"></span><span id="userprofile.lb_tree_nodes_at_gen_level"></span>

<h3 id="field-lb-tree-nodes-at-gen-level"><code>lb_tree_nodes_at_gen_level</code></h3>

<p>Determines how many nodes are displayed at generation levels.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### lb_tree_nodes_at_gen_level examples

<div class="field-examples" data-field-example="field-lb-tree-nodes-at-gen-level">

Request body example:

```json
{
  "lb_tree_nodes_at_gen_level": 10
}
```

Response field example:

```json
{
  "_ref": "userprofile/<object-reference>",
  "lb_tree_nodes_at_gen_level": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-lb-tree-nodes-at-last-level">
<span id="lb-tree-nodes-at-last-level"></span><span id="userprofile-lb-tree-nodes-at-last-level"></span><span id="userprofile.lb_tree_nodes_at_last_level"></span>

<h3 id="field-lb-tree-nodes-at-last-level"><code>lb_tree_nodes_at_last_level</code></h3>

<p>Determines how many nodes are displayed at the last level.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### lb_tree_nodes_at_last_level examples

<div class="field-examples" data-field-example="field-lb-tree-nodes-at-last-level">

Request body example:

```json
{
  "lb_tree_nodes_at_last_level": 10
}
```

Response field example:

```json
{
  "_ref": "userprofile/<object-reference>",
  "lb_tree_nodes_at_last_level": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-max-count-widgets">
<span id="max-count-widgets"></span><span id="userprofile-max-count-widgets"></span><span id="userprofile.max_count_widgets"></span>

<h3 id="field-max-count-widgets"><code>max_count_widgets</code></h3>

<p>The maximum count of widgets that can be added to one dashboard.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### max_count_widgets examples

<div class="field-examples" data-field-example="field-max-count-widgets">

Request body example:

```json
{
  "max_count_widgets": 10
}
```

Response field example:

```json
{
  "_ref": "userprofile/<object-reference>",
  "max_count_widgets": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="userprofile-name"></span><span id="userprofile.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The admin name.</p>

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

<p>The name is part of the base object.</p>
<p>The name cannot be updated.</p>
<p>name cannot be written.</p></div>

#### name examples

<div class="field-examples" data-field-example="field-name">

Response field example:

```json
{
  "_ref": "userprofile/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-old-password">
<span id="old-password"></span><span id="userprofile-old-password"></span><span id="userprofile.old_password"></span>

<h3 id="field-old-password"><code>old_password</code></h3>

<p>The current password that will be replaced by a new password.
To change a password in the database, you must provide both the
current and new password values. This is a write-only attribute.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | No |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>old_password is not readable.</p></div>

#### old_password examples

<div class="field-examples" data-field-example="field-old-password">

Request body example:

```json
{
  "old_password": "<old_password>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-password">
<span id="password"></span><span id="userprofile-password"></span><span id="userprofile.password"></span>

<h3 id="field-password"><code>password</code></h3>

<p>The new password of the admin. To change a password in the database,
you must provide both the current and new password values.
This is a write-only attribute.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | No |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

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

<section class="field-detail" aria-labelledby="field-table-size">
<span id="table-size"></span><span id="userprofile-table-size"></span><span id="userprofile.table_size"></span>

<h3 id="field-table-size"><code>table_size</code></h3>

<p>The number of lines of data a table or a single list view can contain.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### table_size examples

<div class="field-examples" data-field-example="field-table-size">

Request body example:

```json
{
  "table_size": 10
}
```

Response field example:

```json
{
  "_ref": "userprofile/<object-reference>",
  "table_size": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-time-zone">
<span id="time-zone"></span><span id="userprofile-time-zone"></span><span id="userprofile.time_zone"></span>

<h3 id="field-time-zone"><code>time_zone</code></h3>

<p>The time zone of the admin user.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | Empty value |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>Empty value</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>time_zone is associated with the field <a href="/reference/objects/userprofile/#userprofile-use-time-zone">use_time_zone</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### time_zone examples

<div class="field-examples" data-field-example="field-time-zone">

Request body example:

```json
{
  "time_zone": "2026-01-01T00:00:00Z"
}
```

Response field example:

```json
{
  "_ref": "userprofile/<object-reference>",
  "time_zone": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-time-zone">
<span id="use-time-zone"></span><span id="userprofile-use-time-zone"></span><span id="userprofile.use_time_zone"></span>

<h3 id="field-use-time-zone"><code>use_time_zone</code></h3>

<p>Use flag for: time_zone</p>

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



#### use_time_zone examples

<div class="field-examples" data-field-example="field-use-time-zone">

Request body example:

```json
{
  "use_time_zone": true
}
```

Response field example:

```json
{
  "_ref": "userprofile/<object-reference>",
  "use_time_zone": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-user-type">
<span id="user-type"></span><span id="userprofile-user-type"></span><span id="userprofile.user_type"></span>

<h3 id="field-user-type"><code>user_type</code></h3>

<p>The admin type.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: LOCAL REMOTE |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The user_type cannot be updated.</p>
<p>user_type cannot be written.</p></div>

#### user_type examples

<div class="field-examples" data-field-example="field-user-type">

Response field example:

```json
{
  "_ref": "userprofile/<object-reference>",
  "user_type": "<user_type>"
}
```

</div>

</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-796-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-796-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-796-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-796-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-796-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-796-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-796-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-796-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-796-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-796-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-796-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-796-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-796-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-796-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/userprofile?_return_fields=name&_max_results=25"
```

</div>
<div id="tabs-796-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-796-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/userprofile?_return_fields=name&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-796-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-796-python-tab" data-language="python">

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
    "userprofile",
    params={"_return_fields": "name", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-796-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-796-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/userprofile?_return_fields=name&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-796-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-796-go-tab" data-language="go">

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

    object := newWAPIObject("userprofile", []string{"name"}, nil)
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
<div id="tabs-796-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-796-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/userprofile", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "name"), ("_max_results", "25")])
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

No regex-capable search field is established by this source snapshot.

Use the documented read/list example above to inspect this collection; no executable regex request is inferred.

### Create example

This object is documented as not supporting create operations in the current WAPI reference.

### Update example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-797-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-797-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-797-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-797-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-797-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-797-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-797-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-797-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-797-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-797-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-797-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-797-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-797-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-797-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "active_dashboard_type": "<active_dashboard_type>",   "email": "<email>" }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-797-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-797-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "active_dashboard_type": "<active_dashboard_type>",   "email": "<email>" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-797-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-797-python-tab" data-language="python">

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
  "active_dashboard_type": "<active_dashboard_type>",
  "email": "<email>"
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-797-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-797-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "active_dashboard_type": "<active_dashboard_type>",
  "email": "<email>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-797-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-797-go-tab" data-language="go">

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
  "active_dashboard_type": "<active_dashboard_type>",
  "email": "<email>"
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
<div id="tabs-797-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-797-rust-tab" data-language="rust">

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
  "active_dashboard_type": "<active_dashboard_type>",
  "email": "<email>"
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

This object is documented as not supporting delete operations in the current WAPI reference.



## Usage guidance

### Success response

Successful collection GET requests return matching objects. Successful update operations commonly return an object reference string unless return-field options request an object.

```json
[
  {
    "_ref": "userprofile/<object-reference>",
    "active_dashboard_type": "<active_dashboard_type>"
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
<tr class="row-even"><td><p>active_dashboard_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>admin_group</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>days_to_expire</p></td>
<td><p>Integer</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>email</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>global_search_on_ea</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>global_search_on_ni_data</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>grid_admin_groups</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>last_login</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>lb_tree_nodes_at_gen_level</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>lb_tree_nodes_at_last_level</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>max_count_widgets</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>old_password</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>password</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>table_size</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>time_zone</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_time_zone</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>user_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
