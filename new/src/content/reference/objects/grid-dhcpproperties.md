---
layout: "layouts/object.njk"
title: "grid:dhcpproperties : Grid DHCP properties object."
objectName: "grid:dhcpproperties"
objectTitle: "Grid DHCP properties object"
description: "This object represents a subset of the Infoblox Grid DHCP properties."
sourcePath: "objects/grid.dhcpproperties.html"
permalink: "/reference/objects/grid-dhcpproperties/index.html"
---

<span id="module-grid:dhcpproperties"></span><span id="grid-dhcpproperties-grid-dhcp-properties-object"></span>

## Object reference

<p>References to grid:dhcpproperties are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of a Grid DHCP properties object reference has the following
components:</p>
<ul>
<li><p>The name of the Infoblox Grid to which the DHCP properties apply.</p></li>
</ul>
<p>Example: grid:dhcpproperties/ZG5zLm5ldHdvcmtfdmlldyQxMTk:Infoblox</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/grid:dhcpproperties` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Permissions</p></li>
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

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`authority`](#field-authority) | Bool. | Optional/conditional | Yes | Yes | No |
| [`bootfile`](#field-bootfile) | String. | Optional/conditional | Yes | Yes | No |
| [`bootserver`](#field-bootserver) | String. | Optional/conditional | Yes | Yes | No |
| [`capture_hostname`](#field-capture-hostname) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ddns_domainname`](#field-ddns-domainname) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`ddns_generate_hostname`](#field-ddns-generate-hostname) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ddns_retry_interval`](#field-ddns-retry-interval) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`ddns_server_always_updates`](#field-ddns-server-always-updates) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ddns_ttl`](#field-ddns-ttl) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`ddns_update_fixed_addresses`](#field-ddns-update-fixed-addresses) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ddns_use_option81`](#field-ddns-use-option81) | Bool. | Optional/conditional | Yes | Yes | No |
| [`deny_bootp`](#field-deny-bootp) | Bool. | Optional/conditional | Yes | Yes | No |
| [`disable_all_nac_filters`](#field-disable-all-nac-filters) | Bool. | Optional/conditional | Yes | Yes | No |
| [`dns_update_style`](#field-dns-update-style) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>INTERIM</p></li> <li><p>STANDARD</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`email_list`](#field-email-list) | String array. | Optional/conditional | Yes | Yes | No |
| [`enable_ddns`](#field-enable-ddns) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_dhcp_thresholds`](#field-enable-dhcp-thresholds) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_email_warnings`](#field-enable-email-warnings) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_fingerprint`](#field-enable-fingerprint) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_gss_tsig`](#field-enable-gss-tsig) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_hostname_rewrite`](#field-enable-hostname-rewrite) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_leasequery`](#field-enable-leasequery) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_roaming_hosts`](#field-enable-roaming-hosts) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_snmp_warnings`](#field-enable-snmp-warnings) | Bool. | Optional/conditional | Yes | Yes | No |
| [`format_log_option_82`](#field-format-log-option-82) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>HEX</p></li> <li><p>TEXT</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`grid`](#field-grid) | String. | Optional/conditional | Yes | No | Yes |
| [`gss_tsig_keys`](#field-gss-tsig-keys) | A/An <a href="#legacy-link">kerberoskey</a> object array.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | Yes | No |
| [`high_water_mark`](#field-high-water-mark) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`high_water_mark_reset`](#field-high-water-mark-reset) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`hostname_rewrite_policy`](#field-hostname-rewrite-policy) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`ignore_dhcp_option_list_request`](#field-ignore-dhcp-option-list-request) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ignore_id`](#field-ignore-id) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>CLIENT</p></li> <li><p>MACADDR</p></li> <li><p>NONE</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`ignore_mac_addresses`](#field-ignore-mac-addresses) | String array. | Optional/conditional | Yes | Yes | No |
| [`immediate_fa_configuration`](#field-immediate-fa-configuration) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ipv6_capture_hostname`](#field-ipv6-capture-hostname) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ipv6_ddns_domainname`](#field-ipv6-ddns-domainname) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`ipv6_ddns_enable_option_fqdn`](#field-ipv6-ddns-enable-option-fqdn) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ipv6_ddns_server_always_updates`](#field-ipv6-ddns-server-always-updates) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ipv6_ddns_ttl`](#field-ipv6-ddns-ttl) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`ipv6_default_prefix`](#field-ipv6-default-prefix) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`ipv6_dns_update_style`](#field-ipv6-dns-update-style) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>INTERIM</p></li> <li><p>STANDARD</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`ipv6_domain_name`](#field-ipv6-domain-name) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`ipv6_domain_name_servers`](#field-ipv6-domain-name-servers) | String array. | Optional/conditional | Yes | Yes | No |
| [`ipv6_enable_ddns`](#field-ipv6-enable-ddns) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ipv6_enable_gss_tsig`](#field-ipv6-enable-gss-tsig) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ipv6_enable_lease_scavenging`](#field-ipv6-enable-lease-scavenging) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ipv6_enable_retry_updates`](#field-ipv6-enable-retry-updates) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ipv6_generate_hostname`](#field-ipv6-generate-hostname) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ipv6_gss_tsig_keys`](#field-ipv6-gss-tsig-keys) | A/An <a href="#legacy-link">kerberoskey</a> object array.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | Yes | No |
| [`ipv6_kdc_server`](#field-ipv6-kdc-server) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`ipv6_lease_scavenging_time`](#field-ipv6-lease-scavenging-time) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`ipv6_microsoft_code_page`](#field-ipv6-microsoft-code-page) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>Arabic (1256)</p></li> <li><p>Arabic (ISO-8859-6)</p></li> <li><p>Baltic (1257)</p></li> <li><p>Baltic (775)</p></li> <li><p>Baltic (ISO-8859-4)</p></li> <li><p>Central Europe (1250)</p></li> <li><p>Cyrillic (1251)</p></li> <li><p>Cyrillic (855)</p></li> <li><p>Cyrillic (ISO-8859-5)</p></li> <li><p>Greek (1253)</p></li> <li><p>Greek (737)</p></li> <li><p>Greek (ISO-8859-7)</p></li> <li><p>Hebrew (1255)</p></li> <li><p>Hebrew (862)</p></li> <li><p>Hebrew (ISO-8859-8)</p></li> <li><p>Japanese Shift-JIS (932)</p></li> <li><p>Korean (949)</p></li> <li><p>Latin 1 (ISO-8859-1)</p></li> <li><p>Latin 2 (ISO-8859-2)</p></li> <li><p>Latin 3 (ISO-8859-3)</p></li> <li><p>Latin 9 (ISO-8859-15)</p></li> <li><p>Latin I (1252)</p></li> <li><p>Latin II (852)</p></li> <li><p>Multilingual Latin I (850)</p></li> <li><p>None</p></li> <li><p>Russian (866)</p></li> <li><p>Simplified Chinese GBK (936)</p></li> <li><p>Thai (874)</p></li> <li><p>Traditional Chinese Big5 (950)</p></li> <li><p>Turkish (1254)</p></li> <li><p>Turkish (857)</p></li> <li><p>Turkish (ISO-8859-9)</p></li> <li><p>US (437)</p></li> <li><p>Vietnam (1258)</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`ipv6_options`](#field-ipv6-options) | A/An <a href="/reference/structs/#struct-dhcpoption">DHCP option</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`ipv6_prefixes`](#field-ipv6-prefixes) | String array. | Optional/conditional | Yes | Yes | No |
| [`ipv6_recycle_leases`](#field-ipv6-recycle-leases) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ipv6_remember_expired_client_association`](#field-ipv6-remember-expired-client-association) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ipv6_retry_updates_interval`](#field-ipv6-retry-updates-interval) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`ipv6_txt_record_handling`](#field-ipv6-txt-record-handling) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>IGNORE_CONTENTS</p></li> <li><p>ISC</p></li> <li><p>ISC_TRANSITIONAL</p></li> <li><p>MS</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`ipv6_update_dns_on_lease_renewal`](#field-ipv6-update-dns-on-lease-renewal) | Bool. | Optional/conditional | Yes | Yes | No |
| [`kdc_server`](#field-kdc-server) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`lease_logging_member`](#field-lease-logging-member) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`lease_per_client_settings`](#field-lease-per-client-settings) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>NEVER_RELEASE</p></li> <li><p>ONE_LEASE_PER_CLIENT</p></li> <li><p>RELEASE_MATCHING_ID</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`lease_scavenge_time`](#field-lease-scavenge-time) | Integer. | Optional/conditional | Yes | Yes | No |
| [`log_lease_events`](#field-log-lease-events) | Bool. | Optional/conditional | Yes | Yes | No |
| [`logic_filter_rules`](#field-logic-filter-rules) | A/An <a href="/reference/structs/#struct-logicfilterrule">Logic Filter rule</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`low_water_mark`](#field-low-water-mark) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`low_water_mark_reset`](#field-low-water-mark-reset) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`microsoft_code_page`](#field-microsoft-code-page) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>Arabic (1256)</p></li> <li><p>Arabic (ISO-8859-6)</p></li> <li><p>Baltic (1257)</p></li> <li><p>Baltic (775)</p></li> <li><p>Baltic (ISO-8859-4)</p></li> <li><p>Central Europe (1250)</p></li> <li><p>Cyrillic (1251)</p></li> <li><p>Cyrillic (855)</p></li> <li><p>Cyrillic (ISO-8859-5)</p></li> <li><p>Greek (1253)</p></li> <li><p>Greek (737)</p></li> <li><p>Greek (ISO-8859-7)</p></li> <li><p>Hebrew (1255)</p></li> <li><p>Hebrew (862)</p></li> <li><p>Hebrew (ISO-8859-8)</p></li> <li><p>Japanese Shift-JIS (932)</p></li> <li><p>Korean (949)</p></li> <li><p>Latin 1 (ISO-8859-1)</p></li> <li><p>Latin 2 (ISO-8859-2)</p></li> <li><p>Latin 3 (ISO-8859-3)</p></li> <li><p>Latin 9 (ISO-8859-15)</p></li> <li><p>Latin I (1252)</p></li> <li><p>Latin II (852)</p></li> <li><p>Multilingual Latin I (850)</p></li> <li><p>None</p></li> <li><p>Russian (866)</p></li> <li><p>Simplified Chinese GBK (936)</p></li> <li><p>Thai (874)</p></li> <li><p>Traditional Chinese Big5 (950)</p></li> <li><p>Turkish (1254)</p></li> <li><p>Turkish (857)</p></li> <li><p>Turkish (ISO-8859-9)</p></li> <li><p>US (437)</p></li> <li><p>Vietnam (1258)</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`nextserver`](#field-nextserver) | String. | Optional/conditional | Yes | Yes | No |
| [`option60_match_rules`](#field-option60-match-rules) | A/An <a href="/reference/structs/#struct-option60matchrule">Option 60 Match Rule</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`options`](#field-options) | A/An <a href="/reference/structs/#struct-dhcpoption">DHCP option</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`ping_count`](#field-ping-count) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`ping_timeout`](#field-ping-timeout) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`preferred_lifetime`](#field-preferred-lifetime) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`prefix_length_mode`](#field-prefix-length-mode) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>EXACT</p></li> <li><p>IGNORE</p></li> <li><p>MAXIMUM</p></li> <li><p>MINIMUM</p></li> <li><p>PREFER</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`protocol_hostname_rewrite_policies`](#field-protocol-hostname-rewrite-policies) | A/An <a href="#legacy-link">hostnamerewritepolicy</a> object array.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | Yes | No |
| [`pxe_lease_time`](#field-pxe-lease-time) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`recycle_leases`](#field-recycle-leases) | Bool. | Optional/conditional | Yes | Yes | No |
| [`restart_setting`](#field-restart-setting) | A/An <a href="/reference/structs/#struct-grid-servicerestart">Restart Setting</a> struct. | Optional/conditional | Yes | Yes | No |
| [`retry_ddns_updates`](#field-retry-ddns-updates) | Bool. | Optional/conditional | Yes | Yes | No |
| [`syslog_facility`](#field-syslog-facility) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>DAEMON</p></li> <li><p>LOCAL0</p></li> <li><p>LOCAL1</p></li> <li><p>LOCAL2</p></li> <li><p>LOCAL3</p></li> <li><p>LOCAL4</p></li> <li><p>LOCAL5</p></li> <li><p>LOCAL6</p></li> <li><p>LOCAL7</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`txt_record_handling`](#field-txt-record-handling) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>IGNORE_CONTENTS</p></li> <li><p>ISC</p></li> <li><p>ISC_TRANSITIONAL</p></li> <li><p>MS</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`update_dns_on_lease_renewal`](#field-update-dns-on-lease-renewal) | Bool. | Optional/conditional | Yes | Yes | No |
| [`valid_lifetime`](#field-valid-lifetime) | Unsigned integer. | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-authority">
<span id="authority"></span><span id="grid-dhcpproperties-authority"></span><span id="grid:dhcpproperties.authority"></span>

<h3 id="field-authority"><code>authority</code></h3>

<p>The Grid-level authority flag. This flag specifies whether a
DHCP server is authoritative for a domain.</p>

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



#### authority examples

<div class="field-examples" data-field-example="field-authority">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "authority": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-bootfile">
<span id="bootfile"></span><span id="grid-dhcpproperties-bootfile"></span><span id="grid:dhcpproperties.bootfile"></span>

<h3 id="field-bootfile"><code>bootfile</code></h3>

<p>The name of a file that DHCP clients need to boot. Some DHCP
clients use BOOTP (bootstrap protocol) or include the boot file
name option in their DHCPREQUEST messages.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### bootfile examples

<div class="field-examples" data-field-example="field-bootfile">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "bootfile": "<bootfile>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-bootserver">
<span id="bootserver"></span><span id="grid-dhcpproperties-bootserver"></span><span id="grid:dhcpproperties.bootserver"></span>

<h3 id="field-bootserver"><code>bootserver</code></h3>

<p>The name of the server on which a boot file is stored.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### bootserver examples

<div class="field-examples" data-field-example="field-bootserver">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "bootserver": "<bootserver>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-capture-hostname">
<span id="capture-hostname"></span><span id="grid-dhcpproperties-capture-hostname"></span><span id="grid:dhcpproperties.capture_hostname"></span>

<h3 id="field-capture-hostname"><code>capture_hostname</code></h3>

<p>The Grid-level capture hostname flag. Set this flag to capture
the hostname and lease time when assigning a fixed address.</p>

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



#### capture_hostname examples

<div class="field-examples" data-field-example="field-capture-hostname">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "capture_hostname": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-domainname">
<span id="ddns-domainname"></span><span id="grid-dhcpproperties-ddns-domainname"></span><span id="grid:dhcpproperties.ddns_domainname"></span>

<h3 id="field-ddns-domainname"><code>ddns_domainname</code></h3>

<p>The member DDNS domain name value.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ddns_domainname examples

<div class="field-examples" data-field-example="field-ddns-domainname">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "ddns_domainname": "<ddns_domainname>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-generate-hostname">
<span id="ddns-generate-hostname"></span><span id="grid-dhcpproperties-ddns-generate-hostname"></span><span id="grid:dhcpproperties.ddns_generate_hostname"></span>

<h3 id="field-ddns-generate-hostname"><code>ddns_generate_hostname</code></h3>

<p>Determines if the ability of a DHCP server to generate a host name
and update DNS with this host name when it receives a DHCP REQUEST
message that does not include a host name is enabled or not.</p>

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



#### ddns_generate_hostname examples

<div class="field-examples" data-field-example="field-ddns-generate-hostname">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "ddns_generate_hostname": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-retry-interval">
<span id="ddns-retry-interval"></span><span id="grid-dhcpproperties-ddns-retry-interval"></span><span id="grid:dhcpproperties.ddns_retry_interval"></span>

<h3 id="field-ddns-retry-interval"><code>ddns_retry_interval</code></h3>

<p>Determines the retry interval when the DHCP server makes repeated
attempts to send DDNS updates to a DNS server.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 5 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>5</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ddns_retry_interval examples

<div class="field-examples" data-field-example="field-ddns-retry-interval">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "ddns_retry_interval": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-server-always-updates">
<span id="ddns-server-always-updates"></span><span id="grid-dhcpproperties-ddns-server-always-updates"></span><span id="grid:dhcpproperties.ddns_server_always_updates"></span>

<h3 id="field-ddns-server-always-updates"><code>ddns_server_always_updates</code></h3>

<p>Determines that only the DHCP server is allowed to
update DNS, regardless of the requests from the DHCP clients.</p>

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



#### ddns_server_always_updates examples

<div class="field-examples" data-field-example="field-ddns-server-always-updates">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "ddns_server_always_updates": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-ttl">
<span id="ddns-ttl"></span><span id="grid-dhcpproperties-ddns-ttl"></span><span id="grid:dhcpproperties.ddns_ttl"></span>

<h3 id="field-ddns-ttl"><code>ddns_ttl</code></h3>

<p>The DDNS TTL (Dynamic DNS Time To Live) value specifies
the number of seconds an IP address for the name is cached.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 0 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>0</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ddns_ttl examples

<div class="field-examples" data-field-example="field-ddns-ttl">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "ddns_ttl": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-update-fixed-addresses">
<span id="ddns-update-fixed-addresses"></span><span id="grid-dhcpproperties-ddns-update-fixed-addresses"></span><span id="grid:dhcpproperties.ddns_update_fixed_addresses"></span>

<h3 id="field-ddns-update-fixed-addresses"><code>ddns_update_fixed_addresses</code></h3>

<p>Determines if the Grid DHCP server’s ability to update the A
and PTR records with a fixed address is enabled or not.</p>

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



#### ddns_update_fixed_addresses examples

<div class="field-examples" data-field-example="field-ddns-update-fixed-addresses">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "ddns_update_fixed_addresses": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-use-option81">
<span id="ddns-use-option81"></span><span id="grid-dhcpproperties-ddns-use-option81"></span><span id="grid:dhcpproperties.ddns_use_option81"></span>

<h3 id="field-ddns-use-option81"><code>ddns_use_option81</code></h3>

<p>Determines if support for option 81 is enabled or not.</p>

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



#### ddns_use_option81 examples

<div class="field-examples" data-field-example="field-ddns-use-option81">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "ddns_use_option81": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-deny-bootp">
<span id="deny-bootp"></span><span id="grid-dhcpproperties-deny-bootp"></span><span id="grid:dhcpproperties.deny_bootp"></span>

<h3 id="field-deny-bootp"><code>deny_bootp</code></h3>

<p>Determines if deny BOOTP is enabled or not.</p>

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



#### deny_bootp examples

<div class="field-examples" data-field-example="field-deny-bootp">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "deny_bootp": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disable-all-nac-filters">
<span id="disable-all-nac-filters"></span><span id="grid-dhcpproperties-disable-all-nac-filters"></span><span id="grid:dhcpproperties.disable_all_nac_filters"></span>

<h3 id="field-disable-all-nac-filters"><code>disable_all_nac_filters</code></h3>

<p>If set to True, NAC filters will be disabled on the Infoblox
Grid.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>The disable_all_nac_filters is part of the base object.</p></div>

#### disable_all_nac_filters examples

<div class="field-examples" data-field-example="field-disable-all-nac-filters">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "disable_all_nac_filters": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-update-style">
<span id="dns-update-style"></span><span id="grid-dhcpproperties-dns-update-style"></span><span id="grid:dhcpproperties.dns_update_style"></span>

<h3 id="field-dns-update-style"><code>dns_update_style</code></h3>

<p>The update style for dynamic DNS updates.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>INTERIM</p></li> <li><p>STANDARD</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | INTERIM |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>INTERIM</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### dns_update_style examples

<div class="field-examples" data-field-example="field-dns-update-style">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "dns_update_style": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-email-list">
<span id="email-list"></span><span id="grid-dhcpproperties-email-list"></span><span id="grid:dhcpproperties.email_list"></span>

<h3 id="field-email-list"><code>email_list</code></h3>

<p>The Grid-level email_list value. Specify an e-mail address
to which you want the Infoblox appliance to send e-mail
notifications when the DHCP address usage for the grid crosses
a threshold. You can create a list of several e-mail addresses.</p>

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



#### email_list examples

<div class="field-examples" data-field-example="field-email-list">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "email_list": ["<email_list>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-ddns">
<span id="enable-ddns"></span><span id="grid-dhcpproperties-enable-ddns"></span><span id="grid:dhcpproperties.enable_ddns"></span>

<h3 id="field-enable-ddns"><code>enable_ddns</code></h3>

<p>Determines if the member DHCP server’s ability to send DDNS
updates is enabled or not.</p>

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



#### enable_ddns examples

<div class="field-examples" data-field-example="field-enable-ddns">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "enable_ddns": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-dhcp-thresholds">
<span id="enable-dhcp-thresholds"></span><span id="grid-dhcpproperties-enable-dhcp-thresholds"></span><span id="grid:dhcpproperties.enable_dhcp_thresholds"></span>

<h3 id="field-enable-dhcp-thresholds"><code>enable_dhcp_thresholds</code></h3>

<p>Represents the watermarks above or below which address usage
in a network is unexpected and might warrant your attention.</p>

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



#### enable_dhcp_thresholds examples

<div class="field-examples" data-field-example="field-enable-dhcp-thresholds">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "enable_dhcp_thresholds": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-email-warnings">
<span id="enable-email-warnings"></span><span id="grid-dhcpproperties-enable-email-warnings"></span><span id="grid:dhcpproperties.enable_email_warnings"></span>

<h3 id="field-enable-email-warnings"><code>enable_email_warnings</code></h3>

<p>Determines if e-mail warnings are enabled or disabled. When DHCP
threshold is enabled and DHCP address usage crosses a watermark
threshold, the appliance sends an e-mail notification to
an administrator.</p>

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



#### enable_email_warnings examples

<div class="field-examples" data-field-example="field-enable-email-warnings">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "enable_email_warnings": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-fingerprint">
<span id="enable-fingerprint"></span><span id="grid-dhcpproperties-enable-fingerprint"></span><span id="grid:dhcpproperties.enable_fingerprint"></span>

<h3 id="field-enable-fingerprint"><code>enable_fingerprint</code></h3>

<p>Determines if the fingerprint feature is enabled or not.
If you enable this feature, the server will match a fingerprint for
incoming lease requests.</p>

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



#### enable_fingerprint examples

<div class="field-examples" data-field-example="field-enable-fingerprint">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "enable_fingerprint": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-gss-tsig">
<span id="enable-gss-tsig"></span><span id="grid-dhcpproperties-enable-gss-tsig"></span><span id="grid:dhcpproperties.enable_gss_tsig"></span>

<h3 id="field-enable-gss-tsig"><code>enable_gss_tsig</code></h3>

<p>Determines whether all appliances are enabled to receive GSS-TSIG
authenticated updates from DHCP clients.</p>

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



#### enable_gss_tsig examples

<div class="field-examples" data-field-example="field-enable-gss-tsig">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "enable_gss_tsig": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-hostname-rewrite">
<span id="enable-hostname-rewrite"></span><span id="grid-dhcpproperties-enable-hostname-rewrite"></span><span id="grid:dhcpproperties.enable_hostname_rewrite"></span>

<h3 id="field-enable-hostname-rewrite"><code>enable_hostname_rewrite</code></h3>

<p>Determines if the Grid-level host name rewrite feature
is enabled or not.</p>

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



#### enable_hostname_rewrite examples

<div class="field-examples" data-field-example="field-enable-hostname-rewrite">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "enable_hostname_rewrite": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-leasequery">
<span id="enable-leasequery"></span><span id="grid-dhcpproperties-enable-leasequery"></span><span id="grid:dhcpproperties.enable_leasequery"></span>

<h3 id="field-enable-leasequery"><code>enable_leasequery</code></h3>

<p>Determines if lease query is allowed or not.</p>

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



#### enable_leasequery examples

<div class="field-examples" data-field-example="field-enable-leasequery">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "enable_leasequery": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-roaming-hosts">
<span id="enable-roaming-hosts"></span><span id="grid-dhcpproperties-enable-roaming-hosts"></span><span id="grid:dhcpproperties.enable_roaming_hosts"></span>

<h3 id="field-enable-roaming-hosts"><code>enable_roaming_hosts</code></h3>

<p>Determines if DHCP servers in a Grid support roaming hosts or not.</p>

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



#### enable_roaming_hosts examples

<div class="field-examples" data-field-example="field-enable-roaming-hosts">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "enable_roaming_hosts": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-snmp-warnings">
<span id="enable-snmp-warnings"></span><span id="grid-dhcpproperties-enable-snmp-warnings"></span><span id="grid:dhcpproperties.enable_snmp_warnings"></span>

<h3 id="field-enable-snmp-warnings"><code>enable_snmp_warnings</code></h3>

<p>Determined if the SNMP warnings on Grid-level are enabled or not.
When DHCP threshold is enabled and DHCP address usage crosses a
watermark threshold, the appliance sends an SNMP trap to the trap
receiver that you defined you defined at the Grid member level.</p>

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



#### enable_snmp_warnings examples

<div class="field-examples" data-field-example="field-enable-snmp-warnings">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "enable_snmp_warnings": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-format-log-option-82">
<span id="format-log-option-82"></span><span id="grid-dhcpproperties-format-log-option-82"></span><span id="grid:dhcpproperties.format_log_option_82"></span>

<h3 id="field-format-log-option-82"><code>format_log_option_82</code></h3>

<p>The format option for Option 82 logging.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>HEX</p></li> <li><p>TEXT</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | HEX |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>HEX</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### format_log_option_82 examples

<div class="field-examples" data-field-example="field-format-log-option-82">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "format_log_option_82": "<format_log_option_82>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-grid">
<span id="grid"></span><span id="grid-dhcpproperties-grid"></span><span id="grid:dhcpproperties.grid"></span>

<h3 id="field-grid"><code>grid</code></h3>

<p>Determines the Grid that serves DHCP. This specifies
a group of Infoblox appliances that are connected together to provide
a single point of device administration and service configuration in
a secure, highly available environment.</p>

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

<p>The grid is part of the base object.</p>
<p>The grid cannot be updated.</p>
<p>grid cannot be written.</p></div>

#### grid examples

<div class="field-examples" data-field-example="field-grid">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/grid:dhcpproperties?grid=%3Cgrid%3E
```

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "grid": "<grid>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-gss-tsig-keys">
<span id="gss-tsig-keys"></span><span id="grid-dhcpproperties-gss-tsig-keys"></span><span id="grid:dhcpproperties.gss_tsig_keys"></span>

<h3 id="field-gss-tsig-keys"><code>gss_tsig_keys</code></h3>

<p>The list of GSS-TSIG keys for a Grid DHCP object.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="#legacy-link">kerberoskey</a> object array.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### gss_tsig_keys examples

<div class="field-examples" data-field-example="field-gss-tsig-keys">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "gss_tsig_keys": ["<gss_tsig_keys>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-high-water-mark">
<span id="high-water-mark"></span><span id="grid-dhcpproperties-high-water-mark"></span><span id="grid:dhcpproperties.high_water_mark"></span>

<h3 id="field-high-water-mark"><code>high_water_mark</code></h3>

<p>Determines the high watermark value of a Grid DHCP server.
If the percentage of allocated addresses exceeds this watermark,
the appliance makes a syslog entry and sends an e-mail notification
(if enabled). Specifies the percentage of allocated addresses.
The range is from 1 to 100.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 95 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>95</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### high_water_mark examples

<div class="field-examples" data-field-example="field-high-water-mark">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "high_water_mark": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-high-water-mark-reset">
<span id="high-water-mark-reset"></span><span id="grid-dhcpproperties-high-water-mark-reset"></span><span id="grid:dhcpproperties.high_water_mark_reset"></span>

<h3 id="field-high-water-mark-reset"><code>high_water_mark_reset</code></h3>

<p>Determines the high watermark reset value of a member DHCP server.
If the percentage of allocated addresses drops below this value,
a corresponding SNMP trap is reset. Specifies the percentage of
allocated addresses. The range is from 1 to 100.
The high watermark reset value must be lower than the
high watermark value.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 85 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>85</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### high_water_mark_reset examples

<div class="field-examples" data-field-example="field-high-water-mark-reset">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "high_water_mark_reset": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-hostname-rewrite-policy">
<span id="hostname-rewrite-policy"></span><span id="grid-dhcpproperties-hostname-rewrite-policy"></span><span id="grid:dhcpproperties.hostname_rewrite_policy"></span>

<h3 id="field-hostname-rewrite-policy"><code>hostname_rewrite_policy</code></h3>

<p>The name of the default hostname rewrite policy, which is also
in the protocol_hostname_rewrite_policies array.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | Default |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>Default</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### hostname_rewrite_policy examples

<div class="field-examples" data-field-example="field-hostname-rewrite-policy">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "hostname_rewrite_policy": "<hostname_rewrite_policy>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ignore-dhcp-option-list-request">
<span id="ignore-dhcp-option-list-request"></span><span id="grid-dhcpproperties-ignore-dhcp-option-list-request"></span><span id="grid:dhcpproperties.ignore_dhcp_option_list_request"></span>

<h3 id="field-ignore-dhcp-option-list-request"><code>ignore_dhcp_option_list_request</code></h3>

<p>Determines if the ignore DHCP option list request flag of a
Grid DHCP is enabled or not. If this flag is set to true all
available DHCP options will be returned to the client.</p>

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



#### ignore_dhcp_option_list_request examples

<div class="field-examples" data-field-example="field-ignore-dhcp-option-list-request">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "ignore_dhcp_option_list_request": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ignore-id">
<span id="ignore-id"></span><span id="grid-dhcpproperties-ignore-id"></span><span id="grid:dhcpproperties.ignore_id"></span>

<h3 id="field-ignore-id"><code>ignore_id</code></h3>

<p>Indicates whether the appliance will ignore DHCP client IDs or
MAC addresses. Valid values are “NONE”, “CLIENT”, or “MACADDR”.
The default is “NONE”.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>CLIENT</p></li> <li><p>MACADDR</p></li> <li><p>NONE</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | NONE |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>NONE</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ignore_id examples

<div class="field-examples" data-field-example="field-ignore-id">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "ignore_id": "<ignore_id>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ignore-mac-addresses">
<span id="ignore-mac-addresses"></span><span id="grid-dhcpproperties-ignore-mac-addresses"></span><span id="grid:dhcpproperties.ignore_mac_addresses"></span>

<h3 id="field-ignore-mac-addresses"><code>ignore_mac_addresses</code></h3>

<p>A list of MAC addresses the appliance will ignore.</p>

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



#### ignore_mac_addresses examples

<div class="field-examples" data-field-example="field-ignore-mac-addresses">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "ignore_mac_addresses": ["<ignore_mac_addresses>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-immediate-fa-configuration">
<span id="immediate-fa-configuration"></span><span id="grid-dhcpproperties-immediate-fa-configuration"></span><span id="grid:dhcpproperties.immediate_fa_configuration"></span>

<h3 id="field-immediate-fa-configuration"><code>immediate_fa_configuration</code></h3>

<p>Determines if the fixed address configuration takes effect
immediately without DHCP service restart or not.</p>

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



#### immediate_fa_configuration examples

<div class="field-examples" data-field-example="field-immediate-fa-configuration">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "immediate_fa_configuration": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-capture-hostname">
<span id="ipv6-capture-hostname"></span><span id="grid-dhcpproperties-ipv6-capture-hostname"></span><span id="grid:dhcpproperties.ipv6_capture_hostname"></span>

<h3 id="field-ipv6-capture-hostname"><code>ipv6_capture_hostname</code></h3>

<p>Determines if the IPv6 host name and lease time is captured or not
while assigning a fixed address.</p>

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



#### ipv6_capture_hostname examples

<div class="field-examples" data-field-example="field-ipv6-capture-hostname">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "ipv6_capture_hostname": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-ddns-domainname">
<span id="ipv6-ddns-domainname"></span><span id="grid-dhcpproperties-ipv6-ddns-domainname"></span><span id="grid:dhcpproperties.ipv6_ddns_domainname"></span>

<h3 id="field-ipv6-ddns-domainname"><code>ipv6_ddns_domainname</code></h3>

<p>The Grid-level DDNS domain name value.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ipv6_ddns_domainname examples

<div class="field-examples" data-field-example="field-ipv6-ddns-domainname">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "ipv6_ddns_domainname": "2001:db8::10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-ddns-enable-option-fqdn">
<span id="ipv6-ddns-enable-option-fqdn"></span><span id="grid-dhcpproperties-ipv6-ddns-enable-option-fqdn"></span><span id="grid:dhcpproperties.ipv6_ddns_enable_option_fqdn"></span>

<h3 id="field-ipv6-ddns-enable-option-fqdn"><code>ipv6_ddns_enable_option_fqdn</code></h3>

<p>Controls whether the FQDN option sent by the client is
to be used, or if the server can automatically generate the FQDN.</p>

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



#### ipv6_ddns_enable_option_fqdn examples

<div class="field-examples" data-field-example="field-ipv6-ddns-enable-option-fqdn">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "ipv6_ddns_enable_option_fqdn": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-ddns-server-always-updates">
<span id="ipv6-ddns-server-always-updates"></span><span id="grid-dhcpproperties-ipv6-ddns-server-always-updates"></span><span id="grid:dhcpproperties.ipv6_ddns_server_always_updates"></span>

<h3 id="field-ipv6-ddns-server-always-updates"><code>ipv6_ddns_server_always_updates</code></h3>

<p>Determines if the server always updates DNS or updates
only if requested by the client.</p>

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



#### ipv6_ddns_server_always_updates examples

<div class="field-examples" data-field-example="field-ipv6-ddns-server-always-updates">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "ipv6_ddns_server_always_updates": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-ddns-ttl">
<span id="ipv6-ddns-ttl"></span><span id="grid-dhcpproperties-ipv6-ddns-ttl"></span><span id="grid:dhcpproperties.ipv6_ddns_ttl"></span>

<h3 id="field-ipv6-ddns-ttl"><code>ipv6_ddns_ttl</code></h3>

<p>The Grid-level IPv6 DDNS TTL value.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 0 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>0</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ipv6_ddns_ttl examples

<div class="field-examples" data-field-example="field-ipv6-ddns-ttl">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "ipv6_ddns_ttl": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-default-prefix">
<span id="ipv6-default-prefix"></span><span id="grid-dhcpproperties-ipv6-default-prefix"></span><span id="grid:dhcpproperties.ipv6_default_prefix"></span>

<h3 id="field-ipv6-default-prefix"><code>ipv6_default_prefix</code></h3>

<p>The Grid-level IPv6 default prefix.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ipv6_default_prefix examples

<div class="field-examples" data-field-example="field-ipv6-default-prefix">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "ipv6_default_prefix": "2001:db8::10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-dns-update-style">
<span id="ipv6-dns-update-style"></span><span id="grid-dhcpproperties-ipv6-dns-update-style"></span><span id="grid:dhcpproperties.ipv6_dns_update_style"></span>

<h3 id="field-ipv6-dns-update-style"><code>ipv6_dns_update_style</code></h3>

<p>The update style for dynamic DHCPv6 DNS updates.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>INTERIM</p></li> <li><p>STANDARD</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | INTERIM |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>INTERIM</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ipv6_dns_update_style examples

<div class="field-examples" data-field-example="field-ipv6-dns-update-style">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "ipv6_dns_update_style": "2001:db8::10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-domain-name">
<span id="ipv6-domain-name"></span><span id="grid-dhcpproperties-ipv6-domain-name"></span><span id="grid:dhcpproperties.ipv6_domain_name"></span>

<h3 id="field-ipv6-domain-name"><code>ipv6_domain_name</code></h3>

<p>The IPv6 domain name.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ipv6_domain_name examples

<div class="field-examples" data-field-example="field-ipv6-domain-name">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "ipv6_domain_name": "2001:db8::10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-domain-name-servers">
<span id="ipv6-domain-name-servers"></span><span id="grid-dhcpproperties-ipv6-domain-name-servers"></span><span id="grid:dhcpproperties.ipv6_domain_name_servers"></span>

<h3 id="field-ipv6-domain-name-servers"><code>ipv6_domain_name_servers</code></h3>

<p>The comma separated list of domain name server addresses in
IPv6 address format.</p>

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



#### ipv6_domain_name_servers examples

<div class="field-examples" data-field-example="field-ipv6-domain-name-servers">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "ipv6_domain_name_servers": ["<ipv6_domain_name_servers>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-enable-ddns">
<span id="ipv6-enable-ddns"></span><span id="grid-dhcpproperties-ipv6-enable-ddns"></span><span id="grid:dhcpproperties.ipv6_enable_ddns"></span>

<h3 id="field-ipv6-enable-ddns"><code>ipv6_enable_ddns</code></h3>

<p>Determines if sending DDNS updates by the DHCPv6 server is
enabled or not.</p>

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



#### ipv6_enable_ddns examples

<div class="field-examples" data-field-example="field-ipv6-enable-ddns">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "ipv6_enable_ddns": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-enable-gss-tsig">
<span id="ipv6-enable-gss-tsig"></span><span id="grid-dhcpproperties-ipv6-enable-gss-tsig"></span><span id="grid:dhcpproperties.ipv6_enable_gss_tsig"></span>

<h3 id="field-ipv6-enable-gss-tsig"><code>ipv6_enable_gss_tsig</code></h3>

<p>Determines whether the all appliances are enabled to receive GSS-TSIG
authenticated updates from DHCPv6 clients.</p>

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



#### ipv6_enable_gss_tsig examples

<div class="field-examples" data-field-example="field-ipv6-enable-gss-tsig">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "ipv6_enable_gss_tsig": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-enable-lease-scavenging">
<span id="ipv6-enable-lease-scavenging"></span><span id="grid-dhcpproperties-ipv6-enable-lease-scavenging"></span><span id="grid:dhcpproperties.ipv6_enable_lease_scavenging"></span>

<h3 id="field-ipv6-enable-lease-scavenging"><code>ipv6_enable_lease_scavenging</code></h3>

<p>Indicates whether DHCPv6 lease scavenging is
enabled or disabled.</p>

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



#### ipv6_enable_lease_scavenging examples

<div class="field-examples" data-field-example="field-ipv6-enable-lease-scavenging">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "ipv6_enable_lease_scavenging": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-enable-retry-updates">
<span id="ipv6-enable-retry-updates"></span><span id="grid-dhcpproperties-ipv6-enable-retry-updates"></span><span id="grid:dhcpproperties.ipv6_enable_retry_updates"></span>

<h3 id="field-ipv6-enable-retry-updates"><code>ipv6_enable_retry_updates</code></h3>

<p>Determines if the DHCPv6 server retries failed dynamic DNS
updates or not.</p>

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



#### ipv6_enable_retry_updates examples

<div class="field-examples" data-field-example="field-ipv6-enable-retry-updates">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "ipv6_enable_retry_updates": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-generate-hostname">
<span id="ipv6-generate-hostname"></span><span id="grid-dhcpproperties-ipv6-generate-hostname"></span><span id="grid:dhcpproperties.ipv6_generate_hostname"></span>

<h3 id="field-ipv6-generate-hostname"><code>ipv6_generate_hostname</code></h3>

<p>Determines if the server generates the hostname if it is not
sent by the client.</p>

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



#### ipv6_generate_hostname examples

<div class="field-examples" data-field-example="field-ipv6-generate-hostname">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "ipv6_generate_hostname": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-gss-tsig-keys">
<span id="ipv6-gss-tsig-keys"></span><span id="grid-dhcpproperties-ipv6-gss-tsig-keys"></span><span id="grid:dhcpproperties.ipv6_gss_tsig_keys"></span>

<h3 id="field-ipv6-gss-tsig-keys"><code>ipv6_gss_tsig_keys</code></h3>

<p>The list of GSS-TSIG keys for a Grid DHCPv6 object.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="#legacy-link">kerberoskey</a> object array.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ipv6_gss_tsig_keys examples

<div class="field-examples" data-field-example="field-ipv6-gss-tsig-keys">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "ipv6_gss_tsig_keys": ["<ipv6_gss_tsig_keys>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-kdc-server">
<span id="ipv6-kdc-server"></span><span id="grid-dhcpproperties-ipv6-kdc-server"></span><span id="grid:dhcpproperties.ipv6_kdc_server"></span>

<h3 id="field-ipv6-kdc-server"><code>ipv6_kdc_server</code></h3>

<p>The IPv6 address or FQDN of the Kerberos server for DHCPv6
GSS-TSIG authentication.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ipv6_kdc_server examples

<div class="field-examples" data-field-example="field-ipv6-kdc-server">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "ipv6_kdc_server": "2001:db8::10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-lease-scavenging-time">
<span id="ipv6-lease-scavenging-time"></span><span id="grid-dhcpproperties-ipv6-lease-scavenging-time"></span><span id="grid:dhcpproperties.ipv6_lease_scavenging_time"></span>

<h3 id="field-ipv6-lease-scavenging-time"><code>ipv6_lease_scavenging_time</code></h3>

<p>The Grid-level grace period (in seconds) to keep
an expired lease before it is deleted by the
scavenging process.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 604800 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>604800</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ipv6_lease_scavenging_time examples

<div class="field-examples" data-field-example="field-ipv6-lease-scavenging-time">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "ipv6_lease_scavenging_time": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-microsoft-code-page">
<span id="ipv6-microsoft-code-page"></span><span id="grid-dhcpproperties-ipv6-microsoft-code-page"></span><span id="grid:dhcpproperties.ipv6_microsoft_code_page"></span>

<h3 id="field-ipv6-microsoft-code-page"><code>ipv6_microsoft_code_page</code></h3>

<p>The Grid-level Microsoft client DHCP IPv6 code page value. This
value is the hostname translation code page for Microsoft DHCP
IPv6 clients.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>Arabic (1256)</p></li> <li><p>Arabic (ISO-8859-6)</p></li> <li><p>Baltic (1257)</p></li> <li><p>Baltic (775)</p></li> <li><p>Baltic (ISO-8859-4)</p></li> <li><p>Central Europe (1250)</p></li> <li><p>Cyrillic (1251)</p></li> <li><p>Cyrillic (855)</p></li> <li><p>Cyrillic (ISO-8859-5)</p></li> <li><p>Greek (1253)</p></li> <li><p>Greek (737)</p></li> <li><p>Greek (ISO-8859-7)</p></li> <li><p>Hebrew (1255)</p></li> <li><p>Hebrew (862)</p></li> <li><p>Hebrew (ISO-8859-8)</p></li> <li><p>Japanese Shift-JIS (932)</p></li> <li><p>Korean (949)</p></li> <li><p>Latin 1 (ISO-8859-1)</p></li> <li><p>Latin 2 (ISO-8859-2)</p></li> <li><p>Latin 3 (ISO-8859-3)</p></li> <li><p>Latin 9 (ISO-8859-15)</p></li> <li><p>Latin I (1252)</p></li> <li><p>Latin II (852)</p></li> <li><p>Multilingual Latin I (850)</p></li> <li><p>None</p></li> <li><p>Russian (866)</p></li> <li><p>Simplified Chinese GBK (936)</p></li> <li><p>Thai (874)</p></li> <li><p>Traditional Chinese Big5 (950)</p></li> <li><p>Turkish (1254)</p></li> <li><p>Turkish (857)</p></li> <li><p>Turkish (ISO-8859-9)</p></li> <li><p>US (437)</p></li> <li><p>Vietnam (1258)</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | None |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>None</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ipv6_microsoft_code_page examples

<div class="field-examples" data-field-example="field-ipv6-microsoft-code-page">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "ipv6_microsoft_code_page": "2001:db8::10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-options">
<span id="ipv6-options"></span><span id="grid-dhcpproperties-ipv6-options"></span><span id="grid:dhcpproperties.ipv6_options"></span>

<h3 id="field-ipv6-options"><code>ipv6_options</code></h3>

<p>An array of <a href="/reference/structs/#struct-dhcpoption">DHCP option</a> structs
that lists the DHCPv6 options associated with the object.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-dhcpoption">DHCP option</a> struct array. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ipv6_options examples

<div class="field-examples" data-field-example="field-ipv6-options">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "ipv6_options": ["<ipv6_options>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-prefixes">
<span id="ipv6-prefixes"></span><span id="grid-dhcpproperties-ipv6-prefixes"></span><span id="grid:dhcpproperties.ipv6_prefixes"></span>

<h3 id="field-ipv6-prefixes"><code>ipv6_prefixes</code></h3>

<p>The Grid-level list of IPv6 prefixes.</p>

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



#### ipv6_prefixes examples

<div class="field-examples" data-field-example="field-ipv6-prefixes">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "ipv6_prefixes": ["<ipv6_prefixes>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-recycle-leases">
<span id="ipv6-recycle-leases"></span><span id="grid-dhcpproperties-ipv6-recycle-leases"></span><span id="grid:dhcpproperties.ipv6_recycle_leases"></span>

<h3 id="field-ipv6-recycle-leases"><code>ipv6_recycle_leases</code></h3>

<p>Determines if the IPv6 recycle leases feature is enabled or not.
If the feature is enabled, leases are kept in the Recycle Bin
until one week after expiration. When the feature is disabled,
the leases are irrecoverably deleted.</p>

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



#### ipv6_recycle_leases examples

<div class="field-examples" data-field-example="field-ipv6-recycle-leases">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "ipv6_recycle_leases": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-remember-expired-client-association">
<span id="ipv6-remember-expired-client-association"></span><span id="grid-dhcpproperties-ipv6-remember-expired-client-association"></span><span id="grid:dhcpproperties.ipv6_remember_expired_client_association"></span>

<h3 id="field-ipv6-remember-expired-client-association"><code>ipv6_remember_expired_client_association</code></h3>

<p>Enable binding for expired DHCPv6 leases.</p>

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



#### ipv6_remember_expired_client_association examples

<div class="field-examples" data-field-example="field-ipv6-remember-expired-client-association">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "ipv6_remember_expired_client_association": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-retry-updates-interval">
<span id="ipv6-retry-updates-interval"></span><span id="grid-dhcpproperties-ipv6-retry-updates-interval"></span><span id="grid:dhcpproperties.ipv6_retry_updates_interval"></span>

<h3 id="field-ipv6-retry-updates-interval"><code>ipv6_retry_updates_interval</code></h3>

<p>Determines the retry interval when the member DHCPv6 server
makes repeated attempts to send DDNS updates to a DNS server.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 5 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>5</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ipv6_retry_updates_interval examples

<div class="field-examples" data-field-example="field-ipv6-retry-updates-interval">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "ipv6_retry_updates_interval": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-txt-record-handling">
<span id="ipv6-txt-record-handling"></span><span id="grid-dhcpproperties-ipv6-txt-record-handling"></span><span id="grid:dhcpproperties.ipv6_txt_record_handling"></span>

<h3 id="field-ipv6-txt-record-handling"><code>ipv6_txt_record_handling</code></h3>

<p>The Grid-level TXT record handling value. This value specifies
how DHCPv6 should treat the TXT records when performing DNS updates.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>IGNORE_CONTENTS</p></li> <li><p>ISC</p></li> <li><p>ISC_TRANSITIONAL</p></li> <li><p>MS</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | ISC |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>ISC</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ipv6_txt_record_handling examples

<div class="field-examples" data-field-example="field-ipv6-txt-record-handling">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "ipv6_txt_record_handling": "2001:db8::10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-update-dns-on-lease-renewal">
<span id="ipv6-update-dns-on-lease-renewal"></span><span id="grid-dhcpproperties-ipv6-update-dns-on-lease-renewal"></span><span id="grid:dhcpproperties.ipv6_update_dns_on_lease_renewal"></span>

<h3 id="field-ipv6-update-dns-on-lease-renewal"><code>ipv6_update_dns_on_lease_renewal</code></h3>

<p>Controls whether the DHCPv6 server updates DNS when an IPv6 DHCP
lease is renewed.</p>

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



#### ipv6_update_dns_on_lease_renewal examples

<div class="field-examples" data-field-example="field-ipv6-update-dns-on-lease-renewal">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "ipv6_update_dns_on_lease_renewal": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-kdc-server">
<span id="kdc-server"></span><span id="grid-dhcpproperties-kdc-server"></span><span id="grid:dhcpproperties.kdc_server"></span>

<h3 id="field-kdc-server"><code>kdc_server</code></h3>

<p>The IPv4 address or FQDN of the Kerberos server for DHCPv4
GSS-TSIG authentication.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### kdc_server examples

<div class="field-examples" data-field-example="field-kdc-server">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "kdc_server": "<kdc_server>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-lease-logging-member">
<span id="lease-logging-member"></span><span id="grid-dhcpproperties-lease-logging-member"></span><span id="grid:dhcpproperties.lease_logging_member"></span>

<h3 id="field-lease-logging-member"><code>lease_logging_member</code></h3>

<p>The Grid member on which you want to store the DHCP lease history log.
Infoblox recommends that you dedicate a member other than the master
as a logging member. If possible, use this member solely for storing
the DHCP lease history log. If you do not select a member,
no logging can occur.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### lease_logging_member examples

<div class="field-examples" data-field-example="field-lease-logging-member">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "lease_logging_member": "<lease_logging_member>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-lease-per-client-settings">
<span id="lease-per-client-settings"></span><span id="grid-dhcpproperties-lease-per-client-settings"></span><span id="grid:dhcpproperties.lease_per_client_settings"></span>

<h3 id="field-lease-per-client-settings"><code>lease_per_client_settings</code></h3>

<p>Defines how the appliance releases DHCP leases.
Valid values are “RELEASE_MACHING_ID”, “NEVER_RELEASE”,
or “ONE_LEASE_PER_CLIENT”.
The default is “RELEASE_MATCHING_ID”.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>NEVER_RELEASE</p></li> <li><p>ONE_LEASE_PER_CLIENT</p></li> <li><p>RELEASE_MATCHING_ID</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | RELEASE_MATCHING_ID |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>RELEASE_MATCHING_ID</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### lease_per_client_settings examples

<div class="field-examples" data-field-example="field-lease-per-client-settings">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "lease_per_client_settings": "<lease_per_client_settings>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-lease-scavenge-time">
<span id="lease-scavenge-time"></span><span id="grid-dhcpproperties-lease-scavenge-time"></span><span id="grid:dhcpproperties.lease_scavenge_time"></span>

<h3 id="field-lease-scavenge-time"><code>lease_scavenge_time</code></h3>

<p>Determines the lease scavenging time value. When this field is set,
the appliance permanently deletes the free and backup leases, that
remain in the database beyond a specified period of time.</p>
<p>To disable lease scavenging, set the parameter to -1.
The minimum positive value must be greater than 86400 seconds (1 day).</p>

| Attribute | Value |
|---|---|
| Type | Integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | -1 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>-1</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### lease_scavenge_time examples

<div class="field-examples" data-field-example="field-lease-scavenge-time">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "lease_scavenge_time": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-log-lease-events">
<span id="log-lease-events"></span><span id="grid-dhcpproperties-log-lease-events"></span><span id="grid:dhcpproperties.log_lease_events"></span>

<h3 id="field-log-lease-events"><code>log_lease_events</code></h3>

<p>This value specifies whether the Grid DHCP members log lease events
is enabled or not.</p>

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



#### log_lease_events examples

<div class="field-examples" data-field-example="field-log-lease-events">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "log_lease_events": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-logic-filter-rules">
<span id="logic-filter-rules"></span><span id="grid-dhcpproperties-logic-filter-rules"></span><span id="grid:dhcpproperties.logic_filter_rules"></span>

<h3 id="field-logic-filter-rules"><code>logic_filter_rules</code></h3>

<p>This field contains the logic filters to be applied on the Infoblox
Grid.</p>
<p>This list corresponds to the match rules that are written to the dhcpd
configuration file.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-logicfilterrule">Logic Filter rule</a> struct array. |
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



#### logic_filter_rules examples

<div class="field-examples" data-field-example="field-logic-filter-rules">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "logic_filter_rules": ["<logic_filter_rules>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-low-water-mark">
<span id="low-water-mark"></span><span id="grid-dhcpproperties-low-water-mark"></span><span id="grid:dhcpproperties.low_water_mark"></span>

<h3 id="field-low-water-mark"><code>low_water_mark</code></h3>

<p>Determines the low watermark value. If the percent of allocated
addresses drops below this watermark, the appliance makes a syslog
entry and if enabled, sends an e-mail notification.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 0 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>0</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### low_water_mark examples

<div class="field-examples" data-field-example="field-low-water-mark">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "low_water_mark": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-low-water-mark-reset">
<span id="low-water-mark-reset"></span><span id="grid-dhcpproperties-low-water-mark-reset"></span><span id="grid:dhcpproperties.low_water_mark_reset"></span>

<h3 id="field-low-water-mark-reset"><code>low_water_mark_reset</code></h3>

<p>Determines the low watermark reset value.If the percentage of
allocated addresses exceeds this value, a corresponding SNMP trap
is reset.</p>
<p>A number that specifies the percentage of allocated addresses.
The range is from 1 to 100. The low watermark reset value must be
higher than the low watermark value.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 10 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>10</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### low_water_mark_reset examples

<div class="field-examples" data-field-example="field-low-water-mark-reset">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "low_water_mark_reset": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-microsoft-code-page">
<span id="microsoft-code-page"></span><span id="grid-dhcpproperties-microsoft-code-page"></span><span id="grid:dhcpproperties.microsoft_code_page"></span>

<h3 id="field-microsoft-code-page"><code>microsoft_code_page</code></h3>

<p>The Microsoft client DHCP IPv4 code page value of a Grid.
This value is the hostname translation code page for
Microsoft DHCP IPv4 clients.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>Arabic (1256)</p></li> <li><p>Arabic (ISO-8859-6)</p></li> <li><p>Baltic (1257)</p></li> <li><p>Baltic (775)</p></li> <li><p>Baltic (ISO-8859-4)</p></li> <li><p>Central Europe (1250)</p></li> <li><p>Cyrillic (1251)</p></li> <li><p>Cyrillic (855)</p></li> <li><p>Cyrillic (ISO-8859-5)</p></li> <li><p>Greek (1253)</p></li> <li><p>Greek (737)</p></li> <li><p>Greek (ISO-8859-7)</p></li> <li><p>Hebrew (1255)</p></li> <li><p>Hebrew (862)</p></li> <li><p>Hebrew (ISO-8859-8)</p></li> <li><p>Japanese Shift-JIS (932)</p></li> <li><p>Korean (949)</p></li> <li><p>Latin 1 (ISO-8859-1)</p></li> <li><p>Latin 2 (ISO-8859-2)</p></li> <li><p>Latin 3 (ISO-8859-3)</p></li> <li><p>Latin 9 (ISO-8859-15)</p></li> <li><p>Latin I (1252)</p></li> <li><p>Latin II (852)</p></li> <li><p>Multilingual Latin I (850)</p></li> <li><p>None</p></li> <li><p>Russian (866)</p></li> <li><p>Simplified Chinese GBK (936)</p></li> <li><p>Thai (874)</p></li> <li><p>Traditional Chinese Big5 (950)</p></li> <li><p>Turkish (1254)</p></li> <li><p>Turkish (857)</p></li> <li><p>Turkish (ISO-8859-9)</p></li> <li><p>US (437)</p></li> <li><p>Vietnam (1258)</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | None |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>None</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### microsoft_code_page examples

<div class="field-examples" data-field-example="field-microsoft-code-page">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "microsoft_code_page": "<microsoft_code_page>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-nextserver">
<span id="nextserver"></span><span id="grid-dhcpproperties-nextserver"></span><span id="grid:dhcpproperties.nextserver"></span>

<h3 id="field-nextserver"><code>nextserver</code></h3>

<p>The next server value of a DHCP server. This value is the IP address
or name of the boot file server on which the boot file is stored.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### nextserver examples

<div class="field-examples" data-field-example="field-nextserver">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "nextserver": "<nextserver>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-option60-match-rules">
<span id="option60-match-rules"></span><span id="grid-dhcpproperties-option60-match-rules"></span><span id="grid:dhcpproperties.option60_match_rules"></span>

<h3 id="field-option60-match-rules"><code>option60_match_rules</code></h3>

<p>The list of option 60 match rules.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-option60matchrule">Option 60 Match Rule</a> struct array. |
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



#### option60_match_rules examples

<div class="field-examples" data-field-example="field-option60-match-rules">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "option60_match_rules": ["<option60_match_rules>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-options">
<span id="options"></span><span id="grid-dhcpproperties-options"></span><span id="grid:dhcpproperties.options"></span>

<h3 id="field-options"><code>options</code></h3>

<p>An array of <a href="/reference/structs/#struct-dhcpoption">DHCP option</a> structs
that lists the DHCP options associated with the object.
Note that WAPI does not return special options ‘routers’,
‘domain-name-servers’, ‘domain-name’ and ‘broadcast-address’
with empty values for this object.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-dhcpoption">DHCP option</a> struct array. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>[ { &#39;name&#39;: &#39;dhcp-lease-time&#39;,
&#39;num&#39;: 51,
&#39;value&#39;: &#39;43200&#39;,
&#39;vendor_class&#39;: &#39;DHCP&#39;}]
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### options examples

<div class="field-examples" data-field-example="field-options">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "options": ["<options>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ping-count">
<span id="ping-count"></span><span id="grid-dhcpproperties-ping-count"></span><span id="grid:dhcpproperties.ping_count"></span>

<h3 id="field-ping-count"><code>ping_count</code></h3>

<p>Specifies the number of pings that the Infoblox appliance sends to an
IP address to verify that it is not in use.
Values are range is from 0 to 10, where 0 disables pings.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 1 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>1</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ping_count examples

<div class="field-examples" data-field-example="field-ping-count">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "ping_count": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ping-timeout">
<span id="ping-timeout"></span><span id="grid-dhcpproperties-ping-timeout"></span><span id="grid:dhcpproperties.ping_timeout"></span>

<h3 id="field-ping-timeout"><code>ping_timeout</code></h3>

<p>Indicates the number of milliseconds the appliance waits for a
response to its ping.</p>
<p>Valid values are 100, 500, 1000, 2000, 3000, 4000
and 5000 milliseconds.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 1000 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>1000</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ping_timeout examples

<div class="field-examples" data-field-example="field-ping-timeout">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "ping_timeout": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-preferred-lifetime">
<span id="preferred-lifetime"></span><span id="grid-dhcpproperties-preferred-lifetime"></span><span id="grid:dhcpproperties.preferred_lifetime"></span>

<h3 id="field-preferred-lifetime"><code>preferred_lifetime</code></h3>

<p>The preferred lifetime value.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 27000 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>27000</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### preferred_lifetime examples

<div class="field-examples" data-field-example="field-preferred-lifetime">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "preferred_lifetime": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-prefix-length-mode">
<span id="prefix-length-mode"></span><span id="grid-dhcpproperties-prefix-length-mode"></span><span id="grid:dhcpproperties.prefix_length_mode"></span>

<h3 id="field-prefix-length-mode"><code>prefix_length_mode</code></h3>

<p>The Prefix length mode for DHCPv6.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>EXACT</p></li> <li><p>IGNORE</p></li> <li><p>MAXIMUM</p></li> <li><p>MINIMUM</p></li> <li><p>PREFER</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | EXACT |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>EXACT</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### prefix_length_mode examples

<div class="field-examples" data-field-example="field-prefix-length-mode">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "prefix_length_mode": "<prefix_length_mode>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-protocol-hostname-rewrite-policies">
<span id="protocol-hostname-rewrite-policies"></span><span id="grid-dhcpproperties-protocol-hostname-rewrite-policies"></span><span id="grid:dhcpproperties.protocol_hostname_rewrite_policies"></span>

<h3 id="field-protocol-hostname-rewrite-policies"><code>protocol_hostname_rewrite_policies</code></h3>

<p>The list of hostname rewrite policies.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="#legacy-link">hostnamerewritepolicy</a> object array.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | [{‘name’: ‘Default’, ‘replacement_character’: ‘-’, ‘valid_characters’: ‘a-z0-9_’}] |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>[{‘name’: ‘Default’, ‘replacement_character’: ‘-’, ‘valid_characters’: ‘a-z0-9_’}]</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### protocol_hostname_rewrite_policies examples

<div class="field-examples" data-field-example="field-protocol-hostname-rewrite-policies">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "protocol_hostname_rewrite_policies": ["<protocol_hostname_rewrite_policies>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-pxe-lease-time">
<span id="pxe-lease-time"></span><span id="grid-dhcpproperties-pxe-lease-time"></span><span id="grid:dhcpproperties.pxe_lease_time"></span>

<h3 id="field-pxe-lease-time"><code>pxe_lease_time</code></h3>

<p>Specifies the duration of time it takes a host to connect to a boot
server, such as a TFTP server, and download the file it needs to boot.</p>
<p>A <a href="/reference/glossary/#glossary-uint">32-bit unsigned integer</a> that represents the duration, in seconds, for which
the update is cached. Zero indicates that the update is not cached.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 43200 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>43200</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### pxe_lease_time examples

<div class="field-examples" data-field-example="field-pxe-lease-time">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "pxe_lease_time": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-recycle-leases">
<span id="recycle-leases"></span><span id="grid-dhcpproperties-recycle-leases"></span><span id="grid:dhcpproperties.recycle_leases"></span>

<h3 id="field-recycle-leases"><code>recycle_leases</code></h3>

<p>Determines if the recycle leases feature is enabled or not.
If you enabled this feature, and then delete a DHCP range, the
appliance stores active leases from this range up to one week after
the leases expires.</p>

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



#### recycle_leases examples

<div class="field-examples" data-field-example="field-recycle-leases">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "recycle_leases": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-restart-setting">
<span id="restart-setting"></span><span id="grid-dhcpproperties-restart-setting"></span><span id="grid:dhcpproperties.restart_setting"></span>

<h3 id="field-restart-setting"><code>restart_setting</code></h3>

<p>The restart setting.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-grid-servicerestart">Restart Setting</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>{&#39;delay&#39;: 10, &#39;restart_offline&#39;: True, &#39;timeout&#39;: 60}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### restart_setting examples

<div class="field-examples" data-field-example="field-restart-setting">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "restart_setting": {"value":"<restart_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-retry-ddns-updates">
<span id="retry-ddns-updates"></span><span id="grid-dhcpproperties-retry-ddns-updates"></span><span id="grid:dhcpproperties.retry_ddns_updates"></span>

<h3 id="field-retry-ddns-updates"><code>retry_ddns_updates</code></h3>

<p>Indicates whether the DHCP server makes repeated attempts to send
DDNS updates to a DNS server.</p>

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



#### retry_ddns_updates examples

<div class="field-examples" data-field-example="field-retry-ddns-updates">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "retry_ddns_updates": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-syslog-facility">
<span id="syslog-facility"></span><span id="grid-dhcpproperties-syslog-facility"></span><span id="grid:dhcpproperties.syslog_facility"></span>

<h3 id="field-syslog-facility"><code>syslog_facility</code></h3>

<p>The syslog facility is the location on the syslog server to which you
want to sort the syslog messages.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>DAEMON</p></li> <li><p>LOCAL0</p></li> <li><p>LOCAL1</p></li> <li><p>LOCAL2</p></li> <li><p>LOCAL3</p></li> <li><p>LOCAL4</p></li> <li><p>LOCAL5</p></li> <li><p>LOCAL6</p></li> <li><p>LOCAL7</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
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
  "_ref": "grid:dhcpproperties/<object-reference>",
  "syslog_facility": "<syslog_facility>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-txt-record-handling">
<span id="txt-record-handling"></span><span id="grid-dhcpproperties-txt-record-handling"></span><span id="grid:dhcpproperties.txt_record_handling"></span>

<h3 id="field-txt-record-handling"><code>txt_record_handling</code></h3>

<p>The Grid-level TXT record handling value. This value specifies how
DHCP should treat the TXT records when performing DNS updates.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>IGNORE_CONTENTS</p></li> <li><p>ISC</p></li> <li><p>ISC_TRANSITIONAL</p></li> <li><p>MS</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | ISC |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>ISC</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### txt_record_handling examples

<div class="field-examples" data-field-example="field-txt-record-handling">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "txt_record_handling": "<txt_record_handling>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-update-dns-on-lease-renewal">
<span id="update-dns-on-lease-renewal"></span><span id="grid-dhcpproperties-update-dns-on-lease-renewal"></span><span id="grid:dhcpproperties.update_dns_on_lease_renewal"></span>

<h3 id="field-update-dns-on-lease-renewal"><code>update_dns_on_lease_renewal</code></h3>

<p>Controls whether the DHCP server updates DNS when a DHCP lease
is renewed.</p>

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



#### update_dns_on_lease_renewal examples

<div class="field-examples" data-field-example="field-update-dns-on-lease-renewal">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "update_dns_on_lease_renewal": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-valid-lifetime">
<span id="valid-lifetime"></span><span id="grid-dhcpproperties-valid-lifetime"></span><span id="grid:dhcpproperties.valid_lifetime"></span>

<h3 id="field-valid-lifetime"><code>valid_lifetime</code></h3>

<p>The valid lifetime for the Grid members.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 43200 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>43200</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### valid_lifetime examples

<div class="field-examples" data-field-example="field-valid-lifetime">

Response field example:

```json
{
  "_ref": "grid:dhcpproperties/<object-reference>",
  "valid_lifetime": 10
}
```

</div>

</section>

## Examples

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-267-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-267-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-267-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-267-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-267-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-267-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-267-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-267-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-267-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-267-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-267-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-267-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-267-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-267-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:dhcpproperties?_return_fields=disable_all_nac_filters%2Cgrid&_max_results=25"
```

</div>
<div id="tabs-267-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-267-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:dhcpproperties?_return_fields=disable_all_nac_filters%2Cgrid&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-267-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-267-python-tab" data-language="python">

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
    "grid:dhcpproperties",
    params={"_return_fields": "disable_all_nac_filters,grid", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-267-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-267-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/grid:dhcpproperties?_return_fields=disable_all_nac_filters%2Cgrid&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-267-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-267-go-tab" data-language="go">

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

    object := newWAPIObject("grid:dhcpproperties", []string{"disable_all_nac_filters", "grid"}, nil)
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
<div id="tabs-267-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-267-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/grid:dhcpproperties", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "disable_all_nac_filters,grid"), ("_max_results", "25")])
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
    "_ref": "grid:dhcpproperties/<object-reference>",
    "authority": true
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
<tr class="row-even"><td><p>authority</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>bootfile</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>bootserver</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>capture_hostname</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ddns_domainname</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ddns_generate_hostname</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ddns_retry_interval</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ddns_server_always_updates</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ddns_ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ddns_update_fixed_addresses</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ddns_use_option81</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>deny_bootp</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>disable_all_nac_filters</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns_update_style</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>email_list</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_ddns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_dhcp_thresholds</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_email_warnings</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_fingerprint</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_gss_tsig</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_hostname_rewrite</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_leasequery</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_roaming_hosts</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_snmp_warnings</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>format_log_option_82</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>grid</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>gss_tsig_keys</p></td>
<td><p>[obj]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>high_water_mark</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>high_water_mark_reset</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>hostname_rewrite_policy</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ignore_dhcp_option_list_request</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ignore_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ignore_mac_addresses</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>immediate_fa_configuration</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_capture_hostname</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_ddns_domainname</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_ddns_enable_option_fqdn</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_ddns_server_always_updates</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_ddns_ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_default_prefix</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_dns_update_style</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_domain_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_domain_name_servers</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_enable_ddns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_enable_gss_tsig</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_enable_lease_scavenging</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_enable_retry_updates</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_generate_hostname</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_gss_tsig_keys</p></td>
<td><p>[obj]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_kdc_server</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_lease_scavenging_time</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_microsoft_code_page</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_options</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_prefixes</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_recycle_leases</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_remember_expired_client_association</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_retry_updates_interval</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_txt_record_handling</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_update_dns_on_lease_renewal</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>kdc_server</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>lease_logging_member</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>lease_per_client_settings</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>lease_scavenge_time</p></td>
<td><p>Integer</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>log_lease_events</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>logic_filter_rules</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>low_water_mark</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>low_water_mark_reset</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>microsoft_code_page</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>nextserver</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>option60_match_rules</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>options</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ping_count</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ping_timeout</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>preferred_lifetime</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>prefix_length_mode</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>protocol_hostname_rewrite_policies</p></td>
<td><p>[obj]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>pxe_lease_time</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>recycle_leases</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>restart_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>retry_ddns_updates</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>syslog_facility</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>txt_record_handling</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>update_dns_on_lease_renewal</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>valid_lifetime</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
