---
layout: "layouts/object.njk"
title: "admingroup : Admin Group object."
objectName: "admingroup"
objectTitle: "Admin Group object"
description: "An Admin Group object creates and manages a local admin group on the Infoblox appliance. The privileges and properties that are set for the group apply to all the admin accounts that are assigned to the group."
sourcePath: "objects/admingroup.html"
permalink: "/reference/objects/admingroup/index.html"
---

<span id="module-admingroup"></span><span id="admingroup-admin-group-object"></span>

## Object reference

<p>References to admingroup are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/admingroup` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/admingroup` | Create operation against the object collection. Request body contains writable fields. |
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

- `name`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`access_method`](#field-access-method) | Enum values array. Valid values are: API CLI CLOUD_API GUI TAXII | Optional/conditional | Yes | Yes | No |
| [`admin_set_commands`](#field-admin-set-commands) | A <a href="/reference/structs/#struct-admingroup-adminsetcommands">Set commands</a> struct. | Optional/conditional | Yes | Yes | No |
| [`admin_show_commands`](#field-admin-show-commands) | A <a href="/reference/structs/#struct-admingroup-adminshowcommands">Show commands</a> struct. | Optional/conditional | Yes | Yes | No |
| [`admin_toplevel_commands`](#field-admin-toplevel-commands) | A <a href="/reference/structs/#struct-admingroup-admintoplevelcommands">Toplevel commands</a> struct. | Optional/conditional | Yes | Yes | No |
| [`cloud_set_commands`](#field-cloud-set-commands) | A <a href="/reference/structs/#struct-admingroup-cloudsetcommands">Set commands</a> struct. | Optional/conditional | Yes | Yes | No |
| [`cloud_show_commands`](#field-cloud-show-commands) | A <a href="/reference/structs/#struct-admingroup-cloudshowcommands">Show commands</a> struct. | Optional/conditional | Yes | Yes | No |
| [`comment`](#field-comment) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`database_set_commands`](#field-database-set-commands) | A <a href="/reference/structs/#struct-admingroup-databasesetcommands">Set commands</a> struct. | Optional/conditional | Yes | Yes | No |
| [`database_show_commands`](#field-database-show-commands) | A <a href="/reference/structs/#struct-admingroup-databaseshowcommands">Show commands</a> struct. | Optional/conditional | Yes | Yes | No |
| [`dhcp_set_commands`](#field-dhcp-set-commands) | A <a href="/reference/structs/#struct-admingroup-dhcpsetcommands">Set commands</a> struct. | Optional/conditional | Yes | Yes | No |
| [`dhcp_show_commands`](#field-dhcp-show-commands) | A <a href="/reference/structs/#struct-admingroup-dhcpshowcommands">show commands</a> struct. | Optional/conditional | Yes | Yes | No |
| [`disable`](#field-disable) | Bool. | Optional/conditional | Yes | Yes | No |
| [`disable_concurrent_login`](#field-disable-concurrent-login) | Bool. | Optional/conditional | Yes | Yes | No |
| [`dns_set_commands`](#field-dns-set-commands) | A <a href="/reference/structs/#struct-admingroup-dnssetcommands">Set commands</a> struct. | Optional/conditional | Yes | Yes | No |
| [`dns_show_commands`](#field-dns-show-commands) | A <a href="/reference/structs/#struct-admingroup-dnsshowcommands">Show commands</a> struct. | Optional/conditional | Yes | Yes | No |
| [`dns_toplevel_commands`](#field-dns-toplevel-commands) | A <a href="/reference/structs/#struct-admingroup-dnstoplevelcommands">Toplevel commands</a> struct. | Optional/conditional | Yes | Yes | No |
| [`docker_set_commands`](#field-docker-set-commands) | A <a href="/reference/structs/#struct-admingroup-dockersetcommands">Set commands</a> struct. | Optional/conditional | Yes | Yes | No |
| [`docker_show_commands`](#field-docker-show-commands) | A <a href="/reference/structs/#struct-admingroup-dockershowcommands">Show commands</a> struct. | Optional/conditional | Yes | Yes | No |
| [`email_addresses`](#field-email-addresses) | String array. | Optional/conditional | Yes | Yes | No |
| [`enable_restricted_user_access`](#field-enable-restricted-user-access) | Bool. | Optional/conditional | Yes | Yes | No |
| [`extattrs`](#field-extattrs) | Extensible attributes. This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. | Optional/conditional | Yes | Yes | Yes |
| [`grid_set_commands`](#field-grid-set-commands) | A <a href="/reference/structs/#struct-admingroup-gridsetcommands">Set commands</a> struct. | Optional/conditional | Yes | Yes | No |
| [`grid_show_commands`](#field-grid-show-commands) | A <a href="/reference/structs/#struct-admingroup-gridshowcommands">Show commands</a> struct. | Optional/conditional | Yes | Yes | No |
| [`inactivity_lockout_setting`](#field-inactivity-lockout-setting) | An <a href="/reference/structs/#struct-setting-inactivelockout">Inactivity Lockout settings</a> struct. | Optional/conditional | Yes | Yes | No |
| [`licensing_set_commands`](#field-licensing-set-commands) | A <a href="/reference/structs/#struct-admingroup-licensingsetcommands">Set commands</a> struct. | Optional/conditional | Yes | Yes | No |
| [`licensing_show_commands`](#field-licensing-show-commands) | A <a href="/reference/structs/#struct-admingroup-licensingshowcommands">Show commands</a> struct. | Optional/conditional | Yes | Yes | No |
| [`lockout_setting`](#field-lockout-setting) | A <a href="/reference/structs/#struct-admingroup-lockoutsetting">lockout_setting</a> struct. | Optional/conditional | Yes | Yes | No |
| [`machine_control_toplevel_commands`](#field-machine-control-toplevel-commands) | A <a href="/reference/structs/#struct-admingroup-machinecontroltoplevelcommands">Toplevel commands</a> struct. | Optional/conditional | Yes | Yes | No |
| [`name`](#field-name) | String. Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`networking_set_commands`](#field-networking-set-commands) | A <a href="/reference/structs/#struct-admingroup-networkingsetcommands">Set commands</a> struct. | Optional/conditional | Yes | Yes | No |
| [`networking_show_commands`](#field-networking-show-commands) | A <a href="/reference/structs/#struct-admingroup-networkingshowcommands">Show commands</a> struct. | Optional/conditional | Yes | Yes | No |
| [`password_setting`](#field-password-setting) | A <a href="/reference/structs/#struct-admingroup-passwordsetting">Password settings</a> struct. | Optional/conditional | Yes | Yes | No |
| [`roles`](#field-roles) | String array. | Optional/conditional | Yes | Yes | Yes |
| [`saml_setting`](#field-saml-setting) | A <a href="/reference/structs/#struct-admingroup-samlsetting">SAML settings</a> struct. | Optional/conditional | Yes | Yes | No |
| [`security_set_commands`](#field-security-set-commands) | A <a href="/reference/structs/#struct-admingroup-securitysetcommands">Set commands</a> struct. | Optional/conditional | Yes | Yes | No |
| [`security_show_commands`](#field-security-show-commands) | A <a href="/reference/structs/#struct-admingroup-securityshowcommands">Show commands</a> struct. | Optional/conditional | Yes | Yes | No |
| [`superuser`](#field-superuser) | Bool. | Optional/conditional | Yes | Yes | Yes |
| [`trouble_shooting_toplevel_commands`](#field-trouble-shooting-toplevel-commands) | A <a href="/reference/structs/#struct-admingroup-troubleshootingtoplevelcommands">Toplevel commands</a> struct. | Optional/conditional | Yes | Yes | No |
| [`use_account_inactivity_lockout_enable`](#field-use-account-inactivity-lockout-enable) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_disable_concurrent_login`](#field-use-disable-concurrent-login) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_lockout_setting`](#field-use-lockout-setting) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_password_setting`](#field-use-password-setting) | Bool. | Optional/conditional | Yes | Yes | No |
| [`user_access`](#field-user-access) | An <a href="/reference/structs/#struct-addressac">Address ac</a> struct array. | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-access-method">
<span id="access-method"></span><span id="admingroup-access-method"></span><span id="admingroup.access_method"></span>

<h3 id="field-access-method"><code>access_method</code></h3>

<p>Access methods specify whether an admin group can use the GUI and
the API to access the appliance or to send Taxii messages to the
appliance. Note that API includes both the
Perl API and RESTful API.</p>

| Attribute | Value |
|---|---|
| Type | Enum values array. Valid values are: API CLI CLOUD_API GUI TAXII |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | [‘GUI’, ‘API’, ‘TAXII’, ‘CLI’] |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>[‘GUI’, ‘API’, ‘TAXII’, ‘CLI’]</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### access_method examples

<div class="field-examples" data-field-example="field-access-method">

Request body example:

```json
{
  "access_method": ["<access_method>"]
}
```

Response field example:

```json
{
  "_ref": "admingroup/<object-reference>",
  "access_method": ["<access_method>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-admin-set-commands">
<span id="admin-set-commands"></span><span id="admingroup-admin-set-commands"></span><span id="admingroup.admin_set_commands"></span>

<h3 id="field-admin-set-commands"><code>admin_set_commands</code></h3>

<p>Admin set commands for the admin command group.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-admingroup-adminsetcommands">Set commands</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;set_admin_group_acl&#39;: False,
&#39;set_analytics_database_dump&#39;: False,
&#39;set_analytics_parameter&#39;: False,
&#39;set_bfd&#39;: False,
&#39;set_bgp&#39;: False,
&#39;set_clean_mscache&#39;: False,
&#39;set_collect_old_logs&#39;: False,
&#39;set_core_files_quota&#39;: False,
&#39;set_debug&#39;: False,
&#39;set_delete_tasks_interval&#39;: False,
&#39;set_disable_gui_one_click_support&#39;: False,
&#39;set_enable_doh_key_logging&#39;: False,
&#39;set_enable_dot_key_logging&#39;: False,
&#39;set_expertmode&#39;: False,
&#39;set_hardware_type&#39;: False,
&#39;set_hotfix&#39;: False,
&#39;set_hsm_group&#39;: False,
&#39;set_hw_ident&#39;: False,
&#39;set_ibtrap&#39;: False,
&#39;set_lines&#39;: False,
&#39;set_maintenancemode&#39;: False,
&#39;set_mgm&#39;: False,
&#39;set_ms_max_connection&#39;: False,
&#39;set_nosafemode&#39;: False,
&#39;set_ntp_stratum&#39;: False,
&#39;set_ocsp&#39;: False,
&#39;set_pc_domain&#39;: False,
&#39;set_query_logging_warnings&#39;: False,
&#39;set_report_frequency&#39;: False,
&#39;set_safemode&#39;: False,
&#39;set_scheduled&#39;: False,
&#39;set_snmptrap&#39;: False,
&#39;set_sysname&#39;: False,
&#39;set_term&#39;: False,
&#39;set_thresholdtrap&#39;: False,
&#39;set_transfer_reporting_data&#39;: False,
&#39;set_transfer_supportbundle&#39;: False,
&#39;set_wred&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### admin_set_commands examples

<div class="field-examples" data-field-example="field-admin-set-commands">

Request body example:

```json
{
  "admin_set_commands": {"value":"<admin_set_commands>"}
}
```

Response field example:

```json
{
  "_ref": "admingroup/<object-reference>",
  "admin_set_commands": {"value":"<admin_set_commands>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-admin-show-commands">
<span id="admin-show-commands"></span><span id="admingroup-admin-show-commands"></span><span id="admingroup.admin_show_commands"></span>

<h3 id="field-admin-show-commands"><code>admin_show_commands</code></h3>

<p>Admin show commands for the admin command group.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-admingroup-adminshowcommands">Show commands</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;show_admin_group_acl&#39;: False,
&#39;show_analytics_database_dumps&#39;: False,
&#39;show_arp&#39;: False,
&#39;show_bfd&#39;: False,
&#39;show_bgp&#39;: False,
&#39;show_capacity&#39;: False,
&#39;show_clusterd_info&#39;: False,
&#39;show_config&#39;: False,
&#39;show_cores&#39;: False,
&#39;show_coresummary&#39;: False,
&#39;show_cpu&#39;: False,
&#39;show_csp_threat_db&#39;: False,
&#39;show_date&#39;: False,
&#39;show_debug&#39;: False,
&#39;show_delete_tasks_interval&#39;: False,
&#39;show_disk&#39;: False,
&#39;show_hardware_type&#39;: False,
&#39;show_hsm_group&#39;: False,
&#39;show_hsm_info&#39;: False,
&#39;show_hw_ident&#39;: False,
&#39;show_hwid&#39;: False,
&#39;show_ibtrap&#39;: False,
&#39;show_log&#39;: False,
&#39;show_logfiles&#39;: False,
&#39;show_memory&#39;: False,
&#39;show_ntp&#39;: False,
&#39;show_ntp_stratum&#39;: False,
&#39;show_pc_domain&#39;: False,
&#39;show_pmap&#39;: False,
&#39;show_process&#39;: False,
&#39;show_pstack&#39;: False,
&#39;show_query_logging_warnings&#39;: False,
&#39;show_report_frequency&#39;: False,
&#39;show_safenet_support_info&#39;: False,
&#39;show_scheduled&#39;: False,
&#39;show_snmp&#39;: False,
&#39;show_status&#39;: False,
&#39;show_tech_support&#39;: False,
&#39;show_temperature&#39;: False,
&#39;show_thresholdtrap&#39;: False,
&#39;show_upgrade_history&#39;: False,
&#39;show_uptime&#39;: False,
&#39;show_version&#39;: False,
&#39;show_wred_stats&#39;: False,
&#39;show_wred_status&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### admin_show_commands examples

<div class="field-examples" data-field-example="field-admin-show-commands">

Request body example:

```json
{
  "admin_show_commands": {"value":"<admin_show_commands>"}
}
```

Response field example:

```json
{
  "_ref": "admingroup/<object-reference>",
  "admin_show_commands": {"value":"<admin_show_commands>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-admin-toplevel-commands">
<span id="admin-toplevel-commands"></span><span id="admingroup-admin-toplevel-commands"></span><span id="admingroup.admin_toplevel_commands"></span>

<h3 id="field-admin-toplevel-commands"><code>admin_toplevel_commands</code></h3>

<p>Admin_toplevel commands for the admin command group</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-admingroup-admintoplevelcommands">Toplevel commands</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;iostat&#39;: False,
&#39;netstat&#39;: False,
&#39;ps&#39;: False,
&#39;rndc&#39;: False,
&#39;sar&#39;: False,
&#39;synctime&#39;: False,
&#39;tcpdump&#39;: False,
&#39;vmstat&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### admin_toplevel_commands examples

<div class="field-examples" data-field-example="field-admin-toplevel-commands">

Request body example:

```json
{
  "admin_toplevel_commands": {"value":"<admin_toplevel_commands>"}
}
```

Response field example:

```json
{
  "_ref": "admingroup/<object-reference>",
  "admin_toplevel_commands": {"value":"<admin_toplevel_commands>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cloud-set-commands">
<span id="cloud-set-commands"></span><span id="admingroup-cloud-set-commands"></span><span id="admingroup.cloud_set_commands"></span>

<h3 id="field-cloud-set-commands"><code>cloud_set_commands</code></h3>

<p>Cloud set commands for the cloud command group.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-admingroup-cloudsetcommands">Set commands</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;set_cloud_services_portal&#39;: False,
&#39;set_cloud_services_portal_force_refresh&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### cloud_set_commands examples

<div class="field-examples" data-field-example="field-cloud-set-commands">

Request body example:

```json
{
  "cloud_set_commands": {"value":"<cloud_set_commands>"}
}
```

Response field example:

```json
{
  "_ref": "admingroup/<object-reference>",
  "cloud_set_commands": {"value":"<cloud_set_commands>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cloud-show-commands">
<span id="cloud-show-commands"></span><span id="admingroup-cloud-show-commands"></span><span id="admingroup.cloud_show_commands"></span>

<h3 id="field-cloud-show-commands"><code>cloud_show_commands</code></h3>

<p>Cloud show commands for admin group</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-admingroup-cloudshowcommands">Show commands</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>{&#39;show_cloud_services_portal&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### cloud_show_commands examples

<div class="field-examples" data-field-example="field-cloud-show-commands">

Request body example:

```json
{
  "cloud_show_commands": {"value":"<cloud_show_commands>"}
}
```

Response field example:

```json
{
  "_ref": "admingroup/<object-reference>",
  "cloud_show_commands": {"value":"<cloud_show_commands>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="admingroup-comment"></span><span id="admingroup.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>Comment for the Admin Group; maximum 256 characters.</p>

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
GET https://<host>/wapi/v2.13.7/admingroup?comment=%3Ccomment%3E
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
  "_ref": "admingroup/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-database-set-commands">
<span id="database-set-commands"></span><span id="admingroup-database-set-commands"></span><span id="admingroup.database_set_commands"></span>

<h3 id="field-database-set-commands"><code>database_set_commands</code></h3>

<p>Database show commands for admin group.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-admingroup-databasesetcommands">Set commands</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;set_circ_txn_trace&#39;: False,
&#39;set_database_transfer&#39;: False,
&#39;set_db_rollover&#39;: False,
&#39;set_db_snapshot&#39;: False,
&#39;set_dbsize&#39;: False,
&#39;set_debug_tools&#39;: False,
&#39;set_named_max_journal_size&#39;: False,
&#39;set_txn_trace&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### database_set_commands examples

<div class="field-examples" data-field-example="field-database-set-commands">

Request body example:

```json
{
  "database_set_commands": {"value":"<database_set_commands>"}
}
```

Response field example:

```json
{
  "_ref": "admingroup/<object-reference>",
  "database_set_commands": {"value":"<database_set_commands>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-database-show-commands">
<span id="database-show-commands"></span><span id="admingroup-database-show-commands"></span><span id="admingroup.database_show_commands"></span>

<h3 id="field-database-show-commands"><code>database_show_commands</code></h3>

<p>Database show commands for the database command</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-admingroup-databaseshowcommands">Show commands</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;show_backup&#39;: False,
&#39;show_database_transfer_status&#39;: False,
&#39;show_db_ph&#39;: False,
&#39;show_dbsize&#39;: False,
&#39;show_ibdbstat&#39;: False,
&#39;show_named_max_journal_size&#39;: False,
&#39;show_txn_trace&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### database_show_commands examples

<div class="field-examples" data-field-example="field-database-show-commands">

Request body example:

```json
{
  "database_show_commands": {"value":"<database_show_commands>"}
}
```

Response field example:

```json
{
  "_ref": "admingroup/<object-reference>",
  "database_show_commands": {"value":"<database_show_commands>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dhcp-set-commands">
<span id="dhcp-set-commands"></span><span id="admingroup-dhcp-set-commands"></span><span id="admingroup.dhcp_set_commands"></span>

<h3 id="field-dhcp-set-commands"><code>dhcp_set_commands</code></h3>

<p>Dhcp set commands for the dhcp command group.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-admingroup-dhcpsetcommands">Set commands</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;set_dhcpd_recv_sock_buf_size&#39;: False,
&#39;set_log_txn_id&#39;: False,
&#39;set_overload_bootp&#39;: False,
&#39;set_regenerate_dhcp_updater_keys&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### dhcp_set_commands examples

<div class="field-examples" data-field-example="field-dhcp-set-commands">

Request body example:

```json
{
  "dhcp_set_commands": {"value":"<dhcp_set_commands>"}
}
```

Response field example:

```json
{
  "_ref": "admingroup/<object-reference>",
  "dhcp_set_commands": {"value":"<dhcp_set_commands>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dhcp-show-commands">
<span id="dhcp-show-commands"></span><span id="admingroup-dhcp-show-commands"></span><span id="admingroup.dhcp_show_commands"></span>

<h3 id="field-dhcp-show-commands"><code>dhcp_show_commands</code></h3>

<p>Dhcp show commands for the dhcp command group.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-admingroup-dhcpshowcommands">show commands</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;show_dhcpd_recv_sock_buf_size&#39;: False,
&#39;show_log_txn_id&#39;: False,
&#39;show_overload_bootp&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### dhcp_show_commands examples

<div class="field-examples" data-field-example="field-dhcp-show-commands">

Request body example:

```json
{
  "dhcp_show_commands": {"value":"<dhcp_show_commands>"}
}
```

Response field example:

```json
{
  "_ref": "admingroup/<object-reference>",
  "dhcp_show_commands": {"value":"<dhcp_show_commands>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disable">
<span id="disable"></span><span id="admingroup-disable"></span><span id="admingroup.disable"></span>

<h3 id="field-disable"><code>disable</code></h3>

<p>Determines whether the Admin Group is disabled or not. When this is set
to False, the Admin Group is enabled.</p>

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



#### disable examples

<div class="field-examples" data-field-example="field-disable">

Request body example:

```json
{
  "disable": true
}
```

Response field example:

```json
{
  "_ref": "admingroup/<object-reference>",
  "disable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disable-concurrent-login">
<span id="disable-concurrent-login"></span><span id="admingroup-disable-concurrent-login"></span><span id="admingroup.disable_concurrent_login"></span>

<h3 id="field-disable-concurrent-login"><code>disable_concurrent_login</code></h3>

<p>Disable concurrent login feature</p>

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



#### disable_concurrent_login examples

<div class="field-examples" data-field-example="field-disable-concurrent-login">

Request body example:

```json
{
  "disable_concurrent_login": true
}
```

Response field example:

```json
{
  "_ref": "admingroup/<object-reference>",
  "disable_concurrent_login": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-set-commands">
<span id="dns-set-commands"></span><span id="admingroup-dns-set-commands"></span><span id="admingroup.dns_set_commands"></span>

<h3 id="field-dns-set-commands"><code>dns_set_commands</code></h3>

<p>Dns set commands for the dns command group.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-admingroup-dnssetcommands">Set commands</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;set_allow_query_domain&#39;: False,
&#39;set_dns&#39;: False,
&#39;set_dns_accel&#39;: False,
&#39;set_dns_accel_debug&#39;: False,
&#39;set_dns_auto_gen&#39;: False,
&#39;set_dns_rrl&#39;: False,
&#39;set_enable_match_recursive_only&#39;: False,
&#39;set_log_guest_lookups&#39;: False,
&#39;set_max_recursion_depth&#39;: False,
&#39;set_max_recursion_queries&#39;: False,
&#39;set_monitor&#39;: False,
&#39;set_ms_dns_reports_sync_interval&#39;: False,
&#39;set_ms_sticky_ip&#39;: False,
&#39;set_restart_anycast_with_dns_restart&#39;: False,
&#39;set_rpz_add_soa&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### dns_set_commands examples

<div class="field-examples" data-field-example="field-dns-set-commands">

Request body example:

```json
{
  "dns_set_commands": {"value":"<dns_set_commands>"}
}
```

Response field example:

```json
{
  "_ref": "admingroup/<object-reference>",
  "dns_set_commands": {"value":"<dns_set_commands>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-show-commands">
<span id="dns-show-commands"></span><span id="admingroup-dns-show-commands"></span><span id="admingroup.dns_show_commands"></span>

<h3 id="field-dns-show-commands"><code>dns_show_commands</code></h3>

<p>Dns show commands for the dns command group.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-admingroup-dnsshowcommands">Show commands</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;show_allow_query_domain&#39;: False,
&#39;show_allow_query_domain_views&#39;: False,
&#39;show_dns&#39;: False,
&#39;show_dns_accel&#39;: False,
&#39;show_dns_accel_debug&#39;: False,
&#39;show_dns_rrl&#39;: False,
&#39;show_dtc_ea&#39;: False,
&#39;show_dtc_geoip&#39;: False,
&#39;show_enable_match_recursive_only&#39;: False,
&#39;show_log_guest_lookups&#39;: False,
&#39;show_max_recursion_depth&#39;: False,
&#39;show_max_recursion_queries&#39;: False,
&#39;show_monitor&#39;: False,
&#39;show_ms_sticky_ip&#39;: False,
&#39;show_query_capture&#39;: False,
&#39;show_restart_anycast_with_dns_restart&#39;: False,
&#39;show_rpz_add_soa&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### dns_show_commands examples

<div class="field-examples" data-field-example="field-dns-show-commands">

Request body example:

```json
{
  "dns_show_commands": {"value":"<dns_show_commands>"}
}
```

Response field example:

```json
{
  "_ref": "admingroup/<object-reference>",
  "dns_show_commands": {"value":"<dns_show_commands>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-toplevel-commands">
<span id="dns-toplevel-commands"></span><span id="admingroup-dns-toplevel-commands"></span><span id="admingroup.dns_toplevel_commands"></span>

<h3 id="field-dns-toplevel-commands"><code>dns_toplevel_commands</code></h3>

<p>Dns toplevel commands for the dns command group.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-admingroup-dnstoplevelcommands">Toplevel commands</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;ddns_add&#39;: False,
&#39;ddns_delete&#39;: False,
&#39;delete&#39;: False,
&#39;dns_a_record_delete&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### dns_toplevel_commands examples

<div class="field-examples" data-field-example="field-dns-toplevel-commands">

Request body example:

```json
{
  "dns_toplevel_commands": {"value":"<dns_toplevel_commands>"}
}
```

Response field example:

```json
{
  "_ref": "admingroup/<object-reference>",
  "dns_toplevel_commands": {"value":"<dns_toplevel_commands>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-docker-set-commands">
<span id="docker-set-commands"></span><span id="admingroup-docker-set-commands"></span><span id="admingroup.docker_set_commands"></span>

<h3 id="field-docker-set-commands"><code>docker_set_commands</code></h3>

<p>Docker set commands for the dcoker command group.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-admingroup-dockersetcommands">Set commands</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>{&#39;set_docker_bridge&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### docker_set_commands examples

<div class="field-examples" data-field-example="field-docker-set-commands">

Request body example:

```json
{
  "docker_set_commands": {"value":"<docker_set_commands>"}
}
```

Response field example:

```json
{
  "_ref": "admingroup/<object-reference>",
  "docker_set_commands": {"value":"<docker_set_commands>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-docker-show-commands">
<span id="docker-show-commands"></span><span id="admingroup-docker-show-commands"></span><span id="admingroup.docker_show_commands"></span>

<h3 id="field-docker-show-commands"><code>docker_show_commands</code></h3>

<p>Docker show commands for the dcoker command group.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-admingroup-dockershowcommands">Show commands</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>{&#39;show_docker_bridge&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### docker_show_commands examples

<div class="field-examples" data-field-example="field-docker-show-commands">

Request body example:

```json
{
  "docker_show_commands": {"value":"<docker_show_commands>"}
}
```

Response field example:

```json
{
  "_ref": "admingroup/<object-reference>",
  "docker_show_commands": {"value":"<docker_show_commands>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-email-addresses">
<span id="email-addresses"></span><span id="admingroup-email-addresses"></span><span id="admingroup.email_addresses"></span>

<h3 id="field-email-addresses"><code>email_addresses</code></h3>

<p>The e-mail addresses for the Admin Group.</p>

| Attribute | Value |
|---|---|
| Type | String array. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### email_addresses examples

<div class="field-examples" data-field-example="field-email-addresses">

Request body example:

```json
{
  "email_addresses": ["<email_addresses>"]
}
```

Response field example:

```json
{
  "_ref": "admingroup/<object-reference>",
  "email_addresses": ["<email_addresses>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-restricted-user-access">
<span id="enable-restricted-user-access"></span><span id="admingroup-enable-restricted-user-access"></span><span id="admingroup.enable_restricted_user_access"></span>

<h3 id="field-enable-restricted-user-access"><code>enable_restricted_user_access</code></h3>

<p>Determines whether the restrictions will be applied to the admin
connector level for users of this Admin Group.</p>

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



#### enable_restricted_user_access examples

<div class="field-examples" data-field-example="field-enable-restricted-user-access">

Request body example:

```json
{
  "enable_restricted_user_access": true
}
```

Response field example:

```json
{
  "_ref": "admingroup/<object-reference>",
  "enable_restricted_user_access": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-extattrs">
<span id="extattrs"></span><span id="admingroup-extattrs"></span><span id="admingroup.extattrs"></span>

<h3 id="field-extattrs"><code>extattrs</code></h3>

<p>Extensible attributes associated with the object.</p>
<p>For valid values for extensible attributes,
see <a href="/reference/extensible-attribute-reference/#extattrs-values">the following information</a>.</p>

| Attribute | Value |
|---|---|
| Type | Extensible attributes. This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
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
GET https://<host>/wapi/v2.13.7/admingroup?extattrs=%3Cextattrs%3E
```

Request body example:

```json
{
  "extattrs": {"<attribute-name>": {"value": "<value>"}}
}
```

Response field example:

```json
{
  "_ref": "admingroup/<object-reference>",
  "extattrs": {"<attribute-name>": {"value": "<value>"}}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-grid-set-commands">
<span id="grid-set-commands"></span><span id="admingroup-grid-set-commands"></span><span id="admingroup.grid_set_commands"></span>

<h3 id="field-grid-set-commands"><code>grid_set_commands</code></h3>

<p>Grid set commands for the grid command group.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-admingroup-gridsetcommands">Set commands</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;set_default_revert_window&#39;: False,
&#39;set_dscp&#39;: False,
&#39;set_membership&#39;: False,
&#39;set_nogrid&#39;: False,
&#39;set_nomastergrid&#39;: False,
&#39;set_promote_master&#39;: False,
&#39;set_revert_grid&#39;: False,
&#39;set_token&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### grid_set_commands examples

<div class="field-examples" data-field-example="field-grid-set-commands">

Request body example:

```json
{
  "grid_set_commands": {"value":"<grid_set_commands>"}
}
```

Response field example:

```json
{
  "_ref": "admingroup/<object-reference>",
  "grid_set_commands": {"value":"<grid_set_commands>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-grid-show-commands">
<span id="grid-show-commands"></span><span id="admingroup-grid-show-commands"></span><span id="admingroup.grid_show_commands"></span>

<h3 id="field-grid-show-commands"><code>grid_show_commands</code></h3>

<p>Show commands for the grid command group.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-admingroup-gridshowcommands">Show commands</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>{&#39;show_token&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### grid_show_commands examples

<div class="field-examples" data-field-example="field-grid-show-commands">

Request body example:

```json
{
  "grid_show_commands": {"value":"<grid_show_commands>"}
}
```

Response field example:

```json
{
  "_ref": "admingroup/<object-reference>",
  "grid_show_commands": {"value":"<grid_show_commands>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-inactivity-lockout-setting">
<span id="inactivity-lockout-setting"></span><span id="admingroup-inactivity-lockout-setting"></span><span id="admingroup.inactivity_lockout_setting"></span>

<h3 id="field-inactivity-lockout-setting"><code>inactivity_lockout_setting</code></h3>

<p>The Admin group inactivity lockout settings.</p>

| Attribute | Value |
|---|---|
| Type | An <a href="/reference/structs/#struct-setting-inactivelockout">Inactivity Lockout settings</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;account_inactivity_lockout_enable&#39;: False,
&#39;inactive_days&#39;: 30,
&#39;reactivate_via_remote_console_enable&#39;: True,
&#39;reactivate_via_serial_console_enable&#39;: True,
&#39;reminder_days&#39;: 15}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>inactivity_lockout_setting is associated with the field <a href="/reference/objects/admingroup/#admingroup-use-account-inactivity-lockout-enable">use_account_inactivity_lockout_enable</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### inactivity_lockout_setting examples

<div class="field-examples" data-field-example="field-inactivity-lockout-setting">

Request body example:

```json
{
  "inactivity_lockout_setting": {"value":"<inactivity_lockout_setting>"}
}
```

Response field example:

```json
{
  "_ref": "admingroup/<object-reference>",
  "inactivity_lockout_setting": {"value":"<inactivity_lockout_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-licensing-set-commands">
<span id="licensing-set-commands"></span><span id="admingroup-licensing-set-commands"></span><span id="admingroup.licensing_set_commands"></span>

<h3 id="field-licensing-set-commands"><code>licensing_set_commands</code></h3>

<p>Set commands for the licensing command group.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-admingroup-licensingsetcommands">Set commands</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;set_license&#39;: False,
&#39;set_reporting_reset_license&#39;: False,
&#39;set_temp_license&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### licensing_set_commands examples

<div class="field-examples" data-field-example="field-licensing-set-commands">

Request body example:

```json
{
  "licensing_set_commands": {"value":"<licensing_set_commands>"}
}
```

Response field example:

```json
{
  "_ref": "admingroup/<object-reference>",
  "licensing_set_commands": {"value":"<licensing_set_commands>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-licensing-show-commands">
<span id="licensing-show-commands"></span><span id="admingroup-licensing-show-commands"></span><span id="admingroup.licensing_show_commands"></span>

<h3 id="field-licensing-show-commands"><code>licensing_show_commands</code></h3>

<p>Show commands for the licensing command group.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-admingroup-licensingshowcommands">Show commands</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;show_license&#39;: False,
&#39;show_license_pool_container&#39;: False,
&#39;show_license_uid&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### licensing_show_commands examples

<div class="field-examples" data-field-example="field-licensing-show-commands">

Request body example:

```json
{
  "licensing_show_commands": {"value":"<licensing_show_commands>"}
}
```

Response field example:

```json
{
  "_ref": "admingroup/<object-reference>",
  "licensing_show_commands": {"value":"<licensing_show_commands>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-lockout-setting">
<span id="lockout-setting"></span><span id="admingroup-lockout-setting"></span><span id="admingroup.lockout_setting"></span>

<h3 id="field-lockout-setting"><code>lockout_setting</code></h3>

<p>This struct specifies security policy settings
in admin group.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-admingroup-lockoutsetting">lockout_setting</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;enable_sequential_failed_login_attempts_lockout&#39;: False,
&#39;failed_lockout_duration&#39;: 5,
&#39;never_unlock_user&#39;: False,
&#39;sequential_attempts&#39;: 5}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>lockout_setting is associated with the field <a href="/reference/objects/admingroup/#admingroup-use-lockout-setting">use_lockout_setting</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### lockout_setting examples

<div class="field-examples" data-field-example="field-lockout-setting">

Request body example:

```json
{
  "lockout_setting": {"value":"<lockout_setting>"}
}
```

Response field example:

```json
{
  "_ref": "admingroup/<object-reference>",
  "lockout_setting": {"value":"<lockout_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-machine-control-toplevel-commands">
<span id="machine-control-toplevel-commands"></span><span id="admingroup-machine-control-toplevel-commands"></span><span id="admingroup.machine_control_toplevel_commands"></span>

<h3 id="field-machine-control-toplevel-commands"><code>machine_control_toplevel_commands</code></h3>

<p>Machine control toplevel commands for the machine control command group.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-admingroup-machinecontroltoplevelcommands">Toplevel commands</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>{&#39;reboot&#39;: False, &#39;reset&#39;: False, &#39;restart&#39;: False, &#39;shutdown&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### machine_control_toplevel_commands examples

<div class="field-examples" data-field-example="field-machine-control-toplevel-commands">

Request body example:

```json
{
  "machine_control_toplevel_commands": {"value":"<machine_control_toplevel_commands>"}
}
```

Response field example:

```json
{
  "_ref": "admingroup/<object-reference>",
  "machine_control_toplevel_commands": {"value":"<machine_control_toplevel_commands>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="admingroup-name"></span><span id="admingroup.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The name of the Admin Group.</p>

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
GET https://<host>/wapi/v2.13.7/admingroup?name=%3Cname%3E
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
  "_ref": "admingroup/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-networking-set-commands">
<span id="networking-set-commands"></span><span id="admingroup-networking-set-commands"></span><span id="admingroup.networking_set_commands"></span>

<h3 id="field-networking-set-commands"><code>networking_set_commands</code></h3>

<p>Set commands for the networking command group.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-admingroup-networkingsetcommands">Set commands</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;set_connection_limit&#39;: False,
&#39;set_interface&#39;: False,
&#39;set_ip_rate_limit&#39;: False,
&#39;set_ipv6_disable_on_dad&#39;: False,
&#39;set_ipv6_neighbor&#39;: False,
&#39;set_ipv6_ospf&#39;: False,
&#39;set_ipv6_status&#39;: False,
&#39;set_lom&#39;: False,
&#39;set_mld_version_1&#39;: False,
&#39;set_named_recv_sock_buf_size&#39;: False,
&#39;set_named_tcp_clients_limit&#39;: False,
&#39;set_network&#39;: False,
&#39;set_ospf&#39;: False,
&#39;set_prompt&#39;: False,
&#39;set_remote_console&#39;: False,
&#39;set_static_route&#39;: False,
&#39;set_tcp_timestamps&#39;: False,
&#39;set_traffic_capture&#39;: False,
&#39;set_wins_forwarding&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### networking_set_commands examples

<div class="field-examples" data-field-example="field-networking-set-commands">

Request body example:

```json
{
  "networking_set_commands": {"value":"<networking_set_commands>"}
}
```

Response field example:

```json
{
  "_ref": "admingroup/<object-reference>",
  "networking_set_commands": {"value":"<networking_set_commands>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-networking-show-commands">
<span id="networking-show-commands"></span><span id="admingroup-networking-show-commands"></span><span id="admingroup.networking_show_commands"></span>

<h3 id="field-networking-show-commands"><code>networking_show_commands</code></h3>

<p>Show commands for the networking command group.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-admingroup-networkingshowcommands">Show commands</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;show_connection_limit&#39;: False,
&#39;show_connections&#39;: False,
&#39;show_default_route&#39;: False,
&#39;show_interface&#39;: False,
&#39;show_interface_stats&#39;: False,
&#39;show_ip_rate_limit&#39;: False,
&#39;show_iproute&#39;: False,
&#39;show_iprule&#39;: False,
&#39;show_iptables&#39;: False,
&#39;show_ipv6_bgp&#39;: False,
&#39;show_ipv6_disable_on_dad&#39;: False,
&#39;show_ipv6_neighbor&#39;: False,
&#39;show_ipv6_ospf&#39;: False,
&#39;show_lom&#39;: False,
&#39;show_mld_version&#39;: False,
&#39;show_mtu_size&#39;: False,
&#39;show_named_recv_sock_buf_size&#39;: False,
&#39;show_named_tcp_clients_limit&#39;: False,
&#39;show_network&#39;: False,
&#39;show_network_connectivity&#39;: False,
&#39;show_ospf&#39;: False,
&#39;show_remote_console&#39;: False,
&#39;show_routes&#39;: False,
&#39;show_static_routes&#39;: False,
&#39;show_tcp_timestamps&#39;: False,
&#39;show_traffic_capture_status&#39;: False,
&#39;show_trafficfiles&#39;: False,
&#39;show_wins_forwarding&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### networking_show_commands examples

<div class="field-examples" data-field-example="field-networking-show-commands">

Request body example:

```json
{
  "networking_show_commands": {"value":"<networking_show_commands>"}
}
```

Response field example:

```json
{
  "_ref": "admingroup/<object-reference>",
  "networking_show_commands": {"value":"<networking_show_commands>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-password-setting">
<span id="password-setting"></span><span id="admingroup-password-setting"></span><span id="admingroup.password_setting"></span>

<h3 id="field-password-setting"><code>password_setting</code></h3>

<p>The Admin Group password settings.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-admingroup-passwordsetting">Password settings</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>{&#39;expire_days&#39;: 30, &#39;expire_enable&#39;: False, &#39;reminder_days&#39;: 15}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>password_setting is associated with the field <a href="/reference/objects/admingroup/#admingroup-use-password-setting">use_password_setting</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### password_setting examples

<div class="field-examples" data-field-example="field-password-setting">

Request body example:

```json
{
  "password_setting": {"value":"<password_setting>"}
}
```

Response field example:

```json
{
  "_ref": "admingroup/<object-reference>",
  "password_setting": {"value":"<password_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-roles">
<span id="roles"></span><span id="admingroup-roles"></span><span id="admingroup.roles"></span>

<h3 id="field-roles"><code>roles</code></h3>

<p>The names of roles this Admin Group applies to.</p>

| Attribute | Value |
|---|---|
| Type | String array. |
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



#### roles examples

<div class="field-examples" data-field-example="field-roles">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/admingroup?roles=%3Croles%3E
```

Request body example:

```json
{
  "roles": ["<roles>"]
}
```

Response field example:

```json
{
  "_ref": "admingroup/<object-reference>",
  "roles": ["<roles>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-saml-setting">
<span id="saml-setting"></span><span id="admingroup-saml-setting"></span><span id="admingroup.saml_setting"></span>

<h3 id="field-saml-setting"><code>saml_setting</code></h3>

<p>The Admin Group SAML settings.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-admingroup-samlsetting">SAML settings</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>{&#39;auto_create_user&#39;: False, &#39;persist_auto_created_user&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### saml_setting examples

<div class="field-examples" data-field-example="field-saml-setting">

Request body example:

```json
{
  "saml_setting": {"value":"<saml_setting>"}
}
```

Response field example:

```json
{
  "_ref": "admingroup/<object-reference>",
  "saml_setting": {"value":"<saml_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-security-set-commands">
<span id="security-set-commands"></span><span id="admingroup-security-set-commands"></span><span id="admingroup.security_set_commands"></span>

<h3 id="field-security-set-commands"><code>security_set_commands</code></h3>

<p>Set commands for the security command group.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-admingroup-securitysetcommands">Set commands</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;set_adp&#39;: False,
&#39;set_apache_https_cert&#39;: False,
&#39;set_cc_mode&#39;: False,
&#39;set_certificate_auth_admins&#39;: False,
&#39;set_certificate_auth_services&#39;: False,
&#39;set_check_auth_ns&#39;: False,
&#39;set_disable_https_cert_regeneration&#39;: False,
&#39;set_fips_mode&#39;: False,
&#39;set_reporting_cert&#39;: False,
&#39;set_security&#39;: False,
&#39;set_session_timeout&#39;: False,
&#39;set_subscriber_secure_data&#39;: False,
&#39;set_support_access&#39;: False,
&#39;set_support_timeout&#39;: False,
&#39;set_update_rabbitmq_password&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### security_set_commands examples

<div class="field-examples" data-field-example="field-security-set-commands">

Request body example:

```json
{
  "security_set_commands": {"value":"<security_set_commands>"}
}
```

Response field example:

```json
{
  "_ref": "admingroup/<object-reference>",
  "security_set_commands": {"value":"<security_set_commands>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-security-show-commands">
<span id="security-show-commands"></span><span id="admingroup-security-show-commands"></span><span id="admingroup.security_show_commands"></span>

<h3 id="field-security-show-commands"><code>security_show_commands</code></h3>

<p>Show commands for the security command group.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-admingroup-securityshowcommands">Show commands</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;show_cc_mode&#39;: False,
&#39;show_certificate_auth_admins&#39;: False,
&#39;show_certificate_auth_services&#39;: False,
&#39;show_check_auth_ns&#39;: False,
&#39;show_fips_mode&#39;: False,
&#39;show_security&#39;: False,
&#39;show_session_timeout&#39;: False,
&#39;show_subscriber_secure_data&#39;: False,
&#39;show_support_access&#39;: False,
&#39;show_support_timeout&#39;: False,
&#39;show_vpn_cert_dates&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### security_show_commands examples

<div class="field-examples" data-field-example="field-security-show-commands">

Request body example:

```json
{
  "security_show_commands": {"value":"<security_show_commands>"}
}
```

Response field example:

```json
{
  "_ref": "admingroup/<object-reference>",
  "security_show_commands": {"value":"<security_show_commands>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-superuser">
<span id="superuser"></span><span id="admingroup-superuser"></span><span id="admingroup.superuser"></span>

<h3 id="field-superuser"><code>superuser</code></h3>

<p>Determines whether this Admin Group is a superuser group.
A superuser group can perform all operations on the appliance,
and can view and configure all types of data.</p>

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



#### superuser examples

<div class="field-examples" data-field-example="field-superuser">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/admingroup?superuser=%3Csuperuser%3E
```

Request body example:

```json
{
  "superuser": true
}
```

Response field example:

```json
{
  "_ref": "admingroup/<object-reference>",
  "superuser": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-trouble-shooting-toplevel-commands">
<span id="trouble-shooting-toplevel-commands"></span><span id="admingroup-trouble-shooting-toplevel-commands"></span><span id="admingroup.trouble_shooting_toplevel_commands"></span>

<h3 id="field-trouble-shooting-toplevel-commands"><code>trouble_shooting_toplevel_commands</code></h3>

<p>Toplevel commands for the troubleshooting command group.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-admingroup-troubleshootingtoplevelcommands">Toplevel commands</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;console&#39;: False,
&#39;dig&#39;: False,
&#39;ping&#39;: False,
&#39;ping6&#39;: False,
&#39;rotate&#39;: False,
&#39;snmpget&#39;: False,
&#39;snmpwalk&#39;: False,
&#39;strace&#39;: False,
&#39;traceroute&#39;: False,
&#39;traffic_capture&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### trouble_shooting_toplevel_commands examples

<div class="field-examples" data-field-example="field-trouble-shooting-toplevel-commands">

Request body example:

```json
{
  "trouble_shooting_toplevel_commands": {"value":"<trouble_shooting_toplevel_commands>"}
}
```

Response field example:

```json
{
  "_ref": "admingroup/<object-reference>",
  "trouble_shooting_toplevel_commands": {"value":"<trouble_shooting_toplevel_commands>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-account-inactivity-lockout-enable">
<span id="use-account-inactivity-lockout-enable"></span><span id="admingroup-use-account-inactivity-lockout-enable"></span><span id="admingroup.use_account_inactivity_lockout_enable"></span>

<h3 id="field-use-account-inactivity-lockout-enable"><code>use_account_inactivity_lockout_enable</code></h3>

<p>This is the use flag for account inactivity lockout settings.</p>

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



#### use_account_inactivity_lockout_enable examples

<div class="field-examples" data-field-example="field-use-account-inactivity-lockout-enable">

Request body example:

```json
{
  "use_account_inactivity_lockout_enable": true
}
```

Response field example:

```json
{
  "_ref": "admingroup/<object-reference>",
  "use_account_inactivity_lockout_enable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-disable-concurrent-login">
<span id="use-disable-concurrent-login"></span><span id="admingroup-use-disable-concurrent-login"></span><span id="admingroup.use_disable_concurrent_login"></span>

<h3 id="field-use-disable-concurrent-login"><code>use_disable_concurrent_login</code></h3>

<p>Whether to override grid concurrent login</p>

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



#### use_disable_concurrent_login examples

<div class="field-examples" data-field-example="field-use-disable-concurrent-login">

Request body example:

```json
{
  "use_disable_concurrent_login": true
}
```

Response field example:

```json
{
  "_ref": "admingroup/<object-reference>",
  "use_disable_concurrent_login": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-lockout-setting">
<span id="use-lockout-setting"></span><span id="admingroup-use-lockout-setting"></span><span id="admingroup.use_lockout_setting"></span>

<h3 id="field-use-lockout-setting"><code>use_lockout_setting</code></h3>

<p>Whether to override grid sequential lockout setting</p>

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



#### use_lockout_setting examples

<div class="field-examples" data-field-example="field-use-lockout-setting">

Request body example:

```json
{
  "use_lockout_setting": true
}
```

Response field example:

```json
{
  "_ref": "admingroup/<object-reference>",
  "use_lockout_setting": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-password-setting">
<span id="use-password-setting"></span><span id="admingroup-use-password-setting"></span><span id="admingroup.use_password_setting"></span>

<h3 id="field-use-password-setting"><code>use_password_setting</code></h3>

<p>Whether grid password expiry
setting should be override.</p>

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



#### use_password_setting examples

<div class="field-examples" data-field-example="field-use-password-setting">

Request body example:

```json
{
  "use_password_setting": true
}
```

Response field example:

```json
{
  "_ref": "admingroup/<object-reference>",
  "use_password_setting": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-user-access">
<span id="user-access"></span><span id="admingroup-user-access"></span><span id="admingroup.user_access"></span>

<h3 id="field-user-access"><code>user_access</code></h3>

<p>The access control items for this Admin Group.</p>

| Attribute | Value |
|---|---|
| Type | An <a href="/reference/structs/#struct-addressac">Address ac</a> struct array. |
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



#### user_access examples

<div class="field-examples" data-field-example="field-user-access">

Request body example:

```json
{
  "user_access": ["<user_access>"]
}
```

Response field example:

```json
{
  "_ref": "admingroup/<object-reference>",
  "user_access": ["<user_access>"]
}
```

</div>

</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-10-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-10-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-10-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-10-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-10-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-10-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-10-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-10-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-10-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-10-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-10-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-10-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-10-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-10-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/admingroup?_return_fields=comment%2Cname&_max_results=25"
```

</div>
<div id="tabs-10-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-10-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/admingroup?_return_fields=comment%2Cname&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-10-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-10-python-tab" data-language="python">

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
    "admingroup",
    params={"_return_fields": "comment,name", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-10-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-10-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/admingroup?_return_fields=comment%2Cname&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-10-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-10-go-tab" data-language="go">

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

    object := newWAPIObject("admingroup", []string{"comment", "name"}, nil)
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
<div id="tabs-10-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-10-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/admingroup", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "comment,name"), ("_max_results", "25")])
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
https://GRID_HOST/wapi/v2.13.7/admingroup?comment%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

### Create example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-11-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-11-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-11-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-11-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-11-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-11-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-11-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-11-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-11-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-11-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-11-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-11-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-11-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-11-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "name": "<name>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/admingroup"
```

</div>
<div id="tabs-11-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-11-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "name": "<name>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/admingroup"
```

</div>
<div id="tabs-11-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-11-python-tab" data-language="python">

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
  "name": "<name>"
}

# Create operations target the object collection endpoint.
response = wapi.post("admingroup", json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-11-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-11-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "name": "<name>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/admingroup"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-11-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-11-go-tab" data-language="go">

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
  "name": "<name>"
}`
    payload := map[string]interface{}{}
    if err := json.Unmarshal([]byte(payloadJSON), &payload); err != nil {
        panic(err)
    }

    object := newWAPIObject("admingroup", nil, payload)
    ref, err := conn.CreateObject(object)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-11-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-11-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/admingroup", host);
    let payload: Value = serde_json::from_str(r#"{
  "name": "<name>"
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
<button id="tabs-12-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-12-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-12-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-12-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-12-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-12-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-12-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-12-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-12-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-12-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-12-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-12-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-12-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-12-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "access_method": ["<access_method>"],   "admin_set_commands": {"value":"<admin_set_commands>"} }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-12-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-12-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "access_method": ["<access_method>"],   "admin_set_commands": {"value":"<admin_set_commands>"} }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-12-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-12-python-tab" data-language="python">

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
  "access_method": ["<access_method>"],
  "admin_set_commands": {"value":"<admin_set_commands>"}
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-12-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-12-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "access_method": ["<access_method>"],
  "admin_set_commands": {"value":"<admin_set_commands>"}
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-12-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-12-go-tab" data-language="go">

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
  "access_method": ["<access_method>"],
  "admin_set_commands": {"value":"<admin_set_commands>"}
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
<div id="tabs-12-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-12-rust-tab" data-language="rust">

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
  "access_method": ["<access_method>"],
  "admin_set_commands": {"value":"<admin_set_commands>"}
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
<button id="tabs-13-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-13-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-13-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-13-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-13-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-13-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-13-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-13-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-13-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-13-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-13-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-13-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-13-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-13-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-13-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-13-bash-tab" data-language="bash">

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
<div id="tabs-13-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-13-python-tab" data-language="python">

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
<div id="tabs-13-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-13-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-13-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-13-go-tab" data-language="go">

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
<div id="tabs-13-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-13-rust-tab" data-language="rust">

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
    "_ref": "admingroup/<object-reference>",
    "access_method": ["<access_method>"]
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
<tr class="row-even"><td><p>access_method</p></td>
<td><p>[Enum]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>admin_set_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>admin_show_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>admin_toplevel_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cloud_set_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>cloud_show_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>database_set_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>database_show_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dhcp_set_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dhcp_show_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>disable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>disable_concurrent_login</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns_set_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns_show_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns_toplevel_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>docker_set_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>docker_show_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>email_addresses</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_restricted_user_access</p></td>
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
<tr class="row-odd"><td><p>grid_set_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>grid_show_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>inactivity_lockout_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>licensing_set_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>licensing_show_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>lockout_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>machine_control_toplevel_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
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
<tr class="row-odd"><td><p>networking_set_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>networking_show_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>password_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>roles</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>saml_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>security_set_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>security_show_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>superuser</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>trouble_shooting_toplevel_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_account_inactivity_lockout_enable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_disable_concurrent_login</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_lockout_setting</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_password_setting</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>user_access</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
