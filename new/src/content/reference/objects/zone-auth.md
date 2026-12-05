---
layout: "layouts/object.njk"
title: "zone_auth : DNS Authoritative Zone object."
objectName: "zone_auth"
objectTitle: "DNS Authoritative Zone object"
description: "An authoritative zone is a zone for which the local (primary or secondary) server references its own data when responding to queries. The local server is authoritative for the data in this zone and responds to queries for this data without referencing another server."
sourcePath: "objects/zone_auth.html"
permalink: "/reference/objects/zone-auth/index.html"
---

<span id="module-zone_auth"></span><span id="zone-auth-dns-authoritative-zone-object"></span>

## Object reference

<p>References to zone_auth are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of a DNS Auth Zone object reference has the following
components:</p>
<blockquote><ul>
<li><p>FQDN of the zone</p></li>
<li><p>Name of the view</p></li>
</ul>
</blockquote>
<p>Example: zone_auth/ZG5zLmhvc3QkLl9kZWZhd3QuaDE:zone.com/default</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/zone_auth` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/zone_auth` | Create operation against the object collection. Request body contains writable fields. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |
| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are omitted from this table.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Global search (searches via <a href="#legacy-link">the search object</a>)</p></li>
</ul>
<p>In addition the object does not support the following operations when managed on Cloud Platform members:</p>
<ul>
<li><p>Function calls</p></li>
</ul>

## Required fields for create

