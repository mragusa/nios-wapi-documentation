---
layout: "layouts/object.njk"
title: "grid : Grid object."
objectName: "grid"
objectTitle: "Grid object"
description: "This object represents the Infoblox Grid."
sourcePath: "objects/grid.html"
permalink: "/reference/objects/grid/index.html"
---

<span id="module-grid"></span><span id="grid-grid-object"></span>

## Object reference

<p>References to grid are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of a Grid object reference has the following
components:</p>
<blockquote><ul>
<li><p>The name of the Infoblox Grid.</p>
<p>Example: grid/ZG5zLm5ldHdvcmtfdmlldyQxMTk:Infoblox</p>
</li>
</ul>
</blockquote>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/grid` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are omitted from this table.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Permissions</p></li>
<li><p>Global search (searches via <a href="#legacy-link">the search object</a>)</p></li>
<li><p>Scheduling</p></li>
<li><p>CSV export</p></li>
</ul>
<p>In addition the object does not support the following operations when managed on Cloud Platform members:</p>
<ul>
<li><p>Modify (update)</p></li>
</ul>

## Required fields for create

This object has no required create fields documented in the source reference, or creation is not supported.

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`allow_recursive_deletion`](#field-allow-recursive-deletion) | String. Valid values are: ALL NOBODY SUPERUSERS | Optional/conditional | Yes | Yes | No |
| [`audit_log_format`](#field-audit-log-format) | String. Valid values are: BRIEF DETAILED WAPI_DETAILED | Optional/conditional | Yes | Yes | No |
| [`audit_to_syslog_enable`](#field-audit-to-syslog-enable) | Bool. | Optional/conditional | Yes | Yes | No |
| [`automated_traffic_capture_setting`](#field-automated-traffic-capture-setting) | An <a href="/reference/structs/#struct-setting-automatedtrafficcapture">Automated Traffic Capture</a> struct. | Optional/conditional | Yes | Yes | No |
| [`consent_banner_setting`](#field-consent-banner-setting) | A <a href="/reference/structs/#struct-grid-consentbannersetting">Consent banner setting</a> struct. | Optional/conditional | Yes | Yes | No |
| [`csp_api_config`](#field-csp-api-config) | A <a href="/reference/structs/#struct-grid-cspapiconfig">Csp Api config</a> struct. | Optional/conditional | Yes | Yes | No |
| [`csp_grid_setting`](#field-csp-grid-setting) | A <a href="/reference/structs/#struct-grid-cspgridsetting">CSP Grid setting</a> struct. | Optional/conditional | Yes | Yes | No |
| [`deny_mgm_snapshots`](#field-deny-mgm-snapshots) | Bool. | Optional/conditional | Yes | Yes | No |
| [`descendants_action`](#field-descendants-action) | A <a href="/reference/structs/#struct-extensibleattributedef-descendants">Descendants</a> struct. | Optional/conditional | Yes | Yes | No |
| [`dns_resolver_setting`](#field-dns-resolver-setting) | A <a href="/reference/structs/#struct-setting-dnsresolver">DNS resolver Setting</a> struct. | Optional/conditional | Yes | Yes | No |
| [`dscp`](#field-dscp) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`email_setting`](#field-email-setting) | A <a href="/reference/structs/#struct-setting-email">The email settings for the Grid member</a> struct. | Optional/conditional | Yes | Yes | No |
| [`enable_federation`](#field-enable-federation) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_force_sync_join_token_to_gmc`](#field-enable-force-sync-join-token-to-gmc) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_gui_api_for_lan_vip`](#field-enable-gui-api-for-lan-vip) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_lom`](#field-enable-lom) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_member_redirect`](#field-enable-member-redirect) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_recycle_bin`](#field-enable-recycle-bin) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_rir_swip`](#field-enable-rir-swip) | Bool. | Optional/conditional | Yes | Yes | No |
| [`external_syslog_backup_servers`](#field-external-syslog-backup-servers) | An <a href="/reference/structs/#struct-extsyslogbackupserver">External syslog backup server</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`external_syslog_server_enable`](#field-external-syslog-server-enable) | Bool. | Optional/conditional | Yes | Yes | No |
| [`http_proxy_server_setting`](#field-http-proxy-server-setting) | A <a href="/reference/structs/#struct-setting-httpproxyserver">HTTP Proxy Server Setting</a> struct. | Optional/conditional | Yes | Yes | No |
| [`informational_banner_setting`](#field-informational-banner-setting) | An <a href="/reference/structs/#struct-grid-informationalbannersetting">Informational level banner setting</a> struct. | Optional/conditional | Yes | Yes | No |
| [`is_grid_visualization_visible`](#field-is-grid-visualization-visible) | Bool. | Optional/conditional | Yes | Yes | No |
| [`lockout_setting`](#field-lockout-setting) | A <a href="/reference/structs/#struct-grid-lockoutsetting">Lockout Security Setting</a> struct. | Optional/conditional | Yes | Yes | No |
| [`lom_users`](#field-lom-users) | A <a href="/reference/structs/#struct-lomuser">The Lights Out Management (LOM) user</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`mgm_strict_delegate_mode`](#field-mgm-strict-delegate-mode) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ms_setting`](#field-ms-setting) | A <a href="/reference/structs/#struct-setting-msserver">Microsoft server settings structure</a> struct. | Optional/conditional | Yes | Yes | No |
| [`name`](#field-name) | String. | Optional/conditional | Yes | Yes | Yes |
| [`nat_groups`](#field-nat-groups) | String array. | Optional/conditional | Yes | Yes | No |
| [`ntp_setting`](#field-ntp-setting) | A <a href="/reference/structs/#struct-grid-ntp">The Grid Network Time Protocol (NTP) settings structure</a> struct. | Optional/conditional | Yes | Yes | No |
| [`objects_changes_tracking_setting`](#field-objects-changes-tracking-setting) | An <a href="/reference/structs/#struct-objectschangestrackingsetting">Objects changes tracking setting</a> struct. | Optional/conditional | Yes | Yes | No |
| [`password_setting`](#field-password-setting) | A <a href="/reference/structs/#struct-setting-password">Password settings</a> struct. | Optional/conditional | Yes | Yes | No |
| [`restart_banner_setting`](#field-restart-banner-setting) | A <a href="/reference/structs/#struct-grid-restartbannersetting">Restart Banner Setting</a> struct. | Optional/conditional | Yes | Yes | No |
| [`restart_status`](#field-restart-status) | String. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | No | No |
| [`rpz_hit_rate_interval`](#field-rpz-hit-rate-interval) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`rpz_hit_rate_max_query`](#field-rpz-hit-rate-max-query) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`rpz_hit_rate_min_query`](#field-rpz-hit-rate-min-query) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`scheduled_backup`](#field-scheduled-backup) | A <a href="/reference/structs/#struct-scheduledbackup">Scheduled backup settings</a> struct. | Optional/conditional | Yes | Yes | No |
| [`secret`](#field-secret) | String. | Optional/conditional | No | Yes | No |
| [`security_banner_setting`](#field-security-banner-setting) | A <a href="/reference/structs/#struct-setting-securitybanner">Security banner settings</a> struct. | Optional/conditional | Yes | Yes | No |
| [`security_setting`](#field-security-setting) | A <a href="/reference/structs/#struct-setting-security">Security settings</a> struct. | Optional/conditional | Yes | Yes | No |
| [`service_status`](#field-service-status) | String. Valid values are: FAILED INACTIVE OFFLINE UNKNOWN WARNING WORKING | Optional/conditional | Yes | No | No |
| [`snmp_setting`](#field-snmp-setting) | A <a href="/reference/structs/#struct-setting-snmp">SNMP setting</a> struct. | Optional/conditional | Yes | Yes | No |
| [`support_bundle_download_timeout`](#field-support-bundle-download-timeout) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`syslog_facility`](#field-syslog-facility) | String. Valid values are: DAEMON LOCAL0 LOCAL1 LOCAL2 LOCAL3 LOCAL4 LOCAL5 LOCAL6 LOCAL7 | Optional/conditional | Yes | Yes | No |
| [`syslog_servers`](#field-syslog-servers) | A <a href="/reference/structs/#struct-syslogserver">Syslog server</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`syslog_size`](#field-syslog-size) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`threshold_traps`](#field-threshold-traps) | A <a href="/reference/structs/#struct-thresholdtrap">The Grid SNMP threshold trap structure</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`time_zone`](#field-time-zone) | String. | Optional/conditional | Yes | Yes | No |
| [`token_usage_delay`](#field-token-usage-delay) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`traffic_capture_auth_dns_setting`](#field-traffic-capture-auth-dns-setting) | A <a href="/reference/structs/#struct-setting-triggeruthdnslatency">Grid level settings for traffic capture based on authoritative DNS</a> struct. | Optional/conditional | Yes | Yes | No |
| [`traffic_capture_chr_setting`](#field-traffic-capture-chr-setting) | A <a href="/reference/structs/#struct-setting-trafficcapturechr">Grid level Traffic capture chr setting</a> struct. | Optional/conditional | Yes | Yes | No |
| [`traffic_capture_qps_setting`](#field-traffic-capture-qps-setting) | A <a href="/reference/structs/#struct-setting-trafficcaptureqps">Grid level traffic capture QPS setting</a> struct. | Optional/conditional | Yes | Yes | No |
| [`traffic_capture_rec_dns_setting`](#field-traffic-capture-rec-dns-setting) | A <a href="/reference/structs/#struct-setting-triggerrecdnslatency">Grid level settings for traffic capture based on recursive</a> struct. | Optional/conditional | Yes | Yes | No |
| [`traffic_capture_rec_queries_setting`](#field-traffic-capture-rec-queries-setting) | A <a href="/reference/structs/#struct-setting-triggerrecqueries">Grid level settings for traffic capture based on recursive</a> struct. | Optional/conditional | Yes | Yes | No |
| [`trap_notifications`](#field-trap-notifications) | A <a href="/reference/structs/#struct-trapnotification">The Grid SNMP trap notification structure</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`updates_download_member_config`](#field-updates-download-member-config) | An <a href="/reference/structs/#struct-updatesdownloadmemberconfig">Updates Download Member Configuration</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`vpn_port`](#field-vpn-port) | Unsigned integer. | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-allow-recursive-deletion">
<span id="allow-recursive-deletion"></span><span id="grid-allow-recursive-deletion"></span><span id="grid.allow_recursive_deletion"></span>

<h3 id="field-allow-recursive-deletion"><code>allow_recursive_deletion</code></h3>

<p>The property to allow recursive deletion. Determines the users
who can choose to perform recursive deletion on networks or zones
from the GUI only.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: ALL NOBODY SUPERUSERS |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | ALL |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>ALL</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### allow_recursive_deletion examples

<div class="field-examples" data-field-example="field-allow-recursive-deletion">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "allow_recursive_deletion": "<allow_recursive_deletion>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-audit-log-format">
<span id="audit-log-format"></span><span id="grid-audit-log-format"></span><span id="grid.audit_log_format"></span>

<h3 id="field-audit-log-format"><code>audit_log_format</code></h3>

<p>Determines the audit log format.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: BRIEF DETAILED WAPI_DETAILED |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | DETAILED |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>DETAILED</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### audit_log_format examples

<div class="field-examples" data-field-example="field-audit-log-format">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "audit_log_format": "<audit_log_format>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-audit-to-syslog-enable">
<span id="audit-to-syslog-enable"></span><span id="grid-audit-to-syslog-enable"></span><span id="grid.audit_to_syslog_enable"></span>

<h3 id="field-audit-to-syslog-enable"><code>audit_to_syslog_enable</code></h3>

<p>If set to True, audit log messages are also copied to the syslog.</p>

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



#### audit_to_syslog_enable examples

<div class="field-examples" data-field-example="field-audit-to-syslog-enable">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "audit_to_syslog_enable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-automated-traffic-capture-setting">
<span id="automated-traffic-capture-setting"></span><span id="grid-automated-traffic-capture-setting"></span><span id="grid.automated_traffic_capture_setting"></span>

<h3 id="field-automated-traffic-capture-setting"><code>automated_traffic_capture_setting</code></h3>

<p>The grid level settings for automated traffic capture.</p>

| Attribute | Value |
|---|---|
| Type | An <a href="/reference/structs/#struct-setting-automatedtrafficcapture">Automated Traffic Capture</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;destination&#39;: &#39;NONE&#39;,
&#39;include_support_bundle&#39;: False,
&#39;keep_local_copy&#39;: False,
&#39;traffic_capture_enable&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### automated_traffic_capture_setting examples

<div class="field-examples" data-field-example="field-automated-traffic-capture-setting">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "automated_traffic_capture_setting": {"value":"<automated_traffic_capture_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-consent-banner-setting">
<span id="consent-banner-setting"></span><span id="grid-consent-banner-setting"></span><span id="grid.consent_banner_setting"></span>

<h3 id="field-consent-banner-setting"><code>consent_banner_setting</code></h3>

<p>The Grid consent banner settings.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-grid-consentbannersetting">Consent banner setting</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>{&#39;enable&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### consent_banner_setting examples

<div class="field-examples" data-field-example="field-consent-banner-setting">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "consent_banner_setting": {"value":"<consent_banner_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-csp-api-config">
<span id="csp-api-config"></span><span id="grid-csp-api-config"></span><span id="grid.csp_api_config"></span>

<h3 id="field-csp-api-config"><code>csp_api_config</code></h3>

<p>The Grid csp api config settings.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-grid-cspapiconfig">Csp Api config</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>{&#39;url&#39;: &#39;https://csp.infoblox.com&#39;}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### csp_api_config examples

<div class="field-examples" data-field-example="field-csp-api-config">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "csp_api_config": {"value":"<csp_api_config>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-csp-grid-setting">
<span id="csp-grid-setting"></span><span id="grid-csp-grid-setting"></span><span id="grid.csp_grid_setting"></span>

<h3 id="field-csp-grid-setting"><code>csp_grid_setting</code></h3>

<p>CSP settings at grid level. Test Setting will be performed for any change under CSP_grid_setting.
The default resolver is now set to 52.119.41.100. If this resolver is not reachable,
we can use the previous resolver 52.119.40.100 as a fallback.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-grid-cspgridsetting">CSP Grid setting</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>{&#39;csp_dns_resolver&#39;: &#39;52.119.41.100&#39;}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### csp_grid_setting examples

<div class="field-examples" data-field-example="field-csp-grid-setting">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "csp_grid_setting": {"value":"<csp_grid_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-deny-mgm-snapshots">
<span id="deny-mgm-snapshots"></span><span id="grid-deny-mgm-snapshots"></span><span id="grid.deny_mgm_snapshots"></span>

<h3 id="field-deny-mgm-snapshots"><code>deny_mgm_snapshots</code></h3>

<p>If set to True, the managed Grid will not send snapshots to the
Multi-Grid Master.</p>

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



#### deny_mgm_snapshots examples

<div class="field-examples" data-field-example="field-deny-mgm-snapshots">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "deny_mgm_snapshots": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-descendants-action">
<span id="descendants-action"></span><span id="grid-descendants-action"></span><span id="grid.descendants_action"></span>

<h3 id="field-descendants-action"><code>descendants_action</code></h3>

<p>The default actions for extensbile attributes that exist on
descendants.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-extensibleattributedef-descendants">Descendants</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;option_delete_ea&#39;: &#39;RETAIN&#39;,
&#39;option_with_ea&#39;: &#39;RETAIN&#39;,
&#39;option_without_ea&#39;: &#39;NOT_INHERIT&#39;}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### descendants_action examples

<div class="field-examples" data-field-example="field-descendants-action">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "descendants_action": {"value":"<descendants_action>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-resolver-setting">
<span id="dns-resolver-setting"></span><span id="grid-dns-resolver-setting"></span><span id="grid.dns_resolver_setting"></span>

<h3 id="field-dns-resolver-setting"><code>dns_resolver_setting</code></h3>

<p>The DNS resolver setting.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-setting-dnsresolver">DNS resolver Setting</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>{&#39;resolvers&#39;: [], &#39;search_domains&#39;: []}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### dns_resolver_setting examples

<div class="field-examples" data-field-example="field-dns-resolver-setting">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "dns_resolver_setting": {"value":"<dns_resolver_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dscp">
<span id="dscp"></span><span id="grid-dscp"></span><span id="grid.dscp"></span>

<h3 id="field-dscp"><code>dscp</code></h3>

<p>The DSCP value.</p>
<p>Valid values are integers between 0 and 63 inclusive.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 0 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>0</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### dscp examples

<div class="field-examples" data-field-example="field-dscp">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "dscp": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-email-setting">
<span id="email-setting"></span><span id="grid-email-setting"></span><span id="grid.email_setting"></span>

<h3 id="field-email-setting"><code>email_setting</code></h3>

<p>The e-mail settings for the Grid.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-setting-email">The email settings for the Grid member</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;enabled&#39;: False,
&#39;port_number&#39;: 25,
&#39;relay_enabled&#39;: False,
&#39;smtps&#39;: False,
&#39;use_authentication&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### email_setting examples

<div class="field-examples" data-field-example="field-email-setting">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "email_setting": {"value":"<email_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-federation">
<span id="enable-federation"></span><span id="grid-enable-federation"></span><span id="grid.enable_federation"></span>

<h3 id="field-enable-federation"><code>enable_federation</code></h3>

<p>Determines if the federation feature is enabled or not. Test Setting will be performed for any change in enable_federation.</p>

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



#### enable_federation examples

<div class="field-examples" data-field-example="field-enable-federation">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "enable_federation": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-force-sync-join-token-to-gmc">
<span id="enable-force-sync-join-token-to-gmc"></span><span id="grid-enable-force-sync-join-token-to-gmc"></span><span id="grid.enable_force_sync_join_token_to_gmc"></span>

<h3 id="field-enable-force-sync-join-token-to-gmc"><code>enable_force_sync_join_token_to_gmc</code></h3>

<p>Determines if the force sync join token from GM to GMC is enabled or not.</p>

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



#### enable_force_sync_join_token_to_gmc examples

<div class="field-examples" data-field-example="field-enable-force-sync-join-token-to-gmc">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "enable_force_sync_join_token_to_gmc": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-gui-api-for-lan-vip">
<span id="enable-gui-api-for-lan-vip"></span><span id="grid-enable-gui-api-for-lan-vip"></span><span id="grid.enable_gui_api_for_lan_vip"></span>

<h3 id="field-enable-gui-api-for-lan-vip"><code>enable_gui_api_for_lan_vip</code></h3>

<p>If set to True, GUI and API access are enabled on the LAN/VIP port
and MGMT port (if configured).</p>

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



#### enable_gui_api_for_lan_vip examples

<div class="field-examples" data-field-example="field-enable-gui-api-for-lan-vip">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "enable_gui_api_for_lan_vip": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-lom">
<span id="enable-lom"></span><span id="grid-enable-lom"></span><span id="grid.enable_lom"></span>

<h3 id="field-enable-lom"><code>enable_lom</code></h3>

<p>Determines if the LOM functionality is enabled or not.</p>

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



#### enable_lom examples

<div class="field-examples" data-field-example="field-enable-lom">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "enable_lom": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-member-redirect">
<span id="enable-member-redirect"></span><span id="grid-enable-member-redirect"></span><span id="grid.enable_member_redirect"></span>

<h3 id="field-enable-member-redirect"><code>enable_member_redirect</code></h3>

<p>Determines redirections is enabled or not for members.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | True |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>True</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### enable_member_redirect examples

<div class="field-examples" data-field-example="field-enable-member-redirect">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "enable_member_redirect": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-recycle-bin">
<span id="enable-recycle-bin"></span><span id="grid-enable-recycle-bin"></span><span id="grid.enable_recycle_bin"></span>

<h3 id="field-enable-recycle-bin"><code>enable_recycle_bin</code></h3>

<p>Determines if the Recycle Bin is enabled or not.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | True |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>True</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### enable_recycle_bin examples

<div class="field-examples" data-field-example="field-enable-recycle-bin">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "enable_recycle_bin": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-rir-swip">
<span id="enable-rir-swip"></span><span id="grid-enable-rir-swip"></span><span id="grid.enable_rir_swip"></span>

<h3 id="field-enable-rir-swip"><code>enable_rir_swip</code></h3>

<p>Determines if the RIR/SWIP support is enabled or not.</p>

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



#### enable_rir_swip examples

<div class="field-examples" data-field-example="field-enable-rir-swip">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "enable_rir_swip": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-external-syslog-backup-servers">
<span id="external-syslog-backup-servers"></span><span id="grid-external-syslog-backup-servers"></span><span id="grid.external_syslog_backup_servers"></span>

<h3 id="field-external-syslog-backup-servers"><code>external_syslog_backup_servers</code></h3>

<p>The list of external backup syslog servers.</p>

| Attribute | Value |
|---|---|
| Type | An <a href="/reference/structs/#struct-extsyslogbackupserver">External syslog backup server</a> struct array. |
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



#### external_syslog_backup_servers examples

<div class="field-examples" data-field-example="field-external-syslog-backup-servers">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "external_syslog_backup_servers": ["<external_syslog_backup_servers>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-external-syslog-server-enable">
<span id="external-syslog-server-enable"></span><span id="grid-external-syslog-server-enable"></span><span id="grid.external_syslog_server_enable"></span>

<h3 id="field-external-syslog-server-enable"><code>external_syslog_server_enable</code></h3>

<p>If set to True, external syslog servers are enabled.</p>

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



#### external_syslog_server_enable examples

<div class="field-examples" data-field-example="field-external-syslog-server-enable">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "external_syslog_server_enable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-http-proxy-server-setting">
<span id="http-proxy-server-setting"></span><span id="grid-http-proxy-server-setting"></span><span id="grid.http_proxy_server_setting"></span>

<h3 id="field-http-proxy-server-setting"><code>http_proxy_server_setting</code></h3>

<p>The Grid HTTP proxy server settings.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-setting-httpproxyserver">HTTP Proxy Server Setting</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### http_proxy_server_setting examples

<div class="field-examples" data-field-example="field-http-proxy-server-setting">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "http_proxy_server_setting": {"value":"<http_proxy_server_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-informational-banner-setting">
<span id="informational-banner-setting"></span><span id="grid-informational-banner-setting"></span><span id="grid.informational_banner_setting"></span>

<h3 id="field-informational-banner-setting"><code>informational_banner_setting</code></h3>

<p>The Grid informational level banner settings.</p>

| Attribute | Value |
|---|---|
| Type | An <a href="/reference/structs/#struct-grid-informationalbannersetting">Informational level banner setting</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>{&#39;color&#39;: &#39;GREEN&#39;, &#39;enable&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### informational_banner_setting examples

<div class="field-examples" data-field-example="field-informational-banner-setting">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "informational_banner_setting": {"value":"<informational_banner_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-is-grid-visualization-visible">
<span id="is-grid-visualization-visible"></span><span id="grid-is-grid-visualization-visible"></span><span id="grid.is_grid_visualization_visible"></span>

<h3 id="field-is-grid-visualization-visible"><code>is_grid_visualization_visible</code></h3>

<p>If set to True, graphical visualization of the Grid is enabled.</p>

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



#### is_grid_visualization_visible examples

<div class="field-examples" data-field-example="field-is-grid-visualization-visible">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "is_grid_visualization_visible": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-lockout-setting">
<span id="lockout-setting"></span><span id="grid-lockout-setting"></span><span id="grid.lockout_setting"></span>

<h3 id="field-lockout-setting"><code>lockout_setting</code></h3>

<p>Security Setting for Account lockout.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-grid-lockoutsetting">Lockout Security Setting</a> struct. |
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



#### lockout_setting examples

<div class="field-examples" data-field-example="field-lockout-setting">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "lockout_setting": {"value":"<lockout_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-lom-users">
<span id="lom-users"></span><span id="grid-lom-users"></span><span id="grid.lom_users"></span>

<h3 id="field-lom-users"><code>lom_users</code></h3>

<p>The list of LOM users.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-lomuser">The Lights Out Management (LOM) user</a> struct array. |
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



#### lom_users examples

<div class="field-examples" data-field-example="field-lom-users">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "lom_users": ["<lom_users>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-mgm-strict-delegate-mode">
<span id="mgm-strict-delegate-mode"></span><span id="grid-mgm-strict-delegate-mode"></span><span id="grid.mgm_strict_delegate_mode"></span>

<h3 id="field-mgm-strict-delegate-mode"><code>mgm_strict_delegate_mode</code></h3>

<p>Determines if strict delegate mode for the Grid managed by the Master
Grid is enabled or not.</p>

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



#### mgm_strict_delegate_mode examples

<div class="field-examples" data-field-example="field-mgm-strict-delegate-mode">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "mgm_strict_delegate_mode": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-setting">
<span id="ms-setting"></span><span id="grid-ms-setting"></span><span id="grid.ms_setting"></span>

<h3 id="field-ms-setting"><code>ms_setting</code></h3>

<p>The settings for all Microsoft servers in the Grid.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-setting-msserver">Microsoft server settings structure</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;ad_user_default_timeout&#39;: 7200,
&#39;default_ip_site_link&#39;: &#39;DEFAULTIPSITELINK&#39;,
&#39;enable_ad_user_sync&#39;: False,
&#39;enable_dhcp_monitoring&#39;: True,
&#39;enable_dns_monitoring&#39;: True,
&#39;enable_dns_reports_sync&#39;: True,
&#39;enable_invalid_mac&#39;: True,
&#39;enable_network_users&#39;: False,
&#39;ldap_timeout&#39;: 10,
&#39;log_destination&#39;: &#39;MSLOG&#39;,
&#39;max_connection&#39;: 5,
&#39;rpc_timeout&#39;: 10}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ms_setting examples

<div class="field-examples" data-field-example="field-ms-setting">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "ms_setting": {"value":"<ms_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="grid-name"></span><span id="grid.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The grid name.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | Infoblox |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>Infoblox</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
</ul></div>



#### name examples

<div class="field-examples" data-field-example="field-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/grid?name=%3Cname%3E
```

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-nat-groups">
<span id="nat-groups"></span><span id="grid-nat-groups"></span><span id="grid.nat_groups"></span>

<h3 id="field-nat-groups"><code>nat_groups</code></h3>

<p>The list of all Network Address Translation (NAT) groups configured
on the Grid.</p>

| Attribute | Value |
|---|---|
| Type | String array. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | All the NAT groups configured on the Grid |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>All the NAT groups configured on the Grid</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### nat_groups examples

<div class="field-examples" data-field-example="field-nat-groups">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "nat_groups": ["<nat_groups>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ntp-setting">
<span id="ntp-setting"></span><span id="grid-ntp-setting"></span><span id="grid.ntp_setting"></span>

<h3 id="field-ntp-setting"><code>ntp_setting</code></h3>

<p>The Grid Network Time Protocol (NTP) settings.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-grid-ntp">The Grid Network Time Protocol (NTP) settings structure</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;enable_ntp&#39;: False,
&#39;gm_local_ntp_stratum&#39;: 13,
&#39;local_ntp_stratum&#39;: 15,
&#39;ntp_acl&#39;: {&#39;ac_list&#39;: [], &#39;acl_type&#39;: &#39;NONE&#39;, &#39;service&#39;: &#39;TIME&#39;},
&#39;ntp_keys&#39;: [],
&#39;ntp_kod&#39;: False,
&#39;ntp_servers&#39;: [],
&#39;use_default_stratum&#39;: True}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ntp_setting examples

<div class="field-examples" data-field-example="field-ntp-setting">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "ntp_setting": {"value":"<ntp_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-objects-changes-tracking-setting">
<span id="objects-changes-tracking-setting"></span><span id="grid-objects-changes-tracking-setting"></span><span id="grid.objects_changes_tracking_setting"></span>

<h3 id="field-objects-changes-tracking-setting"><code>objects_changes_tracking_setting</code></h3>

<p>Determines the object changes tracking settings.</p>

| Attribute | Value |
|---|---|
| Type | An <a href="/reference/structs/#struct-objectschangestrackingsetting">Objects changes tracking setting</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### objects_changes_tracking_setting examples

<div class="field-examples" data-field-example="field-objects-changes-tracking-setting">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "objects_changes_tracking_setting": {"value":"<objects_changes_tracking_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-password-setting">
<span id="password-setting"></span><span id="grid-password-setting"></span><span id="grid.password_setting"></span>

<h3 id="field-password-setting"><code>password_setting</code></h3>

<p>The Grid password settings.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-setting-password">Password settings</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;chars_to_change&#39;: 0,
&#39;expire_days&#39;: 30,
&#39;expire_enable&#39;: False,
&#39;force_reset_enable&#39;: False,
&#39;history_enable&#39;: False,
&#39;min_password_age&#39;: 0,
&#39;num_lower_char&#39;: 0,
&#39;num_numeric_char&#39;: 0,
&#39;num_passwords_saved&#39;: 5,
&#39;num_symbol_char&#39;: 0,
&#39;num_upper_char&#39;: 0,
&#39;password_min_length&#39;: 4,
&#39;reminder_days&#39;: 15}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### password_setting examples

<div class="field-examples" data-field-example="field-password-setting">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "password_setting": {"value":"<password_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-restart-banner-setting">
<span id="restart-banner-setting"></span><span id="grid-restart-banner-setting"></span><span id="grid.restart_banner_setting"></span>

<h3 id="field-restart-banner-setting"><code>restart_banner_setting</code></h3>

<p>The setting for the Restart Banner.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-grid-restartbannersetting">Restart Banner Setting</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>{&#39;enable_double_confirmation&#39;: False, &#39;enabled&#39;: True}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### restart_banner_setting examples

<div class="field-examples" data-field-example="field-restart-banner-setting">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "restart_banner_setting": {"value":"<restart_banner_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-restart-status">
<span id="restart-status"></span><span id="grid-restart-status"></span><span id="grid.restart_status"></span>

<h3 id="field-restart-status"><code>restart_status</code></h3>

<p>The restart status for the Grid.</p>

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

<p>The restart_status cannot be updated.</p>
<p>restart_status cannot be written.</p></div>

#### restart_status examples

<div class="field-examples" data-field-example="field-restart-status">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "restart_status": "<restart_status>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-rpz-hit-rate-interval">
<span id="rpz-hit-rate-interval"></span><span id="grid-rpz-hit-rate-interval"></span><span id="grid.rpz_hit_rate_interval"></span>

<h3 id="field-rpz-hit-rate-interval"><code>rpz_hit_rate_interval</code></h3>

<p>The time interval (in seconds) that determines how often the appliance
calculates the RPZ hit rate.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 10 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>10</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### rpz_hit_rate_interval examples

<div class="field-examples" data-field-example="field-rpz-hit-rate-interval">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "rpz_hit_rate_interval": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-rpz-hit-rate-max-query">
<span id="rpz-hit-rate-max-query"></span><span id="grid-rpz-hit-rate-max-query"></span><span id="grid.rpz_hit_rate_max_query"></span>

<h3 id="field-rpz-hit-rate-max-query"><code>rpz_hit_rate_max_query</code></h3>

<p>The maximum number of incoming queries between the RPZ hit rate checks.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 100000 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>100000</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### rpz_hit_rate_max_query examples

<div class="field-examples" data-field-example="field-rpz-hit-rate-max-query">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "rpz_hit_rate_max_query": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-rpz-hit-rate-min-query">
<span id="rpz-hit-rate-min-query"></span><span id="grid-rpz-hit-rate-min-query"></span><span id="grid.rpz_hit_rate_min_query"></span>

<h3 id="field-rpz-hit-rate-min-query"><code>rpz_hit_rate_min_query</code></h3>

<p>The minimum number of incoming queries between the RPZ hit rate checks.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 1000 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>1000</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### rpz_hit_rate_min_query examples

<div class="field-examples" data-field-example="field-rpz-hit-rate-min-query">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "rpz_hit_rate_min_query": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-scheduled-backup">
<span id="scheduled-backup"></span><span id="grid-scheduled-backup"></span><span id="grid.scheduled_backup"></span>

<h3 id="field-scheduled-backup"><code>scheduled_backup</code></h3>

<p>The scheduled backup configuration.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-scheduledbackup">Scheduled backup settings</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;backup_frequency&#39;: &#39;WEEKLY&#39;,
&#39;backup_type&#39;: &#39;LOCAL&#39;,
&#39;discovery_data&#39;: True,
&#39;download_keys&#39;: False,
&#39;enable&#39;: True,
&#39;hour_of_day&#39;: 3,
&#39;keep_local_copy&#39;: False,
&#39;key_type&#39;: &#39;id_rsa&#39;,
&#39;minutes_past_hour&#39;: 0,
&#39;nios_data&#39;: True,
&#39;operation&#39;: &#39;NONE&#39;,
&#39;restore_type&#39;: &#39;FTP&#39;,
&#39;splunk_app_data&#39;: True,
&#39;status&#39;: &#39;IDLE&#39;,
&#39;upload_keys&#39;: False,
&#39;use_keys&#39;: False,
&#39;weekday&#39;: &#39;SATURDAY&#39;}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### scheduled_backup examples

<div class="field-examples" data-field-example="field-scheduled-backup">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "scheduled_backup": {"value":"<scheduled_backup>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-secret">
<span id="secret"></span><span id="grid-secret"></span><span id="grid.secret"></span>

<h3 id="field-secret"><code>secret</code></h3>

<p>The shared secret of the Grid. This is a write-only attribute.</p>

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

<p>secret is not readable.</p></div>

#### secret examples

<div class="field-examples" data-field-example="field-secret">

Reference example:

```text
_return_fields=secret
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-security-banner-setting">
<span id="security-banner-setting"></span><span id="grid-security-banner-setting"></span><span id="grid.security_banner_setting"></span>

<h3 id="field-security-banner-setting"><code>security_banner_setting</code></h3>

<p>The Grid security banner settings.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-setting-securitybanner">Security banner settings</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>{&#39;color&#39;: &#39;GREEN&#39;, &#39;enable&#39;: False, &#39;level&#39;: &#39;UNCLASSIFIED&#39;}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### security_banner_setting examples

<div class="field-examples" data-field-example="field-security-banner-setting">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "security_banner_setting": {"value":"<security_banner_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-security-setting">
<span id="security-setting"></span><span id="grid-security-setting"></span><span id="grid.security_setting"></span>

<h3 id="field-security-setting"><code>security_setting</code></h3>

<p>The Grid security settings.
To update or modify a value in security_setting through WAPI,it is
mandatory to specify all writable fields and parameters in the WAPI command.
Else the ACL field [admin_access_items] will be removed.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-setting-security">Security settings</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;admin_access_items&#39;: [],
&#39;audit_log_rolling_enable&#39;: True,
&#39;disable_concurrent_login&#39;: False,
&#39;http_redirect_enable&#39;: False,
&#39;login_banner_enable&#39;: True,
&#39;login_banner_text&#39;: &#39;Disconnect NOW if you have not been expressly &#39;
                     &#39;authorized to use this system.&#39;,
&#39;remote_console_access_enable&#39;: False,
&#39;security_access_enable&#39;: False,
&#39;security_access_remote_console_enable&#39;: True,
&#39;session_timeout&#39;: 600,
&#39;ssh_perm_enable&#39;: True,
&#39;support_access_enable&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### security_setting examples

<div class="field-examples" data-field-example="field-security-setting">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "security_setting": {"value":"<security_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-service-status">
<span id="service-status"></span><span id="grid-service-status"></span><span id="grid.service_status"></span>

<h3 id="field-service-status"><code>service_status</code></h3>

<p>Determines overall service status of the Grid.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: FAILED INACTIVE OFFLINE UNKNOWN WARNING WORKING |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The service_status cannot be updated.</p>
<p>service_status cannot be written.</p></div>

#### service_status examples

<div class="field-examples" data-field-example="field-service-status">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "service_status": "<service_status>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-snmp-setting">
<span id="snmp-setting"></span><span id="grid-snmp-setting"></span><span id="grid.snmp_setting"></span>

<h3 id="field-snmp-setting"><code>snmp_setting</code></h3>

<p>The Grid SNMP settings.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-setting-snmp">SNMP setting</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;queries_enable&#39;: False,
&#39;snmpv3_queries_enable&#39;: False,
&#39;snmpv3_traps_enable&#39;: False,
&#39;syscontact&#39;: [],
&#39;sysdescr&#39;: [],
&#39;syslocation&#39;: [],
&#39;sysname&#39;: [],
&#39;trap_receivers&#39;: [],
&#39;traps_enable&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### snmp_setting examples

<div class="field-examples" data-field-example="field-snmp-setting">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "snmp_setting": {"value":"<snmp_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-support-bundle-download-timeout">
<span id="support-bundle-download-timeout"></span><span id="grid-support-bundle-download-timeout"></span><span id="grid.support_bundle_download_timeout"></span>

<h3 id="field-support-bundle-download-timeout"><code>support_bundle_download_timeout</code></h3>

<p>Support bundle download timeout in seconds.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 1200 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>1200</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### support_bundle_download_timeout examples

<div class="field-examples" data-field-example="field-support-bundle-download-timeout">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "support_bundle_download_timeout": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-syslog-facility">
<span id="syslog-facility"></span><span id="grid-syslog-facility"></span><span id="grid.syslog_facility"></span>

<h3 id="field-syslog-facility"><code>syslog_facility</code></h3>

<p>If ‘audit_to_syslog_enable’ is set to True, the facility that
determines the processes and daemons from which the log messages
are generated.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: DAEMON LOCAL0 LOCAL1 LOCAL2 LOCAL3 LOCAL4 LOCAL5 LOCAL6 LOCAL7 |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | DAEMON |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>DAEMON</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### syslog_facility examples

<div class="field-examples" data-field-example="field-syslog-facility">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "syslog_facility": "<syslog_facility>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-syslog-servers">
<span id="syslog-servers"></span><span id="grid-syslog-servers"></span><span id="grid.syslog_servers"></span>

<h3 id="field-syslog-servers"><code>syslog_servers</code></h3>

<p>The list of external syslog servers.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-syslogserver">Syslog server</a> struct array. |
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



#### syslog_servers examples

<div class="field-examples" data-field-example="field-syslog-servers">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "syslog_servers": ["<syslog_servers>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-syslog-size">
<span id="syslog-size"></span><span id="grid-syslog-size"></span><span id="grid.syslog_size"></span>

<h3 id="field-syslog-size"><code>syslog_size</code></h3>

<p>The maximum size for the syslog file expressed in megabytes.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 300 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>300</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### syslog_size examples

<div class="field-examples" data-field-example="field-syslog-size">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "syslog_size": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-threshold-traps">
<span id="threshold-traps"></span><span id="grid-threshold-traps"></span><span id="grid.threshold_traps"></span>

<h3 id="field-threshold-traps"><code>threshold_traps</code></h3>

<p>Determines the list of threshold traps.
The user can only change the values for each trap or remove traps.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-thresholdtrap">The Grid SNMP threshold trap structure</a> struct array. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | All threshold traps |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>All threshold traps</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### threshold_traps examples

<div class="field-examples" data-field-example="field-threshold-traps">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "threshold_traps": ["<threshold_traps>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-time-zone">
<span id="time-zone"></span><span id="grid-time-zone"></span><span id="grid.time_zone"></span>

<h3 id="field-time-zone"><code>time_zone</code></h3>

<p>The time zone of the Grid. The UTC string that represents the time zone,
such as “US/Eastern”.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | UTC |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>UTC</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### time_zone examples

<div class="field-examples" data-field-example="field-time-zone">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "time_zone": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-token-usage-delay">
<span id="token-usage-delay"></span><span id="grid-token-usage-delay"></span><span id="grid.token_usage_delay"></span>

<h3 id="field-token-usage-delay"><code>token_usage_delay</code></h3>

<p>The delayed usage (in minutes) of a permission token.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 10 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>10</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### token_usage_delay examples

<div class="field-examples" data-field-example="field-token-usage-delay">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "token_usage_delay": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-traffic-capture-auth-dns-setting">
<span id="traffic-capture-auth-dns-setting"></span><span id="grid-traffic-capture-auth-dns-setting"></span><span id="grid.traffic_capture_auth_dns_setting"></span>

<h3 id="field-traffic-capture-auth-dns-setting"><code>traffic_capture_auth_dns_setting</code></h3>

<p>Grid level settings for enabling authoritative DNS latency
thresholds for automated traffic capture.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-setting-triggeruthdnslatency">Grid level settings for traffic capture based on authoritative DNS</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;auth_dns_latency_listen_on_source&#39;: &#39;VIP_V4&#39;,
&#39;auth_dns_latency_trigger_enable&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### traffic_capture_auth_dns_setting examples

<div class="field-examples" data-field-example="field-traffic-capture-auth-dns-setting">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "traffic_capture_auth_dns_setting": {"value":"<traffic_capture_auth_dns_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-traffic-capture-chr-setting">
<span id="traffic-capture-chr-setting"></span><span id="grid-traffic-capture-chr-setting"></span><span id="grid.traffic_capture_chr_setting"></span>

<h3 id="field-traffic-capture-chr-setting"><code>traffic_capture_chr_setting</code></h3>

<p>Grid level settings for enabling DNS cache hit ratio threshold
for automated traffic capture.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-setting-trafficcapturechr">Grid level Traffic capture chr setting</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>{&#39;chr_trigger_enable&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### traffic_capture_chr_setting examples

<div class="field-examples" data-field-example="field-traffic-capture-chr-setting">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "traffic_capture_chr_setting": {"value":"<traffic_capture_chr_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-traffic-capture-qps-setting">
<span id="traffic-capture-qps-setting"></span><span id="grid-traffic-capture-qps-setting"></span><span id="grid.traffic_capture_qps_setting"></span>

<h3 id="field-traffic-capture-qps-setting"><code>traffic_capture_qps_setting</code></h3>

<p>Grid level settings for enabling DNS query per second threshold
for automated traffic capture.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-setting-trafficcaptureqps">Grid level traffic capture QPS setting</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>{&#39;qps_trigger_enable&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### traffic_capture_qps_setting examples

<div class="field-examples" data-field-example="field-traffic-capture-qps-setting">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "traffic_capture_qps_setting": {"value":"<traffic_capture_qps_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-traffic-capture-rec-dns-setting">
<span id="traffic-capture-rec-dns-setting"></span><span id="grid-traffic-capture-rec-dns-setting"></span><span id="grid.traffic_capture_rec_dns_setting"></span>

<h3 id="field-traffic-capture-rec-dns-setting"><code>traffic_capture_rec_dns_setting</code></h3>

<p>Grid level settings for enabling recursive DNS latency thresholds
for automated traffic capture.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-setting-triggerrecdnslatency">Grid level settings for traffic capture based on recursive</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;kpi_monitored_domains&#39;: [],
&#39;rec_dns_latency_listen_on_source&#39;: &#39;VIP_V4&#39;,
&#39;rec_dns_latency_trigger_enable&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### traffic_capture_rec_dns_setting examples

<div class="field-examples" data-field-example="field-traffic-capture-rec-dns-setting">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "traffic_capture_rec_dns_setting": {"value":"<traffic_capture_rec_dns_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-traffic-capture-rec-queries-setting">
<span id="traffic-capture-rec-queries-setting"></span><span id="grid-traffic-capture-rec-queries-setting"></span><span id="grid.traffic_capture_rec_queries_setting"></span>

<h3 id="field-traffic-capture-rec-queries-setting"><code>traffic_capture_rec_queries_setting</code></h3>

<p>Grid level settings for enabling count for concurrent outgoing
recursive queries for automated traffic capture.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-setting-triggerrecqueries">Grid level settings for traffic capture based on recursive</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>{&#39;recursive_clients_count_trigger_enable&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### traffic_capture_rec_queries_setting examples

<div class="field-examples" data-field-example="field-traffic-capture-rec-queries-setting">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "traffic_capture_rec_queries_setting": {"value":"<traffic_capture_rec_queries_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-trap-notifications">
<span id="trap-notifications"></span><span id="grid-trap-notifications"></span><span id="grid.trap_notifications"></span>

<h3 id="field-trap-notifications"><code>trap_notifications</code></h3>

<p>Determines configuration of the trap notifications.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-trapnotification">The Grid SNMP trap notification structure</a> struct array. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | All trap notifications |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>All trap notifications</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### trap_notifications examples

<div class="field-examples" data-field-example="field-trap-notifications">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "trap_notifications": ["<trap_notifications>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-updates-download-member-config">
<span id="updates-download-member-config"></span><span id="grid-updates-download-member-config"></span><span id="grid.updates_download_member_config"></span>

<h3 id="field-updates-download-member-config"><code>updates_download_member_config</code></h3>

<p>The list of member configuration structures, which provides
information and settings for configuring the member that is
responsible for downloading updates.</p>

| Attribute | Value |
|---|---|
| Type | An <a href="/reference/structs/#struct-updatesdownloadmemberconfig">Updates Download Member Configuration</a> struct array. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>[{&#39;interface&#39;: &#39;ANY&#39;, &#39;is_online&#39;: True, &#39;member&#39;: None}]
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### updates_download_member_config examples

<div class="field-examples" data-field-example="field-updates-download-member-config">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "updates_download_member_config": ["<updates_download_member_config>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vpn-port">
<span id="vpn-port"></span><span id="grid-vpn-port"></span><span id="grid.vpn_port"></span>

<h3 id="field-vpn-port"><code>vpn_port</code></h3>

<p>The VPN port.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 1194 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>1194</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### vpn_port examples

<div class="field-examples" data-field-example="field-vpn-port">

Response field example:

```json
{
  "_ref": "grid/<object-reference>",
  "vpn_port": 10
}
```

</div>

</section>

<div class="callout info"><strong>Function calls:</strong> Call object functions with <code>POST</code> and the method-specific <code>_function</code> option. Supply documented input fields either as query arguments or in the request body, but not both. See the <a href="/getting-started/methods/#function-calls">function-call method guide</a> for the general request pattern; the function sections below remain the authoritative source for object-specific inputs, outputs, and restrictions.</div>

<section id="function-calls">
<h2>Function Calls</h2>
<section id="control-ip-address">
<a id="grid-control-ip-address"></a><h3>control_ip_address</h3>
<p>Use this function to control selected IP addresses.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>addresses</strong> ( String array. ). This parameter is mandatory.
The IP addresses list.</p>
<p><strong>exclude</strong> ( Bool. )
This flag controls whether selected IP addresses should be excluded.</p>
<p><strong>network_view</strong> ( String. )
The name of the network view in which this IP addresses resides.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="download-join-file">
<a id="grid-download-join-file"></a><h3>download_join_file</h3>
<p>This function retrieves join file for the grid.
See the file downloading sample code in the manual
<a href="/reference/legacy-curl-samples/#samplecode-download">here</a> and <a href="#legacy-link">the fileop object</a> for more information.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>token</strong> ( String. )
The token is used for calling the downloadcomplete function.</p>
<p><strong>url</strong> ( String. )
For local (not remote) uploads, the URL from which the requested file
is downloaded.</p>
</section>
<section id="empty-recycle-bin">
<a id="grid-empty-recycle-bin"></a><h3>empty_recycle_bin</h3>
<p>Empty the recycle bin.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="generate-join-info">
<a id="grid-generate-join-info"></a><h3>generate_join_info</h3>
<p>This function retrieves join information for the grid.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>mgm_communication_mode</strong> ( String. Valid values are: “MODE1”, “MODE2” ). This parameter is mandatory.
Specifies the mod whether msster grid initiated or subgrid initiated</p>
<p><strong>Output fields</strong></p>
<p><strong>expiration</strong> ( Timestamp. )
The timestamp when the sub grid join token expires.</p>
<p><strong>join_token</strong> ( String. )
The join token.</p>
</section>
<section id="generate-tsig-key">
<a id="grid-generate-tsig-key"></a><h3>generate_tsig_key</h3>
<p>This function is used to generate TSIG key.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>tsig_key_algorithm</strong> ( String. Valid values are: “HMAC-MD5”, “HMAC-SHA256” )
The TSIG key algorithm.
The default value is “HMAC-MD5”.</p>
<p><strong>tsig_key_size</strong> ( String. Valid values are: “128”, “256”, “512” )
The TSIG key size.
The default value is “128”.</p>
<p><strong>Output fields</strong></p>
<p><strong>tsig_key</strong> ( String. )
The TSIG key generated.</p>
</section>
<section id="get-all-template-vendor-id">
<a id="grid-get-all-template-vendor-id"></a><h3>get_all_template_vendor_id</h3>
<p>Use this function to get all unique vendor identifiers for the
outbound templates.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>outbound_type</strong> ( String. Valid values are: “REST”, “DXL”, “SYSLOG” )
The outbound type of the templates.
The default value is “REST”.</p>
<p><strong>Output fields</strong></p>
<p><strong>vendor_identifiers</strong> ( String array. )
The vendor identifiers.</p>
</section>
<section id="get-grid-revert-status">
<a id="grid-get-grid-revert-status"></a><h3>get_grid_revert_status</h3>
<p>This function is used to retrieve the revert status of the Infoblox
Grid.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>revert_allowed</strong> ( Bool. )
Determines whether a revert is allowed.</p>
<p><strong>revert_version</strong> ( String. )
The revert version.</p>
</section>
<section id="get-rpz-threat-details">
<a id="grid-get-rpz-threat-details"></a><h3>get_rpz_threat_details</h3>
<p>Requests RPZ threat details through the ThreatStop RESTful API.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>rpz_rule_name</strong> ( String. ). This parameter is mandatory.
The RPZ rule name.</p>
<p><strong>Output fields</strong></p>
<p><strong>active</strong> ( Bool. )
The rule status whether it is active or not.</p>
<p><strong>danger_level</strong> ( Unsigned integer. )
The value of a danger level.</p>
<p><strong>description</strong> ( String. )
The description.</p>
<p><strong>first_identified</strong> ( Timestamp. )
The timestamp when the threat was first identified.</p>
<p><strong>known</strong> ( Bool. )
The rule status whether it is known or not.</p>
<p><strong>last_seen</strong> ( Timestamp. )
The timestamp when the threat was first identified.</p>
<p><strong>name</strong> ( String. )
The threat name.</p>
<p><strong>public_description</strong> ( String. )
The public description about the threat.</p>
<p><strong>short_description</strong> ( String. )
The short description about the threat.</p>
</section>
<section id="get-template-schema-versions">
<a id="grid-get-template-schema-versions"></a><h3>get_template_schema_versions</h3>
<p>Get all schema versions for the RESTful API templates.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>schema_type</strong> ( String. Valid values are: “REST_ENDPOINT”, “REST_EVENT” ). This parameter is mandatory.
The type of RESTful API template schema to be exported.</p>
<p><strong>Output fields</strong></p>
<p><strong>versions</strong> ( String array. )
The RESTful API template versions sorted in ascending order.</p>
</section>
<section id="join">
<a id="grid-join"></a><h3>join</h3>
<p>Join an Infoblox appliance to an existing grid.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>grid_name</strong> ( String. ). This parameter is mandatory.
The name of the grid.</p>
<p><strong>master</strong> ( String. ). This parameter is mandatory.
The virtual IP address of the grid master.</p>
<p><strong>shared_secret</strong> ( String. ). This parameter is mandatory.
The shared secret string of the grid.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="join-mgm">
<a id="grid-join-mgm"></a><h3>join_mgm</h3>
<p>This function allows a Grid to join the Multi-Grid Master.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>connection_disabled</strong> ( Bool. )
Indicates whether the sub-grid is currently disabled (true) or not (false)</p>
<p><strong>discovery_sync_disabled</strong> ( Bool. )
Indicates if this subgrid have discovery service enabled.</p>
<p><strong>file_token</strong> ( String. ). This parameter is mandatory.
The token returned by <a href="/reference/objects/fileop/#fileop-uploadinit">the uploadinit function call in object fileop</a>.</p>
<p><strong>grid_name</strong> ( String. )
The name of the managed Grid cluster.</p>
<p><strong>join_token</strong> ( String. ). This parameter is mandatory.
Join token associated with the file.</p>
<p><strong>sgm_address</strong> ( String. ). This parameter is mandatory.
FQDN or IP of the SGM.</p>
<p><strong>sgm_port</strong> ( Unsigned integer. )
Port of the OpenVPN service.</p>
<p><strong>use_mgmt_port</strong> ( Bool. )
Whether to use management port or not.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="join-mgm-mod2">
<a id="grid-join-mgm-mod2"></a><h3>join_mgm_mod2</h3>
<p>This function allows a Grid to join the Sub-Grid.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>connection_disabled</strong> ( Bool. )
Indicates whether the sub-grid is currently disabled (true) or not (false)</p>
<p><strong>discovery_sync_disabled</strong> ( Bool. )
Indicates if this subgrid have discovery service enabled.</p>
<p><strong>grid_name</strong> ( String. )
The name of the managed Grid cluster.</p>
<p><strong>mgm_communication_mode</strong> ( String. ). This parameter is mandatory.
MGM Communication Mode</p>
<p><strong>sgm_address</strong> ( String. )
FQDN or IP of the SGM.</p>
<p><strong>use_mgmt_port</strong> ( Bool. )
Whether to use management port or not.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="leave-mgm">
<a id="grid-leave-mgm"></a><h3>leave_mgm</h3>
<p>This function allows a Grid to leave the Multi-Grid Master.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="member-upgrade">
<a id="grid-member-upgrade"></a><h3>member_upgrade</h3>
<p>Use this function to upgrade a single member that was
reverted during the staged upgrade process or to revert
a single member if it does not behave properly after an
upgrade.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>action</strong> ( String. Valid values are: “UPGRADE”, “REVERT” )
The action to execute.
The default value is “UPGRADE”.</p>
<p><strong>member</strong> ( String. ). This parameter is mandatory.
The FQDN of the member to be upgraded.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="node-registration">
<a id="grid-node-registration"></a><h3>node_registration</h3>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>hardware_id</strong> ( String. ). This parameter is mandatory.
Hardware ID.</p>
<p><strong>hardware_model</strong> ( String. ). This parameter is mandatory.
Hardware Model</p>
<p><strong>hardware_type</strong> ( String. ). This parameter is mandatory.
Hardware Type</p>
<p><strong>licenses</strong> ( String array. ). This parameter is mandatory.
List Of Licenses</p>
<p><strong>token</strong> ( String. ). This parameter is mandatory.
Identifier of the Physical Node that is used to Join to the Grid.</p>
<p><strong>Output fields</strong></p>
<p><strong>gm_ip_join</strong> ( String. )
Grid Master IP address that must be used for joining</p>
<p><strong>grid_name</strong> ( String. )
Grid Name</p>
<p><strong>grid_secret</strong> ( String. )
Grid Secret</p>
<p><strong>hardware_id</strong> ( String. )
Hardware ID.</p>
<p><strong>licenses</strong> ( String array. )
List Of Licenses</p>
<p><strong>use_mgmt_port_to_join</strong> ( Bool. )
Set to True if member must use its MGMT port             while joining the Grid.The default value is “False”.</p>
</section>
<section id="publish-changes">
<a id="grid-publish-changes"></a><h3>publish_changes</h3>
<p>Publish configuration changes to all Grid members or
to a particular one.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>member</strong> ( String. )
The member for which the changes are published.</p>
<p><strong>member_order</strong> ( String. Valid values are: “SIMULTANEOUSLY”, “SEQUENTIALLY” )
Determines whether changes are published on all
members without delay (‘SIMULTANEOUSLY’) or with
delay (‘SEQUENTIALLY’).
The default value is “SIMULTANEOUSLY”.</p>
<p><strong>sequential_delay</strong> ( Unsigned integer. )
The delay between publishing configuration changes
on members in seconds.
The default value is “0”.</p>
<p><strong>services</strong> ( String. Valid values are: “ALL”, “ATP” )
The service name to which configuration changes should be sent.
The default value is “ALL”.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="query-fqdn-on-member">
<a id="grid-query-fqdn-on-member"></a><h3>query_fqdn_on_member</h3>
<p>Invokes dig command on a member for a specific FQDN.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>fqdn</strong> ( String. ). This parameter is mandatory.
The FQDN to query.</p>
<p><strong>member</strong> ( String. )
The host name of the member. If no value is passed then Grid master         will be treated as a member.
The default value is “None”.</p>
<p><strong>name_server</strong> ( String. )
The Name Server to query, either a name or IPv4/6 address.
The default value is “”.</p>
<p><strong>record_type</strong> ( String. Valid values are: “ANY”, “A”, “AAAA”, “CNAME”, “DNAME”, “MX”, “NAPTR”, “NS”, “PTR”, “SRV”, “TXT”, “AXFR”, “SVCB”, “HTTPS” )
The resource record type.
The default value is “ANY”.</p>
<p><strong>recursive_query</strong> ( Bool. )
Determines if this query is recursive or not.
The default value is “True”.</p>
<p><strong>source_ip</strong> ( String. )
This parameter sets the source IP address of the query.         If any member IP is passed as input for the source_ip field,         then the member field should also be passed         with the corresponding member hostname.
The default value is “None”.</p>
<p><strong>Output fields</strong></p>
<p><strong>dig_started</strong> ( Timestamp. )
The timestamp when the dig started.</p>
<p><strong>result</strong> ( String. Valid values are: “NOERROR”, “FORMERR”, “SERVFAIL”, “NXDOMAIN”, “NOTIMP”, “REFUSED”, “INTERNAL_ERROR” )
The dig request return code.</p>
<p><strong>result_text</strong> ( String. )
The dig result text, multi-lined text.</p>
<p><strong>source_address</strong> ( String. )
The source IP address of the query.         If the ‘source_ip’ field is not specified but the         ‘name_server’ field is specified, then the DNS query         is sent from an available interface on the member and         the value of the source_address’ field will be “any”.</p>
</section>
<section id="requestrestartservicestatus">
<a id="grid-requestrestartservicestatus"></a><h3>requestrestartservicestatus</h3>
<p>Use this function to request the Grid service status.
This function will refresh <a href="#legacy-link">the restartservicestatus object</a>.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>service_option</strong> ( String. Valid values are: “ALL”, “DHCP”, “DNS” )
This field indicates the services for which you want to
request status.
The default value is “ALL”.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="restartservices">
<a id="grid-restartservices"></a><h3>restartservices</h3>
<p>This function controls the Grid services.
Please note that fields ‘member_order’, ‘service_option’ and ‘sequential_delay’ are deprecated from NIOS-9.0.7 version onwards. Instead, use ‘mode’, ‘services’ and ‘restart_setting’ of the grid:dns or grid:dhcpproperties.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>groups</strong> ( String array. )
The list of the Service Restart Groups to restart.</p>
<p><strong>members</strong> ( String array. )
The list of the Grid Members to restart.</p>
<p><strong>mode</strong> ( String. Valid values are: “GROUPED”, “SEQUENTIAL”, “SIMULTANEOUS” )
The restart method in case of grid restart.
The default value is “None”.</p>
<p><strong>restart_option</strong> ( String. Valid values are: “FORCE_RESTART”, “RESTART_IF_NEEDED” )
This field controls whether services are restarted
unconditionally or when needed.
The default value is “RESTART_IF_NEEDED”.</p>
<p><strong>services</strong> ( String. Valid values are: “ALL”, “DNS”, “DHCP”, “DHCPV4”, “DHCPV6” )
The list of services the restart applicable to.
The default value is “ALL”.</p>
<p><strong>user_name</strong> ( String. )
Name of the user requesting the restart.
The default value is “None”.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="skip-member-upgrade">
<a id="grid-skip-member-upgrade"></a><h3>skip_member_upgrade</h3>
<p>This function allows the specified member to skip the
upgrade process.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>member</strong> ( String. ). This parameter is mandatory.
The FQDN of the member that will skip the upgrade
process.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="start-discovery">
<a id="grid-start-discovery"></a><h3>start_discovery</h3>
<p>Use this function to start the discovery on selected
objects.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>objects</strong> ( String array. ). This parameter is mandatory.
The list of refs to the relevant IPAM objects (Network,
Network Container, IP Address, Fixed Address, Host Record,
Range).</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="test-csp-api-connectivity">
<a id="grid-test-csp-api-connectivity"></a><h3>test_csp_api_connectivity</h3>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>password</strong> ( String. )
The password for the CspApiConfig.</p>
<p><strong>username</strong> ( String. )
The user name for the CspApiConfig.</p>
<p><strong>Output fields</strong></p>
<p><strong>error_message</strong> ( String. )
The error message when the test connectivity failed.</p>
<p><strong>overall_status</strong> ( String. Valid values are: “FAILED”, “SUCCESS” )
The overall status for the connectivity test.</p>
</section>
<section id="test-syslog-backup-server-connection">
<a id="grid-test-syslog-backup-server-connection"></a><h3>test_syslog_backup_server_connection</h3>
<p>This function can be used to test the connection to the
external backup syslog server.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>member</strong> ( String. )
The member for testing the connection.</p>
<p><strong>syslog_backup_server</strong> ( A/An <a href="/reference/structs/#struct-extsyslogbackupserver">External syslog backup server</a> struct. ). This parameter is mandatory.
The syslog backup server for testing the connection.</p>
<p><strong>Output fields</strong></p>
<p><strong>result</strong> ( String. Valid values are: “CANNOT_CONNECT”, “TEST_OK” )
The result of connection testing to the syslog server.</p>
</section>
<section id="test-syslog-connection">
<a id="grid-test-syslog-connection"></a><h3>test_syslog_connection</h3>
<p>Use this function to test a connection to the syslog server.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>syslog_server</strong> ( A/An <a href="/reference/structs/#struct-syslogserver">Syslog server</a> struct. ). This parameter is mandatory.
The syslog server for testing the connection.</p>
<p><strong>Output fields</strong></p>
<p><strong>result</strong> ( String. Valid values are: “CANNOT_CONNECT”, “TEST_OK”, “CERTIFICATE_IS_NOT_VALID” )
The result of connection testing to the syslog server.</p>
</section>
<section id="upgrade">
<a id="grid-upgrade"></a><h3>upgrade</h3>
<p>This function provides control over the Grid upgrade.
The upgrade process normally is as follows:
1) Upload the upgrade file
using <a href="/reference/objects/fileop/#fileop-set-upgrade-file">the set_upgrade_file function call in object fileop</a>
2) call this function with ‘action’ set to ‘UPLOAD’,
this will prepare the uploaded file for deployment
3) call this function with ‘action’ set to
‘DISTRIBUTION_START’ which will start the Grid
distribution process.
4) call this function with ‘action’ set to ‘UPGRADE’
which will restart the appliances with the new NIOS
version.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>action</strong> ( String. Valid values are: “UPGRADE_PAUSE”, “UPGRADE_RESUME”, “DISTRIBUTION_PAUSE”, “DISTRIBUTION_RESUME”, “DISTRIBUTION_START”, “DISTRIBUTION_STOP”, “DOWNGRADE”, “REVERT”, “UPGRADE”, “UPGRADE_TEST_START”, “UPGRADE_TEST_STOP”, “UPLOAD” ). This parameter is mandatory.
Upgrade action.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="upgrade-group-now">
<a id="grid-upgrade-group-now"></a><h3>upgrade_group_now</h3>
<p>This function is used to run the immediate upgrade of the specified
group.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>upgrade_group</strong> ( String. ). This parameter is mandatory.
The upgrade group name to start the upgrade.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="upload-keytab">
<a id="grid-upload-keytab"></a><h3>upload_keytab</h3>
<p>This function is used to upload the keytab file to
the server that is not assigning the keys.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>token</strong> ( String. ). This parameter is mandatory.
The token returned by the uploadinit function call.</p>
<p><strong>Output fields</strong></p>
<p><strong>keys</strong> ( A/An <a href="#legacy-link">kerberoskey</a> object array. )
The list of GSS-TSIG keys uploaded to the appliance.</p>
</section>
<section id="validatecertificates">
<a id="grid-validatecertificates"></a><h3>validatecertificates</h3>
<p>Validates idns certificates and all certificates
from /infoblox/security/certs with openssl</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>complete_verification_result</strong> ( A/An <a href="/reference/structs/#struct-grid-certverificationresult">Openssl verification result for one certificate</a> struct array. )
An array for storing certificates serials/filenames
and openssl messages.</p>
</section>
</section>

## Examples


### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-272-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-272-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-272-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-272-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-272-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-272-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-272-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-272-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-272-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-272-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-272-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-272-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-272-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-272-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid?_return_fields=allow_recursive_deletion%2Caudit_log_format%2Caudit_to_syslog_enable%2Cautomated_traffic_capture_setting&_max_results=25"
```

</div>
<div id="tabs-272-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-272-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/grid?_return_fields=allow_recursive_deletion%2Caudit_log_format%2Caudit_to_syslog_enable%2Cautomated_traffic_capture_setting&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-272-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-272-python-tab" data-language="python">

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
    "grid",
    params={"_return_fields": "allow_recursive_deletion,audit_log_format,audit_to_syslog_enable,automated_traffic_capture_setting", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-272-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-272-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/grid?_return_fields=allow_recursive_deletion%2Caudit_log_format%2Caudit_to_syslog_enable%2Cautomated_traffic_capture_setting&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-272-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-272-go-tab" data-language="go">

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

    object := newWAPIObject("grid", []string{"allow_recursive_deletion", "audit_log_format", "audit_to_syslog_enable", "automated_traffic_capture_setting"}, nil)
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
<div id="tabs-272-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-272-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/grid", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "allow_recursive_deletion,audit_log_format,audit_to_syslog_enable,automated_traffic_capture_setting"), ("_max_results", "25")])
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

The Search section for `name` documents regex support. The pattern `^(example1|example2)$` selects either complete value, not a literal list: replace these illustrative values with appropriate data. Matches depend on actual Grid data and may be empty.

Read-only GET URL template (replace the host; the WAPI version matches the legacy capability evidence):

```text
https://GRID_HOST/wapi/v2.13.7/grid?name%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

### Create example

This object is documented as not supporting create operations in the current WAPI reference.

### Update example

This object is documented as not supporting update operations in the current WAPI reference.

### Delete example

This object is documented as not supporting delete operations in the current WAPI reference.



## Usage guidance

### Success response

Successful collection GET requests return matching objects.

```json
[
  {
    "_ref": "grid/<object-reference>",
    "allow_recursive_deletion": "<allow_recursive_deletion>"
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
<tr class="row-even"><td><p>allow_recursive_deletion</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>audit_log_format</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>audit_to_syslog_enable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>automated_traffic_capture_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>consent_banner_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>csp_api_config</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>csp_grid_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>deny_mgm_snapshots</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>descendants_action</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns_resolver_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dscp</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>email_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_federation</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_force_sync_join_token_to_gmc</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_gui_api_for_lan_vip</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_lom</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_member_redirect</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_recycle_bin</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_rir_swip</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>external_syslog_backup_servers</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>external_syslog_server_enable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>http_proxy_server_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>informational_banner_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>is_grid_visualization_visible</p></td>
<td><p>Bool</p></td>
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
<tr class="row-odd"><td><p>lom_users</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>mgm_strict_delegate_mode</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ms_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>~</p></td>
</tr>
<tr class="row-odd"><td><p>nat_groups</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ntp_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>objects_changes_tracking_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>password_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>restart_banner_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>restart_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>rpz_hit_rate_interval</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>rpz_hit_rate_max_query</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>rpz_hit_rate_min_query</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>scheduled_backup</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>secret</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>security_banner_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>security_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>service_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>snmp_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>support_bundle_download_timeout</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>syslog_facility</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>syslog_servers</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>syslog_size</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>threshold_traps</p></td>
<td><p>[struct]</p></td>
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
<tr class="row-even"><td><p>token_usage_delay</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>traffic_capture_auth_dns_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>traffic_capture_chr_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>traffic_capture_qps_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>traffic_capture_rec_dns_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>traffic_capture_rec_queries_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>trap_notifications</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>updates_download_member_config</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>vpn_port</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
