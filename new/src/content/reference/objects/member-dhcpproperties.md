---
layout: "layouts/object.njk"
title: "member:dhcpproperties : Member DHCP properties object."
objectName: "member:dhcpproperties"
objectTitle: "Member DHCP properties object"
description: "This object represents a subset of the Infoblox Member DHCP properties."
sourcePath: "objects/member.dhcpproperties.html"
permalink: "/reference/objects/member-dhcpproperties/index.html"
---

<span id="module-member:dhcpproperties"></span><span id="member-dhcpproperties-member-dhcp-properties-object"></span>

## Object reference

<p>References to member:dhcpproperties are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of a Member DHCP properties object reference has the following
components:</p>
<ul>
<li><p>The host name of the Grid Member to which the DHCP properties apply.</p></li>
</ul>
<p>Example: member:dhcpproperties/ZG5zLm5ldHdvcmtfdmlldyQxMTk:member.com</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/member:dhcpproperties` | Collection query. Returns matching objects; request body is not used. |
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
| [`auth_server_group`](#field-auth-server-group) | String. | Optional/conditional | Yes | Yes | No |
| [`authn_captive_portal`](#field-authn-captive-portal) | String. | Optional/conditional | Yes | Yes | No |
| [`authn_captive_portal_authenticated_filter`](#field-authn-captive-portal-authenticated-filter) | String. | Optional/conditional | Yes | Yes | No |
| [`authn_captive_portal_enabled`](#field-authn-captive-portal-enabled) | Bool. | Optional/conditional | Yes | Yes | No |
| [`authn_captive_portal_guest_filter`](#field-authn-captive-portal-guest-filter) | String. | Optional/conditional | Yes | Yes | No |
| [`authn_server_group_enabled`](#field-authn-server-group-enabled) | Bool. | Optional/conditional | Yes | Yes | No |
| [`authority`](#field-authority) | Bool. | Optional/conditional | Yes | Yes | No |
| [`bootfile`](#field-bootfile) | String. | Optional/conditional | Yes | Yes | No |
| [`bootserver`](#field-bootserver) | String. | Optional/conditional | Yes | Yes | No |
| [`ddns_domainname`](#field-ddns-domainname) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`ddns_generate_hostname`](#field-ddns-generate-hostname) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ddns_retry_interval`](#field-ddns-retry-interval) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`ddns_server_always_updates`](#field-ddns-server-always-updates) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ddns_ttl`](#field-ddns-ttl) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`ddns_update_fixed_addresses`](#field-ddns-update-fixed-addresses) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ddns_use_option81`](#field-ddns-use-option81) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ddns_zone_primaries`](#field-ddns-zone-primaries) | A/An <a href="/reference/structs/#struct-dhcpddns">Ddns Zone Primary</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`deny_bootp`](#field-deny-bootp) | Bool. | Optional/conditional | Yes | Yes | No |
| [`dhcp_utilization`](#field-dhcp-utilization) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`dhcp_utilization_status`](#field-dhcp-utilization-status) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>FULL</p></li> <li><p>HIGH</p></li> <li><p>LOW</p></li> <li><p>NORMAL</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | No |
| [`dns_update_style`](#field-dns-update-style) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>INTERIM</p></li> <li><p>STANDARD</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`dynamic_hosts`](#field-dynamic-hosts) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`email_list`](#field-email-list) | String array. | Optional/conditional | Yes | Yes | No |
| [`enable_ddns`](#field-enable-ddns) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_dhcp`](#field-enable-dhcp) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_dhcp_on_ipv6_lan2`](#field-enable-dhcp-on-ipv6-lan2) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_dhcp_on_lan2`](#field-enable-dhcp-on-lan2) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_dhcp_thresholds`](#field-enable-dhcp-thresholds) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_dhcpv6_service`](#field-enable-dhcpv6-service) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_email_warnings`](#field-enable-email-warnings) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_fingerprint`](#field-enable-fingerprint) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_gss_tsig`](#field-enable-gss-tsig) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_hostname_rewrite`](#field-enable-hostname-rewrite) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_leasequery`](#field-enable-leasequery) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_snmp_warnings`](#field-enable-snmp-warnings) | Bool. | Optional/conditional | Yes | Yes | No |
| [`extattrs`](#field-extattrs) | Extensible attributes.</p> <p>This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. | Optional/conditional | Yes | Yes | Yes |
| [`gss_tsig_keys`](#field-gss-tsig-keys) | A/An <a href="#legacy-link">kerberoskey</a> object array.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | Yes | No |
| [`high_water_mark`](#field-high-water-mark) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`high_water_mark_reset`](#field-high-water-mark-reset) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`host_name`](#field-host-name) | String. | Optional/conditional | Yes | No | Yes |
| [`hostname_rewrite_policy`](#field-hostname-rewrite-policy) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`ignore_dhcp_option_list_request`](#field-ignore-dhcp-option-list-request) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ignore_id`](#field-ignore-id) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>CLIENT</p></li> <li><p>MACADDR</p></li> <li><p>NONE</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`ignore_mac_addresses`](#field-ignore-mac-addresses) | String array. | Optional/conditional | Yes | Yes | No |
| [`immediate_fa_configuration`](#field-immediate-fa-configuration) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ipv4addr`](#field-ipv4addr) | String. | Optional/conditional | Yes | No | Yes |
| [`ipv6_ddns_domainname`](#field-ipv6-ddns-domainname) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`ipv6_ddns_enable_option_fqdn`](#field-ipv6-ddns-enable-option-fqdn) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ipv6_ddns_hostname`](#field-ipv6-ddns-hostname) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`ipv6_ddns_server_always_updates`](#field-ipv6-ddns-server-always-updates) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ipv6_ddns_ttl`](#field-ipv6-ddns-ttl) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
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
| [`ipv6_recycle_leases`](#field-ipv6-recycle-leases) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ipv6_remember_expired_client_association`](#field-ipv6-remember-expired-client-association) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ipv6_retry_updates_interval`](#field-ipv6-retry-updates-interval) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`ipv6_server_duid`](#field-ipv6-server-duid) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`ipv6_update_dns_on_lease_renewal`](#field-ipv6-update-dns-on-lease-renewal) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ipv6addr`](#field-ipv6addr) | String. | Optional/conditional | Yes | No | Yes |
| [`kdc_server`](#field-kdc-server) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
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
| [`pxe_lease_time`](#field-pxe-lease-time) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`recycle_leases`](#field-recycle-leases) | Bool. | Optional/conditional | Yes | Yes | No |
| [`retry_ddns_updates`](#field-retry-ddns-updates) | Bool. | Optional/conditional | Yes | Yes | No |
| [`static_hosts`](#field-static-hosts) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`syslog_facility`](#field-syslog-facility) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>DAEMON</p></li> <li><p>LOCAL0</p></li> <li><p>LOCAL1</p></li> <li><p>LOCAL2</p></li> <li><p>LOCAL3</p></li> <li><p>LOCAL4</p></li> <li><p>LOCAL5</p></li> <li><p>LOCAL6</p></li> <li><p>LOCAL7</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`total_hosts`](#field-total-hosts) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`update_dns_on_lease_renewal`](#field-update-dns-on-lease-renewal) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_authority`](#field-use-authority) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_bootfile`](#field-use-bootfile) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_bootserver`](#field-use-bootserver) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ddns_domainname`](#field-use-ddns-domainname) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ddns_generate_hostname`](#field-use-ddns-generate-hostname) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ddns_ttl`](#field-use-ddns-ttl) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ddns_update_fixed_addresses`](#field-use-ddns-update-fixed-addresses) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ddns_use_option81`](#field-use-ddns-use-option81) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_deny_bootp`](#field-use-deny-bootp) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_dns_update_style`](#field-use-dns-update-style) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_email_list`](#field-use-email-list) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_enable_ddns`](#field-use-enable-ddns) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_enable_dhcp_thresholds`](#field-use-enable-dhcp-thresholds) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_enable_fingerprint`](#field-use-enable-fingerprint) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_enable_gss_tsig`](#field-use-enable-gss-tsig) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_enable_hostname_rewrite`](#field-use-enable-hostname-rewrite) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_enable_leasequery`](#field-use-enable-leasequery) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_enable_one_lease_per_client`](#field-use-enable-one-lease-per-client) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_gss_tsig_keys`](#field-use-gss-tsig-keys) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ignore_dhcp_option_list_request`](#field-use-ignore-dhcp-option-list-request) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ignore_id`](#field-use-ignore-id) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_immediate_fa_configuration`](#field-use-immediate-fa-configuration) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ipv6_ddns_domainname`](#field-use-ipv6-ddns-domainname) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ipv6_ddns_enable_option_fqdn`](#field-use-ipv6-ddns-enable-option-fqdn) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ipv6_ddns_hostname`](#field-use-ipv6-ddns-hostname) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ipv6_ddns_ttl`](#field-use-ipv6-ddns-ttl) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ipv6_dns_update_style`](#field-use-ipv6-dns-update-style) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ipv6_domain_name`](#field-use-ipv6-domain-name) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ipv6_domain_name_servers`](#field-use-ipv6-domain-name-servers) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ipv6_enable_ddns`](#field-use-ipv6-enable-ddns) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ipv6_enable_gss_tsig`](#field-use-ipv6-enable-gss-tsig) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ipv6_enable_retry_updates`](#field-use-ipv6-enable-retry-updates) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ipv6_generate_hostname`](#field-use-ipv6-generate-hostname) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ipv6_gss_tsig_keys`](#field-use-ipv6-gss-tsig-keys) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ipv6_lease_scavenging`](#field-use-ipv6-lease-scavenging) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ipv6_microsoft_code_page`](#field-use-ipv6-microsoft-code-page) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ipv6_options`](#field-use-ipv6-options) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ipv6_recycle_leases`](#field-use-ipv6-recycle-leases) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ipv6_update_dns_on_lease_renewal`](#field-use-ipv6-update-dns-on-lease-renewal) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_lease_per_client_settings`](#field-use-lease-per-client-settings) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_lease_scavenge_time`](#field-use-lease-scavenge-time) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_log_lease_events`](#field-use-log-lease-events) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_logic_filter_rules`](#field-use-logic-filter-rules) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_microsoft_code_page`](#field-use-microsoft-code-page) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_nextserver`](#field-use-nextserver) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_options`](#field-use-options) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ping_count`](#field-use-ping-count) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ping_timeout`](#field-use-ping-timeout) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_preferred_lifetime`](#field-use-preferred-lifetime) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_prefix_length_mode`](#field-use-prefix-length-mode) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_pxe_lease_time`](#field-use-pxe-lease-time) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_recycle_leases`](#field-use-recycle-leases) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_retry_ddns_updates`](#field-use-retry-ddns-updates) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_syslog_facility`](#field-use-syslog-facility) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_update_dns_on_lease_renewal`](#field-use-update-dns-on-lease-renewal) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_valid_lifetime`](#field-use-valid-lifetime) | Bool. | Optional/conditional | Yes | Yes | No |
| [`valid_lifetime`](#field-valid-lifetime) | Unsigned integer. | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-auth-server-group">
<span id="auth-server-group"></span><span id="member-dhcpproperties-auth-server-group"></span><span id="member:dhcpproperties.auth_server_group"></span>

<h3 id="field-auth-server-group"><code>auth_server_group</code></h3>

<p>The Authentication Server Group object associated with
this member.</p>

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



#### auth_server_group examples

<div class="field-examples" data-field-example="field-auth-server-group">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "auth_server_group": "<auth_server_group>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-authn-captive-portal">
<span id="authn-captive-portal"></span><span id="member-dhcpproperties-authn-captive-portal"></span><span id="member:dhcpproperties.authn_captive_portal"></span>

<h3 id="field-authn-captive-portal"><code>authn_captive_portal</code></h3>

<p>The captive portal responsible for authenticating this DHCP
member.</p>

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



#### authn_captive_portal examples

<div class="field-examples" data-field-example="field-authn-captive-portal">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "authn_captive_portal": "<authn_captive_portal>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-authn-captive-portal-authenticated-filter">
<span id="authn-captive-portal-authenticated-filter"></span><span id="member-dhcpproperties-authn-captive-portal-authenticated-filter"></span><span id="member:dhcpproperties.authn_captive_portal_authenticated_filter"></span>

<h3 id="field-authn-captive-portal-authenticated-filter"><code>authn_captive_portal_authenticated_filter</code></h3>

<p>The MAC filter representing the authenticated range.</p>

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



#### authn_captive_portal_authenticated_filter examples

<div class="field-examples" data-field-example="field-authn-captive-portal-authenticated-filter">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "authn_captive_portal_authenticated_filter": "<authn_captive_portal_authenticated_filter>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-authn-captive-portal-enabled">
<span id="authn-captive-portal-enabled"></span><span id="member-dhcpproperties-authn-captive-portal-enabled"></span><span id="member:dhcpproperties.authn_captive_portal_enabled"></span>

<h3 id="field-authn-captive-portal-enabled"><code>authn_captive_portal_enabled</code></h3>

<p>The flag that controls if this DHCP member is enabled
for captive portal authentication.</p>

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



#### authn_captive_portal_enabled examples

<div class="field-examples" data-field-example="field-authn-captive-portal-enabled">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "authn_captive_portal_enabled": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-authn-captive-portal-guest-filter">
<span id="authn-captive-portal-guest-filter"></span><span id="member-dhcpproperties-authn-captive-portal-guest-filter"></span><span id="member:dhcpproperties.authn_captive_portal_guest_filter"></span>

<h3 id="field-authn-captive-portal-guest-filter"><code>authn_captive_portal_guest_filter</code></h3>

<p>The MAC filter representing the guest range.</p>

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



#### authn_captive_portal_guest_filter examples

<div class="field-examples" data-field-example="field-authn-captive-portal-guest-filter">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "authn_captive_portal_guest_filter": "<authn_captive_portal_guest_filter>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-authn-server-group-enabled">
<span id="authn-server-group-enabled"></span><span id="member-dhcpproperties-authn-server-group-enabled"></span><span id="member:dhcpproperties.authn_server_group_enabled"></span>

<h3 id="field-authn-server-group-enabled"><code>authn_server_group_enabled</code></h3>

<p>The flag that controls if this DHCP member can send
authentication requests to an authentication
server group.</p>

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



#### authn_server_group_enabled examples

<div class="field-examples" data-field-example="field-authn-server-group-enabled">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "authn_server_group_enabled": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-authority">
<span id="authority"></span><span id="member-dhcpproperties-authority"></span><span id="member:dhcpproperties.authority"></span>

<h3 id="field-authority"><code>authority</code></h3>

<p>The authority flag of a Grid member. This flag specifies if a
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

<div class="field-notes"><strong>Additional notes:</strong>

<p>authority is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-authority">use_authority</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### authority examples

<div class="field-examples" data-field-example="field-authority">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "authority": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-bootfile">
<span id="bootfile"></span><span id="member-dhcpproperties-bootfile"></span><span id="member:dhcpproperties.bootfile"></span>

<h3 id="field-bootfile"><code>bootfile</code></h3>

<p>The name of a file that DHCP clients need to boot.
This setting overrides the Grid level setting.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>bootfile is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-bootfile">use_bootfile</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### bootfile examples

<div class="field-examples" data-field-example="field-bootfile">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "bootfile": "<bootfile>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-bootserver">
<span id="bootserver"></span><span id="member-dhcpproperties-bootserver"></span><span id="member:dhcpproperties.bootserver"></span>

<h3 id="field-bootserver"><code>bootserver</code></h3>

<p>The name of the server on which a boot file is stored.
This setting overrides the Grid level setting.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>bootserver is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-bootserver">use_bootserver</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### bootserver examples

<div class="field-examples" data-field-example="field-bootserver">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "bootserver": "<bootserver>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-domainname">
<span id="ddns-domainname"></span><span id="member-dhcpproperties-ddns-domainname"></span><span id="member:dhcpproperties.ddns_domainname"></span>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>ddns_domainname is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-ddns-domainname">use_ddns_domainname</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ddns_domainname examples

<div class="field-examples" data-field-example="field-ddns-domainname">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "ddns_domainname": "<ddns_domainname>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-generate-hostname">
<span id="ddns-generate-hostname"></span><span id="member-dhcpproperties-ddns-generate-hostname"></span><span id="member:dhcpproperties.ddns_generate_hostname"></span>

<h3 id="field-ddns-generate-hostname"><code>ddns_generate_hostname</code></h3>

<p>Determines the ability of a member
DHCP server to generate a host name and update DNS with
this host name when it receives a DHCP REQUEST message
that does not include a host name.</p>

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

<p>ddns_generate_hostname is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-ddns-generate-hostname">use_ddns_generate_hostname</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ddns_generate_hostname examples

<div class="field-examples" data-field-example="field-ddns-generate-hostname">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "ddns_generate_hostname": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-retry-interval">
<span id="ddns-retry-interval"></span><span id="member-dhcpproperties-ddns-retry-interval"></span><span id="member:dhcpproperties.ddns_retry_interval"></span>

<h3 id="field-ddns-retry-interval"><code>ddns_retry_interval</code></h3>

<p>Determines the retry interval when the member DHCP server makes
repeated attempts to send DDNS updates to a DNS server.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>ddns_retry_interval is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-retry-ddns-updates">use_retry_ddns_updates</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ddns_retry_interval examples

<div class="field-examples" data-field-example="field-ddns-retry-interval">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "ddns_retry_interval": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-server-always-updates">
<span id="ddns-server-always-updates"></span><span id="member-dhcpproperties-ddns-server-always-updates"></span><span id="member:dhcpproperties.ddns_server_always_updates"></span>

<h3 id="field-ddns-server-always-updates"><code>ddns_server_always_updates</code></h3>

<p>Determines that only the DHCP server is allowed to
update DNS, regardless of the requests from the DHCP clients.
This setting overrides the Grid level setting.</p>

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
  "_ref": "member:dhcpproperties/<object-reference>",
  "ddns_server_always_updates": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-ttl">
<span id="ddns-ttl"></span><span id="member-dhcpproperties-ddns-ttl"></span><span id="member:dhcpproperties.ddns_ttl"></span>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>ddns_ttl is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-ddns-ttl">use_ddns_ttl</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ddns_ttl examples

<div class="field-examples" data-field-example="field-ddns-ttl">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "ddns_ttl": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-update-fixed-addresses">
<span id="ddns-update-fixed-addresses"></span><span id="member-dhcpproperties-ddns-update-fixed-addresses"></span><span id="member:dhcpproperties.ddns_update_fixed_addresses"></span>

<h3 id="field-ddns-update-fixed-addresses"><code>ddns_update_fixed_addresses</code></h3>

<p>Determines if the member DHCP server’s ability to update the
A and PTR records with a fixed address is enabled or not.</p>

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

<p>ddns_update_fixed_addresses is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-ddns-update-fixed-addresses">use_ddns_update_fixed_addresses</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ddns_update_fixed_addresses examples

<div class="field-examples" data-field-example="field-ddns-update-fixed-addresses">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "ddns_update_fixed_addresses": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-use-option81">
<span id="ddns-use-option81"></span><span id="member-dhcpproperties-ddns-use-option81"></span><span id="member:dhcpproperties.ddns_use_option81"></span>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>ddns_use_option81 is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-ddns-use-option81">use_ddns_use_option81</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ddns_use_option81 examples

<div class="field-examples" data-field-example="field-ddns-use-option81">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "ddns_use_option81": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-zone-primaries">
<span id="ddns-zone-primaries"></span><span id="member-dhcpproperties-ddns-zone-primaries"></span><span id="member:dhcpproperties.ddns_zone_primaries"></span>

<h3 id="field-ddns-zone-primaries"><code>ddns_zone_primaries</code></h3>

<p>An ordered list of zone primaries that will
receive DDNS updates.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-dhcpddns">Ddns Zone Primary</a> struct array. |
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



#### ddns_zone_primaries examples

<div class="field-examples" data-field-example="field-ddns-zone-primaries">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "ddns_zone_primaries": ["<ddns_zone_primaries>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-deny-bootp">
<span id="deny-bootp"></span><span id="member-dhcpproperties-deny-bootp"></span><span id="member:dhcpproperties.deny_bootp"></span>

<h3 id="field-deny-bootp"><code>deny_bootp</code></h3>

<p>Determines if a BOOTP server denies BOOTP request or not.
This setting overrides the Grid level setting.</p>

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

<p>deny_bootp is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-deny-bootp">use_deny_bootp</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### deny_bootp examples

<div class="field-examples" data-field-example="field-deny-bootp">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "deny_bootp": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dhcp-utilization">
<span id="dhcp-utilization"></span><span id="member-dhcpproperties-dhcp-utilization"></span><span id="member:dhcpproperties.dhcp_utilization"></span>

<h3 id="field-dhcp-utilization"><code>dhcp_utilization</code></h3>

<p>The percentage of the total DHCP utilization of DHCP objects belonging
to the Grid Member multiplied by 1000. This is the percentage of the
total number of available IP addresses from all the DHCP objects
belonging to the Grid Member versus the total number of all IP
addresses in all of the DHCP objects on the Grid Member.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The dhcp_utilization cannot be updated.</p>
<p>dhcp_utilization cannot be written.</p></div>

#### dhcp_utilization examples

<div class="field-examples" data-field-example="field-dhcp-utilization">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "dhcp_utilization": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dhcp-utilization-status">
<span id="dhcp-utilization-status"></span><span id="member-dhcpproperties-dhcp-utilization-status"></span><span id="member:dhcpproperties.dhcp_utilization_status"></span>

<h3 id="field-dhcp-utilization-status"><code>dhcp_utilization_status</code></h3>

<p>A string describing the utilization level of
DHCP objects that belong to the Grid Member.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>FULL</p></li> <li><p>HIGH</p></li> <li><p>LOW</p></li> <li><p>NORMAL</p></li> </ul> </dd> </dl> |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The dhcp_utilization_status cannot be updated.</p>
<p>dhcp_utilization_status cannot be written.</p></div>

#### dhcp_utilization_status examples

<div class="field-examples" data-field-example="field-dhcp-utilization-status">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "dhcp_utilization_status": "<dhcp_utilization_status>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-update-style">
<span id="dns-update-style"></span><span id="member-dhcpproperties-dns-update-style"></span><span id="member:dhcpproperties.dns_update_style"></span>

<h3 id="field-dns-update-style"><code>dns_update_style</code></h3>

<p>The update style for dynamic DNS updates.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>INTERIM</p></li> <li><p>STANDARD</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | The default value is determined bythe Grid DHCP properties |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>The default value is determined bythe Grid DHCP properties</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>dns_update_style is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-dns-update-style">use_dns_update_style</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### dns_update_style examples

<div class="field-examples" data-field-example="field-dns-update-style">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "dns_update_style": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dynamic-hosts">
<span id="dynamic-hosts"></span><span id="member-dhcpproperties-dynamic-hosts"></span><span id="member:dhcpproperties.dynamic_hosts"></span>

<h3 id="field-dynamic-hosts"><code>dynamic_hosts</code></h3>

<p>The total number of DHCP leases issued for the DHCP objects on the
Grid Member.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The dynamic_hosts cannot be updated.</p>
<p>dynamic_hosts cannot be written.</p></div>

#### dynamic_hosts examples

<div class="field-examples" data-field-example="field-dynamic-hosts">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "dynamic_hosts": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-email-list">
<span id="email-list"></span><span id="member-dhcpproperties-email-list"></span><span id="member:dhcpproperties.email_list"></span>

<h3 id="field-email-list"><code>email_list</code></h3>

<p>The email_list value of a member DHCP server.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>email_list is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-email-list">use_email_list</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### email_list examples

<div class="field-examples" data-field-example="field-email-list">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "email_list": ["<email_list>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-ddns">
<span id="enable-ddns"></span><span id="member-dhcpproperties-enable-ddns"></span><span id="member:dhcpproperties.enable_ddns"></span>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>enable_ddns is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-enable-ddns">use_enable_ddns</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### enable_ddns examples

<div class="field-examples" data-field-example="field-enable-ddns">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "enable_ddns": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-dhcp">
<span id="enable-dhcp"></span><span id="member-dhcpproperties-enable-dhcp"></span><span id="member:dhcpproperties.enable_dhcp"></span>

<h3 id="field-enable-dhcp"><code>enable_dhcp</code></h3>

<p>Determines if the DHCP service of a member is enabled or not.</p>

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



#### enable_dhcp examples

<div class="field-examples" data-field-example="field-enable-dhcp">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "enable_dhcp": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-dhcp-on-ipv6-lan2">
<span id="enable-dhcp-on-ipv6-lan2"></span><span id="member-dhcpproperties-enable-dhcp-on-ipv6-lan2"></span><span id="member:dhcpproperties.enable_dhcp_on_ipv6_lan2"></span>

<h3 id="field-enable-dhcp-on-ipv6-lan2"><code>enable_dhcp_on_ipv6_lan2</code></h3>

<p>Determines if the DHCP service
on the IPv6 LAN2 interface is enabled or not.</p>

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



#### enable_dhcp_on_ipv6_lan2 examples

<div class="field-examples" data-field-example="field-enable-dhcp-on-ipv6-lan2">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "enable_dhcp_on_ipv6_lan2": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-dhcp-on-lan2">
<span id="enable-dhcp-on-lan2"></span><span id="member-dhcpproperties-enable-dhcp-on-lan2"></span><span id="member:dhcpproperties.enable_dhcp_on_lan2"></span>

<h3 id="field-enable-dhcp-on-lan2"><code>enable_dhcp_on_lan2</code></h3>

<p>Determines if the DHCP service
on the LAN2 interface is enabled or not.</p>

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



#### enable_dhcp_on_lan2 examples

<div class="field-examples" data-field-example="field-enable-dhcp-on-lan2">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "enable_dhcp_on_lan2": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-dhcp-thresholds">
<span id="enable-dhcp-thresholds"></span><span id="member-dhcpproperties-enable-dhcp-thresholds"></span><span id="member:dhcpproperties.enable_dhcp_thresholds"></span>

<h3 id="field-enable-dhcp-thresholds"><code>enable_dhcp_thresholds</code></h3>

<p>Represents the watermarks above or below which address usage
in a network is unexpected and might warrant your attention.
This setting overrides the Grid level setting.</p>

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

<p>enable_dhcp_thresholds is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-enable-dhcp-thresholds">use_enable_dhcp_thresholds</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### enable_dhcp_thresholds examples

<div class="field-examples" data-field-example="field-enable-dhcp-thresholds">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "enable_dhcp_thresholds": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-dhcpv6-service">
<span id="enable-dhcpv6-service"></span><span id="member-dhcpproperties-enable-dhcpv6-service"></span><span id="member:dhcpproperties.enable_dhcpv6_service"></span>

<h3 id="field-enable-dhcpv6-service"><code>enable_dhcpv6_service</code></h3>

<p>Determines if DHCPv6 service for the member is enabled or not.</p>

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



#### enable_dhcpv6_service examples

<div class="field-examples" data-field-example="field-enable-dhcpv6-service">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "enable_dhcpv6_service": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-email-warnings">
<span id="enable-email-warnings"></span><span id="member-dhcpproperties-enable-email-warnings"></span><span id="member:dhcpproperties.enable_email_warnings"></span>

<h3 id="field-enable-email-warnings"><code>enable_email_warnings</code></h3>

<p>Determines if e-mail warnings are enabled or disabled.
When DHCP threshold is enabled and DHCP address usage crosses
a watermark threshold, the appliance sends an
e-mail notification to an administrator.</p>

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
  "_ref": "member:dhcpproperties/<object-reference>",
  "enable_email_warnings": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-fingerprint">
<span id="enable-fingerprint"></span><span id="member-dhcpproperties-enable-fingerprint"></span><span id="member:dhcpproperties.enable_fingerprint"></span>

<h3 id="field-enable-fingerprint"><code>enable_fingerprint</code></h3>

<p>Determines if fingerprint feature is enabled on this
member. If you enable this feature, the server will match a
fingerprint for incoming lease requests.</p>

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

<p>enable_fingerprint is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-enable-fingerprint">use_enable_fingerprint</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### enable_fingerprint examples

<div class="field-examples" data-field-example="field-enable-fingerprint">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "enable_fingerprint": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-gss-tsig">
<span id="enable-gss-tsig"></span><span id="member-dhcpproperties-enable-gss-tsig"></span><span id="member:dhcpproperties.enable_gss_tsig"></span>

<h3 id="field-enable-gss-tsig"><code>enable_gss_tsig</code></h3>

<p>Determines whether the appliance is enabled to receive GSS-TSIG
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

<div class="field-notes"><strong>Additional notes:</strong>

<p>enable_gss_tsig is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-enable-gss-tsig">use_enable_gss_tsig</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### enable_gss_tsig examples

<div class="field-examples" data-field-example="field-enable-gss-tsig">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "enable_gss_tsig": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-hostname-rewrite">
<span id="enable-hostname-rewrite"></span><span id="member-dhcpproperties-enable-hostname-rewrite"></span><span id="member:dhcpproperties.enable_hostname_rewrite"></span>

<h3 id="field-enable-hostname-rewrite"><code>enable_hostname_rewrite</code></h3>

<p>Determines if the Grid member’s host name rewrite feature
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

<div class="field-notes"><strong>Additional notes:</strong>

<p>enable_hostname_rewrite is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-enable-hostname-rewrite">use_enable_hostname_rewrite</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### enable_hostname_rewrite examples

<div class="field-examples" data-field-example="field-enable-hostname-rewrite">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "enable_hostname_rewrite": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-leasequery">
<span id="enable-leasequery"></span><span id="member-dhcpproperties-enable-leasequery"></span><span id="member:dhcpproperties.enable_leasequery"></span>

<h3 id="field-enable-leasequery"><code>enable_leasequery</code></h3>

<p>Determines if lease query is allowed or not. This setting overrides
the Grid-level setting.</p>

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

<p>enable_leasequery is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-enable-leasequery">use_enable_leasequery</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### enable_leasequery examples

<div class="field-examples" data-field-example="field-enable-leasequery">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "enable_leasequery": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-snmp-warnings">
<span id="enable-snmp-warnings"></span><span id="member-dhcpproperties-enable-snmp-warnings"></span><span id="member:dhcpproperties.enable_snmp_warnings"></span>

<h3 id="field-enable-snmp-warnings"><code>enable_snmp_warnings</code></h3>

<p>Determines if SNMP warnings are enabled or disabled
on this DHCP member. When DHCP threshold is enabled
and DHCP address usage crosses a watermark threshold,
the appliance sends an SNMP trap to the trap receiver
that was defined for the Grid member level.</p>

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
  "_ref": "member:dhcpproperties/<object-reference>",
  "enable_snmp_warnings": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-extattrs">
<span id="extattrs"></span><span id="member-dhcpproperties-extattrs"></span><span id="member:dhcpproperties.extattrs"></span>

<h3 id="field-extattrs"><code>extattrs</code></h3>

<p>Extensible attributes associated with the object.</p>
<p>For valid values for extensible attributes,
see <a href="/reference/extensible-attribute-reference/#extattrs-values">the following information</a>.</p>

| Attribute | Value |
|---|---|
| Type | Extensible attributes.</p> <p>This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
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
GET https://<host>/wapi/v2.13.7/member:dhcpproperties?extattrs=%3Cextattrs%3E
```

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "extattrs": "<extattrs>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-gss-tsig-keys">
<span id="gss-tsig-keys"></span><span id="member-dhcpproperties-gss-tsig-keys"></span><span id="member:dhcpproperties.gss_tsig_keys"></span>

<h3 id="field-gss-tsig-keys"><code>gss_tsig_keys</code></h3>

<p>The list of GSS-TSIG keys for a member DHCP object.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>gss_tsig_keys is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-gss-tsig-keys">use_gss_tsig_keys</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### gss_tsig_keys examples

<div class="field-examples" data-field-example="field-gss-tsig-keys">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "gss_tsig_keys": ["<gss_tsig_keys>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-high-water-mark">
<span id="high-water-mark"></span><span id="member-dhcpproperties-high-water-mark"></span><span id="member:dhcpproperties.high_water_mark"></span>

<h3 id="field-high-water-mark"><code>high_water_mark</code></h3>

<p>Determines the high watermark value of a member DHCP server.
If the percentage of allocated addresses exceeds this
watermark, the appliance makes a syslog entry and sends an
e-mail notification (if enabled).</p>
<p>Specifies the percentage of allocated addresses.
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

<div class="field-notes"><strong>Additional notes:</strong>

<p>high_water_mark is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-enable-dhcp-thresholds">use_enable_dhcp_thresholds</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### high_water_mark examples

<div class="field-examples" data-field-example="field-high-water-mark">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "high_water_mark": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-high-water-mark-reset">
<span id="high-water-mark-reset"></span><span id="member-dhcpproperties-high-water-mark-reset"></span><span id="member:dhcpproperties.high_water_mark_reset"></span>

<h3 id="field-high-water-mark-reset"><code>high_water_mark_reset</code></h3>

<p>Determines the high watermark reset value of a member
DHCP server. If the percentage of allocated addresses drops
below this value, a corresponding SNMP trap is reset.</p>
<p>Specifies the percentage of allocated addresses. The range
is from 1 to 100. The high watermark reset value must be
lower than the high watermark value.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>high_water_mark_reset is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-enable-dhcp-thresholds">use_enable_dhcp_thresholds</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### high_water_mark_reset examples

<div class="field-examples" data-field-example="field-high-water-mark-reset">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "high_water_mark_reset": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-host-name">
<span id="host-name"></span><span id="member-dhcpproperties-host-name"></span><span id="member:dhcpproperties.host_name"></span>

<h3 id="field-host-name"><code>host_name</code></h3>

<p>Host name of the Grid member.</p>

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
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The host_name is part of the base object.</p>
<p>The host_name cannot be updated.</p>
<p>host_name cannot be written.</p></div>

#### host_name examples

<div class="field-examples" data-field-example="field-host-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/member:dhcpproperties?host_name=%3Chost_name%3E
```

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "host_name": "<host_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-hostname-rewrite-policy">
<span id="hostname-rewrite-policy"></span><span id="member-dhcpproperties-hostname-rewrite-policy"></span><span id="member:dhcpproperties.hostname_rewrite_policy"></span>

<h3 id="field-hostname-rewrite-policy"><code>hostname_rewrite_policy</code></h3>

<p>The hostname rewrite policy that is in the
protocol hostname rewrite policies array of the Grid DHCP
object. This attribute is mandatory if enable_hostname_rewrite
is “true”.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>hostname_rewrite_policy is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-enable-hostname-rewrite">use_enable_hostname_rewrite</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### hostname_rewrite_policy examples

<div class="field-examples" data-field-example="field-hostname-rewrite-policy">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "hostname_rewrite_policy": "<hostname_rewrite_policy>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ignore-dhcp-option-list-request">
<span id="ignore-dhcp-option-list-request"></span><span id="member-dhcpproperties-ignore-dhcp-option-list-request"></span><span id="member:dhcpproperties.ignore_dhcp_option_list_request"></span>

<h3 id="field-ignore-dhcp-option-list-request"><code>ignore_dhcp_option_list_request</code></h3>

<p>Determines if the ignore DHCP option list
request flag of a Grid member DHCP is enabled or not.
If this flag is set to true all available DHCP options will
be returned to the client.</p>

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

<p>ignore_dhcp_option_list_request is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-ignore-dhcp-option-list-request">use_ignore_dhcp_option_list_request</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ignore_dhcp_option_list_request examples

<div class="field-examples" data-field-example="field-ignore-dhcp-option-list-request">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "ignore_dhcp_option_list_request": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ignore-id">
<span id="ignore-id"></span><span id="member-dhcpproperties-ignore-id"></span><span id="member:dhcpproperties.ignore_id"></span>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>ignore_id is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-ignore-id">use_ignore_id</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ignore_id examples

<div class="field-examples" data-field-example="field-ignore-id">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "ignore_id": "<ignore_id>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ignore-mac-addresses">
<span id="ignore-mac-addresses"></span><span id="member-dhcpproperties-ignore-mac-addresses"></span><span id="member:dhcpproperties.ignore_mac_addresses"></span>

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
  "_ref": "member:dhcpproperties/<object-reference>",
  "ignore_mac_addresses": ["<ignore_mac_addresses>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-immediate-fa-configuration">
<span id="immediate-fa-configuration"></span><span id="member-dhcpproperties-immediate-fa-configuration"></span><span id="member:dhcpproperties.immediate_fa_configuration"></span>

<h3 id="field-immediate-fa-configuration"><code>immediate_fa_configuration</code></h3>

<p>Determines if the Immediate Fixed address
configuration apply feature for the DHCP member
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

<div class="field-notes"><strong>Additional notes:</strong>

<p>immediate_fa_configuration is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-immediate-fa-configuration">use_immediate_fa_configuration</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### immediate_fa_configuration examples

<div class="field-examples" data-field-example="field-immediate-fa-configuration">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "immediate_fa_configuration": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv4addr">
<span id="ipv4addr"></span><span id="member-dhcpproperties-ipv4addr"></span><span id="member:dhcpproperties.ipv4addr"></span>

<h3 id="field-ipv4addr"><code>ipv4addr</code></h3>

<p>The <a href="/reference/glossary/#glossary-ipv4addr">IPv4 Address</a> of the Grid member.</p>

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
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The ipv4addr is part of the base object.</p>
<p>The ipv4addr cannot be updated.</p>
<p>ipv4addr cannot be written.</p></div>

#### ipv4addr examples

<div class="field-examples" data-field-example="field-ipv4addr">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/member:dhcpproperties?ipv4addr=%3Cipv4addr%3E
```

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "ipv4addr": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-ddns-domainname">
<span id="ipv6-ddns-domainname"></span><span id="member-dhcpproperties-ipv6-ddns-domainname"></span><span id="member:dhcpproperties.ipv6_ddns_domainname"></span>

<h3 id="field-ipv6-ddns-domainname"><code>ipv6_ddns_domainname</code></h3>

<p>The member DDNS IPv6 domain name value.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>ipv6_ddns_domainname is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-ipv6-ddns-domainname">use_ipv6_ddns_domainname</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ipv6_ddns_domainname examples

<div class="field-examples" data-field-example="field-ipv6-ddns-domainname">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "ipv6_ddns_domainname": "2001:db8::10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-ddns-enable-option-fqdn">
<span id="ipv6-ddns-enable-option-fqdn"></span><span id="member-dhcpproperties-ipv6-ddns-enable-option-fqdn"></span><span id="member:dhcpproperties.ipv6_ddns_enable_option_fqdn"></span>

<h3 id="field-ipv6-ddns-enable-option-fqdn"><code>ipv6_ddns_enable_option_fqdn</code></h3>

<p>Controls whether the FQDN option sent
by the DHCPv6 client is to be used, or if the server can
automatically generate the FQDN.</p>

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

<p>ipv6_ddns_enable_option_fqdn is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-ipv6-ddns-enable-option-fqdn">use_ipv6_ddns_enable_option_fqdn</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ipv6_ddns_enable_option_fqdn examples

<div class="field-examples" data-field-example="field-ipv6-ddns-enable-option-fqdn">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "ipv6_ddns_enable_option_fqdn": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-ddns-hostname">
<span id="ipv6-ddns-hostname"></span><span id="member-dhcpproperties-ipv6-ddns-hostname"></span><span id="member:dhcpproperties.ipv6_ddns_hostname"></span>

<h3 id="field-ipv6-ddns-hostname"><code>ipv6_ddns_hostname</code></h3>

<p>The member IPv6 DDNS hostname value.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>ipv6_ddns_hostname is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-ipv6-ddns-hostname">use_ipv6_ddns_hostname</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ipv6_ddns_hostname examples

<div class="field-examples" data-field-example="field-ipv6-ddns-hostname">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "ipv6_ddns_hostname": "2001:db8::10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-ddns-server-always-updates">
<span id="ipv6-ddns-server-always-updates"></span><span id="member-dhcpproperties-ipv6-ddns-server-always-updates"></span><span id="member:dhcpproperties.ipv6_ddns_server_always_updates"></span>

<h3 id="field-ipv6-ddns-server-always-updates"><code>ipv6_ddns_server_always_updates</code></h3>

<p>Determines if the server always updates DNS or
updates only if requested by the client.</p>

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
  "_ref": "member:dhcpproperties/<object-reference>",
  "ipv6_ddns_server_always_updates": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-ddns-ttl">
<span id="ipv6-ddns-ttl"></span><span id="member-dhcpproperties-ipv6-ddns-ttl"></span><span id="member:dhcpproperties.ipv6_ddns_ttl"></span>

<h3 id="field-ipv6-ddns-ttl"><code>ipv6_ddns_ttl</code></h3>

<p>The member IPv6 DDNS TTL value.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>ipv6_ddns_ttl is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-ipv6-ddns-ttl">use_ipv6_ddns_ttl</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ipv6_ddns_ttl examples

<div class="field-examples" data-field-example="field-ipv6-ddns-ttl">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "ipv6_ddns_ttl": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-dns-update-style">
<span id="ipv6-dns-update-style"></span><span id="member-dhcpproperties-ipv6-dns-update-style"></span><span id="member:dhcpproperties.ipv6_dns_update_style"></span>

<h3 id="field-ipv6-dns-update-style"><code>ipv6_dns_update_style</code></h3>

<p>The update style for dynamic DHCPv6 DNS updates.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>INTERIM</p></li> <li><p>STANDARD</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | The default value is determined bythe Grid DHCP properties |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>The default value is determined bythe Grid DHCP properties</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>ipv6_dns_update_style is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-ipv6-dns-update-style">use_ipv6_dns_update_style</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ipv6_dns_update_style examples

<div class="field-examples" data-field-example="field-ipv6-dns-update-style">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "ipv6_dns_update_style": "2001:db8::10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-domain-name">
<span id="ipv6-domain-name"></span><span id="member-dhcpproperties-ipv6-domain-name"></span><span id="member:dhcpproperties.ipv6_domain_name"></span>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>ipv6_domain_name is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-ipv6-domain-name">use_ipv6_domain_name</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ipv6_domain_name examples

<div class="field-examples" data-field-example="field-ipv6-domain-name">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "ipv6_domain_name": "2001:db8::10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-domain-name-servers">
<span id="ipv6-domain-name-servers"></span><span id="member-dhcpproperties-ipv6-domain-name-servers"></span><span id="member:dhcpproperties.ipv6_domain_name_servers"></span>

<h3 id="field-ipv6-domain-name-servers"><code>ipv6_domain_name_servers</code></h3>

<p>The comma separated list of domain name server
addresses in IPv6 address format.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>ipv6_domain_name_servers is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-ipv6-domain-name-servers">use_ipv6_domain_name_servers</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ipv6_domain_name_servers examples

<div class="field-examples" data-field-example="field-ipv6-domain-name-servers">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "ipv6_domain_name_servers": ["<ipv6_domain_name_servers>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-enable-ddns">
<span id="ipv6-enable-ddns"></span><span id="member-dhcpproperties-ipv6-enable-ddns"></span><span id="member:dhcpproperties.ipv6_enable_ddns"></span>

<h3 id="field-ipv6-enable-ddns"><code>ipv6_enable_ddns</code></h3>

<p>Determines if sending DDNS updates by the member DHCPv6 server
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

<div class="field-notes"><strong>Additional notes:</strong>

<p>ipv6_enable_ddns is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-ipv6-enable-ddns">use_ipv6_enable_ddns</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ipv6_enable_ddns examples

<div class="field-examples" data-field-example="field-ipv6-enable-ddns">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "ipv6_enable_ddns": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-enable-gss-tsig">
<span id="ipv6-enable-gss-tsig"></span><span id="member-dhcpproperties-ipv6-enable-gss-tsig"></span><span id="member:dhcpproperties.ipv6_enable_gss_tsig"></span>

<h3 id="field-ipv6-enable-gss-tsig"><code>ipv6_enable_gss_tsig</code></h3>

<p>Determines whether the appliance is enabled to receive GSS-TSIG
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

<div class="field-notes"><strong>Additional notes:</strong>

<p>ipv6_enable_gss_tsig is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-ipv6-enable-gss-tsig">use_ipv6_enable_gss_tsig</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ipv6_enable_gss_tsig examples

<div class="field-examples" data-field-example="field-ipv6-enable-gss-tsig">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "ipv6_enable_gss_tsig": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-enable-lease-scavenging">
<span id="ipv6-enable-lease-scavenging"></span><span id="member-dhcpproperties-ipv6-enable-lease-scavenging"></span><span id="member:dhcpproperties.ipv6_enable_lease_scavenging"></span>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>ipv6_enable_lease_scavenging is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-ipv6-lease-scavenging">use_ipv6_lease_scavenging</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ipv6_enable_lease_scavenging examples

<div class="field-examples" data-field-example="field-ipv6-enable-lease-scavenging">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "ipv6_enable_lease_scavenging": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-enable-retry-updates">
<span id="ipv6-enable-retry-updates"></span><span id="member-dhcpproperties-ipv6-enable-retry-updates"></span><span id="member:dhcpproperties.ipv6_enable_retry_updates"></span>

<h3 id="field-ipv6-enable-retry-updates"><code>ipv6_enable_retry_updates</code></h3>

<p>Determines if the DHCPv6 server retries
failed dynamic DNS updates or not.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>ipv6_enable_retry_updates is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-ipv6-enable-retry-updates">use_ipv6_enable_retry_updates</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ipv6_enable_retry_updates examples

<div class="field-examples" data-field-example="field-ipv6-enable-retry-updates">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "ipv6_enable_retry_updates": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-generate-hostname">
<span id="ipv6-generate-hostname"></span><span id="member-dhcpproperties-ipv6-generate-hostname"></span><span id="member:dhcpproperties.ipv6_generate_hostname"></span>

<h3 id="field-ipv6-generate-hostname"><code>ipv6_generate_hostname</code></h3>

<p>Determines if the server generates the hostname if
it is not sent by the client.</p>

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

<p>ipv6_generate_hostname is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-ipv6-generate-hostname">use_ipv6_generate_hostname</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ipv6_generate_hostname examples

<div class="field-examples" data-field-example="field-ipv6-generate-hostname">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "ipv6_generate_hostname": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-gss-tsig-keys">
<span id="ipv6-gss-tsig-keys"></span><span id="member-dhcpproperties-ipv6-gss-tsig-keys"></span><span id="member:dhcpproperties.ipv6_gss_tsig_keys"></span>

<h3 id="field-ipv6-gss-tsig-keys"><code>ipv6_gss_tsig_keys</code></h3>

<p>The list of GSS-TSIG keys for a member DHCPv6 object.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>ipv6_gss_tsig_keys is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-ipv6-gss-tsig-keys">use_ipv6_gss_tsig_keys</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ipv6_gss_tsig_keys examples

<div class="field-examples" data-field-example="field-ipv6-gss-tsig-keys">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "ipv6_gss_tsig_keys": ["<ipv6_gss_tsig_keys>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-kdc-server">
<span id="ipv6-kdc-server"></span><span id="member-dhcpproperties-ipv6-kdc-server"></span><span id="member:dhcpproperties.ipv6_kdc_server"></span>

<h3 id="field-ipv6-kdc-server"><code>ipv6_kdc_server</code></h3>

<p>Determines the IPv6 address or
FQDN of the Kerberos server for DHCPv6 GSS-TSIG
authentication. This setting overrides the Grid level setting.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>ipv6_kdc_server is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-ipv6-enable-gss-tsig">use_ipv6_enable_gss_tsig</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ipv6_kdc_server examples

<div class="field-examples" data-field-example="field-ipv6-kdc-server">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "ipv6_kdc_server": "2001:db8::10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-lease-scavenging-time">
<span id="ipv6-lease-scavenging-time"></span><span id="member-dhcpproperties-ipv6-lease-scavenging-time"></span><span id="member:dhcpproperties.ipv6_lease_scavenging_time"></span>

<h3 id="field-ipv6-lease-scavenging-time"><code>ipv6_lease_scavenging_time</code></h3>

<p>The member-level grace period (in seconds) to keep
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

<div class="field-notes"><strong>Additional notes:</strong>

<p>ipv6_lease_scavenging_time is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-ipv6-lease-scavenging">use_ipv6_lease_scavenging</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ipv6_lease_scavenging_time examples

<div class="field-examples" data-field-example="field-ipv6-lease-scavenging-time">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "ipv6_lease_scavenging_time": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-microsoft-code-page">
<span id="ipv6-microsoft-code-page"></span><span id="member-dhcpproperties-ipv6-microsoft-code-page"></span><span id="member:dhcpproperties.ipv6_microsoft_code_page"></span>

<h3 id="field-ipv6-microsoft-code-page"><code>ipv6_microsoft_code_page</code></h3>

<p>The Microsoft client DHCP IPv6 code page value of a
Grid member. This value is the hostname translation code page
for Microsoft DHCP IPv6 clients and overrides the Grid level
Microsoft DHCP IPv6 client code page.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>ipv6_microsoft_code_page is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-ipv6-microsoft-code-page">use_ipv6_microsoft_code_page</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ipv6_microsoft_code_page examples

<div class="field-examples" data-field-example="field-ipv6-microsoft-code-page">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "ipv6_microsoft_code_page": "2001:db8::10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-options">
<span id="ipv6-options"></span><span id="member-dhcpproperties-ipv6-options"></span><span id="member:dhcpproperties.ipv6_options"></span>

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


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>ipv6_options is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-ipv6-options">use_ipv6_options</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ipv6_options examples

<div class="field-examples" data-field-example="field-ipv6-options">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "ipv6_options": ["<ipv6_options>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-recycle-leases">
<span id="ipv6-recycle-leases"></span><span id="member-dhcpproperties-ipv6-recycle-leases"></span><span id="member:dhcpproperties.ipv6_recycle_leases"></span>

<h3 id="field-ipv6-recycle-leases"><code>ipv6_recycle_leases</code></h3>

<p>Determines if the IPv6 recycle leases feature is enabled
or not. If the feature is enabled, leases are kept in the
Recycle Bin until one week after lease expiration. When the
feature is disabled, the leases are irrecoverably deleted.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>ipv6_recycle_leases is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-ipv6-recycle-leases">use_ipv6_recycle_leases</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ipv6_recycle_leases examples

<div class="field-examples" data-field-example="field-ipv6-recycle-leases">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "ipv6_recycle_leases": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-remember-expired-client-association">
<span id="ipv6-remember-expired-client-association"></span><span id="member-dhcpproperties-ipv6-remember-expired-client-association"></span><span id="member:dhcpproperties.ipv6_remember_expired_client_association"></span>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>ipv6_remember_expired_client_association is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-ipv6-lease-scavenging">use_ipv6_lease_scavenging</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ipv6_remember_expired_client_association examples

<div class="field-examples" data-field-example="field-ipv6-remember-expired-client-association">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "ipv6_remember_expired_client_association": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-retry-updates-interval">
<span id="ipv6-retry-updates-interval"></span><span id="member-dhcpproperties-ipv6-retry-updates-interval"></span><span id="member:dhcpproperties.ipv6_retry_updates_interval"></span>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>ipv6_retry_updates_interval is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-ipv6-enable-retry-updates">use_ipv6_enable_retry_updates</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ipv6_retry_updates_interval examples

<div class="field-examples" data-field-example="field-ipv6-retry-updates-interval">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "ipv6_retry_updates_interval": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-server-duid">
<span id="ipv6-server-duid"></span><span id="member-dhcpproperties-ipv6-server-duid"></span><span id="member:dhcpproperties.ipv6_server_duid"></span>

<h3 id="field-ipv6-server-duid"><code>ipv6_server_duid</code></h3>

<p>The server DHCPv6 unique identifier (DUID) for the Grid member.</p>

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



#### ipv6_server_duid examples

<div class="field-examples" data-field-example="field-ipv6-server-duid">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "ipv6_server_duid": "2001:db8::10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-update-dns-on-lease-renewal">
<span id="ipv6-update-dns-on-lease-renewal"></span><span id="member-dhcpproperties-ipv6-update-dns-on-lease-renewal"></span><span id="member:dhcpproperties.ipv6_update_dns_on_lease_renewal"></span>

<h3 id="field-ipv6-update-dns-on-lease-renewal"><code>ipv6_update_dns_on_lease_renewal</code></h3>

<p>Controls whether the DHCPv6 server updates DNS when an
IPv6 DHCP lease is renewed.</p>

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

<p>ipv6_update_dns_on_lease_renewal is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-ipv6-update-dns-on-lease-renewal">use_ipv6_update_dns_on_lease_renewal</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ipv6_update_dns_on_lease_renewal examples

<div class="field-examples" data-field-example="field-ipv6-update-dns-on-lease-renewal">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "ipv6_update_dns_on_lease_renewal": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6addr">
<span id="ipv6addr"></span><span id="member-dhcpproperties-ipv6addr"></span><span id="member:dhcpproperties.ipv6addr"></span>

<h3 id="field-ipv6addr"><code>ipv6addr</code></h3>

<p>The <a href="/reference/glossary/#glossary-ipv6addr">IPv6 Address</a> of the Grid member.</p>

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
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The ipv6addr is part of the base object.</p>
<p>The ipv6addr cannot be updated.</p>
<p>ipv6addr cannot be written.</p></div>

#### ipv6addr examples

<div class="field-examples" data-field-example="field-ipv6addr">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/member:dhcpproperties?ipv6addr=%3Cipv6addr%3E
```

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "ipv6addr": "2001:db8::10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-kdc-server">
<span id="kdc-server"></span><span id="member-dhcpproperties-kdc-server"></span><span id="member:dhcpproperties.kdc_server"></span>

<h3 id="field-kdc-server"><code>kdc_server</code></h3>

<p>The IPv4 address or FQDN of the Kerberos server for DHCPv4
GSS-TSIG authentication.
This setting overrides the Grid level setting.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>kdc_server is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-enable-gss-tsig">use_enable_gss_tsig</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### kdc_server examples

<div class="field-examples" data-field-example="field-kdc-server">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "kdc_server": "<kdc_server>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-lease-per-client-settings">
<span id="lease-per-client-settings"></span><span id="member-dhcpproperties-lease-per-client-settings"></span><span id="member:dhcpproperties.lease_per_client_settings"></span>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>lease_per_client_settings is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-lease-per-client-settings">use_lease_per_client_settings</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### lease_per_client_settings examples

<div class="field-examples" data-field-example="field-lease-per-client-settings">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "lease_per_client_settings": "<lease_per_client_settings>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-lease-scavenge-time">
<span id="lease-scavenge-time"></span><span id="member-dhcpproperties-lease-scavenge-time"></span><span id="member:dhcpproperties.lease_scavenge_time"></span>

<h3 id="field-lease-scavenge-time"><code>lease_scavenge_time</code></h3>

<p>Determines the lease scavenging time value. When this field is
set, the appliance permanently deletes the free and backup
leases that remain in the database beyond a specified
period of time.</p>
<p>To disable lease scavenging, set the parameter to -1.
The minimum positive value
must be greater than 86400 seconds (1 day).</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>lease_scavenge_time is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-lease-scavenge-time">use_lease_scavenge_time</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### lease_scavenge_time examples

<div class="field-examples" data-field-example="field-lease-scavenge-time">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "lease_scavenge_time": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-log-lease-events">
<span id="log-lease-events"></span><span id="member-dhcpproperties-log-lease-events"></span><span id="member:dhcpproperties.log_lease_events"></span>

<h3 id="field-log-lease-events"><code>log_lease_events</code></h3>

<p>This value specifies whether the grid member logs
lease events. This setting overrides the Grid level setting.</p>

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

<p>log_lease_events is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-log-lease-events">use_log_lease_events</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### log_lease_events examples

<div class="field-examples" data-field-example="field-log-lease-events">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "log_lease_events": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-logic-filter-rules">
<span id="logic-filter-rules"></span><span id="member-dhcpproperties-logic-filter-rules"></span><span id="member:dhcpproperties.logic_filter_rules"></span>

<h3 id="field-logic-filter-rules"><code>logic_filter_rules</code></h3>

<p>This field contains the logic filters to be applied on the Grid member.</p>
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

<div class="field-notes"><strong>Additional notes:</strong>

<p>logic_filter_rules is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-logic-filter-rules">use_logic_filter_rules</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### logic_filter_rules examples

<div class="field-examples" data-field-example="field-logic-filter-rules">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "logic_filter_rules": ["<logic_filter_rules>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-low-water-mark">
<span id="low-water-mark"></span><span id="member-dhcpproperties-low-water-mark"></span><span id="member:dhcpproperties.low_water_mark"></span>

<h3 id="field-low-water-mark"><code>low_water_mark</code></h3>

<p>Determines the low watermark value. If the percent of
allocated addresses drops below this watermark, the appliance
makes a syslog entry and sends an e-mail notification
(if enabled).</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>low_water_mark is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-enable-dhcp-thresholds">use_enable_dhcp_thresholds</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### low_water_mark examples

<div class="field-examples" data-field-example="field-low-water-mark">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "low_water_mark": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-low-water-mark-reset">
<span id="low-water-mark-reset"></span><span id="member-dhcpproperties-low-water-mark-reset"></span><span id="member:dhcpproperties.low_water_mark_reset"></span>

<h3 id="field-low-water-mark-reset"><code>low_water_mark_reset</code></h3>

<p>Determines the low watermark reset value.
If the percentage of allocated addresses exceeds this value,
a corresponding SNMP trap is reset.</p>
<p>A number that specifies the percentage of allocated
addresses. The range is from 1 to 100. The low watermark
reset value must be higher than the low watermark value.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>low_water_mark_reset is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-enable-dhcp-thresholds">use_enable_dhcp_thresholds</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### low_water_mark_reset examples

<div class="field-examples" data-field-example="field-low-water-mark-reset">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "low_water_mark_reset": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-microsoft-code-page">
<span id="microsoft-code-page"></span><span id="member-dhcpproperties-microsoft-code-page"></span><span id="member:dhcpproperties.microsoft_code_page"></span>

<h3 id="field-microsoft-code-page"><code>microsoft_code_page</code></h3>

<p>The Microsoft client DHCP IPv4 code page value of a
grid member. This value is the hostname translation
code page for Microsoft DHCP IPv4 clients and overrides
the Grid level Microsoft DHCP IPv4 client code page.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>microsoft_code_page is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-microsoft-code-page">use_microsoft_code_page</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### microsoft_code_page examples

<div class="field-examples" data-field-example="field-microsoft-code-page">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "microsoft_code_page": "<microsoft_code_page>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-nextserver">
<span id="nextserver"></span><span id="member-dhcpproperties-nextserver"></span><span id="member:dhcpproperties.nextserver"></span>

<h3 id="field-nextserver"><code>nextserver</code></h3>

<p>The next server value of a member DHCP server. This value
is the IP address or name of the boot file server on which
the boot file is stored.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>nextserver is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-nextserver">use_nextserver</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### nextserver examples

<div class="field-examples" data-field-example="field-nextserver">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "nextserver": "<nextserver>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-option60-match-rules">
<span id="option60-match-rules"></span><span id="member-dhcpproperties-option60-match-rules"></span><span id="member:dhcpproperties.option60_match_rules"></span>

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
  "_ref": "member:dhcpproperties/<object-reference>",
  "option60_match_rules": ["<option60_match_rules>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-options">
<span id="options"></span><span id="member-dhcpproperties-options"></span><span id="member:dhcpproperties.options"></span>

<h3 id="field-options"><code>options</code></h3>

<p>An array of <a href="/reference/structs/#struct-dhcpoption">DHCP option</a> structs
that lists the DHCP options associated with the object.</p>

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
&#39;use_option&#39;: False,
&#39;value&#39;: &#39;43200&#39;,
&#39;vendor_class&#39;: &#39;DHCP&#39;}]
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>options is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-options">use_options</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### options examples

<div class="field-examples" data-field-example="field-options">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "options": ["<options>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ping-count">
<span id="ping-count"></span><span id="member-dhcpproperties-ping-count"></span><span id="member:dhcpproperties.ping_count"></span>

<h3 id="field-ping-count"><code>ping_count</code></h3>

<p>Specifies the number of pings that the Infoblox appliance
sends to an IP address to verify that it is not in use.
Values are from 0 to 10, where 0 disables pings.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>ping_count is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-ping-count">use_ping_count</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ping_count examples

<div class="field-examples" data-field-example="field-ping-count">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "ping_count": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ping-timeout">
<span id="ping-timeout"></span><span id="member-dhcpproperties-ping-timeout"></span><span id="member:dhcpproperties.ping_timeout"></span>

<h3 id="field-ping-timeout"><code>ping_timeout</code></h3>

<p>Indicates the number of milliseconds the appliance waits
for a response to its ping.</p>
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

<div class="field-notes"><strong>Additional notes:</strong>

<p>ping_timeout is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-ping-timeout">use_ping_timeout</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ping_timeout examples

<div class="field-examples" data-field-example="field-ping-timeout">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "ping_timeout": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-preferred-lifetime">
<span id="preferred-lifetime"></span><span id="member-dhcpproperties-preferred-lifetime"></span><span id="member:dhcpproperties.preferred_lifetime"></span>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>preferred_lifetime is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-preferred-lifetime">use_preferred_lifetime</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### preferred_lifetime examples

<div class="field-examples" data-field-example="field-preferred-lifetime">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "preferred_lifetime": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-prefix-length-mode">
<span id="prefix-length-mode"></span><span id="member-dhcpproperties-prefix-length-mode"></span><span id="member:dhcpproperties.prefix_length_mode"></span>

<h3 id="field-prefix-length-mode"><code>prefix_length_mode</code></h3>

<p>The Prefix length mode for DHCPv6.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>EXACT</p></li> <li><p>IGNORE</p></li> <li><p>MAXIMUM</p></li> <li><p>MINIMUM</p></li> <li><p>PREFER</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | The default value is determined bythe Grid DHCP properties |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>The default value is determined bythe Grid DHCP properties</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>prefix_length_mode is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-prefix-length-mode">use_prefix_length_mode</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### prefix_length_mode examples

<div class="field-examples" data-field-example="field-prefix-length-mode">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "prefix_length_mode": "<prefix_length_mode>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-pxe-lease-time">
<span id="pxe-lease-time"></span><span id="member-dhcpproperties-pxe-lease-time"></span><span id="member:dhcpproperties.pxe_lease_time"></span>

<h3 id="field-pxe-lease-time"><code>pxe_lease_time</code></h3>

<p>Specifies the duration of time it takes a host to connect to
a boot server, such as a TFTP server, and download
the file it needs to boot.</p>
<p>A <a href="/reference/glossary/#glossary-uint">32-bit unsigned integer</a> that represents the duration, in seconds,
for which the update is cached. Zero indicates that the
update is not cached.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>pxe_lease_time is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-pxe-lease-time">use_pxe_lease_time</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### pxe_lease_time examples

<div class="field-examples" data-field-example="field-pxe-lease-time">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "pxe_lease_time": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-recycle-leases">
<span id="recycle-leases"></span><span id="member-dhcpproperties-recycle-leases"></span><span id="member:dhcpproperties.recycle_leases"></span>

<h3 id="field-recycle-leases"><code>recycle_leases</code></h3>

<p>Determines if the recycle leases feature is enabled or not.
If you enabled this feature and then delete a DHCP range,
the appliance stores active leases from this range up to
one week after the leases expires.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>recycle_leases is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-recycle-leases">use_recycle_leases</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### recycle_leases examples

<div class="field-examples" data-field-example="field-recycle-leases">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "recycle_leases": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-retry-ddns-updates">
<span id="retry-ddns-updates"></span><span id="member-dhcpproperties-retry-ddns-updates"></span><span id="member:dhcpproperties.retry_ddns_updates"></span>

<h3 id="field-retry-ddns-updates"><code>retry_ddns_updates</code></h3>

<p>Indicates whether the DHCP server makes repeated
attempts to send DDNS updates to a DNS server.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>retry_ddns_updates is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-retry-ddns-updates">use_retry_ddns_updates</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### retry_ddns_updates examples

<div class="field-examples" data-field-example="field-retry-ddns-updates">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "retry_ddns_updates": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-static-hosts">
<span id="static-hosts"></span><span id="member-dhcpproperties-static-hosts"></span><span id="member:dhcpproperties.static_hosts"></span>

<h3 id="field-static-hosts"><code>static_hosts</code></h3>

<p>The number of static DHCP addresses configured in DHCP objects that
belong to the Grid Member.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The static_hosts cannot be updated.</p>
<p>static_hosts cannot be written.</p></div>

#### static_hosts examples

<div class="field-examples" data-field-example="field-static-hosts">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "static_hosts": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-syslog-facility">
<span id="syslog-facility"></span><span id="member-dhcpproperties-syslog-facility"></span><span id="member:dhcpproperties.syslog_facility"></span>

<h3 id="field-syslog-facility"><code>syslog_facility</code></h3>

<p>The syslog facility is the location on the syslog server
to which you want to sort the syslog messages.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>syslog_facility is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-syslog-facility">use_syslog_facility</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### syslog_facility examples

<div class="field-examples" data-field-example="field-syslog-facility">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "syslog_facility": "<syslog_facility>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-total-hosts">
<span id="total-hosts"></span><span id="member-dhcpproperties-total-hosts"></span><span id="member:dhcpproperties.total_hosts"></span>

<h3 id="field-total-hosts"><code>total_hosts</code></h3>

<p>The total number of DHCP addresses configured in DHCP objects that
belong to the Grid Member.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The total_hosts cannot be updated.</p>
<p>total_hosts cannot be written.</p></div>

#### total_hosts examples

<div class="field-examples" data-field-example="field-total-hosts">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "total_hosts": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-update-dns-on-lease-renewal">
<span id="update-dns-on-lease-renewal"></span><span id="member-dhcpproperties-update-dns-on-lease-renewal"></span><span id="member:dhcpproperties.update_dns_on_lease_renewal"></span>

<h3 id="field-update-dns-on-lease-renewal"><code>update_dns_on_lease_renewal</code></h3>

<p>Controls whether the DHCP server updates DNS
when a DHCP lease is renewed.</p>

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

<p>update_dns_on_lease_renewal is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-update-dns-on-lease-renewal">use_update_dns_on_lease_renewal</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### update_dns_on_lease_renewal examples

<div class="field-examples" data-field-example="field-update-dns-on-lease-renewal">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "update_dns_on_lease_renewal": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-authority">
<span id="use-authority"></span><span id="member-dhcpproperties-use-authority"></span><span id="member:dhcpproperties.use_authority"></span>

<h3 id="field-use-authority"><code>use_authority</code></h3>

<p>Use flag for: authority</p>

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



#### use_authority examples

<div class="field-examples" data-field-example="field-use-authority">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_authority": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-bootfile">
<span id="use-bootfile"></span><span id="member-dhcpproperties-use-bootfile"></span><span id="member:dhcpproperties.use_bootfile"></span>

<h3 id="field-use-bootfile"><code>use_bootfile</code></h3>

<p>Use flag for: bootfile</p>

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



#### use_bootfile examples

<div class="field-examples" data-field-example="field-use-bootfile">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_bootfile": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-bootserver">
<span id="use-bootserver"></span><span id="member-dhcpproperties-use-bootserver"></span><span id="member:dhcpproperties.use_bootserver"></span>

<h3 id="field-use-bootserver"><code>use_bootserver</code></h3>

<p>Use flag for: bootserver</p>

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



#### use_bootserver examples

<div class="field-examples" data-field-example="field-use-bootserver">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_bootserver": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ddns-domainname">
<span id="use-ddns-domainname"></span><span id="member-dhcpproperties-use-ddns-domainname"></span><span id="member:dhcpproperties.use_ddns_domainname"></span>

<h3 id="field-use-ddns-domainname"><code>use_ddns_domainname</code></h3>

<p>Use flag for: ddns_domainname</p>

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



#### use_ddns_domainname examples

<div class="field-examples" data-field-example="field-use-ddns-domainname">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_ddns_domainname": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ddns-generate-hostname">
<span id="use-ddns-generate-hostname"></span><span id="member-dhcpproperties-use-ddns-generate-hostname"></span><span id="member:dhcpproperties.use_ddns_generate_hostname"></span>

<h3 id="field-use-ddns-generate-hostname"><code>use_ddns_generate_hostname</code></h3>

<p>Use flag for: ddns_generate_hostname</p>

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



#### use_ddns_generate_hostname examples

<div class="field-examples" data-field-example="field-use-ddns-generate-hostname">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_ddns_generate_hostname": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ddns-ttl">
<span id="use-ddns-ttl"></span><span id="member-dhcpproperties-use-ddns-ttl"></span><span id="member:dhcpproperties.use_ddns_ttl"></span>

<h3 id="field-use-ddns-ttl"><code>use_ddns_ttl</code></h3>

<p>Use flag for: ddns_ttl</p>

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



#### use_ddns_ttl examples

<div class="field-examples" data-field-example="field-use-ddns-ttl">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_ddns_ttl": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ddns-update-fixed-addresses">
<span id="use-ddns-update-fixed-addresses"></span><span id="member-dhcpproperties-use-ddns-update-fixed-addresses"></span><span id="member:dhcpproperties.use_ddns_update_fixed_addresses"></span>

<h3 id="field-use-ddns-update-fixed-addresses"><code>use_ddns_update_fixed_addresses</code></h3>

<p>Use flag for: ddns_update_fixed_addresses</p>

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



#### use_ddns_update_fixed_addresses examples

<div class="field-examples" data-field-example="field-use-ddns-update-fixed-addresses">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_ddns_update_fixed_addresses": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ddns-use-option81">
<span id="use-ddns-use-option81"></span><span id="member-dhcpproperties-use-ddns-use-option81"></span><span id="member:dhcpproperties.use_ddns_use_option81"></span>

<h3 id="field-use-ddns-use-option81"><code>use_ddns_use_option81</code></h3>

<p>Use flag for: ddns_use_option81</p>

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



#### use_ddns_use_option81 examples

<div class="field-examples" data-field-example="field-use-ddns-use-option81">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_ddns_use_option81": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-deny-bootp">
<span id="use-deny-bootp"></span><span id="member-dhcpproperties-use-deny-bootp"></span><span id="member:dhcpproperties.use_deny_bootp"></span>

<h3 id="field-use-deny-bootp"><code>use_deny_bootp</code></h3>

<p>Use flag for: deny_bootp</p>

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



#### use_deny_bootp examples

<div class="field-examples" data-field-example="field-use-deny-bootp">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_deny_bootp": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-dns-update-style">
<span id="use-dns-update-style"></span><span id="member-dhcpproperties-use-dns-update-style"></span><span id="member:dhcpproperties.use_dns_update_style"></span>

<h3 id="field-use-dns-update-style"><code>use_dns_update_style</code></h3>

<p>Use flag for: dns_update_style</p>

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



#### use_dns_update_style examples

<div class="field-examples" data-field-example="field-use-dns-update-style">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_dns_update_style": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-email-list">
<span id="use-email-list"></span><span id="member-dhcpproperties-use-email-list"></span><span id="member:dhcpproperties.use_email_list"></span>

<h3 id="field-use-email-list"><code>use_email_list</code></h3>

<p>Use flag for: email_list</p>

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



#### use_email_list examples

<div class="field-examples" data-field-example="field-use-email-list">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_email_list": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-enable-ddns">
<span id="use-enable-ddns"></span><span id="member-dhcpproperties-use-enable-ddns"></span><span id="member:dhcpproperties.use_enable_ddns"></span>

<h3 id="field-use-enable-ddns"><code>use_enable_ddns</code></h3>

<p>Use flag for: enable_ddns</p>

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



#### use_enable_ddns examples

<div class="field-examples" data-field-example="field-use-enable-ddns">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_enable_ddns": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-enable-dhcp-thresholds">
<span id="use-enable-dhcp-thresholds"></span><span id="member-dhcpproperties-use-enable-dhcp-thresholds"></span><span id="member:dhcpproperties.use_enable_dhcp_thresholds"></span>

<h3 id="field-use-enable-dhcp-thresholds"><code>use_enable_dhcp_thresholds</code></h3>

<p>Use flag for: enable_dhcp_thresholds
, high_water_mark, high_water_mark_reset, low_water_mark, low_water_mark_reset</p>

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



#### use_enable_dhcp_thresholds examples

<div class="field-examples" data-field-example="field-use-enable-dhcp-thresholds">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_enable_dhcp_thresholds": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-enable-fingerprint">
<span id="use-enable-fingerprint"></span><span id="member-dhcpproperties-use-enable-fingerprint"></span><span id="member:dhcpproperties.use_enable_fingerprint"></span>

<h3 id="field-use-enable-fingerprint"><code>use_enable_fingerprint</code></h3>

<p>Use flag for: enable_fingerprint</p>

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



#### use_enable_fingerprint examples

<div class="field-examples" data-field-example="field-use-enable-fingerprint">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_enable_fingerprint": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-enable-gss-tsig">
<span id="use-enable-gss-tsig"></span><span id="member-dhcpproperties-use-enable-gss-tsig"></span><span id="member:dhcpproperties.use_enable_gss_tsig"></span>

<h3 id="field-use-enable-gss-tsig"><code>use_enable_gss_tsig</code></h3>

<p>Use flag for: kdc_server
, enable_gss_tsig</p>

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



#### use_enable_gss_tsig examples

<div class="field-examples" data-field-example="field-use-enable-gss-tsig">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_enable_gss_tsig": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-enable-hostname-rewrite">
<span id="use-enable-hostname-rewrite"></span><span id="member-dhcpproperties-use-enable-hostname-rewrite"></span><span id="member:dhcpproperties.use_enable_hostname_rewrite"></span>

<h3 id="field-use-enable-hostname-rewrite"><code>use_enable_hostname_rewrite</code></h3>

<p>Use flag for: enable_hostname_rewrite
, hostname_rewrite_policy</p>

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



#### use_enable_hostname_rewrite examples

<div class="field-examples" data-field-example="field-use-enable-hostname-rewrite">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_enable_hostname_rewrite": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-enable-leasequery">
<span id="use-enable-leasequery"></span><span id="member-dhcpproperties-use-enable-leasequery"></span><span id="member:dhcpproperties.use_enable_leasequery"></span>

<h3 id="field-use-enable-leasequery"><code>use_enable_leasequery</code></h3>

<p>Use flag for: enable_leasequery</p>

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



#### use_enable_leasequery examples

<div class="field-examples" data-field-example="field-use-enable-leasequery">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_enable_leasequery": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-enable-one-lease-per-client">
<span id="use-enable-one-lease-per-client"></span><span id="member-dhcpproperties-use-enable-one-lease-per-client"></span><span id="member:dhcpproperties.use_enable_one_lease_per_client"></span>

<h3 id="field-use-enable-one-lease-per-client"><code>use_enable_one_lease_per_client</code></h3>

<p>Use flag for: enable_one_lease_per_client</p>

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



#### use_enable_one_lease_per_client examples

<div class="field-examples" data-field-example="field-use-enable-one-lease-per-client">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_enable_one_lease_per_client": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-gss-tsig-keys">
<span id="use-gss-tsig-keys"></span><span id="member-dhcpproperties-use-gss-tsig-keys"></span><span id="member:dhcpproperties.use_gss_tsig_keys"></span>

<h3 id="field-use-gss-tsig-keys"><code>use_gss_tsig_keys</code></h3>

<p>Use flag for: gss_tsig_keys</p>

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



#### use_gss_tsig_keys examples

<div class="field-examples" data-field-example="field-use-gss-tsig-keys">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_gss_tsig_keys": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ignore-dhcp-option-list-request">
<span id="use-ignore-dhcp-option-list-request"></span><span id="member-dhcpproperties-use-ignore-dhcp-option-list-request"></span><span id="member:dhcpproperties.use_ignore_dhcp_option_list_request"></span>

<h3 id="field-use-ignore-dhcp-option-list-request"><code>use_ignore_dhcp_option_list_request</code></h3>

<p>Use flag for: ignore_dhcp_option_list_request</p>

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



#### use_ignore_dhcp_option_list_request examples

<div class="field-examples" data-field-example="field-use-ignore-dhcp-option-list-request">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_ignore_dhcp_option_list_request": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ignore-id">
<span id="use-ignore-id"></span><span id="member-dhcpproperties-use-ignore-id"></span><span id="member:dhcpproperties.use_ignore_id"></span>

<h3 id="field-use-ignore-id"><code>use_ignore_id</code></h3>

<p>Use flag for: ignore_id</p>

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



#### use_ignore_id examples

<div class="field-examples" data-field-example="field-use-ignore-id">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_ignore_id": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-immediate-fa-configuration">
<span id="use-immediate-fa-configuration"></span><span id="member-dhcpproperties-use-immediate-fa-configuration"></span><span id="member:dhcpproperties.use_immediate_fa_configuration"></span>

<h3 id="field-use-immediate-fa-configuration"><code>use_immediate_fa_configuration</code></h3>

<p>Use flag for: immediate_fa_configuration</p>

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



#### use_immediate_fa_configuration examples

<div class="field-examples" data-field-example="field-use-immediate-fa-configuration">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_immediate_fa_configuration": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ipv6-ddns-domainname">
<span id="use-ipv6-ddns-domainname"></span><span id="member-dhcpproperties-use-ipv6-ddns-domainname"></span><span id="member:dhcpproperties.use_ipv6_ddns_domainname"></span>

<h3 id="field-use-ipv6-ddns-domainname"><code>use_ipv6_ddns_domainname</code></h3>

<p>Use flag for: ipv6_ddns_domainname</p>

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



#### use_ipv6_ddns_domainname examples

<div class="field-examples" data-field-example="field-use-ipv6-ddns-domainname">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_ipv6_ddns_domainname": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ipv6-ddns-enable-option-fqdn">
<span id="use-ipv6-ddns-enable-option-fqdn"></span><span id="member-dhcpproperties-use-ipv6-ddns-enable-option-fqdn"></span><span id="member:dhcpproperties.use_ipv6_ddns_enable_option_fqdn"></span>

<h3 id="field-use-ipv6-ddns-enable-option-fqdn"><code>use_ipv6_ddns_enable_option_fqdn</code></h3>

<p>Use flag for: ipv6_ddns_enable_option_fqdn</p>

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



#### use_ipv6_ddns_enable_option_fqdn examples

<div class="field-examples" data-field-example="field-use-ipv6-ddns-enable-option-fqdn">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_ipv6_ddns_enable_option_fqdn": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ipv6-ddns-hostname">
<span id="use-ipv6-ddns-hostname"></span><span id="member-dhcpproperties-use-ipv6-ddns-hostname"></span><span id="member:dhcpproperties.use_ipv6_ddns_hostname"></span>

<h3 id="field-use-ipv6-ddns-hostname"><code>use_ipv6_ddns_hostname</code></h3>

<p>Use flag for: ipv6_ddns_hostname</p>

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



#### use_ipv6_ddns_hostname examples

<div class="field-examples" data-field-example="field-use-ipv6-ddns-hostname">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_ipv6_ddns_hostname": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ipv6-ddns-ttl">
<span id="use-ipv6-ddns-ttl"></span><span id="member-dhcpproperties-use-ipv6-ddns-ttl"></span><span id="member:dhcpproperties.use_ipv6_ddns_ttl"></span>

<h3 id="field-use-ipv6-ddns-ttl"><code>use_ipv6_ddns_ttl</code></h3>

<p>Use flag for: ipv6_ddns_ttl</p>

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



#### use_ipv6_ddns_ttl examples

<div class="field-examples" data-field-example="field-use-ipv6-ddns-ttl">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_ipv6_ddns_ttl": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ipv6-dns-update-style">
<span id="use-ipv6-dns-update-style"></span><span id="member-dhcpproperties-use-ipv6-dns-update-style"></span><span id="member:dhcpproperties.use_ipv6_dns_update_style"></span>

<h3 id="field-use-ipv6-dns-update-style"><code>use_ipv6_dns_update_style</code></h3>

<p>Use flag for: ipv6_dns_update_style</p>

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



#### use_ipv6_dns_update_style examples

<div class="field-examples" data-field-example="field-use-ipv6-dns-update-style">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_ipv6_dns_update_style": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ipv6-domain-name">
<span id="use-ipv6-domain-name"></span><span id="member-dhcpproperties-use-ipv6-domain-name"></span><span id="member:dhcpproperties.use_ipv6_domain_name"></span>

<h3 id="field-use-ipv6-domain-name"><code>use_ipv6_domain_name</code></h3>

<p>Use flag for: ipv6_domain_name</p>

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



#### use_ipv6_domain_name examples

<div class="field-examples" data-field-example="field-use-ipv6-domain-name">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_ipv6_domain_name": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ipv6-domain-name-servers">
<span id="use-ipv6-domain-name-servers"></span><span id="member-dhcpproperties-use-ipv6-domain-name-servers"></span><span id="member:dhcpproperties.use_ipv6_domain_name_servers"></span>

<h3 id="field-use-ipv6-domain-name-servers"><code>use_ipv6_domain_name_servers</code></h3>

<p>Use flag for: ipv6_domain_name_servers</p>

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



#### use_ipv6_domain_name_servers examples

<div class="field-examples" data-field-example="field-use-ipv6-domain-name-servers">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_ipv6_domain_name_servers": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ipv6-enable-ddns">
<span id="use-ipv6-enable-ddns"></span><span id="member-dhcpproperties-use-ipv6-enable-ddns"></span><span id="member:dhcpproperties.use_ipv6_enable_ddns"></span>

<h3 id="field-use-ipv6-enable-ddns"><code>use_ipv6_enable_ddns</code></h3>

<p>Use flag for: ipv6_enable_ddns</p>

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



#### use_ipv6_enable_ddns examples

<div class="field-examples" data-field-example="field-use-ipv6-enable-ddns">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_ipv6_enable_ddns": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ipv6-enable-gss-tsig">
<span id="use-ipv6-enable-gss-tsig"></span><span id="member-dhcpproperties-use-ipv6-enable-gss-tsig"></span><span id="member:dhcpproperties.use_ipv6_enable_gss_tsig"></span>

<h3 id="field-use-ipv6-enable-gss-tsig"><code>use_ipv6_enable_gss_tsig</code></h3>

<p>Use flag for: ipv6_kdc_server
, ipv6_enable_gss_tsig</p>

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



#### use_ipv6_enable_gss_tsig examples

<div class="field-examples" data-field-example="field-use-ipv6-enable-gss-tsig">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_ipv6_enable_gss_tsig": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ipv6-enable-retry-updates">
<span id="use-ipv6-enable-retry-updates"></span><span id="member-dhcpproperties-use-ipv6-enable-retry-updates"></span><span id="member:dhcpproperties.use_ipv6_enable_retry_updates"></span>

<h3 id="field-use-ipv6-enable-retry-updates"><code>use_ipv6_enable_retry_updates</code></h3>

<p>Use flag for: ipv6_enable_retry_updates
, ipv6_retry_updates_interval</p>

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



#### use_ipv6_enable_retry_updates examples

<div class="field-examples" data-field-example="field-use-ipv6-enable-retry-updates">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_ipv6_enable_retry_updates": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ipv6-generate-hostname">
<span id="use-ipv6-generate-hostname"></span><span id="member-dhcpproperties-use-ipv6-generate-hostname"></span><span id="member:dhcpproperties.use_ipv6_generate_hostname"></span>

<h3 id="field-use-ipv6-generate-hostname"><code>use_ipv6_generate_hostname</code></h3>

<p>Use flag for: ipv6_generate_hostname</p>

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



#### use_ipv6_generate_hostname examples

<div class="field-examples" data-field-example="field-use-ipv6-generate-hostname">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_ipv6_generate_hostname": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ipv6-gss-tsig-keys">
<span id="use-ipv6-gss-tsig-keys"></span><span id="member-dhcpproperties-use-ipv6-gss-tsig-keys"></span><span id="member:dhcpproperties.use_ipv6_gss_tsig_keys"></span>

<h3 id="field-use-ipv6-gss-tsig-keys"><code>use_ipv6_gss_tsig_keys</code></h3>

<p>Use flag for: ipv6_gss_tsig_keys</p>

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



#### use_ipv6_gss_tsig_keys examples

<div class="field-examples" data-field-example="field-use-ipv6-gss-tsig-keys">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_ipv6_gss_tsig_keys": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ipv6-lease-scavenging">
<span id="use-ipv6-lease-scavenging"></span><span id="member-dhcpproperties-use-ipv6-lease-scavenging"></span><span id="member:dhcpproperties.use_ipv6_lease_scavenging"></span>

<h3 id="field-use-ipv6-lease-scavenging"><code>use_ipv6_lease_scavenging</code></h3>

<p>Use flag for: ipv6_enable_lease_scavenging
, ipv6_lease_scavenging_time, ipv6_remember_expired_client_association</p>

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



#### use_ipv6_lease_scavenging examples

<div class="field-examples" data-field-example="field-use-ipv6-lease-scavenging">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_ipv6_lease_scavenging": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ipv6-microsoft-code-page">
<span id="use-ipv6-microsoft-code-page"></span><span id="member-dhcpproperties-use-ipv6-microsoft-code-page"></span><span id="member:dhcpproperties.use_ipv6_microsoft_code_page"></span>

<h3 id="field-use-ipv6-microsoft-code-page"><code>use_ipv6_microsoft_code_page</code></h3>

<p>Use flag for: ipv6_microsoft_code_page</p>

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



#### use_ipv6_microsoft_code_page examples

<div class="field-examples" data-field-example="field-use-ipv6-microsoft-code-page">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_ipv6_microsoft_code_page": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ipv6-options">
<span id="use-ipv6-options"></span><span id="member-dhcpproperties-use-ipv6-options"></span><span id="member:dhcpproperties.use_ipv6_options"></span>

<h3 id="field-use-ipv6-options"><code>use_ipv6_options</code></h3>

<p>Use flag for: ipv6_options</p>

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



#### use_ipv6_options examples

<div class="field-examples" data-field-example="field-use-ipv6-options">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_ipv6_options": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ipv6-recycle-leases">
<span id="use-ipv6-recycle-leases"></span><span id="member-dhcpproperties-use-ipv6-recycle-leases"></span><span id="member:dhcpproperties.use_ipv6_recycle_leases"></span>

<h3 id="field-use-ipv6-recycle-leases"><code>use_ipv6_recycle_leases</code></h3>

<p>Use flag for: ipv6_recycle_leases</p>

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



#### use_ipv6_recycle_leases examples

<div class="field-examples" data-field-example="field-use-ipv6-recycle-leases">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_ipv6_recycle_leases": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ipv6-update-dns-on-lease-renewal">
<span id="use-ipv6-update-dns-on-lease-renewal"></span><span id="member-dhcpproperties-use-ipv6-update-dns-on-lease-renewal"></span><span id="member:dhcpproperties.use_ipv6_update_dns_on_lease_renewal"></span>

<h3 id="field-use-ipv6-update-dns-on-lease-renewal"><code>use_ipv6_update_dns_on_lease_renewal</code></h3>

<p>Use flag for: ipv6_update_dns_on_lease_renewal</p>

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



#### use_ipv6_update_dns_on_lease_renewal examples

<div class="field-examples" data-field-example="field-use-ipv6-update-dns-on-lease-renewal">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_ipv6_update_dns_on_lease_renewal": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-lease-per-client-settings">
<span id="use-lease-per-client-settings"></span><span id="member-dhcpproperties-use-lease-per-client-settings"></span><span id="member:dhcpproperties.use_lease_per_client_settings"></span>

<h3 id="field-use-lease-per-client-settings"><code>use_lease_per_client_settings</code></h3>

<p>Use flag for: lease_per_client_settings</p>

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



#### use_lease_per_client_settings examples

<div class="field-examples" data-field-example="field-use-lease-per-client-settings">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_lease_per_client_settings": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-lease-scavenge-time">
<span id="use-lease-scavenge-time"></span><span id="member-dhcpproperties-use-lease-scavenge-time"></span><span id="member:dhcpproperties.use_lease_scavenge_time"></span>

<h3 id="field-use-lease-scavenge-time"><code>use_lease_scavenge_time</code></h3>

<p>Use flag for: lease_scavenge_time</p>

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



#### use_lease_scavenge_time examples

<div class="field-examples" data-field-example="field-use-lease-scavenge-time">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_lease_scavenge_time": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-log-lease-events">
<span id="use-log-lease-events"></span><span id="member-dhcpproperties-use-log-lease-events"></span><span id="member:dhcpproperties.use_log_lease_events"></span>

<h3 id="field-use-log-lease-events"><code>use_log_lease_events</code></h3>

<p>Use flag for: log_lease_events</p>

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



#### use_log_lease_events examples

<div class="field-examples" data-field-example="field-use-log-lease-events">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_log_lease_events": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-logic-filter-rules">
<span id="use-logic-filter-rules"></span><span id="member-dhcpproperties-use-logic-filter-rules"></span><span id="member:dhcpproperties.use_logic_filter_rules"></span>

<h3 id="field-use-logic-filter-rules"><code>use_logic_filter_rules</code></h3>

<p>Use flag for: logic_filter_rules</p>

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



#### use_logic_filter_rules examples

<div class="field-examples" data-field-example="field-use-logic-filter-rules">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_logic_filter_rules": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-microsoft-code-page">
<span id="use-microsoft-code-page"></span><span id="member-dhcpproperties-use-microsoft-code-page"></span><span id="member:dhcpproperties.use_microsoft_code_page"></span>

<h3 id="field-use-microsoft-code-page"><code>use_microsoft_code_page</code></h3>

<p>Use flag for: microsoft_code_page</p>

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



#### use_microsoft_code_page examples

<div class="field-examples" data-field-example="field-use-microsoft-code-page">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_microsoft_code_page": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-nextserver">
<span id="use-nextserver"></span><span id="member-dhcpproperties-use-nextserver"></span><span id="member:dhcpproperties.use_nextserver"></span>

<h3 id="field-use-nextserver"><code>use_nextserver</code></h3>

<p>Use flag for: nextserver</p>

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



#### use_nextserver examples

<div class="field-examples" data-field-example="field-use-nextserver">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_nextserver": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-options">
<span id="use-options"></span><span id="member-dhcpproperties-use-options"></span><span id="member:dhcpproperties.use_options"></span>

<h3 id="field-use-options"><code>use_options</code></h3>

<p>Use flag for: options</p>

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



#### use_options examples

<div class="field-examples" data-field-example="field-use-options">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_options": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ping-count">
<span id="use-ping-count"></span><span id="member-dhcpproperties-use-ping-count"></span><span id="member:dhcpproperties.use_ping_count"></span>

<h3 id="field-use-ping-count"><code>use_ping_count</code></h3>

<p>Use flag for: ping_count</p>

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



#### use_ping_count examples

<div class="field-examples" data-field-example="field-use-ping-count">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_ping_count": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ping-timeout">
<span id="use-ping-timeout"></span><span id="member-dhcpproperties-use-ping-timeout"></span><span id="member:dhcpproperties.use_ping_timeout"></span>

<h3 id="field-use-ping-timeout"><code>use_ping_timeout</code></h3>

<p>Use flag for: ping_timeout</p>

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



#### use_ping_timeout examples

<div class="field-examples" data-field-example="field-use-ping-timeout">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_ping_timeout": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-preferred-lifetime">
<span id="use-preferred-lifetime"></span><span id="member-dhcpproperties-use-preferred-lifetime"></span><span id="member:dhcpproperties.use_preferred_lifetime"></span>

<h3 id="field-use-preferred-lifetime"><code>use_preferred_lifetime</code></h3>

<p>Use flag for: preferred_lifetime</p>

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



#### use_preferred_lifetime examples

<div class="field-examples" data-field-example="field-use-preferred-lifetime">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_preferred_lifetime": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-prefix-length-mode">
<span id="use-prefix-length-mode"></span><span id="member-dhcpproperties-use-prefix-length-mode"></span><span id="member:dhcpproperties.use_prefix_length_mode"></span>

<h3 id="field-use-prefix-length-mode"><code>use_prefix_length_mode</code></h3>

<p>Use flag for: prefix_length_mode</p>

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



#### use_prefix_length_mode examples

<div class="field-examples" data-field-example="field-use-prefix-length-mode">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_prefix_length_mode": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-pxe-lease-time">
<span id="use-pxe-lease-time"></span><span id="member-dhcpproperties-use-pxe-lease-time"></span><span id="member:dhcpproperties.use_pxe_lease_time"></span>

<h3 id="field-use-pxe-lease-time"><code>use_pxe_lease_time</code></h3>

<p>Use flag for: pxe_lease_time</p>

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



#### use_pxe_lease_time examples

<div class="field-examples" data-field-example="field-use-pxe-lease-time">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_pxe_lease_time": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-recycle-leases">
<span id="use-recycle-leases"></span><span id="member-dhcpproperties-use-recycle-leases"></span><span id="member:dhcpproperties.use_recycle_leases"></span>

<h3 id="field-use-recycle-leases"><code>use_recycle_leases</code></h3>

<p>Use flag for: recycle_leases</p>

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



#### use_recycle_leases examples

<div class="field-examples" data-field-example="field-use-recycle-leases">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_recycle_leases": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-retry-ddns-updates">
<span id="use-retry-ddns-updates"></span><span id="member-dhcpproperties-use-retry-ddns-updates"></span><span id="member:dhcpproperties.use_retry_ddns_updates"></span>

<h3 id="field-use-retry-ddns-updates"><code>use_retry_ddns_updates</code></h3>

<p>Use flag for: ddns_retry_interval
, retry_ddns_updates</p>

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



#### use_retry_ddns_updates examples

<div class="field-examples" data-field-example="field-use-retry-ddns-updates">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_retry_ddns_updates": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-syslog-facility">
<span id="use-syslog-facility"></span><span id="member-dhcpproperties-use-syslog-facility"></span><span id="member:dhcpproperties.use_syslog_facility"></span>

<h3 id="field-use-syslog-facility"><code>use_syslog_facility</code></h3>

<p>Use flag for: syslog_facility</p>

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



#### use_syslog_facility examples

<div class="field-examples" data-field-example="field-use-syslog-facility">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_syslog_facility": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-update-dns-on-lease-renewal">
<span id="use-update-dns-on-lease-renewal"></span><span id="member-dhcpproperties-use-update-dns-on-lease-renewal"></span><span id="member:dhcpproperties.use_update_dns_on_lease_renewal"></span>

<h3 id="field-use-update-dns-on-lease-renewal"><code>use_update_dns_on_lease_renewal</code></h3>

<p>Use flag for: update_dns_on_lease_renewal</p>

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



#### use_update_dns_on_lease_renewal examples

<div class="field-examples" data-field-example="field-use-update-dns-on-lease-renewal">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_update_dns_on_lease_renewal": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-valid-lifetime">
<span id="use-valid-lifetime"></span><span id="member-dhcpproperties-use-valid-lifetime"></span><span id="member:dhcpproperties.use_valid_lifetime"></span>

<h3 id="field-use-valid-lifetime"><code>use_valid_lifetime</code></h3>

<p>Use flag for: valid_lifetime</p>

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



#### use_valid_lifetime examples

<div class="field-examples" data-field-example="field-use-valid-lifetime">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "use_valid_lifetime": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-valid-lifetime">
<span id="valid-lifetime"></span><span id="member-dhcpproperties-valid-lifetime"></span><span id="member:dhcpproperties.valid_lifetime"></span>

<h3 id="field-valid-lifetime"><code>valid_lifetime</code></h3>

<p>The valid lifetime for Grid Member DHCP.
Specifies the length of time addresses that are assigned
to DHCPv6 clients remain in the valid state.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>valid_lifetime is associated with the field <a href="/reference/objects/member-dhcpproperties/#member-dhcpproperties-use-valid-lifetime">use_valid_lifetime</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### valid_lifetime examples

<div class="field-examples" data-field-example="field-valid-lifetime">

Response field example:

```json
{
  "_ref": "member:dhcpproperties/<object-reference>",
  "valid_lifetime": 10
}
```

</div>

</section>

<div class="callout info"><strong>Function calls:</strong> Call object functions with <code>POST</code> and the method-specific <code>_function</code> option. Supply documented input fields either as query arguments or in the request body, but not both. See the <a href="/getting-started/methods/#function-calls">function-call method guide</a> for the general request pattern; the function sections below remain the authoritative source for object-specific inputs, outputs, and restrictions.</div>

<section id="function-calls">
<h2>Function Calls</h2>
<section id="clear-nac-auth-cache">
<a id="member-dhcpproperties-clear-nac-auth-cache"></a><h3>clear_nac_auth_cache</h3>
<p>Use this function to clear the NAC authentication cache.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>mac_address</strong> ( String. )
The MAC address used to clear specific authentication cache entry.
If the MAC address is not present, the entire authentication cache is
cleared.
The default value is “None”.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="purge-ifmap-data">
<a id="member-dhcpproperties-purge-ifmap-data"></a><h3>purge_ifmap_data</h3>
<p>Use this function to purge IF-MAP data published by the member.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
</section>

## Examples

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-375-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-375-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-375-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-375-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-375-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-375-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-375-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-375-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-375-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-375-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-375-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-375-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-375-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-375-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/member:dhcpproperties?_return_fields=host_name%2Cipv4addr%2Cipv6addr&_max_results=25"
```

</div>
<div id="tabs-375-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-375-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/member:dhcpproperties?_return_fields=host_name%2Cipv4addr%2Cipv6addr&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-375-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-375-python-tab" data-language="python">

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
    "member:dhcpproperties",
    params={"_return_fields": "host_name,ipv4addr,ipv6addr", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-375-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-375-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/member:dhcpproperties?_return_fields=host_name%2Cipv4addr%2Cipv6addr&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-375-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-375-go-tab" data-language="go">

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

    object := newWAPIObject("member:dhcpproperties", []string{"host_name", "ipv4addr", "ipv6addr"}, nil)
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
<div id="tabs-375-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-375-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/member:dhcpproperties", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "host_name,ipv4addr,ipv6addr"), ("_max_results", "25")])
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
    "_ref": "member:dhcpproperties/<object-reference>",
    "auth_server_group": "<auth_server_group>"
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
<tr class="row-even"><td><p>auth_server_group</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>authn_captive_portal</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>authn_captive_portal_authenticated_filter</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>authn_captive_portal_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>authn_captive_portal_guest_filter</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>authn_server_group_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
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
<tr class="row-odd"><td><p>ddns_domainname</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ddns_generate_hostname</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ddns_retry_interval</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ddns_server_always_updates</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ddns_ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ddns_update_fixed_addresses</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ddns_use_option81</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ddns_zone_primaries</p></td>
<td><p>[struct]</p></td>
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
<tr class="row-even"><td><p>dhcp_utilization</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dhcp_utilization_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns_update_style</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dynamic_hosts</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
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
<tr class="row-even"><td><p>enable_dhcp</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_dhcp_on_ipv6_lan2</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_dhcp_on_lan2</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_dhcp_thresholds</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_dhcpv6_service</p></td>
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
<tr class="row-even"><td><p>enable_snmp_warnings</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>extattrs</p></td>
<td><p>Extattr</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>ext</p></td>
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
<tr class="row-odd"><td><p>host_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>hostname_rewrite_policy</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ignore_dhcp_option_list_request</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ignore_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ignore_mac_addresses</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>immediate_fa_configuration</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv4addr</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_ddns_domainname</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_ddns_enable_option_fqdn</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_ddns_hostname</p></td>
<td><p>String</p></td>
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
<tr class="row-odd"><td><p>ipv6_dns_update_style</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_domain_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_domain_name_servers</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_enable_ddns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_enable_gss_tsig</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_enable_lease_scavenging</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_enable_retry_updates</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_generate_hostname</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_gss_tsig_keys</p></td>
<td><p>[obj]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_kdc_server</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_lease_scavenging_time</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_microsoft_code_page</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_options</p></td>
<td><p>[struct]</p></td>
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
<tr class="row-odd"><td><p>ipv6_server_duid</p></td>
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
<tr class="row-odd"><td><p>ipv6addr</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>kdc_server</p></td>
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
<tr class="row-odd"><td><p>pxe_lease_time</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>recycle_leases</p></td>
<td><p>Bool</p></td>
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
<tr class="row-even"><td><p>static_hosts</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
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
<tr class="row-even"><td><p>total_hosts</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>update_dns_on_lease_renewal</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_authority</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_bootfile</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_bootserver</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ddns_domainname</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ddns_generate_hostname</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ddns_ttl</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ddns_update_fixed_addresses</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ddns_use_option81</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_deny_bootp</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_dns_update_style</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_email_list</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_enable_ddns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_enable_dhcp_thresholds</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_enable_fingerprint</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_enable_gss_tsig</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_enable_hostname_rewrite</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_enable_leasequery</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_enable_one_lease_per_client</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_gss_tsig_keys</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ignore_dhcp_option_list_request</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ignore_id</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_immediate_fa_configuration</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ipv6_ddns_domainname</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ipv6_ddns_enable_option_fqdn</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ipv6_ddns_hostname</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ipv6_ddns_ttl</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ipv6_dns_update_style</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ipv6_domain_name</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ipv6_domain_name_servers</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ipv6_enable_ddns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ipv6_enable_gss_tsig</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ipv6_enable_retry_updates</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ipv6_generate_hostname</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ipv6_gss_tsig_keys</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ipv6_lease_scavenging</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ipv6_microsoft_code_page</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ipv6_options</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ipv6_recycle_leases</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ipv6_update_dns_on_lease_renewal</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_lease_per_client_settings</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_lease_scavenge_time</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_log_lease_events</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_logic_filter_rules</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_microsoft_code_page</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_nextserver</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_options</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ping_count</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ping_timeout</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_preferred_lifetime</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_prefix_length_mode</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_pxe_lease_time</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_recycle_leases</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_retry_ddns_updates</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_syslog_facility</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_update_dns_on_lease_renewal</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_valid_lifetime</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>valid_lifetime</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