- `fqdn`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`address`](#field-address) | String. | Optional/conditional | Yes | No | No |
| [`allow_active_dir`](#field-allow-active-dir) | An <a href="/reference/structs/#struct-addressac">Address ac</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`allow_fixed_rrset_order`](#field-allow-fixed-rrset-order) | Bool. | Optional/conditional | Yes | Yes | No |
| [`allow_gss_tsig_for_underscore_zone`](#field-allow-gss-tsig-for-underscore-zone) | Bool. | Optional/conditional | Yes | Yes | No |
| [`allow_gss_tsig_zone_updates`](#field-allow-gss-tsig-zone-updates) | Bool. | Optional/conditional | Yes | Yes | No |
| [`allow_query`](#field-allow-query) | One of the following: <a href="/reference/structs/#struct-addressac">Address ac</a> struct, <a href="/reference/structs/#struct-tsigac">TSIG ac</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`allow_transfer`](#field-allow-transfer) | One of the following: <a href="/reference/structs/#struct-addressac">Address ac</a> struct, <a href="/reference/structs/#struct-tsigac">TSIG ac</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`allow_update`](#field-allow-update) | One of the following: <a href="/reference/structs/#struct-addressac">Address ac</a> struct, <a href="/reference/structs/#struct-tsigac">TSIG ac</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`allow_update_forwarding`](#field-allow-update-forwarding) | Bool. | Optional/conditional | Yes | Yes | No |
| [`aws_rte53_zone_info`](#field-aws-rte53-zone-info) | A <a href="/reference/structs/#struct-awsrte53zoneinfo">‘Aws Rte53 Zone Info</a> struct. | Optional/conditional | Yes | No | No |
| [`cloud_info`](#field-cloud-info) | A <a href="/reference/structs/#struct-grid-cloudapi-info">Cloud Information</a> struct. | Optional/conditional | Yes | No | No |
| [`comment`](#field-comment) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`copy_xfer_to_notify`](#field-copy-xfer-to-notify) | Bool. | Optional/conditional | Yes | Yes | No |
| [`create_ptr_for_bulk_hosts`](#field-create-ptr-for-bulk-hosts) | Bool. | Optional/conditional | No | Yes | No |
| [`create_ptr_for_hosts`](#field-create-ptr-for-hosts) | Bool. | Optional/conditional | No | Yes | No |
| [`create_underscore_zones`](#field-create-underscore-zones) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ddns_force_creation_timestamp_update`](#field-ddns-force-creation-timestamp-update) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ddns_principal_group`](#field-ddns-principal-group) | String. | Optional/conditional | Yes | Yes | No |
| [`ddns_principal_tracking`](#field-ddns-principal-tracking) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ddns_restrict_patterns`](#field-ddns-restrict-patterns) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ddns_restrict_patterns_list`](#field-ddns-restrict-patterns-list) | String array. | Optional/conditional | Yes | Yes | No |
| [`ddns_restrict_protected`](#field-ddns-restrict-protected) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ddns_restrict_secure`](#field-ddns-restrict-secure) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ddns_restrict_static`](#field-ddns-restrict-static) | Bool. | Optional/conditional | Yes | Yes | No |
| [`disable`](#field-disable) | Bool. | Optional/conditional | Yes | Yes | No |
| [`disable_forwarding`](#field-disable-forwarding) | Bool. | Optional/conditional | Yes | Yes | No |
| [`display_domain`](#field-display-domain) | String. | Optional/conditional | Yes | No | No |
| [`dns_fqdn`](#field-dns-fqdn) | String. | Optional/conditional | Yes | No | No |
| [`dns_integrity_enable`](#field-dns-integrity-enable) | Bool. | Optional/conditional | Yes | Yes | No |
| [`dns_integrity_frequency`](#field-dns-integrity-frequency) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`dns_integrity_member`](#field-dns-integrity-member) | String. | Optional/conditional | Yes | Yes | No |
| [`dns_integrity_verbose_logging`](#field-dns-integrity-verbose-logging) | Bool. | Optional/conditional | Yes | Yes | No |
| [`dns_soa_email`](#field-dns-soa-email) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`dnssec_key_params`](#field-dnssec-key-params) | A <a href="/reference/structs/#struct-dnsseckeyparams">DNSSEC Key parameters</a> struct. | Optional/conditional | Yes | Yes | No |
| [`dnssec_keys`](#field-dnssec-keys) | A <a href="/reference/structs/#struct-dnsseckey">DNSSEC Key</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`dnssec_ksk_rollover_date`](#field-dnssec-ksk-rollover-date) | Timestamp. | Optional/conditional | Yes | No | Yes |
| [`dnssec_zsk_rollover_date`](#field-dnssec-zsk-rollover-date) | Timestamp. | Optional/conditional | Yes | No | Yes |
| [`do_host_abstraction`](#field-do-host-abstraction) | Bool. | Optional/conditional | No | Yes | No |
| [`effective_check_names_policy`](#field-effective-check-names-policy) | String. Valid values are: FAIL WARN | Optional/conditional | Yes | Yes | No |
| [`effective_record_name_policy`](#field-effective-record-name-policy) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`extattrs`](#field-extattrs) | Extensible attributes. This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. | Optional/conditional | Yes | Yes | Yes |
| [`external_primaries`](#field-external-primaries) | An <a href="/reference/structs/#struct-extserver">External Server</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`external_secondaries`](#field-external-secondaries) | An <a href="/reference/structs/#struct-extserver">External Server</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`fqdn`](#field-fqdn) | String. Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`grid_primary`](#field-grid-primary) | A <a href="/reference/structs/#struct-memberserver">Member Server</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`grid_primary_shared_with_ms_parent_delegation`](#field-grid-primary-shared-with-ms-parent-delegation) | Bool. | Optional/conditional | Yes | No | No |
| [`grid_secondaries`](#field-grid-secondaries) | A <a href="/reference/structs/#struct-memberserver">Member Server</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`import_from`](#field-import-from) | String. | Optional/conditional | No | Yes | No |
| [`is_dnssec_enabled`](#field-is-dnssec-enabled) | Bool. | Optional/conditional | Yes | No | No |
| [`is_dnssec_signed`](#field-is-dnssec-signed) | Bool. | Optional/conditional | Yes | No | No |
| [`is_multimaster`](#field-is-multimaster) | Bool. | Optional/conditional | Yes | No | No |
| [`last_queried`](#field-last-queried) | Timestamp. | Optional/conditional | Yes | No | No |
| [`last_queried_acl`](#field-last-queried-acl) | An <a href="/reference/structs/#struct-addressac">Address ac</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`locked`](#field-locked) | Bool. | Optional/conditional | Yes | Yes | No |
| [`locked_by`](#field-locked-by) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`mask_prefix`](#field-mask-prefix) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`member_soa_mnames`](#field-member-soa-mnames) | A <a href="/reference/structs/#struct-gridmember-soamname">Per-master SOA MNAME Information</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`member_soa_serials`](#field-member-soa-serials) | A <a href="/reference/structs/#struct-gridmember-soaserial">Per-master SOA Serial Information</a> struct array. | Optional/conditional | Yes | No | No |
| [`mgm_private`](#field-mgm-private) | Bool. | Optional/conditional | Yes | Yes | No |
| [`mgm_private_overridable`](#field-mgm-private-overridable) | Bool. | Optional/conditional | Yes | No | No |
| [`ms_ad_integrated`](#field-ms-ad-integrated) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ms_allow_transfer`](#field-ms-allow-transfer) | An <a href="/reference/structs/#struct-addressac">Address ac</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`ms_allow_transfer_mode`](#field-ms-allow-transfer-mode) | String. Valid values are: ADDRESS_AC ANY ANY_NS NONE | Optional/conditional | Yes | Yes | No |
| [`ms_dc_ns_record_creation`](#field-ms-dc-ns-record-creation) | An <a href="/reference/structs/#struct-msserver-dcnsrecordcreation">An Infoblox Active Directory Domain Controller object</a> struct array. <blockquote> The field also supports automatic selection of the domain controllers list based on the specified Auth Zone or MS Server. You can specify the source object in the following ways: Using the IP addresses of all MS Servers belonging to the same Active Directory domain as the MS Server which is specified by reference or address: func:getdcnsrecordcreationlist:SERVERS_IN_DOMAIN,&lt;reference&gt; func:getdcnsrecordcreationlist:SERVERS_IN_DOMAIN,&lt;address&gt; Using the list from an existing Active Directory zone which is specified by reference or fqdn/view (optional, if the view is not specified, the default view will be used): func:getdcnsrecordcreationlist:ZONE,&lt;reference&gt; func:getdcnsrecordcreationlist:ZONE,&lt;fqdn&gt;[,&lt;view&gt;] NOTE: Automatic selection is supported only for JSON and XML requests. Examples: func:getdcnsrecordcreationlist:SERVERS_IN_DOMAIN,msserver/ZG54dfgsrDEFfsfsLzA:10.0.0.1 func:getdcnsrecordcreationlist:SERVERS_IN_DOMAIN,10.0.0.1 func:getdcnsrecordcreationlist:ZONE,auth_zone/ZG54dfgsrDEFfsfsLzA:zone.com/default func:getdcnsrecordcreationlist:ZONE,zone.com,external </blockquote> | Optional/conditional | Yes | Yes | No |
| [`ms_ddns_mode`](#field-ms-ddns-mode) | String. Valid values are: ANY NONE SECURE | Optional/conditional | Yes | Yes | No |
| [`ms_managed`](#field-ms-managed) | String. Valid values are: AUTH_BOTH AUTH_PRIMARY AUTH_SECONDARY NONE STUB | Optional/conditional | Yes | No | No |
| [`ms_primaries`](#field-ms-primaries) | A <a href="/reference/structs/#struct-msdnsserver">Msserver Server</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`ms_read_only`](#field-ms-read-only) | Bool. | Optional/conditional | Yes | No | No |
| [`ms_secondaries`](#field-ms-secondaries) | A <a href="/reference/structs/#struct-msdnsserver">Msserver Server</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`ms_sync_disabled`](#field-ms-sync-disabled) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ms_sync_master_name`](#field-ms-sync-master-name) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`network_associations`](#field-network-associations) | An array of the following objects: <a href="#legacy-link">network</a>, <a href="#legacy-link">networkcontainer</a>, <a href="#legacy-link">ipv6network</a>, <a href="#legacy-link">ipv6networkcontainer</a>. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | No | No |
| [`network_view`](#field-network-view) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`notify_delay`](#field-notify-delay) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`ns_group`](#field-ns-group) | String. | Optional/conditional | Yes | Yes | No |
| [`parent`](#field-parent) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`prefix`](#field-prefix) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`primary_type`](#field-primary-type) | String. Valid values are: External Grid Microsoft None | Optional/conditional | Yes | No | No |
| [`record_name_policy`](#field-record-name-policy) | String. | Optional/conditional | Yes | Yes | No |
| [`records_monitored`](#field-records-monitored) | Bool. | Optional/conditional | Yes | No | No |
| [`restart_if_needed`](#field-restart-if-needed) | Bool. | Optional/conditional | No | Yes | No |
| [`rr_not_queried_enabled_time`](#field-rr-not-queried-enabled-time) | Timestamp. | Optional/conditional | Yes | No | No |
| [`scavenging_settings`](#field-scavenging-settings) | A <a href="/reference/structs/#struct-setting-scavenging">DNS scavenging settings</a> struct. | Optional/conditional | Yes | Yes | No |
| [`set_soa_serial_number`](#field-set-soa-serial-number) | Bool. | Optional/conditional | No | Yes | No |
| [`soa_default_ttl`](#field-soa-default-ttl) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`soa_email`](#field-soa-email) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`soa_expire`](#field-soa-expire) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`soa_negative_ttl`](#field-soa-negative-ttl) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`soa_refresh`](#field-soa-refresh) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`soa_retry`](#field-soa-retry) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`soa_serial_number`](#field-soa-serial-number) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`srgs`](#field-srgs) | String array. | Optional/conditional | Yes | Yes | No |
| [`update_forwarding`](#field-update-forwarding) | One of the following: <a href="/reference/structs/#struct-addressac">Address ac</a> struct, <a href="/reference/structs/#struct-tsigac">TSIG ac</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`use_allow_active_dir`](#field-use-allow-active-dir) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_allow_query`](#field-use-allow-query) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_allow_transfer`](#field-use-allow-transfer) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_allow_update`](#field-use-allow-update) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_allow_update_forwarding`](#field-use-allow-update-forwarding) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_check_names_policy`](#field-use-check-names-policy) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_copy_xfer_to_notify`](#field-use-copy-xfer-to-notify) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ddns_force_creation_timestamp_update`](#field-use-ddns-force-creation-timestamp-update) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ddns_patterns_restriction`](#field-use-ddns-patterns-restriction) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ddns_principal_security`](#field-use-ddns-principal-security) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ddns_restrict_protected`](#field-use-ddns-restrict-protected) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ddns_restrict_static`](#field-use-ddns-restrict-static) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_dnssec_key_params`](#field-use-dnssec-key-params) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_external_primary`](#field-use-external-primary) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_grid_zone_timer`](#field-use-grid-zone-timer) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_import_from`](#field-use-import-from) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_notify_delay`](#field-use-notify-delay) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_record_name_policy`](#field-use-record-name-policy) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_scavenging_settings`](#field-use-scavenging-settings) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_soa_email`](#field-use-soa-email) | Bool. | Optional/conditional | Yes | Yes | No |
| [`using_srg_associations`](#field-using-srg-associations) | Bool. | Optional/conditional | Yes | No | No |
| [`view`](#field-view) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`zone_format`](#field-zone-format) | String. Valid values are: FORWARD IPV4 IPV6 | Optional/conditional | Yes | Yes | Yes |
| [`zone_not_queried_enabled_time`](#field-zone-not-queried-enabled-time) | Timestamp. | Optional/conditional | Yes | No | No |

<section class="field-detail" aria-labelledby="field-address">
<span id="address"></span><span id="zone-auth-address"></span><span id="zone_auth.address"></span>

<h3 id="field-address"><code>address</code></h3>

<p>The IP address of the server that is serving this zone.</p>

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

<p>The address cannot be updated.</p>
<p>address cannot be written.</p></div>

#### address examples

<div class="field-examples" data-field-example="field-address">

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "address": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-allow-active-dir">
<span id="allow-active-dir"></span><span id="zone-auth-allow-active-dir"></span><span id="zone_auth.allow_active_dir"></span>

<h3 id="field-allow-active-dir"><code>allow_active_dir</code></h3>

<p>This field allows the zone to receive GSS-TSIG
authenticated DDNS updates from DHCP clients and
servers in an AD domain.</p>
<p>Note that addresses specified in this field ignore
the permission set in the struct which will be
set to ‘ALLOW’.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>allow_active_dir is associated with the field <a href="/reference/objects/zone-auth/#zone-auth-use-allow-active-dir">use_allow_active_dir</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### allow_active_dir examples

<div class="field-examples" data-field-example="field-allow-active-dir">

Request body example:

```json
{
  "allow_active_dir": ["<allow_active_dir>"]
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "allow_active_dir": ["<allow_active_dir>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-allow-fixed-rrset-order">
<span id="allow-fixed-rrset-order"></span><span id="zone-auth-allow-fixed-rrset-order"></span><span id="zone_auth.allow_fixed_rrset_order"></span>

<h3 id="field-allow-fixed-rrset-order"><code>allow_fixed_rrset_order</code></h3>

<p>The flag that allows to enable or disable fixed RRset
ordering for authoritative forward-mapping zones.</p>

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



#### allow_fixed_rrset_order examples

<div class="field-examples" data-field-example="field-allow-fixed-rrset-order">

Request body example:

```json
{
  "allow_fixed_rrset_order": true
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "allow_fixed_rrset_order": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-allow-gss-tsig-for-underscore-zone">
<span id="allow-gss-tsig-for-underscore-zone"></span><span id="zone-auth-allow-gss-tsig-for-underscore-zone"></span><span id="zone_auth.allow_gss_tsig_for_underscore_zone"></span>

<h3 id="field-allow-gss-tsig-for-underscore-zone"><code>allow_gss_tsig_for_underscore_zone</code></h3>

<p>The flag that allows DHCP clients to perform GSS-TSIG signed
updates for underscore zones.</p>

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



#### allow_gss_tsig_for_underscore_zone examples

<div class="field-examples" data-field-example="field-allow-gss-tsig-for-underscore-zone">

Request body example:

```json
{
  "allow_gss_tsig_for_underscore_zone": true
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "allow_gss_tsig_for_underscore_zone": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-allow-gss-tsig-zone-updates">
<span id="allow-gss-tsig-zone-updates"></span><span id="zone-auth-allow-gss-tsig-zone-updates"></span><span id="zone_auth.allow_gss_tsig_zone_updates"></span>

<h3 id="field-allow-gss-tsig-zone-updates"><code>allow_gss_tsig_zone_updates</code></h3>

<p>The flag that enables or disables the zone for GSS-TSIG
updates.</p>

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



#### allow_gss_tsig_zone_updates examples

<div class="field-examples" data-field-example="field-allow-gss-tsig-zone-updates">

Request body example:

```json
{
  "allow_gss_tsig_zone_updates": true
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "allow_gss_tsig_zone_updates": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-allow-query">
<span id="allow-query"></span><span id="zone-auth-allow-query"></span><span id="zone_auth.allow_query"></span>

<h3 id="field-allow-query"><code>allow_query</code></h3>

<p>Determines whether DNS queries are allowed from a
named ACL, or from a list of IPv4/IPv6 addresses,
networks, and TSIG keys for the hosts.</p>

| Attribute | Value |
|---|---|
| Type | One of the following: <a href="/reference/structs/#struct-addressac">Address ac</a> struct, <a href="/reference/structs/#struct-tsigac">TSIG ac</a> struct array. |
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

<div class="field-notes"><strong>Additional notes:</strong>

<p>allow_query is associated with the field <a href="/reference/objects/zone-auth/#zone-auth-use-allow-query">use_allow_query</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### allow_query examples

<div class="field-examples" data-field-example="field-allow-query">

Request body example:

```json
{
  "allow_query": ["<allow_query>"]
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "allow_query": ["<allow_query>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-allow-transfer">
<span id="allow-transfer"></span><span id="zone-auth-allow-transfer"></span><span id="zone_auth.allow_transfer"></span>

<h3 id="field-allow-transfer"><code>allow_transfer</code></h3>

<p>Determines whether zone transfers are allowed from
a named ACL, or from a list of IPv4/IPv6 addresses,
networks, and TSIG keys for the hosts.</p>

| Attribute | Value |
|---|---|
| Type | One of the following: <a href="/reference/structs/#struct-addressac">Address ac</a> struct, <a href="/reference/structs/#struct-tsigac">TSIG ac</a> struct array. |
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

<div class="field-notes"><strong>Additional notes:</strong>

<p>allow_transfer is associated with the field <a href="/reference/objects/zone-auth/#zone-auth-use-allow-transfer">use_allow_transfer</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### allow_transfer examples

<div class="field-examples" data-field-example="field-allow-transfer">

Request body example:

```json
{
  "allow_transfer": ["<allow_transfer>"]
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "allow_transfer": ["<allow_transfer>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-allow-update">
<span id="allow-update"></span><span id="zone-auth-allow-update"></span><span id="zone_auth.allow_update"></span>

<h3 id="field-allow-update"><code>allow_update</code></h3>

<p>Determines whether dynamic DNS updates are allowed
from a named ACL, or from a list of IPv4/IPv6
addresses, networks, and TSIG keys for the hosts.</p>

| Attribute | Value |
|---|---|
| Type | One of the following: <a href="/reference/structs/#struct-addressac">Address ac</a> struct, <a href="/reference/structs/#struct-tsigac">TSIG ac</a> struct array. |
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

<div class="field-notes"><strong>Additional notes:</strong>

<p>allow_update is associated with the field <a href="/reference/objects/zone-auth/#zone-auth-use-allow-update">use_allow_update</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### allow_update examples

<div class="field-examples" data-field-example="field-allow-update">

Request body example:

```json
{
  "allow_update": ["<allow_update>"]
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "allow_update": ["<allow_update>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-allow-update-forwarding">
<span id="allow-update-forwarding"></span><span id="zone-auth-allow-update-forwarding"></span><span id="zone_auth.allow_update_forwarding"></span>

<h3 id="field-allow-update-forwarding"><code>allow_update_forwarding</code></h3>

<p>The list with IP addresses, networks or TSIG keys for clients,
from which forwarded dynamic updates are allowed.</p>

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

<p>allow_update_forwarding is associated with the field <a href="/reference/objects/zone-auth/#zone-auth-use-allow-update-forwarding">use_allow_update_forwarding</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### allow_update_forwarding examples

<div class="field-examples" data-field-example="field-allow-update-forwarding">

Request body example:

```json
{
  "allow_update_forwarding": true
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "allow_update_forwarding": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-aws-rte53-zone-info">
<span id="aws-rte53-zone-info"></span><span id="zone-auth-aws-rte53-zone-info"></span><span id="zone_auth.aws_rte53_zone_info"></span>

<h3 id="field-aws-rte53-zone-info"><code>aws_rte53_zone_info</code></h3>

<p>Additional information for Route53 zone.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-awsrte53zoneinfo">‘Aws Rte53 Zone Info</a> struct. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The aws_rte53_zone_info cannot be updated.</p>
<p>aws_rte53_zone_info cannot be written.</p></div>

#### aws_rte53_zone_info examples

<div class="field-examples" data-field-example="field-aws-rte53-zone-info">

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "aws_rte53_zone_info": {"value":"<aws_rte53_zone_info>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cloud-info">
<span id="cloud-info"></span><span id="zone-auth-cloud-info"></span><span id="zone_auth.cloud_info"></span>

<h3 id="field-cloud-info"><code>cloud_info</code></h3>

<p>Structure containing all cloud API related information for this object.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-grid-cloudapi-info">Cloud Information</a> struct. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The cloud_info cannot be updated.</p>
<p>cloud_info cannot be written.</p></div>

#### cloud_info examples

<div class="field-examples" data-field-example="field-cloud-info">

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "cloud_info": {"value":"<cloud_info>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="zone-auth-comment"></span><span id="zone_auth.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>Comment for the zone; maximum 256 characters.</p>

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



#### comment examples

<div class="field-examples" data-field-example="field-comment">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/zone_auth?comment=%3Ccomment%3E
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
  "_ref": "zone_auth/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-copy-xfer-to-notify">
<span id="copy-xfer-to-notify"></span><span id="zone-auth-copy-xfer-to-notify"></span><span id="zone_auth.copy_xfer_to_notify"></span>

<h3 id="field-copy-xfer-to-notify"><code>copy_xfer_to_notify</code></h3>

<p>If this flag is set to True then copy allowed IPs from
Allow Transfer to Also Notify.</p>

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

<p>copy_xfer_to_notify is associated with the field <a href="/reference/objects/zone-auth/#zone-auth-use-copy-xfer-to-notify">use_copy_xfer_to_notify</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### copy_xfer_to_notify examples

<div class="field-examples" data-field-example="field-copy-xfer-to-notify">

Request body example:

```json
{
  "copy_xfer_to_notify": true
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "copy_xfer_to_notify": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-create-ptr-for-bulk-hosts">
<span id="create-ptr-for-bulk-hosts"></span><span id="zone-auth-create-ptr-for-bulk-hosts"></span><span id="zone_auth.create_ptr_for_bulk_hosts"></span>

<h3 id="field-create-ptr-for-bulk-hosts"><code>create_ptr_for_bulk_hosts</code></h3>

<p>Determines if PTR records are created for hosts automatically,
if necessary, when the zone data is imported. This field is
meaningful only when import_from is set.</p>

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

<p>create_ptr_for_bulk_hosts is not readable.</p></div>

#### create_ptr_for_bulk_hosts examples

<div class="field-examples" data-field-example="field-create-ptr-for-bulk-hosts">

Request body example:

```json
{
  "create_ptr_for_bulk_hosts": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-create-ptr-for-hosts">
<span id="create-ptr-for-hosts"></span><span id="zone-auth-create-ptr-for-hosts"></span><span id="zone_auth.create_ptr_for_hosts"></span>

<h3 id="field-create-ptr-for-hosts"><code>create_ptr_for_hosts</code></h3>

<p>Determines if PTR records are created for hosts automatically,
if necessary, when the zone data is imported. This field is
meaningful only when import_from is set.</p>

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

<p>create_ptr_for_hosts is not readable.</p></div>

#### create_ptr_for_hosts examples

<div class="field-examples" data-field-example="field-create-ptr-for-hosts">

Request body example:

```json
{
  "create_ptr_for_hosts": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-create-underscore-zones">
<span id="create-underscore-zones"></span><span id="zone-auth-create-underscore-zones"></span><span id="zone_auth.create_underscore_zones"></span>

<h3 id="field-create-underscore-zones"><code>create_underscore_zones</code></h3>

<p>Determines whether automatic creation of subzones is enabled
or not.</p>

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



#### create_underscore_zones examples

<div class="field-examples" data-field-example="field-create-underscore-zones">

Request body example:

```json
{
  "create_underscore_zones": true
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "create_underscore_zones": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-force-creation-timestamp-update">
<span id="ddns-force-creation-timestamp-update"></span><span id="zone-auth-ddns-force-creation-timestamp-update"></span><span id="zone_auth.ddns_force_creation_timestamp_update"></span>

<h3 id="field-ddns-force-creation-timestamp-update"><code>ddns_force_creation_timestamp_update</code></h3>

<p>Defines whether creation timestamp of RR should be updated ‘
when DDNS update happens even if there is no change to ‘
the RR.</p>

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

<p>ddns_force_creation_timestamp_update is associated with the field <a href="/reference/objects/zone-auth/#zone-auth-use-ddns-force-creation-timestamp-update">use_ddns_force_creation_timestamp_update</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ddns_force_creation_timestamp_update examples

<div class="field-examples" data-field-example="field-ddns-force-creation-timestamp-update">

Request body example:

```json
{
  "ddns_force_creation_timestamp_update": true
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "ddns_force_creation_timestamp_update": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-principal-group">
<span id="ddns-principal-group"></span><span id="zone-auth-ddns-principal-group"></span><span id="zone_auth.ddns_principal_group"></span>

<h3 id="field-ddns-principal-group"><code>ddns_principal_group</code></h3>

<p>The DDNS Principal cluster group name.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>ddns_principal_group is associated with the field <a href="/reference/objects/zone-auth/#zone-auth-use-ddns-principal-security">use_ddns_principal_security</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ddns_principal_group examples

<div class="field-examples" data-field-example="field-ddns-principal-group">

Request body example:

```json
{
  "ddns_principal_group": "<ddns_principal_group>"
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "ddns_principal_group": "<ddns_principal_group>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-principal-tracking">
<span id="ddns-principal-tracking"></span><span id="zone-auth-ddns-principal-tracking"></span><span id="zone_auth.ddns_principal_tracking"></span>

<h3 id="field-ddns-principal-tracking"><code>ddns_principal_tracking</code></h3>

<p>The flag that indicates whether the DDNS principal track is enabled
or disabled.</p>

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

<p>ddns_principal_tracking is associated with the field <a href="/reference/objects/zone-auth/#zone-auth-use-ddns-principal-security">use_ddns_principal_security</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ddns_principal_tracking examples

<div class="field-examples" data-field-example="field-ddns-principal-tracking">

Request body example:

```json
{
  "ddns_principal_tracking": true
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "ddns_principal_tracking": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-restrict-patterns">
<span id="ddns-restrict-patterns"></span><span id="zone-auth-ddns-restrict-patterns"></span><span id="zone_auth.ddns_restrict_patterns"></span>

<h3 id="field-ddns-restrict-patterns"><code>ddns_restrict_patterns</code></h3>

<p>The flag that indicates whether an option to restrict DDNS update
request based on FQDN patterns is enabled or disabled.</p>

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

<p>ddns_restrict_patterns is associated with the field <a href="/reference/objects/zone-auth/#zone-auth-use-ddns-patterns-restriction">use_ddns_patterns_restriction</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ddns_restrict_patterns examples

<div class="field-examples" data-field-example="field-ddns-restrict-patterns">

Request body example:

```json
{
  "ddns_restrict_patterns": true
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "ddns_restrict_patterns": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-restrict-patterns-list">
<span id="ddns-restrict-patterns-list"></span><span id="zone-auth-ddns-restrict-patterns-list"></span><span id="zone_auth.ddns_restrict_patterns_list"></span>

<h3 id="field-ddns-restrict-patterns-list"><code>ddns_restrict_patterns_list</code></h3>

<p>The unordered list of restriction patterns for an option of to
restrict DDNS updates based on FQDN patterns.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>ddns_restrict_patterns_list is associated with the field <a href="/reference/objects/zone-auth/#zone-auth-use-ddns-patterns-restriction">use_ddns_patterns_restriction</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ddns_restrict_patterns_list examples

<div class="field-examples" data-field-example="field-ddns-restrict-patterns-list">

Request body example:

```json
{
  "ddns_restrict_patterns_list": ["<ddns_restrict_patterns_list>"]
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "ddns_restrict_patterns_list": ["<ddns_restrict_patterns_list>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-restrict-protected">
<span id="ddns-restrict-protected"></span><span id="zone-auth-ddns-restrict-protected"></span><span id="zone_auth.ddns_restrict_protected"></span>

<h3 id="field-ddns-restrict-protected"><code>ddns_restrict_protected</code></h3>

<p>The flag that indicates whether an option to restrict DDNS update
request to protected resource records is enabled or disabled.</p>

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

<p>ddns_restrict_protected is associated with the field <a href="/reference/objects/zone-auth/#zone-auth-use-ddns-restrict-protected">use_ddns_restrict_protected</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ddns_restrict_protected examples

<div class="field-examples" data-field-example="field-ddns-restrict-protected">

Request body example:

```json
{
  "ddns_restrict_protected": true
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "ddns_restrict_protected": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-restrict-secure">
<span id="ddns-restrict-secure"></span><span id="zone-auth-ddns-restrict-secure"></span><span id="zone_auth.ddns_restrict_secure"></span>

<h3 id="field-ddns-restrict-secure"><code>ddns_restrict_secure</code></h3>

<p>The flag that indicates whether DDNS update request for principal other
than target resource record’s principal is restricted.</p>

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

<p>ddns_restrict_secure is associated with the field <a href="/reference/objects/zone-auth/#zone-auth-use-ddns-principal-security">use_ddns_principal_security</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ddns_restrict_secure examples

<div class="field-examples" data-field-example="field-ddns-restrict-secure">

Request body example:

```json
{
  "ddns_restrict_secure": true
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "ddns_restrict_secure": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-restrict-static">
<span id="ddns-restrict-static"></span><span id="zone-auth-ddns-restrict-static"></span><span id="zone_auth.ddns_restrict_static"></span>

<h3 id="field-ddns-restrict-static"><code>ddns_restrict_static</code></h3>

<p>The flag that indicates whether an option to restrict DDNS update
request to resource records which are marked as ‘STATIC’ is enabled
or disabled.</p>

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

<p>ddns_restrict_static is associated with the field <a href="/reference/objects/zone-auth/#zone-auth-use-ddns-restrict-static">use_ddns_restrict_static</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ddns_restrict_static examples

<div class="field-examples" data-field-example="field-ddns-restrict-static">

Request body example:

```json
{
  "ddns_restrict_static": true
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "ddns_restrict_static": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disable">
<span id="disable"></span><span id="zone-auth-disable"></span><span id="zone_auth.disable"></span>

<h3 id="field-disable"><code>disable</code></h3>

<p>Determines whether a zone is disabled or
not. When this is set to False, the zone is enabled.</p>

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
  "_ref": "zone_auth/<object-reference>",
  "disable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disable-forwarding">
<span id="disable-forwarding"></span><span id="zone-auth-disable-forwarding"></span><span id="zone_auth.disable_forwarding"></span>

<h3 id="field-disable-forwarding"><code>disable_forwarding</code></h3>

<p>Determines whether the name servers that host the zone should
forward queries (ended with the domain name of the zone) to any
configured forwarders.</p>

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



#### disable_forwarding examples

<div class="field-examples" data-field-example="field-disable-forwarding">

Request body example:

```json
{
  "disable_forwarding": true
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "disable_forwarding": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-display-domain">
<span id="display-domain"></span><span id="zone-auth-display-domain"></span><span id="zone_auth.display_domain"></span>

<h3 id="field-display-domain"><code>display_domain</code></h3>

<p>The displayed name of the DNS zone.</p>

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

<p>The display_domain cannot be updated.</p>
<p>display_domain cannot be written.</p></div>

#### display_domain examples

<div class="field-examples" data-field-example="field-display-domain">

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "display_domain": "<display_domain>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-fqdn">
<span id="dns-fqdn"></span><span id="zone-auth-dns-fqdn"></span><span id="zone_auth.dns_fqdn"></span>

<h3 id="field-dns-fqdn"><code>dns_fqdn</code></h3>

<p>The name of this DNS zone in punycode format.
For a reverse zone, this is in “address/cidr” format. For other
zones, this is in <a href="/reference/glossary/#glossary-fqdn">FQDN</a> format in punycode format.</p>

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

<p>The dns_fqdn cannot be updated.</p>
<p>dns_fqdn cannot be written.</p></div>

#### dns_fqdn examples

<div class="field-examples" data-field-example="field-dns-fqdn">

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "dns_fqdn": "<dns_fqdn>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-integrity-enable">
<span id="dns-integrity-enable"></span><span id="zone-auth-dns-integrity-enable"></span><span id="zone_auth.dns_integrity_enable"></span>

<h3 id="field-dns-integrity-enable"><code>dns_integrity_enable</code></h3>

<p>If this is set to True, DNS integrity check is enabled for this zone.</p>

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



#### dns_integrity_enable examples

<div class="field-examples" data-field-example="field-dns-integrity-enable">

Request body example:

```json
{
  "dns_integrity_enable": true
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "dns_integrity_enable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-integrity-frequency">
<span id="dns-integrity-frequency"></span><span id="zone-auth-dns-integrity-frequency"></span><span id="zone_auth.dns_integrity_frequency"></span>

<h3 id="field-dns-integrity-frequency"><code>dns_integrity_frequency</code></h3>

<p>The frequency, in seconds, of DNS integrity checks for this zone.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 3600 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>3600</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### dns_integrity_frequency examples

<div class="field-examples" data-field-example="field-dns-integrity-frequency">

Request body example:

```json
{
  "dns_integrity_frequency": 10
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "dns_integrity_frequency": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-integrity-member">
<span id="dns-integrity-member"></span><span id="zone-auth-dns-integrity-member"></span><span id="zone_auth.dns_integrity_member"></span>

<h3 id="field-dns-integrity-member"><code>dns_integrity_member</code></h3>

<p>The Grid member that performs DNS integrity checks for this zone.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### dns_integrity_member examples

<div class="field-examples" data-field-example="field-dns-integrity-member">

Request body example:

```json
{
  "dns_integrity_member": "<dns_integrity_member>"
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "dns_integrity_member": "<dns_integrity_member>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-integrity-verbose-logging">
<span id="dns-integrity-verbose-logging"></span><span id="zone-auth-dns-integrity-verbose-logging"></span><span id="zone_auth.dns_integrity_verbose_logging"></span>

<h3 id="field-dns-integrity-verbose-logging"><code>dns_integrity_verbose_logging</code></h3>

<p>If this is set to True, more information is logged for DNS integrity
checks for this zone.</p>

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



#### dns_integrity_verbose_logging examples

<div class="field-examples" data-field-example="field-dns-integrity-verbose-logging">

Request body example:

```json
{
  "dns_integrity_verbose_logging": true
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "dns_integrity_verbose_logging": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-soa-email">
<span id="dns-soa-email"></span><span id="zone-auth-dns-soa-email"></span><span id="zone_auth.dns_soa_email"></span>

<h3 id="field-dns-soa-email"><code>dns_soa_email</code></h3>

<p>The SOA email for the zone in punycode format.</p>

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

<p>The dns_soa_email cannot be updated.</p>
<p>dns_soa_email cannot be written.</p></div>

#### dns_soa_email examples

<div class="field-examples" data-field-example="field-dns-soa-email">

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "dns_soa_email": "<dns_soa_email>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dnssec-key-params">
<span id="dnssec-key-params"></span><span id="zone-auth-dnssec-key-params"></span><span id="zone_auth.dnssec_key_params"></span>

<h3 id="field-dnssec-key-params"><code>dnssec_key_params</code></h3>

<p>This structure contains the DNSSEC key parameters for
this zone.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-dnsseckeyparams">DNSSEC Key parameters</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;enable_ksk_auto_rollover&#39;: False,
&#39;ksk_algorithm&#39;: &#39;8&#39;,
&#39;ksk_algorithms&#39;: [{&#39;algorithm&#39;: &#39;RSASHA256&#39;, &#39;size&#39;: 2048}],
&#39;ksk_email_notification_enabled&#39;: False,
&#39;ksk_rollover&#39;: 31536000,
&#39;ksk_rollover_notification_config&#39;: &#39;REQUIRE_MANUAL_INTERVENTION&#39;,
&#39;ksk_size&#39;: 2048,
&#39;ksk_snmp_notification_enabled&#39;: True,
&#39;next_secure_type&#39;: &#39;NSEC3&#39;,
&#39;nsec3_iterations&#39;: 10,
&#39;nsec3_salt_max_length&#39;: 15,
&#39;nsec3_salt_min_length&#39;: 1,
&#39;signature_expiration&#39;: 345600,
&#39;zsk_algorithm&#39;: &#39;8&#39;,
&#39;zsk_algorithms&#39;: [{&#39;algorithm&#39;: &#39;RSASHA256&#39;, &#39;size&#39;: 1024}],
&#39;zsk_rollover&#39;: 2592000,
&#39;zsk_rollover_mechanism&#39;: &#39;PRE_PUBLISH&#39;,
&#39;zsk_size&#39;: 1024}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>dnssec_key_params is associated with the field <a href="/reference/objects/zone-auth/#zone-auth-use-dnssec-key-params">use_dnssec_key_params</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### dnssec_key_params examples

<div class="field-examples" data-field-example="field-dnssec-key-params">

Request body example:

```json
{
  "dnssec_key_params": {"value":"<dnssec_key_params>"}
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "dnssec_key_params": {"value":"<dnssec_key_params>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dnssec-keys">
<span id="dnssec-keys"></span><span id="zone-auth-dnssec-keys"></span><span id="zone_auth.dnssec_keys"></span>

<h3 id="field-dnssec-keys"><code>dnssec_keys</code></h3>

<p>A list of DNSSEC keys for the zone.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-dnsseckey">DNSSEC Key</a> struct array. |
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



#### dnssec_keys examples

<div class="field-examples" data-field-example="field-dnssec-keys">

Request body example:

```json
{
  "dnssec_keys": ["<dnssec_keys>"]
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "dnssec_keys": ["<dnssec_keys>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dnssec-ksk-rollover-date">
<span id="dnssec-ksk-rollover-date"></span><span id="zone-auth-dnssec-ksk-rollover-date"></span><span id="zone_auth.dnssec_ksk_rollover_date"></span>

<h3 id="field-dnssec-ksk-rollover-date"><code>dnssec_ksk_rollover_date</code></h3>

<p>The rollover date for the Key Signing Key.</p>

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

<p>The dnssec_ksk_rollover_date cannot be updated.</p>
<p>dnssec_ksk_rollover_date cannot be written.</p></div>

#### dnssec_ksk_rollover_date examples

<div class="field-examples" data-field-example="field-dnssec-ksk-rollover-date">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/zone_auth?dnssec_ksk_rollover_date=%3Cdnssec_ksk_rollover_date%3E
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "dnssec_ksk_rollover_date": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dnssec-zsk-rollover-date">
<span id="dnssec-zsk-rollover-date"></span><span id="zone-auth-dnssec-zsk-rollover-date"></span><span id="zone_auth.dnssec_zsk_rollover_date"></span>

<h3 id="field-dnssec-zsk-rollover-date"><code>dnssec_zsk_rollover_date</code></h3>

<p>The rollover date for the Zone Signing Key.</p>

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

<p>The dnssec_zsk_rollover_date cannot be updated.</p>
<p>dnssec_zsk_rollover_date cannot be written.</p></div>

#### dnssec_zsk_rollover_date examples

<div class="field-examples" data-field-example="field-dnssec-zsk-rollover-date">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/zone_auth?dnssec_zsk_rollover_date=%3Cdnssec_zsk_rollover_date%3E
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "dnssec_zsk_rollover_date": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-do-host-abstraction">
<span id="do-host-abstraction"></span><span id="zone-auth-do-host-abstraction"></span><span id="zone_auth.do_host_abstraction"></span>

<h3 id="field-do-host-abstraction"><code>do_host_abstraction</code></h3>

<p>Determines if hosts and bulk hosts are automatically
created when the zone data is imported. This field is meaningful
only when import_from is set.</p>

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

<p>do_host_abstraction is not readable.</p></div>

#### do_host_abstraction examples

<div class="field-examples" data-field-example="field-do-host-abstraction">

Request body example:

```json
{
  "do_host_abstraction": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-effective-check-names-policy">
<span id="effective-check-names-policy"></span><span id="zone-auth-effective-check-names-policy"></span><span id="zone_auth.effective_check_names_policy"></span>

<h3 id="field-effective-check-names-policy"><code>effective_check_names_policy</code></h3>

<p>The value of the check names policy, which indicates the action
the appliance takes when it encounters host names that do not
comply with the Strict Hostname Checking policy. This value
applies only if the host name restriction policy is set to
“Strict Hostname Checking”.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: FAIL WARN |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | WARN |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>WARN</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### effective_check_names_policy examples

<div class="field-examples" data-field-example="field-effective-check-names-policy">

Request body example:

```json
{
  "effective_check_names_policy": "<effective_check_names_policy>"
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "effective_check_names_policy": "<effective_check_names_policy>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-effective-record-name-policy">
<span id="effective-record-name-policy"></span><span id="zone-auth-effective-record-name-policy"></span><span id="zone_auth.effective_record_name_policy"></span>

<h3 id="field-effective-record-name-policy"><code>effective_record_name_policy</code></h3>

<p>The selected hostname policy for records under this zone.</p>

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

<p>The effective_record_name_policy cannot be updated.</p>
<p>effective_record_name_policy cannot be written.</p></div>

#### effective_record_name_policy examples

<div class="field-examples" data-field-example="field-effective-record-name-policy">

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "effective_record_name_policy": "<effective_record_name_policy>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-extattrs">
<span id="extattrs"></span><span id="zone-auth-extattrs"></span><span id="zone_auth.extattrs"></span>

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
GET https://<host>/wapi/v2.13.7/zone_auth?extattrs=%3Cextattrs%3E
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
  "_ref": "zone_auth/<object-reference>",
  "extattrs": {"<attribute-name>": {"value": "<value>"}}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-external-primaries">
<span id="external-primaries"></span><span id="zone-auth-external-primaries"></span><span id="zone_auth.external_primaries"></span>

<h3 id="field-external-primaries"><code>external_primaries</code></h3>

<p>The list of external primary servers.</p>

| Attribute | Value |
|---|---|
| Type | An <a href="/reference/structs/#struct-extserver">External Server</a> struct array. |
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



#### external_primaries examples

<div class="field-examples" data-field-example="field-external-primaries">

Request body example:

```json
{
  "external_primaries": ["<external_primaries>"]
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "external_primaries": ["<external_primaries>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-external-secondaries">
<span id="external-secondaries"></span><span id="zone-auth-external-secondaries"></span><span id="zone_auth.external_secondaries"></span>

<h3 id="field-external-secondaries"><code>external_secondaries</code></h3>

<p>The list of external secondary servers.</p>

| Attribute | Value |
|---|---|
| Type | An <a href="/reference/structs/#struct-extserver">External Server</a> struct array. |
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



#### external_secondaries examples

<div class="field-examples" data-field-example="field-external-secondaries">

Request body example:

```json
{
  "external_secondaries": ["<external_secondaries>"]
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "external_secondaries": ["<external_secondaries>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-fqdn">
<span id="fqdn"></span><span id="zone-auth-fqdn"></span><span id="zone_auth.fqdn"></span>

<h3 id="field-fqdn"><code>fqdn</code></h3>

<p>The name of this DNS zone. For a reverse zone, this is in
“address/cidr” format. For other zones, this is in <a href="/reference/glossary/#glossary-fqdn">FQDN</a>
format.
This value can be in unicode format.</p>
<p>Note that for a reverse zone, the corresponding zone_format value
should be set.</p>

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
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The fqdn is part of the base object.</p>
<p>The fqdn cannot be updated.</p></div>

#### fqdn examples

<div class="field-examples" data-field-example="field-fqdn">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/zone_auth?fqdn=%3Cfqdn%3E
```

Request body example:

```json
{
  "fqdn": "<fqdn>"
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "fqdn": "<fqdn>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-grid-primary">
<span id="grid-primary"></span><span id="zone-auth-grid-primary"></span><span id="zone_auth.grid_primary"></span>

<h3 id="field-grid-primary"><code>grid_primary</code></h3>

<p>The grid primary servers for this zone.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-memberserver">Member Server</a> struct array. |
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



#### grid_primary examples

<div class="field-examples" data-field-example="field-grid-primary">

Request body example:

```json
{
  "grid_primary": ["<grid_primary>"]
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "grid_primary": ["<grid_primary>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-grid-primary-shared-with-ms-parent-delegation">
<span id="grid-primary-shared-with-ms-parent-delegation"></span><span id="zone-auth-grid-primary-shared-with-ms-parent-delegation"></span><span id="zone_auth.grid_primary_shared_with_ms_parent_delegation"></span>

<h3 id="field-grid-primary-shared-with-ms-parent-delegation"><code>grid_primary_shared_with_ms_parent_delegation</code></h3>

<p>Determines if the server is duplicated with parent delegation.</p>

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

<p>The grid_primary_shared_with_ms_parent_delegation cannot be updated.</p>
<p>grid_primary_shared_with_ms_parent_delegation cannot be written.</p></div>

#### grid_primary_shared_with_ms_parent_delegation examples

<div class="field-examples" data-field-example="field-grid-primary-shared-with-ms-parent-delegation">

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "grid_primary_shared_with_ms_parent_delegation": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-grid-secondaries">
<span id="grid-secondaries"></span><span id="zone-auth-grid-secondaries"></span><span id="zone_auth.grid_secondaries"></span>

<h3 id="field-grid-secondaries"><code>grid_secondaries</code></h3>

<p>The list with Grid members that
are secondary servers for this zone.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-memberserver">Member Server</a> struct array. |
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



#### grid_secondaries examples

<div class="field-examples" data-field-example="field-grid-secondaries">

Request body example:

```json
{
  "grid_secondaries": ["<grid_secondaries>"]
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "grid_secondaries": ["<grid_secondaries>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-import-from">
<span id="import-from"></span><span id="zone-auth-import-from"></span><span id="zone_auth.import_from"></span>

<h3 id="field-import-from"><code>import_from</code></h3>

<p>The IP address of the Infoblox appliance from which zone data is
imported. Setting this address to ‘255.255.255.255’ and
do_host_abstraction to ‘true’ will create Host records from A
records in this zone without importing zone data.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | No |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>import_from is associated with the field <a href="/reference/objects/zone-auth/#zone-auth-use-import-from">use_import_from</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p>
<p>import_from is not readable.</p></div>

#### import_from examples

<div class="field-examples" data-field-example="field-import-from">

Request body example:

```json
{
  "import_from": "<import_from>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-is-dnssec-enabled">
<span id="is-dnssec-enabled"></span><span id="zone-auth-is-dnssec-enabled"></span><span id="zone_auth.is_dnssec_enabled"></span>

<h3 id="field-is-dnssec-enabled"><code>is_dnssec_enabled</code></h3>

<p>This flag is set to True if DNSSEC is enabled for the zone.</p>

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

<p>The is_dnssec_enabled cannot be updated.</p>
<p>is_dnssec_enabled cannot be written.</p></div>

#### is_dnssec_enabled examples

<div class="field-examples" data-field-example="field-is-dnssec-enabled">

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "is_dnssec_enabled": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-is-dnssec-signed">
<span id="is-dnssec-signed"></span><span id="zone-auth-is-dnssec-signed"></span><span id="zone_auth.is_dnssec_signed"></span>

<h3 id="field-is-dnssec-signed"><code>is_dnssec_signed</code></h3>

<p>Determines if the zone is DNSSEC signed.</p>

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

<p>The is_dnssec_signed cannot be updated.</p>
<p>is_dnssec_signed cannot be written.</p></div>

#### is_dnssec_signed examples

<div class="field-examples" data-field-example="field-is-dnssec-signed">

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "is_dnssec_signed": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-is-multimaster">
<span id="is-multimaster"></span><span id="zone-auth-is-multimaster"></span><span id="zone_auth.is_multimaster"></span>

<h3 id="field-is-multimaster"><code>is_multimaster</code></h3>

<p>Determines if multi-master DNS is enabled for the zone.</p>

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

<p>The is_multimaster cannot be updated.</p>
<p>is_multimaster cannot be written.</p></div>

#### is_multimaster examples

<div class="field-examples" data-field-example="field-is-multimaster">

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "is_multimaster": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-last-queried">
<span id="last-queried"></span><span id="zone-auth-last-queried"></span><span id="zone_auth.last_queried"></span>

<h3 id="field-last-queried"><code>last_queried</code></h3>

<p>The time the zone was last queried on.</p>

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

<p>The last_queried cannot be updated.</p>
<p>last_queried cannot be written.</p></div>

#### last_queried examples

<div class="field-examples" data-field-example="field-last-queried">

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "last_queried": "<last_queried>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-last-queried-acl">
<span id="last-queried-acl"></span><span id="zone-auth-last-queried-acl"></span><span id="zone_auth.last_queried_acl"></span>

<h3 id="field-last-queried-acl"><code>last_queried_acl</code></h3>

<p>Determines last queried ACL for the specified IPv4 or
IPv6 addresses and networks in scavenging settings.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>last_queried_acl is associated with the field <a href="/reference/objects/zone-auth/#zone-auth-use-scavenging-settings">use_scavenging_settings</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### last_queried_acl examples

<div class="field-examples" data-field-example="field-last-queried-acl">

Request body example:

```json
{
  "last_queried_acl": ["<last_queried_acl>"]
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "last_queried_acl": ["<last_queried_acl>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-locked">
<span id="locked"></span><span id="zone-auth-locked"></span><span id="zone_auth.locked"></span>

<h3 id="field-locked"><code>locked</code></h3>

<p>If you enable this flag, other administrators cannot make
conflicting changes. This is for administration
purposes only. The zone will continue to serve DNS data even
when it is locked.</p>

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



#### locked examples

<div class="field-examples" data-field-example="field-locked">

Request body example:

```json
{
  "locked": true
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "locked": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-locked-by">
<span id="locked-by"></span><span id="zone-auth-locked-by"></span><span id="zone_auth.locked_by"></span>

<h3 id="field-locked-by"><code>locked_by</code></h3>

<p>The name of a superuser or the administrator who locked this zone.</p>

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

<p>The locked_by cannot be updated.</p>
<p>locked_by cannot be written.</p></div>

#### locked_by examples

<div class="field-examples" data-field-example="field-locked-by">

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "locked_by": "<locked_by>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-mask-prefix">
<span id="mask-prefix"></span><span id="zone-auth-mask-prefix"></span><span id="zone_auth.mask_prefix"></span>

<h3 id="field-mask-prefix"><code>mask_prefix</code></h3>

<p>IPv4 Netmask or IPv6 prefix for this zone.</p>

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

<p>The mask_prefix cannot be updated.</p>
<p>mask_prefix cannot be written.</p></div>

#### mask_prefix examples

<div class="field-examples" data-field-example="field-mask-prefix">

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "mask_prefix": "<mask_prefix>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-member-soa-mnames">
<span id="member-soa-mnames"></span><span id="zone-auth-member-soa-mnames"></span><span id="zone_auth.member_soa_mnames"></span>

<h3 id="field-member-soa-mnames"><code>member_soa_mnames</code></h3>

<p>The list of per-member SOA MNAME information.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-gridmember-soamname">Per-master SOA MNAME Information</a> struct array. |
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



#### member_soa_mnames examples

<div class="field-examples" data-field-example="field-member-soa-mnames">

Request body example:

```json
{
  "member_soa_mnames": ["<member_soa_mnames>"]
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "member_soa_mnames": ["<member_soa_mnames>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-member-soa-serials">
<span id="member-soa-serials"></span><span id="zone-auth-member-soa-serials"></span><span id="zone_auth.member_soa_serials"></span>

<h3 id="field-member-soa-serials"><code>member_soa_serials</code></h3>

<p>The list of per-member SOA serial information.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-gridmember-soaserial">Per-master SOA Serial Information</a> struct array. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The member_soa_serials cannot be updated.</p>
<p>member_soa_serials cannot be written.</p></div>

#### member_soa_serials examples

<div class="field-examples" data-field-example="field-member-soa-serials">

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "member_soa_serials": ["<member_soa_serials>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-mgm-private">
<span id="mgm-private"></span><span id="zone-auth-mgm-private"></span><span id="zone_auth.mgm_private"></span>

<h3 id="field-mgm-private"><code>mgm_private</code></h3>

<p>This field controls whether this object is synchronized with the
Multi-Grid Master. If this field is set to True, objects are not
synchronized.</p>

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



#### mgm_private examples

<div class="field-examples" data-field-example="field-mgm-private">

Request body example:

```json
{
  "mgm_private": true
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "mgm_private": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-mgm-private-overridable">
<span id="mgm-private-overridable"></span><span id="zone-auth-mgm-private-overridable"></span><span id="zone_auth.mgm_private_overridable"></span>

<h3 id="field-mgm-private-overridable"><code>mgm_private_overridable</code></h3>

<p>This field is assumed to be True unless filled by any conforming
objects, such as Network, IPv6 Network, Network Container, IPv6 Network
Container, and Network View. This value is set to False if mgm_private
is set to True in the parent object.</p>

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

<p>The mgm_private_overridable cannot be updated.</p>
<p>mgm_private_overridable cannot be written.</p></div>

#### mgm_private_overridable examples

<div class="field-examples" data-field-example="field-mgm-private-overridable">

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "mgm_private_overridable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-ad-integrated">
<span id="ms-ad-integrated"></span><span id="zone-auth-ms-ad-integrated"></span><span id="zone_auth.ms_ad_integrated"></span>

<h3 id="field-ms-ad-integrated"><code>ms_ad_integrated</code></h3>

<p>The flag that determines whether Active Directory is
integrated or not. This field is valid only when ms_managed
is “STUB”, “AUTH_PRIMARY”, or “AUTH_BOTH”.</p>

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



#### ms_ad_integrated examples

<div class="field-examples" data-field-example="field-ms-ad-integrated">

Request body example:

```json
{
  "ms_ad_integrated": true
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "ms_ad_integrated": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-allow-transfer">
<span id="ms-allow-transfer"></span><span id="zone-auth-ms-allow-transfer"></span><span id="zone_auth.ms_allow_transfer"></span>

<h3 id="field-ms-allow-transfer"><code>ms_allow_transfer</code></h3>

<p>The list of DNS clients that are allowed to perform
zone transfers from a Microsoft DNS server.</p>
<p>This setting applies only to zones with Microsoft DNS
servers that are either primary or secondary servers.
This setting does not inherit any value from the Grid
or from any member that defines an allow_transfer
value. This setting does not apply to any grid member.
Use the allow_transfer field to control which DNS
clients are allowed to perform zone transfers
on Grid members.</p>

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



#### ms_allow_transfer examples

<div class="field-examples" data-field-example="field-ms-allow-transfer">

Request body example:

```json
{
  "ms_allow_transfer": ["<ms_allow_transfer>"]
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "ms_allow_transfer": ["<ms_allow_transfer>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-allow-transfer-mode">
<span id="ms-allow-transfer-mode"></span><span id="zone-auth-ms-allow-transfer-mode"></span><span id="zone_auth.ms_allow_transfer_mode"></span>

<h3 id="field-ms-allow-transfer-mode"><code>ms_allow_transfer_mode</code></h3>

<p>Determines which DNS clients are allowed to perform zone
transfers from a Microsoft DNS server.</p>
<p>Valid values are:</p>
<p>“ADDRESS_AC”, to use ms_allow_transfer field for
specifying IP addresses, networks and Transaction Signature
(TSIG) keys for clients that are allowed to do zone transfers.</p>
<p>“ANY”, to allow any client.</p>
<p>“ANY_NS”, to allow only the nameservers listed in
this zone.</p>
<p>“NONE”, to deny all zone transfer requests.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: ADDRESS_AC ANY ANY_NS NONE |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | NONE |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>NONE</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ms_allow_transfer_mode examples

<div class="field-examples" data-field-example="field-ms-allow-transfer-mode">

Request body example:

```json
{
  "ms_allow_transfer_mode": "<ms_allow_transfer_mode>"
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "ms_allow_transfer_mode": "<ms_allow_transfer_mode>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-dc-ns-record-creation">
<span id="ms-dc-ns-record-creation"></span><span id="zone-auth-ms-dc-ns-record-creation"></span><span id="zone_auth.ms_dc_ns_record_creation"></span>

<h3 id="field-ms-dc-ns-record-creation"><code>ms_dc_ns_record_creation</code></h3>

<p>The list of domain controllers that are allowed to create NS
records for authoritative zones.</p>

| Attribute | Value |
|---|---|
| Type | An <a href="/reference/structs/#struct-msserver-dcnsrecordcreation">An Infoblox Active Directory Domain Controller object</a> struct array. <blockquote> The field also supports automatic selection of the domain controllers list based on the specified Auth Zone or MS Server. You can specify the source object in the following ways: Using the IP addresses of all MS Servers belonging to the same Active Directory domain as the MS Server which is specified by reference or address: func:getdcnsrecordcreationlist:SERVERS_IN_DOMAIN,&lt;reference&gt; func:getdcnsrecordcreationlist:SERVERS_IN_DOMAIN,&lt;address&gt; Using the list from an existing Active Directory zone which is specified by reference or fqdn/view (optional, if the view is not specified, the default view will be used): func:getdcnsrecordcreationlist:ZONE,&lt;reference&gt; func:getdcnsrecordcreationlist:ZONE,&lt;fqdn&gt;[,&lt;view&gt;] NOTE: Automatic selection is supported only for JSON and XML requests. Examples: func:getdcnsrecordcreationlist:SERVERS_IN_DOMAIN,msserver/ZG54dfgsrDEFfsfsLzA:10.0.0.1 func:getdcnsrecordcreationlist:SERVERS_IN_DOMAIN,10.0.0.1 func:getdcnsrecordcreationlist:ZONE,auth_zone/ZG54dfgsrDEFfsfsLzA:zone.com/default func:getdcnsrecordcreationlist:ZONE,zone.com,external </blockquote> |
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



#### ms_dc_ns_record_creation examples

<div class="field-examples" data-field-example="field-ms-dc-ns-record-creation">

Request body example:

```json
{
  "ms_dc_ns_record_creation": 10
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "ms_dc_ns_record_creation": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-ddns-mode">
<span id="ms-ddns-mode"></span><span id="zone-auth-ms-ddns-mode"></span><span id="zone_auth.ms_ddns_mode"></span>

<h3 id="field-ms-ddns-mode"><code>ms_ddns_mode</code></h3>

<p>Determines whether an Active Directory-integrated zone with a
Microsoft DNS server as primary allows dynamic updates. Valid
values are:</p>
<p>“SECURE” if the zone allows secure updates only.</p>
<p>“NONE” if the zone forbids dynamic updates.</p>
<p>“ANY” if the zone accepts both secure and nonsecure updates.</p>
<p>This field is valid only if ms_managed is either “AUTH_PRIMARY”
or “AUTH_BOTH”. If the flag ms_ad_integrated is false, the
value “SECURE” is not allowed.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: ANY NONE SECURE |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | NONE |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>NONE</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ms_ddns_mode examples

<div class="field-examples" data-field-example="field-ms-ddns-mode">

Request body example:

```json
{
  "ms_ddns_mode": "<ms_ddns_mode>"
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "ms_ddns_mode": "<ms_ddns_mode>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-managed">
<span id="ms-managed"></span><span id="zone-auth-ms-managed"></span><span id="zone_auth.ms_managed"></span>

<h3 id="field-ms-managed"><code>ms_managed</code></h3>

<p>The flag that indicates whether the zone is assigned to a
Microsoft DNS server. This flag returns the authoritative
name server type of the Microsoft DNS server. Valid values are:</p>
<p>“NONE” if the zone is not assigned to any Microsoft DNS server.</p>
<p>“STUB” if the zone is assigned to a Microsoft DNS server as a
stub zone.</p>
<p>“AUTH_PRIMARY” if only the primary server of the zone is a
Microsoft DNS server.</p>
<p>“AUTH_SECONDARY” if only the secondary server of the zone is a
Microsoft DNS server.</p>
<p>“AUTH_BOTH” if both the primary and secondary servers of the zone
are Microsoft DNS servers.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: AUTH_BOTH AUTH_PRIMARY AUTH_SECONDARY NONE STUB |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The ms_managed cannot be updated.</p>
<p>ms_managed cannot be written.</p></div>

#### ms_managed examples

<div class="field-examples" data-field-example="field-ms-managed">

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "ms_managed": "<ms_managed>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-primaries">
<span id="ms-primaries"></span><span id="zone-auth-ms-primaries"></span><span id="zone_auth.ms_primaries"></span>

<h3 id="field-ms-primaries"><code>ms_primaries</code></h3>

<p>The list with the Microsoft DNS servers that are
primary servers for the zone. Although a zone
typically has just one primary name server, you
can specify up to ten independent servers for a
single zone.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-msdnsserver">Msserver Server</a> struct array. |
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



#### ms_primaries examples

<div class="field-examples" data-field-example="field-ms-primaries">

Request body example:

```json
{
  "ms_primaries": ["<ms_primaries>"]
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "ms_primaries": ["<ms_primaries>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-read-only">
<span id="ms-read-only"></span><span id="zone-auth-ms-read-only"></span><span id="zone_auth.ms_read_only"></span>

<h3 id="field-ms-read-only"><code>ms_read_only</code></h3>

<p>Determines if a Grid member manages the zone served by a
Microsoft DNS server in read-only mode. This flag is true
when a Grid member manages the zone in read-only mode, false
otherwise.</p>
<p>When the zone has the ms_read_only flag set to True, no
changes can be made to this zone.</p>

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

<p>The ms_read_only cannot be updated.</p>
<p>ms_read_only cannot be written.</p></div>

#### ms_read_only examples

<div class="field-examples" data-field-example="field-ms-read-only">

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "ms_read_only": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-secondaries">
<span id="ms-secondaries"></span><span id="zone-auth-ms-secondaries"></span><span id="zone_auth.ms_secondaries"></span>

<h3 id="field-ms-secondaries"><code>ms_secondaries</code></h3>

<p>The list with the Microsoft DNS servers that are
secondary servers for the zone.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-msdnsserver">Msserver Server</a> struct array. |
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



#### ms_secondaries examples

<div class="field-examples" data-field-example="field-ms-secondaries">

Request body example:

```json
{
  "ms_secondaries": ["<ms_secondaries>"]
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "ms_secondaries": ["<ms_secondaries>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-sync-disabled">
<span id="ms-sync-disabled"></span><span id="zone-auth-ms-sync-disabled"></span><span id="zone_auth.ms_sync_disabled"></span>

<h3 id="field-ms-sync-disabled"><code>ms_sync_disabled</code></h3>

<p>This flag controls whether this zone is synchronized with
Microsoft DNS servers.</p>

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



#### ms_sync_disabled examples

<div class="field-examples" data-field-example="field-ms-sync-disabled">

Request body example:

```json
{
  "ms_sync_disabled": true
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "ms_sync_disabled": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-sync-master-name">
<span id="ms-sync-master-name"></span><span id="zone-auth-ms-sync-master-name"></span><span id="zone_auth.ms_sync_master_name"></span>

<h3 id="field-ms-sync-master-name"><code>ms_sync_master_name</code></h3>

<p>The name of MS synchronization master for this zone.</p>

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

<p>The ms_sync_master_name cannot be updated.</p>
<p>ms_sync_master_name cannot be written.</p></div>

#### ms_sync_master_name examples

<div class="field-examples" data-field-example="field-ms-sync-master-name">

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "ms_sync_master_name": "<ms_sync_master_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-network-associations">
<span id="network-associations"></span><span id="zone-auth-network-associations"></span><span id="zone_auth.network_associations"></span>

<h3 id="field-network-associations"><code>network_associations</code></h3>

<p>The list with the associated network/network container
information.</p>

| Attribute | Value |
|---|---|
| Type | An array of the following objects: <a href="#legacy-link">network</a>, <a href="#legacy-link">networkcontainer</a>, <a href="#legacy-link">ipv6network</a>, <a href="#legacy-link">ipv6networkcontainer</a>. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The network_associations cannot be updated.</p>
<p>network_associations cannot be written.</p></div>

#### network_associations examples

<div class="field-examples" data-field-example="field-network-associations">

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "network_associations": ["<network_associations>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-network-view">
<span id="network-view"></span><span id="zone-auth-network-view"></span><span id="zone_auth.network_view"></span>

<h3 id="field-network-view"><code>network_view</code></h3>

<p>The name of the network view in which this zone resides.</p>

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

<p>The network_view cannot be updated.</p>
<p>network_view cannot be written.</p></div>

#### network_view examples

<div class="field-examples" data-field-example="field-network-view">

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "network_view": "<network_view>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-notify-delay">
<span id="notify-delay"></span><span id="zone-auth-notify-delay"></span><span id="zone_auth.notify_delay"></span>

<h3 id="field-notify-delay"><code>notify_delay</code></h3>

<p>The number of seconds in delay with which notify messages are
sent to secondaries.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 5 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>5</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>notify_delay is associated with the field <a href="/reference/objects/zone-auth/#zone-auth-use-notify-delay">use_notify_delay</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### notify_delay examples

<div class="field-examples" data-field-example="field-notify-delay">

Request body example:

```json
{
  "notify_delay": 10
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "notify_delay": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ns-group">
<span id="ns-group"></span><span id="zone-auth-ns-group"></span><span id="zone_auth.ns_group"></span>

<h3 id="field-ns-group"><code>ns_group</code></h3>

<p>The name server group that serves DNS for this zone.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ns_group examples

<div class="field-examples" data-field-example="field-ns-group">

Request body example:

```json
{
  "ns_group": "<ns_group>"
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "ns_group": "<ns_group>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-parent">
<span id="parent"></span><span id="zone-auth-parent"></span><span id="zone_auth.parent"></span>

<h3 id="field-parent"><code>parent</code></h3>

<p>The parent zone of this zone.</p>
<p>Note that when searching for reverse zones, the “in-addr.arpa”
notation should be used.</p>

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
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The parent cannot be updated.</p>
<p>parent cannot be written.</p></div>

#### parent examples

<div class="field-examples" data-field-example="field-parent">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/zone_auth?parent=%3Cparent%3E
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "parent": "<parent>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-prefix">
<span id="prefix"></span><span id="zone-auth-prefix"></span><span id="zone_auth.prefix"></span>

<h3 id="field-prefix"><code>prefix</code></h3>

<p>The RFC2317 prefix value of this DNS zone.</p>
<p>Use this field only when the netmask is greater than 24 bits; that
is, for a mask between 25 and 31 bits. Enter a prefix, such as the
name of the allocated address block. The prefix can be alphanumeric
characters, such as 128/26 , 128-189 , or sub-B.</p>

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



#### prefix examples

<div class="field-examples" data-field-example="field-prefix">

Request body example:

```json
{
  "prefix": "<prefix>"
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "prefix": "<prefix>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-primary-type">
<span id="primary-type"></span><span id="zone-auth-primary-type"></span><span id="zone_auth.primary_type"></span>

<h3 id="field-primary-type"><code>primary_type</code></h3>

<p>The type of the primary server.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: External Grid Microsoft None |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The primary_type cannot be updated.</p>
<p>primary_type cannot be written.</p></div>

#### primary_type examples

<div class="field-examples" data-field-example="field-primary-type">

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "primary_type": "<primary_type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-record-name-policy">
<span id="record-name-policy"></span><span id="zone-auth-record-name-policy"></span><span id="zone_auth.record_name_policy"></span>

<h3 id="field-record-name-policy"><code>record_name_policy</code></h3>

<p>The hostname policy for records under this zone.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>record_name_policy is associated with the field <a href="/reference/objects/zone-auth/#zone-auth-use-record-name-policy">use_record_name_policy</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### record_name_policy examples

<div class="field-examples" data-field-example="field-record-name-policy">

Request body example:

```json
{
  "record_name_policy": "<record_name_policy>"
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "record_name_policy": "<record_name_policy>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-records-monitored">
<span id="records-monitored"></span><span id="zone-auth-records-monitored"></span><span id="zone_auth.records_monitored"></span>

<h3 id="field-records-monitored"><code>records_monitored</code></h3>

<p>Determines if this zone is also monitoring resource records.</p>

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

<p>The records_monitored cannot be updated.</p>
<p>records_monitored cannot be written.</p></div>

#### records_monitored examples

<div class="field-examples" data-field-example="field-records-monitored">

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "records_monitored": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-restart-if-needed">
<span id="restart-if-needed"></span><span id="zone-auth-restart-if-needed"></span><span id="zone_auth.restart_if_needed"></span>

<h3 id="field-restart-if-needed"><code>restart_if_needed</code></h3>

<p>Restarts the member service.</p>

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

<p>restart_if_needed is not readable.</p></div>

#### restart_if_needed examples

<div class="field-examples" data-field-example="field-restart-if-needed">

Request body example:

```json
{
  "restart_if_needed": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-rr-not-queried-enabled-time">
<span id="rr-not-queried-enabled-time"></span><span id="zone-auth-rr-not-queried-enabled-time"></span><span id="zone_auth.rr_not_queried_enabled_time"></span>

<h3 id="field-rr-not-queried-enabled-time"><code>rr_not_queried_enabled_time</code></h3>

<p>The time data collection for Not Queried Resource Record
was enabled for this zone.</p>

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

<p>The rr_not_queried_enabled_time cannot be updated.</p>
<p>rr_not_queried_enabled_time cannot be written.</p></div>

#### rr_not_queried_enabled_time examples

<div class="field-examples" data-field-example="field-rr-not-queried-enabled-time">

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "rr_not_queried_enabled_time": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-scavenging-settings">
<span id="scavenging-settings"></span><span id="zone-auth-scavenging-settings"></span><span id="zone_auth.scavenging_settings"></span>

<h3 id="field-scavenging-settings"><code>scavenging_settings</code></h3>

<p>The scavenging settings.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-setting-scavenging">DNS scavenging settings</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;ea_expression_list&#39;: [],
&#39;enable_auto_reclamation&#39;: False,
&#39;enable_recurrent_scavenging&#39;: False,
&#39;enable_rr_last_queried&#39;: False,
&#39;enable_scavenging&#39;: False,
&#39;enable_zone_last_queried&#39;: False,
&#39;expression_list&#39;: [],
&#39;reclaim_associated_records&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>scavenging_settings is associated with the field <a href="/reference/objects/zone-auth/#zone-auth-use-scavenging-settings">use_scavenging_settings</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### scavenging_settings examples

<div class="field-examples" data-field-example="field-scavenging-settings">

Request body example:

```json
{
  "scavenging_settings": {"value":"<scavenging_settings>"}
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "scavenging_settings": {"value":"<scavenging_settings>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-set-soa-serial-number">
<span id="set-soa-serial-number"></span><span id="zone-auth-set-soa-serial-number"></span><span id="zone_auth.set_soa_serial_number"></span>

<h3 id="field-set-soa-serial-number"><code>set_soa_serial_number</code></h3>

<p>The serial number in the SOA record incrementally changes every
time the record is modified. The Infoblox appliance allows you
to change the serial number (in the SOA record) for the primary
server so it is higher than the secondary server, thereby
ensuring zone transfers come from the primary server (as they
should). To change the serial number you need to set a new value
at “soa_serial_number” and pass “set_soa_serial_number” as True.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | No |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>set_soa_serial_number is not readable.</p></div>

#### set_soa_serial_number examples

<div class="field-examples" data-field-example="field-set-soa-serial-number">

Request body example:

```json
{
  "set_soa_serial_number": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-soa-default-ttl">
<span id="soa-default-ttl"></span><span id="zone-auth-soa-default-ttl"></span><span id="zone_auth.soa_default_ttl"></span>

<h3 id="field-soa-default-ttl"><code>soa_default_ttl</code></h3>

<p>The Time to Live (TTL) value of the SOA record of this zone.
This value is the number of seconds that data is cached.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>soa_default_ttl is associated with the field <a href="/reference/objects/zone-auth/#zone-auth-use-grid-zone-timer">use_grid_zone_timer</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### soa_default_ttl examples

<div class="field-examples" data-field-example="field-soa-default-ttl">

Request body example:

```json
{
  "soa_default_ttl": 10
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "soa_default_ttl": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-soa-email">
<span id="soa-email"></span><span id="zone-auth-soa-email"></span><span id="zone_auth.soa_email"></span>

<h3 id="field-soa-email"><code>soa_email</code></h3>

<p>The SOA email value for this zone.
This value can be in unicode format.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>soa_email is associated with the field <a href="/reference/objects/zone-auth/#zone-auth-use-soa-email">use_soa_email</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### soa_email examples

<div class="field-examples" data-field-example="field-soa-email">

Request body example:

```json
{
  "soa_email": "<soa_email>"
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "soa_email": "<soa_email>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-soa-expire">
<span id="soa-expire"></span><span id="zone-auth-soa-expire"></span><span id="zone_auth.soa_expire"></span>

<h3 id="field-soa-expire"><code>soa_expire</code></h3>

<p>This setting defines the amount of time, in seconds, after which
the secondary server stops giving out answers about the zone
because the zone data is too old to be useful. The default is
one week.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>soa_expire is associated with the field <a href="/reference/objects/zone-auth/#zone-auth-use-grid-zone-timer">use_grid_zone_timer</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### soa_expire examples

<div class="field-examples" data-field-example="field-soa-expire">

Request body example:

```json
{
  "soa_expire": 10
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "soa_expire": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-soa-negative-ttl">
<span id="soa-negative-ttl"></span><span id="zone-auth-soa-negative-ttl"></span><span id="zone_auth.soa_negative_ttl"></span>

<h3 id="field-soa-negative-ttl"><code>soa_negative_ttl</code></h3>

<p>The negative Time to Live (TTL) value of the SOA of the zone
indicates how long a secondary server can cache data for “Does
Not Respond” responses.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>soa_negative_ttl is associated with the field <a href="/reference/objects/zone-auth/#zone-auth-use-grid-zone-timer">use_grid_zone_timer</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### soa_negative_ttl examples

<div class="field-examples" data-field-example="field-soa-negative-ttl">

Request body example:

```json
{
  "soa_negative_ttl": 10
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "soa_negative_ttl": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-soa-refresh">
<span id="soa-refresh"></span><span id="zone-auth-soa-refresh"></span><span id="zone_auth.soa_refresh"></span>

<h3 id="field-soa-refresh"><code>soa_refresh</code></h3>

<p>This indicates the interval at which a secondary server sends a
message to the primary server for a zone to check that its data
is current, and retrieve fresh data if it is not.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>soa_refresh is associated with the field <a href="/reference/objects/zone-auth/#zone-auth-use-grid-zone-timer">use_grid_zone_timer</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### soa_refresh examples

<div class="field-examples" data-field-example="field-soa-refresh">

Request body example:

```json
{
  "soa_refresh": 10
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "soa_refresh": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-soa-retry">
<span id="soa-retry"></span><span id="zone-auth-soa-retry"></span><span id="zone_auth.soa_retry"></span>

<h3 id="field-soa-retry"><code>soa_retry</code></h3>

<p>This indicates how long a secondary server must wait before
attempting to recontact the primary server after a connection
failure between the two servers occurs.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>soa_retry is associated with the field <a href="/reference/objects/zone-auth/#zone-auth-use-grid-zone-timer">use_grid_zone_timer</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### soa_retry examples

<div class="field-examples" data-field-example="field-soa-retry">

Request body example:

```json
{
  "soa_retry": 10
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "soa_retry": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-soa-serial-number">
<span id="soa-serial-number"></span><span id="zone-auth-soa-serial-number"></span><span id="zone_auth.soa_serial_number"></span>

<h3 id="field-soa-serial-number"><code>soa_serial_number</code></h3>

<p>The serial number in the SOA record incrementally changes every
time the record is modified. The Infoblox appliance allows you
to change the serial number (in the SOA record) for the primary
server so it is higher than the secondary server, thereby
ensuring zone transfers come from the primary server (as they
should). To change the serial number you need to set a new value
at “soa_serial_number” and pass “set_soa_serial_number” as True.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### soa_serial_number examples

<div class="field-examples" data-field-example="field-soa-serial-number">

Request body example:

```json
{
  "soa_serial_number": 10
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "soa_serial_number": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-srgs">
<span id="srgs"></span><span id="zone-auth-srgs"></span><span id="zone_auth.srgs"></span>

<h3 id="field-srgs"><code>srgs</code></h3>

<p>The associated shared record groups of a DNS zone.</p>
<p>If a shared record group is associated with a zone, then
all shared records in a shared record group will be shared
in the zone.</p>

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



#### srgs examples

<div class="field-examples" data-field-example="field-srgs">

Request body example:

```json
{
  "srgs": ["<srgs>"]
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "srgs": ["<srgs>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-update-forwarding">
<span id="update-forwarding"></span><span id="zone-auth-update-forwarding"></span><span id="zone_auth.update_forwarding"></span>

<h3 id="field-update-forwarding"><code>update_forwarding</code></h3>

<p>Use this field to allow or deny dynamic DNS
updates that are forwarded from specific IPv4/IPv6
addresses, networks, or a named ACL. You can also
provide TSIG keys for clients that are allowed or
denied to perform zone updates. This setting
overrides the member-level setting.</p>

| Attribute | Value |
|---|---|
| Type | One of the following: <a href="/reference/structs/#struct-addressac">Address ac</a> struct, <a href="/reference/structs/#struct-tsigac">TSIG ac</a> struct array. |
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



#### update_forwarding examples

<div class="field-examples" data-field-example="field-update-forwarding">

Request body example:

```json
{
  "update_forwarding": ["<update_forwarding>"]
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "update_forwarding": ["<update_forwarding>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-allow-active-dir">
<span id="use-allow-active-dir"></span><span id="zone-auth-use-allow-active-dir"></span><span id="zone_auth.use_allow_active_dir"></span>

<h3 id="field-use-allow-active-dir"><code>use_allow_active_dir</code></h3>

<p>Use flag for: allow_active_dir</p>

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



#### use_allow_active_dir examples

<div class="field-examples" data-field-example="field-use-allow-active-dir">

Request body example:

```json
{
  "use_allow_active_dir": true
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "use_allow_active_dir": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-allow-query">
<span id="use-allow-query"></span><span id="zone-auth-use-allow-query"></span><span id="zone_auth.use_allow_query"></span>

<h3 id="field-use-allow-query"><code>use_allow_query</code></h3>

<p>Use flag for: allow_query</p>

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



#### use_allow_query examples

<div class="field-examples" data-field-example="field-use-allow-query">

Request body example:

```json
{
  "use_allow_query": true
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "use_allow_query": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-allow-transfer">
<span id="use-allow-transfer"></span><span id="zone-auth-use-allow-transfer"></span><span id="zone_auth.use_allow_transfer"></span>

<h3 id="field-use-allow-transfer"><code>use_allow_transfer</code></h3>

<p>Use flag for: allow_transfer</p>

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



#### use_allow_transfer examples

<div class="field-examples" data-field-example="field-use-allow-transfer">

Request body example:

```json
{
  "use_allow_transfer": true
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "use_allow_transfer": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-allow-update">
<span id="use-allow-update"></span><span id="zone-auth-use-allow-update"></span><span id="zone_auth.use_allow_update"></span>

<h3 id="field-use-allow-update"><code>use_allow_update</code></h3>

<p>Use flag for: allow_update</p>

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



#### use_allow_update examples

<div class="field-examples" data-field-example="field-use-allow-update">

Request body example:

```json
{
  "use_allow_update": true
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "use_allow_update": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-allow-update-forwarding">
<span id="use-allow-update-forwarding"></span><span id="zone-auth-use-allow-update-forwarding"></span><span id="zone_auth.use_allow_update_forwarding"></span>

<h3 id="field-use-allow-update-forwarding"><code>use_allow_update_forwarding</code></h3>

<p>Use flag for: allow_update_forwarding</p>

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



#### use_allow_update_forwarding examples

<div class="field-examples" data-field-example="field-use-allow-update-forwarding">

Request body example:

```json
{
  "use_allow_update_forwarding": true
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "use_allow_update_forwarding": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-check-names-policy">
<span id="use-check-names-policy"></span><span id="zone-auth-use-check-names-policy"></span><span id="zone_auth.use_check_names_policy"></span>

<h3 id="field-use-check-names-policy"><code>use_check_names_policy</code></h3>

<p>Apply policy to dynamic updates and inbound zone transfers (This
value applies only if the host name restriction policy is set to
“Strict Hostname Checking”.)</p>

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



#### use_check_names_policy examples

<div class="field-examples" data-field-example="field-use-check-names-policy">

Request body example:

```json
{
  "use_check_names_policy": true
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "use_check_names_policy": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-copy-xfer-to-notify">
<span id="use-copy-xfer-to-notify"></span><span id="zone-auth-use-copy-xfer-to-notify"></span><span id="zone_auth.use_copy_xfer_to_notify"></span>

<h3 id="field-use-copy-xfer-to-notify"><code>use_copy_xfer_to_notify</code></h3>

<p>Use flag for: copy_xfer_to_notify</p>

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



#### use_copy_xfer_to_notify examples

<div class="field-examples" data-field-example="field-use-copy-xfer-to-notify">

Request body example:

```json
{
  "use_copy_xfer_to_notify": true
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "use_copy_xfer_to_notify": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ddns-force-creation-timestamp-update">
<span id="use-ddns-force-creation-timestamp-update"></span><span id="zone-auth-use-ddns-force-creation-timestamp-update"></span><span id="zone_auth.use_ddns_force_creation_timestamp_update"></span>

<h3 id="field-use-ddns-force-creation-timestamp-update"><code>use_ddns_force_creation_timestamp_update</code></h3>

<p>Use flag for: ddns_force_creation_timestamp_update</p>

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



#### use_ddns_force_creation_timestamp_update examples

<div class="field-examples" data-field-example="field-use-ddns-force-creation-timestamp-update">

Request body example:

```json
{
  "use_ddns_force_creation_timestamp_update": true
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "use_ddns_force_creation_timestamp_update": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ddns-patterns-restriction">
<span id="use-ddns-patterns-restriction"></span><span id="zone-auth-use-ddns-patterns-restriction"></span><span id="zone_auth.use_ddns_patterns_restriction"></span>

<h3 id="field-use-ddns-patterns-restriction"><code>use_ddns_patterns_restriction</code></h3>

<p>Use flag for: ddns_restrict_patterns_list
, ddns_restrict_patterns</p>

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



#### use_ddns_patterns_restriction examples

<div class="field-examples" data-field-example="field-use-ddns-patterns-restriction">

Request body example:

```json
{
  "use_ddns_patterns_restriction": true
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "use_ddns_patterns_restriction": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ddns-principal-security">
<span id="use-ddns-principal-security"></span><span id="zone-auth-use-ddns-principal-security"></span><span id="zone_auth.use_ddns_principal_security"></span>

<h3 id="field-use-ddns-principal-security"><code>use_ddns_principal_security</code></h3>

<p>Use flag for: ddns_restrict_secure
, ddns_principal_tracking, ddns_principal_group</p>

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



#### use_ddns_principal_security examples

<div class="field-examples" data-field-example="field-use-ddns-principal-security">

Request body example:

```json
{
  "use_ddns_principal_security": true
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "use_ddns_principal_security": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ddns-restrict-protected">
<span id="use-ddns-restrict-protected"></span><span id="zone-auth-use-ddns-restrict-protected"></span><span id="zone_auth.use_ddns_restrict_protected"></span>

<h3 id="field-use-ddns-restrict-protected"><code>use_ddns_restrict_protected</code></h3>

<p>Use flag for: ddns_restrict_protected</p>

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



#### use_ddns_restrict_protected examples

<div class="field-examples" data-field-example="field-use-ddns-restrict-protected">

Request body example:

```json
{
  "use_ddns_restrict_protected": true
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "use_ddns_restrict_protected": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ddns-restrict-static">
<span id="use-ddns-restrict-static"></span><span id="zone-auth-use-ddns-restrict-static"></span><span id="zone_auth.use_ddns_restrict_static"></span>

<h3 id="field-use-ddns-restrict-static"><code>use_ddns_restrict_static</code></h3>

<p>Use flag for: ddns_restrict_static</p>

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



#### use_ddns_restrict_static examples

<div class="field-examples" data-field-example="field-use-ddns-restrict-static">

Request body example:

```json
{
  "use_ddns_restrict_static": true
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "use_ddns_restrict_static": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-dnssec-key-params">
<span id="use-dnssec-key-params"></span><span id="zone-auth-use-dnssec-key-params"></span><span id="zone_auth.use_dnssec_key_params"></span>

<h3 id="field-use-dnssec-key-params"><code>use_dnssec_key_params</code></h3>

<p>Use flag for: dnssec_key_params</p>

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



#### use_dnssec_key_params examples

<div class="field-examples" data-field-example="field-use-dnssec-key-params">

Request body example:

```json
{
  "use_dnssec_key_params": true
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "use_dnssec_key_params": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-external-primary">
<span id="use-external-primary"></span><span id="zone-auth-use-external-primary"></span><span id="zone_auth.use_external_primary"></span>

<h3 id="field-use-external-primary"><code>use_external_primary</code></h3>

<p>This flag controls whether the zone is using an external
primary.</p>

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



#### use_external_primary examples

<div class="field-examples" data-field-example="field-use-external-primary">

Request body example:

```json
{
  "use_external_primary": true
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "use_external_primary": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-grid-zone-timer">
<span id="use-grid-zone-timer"></span><span id="zone-auth-use-grid-zone-timer"></span><span id="zone_auth.use_grid_zone_timer"></span>

<h3 id="field-use-grid-zone-timer"><code>use_grid_zone_timer</code></h3>

<p>Use flag for: soa_default_ttl
, soa_expire, soa_negative_ttl, soa_refresh, soa_retry</p>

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



#### use_grid_zone_timer examples

<div class="field-examples" data-field-example="field-use-grid-zone-timer">

Request body example:

```json
{
  "use_grid_zone_timer": true
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "use_grid_zone_timer": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-import-from">
<span id="use-import-from"></span><span id="zone-auth-use-import-from"></span><span id="zone_auth.use_import_from"></span>

<h3 id="field-use-import-from"><code>use_import_from</code></h3>

<p>Use flag for: import_from</p>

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



#### use_import_from examples

<div class="field-examples" data-field-example="field-use-import-from">

Request body example:

```json
{
  "use_import_from": true
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "use_import_from": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-notify-delay">
<span id="use-notify-delay"></span><span id="zone-auth-use-notify-delay"></span><span id="zone_auth.use_notify_delay"></span>

<h3 id="field-use-notify-delay"><code>use_notify_delay</code></h3>

<p>Use flag for: notify_delay</p>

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



#### use_notify_delay examples

<div class="field-examples" data-field-example="field-use-notify-delay">

Request body example:

```json
{
  "use_notify_delay": true
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "use_notify_delay": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-record-name-policy">
<span id="use-record-name-policy"></span><span id="zone-auth-use-record-name-policy"></span><span id="zone_auth.use_record_name_policy"></span>

<h3 id="field-use-record-name-policy"><code>use_record_name_policy</code></h3>

<p>Use flag for: record_name_policy</p>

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



#### use_record_name_policy examples

<div class="field-examples" data-field-example="field-use-record-name-policy">

Request body example:

```json
{
  "use_record_name_policy": true
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "use_record_name_policy": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-scavenging-settings">
<span id="use-scavenging-settings"></span><span id="zone-auth-use-scavenging-settings"></span><span id="zone_auth.use_scavenging_settings"></span>

<h3 id="field-use-scavenging-settings"><code>use_scavenging_settings</code></h3>

<p>Use flag for: scavenging_settings
, last_queried_acl</p>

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



#### use_scavenging_settings examples

<div class="field-examples" data-field-example="field-use-scavenging-settings">

Request body example:

```json
{
  "use_scavenging_settings": true
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "use_scavenging_settings": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-soa-email">
<span id="use-soa-email"></span><span id="zone-auth-use-soa-email"></span><span id="zone_auth.use_soa_email"></span>

<h3 id="field-use-soa-email"><code>use_soa_email</code></h3>

<p>Use flag for: soa_email</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | None |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>None</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### use_soa_email examples

<div class="field-examples" data-field-example="field-use-soa-email">

Request body example:

```json
{
  "use_soa_email": true
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "use_soa_email": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-using-srg-associations">
<span id="using-srg-associations"></span><span id="zone-auth-using-srg-associations"></span><span id="zone_auth.using_srg_associations"></span>

<h3 id="field-using-srg-associations"><code>using_srg_associations</code></h3>

<p>This is true if the zone is associated with a shared
record group.</p>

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

<p>The using_srg_associations cannot be updated.</p>
<p>using_srg_associations cannot be written.</p></div>

#### using_srg_associations examples

<div class="field-examples" data-field-example="field-using-srg-associations">

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "using_srg_associations": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-view">
<span id="view"></span><span id="zone-auth-view"></span><span id="zone_auth.view"></span>

<h3 id="field-view"><code>view</code></h3>

<p>The name of the DNS view in which the zone resides.
Example “external”.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | The default DNS view |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>The default DNS view</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The view is part of the base object.</p></div>

#### view examples

<div class="field-examples" data-field-example="field-view">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/zone_auth?view=%3Cview%3E
```

Request body example:

```json
{
  "view": "<view>"
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "view": "<view>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-zone-format">
<span id="zone-format"></span><span id="zone-auth-zone-format"></span><span id="zone_auth.zone_format"></span>

<h3 id="field-zone-format"><code>zone_format</code></h3>

<p>Determines the format of this zone.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: FORWARD IPV4 IPV6 |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | FORWARD |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>FORWARD</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The zone_format cannot be updated.</p></div>

#### zone_format examples

<div class="field-examples" data-field-example="field-zone-format">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/zone_auth?zone_format=%3Czone_format%3E
```

Request body example:

```json
{
  "zone_format": "<zone_format>"
}
```

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "zone_format": "<zone_format>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-zone-not-queried-enabled-time">
<span id="zone-not-queried-enabled-time"></span><span id="zone-auth-zone-not-queried-enabled-time"></span><span id="zone_auth.zone_not_queried_enabled_time"></span>

<h3 id="field-zone-not-queried-enabled-time"><code>zone_not_queried_enabled_time</code></h3>

<p>The time when “DNS Zones Last Queried” was turned on for this
zone.</p>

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

<p>The zone_not_queried_enabled_time cannot be updated.</p>
<p>zone_not_queried_enabled_time cannot be written.</p></div>

#### zone_not_queried_enabled_time examples

<div class="field-examples" data-field-example="field-zone-not-queried-enabled-time">

Response field example:

```json
{
  "_ref": "zone_auth/<object-reference>",
  "zone_not_queried_enabled_time": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<div class="callout info"><strong>Function calls:</strong> Call object functions with <code>POST</code> and the method-specific <code>_function</code> option. Supply documented input fields either as query arguments or in the request body, but not both. See the <a href="/getting-started/methods/#function-calls">function-call method guide</a> for the general request pattern; the function sections below remain the authoritative source for object-specific inputs, outputs, and restrictions.</div>

<section id="function-calls">
<h2>Function Calls</h2>
<section id="copyzonerecords">
<a id="zone-auth-copyzonerecords"></a><h3>copyzonerecords</h3>
<p>This function is used to copy records from this zone to another
authoritative zone.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>clear_destination_first</strong> ( Bool. )
Determines whether the records in destination zone are removed
before copying.
The default value is “False”.</p>
<p><strong>destination_zone</strong> ( String. ). This parameter is mandatory.
The destination DNS zone.</p>
<p><strong>replace_existing_records</strong> ( Bool. )
Determines whether the records in destination zone are replaced
by copying records.
The default value is “False”.</p>
<p><strong>select_records</strong> ( String. Valid values are: “A”, “AAAA”, “CNAME”, “MX”, “PTR”, “SRV”, “TLSA”, “TXT”, “HOST”, “BULK_HOST”, “DNAME”, “NAPTR”, “CAA”, “Unknown”, “SVCB”, “HTTPS” )
The types of records that should be copied. Omit this parameter to
copy all records.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="dnssec-export">
<a id="zone-auth-dnssec-export"></a><h3>dnssec_export</h3>
<p>This function is used to download DNSSEC zone
DS and DNSKEY records and trust anchors for
this particular zone from the appliance.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>operation</strong> ( String. Valid values are: “EXPORT_DS”, “EXPORT_ANCHORS”, “EXPORT_DNSKEY” ). This parameter is mandatory.
Export operation.</p>
<p><strong>Output fields</strong></p>
<p><strong>token</strong> ( String. )
The token used for calling the downloadcomplete function.</p>
<p><strong>url</strong> ( String. )
For local (not remote) uploads, the URL from which the requested file
is downloaded.</p>
</section>
<section id="dnssec-get-zone-keys">
<a id="zone-auth-dnssec-get-zone-keys"></a><h3>dnssec_get_zone_keys</h3>
<p>This function is used to download DNSSEC zone
keys for this particular zone from the appliance.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>key_pair_type</strong> ( String. Valid values are: “KSK”, “ZSK” ). This parameter is mandatory.
Key pair to export.</p>
<p><strong>Output fields</strong></p>
<p><strong>token</strong> ( String. )
The token used for calling the downloadcomplete function.</p>
<p><strong>url</strong> ( String. )
For local (not remote) uploads, the URL from which the requested file
is downloaded.</p>
</section>
<section id="dnssec-operation">
<a id="zone-auth-dnssec-operation"></a><h3>dnssec_operation</h3>
<p>This function performs DNSSEC operations on the zone.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>buffer</strong> ( String. )
This field contains the imported KSK or DS record. The value
must be a KSK or DS record, and it must belong
to an immediate subzone of the zone to which the record
is being imported. For more information, refer to the
“DS Resource Records” section in the Infoblox NIOS Administrator
Guide.”</p>
<p><strong>operation</strong> ( String. Valid values are: “IMPORT_DS”, “ROLLOVER_KSK”, “SIGN”, “UNSIGN”, “ROLLOVER_ZSK”, “RESIGN” ). This parameter is mandatory.
The DNSSEC operation to perform. When importing a keyset
via “IMPORT_DS” the buffer field is mandatory;
otherwise, it is ignored.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="dnssec-set-zone-keys">
<a id="zone-auth-dnssec-set-zone-keys"></a><h3>dnssec_set_zone_keys</h3>
<p>This function is used to upload DNSSEC zone
keys for this particular zone.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>key_pair_type</strong> ( String. Valid values are: “KSK”, “ZSK” ). This parameter is mandatory.
Key pair to import.</p>
<p><strong>token</strong> ( String. ). This parameter is mandatory.
The token returned by the uploadinit function call.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="dnssecgetkskrollover">
<a id="zone-auth-dnssecgetkskrollover"></a><h3>dnssecgetkskrollover</h3>
<p>This function is used to get the KSK rollover information.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>num_days_to_countdown</strong> ( Unsigned integer. )
The number of days since the warning has been sent and before the
rollover period expires.
The default value is “7”.</p>
<p><strong>Output fields</strong></p>
<p><strong>zones</strong> ( A/An <a href="/reference/structs/#struct-zonerolloverinfo">The zone rollover information structure</a> struct array. )
The list of rollover information per zone.</p>
</section>
<section id="execute-dns-parent-check">
<a id="zone-auth-execute-dns-parent-check"></a><h3>execute_dns_parent_check</h3>
<p>This function executes a check for DNS records from
parent domain name servers for the zone.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="lock-unlock-zone">
<a id="zone-auth-lock-unlock-zone"></a><h3>lock_unlock_zone</h3>
<p>This function is used to lock or unlock a zone to prevent
other administrators from making conflicting changes.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>operation</strong> ( String. Valid values are: “LOCK”, “UNLOCK” ). This parameter is mandatory.
The operation to perform.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="run-scavenging">
<a id="zone-auth-run-scavenging"></a><h3>run_scavenging</h3>
<p>This function performs the scavenging of the DNS Records.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>action</strong> ( String. Valid values are: “ANALYZE”, “RECLAIM”, “ANALYZE_RECLAIM”, “RESET” ). This parameter is mandatory.
The scavenging action to perform.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
</section>

## Delete arguments

Every documented legacy delete argument is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`remove_subzones`](#field-remove-subzones) | Bool. | Delete argument | No | No | No |

<section class="field-detail" aria-labelledby="field-remove-subzones">
<span id="remove-subzones"></span><span id="zone-auth-remove-subzones"></span><span id="zone_auth.remove_subzones"></span>

<h3 id="field-remove-subzones"><code>remove_subzones</code></h3>

<p>Remove subzones delete option. Determines whether all child objects
should be removed alongside with the parent zone or child
objects should be assigned to another parental zone. By default
child objects are deleted with the parent zone.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable on update | No |
| Searchable | No |






<div class="field-notes"><strong>Additional notes:</strong>

<p>remove_subzones is a delete argument.</p></div>

#### remove_subzones examples

<div class="field-examples" data-field-example="field-remove-subzones">

Delete argument example:

```text
DELETE https://<host>/wapi/v2.13.7/<object-reference>?remove_subzones=%3Cremove_subzones%3E
```

</div>

</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-816-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-816-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-816-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-816-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-816-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-816-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-816-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-816-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-816-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-816-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-816-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-816-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-816-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-816-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/zone_auth?_return_fields=fqdn%2Cview&_max_results=25"
```

</div>
<div id="tabs-816-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-816-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/zone_auth?_return_fields=fqdn%2Cview&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-816-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-816-python-tab" data-language="python">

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
    "zone_auth",
    params={"_return_fields": "fqdn,view", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-816-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-816-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/zone_auth?_return_fields=fqdn%2Cview&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-816-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-816-go-tab" data-language="go">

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

    object := newWAPIObject("zone_auth", []string{"fqdn", "view"}, nil)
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
<div id="tabs-816-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-816-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/zone_auth", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "fqdn,view"), ("_max_results", "25")])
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
https://GRID_HOST/wapi/v2.13.7/zone_auth?comment%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

### Create example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-817-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-817-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-817-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-817-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-817-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-817-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-817-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-817-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-817-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-817-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-817-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-817-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-817-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-817-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "fqdn": "<fqdn>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/zone_auth"
```

</div>
<div id="tabs-817-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-817-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "fqdn": "<fqdn>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/zone_auth"
```

</div>
<div id="tabs-817-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-817-python-tab" data-language="python">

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
  "fqdn": "<fqdn>"
}

# Create operations target the object collection endpoint.
response = wapi.post("zone_auth", json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-817-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-817-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "fqdn": "<fqdn>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/zone_auth"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-817-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-817-go-tab" data-language="go">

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
  "fqdn": "<fqdn>"
}`
    payload := map[string]interface{}{}
    if err := json.Unmarshal([]byte(payloadJSON), &payload); err != nil {
        panic(err)
    }

    object := newWAPIObject("zone_auth", nil, payload)
    ref, err := conn.CreateObject(object)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-817-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-817-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/zone_auth", host);
    let payload: Value = serde_json::from_str(r#"{
  "fqdn": "<fqdn>"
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
<button id="tabs-818-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-818-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-818-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-818-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-818-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-818-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-818-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-818-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-818-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-818-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-818-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-818-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-818-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-818-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "allow_active_dir": ["<allow_active_dir>"],   "allow_fixed_rrset_order": true }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-818-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-818-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "allow_active_dir": ["<allow_active_dir>"],   "allow_fixed_rrset_order": true }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-818-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-818-python-tab" data-language="python">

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
  "allow_active_dir": ["<allow_active_dir>"],
  "allow_fixed_rrset_order": True
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-818-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-818-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "allow_active_dir": ["<allow_active_dir>"],
  "allow_fixed_rrset_order": true
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-818-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-818-go-tab" data-language="go">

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
  "allow_active_dir": ["<allow_active_dir>"],
  "allow_fixed_rrset_order": true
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
<div id="tabs-818-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-818-rust-tab" data-language="rust">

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
  "allow_active_dir": ["<allow_active_dir>"],
  "allow_fixed_rrset_order": true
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
<button id="tabs-819-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-819-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-819-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-819-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-819-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-819-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-819-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-819-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-819-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-819-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-819-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-819-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-819-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-819-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-819-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-819-bash-tab" data-language="bash">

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
<div id="tabs-819-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-819-python-tab" data-language="python">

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
<div id="tabs-819-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-819-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-819-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-819-go-tab" data-language="go">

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
<div id="tabs-819-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-819-rust-tab" data-language="rust">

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
    "_ref": "zone_auth/<object-reference>",
    "address": "192.0.2.10"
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
<tr class="row-even"><td><p>address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>allow_active_dir</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>allow_fixed_rrset_order</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>allow_gss_tsig_for_underscore_zone</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>allow_gss_tsig_zone_updates</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>allow_query</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>allow_transfer</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>allow_update</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>allow_update_forwarding</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>aws_rte53_zone_info</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cloud_info</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>copy_xfer_to_notify</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>create_ptr_for_bulk_hosts</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>create_ptr_for_hosts</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>create_underscore_zones</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ddns_force_creation_timestamp_update</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ddns_principal_group</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ddns_principal_tracking</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ddns_restrict_patterns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ddns_restrict_patterns_list</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ddns_restrict_protected</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ddns_restrict_secure</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ddns_restrict_static</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>disable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>disable_forwarding</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>display_domain</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns_fqdn</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns_integrity_enable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns_integrity_frequency</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns_integrity_member</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns_integrity_verbose_logging</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns_soa_email</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dnssec_key_params</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dnssec_keys</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dnssec_ksk_rollover_date</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>&lt; = &gt;</p></td>
</tr>
<tr class="row-even"><td><p>dnssec_zsk_rollover_date</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>&lt; = &gt;</p></td>
</tr>
<tr class="row-odd"><td><p>do_host_abstraction</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>effective_check_names_policy</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>effective_record_name_policy</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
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
<tr class="row-odd"><td><p>external_primaries</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>external_secondaries</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>fqdn</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>grid_primary</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>grid_primary_shared_with_ms_parent_delegation</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>grid_secondaries</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>import_from</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>is_dnssec_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>is_dnssec_signed</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>is_multimaster</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>last_queried</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>last_queried_acl</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>locked</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>locked_by</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>mask_prefix</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>member_soa_mnames</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>member_soa_serials</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>mgm_private</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>mgm_private_overridable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ms_ad_integrated</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ms_allow_transfer</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ms_allow_transfer_mode</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ms_dc_ns_record_creation</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ms_ddns_mode</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ms_managed</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ms_primaries</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ms_read_only</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ms_secondaries</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ms_sync_disabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ms_sync_master_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>network_associations</p></td>
<td><p>obj</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>network_view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>notify_delay</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ns_group</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>parent</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>prefix</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>primary_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>record_name_policy</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>records_monitored</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>restart_if_needed</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>rr_not_queried_enabled_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>scavenging_settings</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>set_soa_serial_number</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>soa_default_ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>soa_email</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>soa_expire</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>soa_negative_ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>soa_refresh</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>soa_retry</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>soa_serial_number</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>srgs</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>update_forwarding</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_allow_active_dir</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_allow_query</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_allow_transfer</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_allow_update</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_allow_update_forwarding</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_check_names_policy</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_copy_xfer_to_notify</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ddns_force_creation_timestamp_update</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ddns_patterns_restriction</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ddns_principal_security</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ddns_restrict_protected</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ddns_restrict_static</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_dnssec_key_params</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_external_primary</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_grid_zone_timer</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_import_from</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_notify_delay</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_record_name_policy</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_scavenging_settings</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_soa_email</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>using_srg_associations</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>zone_format</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>zone_not_queried_enabled_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>

<section id="delete-arguments-list">
<h2>Delete Arguments List</h2>
<table class="docutils align-default">
<colgroup>
<col />
<col />
</colgroup>
<thead>
<tr class="row-odd"><th class="head"><p>Argument</p></th>
<th class="head"><p>Type</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even"><td><p>remove_subzones</p></td>
<td><p>Bool</p></td>
</tr>
</tbody>
</table>
</section>
