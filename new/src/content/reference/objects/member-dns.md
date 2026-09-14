---
layout: "layouts/object.njk"
title: "member:dns : Member DNS object."
objectName: "member:dns"
objectTitle: "Member DNS object"
description: "The Grid Member DNS object can be used to configure DNS properties for a Grid member, including enabling or disabling DNS services and other DNS service related parameters. Grid service configurations are inherited by all members. UNBOUND support has been deprecated from NIOS 9.0 onwards."
sourcePath: "objects/member.dns.html"
permalink: "/reference/objects/member-dns/index.html"
---

<span id="module-member:dns"></span><span id="member-dns-member-dns-object"></span>

## Object reference

<p>References to member:dns are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of a Member DNS object reference has the following components:</p>
<blockquote><ul>
<li><p>Name of Member DNS</p></li>
</ul>
</blockquote>
<p>Example: member:dns/ZG5zLm5ldHdvcmtfdmlldyQxMTk:Infoblox</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/member:dns` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |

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
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

This object has no required create fields documented in the source reference, or creation is not supported.

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`add_client_ip_mac_options`](#field-add-client-ip-mac-options) | Bool. | Optional/conditional | Yes | Yes | No |
| [`additional_ip_list`](#field-additional-ip-list) | String array. | Optional/conditional | Yes | Yes | No |
| [`additional_ip_list_struct`](#field-additional-ip-list-struct) | A/An <a href="/reference/structs/#struct-member-dnsip">Member DNS additional IP structure</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`allow_gss_tsig_zone_updates`](#field-allow-gss-tsig-zone-updates) | Bool. | Optional/conditional | Yes | Yes | No |
| [`allow_query`](#field-allow-query) | One of the following: <a href="/reference/structs/#struct-addressac">Address ac</a> struct, <a href="/reference/structs/#struct-tsigac">TSIG ac</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`allow_recursive_query`](#field-allow-recursive-query) | Bool. | Optional/conditional | Yes | Yes | No |
| [`allow_transfer`](#field-allow-transfer) | One of the following: <a href="/reference/structs/#struct-addressac">Address ac</a> struct, <a href="/reference/structs/#struct-tsigac">TSIG ac</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`allow_update`](#field-allow-update) | One of the following: <a href="/reference/structs/#struct-addressac">Address ac</a> struct, <a href="/reference/structs/#struct-tsigac">TSIG ac</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`anonymize_response_logging`](#field-anonymize-response-logging) | Bool. | Optional/conditional | Yes | Yes | No |
| [`atc_fwd_enable`](#field-atc-fwd-enable) | Bool. | Optional/conditional | Yes | Yes | No |
| [`attack_mitigation`](#field-attack-mitigation) | A/An <a href="/reference/structs/#struct-grid-attackmitigation">DNS Attack Mitigation object</a> struct. | Optional/conditional | Yes | Yes | No |
| [`auto_blackhole`](#field-auto-blackhole) | A/An <a href="/reference/structs/#struct-grid-autoblackhole">DNS Auto Blackhole settings</a> struct. | Optional/conditional | Yes | Yes | No |
| [`auto_create_a_and_ptr_for_lan2`](#field-auto-create-a-and-ptr-for-lan2) | Bool. | Optional/conditional | Yes | Yes | No |
| [`auto_create_aaaa_and_ipv6ptr_for_lan2`](#field-auto-create-aaaa-and-ipv6ptr-for-lan2) | Bool. | Optional/conditional | Yes | Yes | No |
| [`auto_sort_views`](#field-auto-sort-views) | Bool. | Optional/conditional | Yes | Yes | No |
| [`bind_check_names_policy`](#field-bind-check-names-policy) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>FAIL</p></li> <li><p>WARN</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`bind_hostname_directive`](#field-bind-hostname-directive) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>HOSTNAME</p></li> <li><p>NONE</p></li> <li><p>USER_DEFINED</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`bind_hostname_directive_fqdn`](#field-bind-hostname-directive-fqdn) | String. | Optional/conditional | Yes | Yes | No |
| [`blackhole_list`](#field-blackhole-list) | One of the following: <a href="/reference/structs/#struct-addressac">Address ac</a> struct, <a href="/reference/structs/#struct-tsigac">TSIG ac</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`blacklist_action`](#field-blacklist-action) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>REDIRECT</p></li> <li><p>REFUSE</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`blacklist_log_query`](#field-blacklist-log-query) | Bool. | Optional/conditional | Yes | Yes | No |
| [`blacklist_redirect_addresses`](#field-blacklist-redirect-addresses) | String array. | Optional/conditional | Yes | Yes | No |
| [`blacklist_redirect_ttl`](#field-blacklist-redirect-ttl) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`blacklist_rulesets`](#field-blacklist-rulesets) | String array. | Optional/conditional | Yes | Yes | No |
| [`capture_dns_queries_on_all_domains`](#field-capture-dns-queries-on-all-domains) | Bool. | Optional/conditional | Yes | Yes | No |
| [`check_names_for_ddns_and_zone_transfer`](#field-check-names-for-ddns-and-zone-transfer) | Bool. | Optional/conditional | Yes | Yes | No |
| [`copy_client_ip_mac_options`](#field-copy-client-ip-mac-options) | Bool. | Optional/conditional | Yes | Yes | No |
| [`copy_xfer_to_notify`](#field-copy-xfer-to-notify) | Bool. | Optional/conditional | Yes | Yes | No |
| [`custom_root_name_servers`](#field-custom-root-name-servers) | A/An <a href="/reference/structs/#struct-extserver">External Server</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`disable_edns`](#field-disable-edns) | Bool. | Optional/conditional | Yes | Yes | No |
| [`dns64_groups`](#field-dns64-groups) | String array. | Optional/conditional | Yes | Yes | No |
| [`dns_cache_acceleration_status`](#field-dns-cache-acceleration-status) | String. | Optional/conditional | Yes | No | No |
| [`dns_cache_acceleration_ttl`](#field-dns-cache-acceleration-ttl) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`dns_health_check_anycast_control`](#field-dns-health-check-anycast-control) | Bool. | Optional/conditional | Yes | Yes | No |
| [`dns_health_check_domain_list`](#field-dns-health-check-domain-list) | String array. | Optional/conditional | Yes | Yes | No |
| [`dns_health_check_interval`](#field-dns-health-check-interval) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`dns_health_check_recursion_flag`](#field-dns-health-check-recursion-flag) | Bool. | Optional/conditional | Yes | Yes | No |
| [`dns_health_check_retries`](#field-dns-health-check-retries) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`dns_health_check_timeout`](#field-dns-health-check-timeout) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`dns_notify_transfer_source`](#field-dns-notify-transfer-source) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>ANY</p></li> <li><p>IP</p></li> <li><p>LAN2</p></li> <li><p>MGMT</p></li> <li><p>VIP</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`dns_notify_transfer_source_address`](#field-dns-notify-transfer-source-address) | String. | Optional/conditional | Yes | Yes | No |
| [`dns_over_tls_service`](#field-dns-over-tls-service) | Bool. | Optional/conditional | Yes | Yes | No |
| [`dns_query_capture_file_time_limit`](#field-dns-query-capture-file-time-limit) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`dns_query_source_address`](#field-dns-query-source-address) | String. | Optional/conditional | Yes | Yes | No |
| [`dns_query_source_interface`](#field-dns-query-source-interface) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>ANY</p></li> <li><p>IP</p></li> <li><p>LAN2</p></li> <li><p>MGMT</p></li> <li><p>VIP</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`dns_view_address_settings`](#field-dns-view-address-settings) | A/An <a href="/reference/structs/#struct-setting-viewaddress">Notify and query source settings</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`dnssec_blacklist_enabled`](#field-dnssec-blacklist-enabled) | Bool. | Optional/conditional | Yes | Yes | No |
| [`dnssec_dns64_enabled`](#field-dnssec-dns64-enabled) | Bool. | Optional/conditional | Yes | Yes | No |
| [`dnssec_enabled`](#field-dnssec-enabled) | Bool. | Optional/conditional | Yes | Yes | No |
| [`dnssec_expired_signatures_enabled`](#field-dnssec-expired-signatures-enabled) | Bool. | Optional/conditional | Yes | Yes | No |
| [`dnssec_negative_trust_anchors`](#field-dnssec-negative-trust-anchors) | String array. | Optional/conditional | Yes | Yes | No |
| [`dnssec_nxdomain_enabled`](#field-dnssec-nxdomain-enabled) | Bool. | Optional/conditional | Yes | Yes | No |
| [`dnssec_rpz_enabled`](#field-dnssec-rpz-enabled) | Bool. | Optional/conditional | Yes | Yes | No |
| [`dnssec_trusted_keys`](#field-dnssec-trusted-keys) | A/An <a href="/reference/structs/#struct-dnssectrustedkey">DNSSEC Trusted Key</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`dnssec_validation_enabled`](#field-dnssec-validation-enabled) | Bool. | Optional/conditional | Yes | Yes | No |
| [`dnstap_setting`](#field-dnstap-setting) | A/An <a href="/reference/structs/#struct-dnstapsetting">DNSTAP Setting</a> struct. | Optional/conditional | Yes | Yes | No |
| [`doh_https_session_duration`](#field-doh-https-session-duration) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`doh_service`](#field-doh-service) | Bool. | Optional/conditional | Yes | Yes | No |
| [`domains_to_capture_dns_queries`](#field-domains-to-capture-dns-queries) | String array. | Optional/conditional | Yes | Yes | No |
| [`dtc_dns_queries_specific_behavior`](#field-dtc-dns-queries-specific-behavior) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>DNS_RESPONSE_IF_NO_DTC</p></li> <li><p>DROP_LBDN_MATCHED_QUERY</p></li> <li><p>DTC_RESPONSE_ANYWAY</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`dtc_edns_prefer_client_subnet`](#field-dtc-edns-prefer-client-subnet) | Bool. | Optional/conditional | Yes | Yes | No |
| [`dtc_health_source`](#field-dtc-health-source) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>ANY</p></li> <li><p>IP</p></li> <li><p>LAN2</p></li> <li><p>MGMT</p></li> <li><p>VIP</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`dtc_health_source_address`](#field-dtc-health-source-address) | String. | Optional/conditional | Yes | Yes | No |
| [`edns_udp_size`](#field-edns-udp-size) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`enable_blackhole`](#field-enable-blackhole) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_blacklist`](#field-enable-blacklist) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_capture_dns_queries`](#field-enable-capture-dns-queries) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_capture_dns_responses`](#field-enable-capture-dns-responses) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_dns`](#field-enable-dns) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_dns64`](#field-enable-dns64) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_dns_cache_acceleration`](#field-enable-dns-cache-acceleration) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_dns_health_check`](#field-enable-dns-health-check) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_dnstap_queries`](#field-enable-dnstap-queries) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_dnstap_responses`](#field-enable-dnstap-responses) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_dnstap_violations_tls`](#field-enable-dnstap-violations-tls) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_excluded_domain_names`](#field-enable-excluded-domain-names) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_fixed_rrset_order_fqdns`](#field-enable-fixed-rrset-order-fqdns) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_ftc`](#field-enable-ftc) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_gss_tsig`](#field-enable-gss-tsig) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_notify_source_port`](#field-enable-notify-source-port) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_query_rewrite`](#field-enable-query-rewrite) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_query_source_port`](#field-enable-query-source-port) | Bool. | Optional/conditional | Yes | Yes | No |
| [`excluded_domain_names`](#field-excluded-domain-names) | String array. | Optional/conditional | Yes | Yes | No |
| [`extattrs`](#field-extattrs) | Extensible attributes.</p> <p>This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. | Optional/conditional | Yes | Yes | Yes |
| [`file_transfer_setting`](#field-file-transfer-setting) | A/An <a href="/reference/structs/#struct-filetransfersetting">File Transfer Setting</a> struct. | Optional/conditional | Yes | Yes | No |
| [`filter_aaaa`](#field-filter-aaaa) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>BREAK_DNSSEC</p></li> <li><p>NO</p></li> <li><p>YES</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`filter_aaaa_list`](#field-filter-aaaa-list) | A/An <a href="/reference/structs/#struct-addressac">Address ac</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`fixed_rrset_order_fqdns`](#field-fixed-rrset-order-fqdns) | A/An <a href="/reference/structs/#struct-grid-dns-fixedrrsetorderfqdn">Fixed RRset order FQDN</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`forward_only`](#field-forward-only) | Bool. | Optional/conditional | Yes | Yes | No |
| [`forward_updates`](#field-forward-updates) | Bool. | Optional/conditional | Yes | Yes | No |
| [`forwarders`](#field-forwarders) | String array. | Optional/conditional | Yes | Yes | No |
| [`ftc_expired_record_timeout`](#field-ftc-expired-record-timeout) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`ftc_expired_record_ttl`](#field-ftc-expired-record-ttl) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`glue_record_addresses`](#field-glue-record-addresses) | A/An <a href="/reference/structs/#struct-member-dnsgluerecordaddr">‘Member DNS glue record address</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`gss_tsig_keys`](#field-gss-tsig-keys) | A/An <a href="#legacy-link">kerberoskey</a> object array.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | Yes | No |
| [`host_name`](#field-host-name) | String. | Optional/conditional | Yes | No | Yes |
| [`ipv4addr`](#field-ipv4addr) | String. | Optional/conditional | Yes | No | Yes |
| [`ipv6_glue_record_addresses`](#field-ipv6-glue-record-addresses) | A/An <a href="/reference/structs/#struct-member-dnsgluerecordaddr">‘Member DNS glue record address</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`ipv6addr`](#field-ipv6addr) | String. | Optional/conditional | Yes | No | Yes |
| [`logging_categories`](#field-logging-categories) | A/An <a href="/reference/structs/#struct-grid-loggingcategories">Grid logging setting information</a> struct. | Optional/conditional | Yes | Yes | No |
| [`max_cache_ttl`](#field-max-cache-ttl) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`max_cached_lifetime`](#field-max-cached-lifetime) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`max_ncache_ttl`](#field-max-ncache-ttl) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`max_udp_size`](#field-max-udp-size) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`minimal_resp`](#field-minimal-resp) | Bool. | Optional/conditional | Yes | Yes | No |
| [`notify_delay`](#field-notify-delay) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`notify_source_port`](#field-notify-source-port) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`nxdomain_log_query`](#field-nxdomain-log-query) | Bool. | Optional/conditional | Yes | Yes | No |
| [`nxdomain_redirect`](#field-nxdomain-redirect) | Bool. | Optional/conditional | Yes | Yes | No |
| [`nxdomain_redirect_addresses`](#field-nxdomain-redirect-addresses) | String array. | Optional/conditional | Yes | Yes | No |
| [`nxdomain_redirect_addresses_v6`](#field-nxdomain-redirect-addresses-v6) | String array. | Optional/conditional | Yes | Yes | No |
| [`nxdomain_redirect_ttl`](#field-nxdomain-redirect-ttl) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`nxdomain_rulesets`](#field-nxdomain-rulesets) | String array. | Optional/conditional | Yes | Yes | No |
| [`query_source_port`](#field-query-source-port) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`record_name_policy`](#field-record-name-policy) | String. | Optional/conditional | Yes | Yes | No |
| [`recursive_client_limit`](#field-recursive-client-limit) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`recursive_query_list`](#field-recursive-query-list) | A/An <a href="/reference/structs/#struct-addressac">Address ac</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`recursive_resolver`](#field-recursive-resolver) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>BIND</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`resolver_query_timeout`](#field-resolver-query-timeout) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`response_rate_limiting`](#field-response-rate-limiting) | A/An <a href="/reference/structs/#struct-grid-responseratelimiting">DNS Response Rate Limiting</a> struct. | Optional/conditional | Yes | Yes | No |
| [`root_name_server_type`](#field-root-name-server-type) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>CUSTOM</p></li> <li><p>INTERNET</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`rpz_disable_nsdname_nsip`](#field-rpz-disable-nsdname-nsip) | Bool. | Optional/conditional | Yes | Yes | No |
| [`rpz_drop_ip_rule_enabled`](#field-rpz-drop-ip-rule-enabled) | Bool. | Optional/conditional | Yes | Yes | No |
| [`rpz_drop_ip_rule_min_prefix_length_ipv4`](#field-rpz-drop-ip-rule-min-prefix-length-ipv4) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`rpz_drop_ip_rule_min_prefix_length_ipv6`](#field-rpz-drop-ip-rule-min-prefix-length-ipv6) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`rpz_qname_wait_recurse`](#field-rpz-qname-wait-recurse) | Bool. | Optional/conditional | Yes | Yes | No |
| [`serial_query_rate`](#field-serial-query-rate) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`server_id_directive`](#field-server-id-directive) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>HOSTNAME</p></li> <li><p>NONE</p></li> <li><p>USER_DEFINED</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`server_id_directive_string`](#field-server-id-directive-string) | String. | Optional/conditional | Yes | Yes | No |
| [`skip_in_grid_rpz_queries`](#field-skip-in-grid-rpz-queries) | Bool. | Optional/conditional | Yes | Yes | No |
| [`sortlist`](#field-sortlist) | A/An <a href="/reference/structs/#struct-sortlist">DNS Sortlist</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`store_locally`](#field-store-locally) | Bool. | Optional/conditional | Yes | Yes | No |
| [`syslog_facility`](#field-syslog-facility) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>DAEMON</p></li> <li><p>LOCAL0</p></li> <li><p>LOCAL1</p></li> <li><p>LOCAL2</p></li> <li><p>LOCAL3</p></li> <li><p>LOCAL4</p></li> <li><p>LOCAL5</p></li> <li><p>LOCAL6</p></li> <li><p>LOCAL7</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`tcp_idle_timeout`](#field-tcp-idle-timeout) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`tls_session_duration`](#field-tls-session-duration) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`transfer_excluded_servers`](#field-transfer-excluded-servers) | String array. | Optional/conditional | Yes | Yes | No |
| [`transfer_format`](#field-transfer-format) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>MANY_ANSWERS</p></li> <li><p>ONE_ANSWER</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`transfers_in`](#field-transfers-in) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`transfers_out`](#field-transfers-out) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`transfers_per_ns`](#field-transfers-per-ns) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`upstream_address_family_preference`](#field-upstream-address-family-preference) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>ANY</p></li> <li><p>IPV4</p></li> <li><p>IPV6</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`use_add_client_ip_mac_options`](#field-use-add-client-ip-mac-options) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_allow_query`](#field-use-allow-query) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_allow_transfer`](#field-use-allow-transfer) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_attack_mitigation`](#field-use-attack-mitigation) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_auto_blackhole`](#field-use-auto-blackhole) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_bind_hostname_directive`](#field-use-bind-hostname-directive) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_blackhole`](#field-use-blackhole) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_blacklist`](#field-use-blacklist) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_capture_dns_queries_on_all_domains`](#field-use-capture-dns-queries-on-all-domains) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_copy_client_ip_mac_options`](#field-use-copy-client-ip-mac-options) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_copy_xfer_to_notify`](#field-use-copy-xfer-to-notify) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_disable_edns`](#field-use-disable-edns) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_dns64`](#field-use-dns64) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_dns_cache_acceleration_ttl`](#field-use-dns-cache-acceleration-ttl) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_dns_health_check`](#field-use-dns-health-check) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_dnssec`](#field-use-dnssec) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_dnstap_setting`](#field-use-dnstap-setting) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_dtc_dns_queries_specific_behavior`](#field-use-dtc-dns-queries-specific-behavior) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_dtc_edns_prefer_client_subnet`](#field-use-dtc-edns-prefer-client-subnet) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_edns_udp_size`](#field-use-edns-udp-size) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_enable_capture_dns`](#field-use-enable-capture-dns) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_enable_excluded_domain_names`](#field-use-enable-excluded-domain-names) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_enable_gss_tsig`](#field-use-enable-gss-tsig) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_enable_query_rewrite`](#field-use-enable-query-rewrite) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_filter_aaaa`](#field-use-filter-aaaa) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_fixed_rrset_order_fqdns`](#field-use-fixed-rrset-order-fqdns) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_forward_updates`](#field-use-forward-updates) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_forwarders`](#field-use-forwarders) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ftc`](#field-use-ftc) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_gss_tsig_keys`](#field-use-gss-tsig-keys) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_lan2_ipv6_port`](#field-use-lan2-ipv6-port) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_lan2_port`](#field-use-lan2-port) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_lan_ipv6_port`](#field-use-lan-ipv6-port) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_lan_port`](#field-use-lan-port) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_logging_categories`](#field-use-logging-categories) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_max_cache_ttl`](#field-use-max-cache-ttl) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_max_cached_lifetime`](#field-use-max-cached-lifetime) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_max_ncache_ttl`](#field-use-max-ncache-ttl) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_max_udp_size`](#field-use-max-udp-size) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_mgmt_ipv6_port`](#field-use-mgmt-ipv6-port) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_mgmt_port`](#field-use-mgmt-port) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_notify_delay`](#field-use-notify-delay) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_nxdomain_redirect`](#field-use-nxdomain-redirect) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_record_name_policy`](#field-use-record-name-policy) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_recursive_client_limit`](#field-use-recursive-client-limit) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_recursive_query_setting`](#field-use-recursive-query-setting) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_resolver_query_timeout`](#field-use-resolver-query-timeout) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_response_rate_limiting`](#field-use-response-rate-limiting) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_root_name_server`](#field-use-root-name-server) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_root_server_for_all_views`](#field-use-root-server-for-all-views) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_rpz_disable_nsdname_nsip`](#field-use-rpz-disable-nsdname-nsip) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_rpz_drop_ip_rule`](#field-use-rpz-drop-ip-rule) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_rpz_qname_wait_recurse`](#field-use-rpz-qname-wait-recurse) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_serial_query_rate`](#field-use-serial-query-rate) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_server_id_directive`](#field-use-server-id-directive) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_sortlist`](#field-use-sortlist) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_source_ports`](#field-use-source-ports) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_syslog_facility`](#field-use-syslog-facility) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_transfers_in`](#field-use-transfers-in) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_transfers_out`](#field-use-transfers-out) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_transfers_per_ns`](#field-use-transfers-per-ns) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_update_setting`](#field-use-update-setting) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_zone_transfer_format`](#field-use-zone-transfer-format) | Bool. | Optional/conditional | Yes | Yes | No |
| [`views`](#field-views) | String array. | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-add-client-ip-mac-options">
<span id="add-client-ip-mac-options"></span><span id="member-dns-add-client-ip-mac-options"></span><span id="member:dns.add_client_ip_mac_options"></span>

<h3 id="field-add-client-ip-mac-options"><code>add_client_ip_mac_options</code></h3>

<p>Add custom IP, MAC and DNS View name ENDS0 options to outgoing
recursive queries.</p>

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

<p>add_client_ip_mac_options is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-add-client-ip-mac-options">use_add_client_ip_mac_options</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### add_client_ip_mac_options examples

<div class="field-examples" data-field-example="field-add-client-ip-mac-options">

Request body example:

```json
{
  "add_client_ip_mac_options": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "add_client_ip_mac_options": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-additional-ip-list">
<span id="additional-ip-list"></span><span id="member-dns-additional-ip-list"></span><span id="member:dns.additional_ip_list"></span>

<h3 id="field-additional-ip-list"><code>additional_ip_list</code></h3>

<p>The list of additional IP addresses on which
DNS is enabled for a Grid member.
Only one of “additional_ip_list” or
“additional_ip_list_struct”
should be set when modifying the object.</p>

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



#### additional_ip_list examples

<div class="field-examples" data-field-example="field-additional-ip-list">

Request body example:

```json
{
  "additional_ip_list": ["<additional_ip_list>"]
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "additional_ip_list": ["<additional_ip_list>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-additional-ip-list-struct">
<span id="additional-ip-list-struct"></span><span id="member-dns-additional-ip-list-struct"></span><span id="member:dns.additional_ip_list_struct"></span>

<h3 id="field-additional-ip-list-struct"><code>additional_ip_list_struct</code></h3>

<p>The list of additional IP addresses and IP Space Discriminator
short names on which DNS is enabled for a Grid member.
Only one of “additional_ip_list” or “additional_ip_list_struct”
should be set when modifying the object.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-member-dnsip">Member DNS additional IP structure</a> struct array. |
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



#### additional_ip_list_struct examples

<div class="field-examples" data-field-example="field-additional-ip-list-struct">

Request body example:

```json
{
  "additional_ip_list_struct": ["<additional_ip_list_struct>"]
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "additional_ip_list_struct": ["<additional_ip_list_struct>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-allow-gss-tsig-zone-updates">
<span id="allow-gss-tsig-zone-updates"></span><span id="member-dns-allow-gss-tsig-zone-updates"></span><span id="member:dns.allow_gss_tsig_zone_updates"></span>

<h3 id="field-allow-gss-tsig-zone-updates"><code>allow_gss_tsig_zone_updates</code></h3>

<p>Determines whether the GSS-TSIG zone updates is enabled for the
Grid member.</p>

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

<p>allow_gss_tsig_zone_updates is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-update-setting">use_update_setting</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "member:dns/<object-reference>",
  "allow_gss_tsig_zone_updates": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-allow-query">
<span id="allow-query"></span><span id="member-dns-allow-query"></span><span id="member:dns.allow_query"></span>

<h3 id="field-allow-query"><code>allow_query</code></h3>

<p>Determines if queries from specified IPv4 or IPv6 addresses and
networks are enabled or not. The appliance can also use Transaction
Signature (TSIG) keys to authenticate the queries. This setting
overrides the Grid query settings.</p>

| Attribute | Value |
|---|---|
| Type | One of the following: <a href="/reference/structs/#struct-addressac">Address ac</a> struct, <a href="/reference/structs/#struct-tsigac">TSIG ac</a> struct array. |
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

<p>allow_query is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-allow-query">use_allow_query</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "member:dns/<object-reference>",
  "allow_query": ["<allow_query>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-allow-recursive-query">
<span id="allow-recursive-query"></span><span id="member-dns-allow-recursive-query"></span><span id="member:dns.allow_recursive_query"></span>

<h3 id="field-allow-recursive-query"><code>allow_recursive_query</code></h3>

<p>Determines if the responses to recursive queries is enabled or not.
This setting overrides Grid recursive query settings.</p>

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

<p>allow_recursive_query is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-recursive-query-setting">use_recursive_query_setting</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### allow_recursive_query examples

<div class="field-examples" data-field-example="field-allow-recursive-query">

Request body example:

```json
{
  "allow_recursive_query": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "allow_recursive_query": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-allow-transfer">
<span id="allow-transfer"></span><span id="member-dns-allow-transfer"></span><span id="member:dns.allow_transfer"></span>

<h3 id="field-allow-transfer"><code>allow_transfer</code></h3>

<p>Allows or rejects zone transfers from specified IPv4 or IPv6 addresses
and networks or allows transfers from hosts authenticated by
Transaction signature (TSIG) key. This setting overrides the
Grid zone transfer settings.</p>

| Attribute | Value |
|---|---|
| Type | One of the following: <a href="/reference/structs/#struct-addressac">Address ac</a> struct, <a href="/reference/structs/#struct-tsigac">TSIG ac</a> struct array. |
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

<p>allow_transfer is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-allow-transfer">use_allow_transfer</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "member:dns/<object-reference>",
  "allow_transfer": ["<allow_transfer>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-allow-update">
<span id="allow-update"></span><span id="member-dns-allow-update"></span><span id="member:dns.allow_update"></span>

<h3 id="field-allow-update"><code>allow_update</code></h3>

<p>Allows or rejects dynamic updates from specified IPv4 or
IPv6 addresses, networks or from host authenticated by TSIG key.
This setting overrides Grid update settings.</p>

| Attribute | Value |
|---|---|
| Type | One of the following: <a href="/reference/structs/#struct-addressac">Address ac</a> struct, <a href="/reference/structs/#struct-tsigac">TSIG ac</a> struct array. |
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

<p>allow_update is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-update-setting">use_update_setting</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "member:dns/<object-reference>",
  "allow_update": ["<allow_update>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-anonymize-response-logging">
<span id="anonymize-response-logging"></span><span id="member-dns-anonymize-response-logging"></span><span id="member:dns.anonymize_response_logging"></span>

<h3 id="field-anonymize-response-logging"><code>anonymize_response_logging</code></h3>

<p>The flag that indicates whether the anonymization of
captured DNS responses is enabled or disabled.</p>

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



#### anonymize_response_logging examples

<div class="field-examples" data-field-example="field-anonymize-response-logging">

Request body example:

```json
{
  "anonymize_response_logging": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "anonymize_response_logging": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-atc-fwd-enable">
<span id="atc-fwd-enable"></span><span id="member-dns-atc-fwd-enable"></span><span id="member:dns.atc_fwd_enable"></span>

<h3 id="field-atc-fwd-enable"><code>atc_fwd_enable</code></h3>

<p>Enable DNS recursive query forwarding to Active Trust Cloud.</p>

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



#### atc_fwd_enable examples

<div class="field-examples" data-field-example="field-atc-fwd-enable">

Request body example:

```json
{
  "atc_fwd_enable": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "atc_fwd_enable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-attack-mitigation">
<span id="attack-mitigation"></span><span id="member-dns-attack-mitigation"></span><span id="member:dns.attack_mitigation"></span>

<h3 id="field-attack-mitigation"><code>attack_mitigation</code></h3>

<p>Mitigation settings for DNS attacks.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-grid-attackmitigation">DNS Attack Mitigation object</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;detect_chr&#39;: { &#39;enable&#39;: True,
                &#39;high&#39;: 80,
                &#39;interval_max&#39;: 100000,
                &#39;interval_min&#39;: 1000,
                &#39;interval_time&#39;: 10,
                &#39;low&#39;: 70},
&#39;detect_chr_grace&#39;: 75,
&#39;detect_nxdomain_responses&#39;: { &#39;enable&#39;: True,
                               &#39;high&#39;: 80,
                               &#39;interval_max&#39;: 100000,
                               &#39;interval_min&#39;: 1000,
                               &#39;interval_time&#39;: 10,
                               &#39;low&#39;: 70},
&#39;detect_udp_drop&#39;: { &#39;enable&#39;: True,
                     &#39;high&#39;: 30,
                     &#39;interval_min&#39;: 1000,
                     &#39;interval_time&#39;: 10,
                     &#39;low&#39;: 20},
&#39;interval&#39;: 10}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>attack_mitigation is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-attack-mitigation">use_attack_mitigation</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### attack_mitigation examples

<div class="field-examples" data-field-example="field-attack-mitigation">

Request body example:

```json
{
  "attack_mitigation": {"value":"<attack_mitigation>"}
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "attack_mitigation": {"value":"<attack_mitigation>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-auto-blackhole">
<span id="auto-blackhole"></span><span id="member-dns-auto-blackhole"></span><span id="member:dns.auto_blackhole"></span>

<h3 id="field-auto-blackhole"><code>auto_blackhole</code></h3>

<p>The auto blackhole settings.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-grid-autoblackhole">DNS Auto Blackhole settings</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;enable_fetches_per_server&#39;: False,
&#39;enable_fetches_per_zone&#39;: False,
&#39;enable_holddown&#39;: False,
&#39;fetches_per_server&#39;: 500,
&#39;fetches_per_zone&#39;: 200,
&#39;fps_freq&#39;: 200,
&#39;holddown&#39;: 60,
&#39;holddown_threshold&#39;: 5,
&#39;holddown_timeout&#39;: 1000}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>auto_blackhole is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-auto-blackhole">use_auto_blackhole</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### auto_blackhole examples

<div class="field-examples" data-field-example="field-auto-blackhole">

Request body example:

```json
{
  "auto_blackhole": {"value":"<auto_blackhole>"}
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "auto_blackhole": {"value":"<auto_blackhole>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-auto-create-a-and-ptr-for-lan2">
<span id="auto-create-a-and-ptr-for-lan2"></span><span id="member-dns-auto-create-a-and-ptr-for-lan2"></span><span id="member:dns.auto_create_a_and_ptr_for_lan2"></span>

<h3 id="field-auto-create-a-and-ptr-for-lan2"><code>auto_create_a_and_ptr_for_lan2</code></h3>

<p>Determines if the auto-generation of A and PTR records for the LAN2 IP
address is enabled or not, if DNS service is enabled on LAN2.</p>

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



#### auto_create_a_and_ptr_for_lan2 examples

<div class="field-examples" data-field-example="field-auto-create-a-and-ptr-for-lan2">

Request body example:

```json
{
  "auto_create_a_and_ptr_for_lan2": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "auto_create_a_and_ptr_for_lan2": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-auto-create-aaaa-and-ipv6ptr-for-lan2">
<span id="auto-create-aaaa-and-ipv6ptr-for-lan2"></span><span id="member-dns-auto-create-aaaa-and-ipv6ptr-for-lan2"></span><span id="member:dns.auto_create_aaaa_and_ipv6ptr_for_lan2"></span>

<h3 id="field-auto-create-aaaa-and-ipv6ptr-for-lan2"><code>auto_create_aaaa_and_ipv6ptr_for_lan2</code></h3>

<p>Determines if auto-generation of AAAA and IPv6 PTR records for LAN2
IPv6 address is enabled or not.</p>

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



#### auto_create_aaaa_and_ipv6ptr_for_lan2 examples

<div class="field-examples" data-field-example="field-auto-create-aaaa-and-ipv6ptr-for-lan2">

Request body example:

```json
{
  "auto_create_aaaa_and_ipv6ptr_for_lan2": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "auto_create_aaaa_and_ipv6ptr_for_lan2": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-auto-sort-views">
<span id="auto-sort-views"></span><span id="member-dns-auto-sort-views"></span><span id="member:dns.auto_sort_views"></span>

<h3 id="field-auto-sort-views"><code>auto_sort_views</code></h3>

<p>Determines if a Grid member to automatically sort DNS views is enabled
or not. The order of the DNS views determines the order in which the
appliance checks the match lists.</p>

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



#### auto_sort_views examples

<div class="field-examples" data-field-example="field-auto-sort-views">

Request body example:

```json
{
  "auto_sort_views": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "auto_sort_views": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-bind-check-names-policy">
<span id="bind-check-names-policy"></span><span id="member-dns-bind-check-names-policy"></span><span id="member:dns.bind_check_names_policy"></span>

<h3 id="field-bind-check-names-policy"><code>bind_check_names_policy</code></h3>

<p>The BIND check names policy, which indicates the action the appliance
takes when it encounters host names that do not comply with the Strict
Hostname Checking policy. This method applies only if the host name
restriction policy is set to ‘Strict Hostname Checking’.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>FAIL</p></li> <li><p>WARN</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | WARN |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>WARN</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### bind_check_names_policy examples

<div class="field-examples" data-field-example="field-bind-check-names-policy">

Request body example:

```json
{
  "bind_check_names_policy": "<bind_check_names_policy>"
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "bind_check_names_policy": "<bind_check_names_policy>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-bind-hostname-directive">
<span id="bind-hostname-directive"></span><span id="member-dns-bind-hostname-directive"></span><span id="member:dns.bind_hostname_directive"></span>

<h3 id="field-bind-hostname-directive"><code>bind_hostname_directive</code></h3>

<p>The value of the hostname directive for BIND.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>HOSTNAME</p></li> <li><p>NONE</p></li> <li><p>USER_DEFINED</p></li> </ul> </dd> </dl> |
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

<p>bind_hostname_directive is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-bind-hostname-directive">use_bind_hostname_directive</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### bind_hostname_directive examples

<div class="field-examples" data-field-example="field-bind-hostname-directive">

Request body example:

```json
{
  "bind_hostname_directive": "<bind_hostname_directive>"
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "bind_hostname_directive": "<bind_hostname_directive>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-bind-hostname-directive-fqdn">
<span id="bind-hostname-directive-fqdn"></span><span id="member-dns-bind-hostname-directive-fqdn"></span><span id="member:dns.bind_hostname_directive_fqdn"></span>

<h3 id="field-bind-hostname-directive-fqdn"><code>bind_hostname_directive_fqdn</code></h3>

<p>The value of the user-defined hostname directive for BIND. To enable
user-defined hostname directive, you must set the
bind_hostname_directive to “USER_DEFINED”.</p>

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



#### bind_hostname_directive_fqdn examples

<div class="field-examples" data-field-example="field-bind-hostname-directive-fqdn">

Request body example:

```json
{
  "bind_hostname_directive_fqdn": "<bind_hostname_directive_fqdn>"
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "bind_hostname_directive_fqdn": "<bind_hostname_directive_fqdn>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-blackhole-list">
<span id="blackhole-list"></span><span id="member-dns-blackhole-list"></span><span id="member:dns.blackhole_list"></span>

<h3 id="field-blackhole-list"><code>blackhole_list</code></h3>

<p>The list of IPv4 or IPv6 addresses and networks from which DNS queries
are blocked. This setting overrides the Grid blackhole_list.</p>

| Attribute | Value |
|---|---|
| Type | One of the following: <a href="/reference/structs/#struct-addressac">Address ac</a> struct, <a href="/reference/structs/#struct-tsigac">TSIG ac</a> struct array. |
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

<p>blackhole_list is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-blacklist">use_blacklist</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### blackhole_list examples

<div class="field-examples" data-field-example="field-blackhole-list">

Request body example:

```json
{
  "blackhole_list": ["<blackhole_list>"]
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "blackhole_list": ["<blackhole_list>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-blacklist-action">
<span id="blacklist-action"></span><span id="member-dns-blacklist-action"></span><span id="member:dns.blacklist_action"></span>

<h3 id="field-blacklist-action"><code>blacklist_action</code></h3>

<p>The action to perform when a domain name matches the pattern defined in
a rule that is specified by the blacklist_ruleset method.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>REDIRECT</p></li> <li><p>REFUSE</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | REDIRECT |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>REDIRECT</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>blacklist_action is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-blacklist">use_blacklist</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### blacklist_action examples

<div class="field-examples" data-field-example="field-blacklist-action">

Request body example:

```json
{
  "blacklist_action": "<blacklist_action>"
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "blacklist_action": "<blacklist_action>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-blacklist-log-query">
<span id="blacklist-log-query"></span><span id="member-dns-blacklist-log-query"></span><span id="member:dns.blacklist_log_query"></span>

<h3 id="field-blacklist-log-query"><code>blacklist_log_query</code></h3>

<p>Determines if blacklist redirection queries are logged or not.</p>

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

<p>blacklist_log_query is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-blacklist">use_blacklist</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### blacklist_log_query examples

<div class="field-examples" data-field-example="field-blacklist-log-query">

Request body example:

```json
{
  "blacklist_log_query": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "blacklist_log_query": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-blacklist-redirect-addresses">
<span id="blacklist-redirect-addresses"></span><span id="member-dns-blacklist-redirect-addresses"></span><span id="member:dns.blacklist_redirect_addresses"></span>

<h3 id="field-blacklist-redirect-addresses"><code>blacklist_redirect_addresses</code></h3>

<p>The IP addresses the appliance includes in the response it sends in
place of a blacklisted IP address.</p>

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

<p>blacklist_redirect_addresses is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-blacklist">use_blacklist</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### blacklist_redirect_addresses examples

<div class="field-examples" data-field-example="field-blacklist-redirect-addresses">

Request body example:

```json
{
  "blacklist_redirect_addresses": ["<blacklist_redirect_addresses>"]
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "blacklist_redirect_addresses": ["<blacklist_redirect_addresses>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-blacklist-redirect-ttl">
<span id="blacklist-redirect-ttl"></span><span id="member-dns-blacklist-redirect-ttl"></span><span id="member:dns.blacklist_redirect_ttl"></span>

<h3 id="field-blacklist-redirect-ttl"><code>blacklist_redirect_ttl</code></h3>

<p>The TTL value of the synthetic DNS responses that result from blacklist
redirection.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 60 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>60</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>blacklist_redirect_ttl is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-blacklist">use_blacklist</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### blacklist_redirect_ttl examples

<div class="field-examples" data-field-example="field-blacklist-redirect-ttl">

Request body example:

```json
{
  "blacklist_redirect_ttl": 10
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "blacklist_redirect_ttl": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-blacklist-rulesets">
<span id="blacklist-rulesets"></span><span id="member-dns-blacklist-rulesets"></span><span id="member:dns.blacklist_rulesets"></span>

<h3 id="field-blacklist-rulesets"><code>blacklist_rulesets</code></h3>

<p>The DNS Ruleset object names assigned at the Grid level for blacklist
redirection.</p>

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

<p>blacklist_rulesets is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-blacklist">use_blacklist</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### blacklist_rulesets examples

<div class="field-examples" data-field-example="field-blacklist-rulesets">

Request body example:

```json
{
  "blacklist_rulesets": ["<blacklist_rulesets>"]
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "blacklist_rulesets": ["<blacklist_rulesets>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-capture-dns-queries-on-all-domains">
<span id="capture-dns-queries-on-all-domains"></span><span id="member-dns-capture-dns-queries-on-all-domains"></span><span id="member:dns.capture_dns_queries_on_all_domains"></span>

<h3 id="field-capture-dns-queries-on-all-domains"><code>capture_dns_queries_on_all_domains</code></h3>

<p>The flag that indicates whether the capture of DNS queries
for all domains is enabled or disabled.</p>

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

<p>capture_dns_queries_on_all_domains is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-capture-dns-queries-on-all-domains">use_capture_dns_queries_on_all_domains</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### capture_dns_queries_on_all_domains examples

<div class="field-examples" data-field-example="field-capture-dns-queries-on-all-domains">

Request body example:

```json
{
  "capture_dns_queries_on_all_domains": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "capture_dns_queries_on_all_domains": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-check-names-for-ddns-and-zone-transfer">
<span id="check-names-for-ddns-and-zone-transfer"></span><span id="member-dns-check-names-for-ddns-and-zone-transfer"></span><span id="member:dns.check_names_for_ddns_and_zone_transfer"></span>

<h3 id="field-check-names-for-ddns-and-zone-transfer"><code>check_names_for_ddns_and_zone_transfer</code></h3>

<p>Determines whether the application of BIND check-names for zone
transfers and DDNS updates are enabled.</p>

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



#### check_names_for_ddns_and_zone_transfer examples

<div class="field-examples" data-field-example="field-check-names-for-ddns-and-zone-transfer">

Request body example:

```json
{
  "check_names_for_ddns_and_zone_transfer": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "check_names_for_ddns_and_zone_transfer": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-copy-client-ip-mac-options">
<span id="copy-client-ip-mac-options"></span><span id="member-dns-copy-client-ip-mac-options"></span><span id="member:dns.copy_client_ip_mac_options"></span>

<h3 id="field-copy-client-ip-mac-options"><code>copy_client_ip_mac_options</code></h3>

<p>Copy custom IP, MAC and DNS View name ENDS0 options from incoming to
outgoing recursive queries.</p>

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

<p>copy_client_ip_mac_options is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-copy-client-ip-mac-options">use_copy_client_ip_mac_options</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### copy_client_ip_mac_options examples

<div class="field-examples" data-field-example="field-copy-client-ip-mac-options">

Request body example:

```json
{
  "copy_client_ip_mac_options": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "copy_client_ip_mac_options": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-copy-xfer-to-notify">
<span id="copy-xfer-to-notify"></span><span id="member-dns-copy-xfer-to-notify"></span><span id="member:dns.copy_xfer_to_notify"></span>

<h3 id="field-copy-xfer-to-notify"><code>copy_xfer_to_notify</code></h3>

<p>Copies the allowed IPs from the zone transfer list into the
also-notify statement in the named.conf file.</p>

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

<p>copy_xfer_to_notify is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-copy-xfer-to-notify">use_copy_xfer_to_notify</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "member:dns/<object-reference>",
  "copy_xfer_to_notify": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-custom-root-name-servers">
<span id="custom-root-name-servers"></span><span id="member-dns-custom-root-name-servers"></span><span id="member:dns.custom_root_name_servers"></span>

<h3 id="field-custom-root-name-servers"><code>custom_root_name_servers</code></h3>

<p>The list of custom root name servers.
You can either select and use Internet root name servers or specify
custom root name servers by providing a host name and IP address to
which the Infoblox appliance can send queries.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-extserver">External Server</a> struct array. |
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

<p>custom_root_name_servers is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-root-name-server">use_root_name_server</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### custom_root_name_servers examples

<div class="field-examples" data-field-example="field-custom-root-name-servers">

Request body example:

```json
{
  "custom_root_name_servers": ["<custom_root_name_servers>"]
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "custom_root_name_servers": ["<custom_root_name_servers>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disable-edns">
<span id="disable-edns"></span><span id="member-dns-disable-edns"></span><span id="member:dns.disable_edns"></span>

<h3 id="field-disable-edns"><code>disable_edns</code></h3>

<p>The EDNS0 support for queries that require recursive resolution on
Grid members.</p>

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

<p>disable_edns is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-disable-edns">use_disable_edns</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### disable_edns examples

<div class="field-examples" data-field-example="field-disable-edns">

Request body example:

```json
{
  "disable_edns": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "disable_edns": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns64-groups">
<span id="dns64-groups"></span><span id="member-dns-dns64-groups"></span><span id="member:dns.dns64_groups"></span>

<h3 id="field-dns64-groups"><code>dns64_groups</code></h3>

<p>The list of DNS64 synthesis groups associated with this member.</p>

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

<p>dns64_groups is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-dns64">use_dns64</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### dns64_groups examples

<div class="field-examples" data-field-example="field-dns64-groups">

Request body example:

```json
{
  "dns64_groups": ["<dns64_groups>"]
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "dns64_groups": ["<dns64_groups>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-cache-acceleration-status">
<span id="dns-cache-acceleration-status"></span><span id="member-dns-dns-cache-acceleration-status"></span><span id="member:dns.dns_cache_acceleration_status"></span>

<h3 id="field-dns-cache-acceleration-status"><code>dns_cache_acceleration_status</code></h3>

<p>The DNS cache acceleration status.</p>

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

<p>The dns_cache_acceleration_status cannot be updated.</p>
<p>dns_cache_acceleration_status cannot be written.</p></div>

#### dns_cache_acceleration_status examples

<div class="field-examples" data-field-example="field-dns-cache-acceleration-status">

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "dns_cache_acceleration_status": "<dns_cache_acceleration_status>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-cache-acceleration-ttl">
<span id="dns-cache-acceleration-ttl"></span><span id="member-dns-dns-cache-acceleration-ttl"></span><span id="member:dns.dns_cache_acceleration_ttl"></span>

<h3 id="field-dns-cache-acceleration-ttl"><code>dns_cache_acceleration_ttl</code></h3>

<p>The minimum TTL value, in seconds, that a DNS record must have in order
for it to be cached by the DNS Cache Acceleration service.</p>
<p>An integer from 1 to 65000 that represents the TTL in seconds.</p>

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

<p>dns_cache_acceleration_ttl is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-dns-cache-acceleration-ttl">use_dns_cache_acceleration_ttl</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### dns_cache_acceleration_ttl examples

<div class="field-examples" data-field-example="field-dns-cache-acceleration-ttl">

Request body example:

```json
{
  "dns_cache_acceleration_ttl": 10
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "dns_cache_acceleration_ttl": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-health-check-anycast-control">
<span id="dns-health-check-anycast-control"></span><span id="member-dns-dns-health-check-anycast-control"></span><span id="member:dns.dns_health_check_anycast_control"></span>

<h3 id="field-dns-health-check-anycast-control"><code>dns_health_check_anycast_control</code></h3>

<p>The flag that indicates whether the anycast failure (BFD session down)
is enabled on member failure or not.</p>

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

<p>dns_health_check_anycast_control is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-dns-health-check">use_dns_health_check</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### dns_health_check_anycast_control examples

<div class="field-examples" data-field-example="field-dns-health-check-anycast-control">

Request body example:

```json
{
  "dns_health_check_anycast_control": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "dns_health_check_anycast_control": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-health-check-domain-list">
<span id="dns-health-check-domain-list"></span><span id="member-dns-dns-health-check-domain-list"></span><span id="member:dns.dns_health_check_domain_list"></span>

<h3 id="field-dns-health-check-domain-list"><code>dns_health_check_domain_list</code></h3>

<p>The list of domain names for the DNS health check.</p>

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

<p>dns_health_check_domain_list is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-dns-health-check">use_dns_health_check</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### dns_health_check_domain_list examples

<div class="field-examples" data-field-example="field-dns-health-check-domain-list">

Request body example:

```json
{
  "dns_health_check_domain_list": ["<dns_health_check_domain_list>"]
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "dns_health_check_domain_list": ["<dns_health_check_domain_list>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-health-check-interval">
<span id="dns-health-check-interval"></span><span id="member-dns-dns-health-check-interval"></span><span id="member:dns.dns_health_check_interval"></span>

<h3 id="field-dns-health-check-interval"><code>dns_health_check_interval</code></h3>

<p>The time interval (in seconds) for DNS health check.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 30 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>30</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>dns_health_check_interval is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-dns-health-check">use_dns_health_check</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### dns_health_check_interval examples

<div class="field-examples" data-field-example="field-dns-health-check-interval">

Request body example:

```json
{
  "dns_health_check_interval": 10
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "dns_health_check_interval": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-health-check-recursion-flag">
<span id="dns-health-check-recursion-flag"></span><span id="member-dns-dns-health-check-recursion-flag"></span><span id="member:dns.dns_health_check_recursion_flag"></span>

<h3 id="field-dns-health-check-recursion-flag"><code>dns_health_check_recursion_flag</code></h3>

<p>The flag that indicates whether the recursive DNS health check is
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

<div class="field-notes"><strong>Additional notes:</strong>

<p>dns_health_check_recursion_flag is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-dns-health-check">use_dns_health_check</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### dns_health_check_recursion_flag examples

<div class="field-examples" data-field-example="field-dns-health-check-recursion-flag">

Request body example:

```json
{
  "dns_health_check_recursion_flag": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "dns_health_check_recursion_flag": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-health-check-retries">
<span id="dns-health-check-retries"></span><span id="member-dns-dns-health-check-retries"></span><span id="member:dns.dns_health_check_retries"></span>

<h3 id="field-dns-health-check-retries"><code>dns_health_check_retries</code></h3>

<p>The number of DNS health check retries.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 3 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>3</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>dns_health_check_retries is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-dns-health-check">use_dns_health_check</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### dns_health_check_retries examples

<div class="field-examples" data-field-example="field-dns-health-check-retries">

Request body example:

```json
{
  "dns_health_check_retries": 10
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "dns_health_check_retries": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-health-check-timeout">
<span id="dns-health-check-timeout"></span><span id="member-dns-dns-health-check-timeout"></span><span id="member:dns.dns_health_check_timeout"></span>

<h3 id="field-dns-health-check-timeout"><code>dns_health_check_timeout</code></h3>

<p>The DNS health check timeout interval (in seconds).</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 3 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>3</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>dns_health_check_timeout is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-dns-health-check">use_dns_health_check</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### dns_health_check_timeout examples

<div class="field-examples" data-field-example="field-dns-health-check-timeout">

Request body example:

```json
{
  "dns_health_check_timeout": 10
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "dns_health_check_timeout": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-notify-transfer-source">
<span id="dns-notify-transfer-source"></span><span id="member-dns-dns-notify-transfer-source"></span><span id="member:dns.dns_notify_transfer_source"></span>

<h3 id="field-dns-notify-transfer-source"><code>dns_notify_transfer_source</code></h3>

<p>Determines which IP address is used as the source for DDNS notify and
transfer operations.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>ANY</p></li> <li><p>IP</p></li> <li><p>LAN2</p></li> <li><p>MGMT</p></li> <li><p>VIP</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | VIP |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>VIP</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### dns_notify_transfer_source examples

<div class="field-examples" data-field-example="field-dns-notify-transfer-source">

Request body example:

```json
{
  "dns_notify_transfer_source": "<dns_notify_transfer_source>"
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "dns_notify_transfer_source": "<dns_notify_transfer_source>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-notify-transfer-source-address">
<span id="dns-notify-transfer-source-address"></span><span id="member-dns-dns-notify-transfer-source-address"></span><span id="member:dns.dns_notify_transfer_source_address"></span>

<h3 id="field-dns-notify-transfer-source-address"><code>dns_notify_transfer_source_address</code></h3>

<p>The source address used if dns_notify_transfer_source type is “IP”.</p>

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



#### dns_notify_transfer_source_address examples

<div class="field-examples" data-field-example="field-dns-notify-transfer-source-address">

Request body example:

```json
{
  "dns_notify_transfer_source_address": "192.0.2.10"
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "dns_notify_transfer_source_address": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-over-tls-service">
<span id="dns-over-tls-service"></span><span id="member-dns-dns-over-tls-service"></span><span id="member:dns.dns_over_tls_service"></span>

<h3 id="field-dns-over-tls-service"><code>dns_over_tls_service</code></h3>

<p>Enables DNS over TLS service.</p>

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



#### dns_over_tls_service examples

<div class="field-examples" data-field-example="field-dns-over-tls-service">

Request body example:

```json
{
  "dns_over_tls_service": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "dns_over_tls_service": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-query-capture-file-time-limit">
<span id="dns-query-capture-file-time-limit"></span><span id="member-dns-dns-query-capture-file-time-limit"></span><span id="member:dns.dns_query_capture_file_time_limit"></span>

<h3 id="field-dns-query-capture-file-time-limit"><code>dns_query_capture_file_time_limit</code></h3>

<p>The time limit (in minutes) for the DNS query capture file.</p>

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



#### dns_query_capture_file_time_limit examples

<div class="field-examples" data-field-example="field-dns-query-capture-file-time-limit">

Request body example:

```json
{
  "dns_query_capture_file_time_limit": 10
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "dns_query_capture_file_time_limit": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-query-source-address">
<span id="dns-query-source-address"></span><span id="member-dns-dns-query-source-address"></span><span id="member:dns.dns_query_source_address"></span>

<h3 id="field-dns-query-source-address"><code>dns_query_source_address</code></h3>

<p>The source address used if dns_query_source_interface type is “IP”.</p>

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



#### dns_query_source_address examples

<div class="field-examples" data-field-example="field-dns-query-source-address">

Request body example:

```json
{
  "dns_query_source_address": "192.0.2.10"
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "dns_query_source_address": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-query-source-interface">
<span id="dns-query-source-interface"></span><span id="member-dns-dns-query-source-interface"></span><span id="member:dns.dns_query_source_interface"></span>

<h3 id="field-dns-query-source-interface"><code>dns_query_source_interface</code></h3>

<p>Determines which IP address is used as the source for DDNS query
operations.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>ANY</p></li> <li><p>IP</p></li> <li><p>LAN2</p></li> <li><p>MGMT</p></li> <li><p>VIP</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | VIP |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>VIP</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### dns_query_source_interface examples

<div class="field-examples" data-field-example="field-dns-query-source-interface">

Request body example:

```json
{
  "dns_query_source_interface": "<dns_query_source_interface>"
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "dns_query_source_interface": "<dns_query_source_interface>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-view-address-settings">
<span id="dns-view-address-settings"></span><span id="member-dns-dns-view-address-settings"></span><span id="member:dns.dns_view_address_settings"></span>

<h3 id="field-dns-view-address-settings"><code>dns_view_address_settings</code></h3>

<p>Array of notify/query source settings for views.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-setting-viewaddress">Notify and query source settings</a> struct array. |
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



#### dns_view_address_settings examples

<div class="field-examples" data-field-example="field-dns-view-address-settings">

Request body example:

```json
{
  "dns_view_address_settings": ["<dns_view_address_settings>"]
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "dns_view_address_settings": ["<dns_view_address_settings>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dnssec-blacklist-enabled">
<span id="dnssec-blacklist-enabled"></span><span id="member-dns-dnssec-blacklist-enabled"></span><span id="member:dns.dnssec_blacklist_enabled"></span>

<h3 id="field-dnssec-blacklist-enabled"><code>dnssec_blacklist_enabled</code></h3>

<p>Determines if the blacklist rules for DNSSEC-enabled clients are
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



#### dnssec_blacklist_enabled examples

<div class="field-examples" data-field-example="field-dnssec-blacklist-enabled">

Request body example:

```json
{
  "dnssec_blacklist_enabled": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "dnssec_blacklist_enabled": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dnssec-dns64-enabled">
<span id="dnssec-dns64-enabled"></span><span id="member-dns-dnssec-dns64-enabled"></span><span id="member:dns.dnssec_dns64_enabled"></span>

<h3 id="field-dnssec-dns64-enabled"><code>dnssec_dns64_enabled</code></h3>

<p>Determines if the DNS64 groups for DNSSEC-enabled clients are enabled
or not.</p>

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



#### dnssec_dns64_enabled examples

<div class="field-examples" data-field-example="field-dnssec-dns64-enabled">

Request body example:

```json
{
  "dnssec_dns64_enabled": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "dnssec_dns64_enabled": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dnssec-enabled">
<span id="dnssec-enabled"></span><span id="member-dns-dnssec-enabled"></span><span id="member:dns.dnssec_enabled"></span>

<h3 id="field-dnssec-enabled"><code>dnssec_enabled</code></h3>

<p>Determines if the DNS security extension is enabled or not.</p>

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

<p>dnssec_enabled is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-dnssec">use_dnssec</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### dnssec_enabled examples

<div class="field-examples" data-field-example="field-dnssec-enabled">

Request body example:

```json
{
  "dnssec_enabled": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "dnssec_enabled": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dnssec-expired-signatures-enabled">
<span id="dnssec-expired-signatures-enabled"></span><span id="member-dns-dnssec-expired-signatures-enabled"></span><span id="member:dns.dnssec_expired_signatures_enabled"></span>

<h3 id="field-dnssec-expired-signatures-enabled"><code>dnssec_expired_signatures_enabled</code></h3>

<p>Determines when the DNS member accepts expired signatures.</p>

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

<p>dnssec_expired_signatures_enabled is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-dnssec">use_dnssec</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### dnssec_expired_signatures_enabled examples

<div class="field-examples" data-field-example="field-dnssec-expired-signatures-enabled">

Request body example:

```json
{
  "dnssec_expired_signatures_enabled": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "dnssec_expired_signatures_enabled": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dnssec-negative-trust-anchors">
<span id="dnssec-negative-trust-anchors"></span><span id="member-dns-dnssec-negative-trust-anchors"></span><span id="member:dns.dnssec_negative_trust_anchors"></span>

<h3 id="field-dnssec-negative-trust-anchors"><code>dnssec_negative_trust_anchors</code></h3>

<p>A list of zones for which the server does not perform DNSSEC
validation.</p>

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



#### dnssec_negative_trust_anchors examples

<div class="field-examples" data-field-example="field-dnssec-negative-trust-anchors">

Request body example:

```json
{
  "dnssec_negative_trust_anchors": ["<dnssec_negative_trust_anchors>"]
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "dnssec_negative_trust_anchors": ["<dnssec_negative_trust_anchors>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dnssec-nxdomain-enabled">
<span id="dnssec-nxdomain-enabled"></span><span id="member-dns-dnssec-nxdomain-enabled"></span><span id="member:dns.dnssec_nxdomain_enabled"></span>

<h3 id="field-dnssec-nxdomain-enabled"><code>dnssec_nxdomain_enabled</code></h3>

<p>Determines if the NXDOMAIN rules for DNSSEC-enabled clients are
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



#### dnssec_nxdomain_enabled examples

<div class="field-examples" data-field-example="field-dnssec-nxdomain-enabled">

Request body example:

```json
{
  "dnssec_nxdomain_enabled": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "dnssec_nxdomain_enabled": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dnssec-rpz-enabled">
<span id="dnssec-rpz-enabled"></span><span id="member-dns-dnssec-rpz-enabled"></span><span id="member:dns.dnssec_rpz_enabled"></span>

<h3 id="field-dnssec-rpz-enabled"><code>dnssec_rpz_enabled</code></h3>

<p>Determines if the RPZ policies for DNSSEC-enabled clients are enabled
or not.</p>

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



#### dnssec_rpz_enabled examples

<div class="field-examples" data-field-example="field-dnssec-rpz-enabled">

Request body example:

```json
{
  "dnssec_rpz_enabled": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "dnssec_rpz_enabled": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dnssec-trusted-keys">
<span id="dnssec-trusted-keys"></span><span id="member-dns-dnssec-trusted-keys"></span><span id="member:dns.dnssec_trusted_keys"></span>

<h3 id="field-dnssec-trusted-keys"><code>dnssec_trusted_keys</code></h3>

<p>The list of trusted keys for the DNSSEC feature.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-dnssectrustedkey">DNSSEC Trusted Key</a> struct array. |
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

<p>dnssec_trusted_keys is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-dnssec">use_dnssec</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### dnssec_trusted_keys examples

<div class="field-examples" data-field-example="field-dnssec-trusted-keys">

Request body example:

```json
{
  "dnssec_trusted_keys": ["<dnssec_trusted_keys>"]
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "dnssec_trusted_keys": ["<dnssec_trusted_keys>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dnssec-validation-enabled">
<span id="dnssec-validation-enabled"></span><span id="member-dns-dnssec-validation-enabled"></span><span id="member:dns.dnssec_validation_enabled"></span>

<h3 id="field-dnssec-validation-enabled"><code>dnssec_validation_enabled</code></h3>

<p>Determines if the DNS security validation is enabled or not.</p>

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

<p>dnssec_validation_enabled is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-dnssec">use_dnssec</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### dnssec_validation_enabled examples

<div class="field-examples" data-field-example="field-dnssec-validation-enabled">

Request body example:

```json
{
  "dnssec_validation_enabled": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "dnssec_validation_enabled": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dnstap-setting">
<span id="dnstap-setting"></span><span id="member-dns-dnstap-setting"></span><span id="member:dns.dnstap_setting"></span>

<h3 id="field-dnstap-setting"><code>dnstap_setting</code></h3>

<p>The DNSTAP settings.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-dnstapsetting">DNSTAP Setting</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>{&#39;dnstap_receiver_port&#39;: 6000}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>dnstap_setting is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-dnstap-setting">use_dnstap_setting</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### dnstap_setting examples

<div class="field-examples" data-field-example="field-dnstap-setting">

Request body example:

```json
{
  "dnstap_setting": {"value":"<dnstap_setting>"}
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "dnstap_setting": {"value":"<dnstap_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-doh-https-session-duration">
<span id="doh-https-session-duration"></span><span id="member-dns-doh-https-session-duration"></span><span id="member:dns.doh_https_session_duration"></span>

<h3 id="field-doh-https-session-duration"><code>doh_https_session_duration</code></h3>

<p>DNS over HTTPS sessions duration.</p>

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



#### doh_https_session_duration examples

<div class="field-examples" data-field-example="field-doh-https-session-duration">

Request body example:

```json
{
  "doh_https_session_duration": 10
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "doh_https_session_duration": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-doh-service">
<span id="doh-service"></span><span id="member-dns-doh-service"></span><span id="member:dns.doh_service"></span>

<h3 id="field-doh-service"><code>doh_service</code></h3>

<p>Enables DNS over HTTPS service.</p>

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



#### doh_service examples

<div class="field-examples" data-field-example="field-doh-service">

Request body example:

```json
{
  "doh_service": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "doh_service": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-domains-to-capture-dns-queries">
<span id="domains-to-capture-dns-queries"></span><span id="member-dns-domains-to-capture-dns-queries"></span><span id="member:dns.domains_to_capture_dns_queries"></span>

<h3 id="field-domains-to-capture-dns-queries"><code>domains_to_capture_dns_queries</code></h3>

<p>The list of domains for DNS query capture.</p>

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



#### domains_to_capture_dns_queries examples

<div class="field-examples" data-field-example="field-domains-to-capture-dns-queries">

Request body example:

```json
{
  "domains_to_capture_dns_queries": ["<domains_to_capture_dns_queries>"]
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "domains_to_capture_dns_queries": ["<domains_to_capture_dns_queries>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dtc-dns-queries-specific-behavior">
<span id="dtc-dns-queries-specific-behavior"></span><span id="member-dns-dtc-dns-queries-specific-behavior"></span><span id="member:dns.dtc_dns_queries_specific_behavior"></span>

<h3 id="field-dtc-dns-queries-specific-behavior"><code>dtc_dns_queries_specific_behavior</code></h3>

<p>Setting to control specific behavior for DTC DNS responses for
incoming lbdn matched queries.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>DNS_RESPONSE_IF_NO_DTC</p></li> <li><p>DROP_LBDN_MATCHED_QUERY</p></li> <li><p>DTC_RESPONSE_ANYWAY</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | DNS_RESPONSE_IF_NO_DTC |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>DNS_RESPONSE_IF_NO_DTC</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>dtc_dns_queries_specific_behavior is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-dtc-dns-queries-specific-behavior">use_dtc_dns_queries_specific_behavior</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### dtc_dns_queries_specific_behavior examples

<div class="field-examples" data-field-example="field-dtc-dns-queries-specific-behavior">

Request body example:

```json
{
  "dtc_dns_queries_specific_behavior": "<dtc_dns_queries_specific_behavior>"
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "dtc_dns_queries_specific_behavior": "<dtc_dns_queries_specific_behavior>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dtc-edns-prefer-client-subnet">
<span id="dtc-edns-prefer-client-subnet"></span><span id="member-dns-dtc-edns-prefer-client-subnet"></span><span id="member:dns.dtc_edns_prefer_client_subnet"></span>

<h3 id="field-dtc-edns-prefer-client-subnet"><code>dtc_edns_prefer_client_subnet</code></h3>

<p>Determines whether to prefer the client address from the
edns-client-subnet option for DTC or not.</p>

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

<p>dtc_edns_prefer_client_subnet is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-dtc-edns-prefer-client-subnet">use_dtc_edns_prefer_client_subnet</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### dtc_edns_prefer_client_subnet examples

<div class="field-examples" data-field-example="field-dtc-edns-prefer-client-subnet">

Request body example:

```json
{
  "dtc_edns_prefer_client_subnet": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "dtc_edns_prefer_client_subnet": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dtc-health-source">
<span id="dtc-health-source"></span><span id="member-dns-dtc-health-source"></span><span id="member:dns.dtc_health_source"></span>

<h3 id="field-dtc-health-source"><code>dtc_health_source</code></h3>

<p>The health check source type.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>ANY</p></li> <li><p>IP</p></li> <li><p>LAN2</p></li> <li><p>MGMT</p></li> <li><p>VIP</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | VIP |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>VIP</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### dtc_health_source examples

<div class="field-examples" data-field-example="field-dtc-health-source">

Request body example:

```json
{
  "dtc_health_source": "<dtc_health_source>"
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "dtc_health_source": "<dtc_health_source>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dtc-health-source-address">
<span id="dtc-health-source-address"></span><span id="member-dns-dtc-health-source-address"></span><span id="member:dns.dtc_health_source_address"></span>

<h3 id="field-dtc-health-source-address"><code>dtc_health_source_address</code></h3>

<p>The source address used if dtc_health_source type is “IP”.</p>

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



#### dtc_health_source_address examples

<div class="field-examples" data-field-example="field-dtc-health-source-address">

Request body example:

```json
{
  "dtc_health_source_address": "192.0.2.10"
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "dtc_health_source_address": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-edns-udp-size">
<span id="edns-udp-size"></span><span id="member-dns-edns-udp-size"></span><span id="member:dns.edns_udp_size"></span>

<h3 id="field-edns-udp-size"><code>edns_udp_size</code></h3>

<p>Advertises the EDNS0 buffer size to the upstream server.
The value should be between 512 and 4096 bytes.
The recommended value is between 512 and 1220 bytes.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 1220 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>1220</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>edns_udp_size is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-edns-udp-size">use_edns_udp_size</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### edns_udp_size examples

<div class="field-examples" data-field-example="field-edns-udp-size">

Request body example:

```json
{
  "edns_udp_size": 10
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "edns_udp_size": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-blackhole">
<span id="enable-blackhole"></span><span id="member-dns-enable-blackhole"></span><span id="member:dns.enable_blackhole"></span>

<h3 id="field-enable-blackhole"><code>enable_blackhole</code></h3>

<p>Determines if the blocking of DNS queries is enabled or not.
This setting overrides the Grid enable_blackhole settings.</p>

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

<p>enable_blackhole is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-blackhole">use_blackhole</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### enable_blackhole examples

<div class="field-examples" data-field-example="field-enable-blackhole">

Request body example:

```json
{
  "enable_blackhole": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "enable_blackhole": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-blacklist">
<span id="enable-blacklist"></span><span id="member-dns-enable-blacklist"></span><span id="member:dns.enable_blacklist"></span>

<h3 id="field-enable-blacklist"><code>enable_blacklist</code></h3>

<p>Determines if a blacklist is enabled or not on the Grid member.</p>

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

<p>enable_blacklist is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-blacklist">use_blacklist</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### enable_blacklist examples

<div class="field-examples" data-field-example="field-enable-blacklist">

Request body example:

```json
{
  "enable_blacklist": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "enable_blacklist": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-capture-dns-queries">
<span id="enable-capture-dns-queries"></span><span id="member-dns-enable-capture-dns-queries"></span><span id="member:dns.enable_capture_dns_queries"></span>

<h3 id="field-enable-capture-dns-queries"><code>enable_capture_dns_queries</code></h3>

<p>The flag that indicates whether the capture of DNS
queries is enabled or disabled.</p>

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

<p>enable_capture_dns_queries is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-enable-capture-dns">use_enable_capture_dns</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### enable_capture_dns_queries examples

<div class="field-examples" data-field-example="field-enable-capture-dns-queries">

Request body example:

```json
{
  "enable_capture_dns_queries": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "enable_capture_dns_queries": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-capture-dns-responses">
<span id="enable-capture-dns-responses"></span><span id="member-dns-enable-capture-dns-responses"></span><span id="member:dns.enable_capture_dns_responses"></span>

<h3 id="field-enable-capture-dns-responses"><code>enable_capture_dns_responses</code></h3>

<p>The flag that indicates whether the capture of DNS
responses is enabled or disabled.</p>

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

<p>enable_capture_dns_responses is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-enable-capture-dns">use_enable_capture_dns</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### enable_capture_dns_responses examples

<div class="field-examples" data-field-example="field-enable-capture-dns-responses">

Request body example:

```json
{
  "enable_capture_dns_responses": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "enable_capture_dns_responses": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-dns">
<span id="enable-dns"></span><span id="member-dns-enable-dns"></span><span id="member:dns.enable_dns"></span>

<h3 id="field-enable-dns"><code>enable_dns</code></h3>

<p>Determines if the DNS service of a member is enabled or not.</p>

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



#### enable_dns examples

<div class="field-examples" data-field-example="field-enable-dns">

Request body example:

```json
{
  "enable_dns": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "enable_dns": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-dns64">
<span id="enable-dns64"></span><span id="member-dns-enable-dns64"></span><span id="member:dns.enable_dns64"></span>

<h3 id="field-enable-dns64"><code>enable_dns64</code></h3>

<p>Determines if the DNS64 support is enabled or not for this member.</p>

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

<p>enable_dns64 is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-dns64">use_dns64</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### enable_dns64 examples

<div class="field-examples" data-field-example="field-enable-dns64">

Request body example:

```json
{
  "enable_dns64": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "enable_dns64": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-dns-cache-acceleration">
<span id="enable-dns-cache-acceleration"></span><span id="member-dns-enable-dns-cache-acceleration"></span><span id="member:dns.enable_dns_cache_acceleration"></span>

<h3 id="field-enable-dns-cache-acceleration"><code>enable_dns_cache_acceleration</code></h3>

<p>Determines if the DNS Cache Acceleration service is enabled or not for
a member.</p>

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



#### enable_dns_cache_acceleration examples

<div class="field-examples" data-field-example="field-enable-dns-cache-acceleration">

Request body example:

```json
{
  "enable_dns_cache_acceleration": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "enable_dns_cache_acceleration": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-dns-health-check">
<span id="enable-dns-health-check"></span><span id="member-dns-enable-dns-health-check"></span><span id="member:dns.enable_dns_health_check"></span>

<h3 id="field-enable-dns-health-check"><code>enable_dns_health_check</code></h3>

<p>The flag that indicates whether the DNS health check is enabled or not.</p>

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

<p>enable_dns_health_check is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-dns-health-check">use_dns_health_check</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### enable_dns_health_check examples

<div class="field-examples" data-field-example="field-enable-dns-health-check">

Request body example:

```json
{
  "enable_dns_health_check": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "enable_dns_health_check": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-dnstap-queries">
<span id="enable-dnstap-queries"></span><span id="member-dns-enable-dnstap-queries"></span><span id="member:dns.enable_dnstap_queries"></span>

<h3 id="field-enable-dnstap-queries"><code>enable_dnstap_queries</code></h3>

<p>Determines whether the query messages need to be forwarded
to DNSTAP or not.</p>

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

<p>enable_dnstap_queries is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-dnstap-setting">use_dnstap_setting</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### enable_dnstap_queries examples

<div class="field-examples" data-field-example="field-enable-dnstap-queries">

Request body example:

```json
{
  "enable_dnstap_queries": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "enable_dnstap_queries": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-dnstap-responses">
<span id="enable-dnstap-responses"></span><span id="member-dns-enable-dnstap-responses"></span><span id="member:dns.enable_dnstap_responses"></span>

<h3 id="field-enable-dnstap-responses"><code>enable_dnstap_responses</code></h3>

<p>Determines whether the response messages need to be forwarded
to DNSTAP or not.</p>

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

<p>enable_dnstap_responses is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-dnstap-setting">use_dnstap_setting</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### enable_dnstap_responses examples

<div class="field-examples" data-field-example="field-enable-dnstap-responses">

Request body example:

```json
{
  "enable_dnstap_responses": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "enable_dnstap_responses": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-dnstap-violations-tls">
<span id="enable-dnstap-violations-tls"></span><span id="member-dns-enable-dnstap-violations-tls"></span><span id="member:dns.enable_dnstap_violations_tls"></span>

<h3 id="field-enable-dnstap-violations-tls"><code>enable_dnstap_violations_tls</code></h3>

<p>Determines whether the violations messages need to be forwarded
to DNSTAP or not.</p>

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

<p>enable_dnstap_violations_tls is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-dnstap-setting">use_dnstap_setting</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### enable_dnstap_violations_tls examples

<div class="field-examples" data-field-example="field-enable-dnstap-violations-tls">

Request body example:

```json
{
  "enable_dnstap_violations_tls": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "enable_dnstap_violations_tls": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-excluded-domain-names">
<span id="enable-excluded-domain-names"></span><span id="member-dns-enable-excluded-domain-names"></span><span id="member:dns.enable_excluded_domain_names"></span>

<h3 id="field-enable-excluded-domain-names"><code>enable_excluded_domain_names</code></h3>

<p>The flag that indicates whether excluding domain names from
captured DNS queries and responses is enabled or disabled.</p>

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

<p>enable_excluded_domain_names is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-enable-excluded-domain-names">use_enable_excluded_domain_names</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### enable_excluded_domain_names examples

<div class="field-examples" data-field-example="field-enable-excluded-domain-names">

Request body example:

```json
{
  "enable_excluded_domain_names": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "enable_excluded_domain_names": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-fixed-rrset-order-fqdns">
<span id="enable-fixed-rrset-order-fqdns"></span><span id="member-dns-enable-fixed-rrset-order-fqdns"></span><span id="member:dns.enable_fixed_rrset_order_fqdns"></span>

<h3 id="field-enable-fixed-rrset-order-fqdns"><code>enable_fixed_rrset_order_fqdns</code></h3>

<p>Determines if the fixed RRset order FQDN is enabled or not.</p>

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

<p>enable_fixed_rrset_order_fqdns is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-fixed-rrset-order-fqdns">use_fixed_rrset_order_fqdns</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### enable_fixed_rrset_order_fqdns examples

<div class="field-examples" data-field-example="field-enable-fixed-rrset-order-fqdns">

Request body example:

```json
{
  "enable_fixed_rrset_order_fqdns": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "enable_fixed_rrset_order_fqdns": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-ftc">
<span id="enable-ftc"></span><span id="member-dns-enable-ftc"></span><span id="member:dns.enable_ftc"></span>

<h3 id="field-enable-ftc"><code>enable_ftc</code></h3>

<p>Determines whether Fault Tolerant Caching (FTC) is enabled.</p>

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

<p>enable_ftc is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-ftc">use_ftc</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### enable_ftc examples

<div class="field-examples" data-field-example="field-enable-ftc">

Request body example:

```json
{
  "enable_ftc": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "enable_ftc": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-gss-tsig">
<span id="enable-gss-tsig"></span><span id="member-dns-enable-gss-tsig"></span><span id="member:dns.enable_gss_tsig"></span>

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

<p>enable_gss_tsig is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-enable-gss-tsig">use_enable_gss_tsig</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### enable_gss_tsig examples

<div class="field-examples" data-field-example="field-enable-gss-tsig">

Request body example:

```json
{
  "enable_gss_tsig": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "enable_gss_tsig": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-notify-source-port">
<span id="enable-notify-source-port"></span><span id="member-dns-enable-notify-source-port"></span><span id="member:dns.enable_notify_source_port"></span>

<h3 id="field-enable-notify-source-port"><code>enable_notify_source_port</code></h3>

<p>Determines if the notify source port for a member is enabled or not.</p>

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

<p>enable_notify_source_port is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-source-ports">use_source_ports</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### enable_notify_source_port examples

<div class="field-examples" data-field-example="field-enable-notify-source-port">

Request body example:

```json
{
  "enable_notify_source_port": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "enable_notify_source_port": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-query-rewrite">
<span id="enable-query-rewrite"></span><span id="member-dns-enable-query-rewrite"></span><span id="member:dns.enable_query_rewrite"></span>

<h3 id="field-enable-query-rewrite"><code>enable_query_rewrite</code></h3>

<p>Determines if the DNS query rewrite is enabled or not for this member.</p>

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

<p>enable_query_rewrite is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-enable-query-rewrite">use_enable_query_rewrite</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### enable_query_rewrite examples

<div class="field-examples" data-field-example="field-enable-query-rewrite">

Request body example:

```json
{
  "enable_query_rewrite": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "enable_query_rewrite": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-query-source-port">
<span id="enable-query-source-port"></span><span id="member-dns-enable-query-source-port"></span><span id="member:dns.enable_query_source_port"></span>

<h3 id="field-enable-query-source-port"><code>enable_query_source_port</code></h3>

<p>Determines if the query source port for a memer is enabled or not.</p>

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

<p>enable_query_source_port is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-source-ports">use_source_ports</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### enable_query_source_port examples

<div class="field-examples" data-field-example="field-enable-query-source-port">

Request body example:

```json
{
  "enable_query_source_port": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "enable_query_source_port": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-excluded-domain-names">
<span id="excluded-domain-names"></span><span id="member-dns-excluded-domain-names"></span><span id="member:dns.excluded_domain_names"></span>

<h3 id="field-excluded-domain-names"><code>excluded_domain_names</code></h3>

<p>The list of domains that are excluded from DNS query and response
capture.</p>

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



#### excluded_domain_names examples

<div class="field-examples" data-field-example="field-excluded-domain-names">

Request body example:

```json
{
  "excluded_domain_names": ["<excluded_domain_names>"]
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "excluded_domain_names": ["<excluded_domain_names>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-extattrs">
<span id="extattrs"></span><span id="member-dns-extattrs"></span><span id="member:dns.extattrs"></span>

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
GET https://<host>/wapi/v2.13.7/member:dns?extattrs=%3Cextattrs%3E
```

Request body example:

```json
{
  "extattrs": "<extattrs>"
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "extattrs": "<extattrs>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-file-transfer-setting">
<span id="file-transfer-setting"></span><span id="member-dns-file-transfer-setting"></span><span id="member:dns.file_transfer_setting"></span>

<h3 id="field-file-transfer-setting"><code>file_transfer_setting</code></h3>

<p>The DNS capture file transfer settings. Include the
specified parameter to set the attribute value. Omit
the parameter to retrieve the attribute value.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-filetransfersetting">File Transfer Setting</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>{&#39;type&#39;: &#39;FTP&#39;}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### file_transfer_setting examples

<div class="field-examples" data-field-example="field-file-transfer-setting">

Request body example:

```json
{
  "file_transfer_setting": {"value":"<file_transfer_setting>"}
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "file_transfer_setting": {"value":"<file_transfer_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-filter-aaaa">
<span id="filter-aaaa"></span><span id="member-dns-filter-aaaa"></span><span id="member:dns.filter_aaaa"></span>

<h3 id="field-filter-aaaa"><code>filter_aaaa</code></h3>

<p>The type of AAAA filtering for this member DNS object.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>BREAK_DNSSEC</p></li> <li><p>NO</p></li> <li><p>YES</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | NO |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>NO</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>filter_aaaa is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-filter-aaaa">use_filter_aaaa</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### filter_aaaa examples

<div class="field-examples" data-field-example="field-filter-aaaa">

Request body example:

```json
{
  "filter_aaaa": "<filter_aaaa>"
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "filter_aaaa": "<filter_aaaa>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-filter-aaaa-list">
<span id="filter-aaaa-list"></span><span id="member-dns-filter-aaaa-list"></span><span id="member:dns.filter_aaaa_list"></span>

<h3 id="field-filter-aaaa-list"><code>filter_aaaa_list</code></h3>

<p>The list of IPv4 addresses and networks from which queries are
received. AAAA filtering is applied to these addresses.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-addressac">Address ac</a> struct array. |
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

<p>filter_aaaa_list is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-filter-aaaa">use_filter_aaaa</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### filter_aaaa_list examples

<div class="field-examples" data-field-example="field-filter-aaaa-list">

Request body example:

```json
{
  "filter_aaaa_list": ["<filter_aaaa_list>"]
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "filter_aaaa_list": ["<filter_aaaa_list>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-fixed-rrset-order-fqdns">
<span id="fixed-rrset-order-fqdns"></span><span id="member-dns-fixed-rrset-order-fqdns"></span><span id="member:dns.fixed_rrset_order_fqdns"></span>

<h3 id="field-fixed-rrset-order-fqdns"><code>fixed_rrset_order_fqdns</code></h3>

<p>The fixed RRset order FQDN.
If this field does not contain an empty value, the appliance will
automatically set the enable_fixed_rrset_order_fqdns field to ‘true’,
unless the same request sets the enable field to ‘false’.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-grid-dns-fixedrrsetorderfqdn">Fixed RRset order FQDN</a> struct array. |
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

<p>fixed_rrset_order_fqdns is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-fixed-rrset-order-fqdns">use_fixed_rrset_order_fqdns</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### fixed_rrset_order_fqdns examples

<div class="field-examples" data-field-example="field-fixed-rrset-order-fqdns">

Request body example:

```json
{
  "fixed_rrset_order_fqdns": ["<fixed_rrset_order_fqdns>"]
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "fixed_rrset_order_fqdns": ["<fixed_rrset_order_fqdns>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-forward-only">
<span id="forward-only"></span><span id="member-dns-forward-only"></span><span id="member:dns.forward_only"></span>

<h3 id="field-forward-only"><code>forward_only</code></h3>

<p>Permits this member to send queries to forwarders
only. When the value is “true”, the member sends queries to forwarders
only, and not to other internal or Internet root servers.</p>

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

<p>forward_only is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-forwarders">use_forwarders</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### forward_only examples

<div class="field-examples" data-field-example="field-forward-only">

Request body example:

```json
{
  "forward_only": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "forward_only": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-forward-updates">
<span id="forward-updates"></span><span id="member-dns-forward-updates"></span><span id="member:dns.forward_updates"></span>

<h3 id="field-forward-updates"><code>forward_updates</code></h3>

<p>Allows secondary servers to forward updates to
the DNS server. This setting overrides grid update settings.</p>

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

<p>forward_updates is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-forward-updates">use_forward_updates</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### forward_updates examples

<div class="field-examples" data-field-example="field-forward-updates">

Request body example:

```json
{
  "forward_updates": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "forward_updates": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-forwarders">
<span id="forwarders"></span><span id="member-dns-forwarders"></span><span id="member:dns.forwarders"></span>

<h3 id="field-forwarders"><code>forwarders</code></h3>

<p>The forwarders for the member. A forwarder is essentially a
name server to which other name servers first send all of their
off-site queries. The forwarder builds up a cache of information,
avoiding the need for the other name servers to send queries off-site.
This setting overrides the Grid level setting.</p>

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

<p>forwarders is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-forwarders">use_forwarders</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### forwarders examples

<div class="field-examples" data-field-example="field-forwarders">

Request body example:

```json
{
  "forwarders": ["<forwarders>"]
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "forwarders": ["<forwarders>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ftc-expired-record-timeout">
<span id="ftc-expired-record-timeout"></span><span id="member-dns-ftc-expired-record-timeout"></span><span id="member:dns.ftc_expired_record_timeout"></span>

<h3 id="field-ftc-expired-record-timeout"><code>ftc_expired_record_timeout</code></h3>

<p>The timeout interval (in seconds) after which the expired Fault
Tolerant Caching (FTC)record is stale and no longer valid.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 86400 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>86400</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>ftc_expired_record_timeout is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-ftc">use_ftc</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ftc_expired_record_timeout examples

<div class="field-examples" data-field-example="field-ftc-expired-record-timeout">

Request body example:

```json
{
  "ftc_expired_record_timeout": 10
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "ftc_expired_record_timeout": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ftc-expired-record-ttl">
<span id="ftc-expired-record-ttl"></span><span id="member-dns-ftc-expired-record-ttl"></span><span id="member:dns.ftc_expired_record_ttl"></span>

<h3 id="field-ftc-expired-record-ttl"><code>ftc_expired_record_ttl</code></h3>

<p>The TTL value (in seconds) of the expired Fault Tolerant Caching
(FTC) record in DNS responses.</p>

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

<p>ftc_expired_record_ttl is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-ftc">use_ftc</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ftc_expired_record_ttl examples

<div class="field-examples" data-field-example="field-ftc-expired-record-ttl">

Request body example:

```json
{
  "ftc_expired_record_ttl": 10
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "ftc_expired_record_ttl": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-glue-record-addresses">
<span id="glue-record-addresses"></span><span id="member-dns-glue-record-addresses"></span><span id="member:dns.glue_record_addresses"></span>

<h3 id="field-glue-record-addresses"><code>glue_record_addresses</code></h3>

<p>The list of glue record addresses.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-member-dnsgluerecordaddr">‘Member DNS glue record address</a> struct array. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### glue_record_addresses examples

<div class="field-examples" data-field-example="field-glue-record-addresses">

Request body example:

```json
{
  "glue_record_addresses": ["<glue_record_addresses>"]
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "glue_record_addresses": ["<glue_record_addresses>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-gss-tsig-keys">
<span id="gss-tsig-keys"></span><span id="member-dns-gss-tsig-keys"></span><span id="member:dns.gss_tsig_keys"></span>

<h3 id="field-gss-tsig-keys"><code>gss_tsig_keys</code></h3>

<p>The list of GSS-TSIG keys for a member DNS object.</p>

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

<p>gss_tsig_keys is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-gss-tsig-keys">use_gss_tsig_keys</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### gss_tsig_keys examples

<div class="field-examples" data-field-example="field-gss-tsig-keys">

Request body example:

```json
{
  "gss_tsig_keys": ["<gss_tsig_keys>"]
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "gss_tsig_keys": ["<gss_tsig_keys>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-host-name">
<span id="host-name"></span><span id="member-dns-host-name"></span><span id="member:dns.host_name"></span>

<h3 id="field-host-name"><code>host_name</code></h3>

<p>The host name of the Grid member.</p>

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
GET https://<host>/wapi/v2.13.7/member:dns?host_name=%3Chost_name%3E
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "host_name": "<host_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv4addr">
<span id="ipv4addr"></span><span id="member-dns-ipv4addr"></span><span id="member:dns.ipv4addr"></span>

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
GET https://<host>/wapi/v2.13.7/member:dns?ipv4addr=%3Cipv4addr%3E
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "ipv4addr": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-glue-record-addresses">
<span id="ipv6-glue-record-addresses"></span><span id="member-dns-ipv6-glue-record-addresses"></span><span id="member:dns.ipv6_glue_record_addresses"></span>

<h3 id="field-ipv6-glue-record-addresses"><code>ipv6_glue_record_addresses</code></h3>

<p>The list of IPv6 glue record addresses.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-member-dnsgluerecordaddr">‘Member DNS glue record address</a> struct array. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ipv6_glue_record_addresses examples

<div class="field-examples" data-field-example="field-ipv6-glue-record-addresses">

Request body example:

```json
{
  "ipv6_glue_record_addresses": ["<ipv6_glue_record_addresses>"]
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "ipv6_glue_record_addresses": ["<ipv6_glue_record_addresses>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6addr">
<span id="ipv6addr"></span><span id="member-dns-ipv6addr"></span><span id="member:dns.ipv6addr"></span>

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
GET https://<host>/wapi/v2.13.7/member:dns?ipv6addr=%3Cipv6addr%3E
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "ipv6addr": "2001:db8::10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-logging-categories">
<span id="logging-categories"></span><span id="member-dns-logging-categories"></span><span id="member:dns.logging_categories"></span>

<h3 id="field-logging-categories"><code>logging_categories</code></h3>

<p>The logging categories for this DNS member.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-grid-loggingcategories">Grid logging setting information</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;log_client&#39;: True,
&#39;log_config&#39;: True,
&#39;log_database&#39;: True,
&#39;log_dnssec&#39;: True,
&#39;log_dtc_gslb&#39;: False,
&#39;log_dtc_health&#39;: False,
&#39;log_general&#39;: True,
&#39;log_lame_servers&#39;: True,
&#39;log_network&#39;: True,
&#39;log_notify&#39;: True,
&#39;log_queries&#39;: False,
&#39;log_query_rewrite&#39;: False,
&#39;log_rate_limit&#39;: True,
&#39;log_resolver&#39;: True,
&#39;log_responses&#39;: False,
&#39;log_rpz&#39;: False,
&#39;log_security&#39;: True,
&#39;log_update&#39;: True,
&#39;log_update_security&#39;: True,
&#39;log_xfer_in&#39;: True,
&#39;log_xfer_out&#39;: True}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>logging_categories is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-logging-categories">use_logging_categories</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### logging_categories examples

<div class="field-examples" data-field-example="field-logging-categories">

Request body example:

```json
{
  "logging_categories": {"value":"<logging_categories>"}
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "logging_categories": {"value":"<logging_categories>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-max-cache-ttl">
<span id="max-cache-ttl"></span><span id="member-dns-max-cache-ttl"></span><span id="member:dns.max_cache_ttl"></span>

<h3 id="field-max-cache-ttl"><code>max_cache_ttl</code></h3>

<p>The maximum time (in seconds) for which the server will cache positive
answers.</p>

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

<p>max_cache_ttl is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-max-cache-ttl">use_max_cache_ttl</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### max_cache_ttl examples

<div class="field-examples" data-field-example="field-max-cache-ttl">

Request body example:

```json
{
  "max_cache_ttl": 10
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "max_cache_ttl": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-max-cached-lifetime">
<span id="max-cached-lifetime"></span><span id="member-dns-max-cached-lifetime"></span><span id="member:dns.max_cached_lifetime"></span>

<h3 id="field-max-cached-lifetime"><code>max_cached_lifetime</code></h3>

<p>The maximum time in seconds a DNS response can be stored in the
hardware acceleration cache.</p>
<p>Valid values are unsigned integer between 60 and 86400, inclusive.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 86400 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>86400</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>max_cached_lifetime is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-max-cached-lifetime">use_max_cached_lifetime</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### max_cached_lifetime examples

<div class="field-examples" data-field-example="field-max-cached-lifetime">

Request body example:

```json
{
  "max_cached_lifetime": 10
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "max_cached_lifetime": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-max-ncache-ttl">
<span id="max-ncache-ttl"></span><span id="member-dns-max-ncache-ttl"></span><span id="member:dns.max_ncache_ttl"></span>

<h3 id="field-max-ncache-ttl"><code>max_ncache_ttl</code></h3>

<p>The maximum time (in seconds) for which the server will cache
negative (NXDOMAIN) responses.</p>
<p>The maximum allowed value is 604800.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 10800 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>10800</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>max_ncache_ttl is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-max-ncache-ttl">use_max_ncache_ttl</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### max_ncache_ttl examples

<div class="field-examples" data-field-example="field-max-ncache-ttl">

Request body example:

```json
{
  "max_ncache_ttl": 10
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "max_ncache_ttl": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-max-udp-size">
<span id="max-udp-size"></span><span id="member-dns-max-udp-size"></span><span id="member:dns.max_udp_size"></span>

<h3 id="field-max-udp-size"><code>max_udp_size</code></h3>

<p>The value is used by authoritative DNS servers to
never send DNS responses larger than the configured value.
The value should be between 512 and 4096 bytes.
The recommended value is between 512 and 1220 bytes.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 1220 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>1220</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>max_udp_size is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-max-udp-size">use_max_udp_size</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### max_udp_size examples

<div class="field-examples" data-field-example="field-max-udp-size">

Request body example:

```json
{
  "max_udp_size": 10
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "max_udp_size": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-minimal-resp">
<span id="minimal-resp"></span><span id="member-dns-minimal-resp"></span><span id="member:dns.minimal_resp"></span>

<h3 id="field-minimal-resp"><code>minimal_resp</code></h3>

<p>Enables the ability to return a minimal amount of data in
response to a query. This capability speeds up the DNS services
provided by the appliance.</p>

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



#### minimal_resp examples

<div class="field-examples" data-field-example="field-minimal-resp">

Request body example:

```json
{
  "minimal_resp": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "minimal_resp": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-notify-delay">
<span id="notify-delay"></span><span id="member-dns-notify-delay"></span><span id="member:dns.notify_delay"></span>

<h3 id="field-notify-delay"><code>notify_delay</code></h3>

<p>Specifies the number of seconds of delay the notify messages are
sent to secondaries.</p>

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

<p>notify_delay is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-notify-delay">use_notify_delay</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "member:dns/<object-reference>",
  "notify_delay": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-notify-source-port">
<span id="notify-source-port"></span><span id="member-dns-notify-source-port"></span><span id="member:dns.notify_source_port"></span>

<h3 id="field-notify-source-port"><code>notify_source_port</code></h3>

<p>The source port for notify messages. When requesting zone transfers
from the primary server, some secondary DNS servers use the source
port number (the primary server used to send the notify message) as
the destination port number in the zone transfer request. This setting
overrides Grid static source port settings.</p>
<p>Valid values are between 1 and 63999. The default is selected by BIND.</p>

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

<p>notify_source_port is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-source-ports">use_source_ports</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### notify_source_port examples

<div class="field-examples" data-field-example="field-notify-source-port">

Request body example:

```json
{
  "notify_source_port": 10
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "notify_source_port": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-nxdomain-log-query">
<span id="nxdomain-log-query"></span><span id="member-dns-nxdomain-log-query"></span><span id="member:dns.nxdomain_log_query"></span>

<h3 id="field-nxdomain-log-query"><code>nxdomain_log_query</code></h3>

<p>Determines if NXDOMAIN redirection queries are logged or not.</p>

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

<p>nxdomain_log_query is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-nxdomain-redirect">use_nxdomain_redirect</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### nxdomain_log_query examples

<div class="field-examples" data-field-example="field-nxdomain-log-query">

Request body example:

```json
{
  "nxdomain_log_query": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "nxdomain_log_query": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-nxdomain-redirect">
<span id="nxdomain-redirect"></span><span id="member-dns-nxdomain-redirect"></span><span id="member:dns.nxdomain_redirect"></span>

<h3 id="field-nxdomain-redirect"><code>nxdomain_redirect</code></h3>

<p>Enables NXDOMAIN redirection.</p>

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

<p>nxdomain_redirect is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-nxdomain-redirect">use_nxdomain_redirect</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### nxdomain_redirect examples

<div class="field-examples" data-field-example="field-nxdomain-redirect">

Request body example:

```json
{
  "nxdomain_redirect": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "nxdomain_redirect": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-nxdomain-redirect-addresses">
<span id="nxdomain-redirect-addresses"></span><span id="member-dns-nxdomain-redirect-addresses"></span><span id="member:dns.nxdomain_redirect_addresses"></span>

<h3 id="field-nxdomain-redirect-addresses"><code>nxdomain_redirect_addresses</code></h3>

<p>The IPv4 NXDOMAIN redirection addresses.</p>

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

<p>nxdomain_redirect_addresses is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-nxdomain-redirect">use_nxdomain_redirect</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### nxdomain_redirect_addresses examples

<div class="field-examples" data-field-example="field-nxdomain-redirect-addresses">

Request body example:

```json
{
  "nxdomain_redirect_addresses": ["<nxdomain_redirect_addresses>"]
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "nxdomain_redirect_addresses": ["<nxdomain_redirect_addresses>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-nxdomain-redirect-addresses-v6">
<span id="nxdomain-redirect-addresses-v6"></span><span id="member-dns-nxdomain-redirect-addresses-v6"></span><span id="member:dns.nxdomain_redirect_addresses_v6"></span>

<h3 id="field-nxdomain-redirect-addresses-v6"><code>nxdomain_redirect_addresses_v6</code></h3>

<p>The IPv6 NXDOMAIN redirection addresses.</p>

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

<p>nxdomain_redirect_addresses_v6 is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-nxdomain-redirect">use_nxdomain_redirect</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### nxdomain_redirect_addresses_v6 examples

<div class="field-examples" data-field-example="field-nxdomain-redirect-addresses-v6">

Request body example:

```json
{
  "nxdomain_redirect_addresses_v6": ["<nxdomain_redirect_addresses_v6>"]
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "nxdomain_redirect_addresses_v6": ["<nxdomain_redirect_addresses_v6>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-nxdomain-redirect-ttl">
<span id="nxdomain-redirect-ttl"></span><span id="member-dns-nxdomain-redirect-ttl"></span><span id="member:dns.nxdomain_redirect_ttl"></span>

<h3 id="field-nxdomain-redirect-ttl"><code>nxdomain_redirect_ttl</code></h3>

<p>The TTL value of synthetic DNS responses that result
from NXDOMAIN redirection.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 60 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>60</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>nxdomain_redirect_ttl is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-nxdomain-redirect">use_nxdomain_redirect</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### nxdomain_redirect_ttl examples

<div class="field-examples" data-field-example="field-nxdomain-redirect-ttl">

Request body example:

```json
{
  "nxdomain_redirect_ttl": 10
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "nxdomain_redirect_ttl": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-nxdomain-rulesets">
<span id="nxdomain-rulesets"></span><span id="member-dns-nxdomain-rulesets"></span><span id="member:dns.nxdomain_rulesets"></span>

<h3 id="field-nxdomain-rulesets"><code>nxdomain_rulesets</code></h3>

<p>The names of the Ruleset objects assigned at the Grid level for
NXDOMAIN redirection.</p>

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

<p>nxdomain_rulesets is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-nxdomain-redirect">use_nxdomain_redirect</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### nxdomain_rulesets examples

<div class="field-examples" data-field-example="field-nxdomain-rulesets">

Request body example:

```json
{
  "nxdomain_rulesets": ["<nxdomain_rulesets>"]
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "nxdomain_rulesets": ["<nxdomain_rulesets>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-query-source-port">
<span id="query-source-port"></span><span id="member-dns-query-source-port"></span><span id="member:dns.query_source_port"></span>

<h3 id="field-query-source-port"><code>query_source_port</code></h3>

<p>The source port for queries. Specifying a source port number for
recursive queries ensures that a firewall will allow the response.</p>
<p>Valid values are between 1 and 63999. The default is selected by BIND.</p>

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

<p>query_source_port is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-source-ports">use_source_ports</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### query_source_port examples

<div class="field-examples" data-field-example="field-query-source-port">

Request body example:

```json
{
  "query_source_port": 10
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "query_source_port": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-record-name-policy">
<span id="record-name-policy"></span><span id="member-dns-record-name-policy"></span><span id="member:dns.record_name_policy"></span>

<h3 id="field-record-name-policy"><code>record_name_policy</code></h3>

<p>The record name restriction policy.</p>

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

<p>record_name_policy is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-record-name-policy">use_record_name_policy</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "member:dns/<object-reference>",
  "record_name_policy": "<record_name_policy>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-recursive-client-limit">
<span id="recursive-client-limit"></span><span id="member-dns-recursive-client-limit"></span><span id="member:dns.recursive_client_limit"></span>

<h3 id="field-recursive-client-limit"><code>recursive_client_limit</code></h3>

<p>A limit on the number of concurrent recursive clients.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 5000 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>5000</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>recursive_client_limit is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-recursive-client-limit">use_recursive_client_limit</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### recursive_client_limit examples

<div class="field-examples" data-field-example="field-recursive-client-limit">

Request body example:

```json
{
  "recursive_client_limit": 10
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "recursive_client_limit": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-recursive-query-list">
<span id="recursive-query-list"></span><span id="member-dns-recursive-query-list"></span><span id="member:dns.recursive_query_list"></span>

<h3 id="field-recursive-query-list"><code>recursive_query_list</code></h3>

<p>The list of IPv4 or IPv6 addresses, networks or hosts authenticated by
Transaction signature (TSIG) key from which recursive queries are
allowed or denied.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-addressac">Address ac</a> struct array. |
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

<p>recursive_query_list is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-recursive-query-setting">use_recursive_query_setting</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### recursive_query_list examples

<div class="field-examples" data-field-example="field-recursive-query-list">

Request body example:

```json
{
  "recursive_query_list": ["<recursive_query_list>"]
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "recursive_query_list": ["<recursive_query_list>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-recursive-resolver">
<span id="recursive-resolver"></span><span id="member-dns-recursive-resolver"></span><span id="member:dns.recursive_resolver"></span>

<h3 id="field-recursive-resolver"><code>recursive_resolver</code></h3>

<p>The recursive resolver for member DNS.
UNBOUND support has been deprecated from NIOS 9.0 onwards.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>BIND</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | BIND |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>BIND</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### recursive_resolver examples

<div class="field-examples" data-field-example="field-recursive-resolver">

Request body example:

```json
{
  "recursive_resolver": "<recursive_resolver>"
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "recursive_resolver": "<recursive_resolver>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-resolver-query-timeout">
<span id="resolver-query-timeout"></span><span id="member-dns-resolver-query-timeout"></span><span id="member:dns.resolver_query_timeout"></span>

<h3 id="field-resolver-query-timeout"><code>resolver_query_timeout</code></h3>

<p>The recursive query timeout for the member. The value must be 0 or
between 10 and 30.</p>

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

<p>resolver_query_timeout is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-resolver-query-timeout">use_resolver_query_timeout</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### resolver_query_timeout examples

<div class="field-examples" data-field-example="field-resolver-query-timeout">

Request body example:

```json
{
  "resolver_query_timeout": 10
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "resolver_query_timeout": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-response-rate-limiting">
<span id="response-rate-limiting"></span><span id="member-dns-response-rate-limiting"></span><span id="member:dns.response_rate_limiting"></span>

<h3 id="field-response-rate-limiting"><code>response_rate_limiting</code></h3>

<p>The response rate limiting settings for the member.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-grid-responseratelimiting">DNS Response Rate Limiting</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;enable_rrl&#39;: False,
&#39;log_only&#39;: False,
&#39;responses_per_second&#39;: 100,
&#39;slip&#39;: 2,
&#39;window&#39;: 15}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>response_rate_limiting is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-response-rate-limiting">use_response_rate_limiting</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### response_rate_limiting examples

<div class="field-examples" data-field-example="field-response-rate-limiting">

Request body example:

```json
{
  "response_rate_limiting": {"value":"<response_rate_limiting>"}
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "response_rate_limiting": {"value":"<response_rate_limiting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-root-name-server-type">
<span id="root-name-server-type"></span><span id="member-dns-root-name-server-type"></span><span id="member:dns.root_name_server_type"></span>

<h3 id="field-root-name-server-type"><code>root_name_server_type</code></h3>

<p>Determines the type of root name servers.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>CUSTOM</p></li> <li><p>INTERNET</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | INTERNET |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>INTERNET</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>root_name_server_type is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-root-name-server">use_root_name_server</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### root_name_server_type examples

<div class="field-examples" data-field-example="field-root-name-server-type">

Request body example:

```json
{
  "root_name_server_type": "<root_name_server_type>"
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "root_name_server_type": "<root_name_server_type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-rpz-disable-nsdname-nsip">
<span id="rpz-disable-nsdname-nsip"></span><span id="member-dns-rpz-disable-nsdname-nsip"></span><span id="member:dns.rpz_disable_nsdname_nsip"></span>

<h3 id="field-rpz-disable-nsdname-nsip"><code>rpz_disable_nsdname_nsip</code></h3>

<p>Enables NSDNAME and NSIP resource records from RPZ feeds at
member level.</p>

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

<p>rpz_disable_nsdname_nsip is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-rpz-disable-nsdname-nsip">use_rpz_disable_nsdname_nsip</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### rpz_disable_nsdname_nsip examples

<div class="field-examples" data-field-example="field-rpz-disable-nsdname-nsip">

Request body example:

```json
{
  "rpz_disable_nsdname_nsip": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "rpz_disable_nsdname_nsip": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-rpz-drop-ip-rule-enabled">
<span id="rpz-drop-ip-rule-enabled"></span><span id="member-dns-rpz-drop-ip-rule-enabled"></span><span id="member:dns.rpz_drop_ip_rule_enabled"></span>

<h3 id="field-rpz-drop-ip-rule-enabled"><code>rpz_drop_ip_rule_enabled</code></h3>

<p>Enables the appliance to ignore RPZ-IP triggers with prefix lengths
less than the specified minimum prefix length.</p>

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

<p>rpz_drop_ip_rule_enabled is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-rpz-drop-ip-rule">use_rpz_drop_ip_rule</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### rpz_drop_ip_rule_enabled examples

<div class="field-examples" data-field-example="field-rpz-drop-ip-rule-enabled">

Request body example:

```json
{
  "rpz_drop_ip_rule_enabled": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "rpz_drop_ip_rule_enabled": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-rpz-drop-ip-rule-min-prefix-length-ipv4">
<span id="rpz-drop-ip-rule-min-prefix-length-ipv4"></span><span id="member-dns-rpz-drop-ip-rule-min-prefix-length-ipv4"></span><span id="member:dns.rpz_drop_ip_rule_min_prefix_length_ipv4"></span>

<h3 id="field-rpz-drop-ip-rule-min-prefix-length-ipv4"><code>rpz_drop_ip_rule_min_prefix_length_ipv4</code></h3>

<p>The minimum prefix length for IPv4 RPZ-IP triggers. The appliance
ignores RPZ-IP triggers with prefix lengths less than the specified
minimum IPv4 prefix length.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 29 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>29</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>rpz_drop_ip_rule_min_prefix_length_ipv4 is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-rpz-drop-ip-rule">use_rpz_drop_ip_rule</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### rpz_drop_ip_rule_min_prefix_length_ipv4 examples

<div class="field-examples" data-field-example="field-rpz-drop-ip-rule-min-prefix-length-ipv4">

Request body example:

```json
{
  "rpz_drop_ip_rule_min_prefix_length_ipv4": 10
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "rpz_drop_ip_rule_min_prefix_length_ipv4": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-rpz-drop-ip-rule-min-prefix-length-ipv6">
<span id="rpz-drop-ip-rule-min-prefix-length-ipv6"></span><span id="member-dns-rpz-drop-ip-rule-min-prefix-length-ipv6"></span><span id="member:dns.rpz_drop_ip_rule_min_prefix_length_ipv6"></span>

<h3 id="field-rpz-drop-ip-rule-min-prefix-length-ipv6"><code>rpz_drop_ip_rule_min_prefix_length_ipv6</code></h3>

<p>The minimum prefix length for IPv6 RPZ-IP triggers. The appliance
ignores RPZ-IP triggers with prefix lengths less than the specified
minimum IPv6 prefix length.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 112 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>112</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>rpz_drop_ip_rule_min_prefix_length_ipv6 is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-rpz-drop-ip-rule">use_rpz_drop_ip_rule</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### rpz_drop_ip_rule_min_prefix_length_ipv6 examples

<div class="field-examples" data-field-example="field-rpz-drop-ip-rule-min-prefix-length-ipv6">

Request body example:

```json
{
  "rpz_drop_ip_rule_min_prefix_length_ipv6": 10
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "rpz_drop_ip_rule_min_prefix_length_ipv6": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-rpz-qname-wait-recurse">
<span id="rpz-qname-wait-recurse"></span><span id="member-dns-rpz-qname-wait-recurse"></span><span id="member:dns.rpz_qname_wait_recurse"></span>

<h3 id="field-rpz-qname-wait-recurse"><code>rpz_qname_wait_recurse</code></h3>

<p>The flag that indicates whether recursive RPZ lookups are enabled.</p>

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

<p>rpz_qname_wait_recurse is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-rpz-qname-wait-recurse">use_rpz_qname_wait_recurse</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### rpz_qname_wait_recurse examples

<div class="field-examples" data-field-example="field-rpz-qname-wait-recurse">

Request body example:

```json
{
  "rpz_qname_wait_recurse": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "rpz_qname_wait_recurse": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-serial-query-rate">
<span id="serial-query-rate"></span><span id="member-dns-serial-query-rate"></span><span id="member:dns.serial_query_rate"></span>

<h3 id="field-serial-query-rate"><code>serial_query_rate</code></h3>

<p>The number of maximum concurrent SOA queries per second for the member.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 20 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>20</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>serial_query_rate is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-serial-query-rate">use_serial_query_rate</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### serial_query_rate examples

<div class="field-examples" data-field-example="field-serial-query-rate">

Request body example:

```json
{
  "serial_query_rate": 10
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "serial_query_rate": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-server-id-directive">
<span id="server-id-directive"></span><span id="member-dns-server-id-directive"></span><span id="member:dns.server_id_directive"></span>

<h3 id="field-server-id-directive"><code>server_id_directive</code></h3>

<p>The value of the server-id directive for BIND and Unbound DNS.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>HOSTNAME</p></li> <li><p>NONE</p></li> <li><p>USER_DEFINED</p></li> </ul> </dd> </dl> |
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

<p>server_id_directive is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-server-id-directive">use_server_id_directive</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### server_id_directive examples

<div class="field-examples" data-field-example="field-server-id-directive">

Request body example:

```json
{
  "server_id_directive": "<server_id_directive>"
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "server_id_directive": "<server_id_directive>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-server-id-directive-string">
<span id="server-id-directive-string"></span><span id="member-dns-server-id-directive-string"></span><span id="member:dns.server_id_directive_string"></span>

<h3 id="field-server-id-directive-string"><code>server_id_directive_string</code></h3>

<p>The value of the user-defined hostname directive for BIND DNS.
To enable user-defined hostname directive, you must set the
bind_hostname_directive to “USER_DEFINED”.</p>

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



#### server_id_directive_string examples

<div class="field-examples" data-field-example="field-server-id-directive-string">

Request body example:

```json
{
  "server_id_directive_string": "<server_id_directive_string>"
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "server_id_directive_string": "<server_id_directive_string>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-skip-in-grid-rpz-queries">
<span id="skip-in-grid-rpz-queries"></span><span id="member-dns-skip-in-grid-rpz-queries"></span><span id="member:dns.skip_in_grid_rpz_queries"></span>

<h3 id="field-skip-in-grid-rpz-queries"><code>skip_in_grid_rpz_queries</code></h3>

<p>Determines if RPZ rules are applied to queries originated from this
member and received by other Grid members.</p>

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



#### skip_in_grid_rpz_queries examples

<div class="field-examples" data-field-example="field-skip-in-grid-rpz-queries">

Request body example:

```json
{
  "skip_in_grid_rpz_queries": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "skip_in_grid_rpz_queries": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-sortlist">
<span id="sortlist"></span><span id="member-dns-sortlist"></span><span id="member:dns.sortlist"></span>

<h3 id="field-sortlist"><code>sortlist</code></h3>

<p>A sort list determines the order of addresses in responses made to
DNS queries. This setting overrides Grid sort list settings.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-sortlist">DNS Sortlist</a> struct array. |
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

<p>sortlist is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-sortlist">use_sortlist</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### sortlist examples

<div class="field-examples" data-field-example="field-sortlist">

Request body example:

```json
{
  "sortlist": ["<sortlist>"]
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "sortlist": ["<sortlist>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-store-locally">
<span id="store-locally"></span><span id="member-dns-store-locally"></span><span id="member:dns.store_locally"></span>

<h3 id="field-store-locally"><code>store_locally</code></h3>

<p>The flag that indicates whether the storage of query capture reports
on the appliance is enabled or disabled.</p>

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



#### store_locally examples

<div class="field-examples" data-field-example="field-store-locally">

Request body example:

```json
{
  "store_locally": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "store_locally": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-syslog-facility">
<span id="syslog-facility"></span><span id="member-dns-syslog-facility"></span><span id="member:dns.syslog_facility"></span>

<h3 id="field-syslog-facility"><code>syslog_facility</code></h3>

<p>The syslog facility. This is the location on the syslog server
to which you want to sort the DNS logging messages. This setting
overrides the Grid logging facility settings.</p>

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

<p>syslog_facility is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-syslog-facility">use_syslog_facility</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### syslog_facility examples

<div class="field-examples" data-field-example="field-syslog-facility">

Request body example:

```json
{
  "syslog_facility": "<syslog_facility>"
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "syslog_facility": "<syslog_facility>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-tcp-idle-timeout">
<span id="tcp-idle-timeout"></span><span id="member-dns-tcp-idle-timeout"></span><span id="member:dns.tcp_idle_timeout"></span>

<h3 id="field-tcp-idle-timeout"><code>tcp_idle_timeout</code></h3>

<p>TCP Idle timeout for DNS over TLS connections.</p>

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



#### tcp_idle_timeout examples

<div class="field-examples" data-field-example="field-tcp-idle-timeout">

Request body example:

```json
{
  "tcp_idle_timeout": 10
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "tcp_idle_timeout": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-tls-session-duration">
<span id="tls-session-duration"></span><span id="member-dns-tls-session-duration"></span><span id="member:dns.tls_session_duration"></span>

<h3 id="field-tls-session-duration"><code>tls_session_duration</code></h3>

<p>DNS over TLS sessions duration.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 60 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>60</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### tls_session_duration examples

<div class="field-examples" data-field-example="field-tls-session-duration">

Request body example:

```json
{
  "tls_session_duration": 10
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "tls_session_duration": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-transfer-excluded-servers">
<span id="transfer-excluded-servers"></span><span id="member-dns-transfer-excluded-servers"></span><span id="member:dns.transfer_excluded_servers"></span>

<h3 id="field-transfer-excluded-servers"><code>transfer_excluded_servers</code></h3>

<p>Excludes specified DNS servers during zone transfers.</p>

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

<p>transfer_excluded_servers is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-zone-transfer-format">use_zone_transfer_format</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### transfer_excluded_servers examples

<div class="field-examples" data-field-example="field-transfer-excluded-servers">

Request body example:

```json
{
  "transfer_excluded_servers": ["<transfer_excluded_servers>"]
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "transfer_excluded_servers": ["<transfer_excluded_servers>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-transfer-format">
<span id="transfer-format"></span><span id="member-dns-transfer-format"></span><span id="member:dns.transfer_format"></span>

<h3 id="field-transfer-format"><code>transfer_format</code></h3>

<p>The BIND format for a zone transfer. This provides tracking
capabilities for single or multiple transfers and their associated
servers.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>MANY_ANSWERS</p></li> <li><p>ONE_ANSWER</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | MANY_ANSWERS |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>MANY_ANSWERS</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>transfer_format is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-zone-transfer-format">use_zone_transfer_format</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### transfer_format examples

<div class="field-examples" data-field-example="field-transfer-format">

Request body example:

```json
{
  "transfer_format": "<transfer_format>"
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "transfer_format": "<transfer_format>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-transfers-in">
<span id="transfers-in"></span><span id="member-dns-transfers-in"></span><span id="member:dns.transfers_in"></span>

<h3 id="field-transfers-in"><code>transfers_in</code></h3>

<p>The number of maximum concurrent transfers for the member.</p>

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

<p>transfers_in is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-transfers-in">use_transfers_in</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### transfers_in examples

<div class="field-examples" data-field-example="field-transfers-in">

Request body example:

```json
{
  "transfers_in": 10
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "transfers_in": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-transfers-out">
<span id="transfers-out"></span><span id="member-dns-transfers-out"></span><span id="member:dns.transfers_out"></span>

<h3 id="field-transfers-out"><code>transfers_out</code></h3>

<p>The number of maximum outbound concurrent zone transfers for the
member.</p>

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

<p>transfers_out is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-transfers-out">use_transfers_out</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### transfers_out examples

<div class="field-examples" data-field-example="field-transfers-out">

Request body example:

```json
{
  "transfers_out": 10
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "transfers_out": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-transfers-per-ns">
<span id="transfers-per-ns"></span><span id="member-dns-transfers-per-ns"></span><span id="member:dns.transfers_per_ns"></span>

<h3 id="field-transfers-per-ns"><code>transfers_per_ns</code></h3>

<p>The number of maximum concurrent transfers per member for the member.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 2 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>2</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>transfers_per_ns is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-transfers-per-ns">use_transfers_per_ns</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### transfers_per_ns examples

<div class="field-examples" data-field-example="field-transfers-per-ns">

Request body example:

```json
{
  "transfers_per_ns": 10
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "transfers_per_ns": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-upstream-address-family-preference">
<span id="upstream-address-family-preference"></span><span id="member-dns-upstream-address-family-preference"></span><span id="member:dns.upstream_address_family_preference"></span>

<h3 id="field-upstream-address-family-preference"><code>upstream_address_family_preference</code></h3>

<p>Upstream address family preference when dual mode is configured.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>ANY</p></li> <li><p>IPV4</p></li> <li><p>IPV6</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | ANY |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>ANY</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### upstream_address_family_preference examples

<div class="field-examples" data-field-example="field-upstream-address-family-preference">

Request body example:

```json
{
  "upstream_address_family_preference": "192.0.2.10"
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "upstream_address_family_preference": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-add-client-ip-mac-options">
<span id="use-add-client-ip-mac-options"></span><span id="member-dns-use-add-client-ip-mac-options"></span><span id="member:dns.use_add_client_ip_mac_options"></span>

<h3 id="field-use-add-client-ip-mac-options"><code>use_add_client_ip_mac_options</code></h3>

<p>Use flag for: add_client_ip_mac_options</p>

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



#### use_add_client_ip_mac_options examples

<div class="field-examples" data-field-example="field-use-add-client-ip-mac-options">

Request body example:

```json
{
  "use_add_client_ip_mac_options": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_add_client_ip_mac_options": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-allow-query">
<span id="use-allow-query"></span><span id="member-dns-use-allow-query"></span><span id="member:dns.use_allow_query"></span>

<h3 id="field-use-allow-query"><code>use_allow_query</code></h3>

<p>Use flag for: allow_query</p>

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
  "_ref": "member:dns/<object-reference>",
  "use_allow_query": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-allow-transfer">
<span id="use-allow-transfer"></span><span id="member-dns-use-allow-transfer"></span><span id="member:dns.use_allow_transfer"></span>

<h3 id="field-use-allow-transfer"><code>use_allow_transfer</code></h3>

<p>Use flag for: allow_transfer</p>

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
  "_ref": "member:dns/<object-reference>",
  "use_allow_transfer": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-attack-mitigation">
<span id="use-attack-mitigation"></span><span id="member-dns-use-attack-mitigation"></span><span id="member:dns.use_attack_mitigation"></span>

<h3 id="field-use-attack-mitigation"><code>use_attack_mitigation</code></h3>

<p>Use flag for: attack_mitigation</p>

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



#### use_attack_mitigation examples

<div class="field-examples" data-field-example="field-use-attack-mitigation">

Request body example:

```json
{
  "use_attack_mitigation": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_attack_mitigation": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-auto-blackhole">
<span id="use-auto-blackhole"></span><span id="member-dns-use-auto-blackhole"></span><span id="member:dns.use_auto_blackhole"></span>

<h3 id="field-use-auto-blackhole"><code>use_auto_blackhole</code></h3>

<p>Use flag for: auto_blackhole</p>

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



#### use_auto_blackhole examples

<div class="field-examples" data-field-example="field-use-auto-blackhole">

Request body example:

```json
{
  "use_auto_blackhole": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_auto_blackhole": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-bind-hostname-directive">
<span id="use-bind-hostname-directive"></span><span id="member-dns-use-bind-hostname-directive"></span><span id="member:dns.use_bind_hostname_directive"></span>

<h3 id="field-use-bind-hostname-directive"><code>use_bind_hostname_directive</code></h3>

<p>Use flag for: bind_hostname_directive</p>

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



#### use_bind_hostname_directive examples

<div class="field-examples" data-field-example="field-use-bind-hostname-directive">

Request body example:

```json
{
  "use_bind_hostname_directive": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_bind_hostname_directive": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-blackhole">
<span id="use-blackhole"></span><span id="member-dns-use-blackhole"></span><span id="member:dns.use_blackhole"></span>

<h3 id="field-use-blackhole"><code>use_blackhole</code></h3>

<p>Use flag for: enable_blackhole</p>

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



#### use_blackhole examples

<div class="field-examples" data-field-example="field-use-blackhole">

Request body example:

```json
{
  "use_blackhole": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_blackhole": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-blacklist">
<span id="use-blacklist"></span><span id="member-dns-use-blacklist"></span><span id="member:dns.use_blacklist"></span>

<h3 id="field-use-blacklist"><code>use_blacklist</code></h3>

<p>Use flag for: blackhole_list
, blacklist_action, blacklist_log_query, blacklist_redirect_addresses, blacklist_redirect_ttl, blacklist_rulesets, enable_blacklist</p>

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



#### use_blacklist examples

<div class="field-examples" data-field-example="field-use-blacklist">

Request body example:

```json
{
  "use_blacklist": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_blacklist": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-capture-dns-queries-on-all-domains">
<span id="use-capture-dns-queries-on-all-domains"></span><span id="member-dns-use-capture-dns-queries-on-all-domains"></span><span id="member:dns.use_capture_dns_queries_on_all_domains"></span>

<h3 id="field-use-capture-dns-queries-on-all-domains"><code>use_capture_dns_queries_on_all_domains</code></h3>

<p>Use flag for: capture_dns_queries_on_all_domains</p>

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



#### use_capture_dns_queries_on_all_domains examples

<div class="field-examples" data-field-example="field-use-capture-dns-queries-on-all-domains">

Request body example:

```json
{
  "use_capture_dns_queries_on_all_domains": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_capture_dns_queries_on_all_domains": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-copy-client-ip-mac-options">
<span id="use-copy-client-ip-mac-options"></span><span id="member-dns-use-copy-client-ip-mac-options"></span><span id="member:dns.use_copy_client_ip_mac_options"></span>

<h3 id="field-use-copy-client-ip-mac-options"><code>use_copy_client_ip_mac_options</code></h3>

<p>Use flag for: copy_client_ip_mac_options</p>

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



#### use_copy_client_ip_mac_options examples

<div class="field-examples" data-field-example="field-use-copy-client-ip-mac-options">

Request body example:

```json
{
  "use_copy_client_ip_mac_options": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_copy_client_ip_mac_options": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-copy-xfer-to-notify">
<span id="use-copy-xfer-to-notify"></span><span id="member-dns-use-copy-xfer-to-notify"></span><span id="member:dns.use_copy_xfer_to_notify"></span>

<h3 id="field-use-copy-xfer-to-notify"><code>use_copy_xfer_to_notify</code></h3>

<p>Use flag for: copy_xfer_to_notify</p>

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
  "_ref": "member:dns/<object-reference>",
  "use_copy_xfer_to_notify": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-disable-edns">
<span id="use-disable-edns"></span><span id="member-dns-use-disable-edns"></span><span id="member:dns.use_disable_edns"></span>

<h3 id="field-use-disable-edns"><code>use_disable_edns</code></h3>

<p>Use flag for: disable_edns</p>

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



#### use_disable_edns examples

<div class="field-examples" data-field-example="field-use-disable-edns">

Request body example:

```json
{
  "use_disable_edns": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_disable_edns": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-dns64">
<span id="use-dns64"></span><span id="member-dns-use-dns64"></span><span id="member:dns.use_dns64"></span>

<h3 id="field-use-dns64"><code>use_dns64</code></h3>

<p>Use flag for: enable_dns64
, dns64_groups</p>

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



#### use_dns64 examples

<div class="field-examples" data-field-example="field-use-dns64">

Request body example:

```json
{
  "use_dns64": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_dns64": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-dns-cache-acceleration-ttl">
<span id="use-dns-cache-acceleration-ttl"></span><span id="member-dns-use-dns-cache-acceleration-ttl"></span><span id="member:dns.use_dns_cache_acceleration_ttl"></span>

<h3 id="field-use-dns-cache-acceleration-ttl"><code>use_dns_cache_acceleration_ttl</code></h3>

<p>Use flag for: dns_cache_acceleration_ttl</p>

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



#### use_dns_cache_acceleration_ttl examples

<div class="field-examples" data-field-example="field-use-dns-cache-acceleration-ttl">

Request body example:

```json
{
  "use_dns_cache_acceleration_ttl": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_dns_cache_acceleration_ttl": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-dns-health-check">
<span id="use-dns-health-check"></span><span id="member-dns-use-dns-health-check"></span><span id="member:dns.use_dns_health_check"></span>

<h3 id="field-use-dns-health-check"><code>use_dns_health_check</code></h3>

<p>Use flag for: dns_health_check_domain_list
, dns_health_check_recursion_flag, dns_health_check_anycast_control, enable_dns_health_check, dns_health_check_interval, dns_health_check_timeout, dns_health_check_retries</p>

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



#### use_dns_health_check examples

<div class="field-examples" data-field-example="field-use-dns-health-check">

Request body example:

```json
{
  "use_dns_health_check": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_dns_health_check": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-dnssec">
<span id="use-dnssec"></span><span id="member-dns-use-dnssec"></span><span id="member:dns.use_dnssec"></span>

<h3 id="field-use-dnssec"><code>use_dnssec</code></h3>

<p>Use flag for: dnssec_enabled
, dnssec_expired_signatures_enabled, dnssec_validation_enabled, dnssec_trusted_keys</p>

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



#### use_dnssec examples

<div class="field-examples" data-field-example="field-use-dnssec">

Request body example:

```json
{
  "use_dnssec": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_dnssec": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-dnstap-setting">
<span id="use-dnstap-setting"></span><span id="member-dns-use-dnstap-setting"></span><span id="member:dns.use_dnstap_setting"></span>

<h3 id="field-use-dnstap-setting"><code>use_dnstap_setting</code></h3>

<p>Use flag for: enable_dnstap_queries
, enable_dnstap_responses, enable_dnstap_violations_tls, dnstap_setting</p>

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



#### use_dnstap_setting examples

<div class="field-examples" data-field-example="field-use-dnstap-setting">

Request body example:

```json
{
  "use_dnstap_setting": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_dnstap_setting": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-dtc-dns-queries-specific-behavior">
<span id="use-dtc-dns-queries-specific-behavior"></span><span id="member-dns-use-dtc-dns-queries-specific-behavior"></span><span id="member:dns.use_dtc_dns_queries_specific_behavior"></span>

<h3 id="field-use-dtc-dns-queries-specific-behavior"><code>use_dtc_dns_queries_specific_behavior</code></h3>

<p>Use flag for: dtc_dns_queries_specific_behavior</p>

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



#### use_dtc_dns_queries_specific_behavior examples

<div class="field-examples" data-field-example="field-use-dtc-dns-queries-specific-behavior">

Request body example:

```json
{
  "use_dtc_dns_queries_specific_behavior": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_dtc_dns_queries_specific_behavior": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-dtc-edns-prefer-client-subnet">
<span id="use-dtc-edns-prefer-client-subnet"></span><span id="member-dns-use-dtc-edns-prefer-client-subnet"></span><span id="member:dns.use_dtc_edns_prefer_client_subnet"></span>

<h3 id="field-use-dtc-edns-prefer-client-subnet"><code>use_dtc_edns_prefer_client_subnet</code></h3>

<p>Use flag for: dtc_edns_prefer_client_subnet</p>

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



#### use_dtc_edns_prefer_client_subnet examples

<div class="field-examples" data-field-example="field-use-dtc-edns-prefer-client-subnet">

Request body example:

```json
{
  "use_dtc_edns_prefer_client_subnet": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_dtc_edns_prefer_client_subnet": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-edns-udp-size">
<span id="use-edns-udp-size"></span><span id="member-dns-use-edns-udp-size"></span><span id="member:dns.use_edns_udp_size"></span>

<h3 id="field-use-edns-udp-size"><code>use_edns_udp_size</code></h3>

<p>Use flag for: edns_udp_size</p>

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



#### use_edns_udp_size examples

<div class="field-examples" data-field-example="field-use-edns-udp-size">

Request body example:

```json
{
  "use_edns_udp_size": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_edns_udp_size": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-enable-capture-dns">
<span id="use-enable-capture-dns"></span><span id="member-dns-use-enable-capture-dns"></span><span id="member:dns.use_enable_capture_dns"></span>

<h3 id="field-use-enable-capture-dns"><code>use_enable_capture_dns</code></h3>

<p>Use flag for: enable_capture_dns_queries
, enable_capture_dns_responses</p>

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



#### use_enable_capture_dns examples

<div class="field-examples" data-field-example="field-use-enable-capture-dns">

Request body example:

```json
{
  "use_enable_capture_dns": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_enable_capture_dns": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-enable-excluded-domain-names">
<span id="use-enable-excluded-domain-names"></span><span id="member-dns-use-enable-excluded-domain-names"></span><span id="member:dns.use_enable_excluded_domain_names"></span>

<h3 id="field-use-enable-excluded-domain-names"><code>use_enable_excluded_domain_names</code></h3>

<p>Use flag for: enable_excluded_domain_names</p>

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



#### use_enable_excluded_domain_names examples

<div class="field-examples" data-field-example="field-use-enable-excluded-domain-names">

Request body example:

```json
{
  "use_enable_excluded_domain_names": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_enable_excluded_domain_names": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-enable-gss-tsig">
<span id="use-enable-gss-tsig"></span><span id="member-dns-use-enable-gss-tsig"></span><span id="member:dns.use_enable_gss_tsig"></span>

<h3 id="field-use-enable-gss-tsig"><code>use_enable_gss_tsig</code></h3>

<p>Use flag for: enable_gss_tsig</p>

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

Request body example:

```json
{
  "use_enable_gss_tsig": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_enable_gss_tsig": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-enable-query-rewrite">
<span id="use-enable-query-rewrite"></span><span id="member-dns-use-enable-query-rewrite"></span><span id="member:dns.use_enable_query_rewrite"></span>

<h3 id="field-use-enable-query-rewrite"><code>use_enable_query_rewrite</code></h3>

<p>Use flag for: enable_query_rewrite</p>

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



#### use_enable_query_rewrite examples

<div class="field-examples" data-field-example="field-use-enable-query-rewrite">

Request body example:

```json
{
  "use_enable_query_rewrite": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_enable_query_rewrite": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-filter-aaaa">
<span id="use-filter-aaaa"></span><span id="member-dns-use-filter-aaaa"></span><span id="member:dns.use_filter_aaaa"></span>

<h3 id="field-use-filter-aaaa"><code>use_filter_aaaa</code></h3>

<p>Use flag for: filter_aaaa
, filter_aaaa_list</p>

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



#### use_filter_aaaa examples

<div class="field-examples" data-field-example="field-use-filter-aaaa">

Request body example:

```json
{
  "use_filter_aaaa": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_filter_aaaa": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-fixed-rrset-order-fqdns">
<span id="use-fixed-rrset-order-fqdns"></span><span id="member-dns-use-fixed-rrset-order-fqdns"></span><span id="member:dns.use_fixed_rrset_order_fqdns"></span>

<h3 id="field-use-fixed-rrset-order-fqdns"><code>use_fixed_rrset_order_fqdns</code></h3>

<p>Use flag for: fixed_rrset_order_fqdns
, enable_fixed_rrset_order_fqdns</p>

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



#### use_fixed_rrset_order_fqdns examples

<div class="field-examples" data-field-example="field-use-fixed-rrset-order-fqdns">

Request body example:

```json
{
  "use_fixed_rrset_order_fqdns": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_fixed_rrset_order_fqdns": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-forward-updates">
<span id="use-forward-updates"></span><span id="member-dns-use-forward-updates"></span><span id="member:dns.use_forward_updates"></span>

<h3 id="field-use-forward-updates"><code>use_forward_updates</code></h3>

<p>Use flag for: forward_updates</p>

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



#### use_forward_updates examples

<div class="field-examples" data-field-example="field-use-forward-updates">

Request body example:

```json
{
  "use_forward_updates": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_forward_updates": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-forwarders">
<span id="use-forwarders"></span><span id="member-dns-use-forwarders"></span><span id="member:dns.use_forwarders"></span>

<h3 id="field-use-forwarders"><code>use_forwarders</code></h3>

<p>Use flag for: forwarders
, forward_only</p>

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



#### use_forwarders examples

<div class="field-examples" data-field-example="field-use-forwarders">

Request body example:

```json
{
  "use_forwarders": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_forwarders": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ftc">
<span id="use-ftc"></span><span id="member-dns-use-ftc"></span><span id="member:dns.use_ftc"></span>

<h3 id="field-use-ftc"><code>use_ftc</code></h3>

<p>Use flag for: enable_ftc
, ftc_expired_record_ttl, ftc_expired_record_timeout</p>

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



#### use_ftc examples

<div class="field-examples" data-field-example="field-use-ftc">

Request body example:

```json
{
  "use_ftc": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_ftc": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-gss-tsig-keys">
<span id="use-gss-tsig-keys"></span><span id="member-dns-use-gss-tsig-keys"></span><span id="member:dns.use_gss_tsig_keys"></span>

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

Request body example:

```json
{
  "use_gss_tsig_keys": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_gss_tsig_keys": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-lan2-ipv6-port">
<span id="use-lan2-ipv6-port"></span><span id="member-dns-use-lan2-ipv6-port"></span><span id="member:dns.use_lan2_ipv6_port"></span>

<h3 id="field-use-lan2-ipv6-port"><code>use_lan2_ipv6_port</code></h3>

<p>Determines if the DNS service on the IPv6 LAN2 port is enabled or not.</p>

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



#### use_lan2_ipv6_port examples

<div class="field-examples" data-field-example="field-use-lan2-ipv6-port">

Request body example:

```json
{
  "use_lan2_ipv6_port": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_lan2_ipv6_port": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-lan2-port">
<span id="use-lan2-port"></span><span id="member-dns-use-lan2-port"></span><span id="member:dns.use_lan2_port"></span>

<h3 id="field-use-lan2-port"><code>use_lan2_port</code></h3>

<p>Determines if the DNS service on the LAN2 port is enabled or not.</p>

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



#### use_lan2_port examples

<div class="field-examples" data-field-example="field-use-lan2-port">

Request body example:

```json
{
  "use_lan2_port": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_lan2_port": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-lan-ipv6-port">
<span id="use-lan-ipv6-port"></span><span id="member-dns-use-lan-ipv6-port"></span><span id="member:dns.use_lan_ipv6_port"></span>

<h3 id="field-use-lan-ipv6-port"><code>use_lan_ipv6_port</code></h3>

<p>Determines if the DNS service on the IPv6 LAN port is enabled or not.</p>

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



#### use_lan_ipv6_port examples

<div class="field-examples" data-field-example="field-use-lan-ipv6-port">

Request body example:

```json
{
  "use_lan_ipv6_port": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_lan_ipv6_port": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-lan-port">
<span id="use-lan-port"></span><span id="member-dns-use-lan-port"></span><span id="member:dns.use_lan_port"></span>

<h3 id="field-use-lan-port"><code>use_lan_port</code></h3>

<p>Determines the status of the use of DNS services on the IPv4 LAN1 port.</p>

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



#### use_lan_port examples

<div class="field-examples" data-field-example="field-use-lan-port">

Request body example:

```json
{
  "use_lan_port": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_lan_port": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-logging-categories">
<span id="use-logging-categories"></span><span id="member-dns-use-logging-categories"></span><span id="member:dns.use_logging_categories"></span>

<h3 id="field-use-logging-categories"><code>use_logging_categories</code></h3>

<p>Use flag for: logging_categories</p>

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



#### use_logging_categories examples

<div class="field-examples" data-field-example="field-use-logging-categories">

Request body example:

```json
{
  "use_logging_categories": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_logging_categories": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-max-cache-ttl">
<span id="use-max-cache-ttl"></span><span id="member-dns-use-max-cache-ttl"></span><span id="member:dns.use_max_cache_ttl"></span>

<h3 id="field-use-max-cache-ttl"><code>use_max_cache_ttl</code></h3>

<p>Use flag for: max_cache_ttl</p>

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



#### use_max_cache_ttl examples

<div class="field-examples" data-field-example="field-use-max-cache-ttl">

Request body example:

```json
{
  "use_max_cache_ttl": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_max_cache_ttl": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-max-cached-lifetime">
<span id="use-max-cached-lifetime"></span><span id="member-dns-use-max-cached-lifetime"></span><span id="member:dns.use_max_cached_lifetime"></span>

<h3 id="field-use-max-cached-lifetime"><code>use_max_cached_lifetime</code></h3>

<p>Use flag for: max_cached_lifetime</p>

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



#### use_max_cached_lifetime examples

<div class="field-examples" data-field-example="field-use-max-cached-lifetime">

Request body example:

```json
{
  "use_max_cached_lifetime": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_max_cached_lifetime": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-max-ncache-ttl">
<span id="use-max-ncache-ttl"></span><span id="member-dns-use-max-ncache-ttl"></span><span id="member:dns.use_max_ncache_ttl"></span>

<h3 id="field-use-max-ncache-ttl"><code>use_max_ncache_ttl</code></h3>

<p>Use flag for: max_ncache_ttl</p>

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



#### use_max_ncache_ttl examples

<div class="field-examples" data-field-example="field-use-max-ncache-ttl">

Request body example:

```json
{
  "use_max_ncache_ttl": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_max_ncache_ttl": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-max-udp-size">
<span id="use-max-udp-size"></span><span id="member-dns-use-max-udp-size"></span><span id="member:dns.use_max_udp_size"></span>

<h3 id="field-use-max-udp-size"><code>use_max_udp_size</code></h3>

<p>Use flag for: max_udp_size</p>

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



#### use_max_udp_size examples

<div class="field-examples" data-field-example="field-use-max-udp-size">

Request body example:

```json
{
  "use_max_udp_size": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_max_udp_size": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-mgmt-ipv6-port">
<span id="use-mgmt-ipv6-port"></span><span id="member-dns-use-mgmt-ipv6-port"></span><span id="member:dns.use_mgmt_ipv6_port"></span>

<h3 id="field-use-mgmt-ipv6-port"><code>use_mgmt_ipv6_port</code></h3>

<p>Determines if the DNS services on the IPv6 MGMT port is enabled or not.</p>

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



#### use_mgmt_ipv6_port examples

<div class="field-examples" data-field-example="field-use-mgmt-ipv6-port">

Request body example:

```json
{
  "use_mgmt_ipv6_port": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_mgmt_ipv6_port": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-mgmt-port">
<span id="use-mgmt-port"></span><span id="member-dns-use-mgmt-port"></span><span id="member:dns.use_mgmt_port"></span>

<h3 id="field-use-mgmt-port"><code>use_mgmt_port</code></h3>

<p>Determines if the DNS services on the MGMT port is enabled or not.</p>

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



#### use_mgmt_port examples

<div class="field-examples" data-field-example="field-use-mgmt-port">

Request body example:

```json
{
  "use_mgmt_port": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_mgmt_port": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-notify-delay">
<span id="use-notify-delay"></span><span id="member-dns-use-notify-delay"></span><span id="member:dns.use_notify_delay"></span>

<h3 id="field-use-notify-delay"><code>use_notify_delay</code></h3>

<p>Use flag for: notify_delay</p>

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
  "_ref": "member:dns/<object-reference>",
  "use_notify_delay": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-nxdomain-redirect">
<span id="use-nxdomain-redirect"></span><span id="member-dns-use-nxdomain-redirect"></span><span id="member:dns.use_nxdomain_redirect"></span>

<h3 id="field-use-nxdomain-redirect"><code>use_nxdomain_redirect</code></h3>

<p>Use flag for: nxdomain_redirect
, nxdomain_redirect_addresses, nxdomain_redirect_addresses_v6, nxdomain_redirect_ttl, nxdomain_log_query, nxdomain_rulesets</p>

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



#### use_nxdomain_redirect examples

<div class="field-examples" data-field-example="field-use-nxdomain-redirect">

Request body example:

```json
{
  "use_nxdomain_redirect": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_nxdomain_redirect": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-record-name-policy">
<span id="use-record-name-policy"></span><span id="member-dns-use-record-name-policy"></span><span id="member:dns.use_record_name_policy"></span>

<h3 id="field-use-record-name-policy"><code>use_record_name_policy</code></h3>

<p>Use flag for: record_name_policy</p>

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
  "_ref": "member:dns/<object-reference>",
  "use_record_name_policy": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-recursive-client-limit">
<span id="use-recursive-client-limit"></span><span id="member-dns-use-recursive-client-limit"></span><span id="member:dns.use_recursive_client_limit"></span>

<h3 id="field-use-recursive-client-limit"><code>use_recursive_client_limit</code></h3>

<p>Use flag for: recursive_client_limit</p>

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



#### use_recursive_client_limit examples

<div class="field-examples" data-field-example="field-use-recursive-client-limit">

Request body example:

```json
{
  "use_recursive_client_limit": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_recursive_client_limit": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-recursive-query-setting">
<span id="use-recursive-query-setting"></span><span id="member-dns-use-recursive-query-setting"></span><span id="member:dns.use_recursive_query_setting"></span>

<h3 id="field-use-recursive-query-setting"><code>use_recursive_query_setting</code></h3>

<p>Use flag for: allow_recursive_query
, recursive_query_list</p>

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



#### use_recursive_query_setting examples

<div class="field-examples" data-field-example="field-use-recursive-query-setting">

Request body example:

```json
{
  "use_recursive_query_setting": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_recursive_query_setting": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-resolver-query-timeout">
<span id="use-resolver-query-timeout"></span><span id="member-dns-use-resolver-query-timeout"></span><span id="member:dns.use_resolver_query_timeout"></span>

<h3 id="field-use-resolver-query-timeout"><code>use_resolver_query_timeout</code></h3>

<p>Use flag for: resolver_query_timeout</p>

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



#### use_resolver_query_timeout examples

<div class="field-examples" data-field-example="field-use-resolver-query-timeout">

Request body example:

```json
{
  "use_resolver_query_timeout": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_resolver_query_timeout": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-response-rate-limiting">
<span id="use-response-rate-limiting"></span><span id="member-dns-use-response-rate-limiting"></span><span id="member:dns.use_response_rate_limiting"></span>

<h3 id="field-use-response-rate-limiting"><code>use_response_rate_limiting</code></h3>

<p>Use flag for: response_rate_limiting</p>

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



#### use_response_rate_limiting examples

<div class="field-examples" data-field-example="field-use-response-rate-limiting">

Request body example:

```json
{
  "use_response_rate_limiting": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_response_rate_limiting": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-root-name-server">
<span id="use-root-name-server"></span><span id="member-dns-use-root-name-server"></span><span id="member:dns.use_root_name_server"></span>

<h3 id="field-use-root-name-server"><code>use_root_name_server</code></h3>

<p>Use flag for: root_name_server_type
, custom_root_name_servers, use_root_server_for_all_views</p>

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



#### use_root_name_server examples

<div class="field-examples" data-field-example="field-use-root-name-server">

Request body example:

```json
{
  "use_root_name_server": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_root_name_server": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-root-server-for-all-views">
<span id="use-root-server-for-all-views"></span><span id="member-dns-use-root-server-for-all-views"></span><span id="member:dns.use_root_server_for_all_views"></span>

<h3 id="field-use-root-server-for-all-views"><code>use_root_server_for_all_views</code></h3>

<p>Determines if root name servers should be applied to all views or
only to Default view.</p>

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

<p>use_root_server_for_all_views is associated with the field <a href="/reference/objects/member-dns/#member-dns-use-root-name-server">use_root_name_server</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### use_root_server_for_all_views examples

<div class="field-examples" data-field-example="field-use-root-server-for-all-views">

Request body example:

```json
{
  "use_root_server_for_all_views": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_root_server_for_all_views": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-rpz-disable-nsdname-nsip">
<span id="use-rpz-disable-nsdname-nsip"></span><span id="member-dns-use-rpz-disable-nsdname-nsip"></span><span id="member:dns.use_rpz_disable_nsdname_nsip"></span>

<h3 id="field-use-rpz-disable-nsdname-nsip"><code>use_rpz_disable_nsdname_nsip</code></h3>

<p>Use flag for: rpz_disable_nsdname_nsip</p>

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



#### use_rpz_disable_nsdname_nsip examples

<div class="field-examples" data-field-example="field-use-rpz-disable-nsdname-nsip">

Request body example:

```json
{
  "use_rpz_disable_nsdname_nsip": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_rpz_disable_nsdname_nsip": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-rpz-drop-ip-rule">
<span id="use-rpz-drop-ip-rule"></span><span id="member-dns-use-rpz-drop-ip-rule"></span><span id="member:dns.use_rpz_drop_ip_rule"></span>

<h3 id="field-use-rpz-drop-ip-rule"><code>use_rpz_drop_ip_rule</code></h3>

<p>Use flag for: rpz_drop_ip_rule_enabled
, rpz_drop_ip_rule_min_prefix_length_ipv4, rpz_drop_ip_rule_min_prefix_length_ipv6</p>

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



#### use_rpz_drop_ip_rule examples

<div class="field-examples" data-field-example="field-use-rpz-drop-ip-rule">

Request body example:

```json
{
  "use_rpz_drop_ip_rule": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_rpz_drop_ip_rule": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-rpz-qname-wait-recurse">
<span id="use-rpz-qname-wait-recurse"></span><span id="member-dns-use-rpz-qname-wait-recurse"></span><span id="member:dns.use_rpz_qname_wait_recurse"></span>

<h3 id="field-use-rpz-qname-wait-recurse"><code>use_rpz_qname_wait_recurse</code></h3>

<p>Use flag for: rpz_qname_wait_recurse</p>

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



#### use_rpz_qname_wait_recurse examples

<div class="field-examples" data-field-example="field-use-rpz-qname-wait-recurse">

Request body example:

```json
{
  "use_rpz_qname_wait_recurse": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_rpz_qname_wait_recurse": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-serial-query-rate">
<span id="use-serial-query-rate"></span><span id="member-dns-use-serial-query-rate"></span><span id="member:dns.use_serial_query_rate"></span>

<h3 id="field-use-serial-query-rate"><code>use_serial_query_rate</code></h3>

<p>Use flag for: serial_query_rate</p>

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



#### use_serial_query_rate examples

<div class="field-examples" data-field-example="field-use-serial-query-rate">

Request body example:

```json
{
  "use_serial_query_rate": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_serial_query_rate": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-server-id-directive">
<span id="use-server-id-directive"></span><span id="member-dns-use-server-id-directive"></span><span id="member:dns.use_server_id_directive"></span>

<h3 id="field-use-server-id-directive"><code>use_server_id_directive</code></h3>

<p>Use flag for: server_id_directive</p>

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



#### use_server_id_directive examples

<div class="field-examples" data-field-example="field-use-server-id-directive">

Request body example:

```json
{
  "use_server_id_directive": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_server_id_directive": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-sortlist">
<span id="use-sortlist"></span><span id="member-dns-use-sortlist"></span><span id="member:dns.use_sortlist"></span>

<h3 id="field-use-sortlist"><code>use_sortlist</code></h3>

<p>Use flag for: sortlist</p>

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



#### use_sortlist examples

<div class="field-examples" data-field-example="field-use-sortlist">

Request body example:

```json
{
  "use_sortlist": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_sortlist": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-source-ports">
<span id="use-source-ports"></span><span id="member-dns-use-source-ports"></span><span id="member:dns.use_source_ports"></span>

<h3 id="field-use-source-ports"><code>use_source_ports</code></h3>

<p>Use flag for: enable_notify_source_port
, notify_source_port, enable_query_source_port, query_source_port</p>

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



#### use_source_ports examples

<div class="field-examples" data-field-example="field-use-source-ports">

Request body example:

```json
{
  "use_source_ports": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_source_ports": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-syslog-facility">
<span id="use-syslog-facility"></span><span id="member-dns-use-syslog-facility"></span><span id="member:dns.use_syslog_facility"></span>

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

Request body example:

```json
{
  "use_syslog_facility": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_syslog_facility": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-transfers-in">
<span id="use-transfers-in"></span><span id="member-dns-use-transfers-in"></span><span id="member:dns.use_transfers_in"></span>

<h3 id="field-use-transfers-in"><code>use_transfers_in</code></h3>

<p>Use flag for: transfers_in</p>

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



#### use_transfers_in examples

<div class="field-examples" data-field-example="field-use-transfers-in">

Request body example:

```json
{
  "use_transfers_in": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_transfers_in": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-transfers-out">
<span id="use-transfers-out"></span><span id="member-dns-use-transfers-out"></span><span id="member:dns.use_transfers_out"></span>

<h3 id="field-use-transfers-out"><code>use_transfers_out</code></h3>

<p>Use flag for: transfers_out</p>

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



#### use_transfers_out examples

<div class="field-examples" data-field-example="field-use-transfers-out">

Request body example:

```json
{
  "use_transfers_out": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_transfers_out": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-transfers-per-ns">
<span id="use-transfers-per-ns"></span><span id="member-dns-use-transfers-per-ns"></span><span id="member:dns.use_transfers_per_ns"></span>

<h3 id="field-use-transfers-per-ns"><code>use_transfers_per_ns</code></h3>

<p>Use flag for: transfers_per_ns</p>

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



#### use_transfers_per_ns examples

<div class="field-examples" data-field-example="field-use-transfers-per-ns">

Request body example:

```json
{
  "use_transfers_per_ns": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_transfers_per_ns": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-update-setting">
<span id="use-update-setting"></span><span id="member-dns-use-update-setting"></span><span id="member:dns.use_update_setting"></span>

<h3 id="field-use-update-setting"><code>use_update_setting</code></h3>

<p>Use flag for: allow_update
, allow_gss_tsig_zone_updates</p>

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



#### use_update_setting examples

<div class="field-examples" data-field-example="field-use-update-setting">

Request body example:

```json
{
  "use_update_setting": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_update_setting": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-zone-transfer-format">
<span id="use-zone-transfer-format"></span><span id="member-dns-use-zone-transfer-format"></span><span id="member:dns.use_zone_transfer_format"></span>

<h3 id="field-use-zone-transfer-format"><code>use_zone_transfer_format</code></h3>

<p>Use flag for: transfer_excluded_servers
, transfer_format</p>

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



#### use_zone_transfer_format examples

<div class="field-examples" data-field-example="field-use-zone-transfer-format">

Request body example:

```json
{
  "use_zone_transfer_format": true
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "use_zone_transfer_format": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-views">
<span id="views"></span><span id="member-dns-views"></span><span id="member:dns.views"></span>

<h3 id="field-views"><code>views</code></h3>

<p>The list of views associated with this member.</p>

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



#### views examples

<div class="field-examples" data-field-example="field-views">

Request body example:

```json
{
  "views": ["<views>"]
}
```

Response field example:

```json
{
  "_ref": "member:dns/<object-reference>",
  "views": ["<views>"]
}
```

</div>

</section>

<div class="callout info"><strong>Function calls:</strong> Call object functions with <code>POST</code> and the method-specific <code>_function</code> option. Supply documented input fields either as query arguments or in the request body, but not both. See the <a href="/getting-started/methods/#function-calls">function-call method guide</a> for the general request pattern; the function sections below remain the authoritative source for object-specific inputs, outputs, and restrictions.</div>

<section id="function-calls">
<h2>Function Calls</h2>
<section id="clear-dns-cache">
<a id="member-dns-clear-dns-cache"></a><h3>clear_dns_cache</h3>
<p>This function is used to clear DNS cache. It clears the entire cache
or removes one specified domain from the named cache.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>clear_full_tree</strong> ( Bool. )
Determines whether the function clears the given domain as well as all
the names under it.
The default value is “False”.</p>
<p><strong>domain</strong> ( String. )
The domain name to be cleared from the DNS cache. If no domain name is
specified, then the entire cache is cleared.
The default value is “None”.</p>
<p><strong>view</strong> ( String. )
The DNS view on which the operation is performed.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
</section>

## Examples

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-376-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-376-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-376-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-376-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-376-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-376-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-376-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-376-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-376-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-376-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-376-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-376-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-376-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-376-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/member:dns?_return_fields=host_name%2Cipv4addr%2Cipv6addr&_max_results=25"
```

</div>
<div id="tabs-376-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-376-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/member:dns?_return_fields=host_name%2Cipv4addr%2Cipv6addr&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-376-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-376-python-tab" data-language="python">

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
    "member:dns",
    params={"_return_fields": "host_name,ipv4addr,ipv6addr", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-376-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-376-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/member:dns?_return_fields=host_name%2Cipv4addr%2Cipv6addr&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-376-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-376-go-tab" data-language="go">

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

    object := newWAPIObject("member:dns", []string{"host_name", "ipv4addr", "ipv6addr"}, nil)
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
<div id="tabs-376-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-376-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/member:dns", host);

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

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-377-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-377-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-377-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-377-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-377-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-377-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-377-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-377-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-377-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-377-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-377-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-377-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-377-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-377-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "add_client_ip_mac_options": true,   "additional_ip_list": ["<additional_ip_list>"] }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-377-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-377-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "add_client_ip_mac_options": true,   "additional_ip_list": ["<additional_ip_list>"] }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-377-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-377-python-tab" data-language="python">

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
  "add_client_ip_mac_options": True,
  "additional_ip_list": ["<additional_ip_list>"]
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-377-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-377-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "add_client_ip_mac_options": true,
  "additional_ip_list": ["<additional_ip_list>"]
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-377-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-377-go-tab" data-language="go">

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
  "add_client_ip_mac_options": true,
  "additional_ip_list": ["<additional_ip_list>"]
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
<div id="tabs-377-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-377-rust-tab" data-language="rust">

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
  "add_client_ip_mac_options": true,
  "additional_ip_list": ["<additional_ip_list>"]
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

Successful collection GET requests return matching objects. Successful create, update, and delete operations commonly return an object reference string unless return-field options request an object.

```json
[
  {
    "_ref": "member:dns/<object-reference>",
    "add_client_ip_mac_options": true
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
<tr class="row-even"><td><p>add_client_ip_mac_options</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>additional_ip_list</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>additional_ip_list_struct</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>allow_gss_tsig_zone_updates</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>allow_query</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>allow_recursive_query</p></td>
<td><p>Bool</p></td>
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
<tr class="row-even"><td><p>anonymize_response_logging</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>atc_fwd_enable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>attack_mitigation</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>auto_blackhole</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>auto_create_a_and_ptr_for_lan2</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>auto_create_aaaa_and_ipv6ptr_for_lan2</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>auto_sort_views</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>bind_check_names_policy</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>bind_hostname_directive</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>bind_hostname_directive_fqdn</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>blackhole_list</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>blacklist_action</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>blacklist_log_query</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>blacklist_redirect_addresses</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>blacklist_redirect_ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>blacklist_rulesets</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>capture_dns_queries_on_all_domains</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>check_names_for_ddns_and_zone_transfer</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>copy_client_ip_mac_options</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>copy_xfer_to_notify</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>custom_root_name_servers</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>disable_edns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns64_groups</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns_cache_acceleration_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns_cache_acceleration_ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns_health_check_anycast_control</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns_health_check_domain_list</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns_health_check_interval</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns_health_check_recursion_flag</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns_health_check_retries</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns_health_check_timeout</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns_notify_transfer_source</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns_notify_transfer_source_address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns_over_tls_service</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns_query_capture_file_time_limit</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns_query_source_address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns_query_source_interface</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns_view_address_settings</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dnssec_blacklist_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dnssec_dns64_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dnssec_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dnssec_expired_signatures_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dnssec_negative_trust_anchors</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dnssec_nxdomain_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dnssec_rpz_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dnssec_trusted_keys</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dnssec_validation_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dnstap_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>doh_https_session_duration</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>doh_service</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>domains_to_capture_dns_queries</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dtc_dns_queries_specific_behavior</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dtc_edns_prefer_client_subnet</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dtc_health_source</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dtc_health_source_address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>edns_udp_size</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_blackhole</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_blacklist</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_capture_dns_queries</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_capture_dns_responses</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_dns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_dns64</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_dns_cache_acceleration</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_dns_health_check</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_dnstap_queries</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_dnstap_responses</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_dnstap_violations_tls</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_excluded_domain_names</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_fixed_rrset_order_fqdns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_ftc</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_gss_tsig</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_notify_source_port</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_query_rewrite</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_query_source_port</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>excluded_domain_names</p></td>
<td><p>[String]</p></td>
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
<tr class="row-even"><td><p>file_transfer_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>filter_aaaa</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>filter_aaaa_list</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>fixed_rrset_order_fqdns</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>forward_only</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>forward_updates</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>forwarders</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ftc_expired_record_timeout</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ftc_expired_record_ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>glue_record_addresses</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>gss_tsig_keys</p></td>
<td><p>[obj]</p></td>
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
<tr class="row-even"><td><p>ipv4addr</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_glue_record_addresses</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6addr</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-odd"><td><p>logging_categories</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>max_cache_ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>max_cached_lifetime</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>max_ncache_ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>max_udp_size</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>minimal_resp</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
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
<tr class="row-even"><td><p>notify_source_port</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>nxdomain_log_query</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>nxdomain_redirect</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>nxdomain_redirect_addresses</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>nxdomain_redirect_addresses_v6</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>nxdomain_redirect_ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>nxdomain_rulesets</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>query_source_port</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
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
<tr class="row-odd"><td><p>recursive_client_limit</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>recursive_query_list</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>recursive_resolver</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>resolver_query_timeout</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>response_rate_limiting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>root_name_server_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>rpz_disable_nsdname_nsip</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>rpz_drop_ip_rule_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>rpz_drop_ip_rule_min_prefix_length_ipv4</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>rpz_drop_ip_rule_min_prefix_length_ipv6</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>rpz_qname_wait_recurse</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>serial_query_rate</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>server_id_directive</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>server_id_directive_string</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>skip_in_grid_rpz_queries</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>sortlist</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>store_locally</p></td>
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
<tr class="row-odd"><td><p>tcp_idle_timeout</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>tls_session_duration</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>transfer_excluded_servers</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>transfer_format</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>transfers_in</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>transfers_out</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>transfers_per_ns</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>upstream_address_family_preference</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_add_client_ip_mac_options</p></td>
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
<tr class="row-even"><td><p>use_attack_mitigation</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_auto_blackhole</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_bind_hostname_directive</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_blackhole</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_blacklist</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_capture_dns_queries_on_all_domains</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_copy_client_ip_mac_options</p></td>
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
<tr class="row-even"><td><p>use_disable_edns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_dns64</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_dns_cache_acceleration_ttl</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_dns_health_check</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_dnssec</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_dnstap_setting</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_dtc_dns_queries_specific_behavior</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_dtc_edns_prefer_client_subnet</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_edns_udp_size</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_enable_capture_dns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_enable_excluded_domain_names</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_enable_gss_tsig</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_enable_query_rewrite</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_filter_aaaa</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_fixed_rrset_order_fqdns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_forward_updates</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_forwarders</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ftc</p></td>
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
<tr class="row-odd"><td><p>use_lan2_ipv6_port</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_lan2_port</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_lan_ipv6_port</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_lan_port</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_logging_categories</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_max_cache_ttl</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_max_cached_lifetime</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_max_ncache_ttl</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_max_udp_size</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_mgmt_ipv6_port</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_mgmt_port</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_notify_delay</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_nxdomain_redirect</p></td>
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
<tr class="row-odd"><td><p>use_recursive_client_limit</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_recursive_query_setting</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_resolver_query_timeout</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_response_rate_limiting</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_root_name_server</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_root_server_for_all_views</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_rpz_disable_nsdname_nsip</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_rpz_drop_ip_rule</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_rpz_qname_wait_recurse</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_serial_query_rate</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_server_id_directive</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_sortlist</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_source_ports</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_syslog_facility</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_transfers_in</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_transfers_out</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_transfers_per_ns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_update_setting</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_zone_transfer_format</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>views</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
