---
layout: "layouts/object.njk"
title: "grid:threatinsight : Grid threat insight object."
objectName: "grid:threatinsight"
objectTitle: "Grid threat insight object"
description: "To mitigate DNS data exfiltration, Infoblox DNS threat insight employs analytics algorithms that analyze incoming DNS queries and responses to detect DNS tunneling traffic."
sourcePath: "objects/grid.threatinsight.html"
permalink: "/reference/objects/grid-threatinsight/index.html"
---

<span id="module-grid:threatinsight"></span><span id="grid-threatinsight-grid-threat-insight-object"></span>

## Object reference

<p>References to grid:threatinsight are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the Grid threat insight object reference has the
following components:</p>
<blockquote><ul>
<li><p>The name of the Grid</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>grid:threatinsight/
ZG5zLm9wdGlvbl9kZWZpbml0aW9uJGluZm8uLmZhbHNlLjI1Mg:Infoblox</p>
</dd>
</dl>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/grid:threatinsight` | Collection query. Returns matching objects; request body is not used. |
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
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

This object has no required create fields documented in the source reference, or creation is not supported.

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`allowlist_update_policy`](#field-allowlist-update-policy) | String. Valid values are: AUTOMATIC MANUAL | Optional/conditional | Yes | Yes | No |
| [`configure_domain_collapsing`](#field-configure-domain-collapsing) | Bool. | Optional/conditional | Yes | Yes | No |
| [`current_allowlist`](#field-current-allowlist) | String. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | No | No |
| [`current_moduleset`](#field-current-moduleset) | String. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | No | No |
| [`dns_tunnel_block_list_rpz_zones`](#field-dns-tunnel-block-list-rpz-zones) | A <a href="#legacy-link">zone_rp</a> object array. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | Yes | No |
| [`domain_collapsing_level`](#field-domain-collapsing-level) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`enable_allowlist_auto_download`](#field-enable-allowlist-auto-download) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_allowlist_scheduled_download`](#field-enable-allowlist-scheduled-download) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_auto_download`](#field-enable-auto-download) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_scheduled_download`](#field-enable-scheduled-download) | Bool. | Optional/conditional | Yes | Yes | No |
| [`last_allowlist_update_time`](#field-last-allowlist-update-time) | Timestamp. | Optional/conditional | Yes | No | No |
| [`last_allowlist_update_version`](#field-last-allowlist-update-version) | String. | Optional/conditional | Yes | No | No |
| [`last_checked_for_allowlist_update`](#field-last-checked-for-allowlist-update) | Timestamp. | Optional/conditional | Yes | No | No |
| [`last_checked_for_package_update`](#field-last-checked-for-package-update) | Timestamp. | Optional/conditional | Yes | No | No |
| [`last_checked_for_update`](#field-last-checked-for-update) | Timestamp. | Optional/conditional | Yes | No | No |
| [`last_module_update_time`](#field-last-module-update-time) | Timestamp. | Optional/conditional | Yes | No | No |
| [`last_module_update_version`](#field-last-module-update-version) | String. | Optional/conditional | Yes | No | No |
| [`last_updated_package_version`](#field-last-updated-package-version) | String. | Optional/conditional | Yes | No | No |
| [`module_update_policy`](#field-module-update-policy) | String. Valid values are: AUTOMATIC MANUAL | Optional/conditional | Yes | Yes | No |
| [`name`](#field-name) | String. | Optional/conditional | Yes | No | Yes |
| [`scheduled_allowlist_download`](#field-scheduled-allowlist-download) | A <a href="/reference/structs/#struct-setting-schedule">Schedule Setting</a> struct. | Optional/conditional | Yes | Yes | No |
| [`scheduled_download`](#field-scheduled-download) | A <a href="/reference/structs/#struct-setting-schedule">Schedule Setting</a> struct. | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-allowlist-update-policy">
<span id="allowlist-update-policy"></span><span id="grid-threatinsight-allowlist-update-policy"></span><span id="grid:threatinsight.allowlist_update_policy"></span>

<h3 id="field-allowlist-update-policy"><code>allowlist_update_policy</code></h3>

<p>allowlist update policy (manual or automatic)</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: AUTOMATIC MANUAL |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | AUTOMATIC |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>AUTOMATIC</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### allowlist_update_policy examples

<div class="field-examples" data-field-example="field-allowlist-update-policy">

Request body example:

```json
{
  "allowlist_update_policy": "2026-01-01T00:00:00Z"
}
```

Response field example:

```json
{
  "_ref": "grid:threatinsight/<object-reference>",
  "allowlist_update_policy": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-configure-domain-collapsing">
<span id="configure-domain-collapsing"></span><span id="grid-threatinsight-configure-domain-collapsing"></span><span id="grid:threatinsight.configure_domain_collapsing"></span>

<h3 id="field-configure-domain-collapsing"><code>configure_domain_collapsing</code></h3>

<p>Disable domain collapsing at grid level</p>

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



#### configure_domain_collapsing examples

<div class="field-examples" data-field-example="field-configure-domain-collapsing">

Request body example:

```json
{
  "configure_domain_collapsing": true
}
```

Response field example:

```json
{
  "_ref": "grid:threatinsight/<object-reference>",
  "configure_domain_collapsing": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-current-allowlist">
<span id="current-allowlist"></span><span id="grid-threatinsight-current-allowlist"></span><span id="grid:threatinsight.current_allowlist"></span>

<h3 id="field-current-allowlist"><code>current_allowlist</code></h3>

<p>The Grid allowlist.</p>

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

<p>The current_allowlist cannot be updated.</p>
<p>current_allowlist cannot be written.</p></div>

#### current_allowlist examples

<div class="field-examples" data-field-example="field-current-allowlist">

Response field example:

```json
{
  "_ref": "grid:threatinsight/<object-reference>",
  "current_allowlist": "<current_allowlist>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-current-moduleset">
<span id="current-moduleset"></span><span id="grid-threatinsight-current-moduleset"></span><span id="grid:threatinsight.current_moduleset"></span>

<h3 id="field-current-moduleset"><code>current_moduleset</code></h3>

<p>The current threat insight module set.</p>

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

<p>The current_moduleset cannot be updated.</p>
<p>current_moduleset cannot be written.</p></div>

#### current_moduleset examples

<div class="field-examples" data-field-example="field-current-moduleset">

Response field example:

```json
{
  "_ref": "grid:threatinsight/<object-reference>",
  "current_moduleset": "<current_moduleset>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-tunnel-block-list-rpz-zones">
<span id="dns-tunnel-block-list-rpz-zones"></span><span id="grid-threatinsight-dns-tunnel-block-list-rpz-zones"></span><span id="grid:threatinsight.dns_tunnel_block_list_rpz_zones"></span>

<h3 id="field-dns-tunnel-block-list-rpz-zones"><code>dns_tunnel_block_list_rpz_zones</code></h3>

<p>The list of response policy zones for DNS tunnelling requests.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="#legacy-link">zone_rp</a> object array. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### dns_tunnel_block_list_rpz_zones examples

<div class="field-examples" data-field-example="field-dns-tunnel-block-list-rpz-zones">

Request body example:

```json
{
  "dns_tunnel_block_list_rpz_zones": ["<dns_tunnel_block_list_rpz_zones>"]
}
```

Response field example:

```json
{
  "_ref": "grid:threatinsight/<object-reference>",
  "dns_tunnel_block_list_rpz_zones": ["<dns_tunnel_block_list_rpz_zones>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-domain-collapsing-level">
<span id="domain-collapsing-level"></span><span id="grid-threatinsight-domain-collapsing-level"></span><span id="grid:threatinsight.domain_collapsing_level"></span>

<h3 id="field-domain-collapsing-level"><code>domain_collapsing_level</code></h3>

<p>Level of domain collapsing</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 2 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>2</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### domain_collapsing_level examples

<div class="field-examples" data-field-example="field-domain-collapsing-level">

Request body example:

```json
{
  "domain_collapsing_level": 10
}
```

Response field example:

```json
{
  "_ref": "grid:threatinsight/<object-reference>",
  "domain_collapsing_level": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-allowlist-auto-download">
<span id="enable-allowlist-auto-download"></span><span id="grid-threatinsight-enable-allowlist-auto-download"></span><span id="grid:threatinsight.enable_allowlist_auto_download"></span>

<h3 id="field-enable-allowlist-auto-download"><code>enable_allowlist_auto_download</code></h3>

<p>Indicates whether auto download service is enabled</p>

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



#### enable_allowlist_auto_download examples

<div class="field-examples" data-field-example="field-enable-allowlist-auto-download">

Request body example:

```json
{
  "enable_allowlist_auto_download": true
}
```

Response field example:

```json
{
  "_ref": "grid:threatinsight/<object-reference>",
  "enable_allowlist_auto_download": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-allowlist-scheduled-download">
<span id="enable-allowlist-scheduled-download"></span><span id="grid-threatinsight-enable-allowlist-scheduled-download"></span><span id="grid:threatinsight.enable_allowlist_scheduled_download"></span>

<h3 id="field-enable-allowlist-scheduled-download"><code>enable_allowlist_scheduled_download</code></h3>

<p>Indicates whether the custom scheduled settings for auto download
is enabled. If false then default frequency is once per 24 hours</p>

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



#### enable_allowlist_scheduled_download examples

<div class="field-examples" data-field-example="field-enable-allowlist-scheduled-download">

Request body example:

```json
{
  "enable_allowlist_scheduled_download": true
}
```

Response field example:

```json
{
  "_ref": "grid:threatinsight/<object-reference>",
  "enable_allowlist_scheduled_download": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-auto-download">
<span id="enable-auto-download"></span><span id="grid-threatinsight-enable-auto-download"></span><span id="grid:threatinsight.enable_auto_download"></span>

<h3 id="field-enable-auto-download"><code>enable_auto_download</code></h3>

<p>Determines whether the automatic threat insight module set download
is enabled.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>The enable_auto_download is part of the base object.</p></div>

#### enable_auto_download examples

<div class="field-examples" data-field-example="field-enable-auto-download">

Request body example:

```json
{
  "enable_auto_download": true
}
```

Response field example:

```json
{
  "_ref": "grid:threatinsight/<object-reference>",
  "enable_auto_download": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-scheduled-download">
<span id="enable-scheduled-download"></span><span id="grid-threatinsight-enable-scheduled-download"></span><span id="grid:threatinsight.enable_scheduled_download"></span>

<h3 id="field-enable-scheduled-download"><code>enable_scheduled_download</code></h3>

<p>Determines whether the scheduled download of the threat insight
module set is enabled.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>The enable_scheduled_download is part of the base object.</p></div>

#### enable_scheduled_download examples

<div class="field-examples" data-field-example="field-enable-scheduled-download">

Request body example:

```json
{
  "enable_scheduled_download": true
}
```

Response field example:

```json
{
  "_ref": "grid:threatinsight/<object-reference>",
  "enable_scheduled_download": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-last-allowlist-update-time">
<span id="last-allowlist-update-time"></span><span id="grid-threatinsight-last-allowlist-update-time"></span><span id="grid:threatinsight.last_allowlist_update_time"></span>

<h3 id="field-last-allowlist-update-time"><code>last_allowlist_update_time</code></h3>

<p>The last update time for the threat insight allowlist.</p>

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

<p>The last_allowlist_update_time cannot be updated.</p>
<p>last_allowlist_update_time cannot be written.</p></div>

#### last_allowlist_update_time examples

<div class="field-examples" data-field-example="field-last-allowlist-update-time">

Response field example:

```json
{
  "_ref": "grid:threatinsight/<object-reference>",
  "last_allowlist_update_time": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-last-allowlist-update-version">
<span id="last-allowlist-update-version"></span><span id="grid-threatinsight-last-allowlist-update-version"></span><span id="grid:threatinsight.last_allowlist_update_version"></span>

<h3 id="field-last-allowlist-update-version"><code>last_allowlist_update_version</code></h3>

<p>The version number of the last updated threat insight allowlist.</p>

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

<p>The last_allowlist_update_version cannot be updated.</p>
<p>last_allowlist_update_version cannot be written.</p></div>

#### last_allowlist_update_version examples

<div class="field-examples" data-field-example="field-last-allowlist-update-version">

Response field example:

```json
{
  "_ref": "grid:threatinsight/<object-reference>",
  "last_allowlist_update_version": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-last-checked-for-allowlist-update">
<span id="last-checked-for-allowlist-update"></span><span id="grid-threatinsight-last-checked-for-allowlist-update"></span><span id="grid:threatinsight.last_checked_for_allowlist_update"></span>

<h3 id="field-last-checked-for-allowlist-update"><code>last_checked_for_allowlist_update</code></h3>

<p>Timestamp of last checked allowlist</p>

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

<p>The last_checked_for_allowlist_update cannot be updated.</p>
<p>last_checked_for_allowlist_update cannot be written.</p></div>

#### last_checked_for_allowlist_update examples

<div class="field-examples" data-field-example="field-last-checked-for-allowlist-update">

Response field example:

```json
{
  "_ref": "grid:threatinsight/<object-reference>",
  "last_checked_for_allowlist_update": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-last-checked-for-package-update">
<span id="last-checked-for-package-update"></span><span id="grid-threatinsight-last-checked-for-package-update"></span><span id="grid:threatinsight.last_checked_for_package_update"></span>

<h3 id="field-last-checked-for-package-update"><code>last_checked_for_package_update</code></h3>

<p>The last update time for the threat analytics moduleset package.</p>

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

<p>The last_checked_for_package_update cannot be updated.</p>
<p>last_checked_for_package_update cannot be written.</p></div>

#### last_checked_for_package_update examples

<div class="field-examples" data-field-example="field-last-checked-for-package-update">

Response field example:

```json
{
  "_ref": "grid:threatinsight/<object-reference>",
  "last_checked_for_package_update": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-last-checked-for-update">
<span id="last-checked-for-update"></span><span id="grid-threatinsight-last-checked-for-update"></span><span id="grid:threatinsight.last_checked_for_update"></span>

<h3 id="field-last-checked-for-update"><code>last_checked_for_update</code></h3>

<p>The last time when the threat insight module set was checked for
the update.</p>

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

<p>The last_checked_for_update cannot be updated.</p>
<p>last_checked_for_update cannot be written.</p></div>

#### last_checked_for_update examples

<div class="field-examples" data-field-example="field-last-checked-for-update">

Response field example:

```json
{
  "_ref": "grid:threatinsight/<object-reference>",
  "last_checked_for_update": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-last-module-update-time">
<span id="last-module-update-time"></span><span id="grid-threatinsight-last-module-update-time"></span><span id="grid:threatinsight.last_module_update_time"></span>

<h3 id="field-last-module-update-time"><code>last_module_update_time</code></h3>

<p>The last update time for the threat insight module set.</p>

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

<p>The last_module_update_time cannot be updated.</p>
<p>last_module_update_time cannot be written.</p></div>

#### last_module_update_time examples

<div class="field-examples" data-field-example="field-last-module-update-time">

Response field example:

```json
{
  "_ref": "grid:threatinsight/<object-reference>",
  "last_module_update_time": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-last-module-update-version">
<span id="last-module-update-version"></span><span id="grid-threatinsight-last-module-update-version"></span><span id="grid:threatinsight.last_module_update_version"></span>

<h3 id="field-last-module-update-version"><code>last_module_update_version</code></h3>

<p>The version number of the last updated threat insight module set.</p>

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

<p>The last_module_update_version cannot be updated.</p>
<p>last_module_update_version cannot be written.</p></div>

#### last_module_update_version examples

<div class="field-examples" data-field-example="field-last-module-update-version">

Response field example:

```json
{
  "_ref": "grid:threatinsight/<object-reference>",
  "last_module_update_version": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-last-updated-package-version">
<span id="last-updated-package-version"></span><span id="grid-threatinsight-last-updated-package-version"></span><span id="grid:threatinsight.last_updated_package_version"></span>

<h3 id="field-last-updated-package-version"><code>last_updated_package_version</code></h3>

<p>The version number of the last updated Moduleset package.</p>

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

<p>The last_updated_package_version cannot be updated.</p>
<p>last_updated_package_version cannot be written.</p></div>

#### last_updated_package_version examples

<div class="field-examples" data-field-example="field-last-updated-package-version">

Response field example:

```json
{
  "_ref": "grid:threatinsight/<object-reference>",
  "last_updated_package_version": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-module-update-policy">
<span id="module-update-policy"></span><span id="grid-threatinsight-module-update-policy"></span><span id="grid:threatinsight.module_update_policy"></span>

<h3 id="field-module-update-policy"><code>module_update_policy</code></h3>

<p>The update policy for the threat insight module set.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: AUTOMATIC MANUAL |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | AUTOMATIC |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>AUTOMATIC</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The module_update_policy is part of the base object.</p></div>

#### module_update_policy examples

<div class="field-examples" data-field-example="field-module-update-policy">

Request body example:

```json
{
  "module_update_policy": "2026-01-01T00:00:00Z"
}
```

Response field example:

```json
{
  "_ref": "grid:threatinsight/<object-reference>",
  "module_update_policy": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="grid-threatinsight-name"></span><span id="grid:threatinsight.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The Grid name.</p>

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

<p>The name is part of the base object.</p>
<p>The name cannot be updated.</p>
<p>name cannot be written.</p></div>

#### name examples

<div class="field-examples" data-field-example="field-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/grid:threatinsight?name=%3Cname%3E
```

Response field example:

```json
{
  "_ref": "grid:threatinsight/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-scheduled-allowlist-download">
<span id="scheduled-allowlist-download"></span><span id="grid-threatinsight-scheduled-allowlist-download"></span><span id="grid:threatinsight.scheduled_allowlist_download"></span>

<h3 id="field-scheduled-allowlist-download"><code>scheduled_allowlist_download</code></h3>

<p>Schedule setting for automatic allowlist update run</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-setting-schedule">Schedule Setting</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### scheduled_allowlist_download examples

<div class="field-examples" data-field-example="field-scheduled-allowlist-download">

Request body example:

```json
{
  "scheduled_allowlist_download": {"value":"<scheduled_allowlist_download>"}
}
```

Response field example:

```json
{
  "_ref": "grid:threatinsight/<object-reference>",
  "scheduled_allowlist_download": {"value":"<scheduled_allowlist_download>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-scheduled-download">
<span id="scheduled-download"></span><span id="grid-threatinsight-scheduled-download"></span><span id="grid:threatinsight.scheduled_download"></span>

<h3 id="field-scheduled-download"><code>scheduled_download</code></h3>

<p>The schedule settings for the threat insight module set download.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-setting-schedule">Schedule Setting</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### scheduled_download examples

<div class="field-examples" data-field-example="field-scheduled-download">

Request body example:

```json
{
  "scheduled_download": {"value":"<scheduled_download>"}
}
```

Response field example:

```json
{
  "_ref": "grid:threatinsight/<object-reference>",
  "scheduled_download": {"value":"<scheduled_download>"}
}
```

</div>

</section>

<div class="callout info"><strong>Function calls:</strong> Call object functions with <code>POST</code> and the method-specific <code>_function</code> option. Supply documented input fields either as query arguments or in the request body, but not both. See the <a href="/getting-started/methods/#function-calls">function-call method guide</a> for the general request pattern; the function sections below remain the authoritative source for object-specific inputs, outputs, and restrictions.</div>

<section id="function-calls">
<h2>Function Calls</h2>
<section id="download-threat-insight-allowlist-update">
<a id="grid-threatinsight-download-threat-insight-allowlist-update"></a><h3>download_threat_insight_allowlist_update</h3>
<p>Use this method to download and apply update for the threat insight
allowlist.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>is_allowlist</strong> ( Bool. ). This parameter is mandatory.
Parameter to differentiate whether it is allowlist or moduleset</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="download-threat-insight-moduleset-update">
<a id="grid-threatinsight-download-threat-insight-moduleset-update"></a><h3>download_threat_insight_moduleset_update</h3>
<p>Use this method to download and apply update for the threat insight
moduleset.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="move-blocklist-rpz-to-allow-list">
<a id="grid-threatinsight-move-blocklist-rpz-to-allow-list"></a><h3>move_blocklist_rpz_to_allow_list</h3>
<p>Use this function to replace blocklist RPZ with threat insight Allow lists.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>rpz_cnames</strong> ( A/An <a href="#legacy-link">record:rpz:cname</a> object array. ). This parameter is mandatory.
The list of RPZ CNAME records to be replaced with threat insight
allowlists.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="set-last-uploaded-threat-insight-moduleset">
<a id="grid-threatinsight-set-last-uploaded-threat-insight-moduleset"></a><h3>set_last_uploaded_threat_insight_moduleset</h3>
<p>Use this method to set last uploaded threat insight moduleset
and allowlist.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>moduleset_token</strong> ( String. ). This parameter is mandatory.
The token returned by <a href="/reference/objects/fileop/#fileop-uploadinit">the uploadinit function call in object fileop</a>.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="test-threat-insight-server-connectivity">
<a id="grid-threatinsight-test-threat-insight-server-connectivity"></a><h3>test_threat_insight_server_connectivity</h3>
<p>Use this method to test threat insight server connectivity.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>error_messages</strong> ( String array. )
The list of error messages for failed connectivty test.</p>
<p><strong>overall_status</strong> ( String. Valid values are: “FAILED”, “SUCCESS” )
The overall connectivity test status.</p>
</section>
<section id="update-threat-insight-moduleset">
<a id="grid-threatinsight-update-threat-insight-moduleset"></a><h3>update_threat_insight_moduleset</h3>
<p>Use this method to update threat insight moduleset
and allowlist.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-286-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-286-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-286-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-286-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-286-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-286-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-286-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-286-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-286-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-286-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-286-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-286-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-286-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-286-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:threatinsight?_return_fields=enable_auto_download%2Cenable_scheduled_download%2Cmodule_update_policy%2Cname&_max_results=25"
```

</div>
<div id="tabs-286-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-286-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:threatinsight?_return_fields=enable_auto_download%2Cenable_scheduled_download%2Cmodule_update_policy%2Cname&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-286-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-286-python-tab" data-language="python">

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
    "grid:threatinsight",
    params={"_return_fields": "enable_auto_download,enable_scheduled_download,module_update_policy,name", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-286-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-286-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/grid:threatinsight?_return_fields=enable_auto_download%2Cenable_scheduled_download%2Cmodule_update_policy%2Cname&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-286-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-286-go-tab" data-language="go">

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

    object := newWAPIObject("grid:threatinsight", []string{"enable_auto_download", "enable_scheduled_download", "module_update_policy", "name"}, nil)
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
<div id="tabs-286-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-286-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/grid:threatinsight", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "enable_auto_download,enable_scheduled_download,module_update_policy,name"), ("_max_results", "25")])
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
<button id="tabs-287-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-287-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-287-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-287-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-287-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-287-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-287-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-287-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-287-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-287-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-287-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-287-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-287-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-287-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "allowlist_update_policy": "2026-01-01T00:00:00Z",   "configure_domain_collapsing": true }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-287-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-287-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "allowlist_update_policy": "2026-01-01T00:00:00Z",   "configure_domain_collapsing": true }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-287-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-287-python-tab" data-language="python">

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
  "allowlist_update_policy": "2026-01-01T00:00:00Z",
  "configure_domain_collapsing": True
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-287-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-287-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "allowlist_update_policy": "2026-01-01T00:00:00Z",
  "configure_domain_collapsing": true
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-287-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-287-go-tab" data-language="go">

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
  "allowlist_update_policy": "2026-01-01T00:00:00Z",
  "configure_domain_collapsing": true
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
<div id="tabs-287-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-287-rust-tab" data-language="rust">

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
  "allowlist_update_policy": "2026-01-01T00:00:00Z",
  "configure_domain_collapsing": true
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
    "_ref": "grid:threatinsight/<object-reference>",
    "allowlist_update_policy": "2026-01-01T00:00:00Z"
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
<tr class="row-even"><td><p>allowlist_update_policy</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>configure_domain_collapsing</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>current_allowlist</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>current_moduleset</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns_tunnel_block_list_rpz_zones</p></td>
<td><p>[obj]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>domain_collapsing_level</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_allowlist_auto_download</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_allowlist_scheduled_download</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_auto_download</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_scheduled_download</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>last_allowlist_update_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>last_allowlist_update_version</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>last_checked_for_allowlist_update</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>last_checked_for_package_update</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>last_checked_for_update</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>last_module_update_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>last_module_update_version</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>last_updated_package_version</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>module_update_policy</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>scheduled_allowlist_download</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>scheduled_download</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
