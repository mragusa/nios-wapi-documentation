---
layout: "layouts/object.njk"
title: "grid:dns : Grid DNS properties object."
objectName: "grid:dns"
objectTitle: "Grid DNS properties object"
description: "This object supports DNS service management and configuration such as time-to-live (TTL) settings, zone transfers, queries, root name servers, dynamic updates, sort lists, Transaction Signatures (TSIG) for DNS and others, all at the grid level. The service configurations of a grid are inherited by all members, zones, and networks unless you specifically override them for selected members, zones, and networks. For this reason, it is recommended that you configure services at the grid level before configuring member, zone and network services."
sourcePath: "objects/grid.dns.html"
permalink: "/reference/objects/grid-dns/index.html"
---

<span id="module-grid:dns"></span><span id="grid-dns-grid-dns-properties-object"></span>

## Object reference

<p>References to grid:dns are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of a Grid DNS properties object reference has the following
components:</p>
<ul>
<li><p>The name of the Infoblox Grid to which the DNS properties apply.</p></li>
</ul>
<p>Example: grid:dns/ZG5zLm5ldHdvcmtfdmlldyQxMTk:Infoblox</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/grid:dns` | Collection query. Returns matching objects; request body is not used. |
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
| [`allow_bulkhost_ddns`](#field-allow-bulkhost-ddns) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>REFUSAL</p></li> <li><p>SUCCESS</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`allow_gss_tsig_zone_updates`](#field-allow-gss-tsig-zone-updates) | Bool. | Optional/conditional | Yes | Yes | No |
| [`allow_query`](#field-allow-query) | One of the following: <a href="/reference/structs/#struct-addressac">Address ac</a> struct, <a href="/reference/structs/#struct-tsigac">TSIG ac</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`allow_recursive_query`](#field-allow-recursive-query) | Bool. | Optional/conditional | Yes | Yes | No |
| [`allow_transfer`](#field-allow-transfer) | One of the following: <a href="/reference/structs/#struct-addressac">Address ac</a> struct, <a href="/reference/structs/#struct-tsigac">TSIG ac</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`allow_update`](#field-allow-update) | One of the following: <a href="/reference/structs/#struct-addressac">Address ac</a> struct, <a href="/reference/structs/#struct-tsigac">TSIG ac</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`anonymize_response_logging`](#field-anonymize-response-logging) | Bool. | Optional/conditional | Yes | Yes | No |
| [`attack_mitigation`](#field-attack-mitigation) | A/An <a href="/reference/structs/#struct-grid-attackmitigation">DNS Attack Mitigation object</a> struct. | Optional/conditional | Yes | Yes | No |
| [`auto_blackhole`](#field-auto-blackhole) | A/An <a href="/reference/structs/#struct-grid-autoblackhole">DNS Auto Blackhole settings</a> struct. | Optional/conditional | Yes | Yes | No |
| [`bind_check_names_policy`](#field-bind-check-names-policy) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>FAIL</p></li> <li><p>WARN</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`bind_hostname_directive`](#field-bind-hostname-directive) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>HOSTNAME</p></li> <li><p>NONE</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`blackhole_list`](#field-blackhole-list) | One of the following: <a href="/reference/structs/#struct-addressac">Address ac</a> struct, <a href="/reference/structs/#struct-tsigac">TSIG ac</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`blacklist_action`](#field-blacklist-action) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>REDIRECT</p></li> <li><p>REFUSE</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`blacklist_log_query`](#field-blacklist-log-query) | Bool. | Optional/conditional | Yes | Yes | No |
| [`blacklist_redirect_addresses`](#field-blacklist-redirect-addresses) | String array. | Optional/conditional | Yes | Yes | No |
| [`blacklist_redirect_ttl`](#field-blacklist-redirect-ttl) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`blacklist_rulesets`](#field-blacklist-rulesets) | String array. | Optional/conditional | Yes | Yes | No |
| [`bulk_host_name_templates`](#field-bulk-host-name-templates) | A/An <a href="#legacy-link">bulkhostnametemplate</a> object array.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | Yes | No |
| [`capture_dns_queries_on_all_domains`](#field-capture-dns-queries-on-all-domains) | Bool. | Optional/conditional | Yes | Yes | No |
| [`check_names_for_ddns_and_zone_transfer`](#field-check-names-for-ddns-and-zone-transfer) | Bool. | Optional/conditional | Yes | Yes | No |
| [`client_subnet_domains`](#field-client-subnet-domains) | A/An <a href="/reference/structs/#struct-clientsubnetdomain">The client subnet domain structure</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`client_subnet_ipv4_prefix_length`](#field-client-subnet-ipv4-prefix-length) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`client_subnet_ipv6_prefix_length`](#field-client-subnet-ipv6-prefix-length) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`copy_client_ip_mac_options`](#field-copy-client-ip-mac-options) | Bool. | Optional/conditional | Yes | Yes | No |
| [`copy_xfer_to_notify`](#field-copy-xfer-to-notify) | Bool. | Optional/conditional | Yes | Yes | No |
| [`custom_root_name_servers`](#field-custom-root-name-servers) | A/An <a href="/reference/structs/#struct-extserver">External Server</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`ddns_force_creation_timestamp_update`](#field-ddns-force-creation-timestamp-update) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ddns_principal_group`](#field-ddns-principal-group) | String. | Optional/conditional | Yes | Yes | No |
| [`ddns_principal_tracking`](#field-ddns-principal-tracking) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ddns_restrict_patterns`](#field-ddns-restrict-patterns) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ddns_restrict_patterns_list`](#field-ddns-restrict-patterns-list) | String array. | Optional/conditional | Yes | Yes | No |
| [`ddns_restrict_protected`](#field-ddns-restrict-protected) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ddns_restrict_secure`](#field-ddns-restrict-secure) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ddns_restrict_static`](#field-ddns-restrict-static) | Bool. | Optional/conditional | Yes | Yes | No |
| [`default_bulk_host_name_template`](#field-default-bulk-host-name-template) | String. | Optional/conditional | Yes | Yes | No |
| [`default_ttl`](#field-default-ttl) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`disable_edns`](#field-disable-edns) | Bool. | Optional/conditional | Yes | Yes | No |
| [`dns64_groups`](#field-dns64-groups) | String array. | Optional/conditional | Yes | Yes | No |
| [`dns_cache_acceleration_ttl`](#field-dns-cache-acceleration-ttl) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`dns_health_check_anycast_control`](#field-dns-health-check-anycast-control) | Bool. | Optional/conditional | Yes | Yes | No |
| [`dns_health_check_domain_list`](#field-dns-health-check-domain-list) | String array. | Optional/conditional | Yes | Yes | No |
| [`dns_health_check_interval`](#field-dns-health-check-interval) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`dns_health_check_recursion_flag`](#field-dns-health-check-recursion-flag) | Bool. | Optional/conditional | Yes | Yes | No |
| [`dns_health_check_retries`](#field-dns-health-check-retries) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`dns_health_check_timeout`](#field-dns-health-check-timeout) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`dns_query_capture_file_time_limit`](#field-dns-query-capture-file-time-limit) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`dnssec_blacklist_enabled`](#field-dnssec-blacklist-enabled) | Bool. | Optional/conditional | Yes | Yes | No |
| [`dnssec_dns64_enabled`](#field-dnssec-dns64-enabled) | Bool. | Optional/conditional | Yes | Yes | No |
| [`dnssec_enabled`](#field-dnssec-enabled) | Bool. | Optional/conditional | Yes | Yes | No |
| [`dnssec_expired_signatures_enabled`](#field-dnssec-expired-signatures-enabled) | Bool. | Optional/conditional | Yes | Yes | No |
| [`dnssec_key_params`](#field-dnssec-key-params) | A/An <a href="/reference/structs/#struct-dnsseckeyparams">DNSSEC Key parameters</a> struct. | Optional/conditional | Yes | Yes | No |
| [`dnssec_negative_trust_anchors`](#field-dnssec-negative-trust-anchors) | String array. | Optional/conditional | Yes | Yes | No |
| [`dnssec_nxdomain_enabled`](#field-dnssec-nxdomain-enabled) | Bool. | Optional/conditional | Yes | Yes | No |
| [`dnssec_rpz_enabled`](#field-dnssec-rpz-enabled) | Bool. | Optional/conditional | Yes | Yes | No |
| [`dnssec_trusted_keys`](#field-dnssec-trusted-keys) | A/An <a href="/reference/structs/#struct-dnssectrustedkey">DNSSEC Trusted Key</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`dnssec_validation_enabled`](#field-dnssec-validation-enabled) | Bool. | Optional/conditional | Yes | Yes | No |
| [`dnstap_setting`](#field-dnstap-setting) | A/An <a href="/reference/structs/#struct-dnstapsetting">DNSTAP Setting</a> struct. | Optional/conditional | Yes | Yes | No |
| [`domains_to_capture_dns_queries`](#field-domains-to-capture-dns-queries) | String array. | Optional/conditional | Yes | Yes | No |
| [`dtc_dns_queries_specific_behavior`](#field-dtc-dns-queries-specific-behavior) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>DNS_RESPONSE_IF_NO_DTC</p></li> <li><p>DROP_LBDN_MATCHED_QUERY</p></li> <li><p>DTC_RESPONSE_ANYWAY</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`dtc_dnssec_mode`](#field-dtc-dnssec-mode) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>SIGNED</p></li> <li><p>UNSIGNED</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`dtc_edns_prefer_client_subnet`](#field-dtc-edns-prefer-client-subnet) | Bool. | Optional/conditional | Yes | Yes | No |
| [`dtc_scheduled_backup`](#field-dtc-scheduled-backup) | A/An <a href="/reference/structs/#struct-scheduledbackup">Scheduled backup settings</a> struct. | Optional/conditional | Yes | Yes | No |
| [`dtc_topology_ea_list`](#field-dtc-topology-ea-list) | String array. | Optional/conditional | Yes | Yes | No |
| [`edns_udp_size`](#field-edns-udp-size) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`email`](#field-email) | String. | Optional/conditional | Yes | Yes | No |
| [`enable_blackhole`](#field-enable-blackhole) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_blacklist`](#field-enable-blacklist) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_capture_dns_queries`](#field-enable-capture-dns-queries) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_capture_dns_responses`](#field-enable-capture-dns-responses) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_client_subnet_forwarding`](#field-enable-client-subnet-forwarding) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_client_subnet_recursive`](#field-enable-client-subnet-recursive) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_delete_associated_ptr`](#field-enable-delete-associated-ptr) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_dns64`](#field-enable-dns64) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_dns_health_check`](#field-enable-dns-health-check) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_dnstap_queries`](#field-enable-dnstap-queries) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_dnstap_responses`](#field-enable-dnstap-responses) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_dnstap_violations_tls`](#field-enable-dnstap-violations-tls) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_excluded_domain_names`](#field-enable-excluded-domain-names) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_fixed_rrset_order_fqdns`](#field-enable-fixed-rrset-order-fqdns) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_ftc`](#field-enable-ftc) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_gss_tsig`](#field-enable-gss-tsig) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_host_rrset_order`](#field-enable-host-rrset-order) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_hsm_signing`](#field-enable-hsm-signing) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_notify_source_port`](#field-enable-notify-source-port) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_query_rewrite`](#field-enable-query-rewrite) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_query_source_port`](#field-enable-query-source-port) | Bool. | Optional/conditional | Yes | Yes | No |
| [`excluded_domain_names`](#field-excluded-domain-names) | String array. | Optional/conditional | Yes | Yes | No |
| [`expire_after`](#field-expire-after) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`file_transfer_setting`](#field-file-transfer-setting) | A/An <a href="/reference/structs/#struct-filetransfersetting">File Transfer Setting</a> struct. | Optional/conditional | Yes | Yes | No |
| [`filter_aaaa`](#field-filter-aaaa) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>BREAK_DNSSEC</p></li> <li><p>NO</p></li> <li><p>YES</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`filter_aaaa_list`](#field-filter-aaaa-list) | A/An <a href="/reference/structs/#struct-addressac">Address ac</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`fixed_rrset_order_fqdns`](#field-fixed-rrset-order-fqdns) | A/An <a href="/reference/structs/#struct-grid-dns-fixedrrsetorderfqdn">Fixed RRset order FQDN</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`forward_only`](#field-forward-only) | Bool. | Optional/conditional | Yes | Yes | No |
| [`forward_updates`](#field-forward-updates) | Bool. | Optional/conditional | Yes | Yes | No |
| [`forwarders`](#field-forwarders) | String array. | Optional/conditional | Yes | Yes | No |
| [`ftc_expired_record_timeout`](#field-ftc-expired-record-timeout) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`ftc_expired_record_ttl`](#field-ftc-expired-record-ttl) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`gen_eadb_from_hosts`](#field-gen-eadb-from-hosts) | Bool. | Optional/conditional | Yes | Yes | No |
| [`gen_eadb_from_network_containers`](#field-gen-eadb-from-network-containers) | Bool. | Optional/conditional | Yes | Yes | No |
| [`gen_eadb_from_networks`](#field-gen-eadb-from-networks) | Bool. | Optional/conditional | Yes | Yes | No |
| [`gen_eadb_from_ranges`](#field-gen-eadb-from-ranges) | Bool. | Optional/conditional | Yes | Yes | No |
| [`gss_tsig_keys`](#field-gss-tsig-keys) | A/An <a href="#legacy-link">kerberoskey</a> object array.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | Yes | No |
| [`last_queried_acl`](#field-last-queried-acl) | A/An <a href="/reference/structs/#struct-addressac">Address ac</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`logging_categories`](#field-logging-categories) | A/An <a href="/reference/structs/#struct-grid-loggingcategories">Grid logging setting information</a> struct. | Optional/conditional | Yes | Yes | No |
| [`max_cache_ttl`](#field-max-cache-ttl) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`max_cached_lifetime`](#field-max-cached-lifetime) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`max_ncache_ttl`](#field-max-ncache-ttl) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`max_udp_size`](#field-max-udp-size) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`member_secondary_notify`](#field-member-secondary-notify) | Bool. | Optional/conditional | Yes | Yes | No |
| [`negative_ttl`](#field-negative-ttl) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`notify_delay`](#field-notify-delay) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`notify_source_port`](#field-notify-source-port) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`nsgroup_default`](#field-nsgroup-default) | String. | Optional/conditional | Yes | Yes | No |
| [`nsgroups`](#field-nsgroups) | String array. | Optional/conditional | Yes | Yes | No |
| [`nxdomain_log_query`](#field-nxdomain-log-query) | Bool. | Optional/conditional | Yes | Yes | No |
| [`nxdomain_redirect`](#field-nxdomain-redirect) | Bool. | Optional/conditional | Yes | Yes | No |
| [`nxdomain_redirect_addresses`](#field-nxdomain-redirect-addresses) | String array. | Optional/conditional | Yes | Yes | No |
| [`nxdomain_redirect_addresses_v6`](#field-nxdomain-redirect-addresses-v6) | String array. | Optional/conditional | Yes | Yes | No |
| [`nxdomain_redirect_ttl`](#field-nxdomain-redirect-ttl) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`nxdomain_rulesets`](#field-nxdomain-rulesets) | String array. | Optional/conditional | Yes | Yes | No |
| [`preserve_host_rrset_order_on_secondaries`](#field-preserve-host-rrset-order-on-secondaries) | Bool. | Optional/conditional | Yes | Yes | No |
| [`protocol_record_name_policies`](#field-protocol-record-name-policies) | A/An <a href="#legacy-link">recordnamepolicy</a> object array.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | Yes | No |
| [`query_rewrite_domain_names`](#field-query-rewrite-domain-names) | String array. | Optional/conditional | Yes | Yes | No |
| [`query_rewrite_prefix`](#field-query-rewrite-prefix) | String. | Optional/conditional | Yes | Yes | No |
| [`query_source_port`](#field-query-source-port) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`recursive_query_list`](#field-recursive-query-list) | A/An <a href="/reference/structs/#struct-addressac">Address ac</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`refresh_timer`](#field-refresh-timer) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`resolver_query_timeout`](#field-resolver-query-timeout) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`response_rate_limiting`](#field-response-rate-limiting) | A/An <a href="/reference/structs/#struct-grid-responseratelimiting">DNS Response Rate Limiting</a> struct. | Optional/conditional | Yes | Yes | No |
| [`restart_setting`](#field-restart-setting) | A/An <a href="/reference/structs/#struct-grid-servicerestart">Restart Setting</a> struct. | Optional/conditional | Yes | Yes | No |
| [`retry_timer`](#field-retry-timer) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`root_name_server_type`](#field-root-name-server-type) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>CUSTOM</p></li> <li><p>INTERNET</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`rpz_disable_nsdname_nsip`](#field-rpz-disable-nsdname-nsip) | Bool. | Optional/conditional | Yes | Yes | No |
| [`rpz_drop_ip_rule_enabled`](#field-rpz-drop-ip-rule-enabled) | Bool. | Optional/conditional | Yes | Yes | No |
| [`rpz_drop_ip_rule_min_prefix_length_ipv4`](#field-rpz-drop-ip-rule-min-prefix-length-ipv4) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`rpz_drop_ip_rule_min_prefix_length_ipv6`](#field-rpz-drop-ip-rule-min-prefix-length-ipv6) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`rpz_qname_wait_recurse`](#field-rpz-qname-wait-recurse) | Bool. | Optional/conditional | Yes | Yes | No |
| [`scavenging_settings`](#field-scavenging-settings) | A/An <a href="/reference/structs/#struct-setting-scavenging">DNS scavenging settings</a> struct. | Optional/conditional | Yes | Yes | No |
| [`serial_query_rate`](#field-serial-query-rate) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`server_id_directive`](#field-server-id-directive) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>HOSTNAME</p></li> <li><p>NONE</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`sortlist`](#field-sortlist) | A/An <a href="/reference/structs/#struct-sortlist">DNS Sortlist</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`store_locally`](#field-store-locally) | Bool. | Optional/conditional | Yes | Yes | No |
| [`syslog_facility`](#field-syslog-facility) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>DAEMON</p></li> <li><p>LOCAL0</p></li> <li><p>LOCAL1</p></li> <li><p>LOCAL2</p></li> <li><p>LOCAL3</p></li> <li><p>LOCAL4</p></li> <li><p>LOCAL5</p></li> <li><p>LOCAL6</p></li> <li><p>LOCAL7</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`transfer_excluded_servers`](#field-transfer-excluded-servers) | String array. | Optional/conditional | Yes | Yes | No |
| [`transfer_format`](#field-transfer-format) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>MANY_ANSWERS</p></li> <li><p>ONE_ANSWER</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`transfers_in`](#field-transfers-in) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`transfers_out`](#field-transfers-out) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`transfers_per_ns`](#field-transfers-per-ns) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`zone_deletion_double_confirm`](#field-zone-deletion-double-confirm) | Bool. | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-add-client-ip-mac-options">
<span id="add-client-ip-mac-options"></span><span id="grid-dns-add-client-ip-mac-options"></span><span id="grid:dns.add_client_ip_mac_options"></span>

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
  "_ref": "grid:dns/<object-reference>",
  "add_client_ip_mac_options": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-allow-bulkhost-ddns">
<span id="allow-bulkhost-ddns"></span><span id="grid-dns-allow-bulkhost-ddns"></span><span id="grid:dns.allow_bulkhost_ddns"></span>

<h3 id="field-allow-bulkhost-ddns"><code>allow_bulkhost_ddns</code></h3>

<p>Determines if DDNS bulk host is allowed or not.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>REFUSAL</p></li> <li><p>SUCCESS</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | REFUSAL |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>REFUSAL</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### allow_bulkhost_ddns examples

<div class="field-examples" data-field-example="field-allow-bulkhost-ddns">

Request body example:

```json
{
  "allow_bulkhost_ddns": "<allow_bulkhost_ddns>"
}
```

Response field example:

```json
{
  "_ref": "grid:dns/<object-reference>",
  "allow_bulkhost_ddns": "<allow_bulkhost_ddns>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-allow-gss-tsig-zone-updates">
<span id="allow-gss-tsig-zone-updates"></span><span id="grid-dns-allow-gss-tsig-zone-updates"></span><span id="grid:dns.allow_gss_tsig_zone_updates"></span>

<h3 id="field-allow-gss-tsig-zone-updates"><code>allow_gss_tsig_zone_updates</code></h3>

<p>Determines whether GSS-TSIG zone update is enabled for all Grid members.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "allow_gss_tsig_zone_updates": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-allow-query">
<span id="allow-query"></span><span id="grid-dns-allow-query"></span><span id="grid:dns.allow_query"></span>

<h3 id="field-allow-query"><code>allow_query</code></h3>

<p>Determines if queries from the specified IPv4 or IPv6 addresses and
networks are allowed or not. The appliance can also use Transaction
Signature (TSIG) keys to authenticate the queries.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "allow_query": ["<allow_query>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-allow-recursive-query">
<span id="allow-recursive-query"></span><span id="grid-dns-allow-recursive-query"></span><span id="grid:dns.allow_recursive_query"></span>

<h3 id="field-allow-recursive-query"><code>allow_recursive_query</code></h3>

<p>Determines if the responses to recursive queries are enabled or not.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "allow_recursive_query": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-allow-transfer">
<span id="allow-transfer"></span><span id="grid-dns-allow-transfer"></span><span id="grid:dns.allow_transfer"></span>

<h3 id="field-allow-transfer"><code>allow_transfer</code></h3>

<p>Determines if zone transfers from specified IPv4 or IPv6 addresses
and networks or transfers from hosts authenticated by Transaction
signature (TSIG) key are allowed or not.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "allow_transfer": ["<allow_transfer>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-allow-update">
<span id="allow-update"></span><span id="grid-dns-allow-update"></span><span id="grid:dns.allow_update"></span>

<h3 id="field-allow-update"><code>allow_update</code></h3>

<p>Determines if dynamic updates from specified IPv4 or IPv6
addresses, networks or from host authenticated by TSIG key are allowed
or not.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "allow_update": ["<allow_update>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-anonymize-response-logging">
<span id="anonymize-response-logging"></span><span id="grid-dns-anonymize-response-logging"></span><span id="grid:dns.anonymize_response_logging"></span>

<h3 id="field-anonymize-response-logging"><code>anonymize_response_logging</code></h3>

<p>Determines if the anonymization
of captured DNS responses is enabled or disabled.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "anonymize_response_logging": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-attack-mitigation">
<span id="attack-mitigation"></span><span id="grid-dns-attack-mitigation"></span><span id="grid:dns.attack_mitigation"></span>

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
  "_ref": "grid:dns/<object-reference>",
  "attack_mitigation": {"value":"<attack_mitigation>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-auto-blackhole">
<span id="auto-blackhole"></span><span id="grid-dns-auto-blackhole"></span><span id="grid:dns.auto_blackhole"></span>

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
  "_ref": "grid:dns/<object-reference>",
  "auto_blackhole": {"value":"<auto_blackhole>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-bind-check-names-policy">
<span id="bind-check-names-policy"></span><span id="grid-dns-bind-check-names-policy"></span><span id="grid:dns.bind_check_names_policy"></span>

<h3 id="field-bind-check-names-policy"><code>bind_check_names_policy</code></h3>

<p>The BIND check names policy, which indicates the action the appliance
takes when it encounters host names that do not comply with the
Strict Hostname Checking policy. This method applies only if the host
name restriction policy is set to “Strict Hostname Checking”.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "bind_check_names_policy": "<bind_check_names_policy>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-bind-hostname-directive">
<span id="bind-hostname-directive"></span><span id="grid-dns-bind-hostname-directive"></span><span id="grid:dns.bind_hostname_directive"></span>

<h3 id="field-bind-hostname-directive"><code>bind_hostname_directive</code></h3>

<p>The value of the hostname directive for BIND.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>HOSTNAME</p></li> <li><p>NONE</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | NONE |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>NONE</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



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
  "_ref": "grid:dns/<object-reference>",
  "bind_hostname_directive": "<bind_hostname_directive>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-blackhole-list">
<span id="blackhole-list"></span><span id="grid-dns-blackhole-list"></span><span id="grid:dns.blackhole_list"></span>

<h3 id="field-blackhole-list"><code>blackhole_list</code></h3>

<p>The list of IPv4 or IPv6 addresses and networks from which DNS
queries are blocked.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "blackhole_list": ["<blackhole_list>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-blacklist-action">
<span id="blacklist-action"></span><span id="grid-dns-blacklist-action"></span><span id="grid:dns.blacklist_action"></span>

<h3 id="field-blacklist-action"><code>blacklist_action</code></h3>

<p>The action to perform when a domain name matches the pattern defined
in a rule that is specified by the blacklist ruleset.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "blacklist_action": "<blacklist_action>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-blacklist-log-query">
<span id="blacklist-log-query"></span><span id="grid-dns-blacklist-log-query"></span><span id="grid:dns.blacklist_log_query"></span>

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
  "_ref": "grid:dns/<object-reference>",
  "blacklist_log_query": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-blacklist-redirect-addresses">
<span id="blacklist-redirect-addresses"></span><span id="grid-dns-blacklist-redirect-addresses"></span><span id="grid:dns.blacklist_redirect_addresses"></span>

<h3 id="field-blacklist-redirect-addresses"><code>blacklist_redirect_addresses</code></h3>

<p>The IP addresses the appliance includes in the response it sends
in place of a blacklisted IP address.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "blacklist_redirect_addresses": ["<blacklist_redirect_addresses>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-blacklist-redirect-ttl">
<span id="blacklist-redirect-ttl"></span><span id="grid-dns-blacklist-redirect-ttl"></span><span id="grid:dns.blacklist_redirect_ttl"></span>

<h3 id="field-blacklist-redirect-ttl"><code>blacklist_redirect_ttl</code></h3>

<p>The TTL value (in seconds) of the synthetic DNS responses that result
from blacklist redirection.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "blacklist_redirect_ttl": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-blacklist-rulesets">
<span id="blacklist-rulesets"></span><span id="grid-dns-blacklist-rulesets"></span><span id="grid:dns.blacklist_rulesets"></span>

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
  "_ref": "grid:dns/<object-reference>",
  "blacklist_rulesets": ["<blacklist_rulesets>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-bulk-host-name-templates">
<span id="bulk-host-name-templates"></span><span id="grid-dns-bulk-host-name-templates"></span><span id="grid:dns.bulk_host_name_templates"></span>

<h3 id="field-bulk-host-name-templates"><code>bulk_host_name_templates</code></h3>

<p>The list of bulk host name templates.
There are four Infoblox predefined bulk host name templates.
Template Name Template Format
“Four Octets” -$1-$2-$3-$4
“Three Octets” -$2-$3-$4
“Two Octets” -$3-$4
“One Octet” -$4</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="#legacy-link">bulkhostnametemplate</a> object array.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | [{‘template_name’: ‘Four Octets’, ‘template_format’: ‘-$1-$2-$3-$4’, ‘is_grid_default’: True}, {‘template_name’: ‘Three Octets’, ‘template_format’: ‘-$2-$3-$4’, ‘is_grid_default’: False}, {‘template_name’: ‘Two Octets’, ‘template_format’: ‘-$3-$4’, ‘is_grid_default’: False}, {‘template_name’: ‘One Octet’, ‘template_format’: ‘-$4’, ‘is_grid_default’: False}] |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>[{‘template_name’: ‘Four Octets’, ‘template_format’: ‘-$1-$2-$3-$4’, ‘is_grid_default’: True}, {‘template_name’: ‘Three Octets’, ‘template_format’: ‘-$2-$3-$4’, ‘is_grid_default’: False}, {‘template_name’: ‘Two Octets’, ‘template_format’: ‘-$3-$4’, ‘is_grid_default’: False}, {‘template_name’: ‘One Octet’, ‘template_format’: ‘-$4’, ‘is_grid_default’: False}]</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### bulk_host_name_templates examples

<div class="field-examples" data-field-example="field-bulk-host-name-templates">

Request body example:

```json
{
  "bulk_host_name_templates": ["<bulk_host_name_templates>"]
}
```

Response field example:

```json
{
  "_ref": "grid:dns/<object-reference>",
  "bulk_host_name_templates": ["<bulk_host_name_templates>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-capture-dns-queries-on-all-domains">
<span id="capture-dns-queries-on-all-domains"></span><span id="grid-dns-capture-dns-queries-on-all-domains"></span><span id="grid:dns.capture_dns_queries_on_all_domains"></span>

<h3 id="field-capture-dns-queries-on-all-domains"><code>capture_dns_queries_on_all_domains</code></h3>

<p>Determines if the capture of DNS queries for
all domains is enabled or disabled.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "capture_dns_queries_on_all_domains": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-check-names-for-ddns-and-zone-transfer">
<span id="check-names-for-ddns-and-zone-transfer"></span><span id="grid-dns-check-names-for-ddns-and-zone-transfer"></span><span id="grid:dns.check_names_for_ddns_and_zone_transfer"></span>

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
  "_ref": "grid:dns/<object-reference>",
  "check_names_for_ddns_and_zone_transfer": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-client-subnet-domains">
<span id="client-subnet-domains"></span><span id="grid-dns-client-subnet-domains"></span><span id="grid:dns.client_subnet_domains"></span>

<h3 id="field-client-subnet-domains"><code>client_subnet_domains</code></h3>

<p>The list of zone domain names that are allowed or forbidden for EDNS
client subnet (ECS) recursion.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-clientsubnetdomain">The client subnet domain structure</a> struct array. |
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



#### client_subnet_domains examples

<div class="field-examples" data-field-example="field-client-subnet-domains">

Request body example:

```json
{
  "client_subnet_domains": ["<client_subnet_domains>"]
}
```

Response field example:

```json
{
  "_ref": "grid:dns/<object-reference>",
  "client_subnet_domains": ["<client_subnet_domains>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-client-subnet-ipv4-prefix-length">
<span id="client-subnet-ipv4-prefix-length"></span><span id="grid-dns-client-subnet-ipv4-prefix-length"></span><span id="grid:dns.client_subnet_ipv4_prefix_length"></span>

<h3 id="field-client-subnet-ipv4-prefix-length"><code>client_subnet_ipv4_prefix_length</code></h3>

<p>Default IPv4 Source Prefix-Length used when sending
queries with EDNS client subnet option.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 24 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>24</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### client_subnet_ipv4_prefix_length examples

<div class="field-examples" data-field-example="field-client-subnet-ipv4-prefix-length">

Request body example:

```json
{
  "client_subnet_ipv4_prefix_length": 10
}
```

Response field example:

```json
{
  "_ref": "grid:dns/<object-reference>",
  "client_subnet_ipv4_prefix_length": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-client-subnet-ipv6-prefix-length">
<span id="client-subnet-ipv6-prefix-length"></span><span id="grid-dns-client-subnet-ipv6-prefix-length"></span><span id="grid:dns.client_subnet_ipv6_prefix_length"></span>

<h3 id="field-client-subnet-ipv6-prefix-length"><code>client_subnet_ipv6_prefix_length</code></h3>

<p>Default IPv6 Source Prefix-Length used when sending
queries with EDNS client subnet option.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 56 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>56</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### client_subnet_ipv6_prefix_length examples

<div class="field-examples" data-field-example="field-client-subnet-ipv6-prefix-length">

Request body example:

```json
{
  "client_subnet_ipv6_prefix_length": 10
}
```

Response field example:

```json
{
  "_ref": "grid:dns/<object-reference>",
  "client_subnet_ipv6_prefix_length": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-copy-client-ip-mac-options">
<span id="copy-client-ip-mac-options"></span><span id="grid-dns-copy-client-ip-mac-options"></span><span id="grid:dns.copy_client_ip_mac_options"></span>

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
  "_ref": "grid:dns/<object-reference>",
  "copy_client_ip_mac_options": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-copy-xfer-to-notify">
<span id="copy-xfer-to-notify"></span><span id="grid-dns-copy-xfer-to-notify"></span><span id="grid:dns.copy_xfer_to_notify"></span>

<h3 id="field-copy-xfer-to-notify"><code>copy_xfer_to_notify</code></h3>

<p>The allowed IPs, from the zone transfer list, added to the also-notify
statement in the named.conf file.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "copy_xfer_to_notify": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-custom-root-name-servers">
<span id="custom-root-name-servers"></span><span id="grid-dns-custom-root-name-servers"></span><span id="grid:dns.custom_root_name_servers"></span>

<h3 id="field-custom-root-name-servers"><code>custom_root_name_servers</code></h3>

<p>The list of customized root nameserver(s).
You can use Internet root name servers or specify
host names and IP addresses of custom root name servers.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "custom_root_name_servers": ["<custom_root_name_servers>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-force-creation-timestamp-update">
<span id="ddns-force-creation-timestamp-update"></span><span id="grid-dns-ddns-force-creation-timestamp-update"></span><span id="grid:dns.ddns_force_creation_timestamp_update"></span>

<h3 id="field-ddns-force-creation-timestamp-update"><code>ddns_force_creation_timestamp_update</code></h3>

<p>Defines whether creation timestamp of RR should be updated ‘
when DDNS update happens even if there is no change to ‘
the RR.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "ddns_force_creation_timestamp_update": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-principal-group">
<span id="ddns-principal-group"></span><span id="grid-dns-ddns-principal-group"></span><span id="grid:dns.ddns_principal_group"></span>

<h3 id="field-ddns-principal-group"><code>ddns_principal_group</code></h3>

<p>The DDNS Principal cluster group name.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "ddns_principal_group": "<ddns_principal_group>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-principal-tracking">
<span id="ddns-principal-tracking"></span><span id="grid-dns-ddns-principal-tracking"></span><span id="grid:dns.ddns_principal_tracking"></span>

<h3 id="field-ddns-principal-tracking"><code>ddns_principal_tracking</code></h3>

<p>Determines if the DDNS principal track is enabled
or disabled.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "ddns_principal_tracking": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-restrict-patterns">
<span id="ddns-restrict-patterns"></span><span id="grid-dns-ddns-restrict-patterns"></span><span id="grid:dns.ddns_restrict_patterns"></span>

<h3 id="field-ddns-restrict-patterns"><code>ddns_restrict_patterns</code></h3>

<p>Determines if an option to restrict DDNS update
request based on FQDN patterns is enabled or disabled.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "ddns_restrict_patterns": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-restrict-patterns-list">
<span id="ddns-restrict-patterns-list"></span><span id="grid-dns-ddns-restrict-patterns-list"></span><span id="grid:dns.ddns_restrict_patterns_list"></span>

<h3 id="field-ddns-restrict-patterns-list"><code>ddns_restrict_patterns_list</code></h3>

<p>The unordered list of restriction patterns for an option of to
restrict DDNS updates based on FQDN patterns.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "ddns_restrict_patterns_list": ["<ddns_restrict_patterns_list>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-restrict-protected">
<span id="ddns-restrict-protected"></span><span id="grid-dns-ddns-restrict-protected"></span><span id="grid:dns.ddns_restrict_protected"></span>

<h3 id="field-ddns-restrict-protected"><code>ddns_restrict_protected</code></h3>

<p>Determines if an option to restrict DDNS update
request to protected resource records is enabled or disabled.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "ddns_restrict_protected": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-restrict-secure">
<span id="ddns-restrict-secure"></span><span id="grid-dns-ddns-restrict-secure"></span><span id="grid:dns.ddns_restrict_secure"></span>

<h3 id="field-ddns-restrict-secure"><code>ddns_restrict_secure</code></h3>

<p>Determines if DDNS update request for principal other
than target resource record’s principal is restricted.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "ddns_restrict_secure": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-restrict-static">
<span id="ddns-restrict-static"></span><span id="grid-dns-ddns-restrict-static"></span><span id="grid:dns.ddns_restrict_static"></span>

<h3 id="field-ddns-restrict-static"><code>ddns_restrict_static</code></h3>

<p>Determines if an option to restrict DDNS update
request to resource records which are marked as ‘STATIC’ is enabled
or disabled.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "ddns_restrict_static": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-default-bulk-host-name-template">
<span id="default-bulk-host-name-template"></span><span id="grid-dns-default-bulk-host-name-template"></span><span id="grid:dns.default_bulk_host_name_template"></span>

<h3 id="field-default-bulk-host-name-template"><code>default_bulk_host_name_template</code></h3>

<p>Default bulk host name of a Grid DNS.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | Four Octets |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>Four Octets</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### default_bulk_host_name_template examples

<div class="field-examples" data-field-example="field-default-bulk-host-name-template">

Request body example:

```json
{
  "default_bulk_host_name_template": "<default_bulk_host_name_template>"
}
```

Response field example:

```json
{
  "_ref": "grid:dns/<object-reference>",
  "default_bulk_host_name_template": "<default_bulk_host_name_template>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-default-ttl">
<span id="default-ttl"></span><span id="grid-dns-default-ttl"></span><span id="grid:dns.default_ttl"></span>

<h3 id="field-default-ttl"><code>default_ttl</code></h3>

<p>The default TTL value of a Grid DNS object. This interval tells the
secondary how long the data can be cached.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 28800 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>28800</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### default_ttl examples

<div class="field-examples" data-field-example="field-default-ttl">

Request body example:

```json
{
  "default_ttl": 10
}
```

Response field example:

```json
{
  "_ref": "grid:dns/<object-reference>",
  "default_ttl": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disable-edns">
<span id="disable-edns"></span><span id="grid-dns-disable-edns"></span><span id="grid:dns.disable_edns"></span>

<h3 id="field-disable-edns"><code>disable_edns</code></h3>

<p>Determines if the EDNS0 support for queries that require recursive
resolution on Grid members is enabled or not.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "disable_edns": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns64-groups">
<span id="dns64-groups"></span><span id="grid-dns-dns64-groups"></span><span id="grid:dns.dns64_groups"></span>

<h3 id="field-dns64-groups"><code>dns64_groups</code></h3>

<p>The list of DNS64 synthesis groups associated with this Grid
DNS object.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "dns64_groups": ["<dns64_groups>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-cache-acceleration-ttl">
<span id="dns-cache-acceleration-ttl"></span><span id="grid-dns-dns-cache-acceleration-ttl"></span><span id="grid:dns.dns_cache_acceleration_ttl"></span>

<h3 id="field-dns-cache-acceleration-ttl"><code>dns_cache_acceleration_ttl</code></h3>

<p>The minimum TTL value, in seconds, that a DNS record must have in
order for it to be cached by the DNS Cache Acceleration service.</p>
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
  "_ref": "grid:dns/<object-reference>",
  "dns_cache_acceleration_ttl": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-health-check-anycast-control">
<span id="dns-health-check-anycast-control"></span><span id="grid-dns-dns-health-check-anycast-control"></span><span id="grid:dns.dns_health_check_anycast_control"></span>

<h3 id="field-dns-health-check-anycast-control"><code>dns_health_check_anycast_control</code></h3>

<p>Determines if the anycast failure (BFD session down)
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
  "_ref": "grid:dns/<object-reference>",
  "dns_health_check_anycast_control": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-health-check-domain-list">
<span id="dns-health-check-domain-list"></span><span id="grid-dns-dns-health-check-domain-list"></span><span id="grid:dns.dns_health_check_domain_list"></span>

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
  "_ref": "grid:dns/<object-reference>",
  "dns_health_check_domain_list": ["<dns_health_check_domain_list>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-health-check-interval">
<span id="dns-health-check-interval"></span><span id="grid-dns-dns-health-check-interval"></span><span id="grid:dns.dns_health_check_interval"></span>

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
  "_ref": "grid:dns/<object-reference>",
  "dns_health_check_interval": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-health-check-recursion-flag">
<span id="dns-health-check-recursion-flag"></span><span id="grid-dns-dns-health-check-recursion-flag"></span><span id="grid:dns.dns_health_check_recursion_flag"></span>

<h3 id="field-dns-health-check-recursion-flag"><code>dns_health_check_recursion_flag</code></h3>

<p>Determines if the recursive DNS health check is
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
  "_ref": "grid:dns/<object-reference>",
  "dns_health_check_recursion_flag": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-health-check-retries">
<span id="dns-health-check-retries"></span><span id="grid-dns-dns-health-check-retries"></span><span id="grid:dns.dns_health_check_retries"></span>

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
  "_ref": "grid:dns/<object-reference>",
  "dns_health_check_retries": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-health-check-timeout">
<span id="dns-health-check-timeout"></span><span id="grid-dns-dns-health-check-timeout"></span><span id="grid:dns.dns_health_check_timeout"></span>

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
  "_ref": "grid:dns/<object-reference>",
  "dns_health_check_timeout": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-query-capture-file-time-limit">
<span id="dns-query-capture-file-time-limit"></span><span id="grid-dns-dns-query-capture-file-time-limit"></span><span id="grid:dns.dns_query_capture_file_time_limit"></span>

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
  "_ref": "grid:dns/<object-reference>",
  "dns_query_capture_file_time_limit": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dnssec-blacklist-enabled">
<span id="dnssec-blacklist-enabled"></span><span id="grid-dns-dnssec-blacklist-enabled"></span><span id="grid:dns.dnssec_blacklist_enabled"></span>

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
  "_ref": "grid:dns/<object-reference>",
  "dnssec_blacklist_enabled": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dnssec-dns64-enabled">
<span id="dnssec-dns64-enabled"></span><span id="grid-dns-dnssec-dns64-enabled"></span><span id="grid:dns.dnssec_dns64_enabled"></span>

<h3 id="field-dnssec-dns64-enabled"><code>dnssec_dns64_enabled</code></h3>

<p>Determines if the DNS64 groups for DNSSEC-enabled clients are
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
  "_ref": "grid:dns/<object-reference>",
  "dnssec_dns64_enabled": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dnssec-enabled">
<span id="dnssec-enabled"></span><span id="grid-dns-dnssec-enabled"></span><span id="grid:dns.dnssec_enabled"></span>

<h3 id="field-dnssec-enabled"><code>dnssec_enabled</code></h3>

<p>Determines if the DNS security extension is enabled or not.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "dnssec_enabled": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dnssec-expired-signatures-enabled">
<span id="dnssec-expired-signatures-enabled"></span><span id="grid-dns-dnssec-expired-signatures-enabled"></span><span id="grid:dns.dnssec_expired_signatures_enabled"></span>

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
  "_ref": "grid:dns/<object-reference>",
  "dnssec_expired_signatures_enabled": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dnssec-key-params">
<span id="dnssec-key-params"></span><span id="grid-dns-dnssec-key-params"></span><span id="grid:dns.dnssec_key_params"></span>

<h3 id="field-dnssec-key-params"><code>dnssec_key_params</code></h3>

<p>This structure contains the DNSSEC key parameters for
this zone.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-dnsseckeyparams">DNSSEC Key parameters</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;enable_ksk_auto_rollover&#39;: True,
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
  "_ref": "grid:dns/<object-reference>",
  "dnssec_key_params": {"value":"<dnssec_key_params>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dnssec-negative-trust-anchors">
<span id="dnssec-negative-trust-anchors"></span><span id="grid-dns-dnssec-negative-trust-anchors"></span><span id="grid:dns.dnssec_negative_trust_anchors"></span>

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
  "_ref": "grid:dns/<object-reference>",
  "dnssec_negative_trust_anchors": ["<dnssec_negative_trust_anchors>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dnssec-nxdomain-enabled">
<span id="dnssec-nxdomain-enabled"></span><span id="grid-dns-dnssec-nxdomain-enabled"></span><span id="grid:dns.dnssec_nxdomain_enabled"></span>

<h3 id="field-dnssec-nxdomain-enabled"><code>dnssec_nxdomain_enabled</code></h3>

<p>Determines if the NXDOMAIN rules for DNSSEC-enabled clients
are enabled or not.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "dnssec_nxdomain_enabled": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dnssec-rpz-enabled">
<span id="dnssec-rpz-enabled"></span><span id="grid-dns-dnssec-rpz-enabled"></span><span id="grid:dns.dnssec_rpz_enabled"></span>

<h3 id="field-dnssec-rpz-enabled"><code>dnssec_rpz_enabled</code></h3>

<p>Determines if the RPZ policies for DNSSEC-enabled clients are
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
  "_ref": "grid:dns/<object-reference>",
  "dnssec_rpz_enabled": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dnssec-trusted-keys">
<span id="dnssec-trusted-keys"></span><span id="grid-dns-dnssec-trusted-keys"></span><span id="grid:dns.dnssec_trusted_keys"></span>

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
  "_ref": "grid:dns/<object-reference>",
  "dnssec_trusted_keys": ["<dnssec_trusted_keys>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dnssec-validation-enabled">
<span id="dnssec-validation-enabled"></span><span id="grid-dns-dnssec-validation-enabled"></span><span id="grid:dns.dnssec_validation_enabled"></span>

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
  "_ref": "grid:dns/<object-reference>",
  "dnssec_validation_enabled": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dnstap-setting">
<span id="dnstap-setting"></span><span id="grid-dns-dnstap-setting"></span><span id="grid:dns.dnstap_setting"></span>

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
<pre class="code-block"><code>  { &#39;dnstap_identity&#39;: &#39;Infoblox&#39;,
&#39;dnstap_receiver_port&#39;: 6000,
&#39;dnstap_version&#39;: &#39;1.0&#39;}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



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
  "_ref": "grid:dns/<object-reference>",
  "dnstap_setting": {"value":"<dnstap_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-domains-to-capture-dns-queries">
<span id="domains-to-capture-dns-queries"></span><span id="grid-dns-domains-to-capture-dns-queries"></span><span id="grid:dns.domains_to_capture_dns_queries"></span>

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
  "_ref": "grid:dns/<object-reference>",
  "domains_to_capture_dns_queries": ["<domains_to_capture_dns_queries>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dtc-dns-queries-specific-behavior">
<span id="dtc-dns-queries-specific-behavior"></span><span id="grid-dns-dtc-dns-queries-specific-behavior"></span><span id="grid:dns.dtc_dns_queries_specific_behavior"></span>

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
  "_ref": "grid:dns/<object-reference>",
  "dtc_dns_queries_specific_behavior": "<dtc_dns_queries_specific_behavior>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dtc-dnssec-mode">
<span id="dtc-dnssec-mode"></span><span id="grid-dns-dtc-dnssec-mode"></span><span id="grid:dns.dtc_dnssec_mode"></span>

<h3 id="field-dtc-dnssec-mode"><code>dtc_dnssec_mode</code></h3>

<p>DTC DNSSEC operation mode.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>SIGNED</p></li> <li><p>UNSIGNED</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | SIGNED |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>SIGNED</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### dtc_dnssec_mode examples

<div class="field-examples" data-field-example="field-dtc-dnssec-mode">

Request body example:

```json
{
  "dtc_dnssec_mode": "<dtc_dnssec_mode>"
}
```

Response field example:

```json
{
  "_ref": "grid:dns/<object-reference>",
  "dtc_dnssec_mode": "<dtc_dnssec_mode>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dtc-edns-prefer-client-subnet">
<span id="dtc-edns-prefer-client-subnet"></span><span id="grid-dns-dtc-edns-prefer-client-subnet"></span><span id="grid:dns.dtc_edns_prefer_client_subnet"></span>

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
  "_ref": "grid:dns/<object-reference>",
  "dtc_edns_prefer_client_subnet": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dtc-scheduled-backup">
<span id="dtc-scheduled-backup"></span><span id="grid-dns-dtc-scheduled-backup"></span><span id="grid:dns.dtc_scheduled_backup"></span>

<h3 id="field-dtc-scheduled-backup"><code>dtc_scheduled_backup</code></h3>

<p>The scheduled backup configuration.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-scheduledbackup">Scheduled backup settings</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;backup_frequency&#39;: &#39;WEEKLY&#39;,
&#39;backup_type&#39;: &#39;LOCAL&#39;,
&#39;discovery_data&#39;: True,
&#39;download_keys&#39;: False,
&#39;enable&#39;: False,
&#39;hour_of_day&#39;: 3,
&#39;keep_local_copy&#39;: False,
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



#### dtc_scheduled_backup examples

<div class="field-examples" data-field-example="field-dtc-scheduled-backup">

Request body example:

```json
{
  "dtc_scheduled_backup": {"value":"<dtc_scheduled_backup>"}
}
```

Response field example:

```json
{
  "_ref": "grid:dns/<object-reference>",
  "dtc_scheduled_backup": {"value":"<dtc_scheduled_backup>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dtc-topology-ea-list">
<span id="dtc-topology-ea-list"></span><span id="grid-dns-dtc-topology-ea-list"></span><span id="grid:dns.dtc_topology_ea_list"></span>

<h3 id="field-dtc-topology-ea-list"><code>dtc_topology_ea_list</code></h3>

<p>The DTC topology extensible attribute definition list.
When configuring a DTC topology, users may configure
classification as either “Geographic” or “Extensible Attributes”.
Selecting extensible attributes will replace supported Topology
database labels (Continent, Country, Subdivision, City) with
the names of the selection EA types and provide values extracted
from DHCP Network Container, Network and Range objects with those
extensible attributes.</p>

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



#### dtc_topology_ea_list examples

<div class="field-examples" data-field-example="field-dtc-topology-ea-list">

Request body example:

```json
{
  "dtc_topology_ea_list": ["<dtc_topology_ea_list>"]
}
```

Response field example:

```json
{
  "_ref": "grid:dns/<object-reference>",
  "dtc_topology_ea_list": ["<dtc_topology_ea_list>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-edns-udp-size">
<span id="edns-udp-size"></span><span id="grid-dns-edns-udp-size"></span><span id="grid:dns.edns_udp_size"></span>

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
  "_ref": "grid:dns/<object-reference>",
  "edns_udp_size": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-email">
<span id="email"></span><span id="grid-dns-email"></span><span id="grid:dns.email"></span>

<h3 id="field-email"><code>email</code></h3>

<p>The email address of a Grid DNS object.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "email": "<email>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-blackhole">
<span id="enable-blackhole"></span><span id="grid-dns-enable-blackhole"></span><span id="grid:dns.enable_blackhole"></span>

<h3 id="field-enable-blackhole"><code>enable_blackhole</code></h3>

<p>Determines if the blocking of DNS queries is enabled or not.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "enable_blackhole": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-blacklist">
<span id="enable-blacklist"></span><span id="grid-dns-enable-blacklist"></span><span id="grid:dns.enable_blacklist"></span>

<h3 id="field-enable-blacklist"><code>enable_blacklist</code></h3>

<p>Determines if a blacklist is enabled or not.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "enable_blacklist": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-capture-dns-queries">
<span id="enable-capture-dns-queries"></span><span id="grid-dns-enable-capture-dns-queries"></span><span id="grid:dns.enable_capture_dns_queries"></span>

<h3 id="field-enable-capture-dns-queries"><code>enable_capture_dns_queries</code></h3>

<p>Determines if the capture of DNS queries
is enabled or disabled.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "enable_capture_dns_queries": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-capture-dns-responses">
<span id="enable-capture-dns-responses"></span><span id="grid-dns-enable-capture-dns-responses"></span><span id="grid:dns.enable_capture_dns_responses"></span>

<h3 id="field-enable-capture-dns-responses"><code>enable_capture_dns_responses</code></h3>

<p>Determines if the capture of DNS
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
  "_ref": "grid:dns/<object-reference>",
  "enable_capture_dns_responses": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-client-subnet-forwarding">
<span id="enable-client-subnet-forwarding"></span><span id="grid-dns-enable-client-subnet-forwarding"></span><span id="grid:dns.enable_client_subnet_forwarding"></span>

<h3 id="field-enable-client-subnet-forwarding"><code>enable_client_subnet_forwarding</code></h3>

<p>Determines whether to enable forwarding EDNS client subnet
options to upstream servers.</p>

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



#### enable_client_subnet_forwarding examples

<div class="field-examples" data-field-example="field-enable-client-subnet-forwarding">

Request body example:

```json
{
  "enable_client_subnet_forwarding": true
}
```

Response field example:

```json
{
  "_ref": "grid:dns/<object-reference>",
  "enable_client_subnet_forwarding": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-client-subnet-recursive">
<span id="enable-client-subnet-recursive"></span><span id="grid-dns-enable-client-subnet-recursive"></span><span id="grid:dns.enable_client_subnet_recursive"></span>

<h3 id="field-enable-client-subnet-recursive"><code>enable_client_subnet_recursive</code></h3>

<p>Determines whether to enable adding EDNS client subnet options in
recursive resolution. The client_subnet_domains parameter value must
not be empty to enable the enable_client_subnet_recursive parameter.</p>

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



#### enable_client_subnet_recursive examples

<div class="field-examples" data-field-example="field-enable-client-subnet-recursive">

Request body example:

```json
{
  "enable_client_subnet_recursive": true
}
```

Response field example:

```json
{
  "_ref": "grid:dns/<object-reference>",
  "enable_client_subnet_recursive": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-delete-associated-ptr">
<span id="enable-delete-associated-ptr"></span><span id="grid-dns-enable-delete-associated-ptr"></span><span id="grid:dns.enable_delete_associated_ptr"></span>

<h3 id="field-enable-delete-associated-ptr"><code>enable_delete_associated_ptr</code></h3>

<p>Determines if the ability to automatically remove associated
PTR records while deleting A or AAAA records is enabled or not.</p>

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



#### enable_delete_associated_ptr examples

<div class="field-examples" data-field-example="field-enable-delete-associated-ptr">

Request body example:

```json
{
  "enable_delete_associated_ptr": true
}
```

Response field example:

```json
{
  "_ref": "grid:dns/<object-reference>",
  "enable_delete_associated_ptr": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-dns64">
<span id="enable-dns64"></span><span id="grid-dns-enable-dns64"></span><span id="grid:dns.enable_dns64"></span>

<h3 id="field-enable-dns64"><code>enable_dns64</code></h3>

<p>Determines if the DNS64 support is enabled or not.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "enable_dns64": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-dns-health-check">
<span id="enable-dns-health-check"></span><span id="grid-dns-enable-dns-health-check"></span><span id="grid:dns.enable_dns_health_check"></span>

<h3 id="field-enable-dns-health-check"><code>enable_dns_health_check</code></h3>

<p>Determines if the DNS health check is enabled or not.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "enable_dns_health_check": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-dnstap-queries">
<span id="enable-dnstap-queries"></span><span id="grid-dns-enable-dnstap-queries"></span><span id="grid:dns.enable_dnstap_queries"></span>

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
  "_ref": "grid:dns/<object-reference>",
  "enable_dnstap_queries": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-dnstap-responses">
<span id="enable-dnstap-responses"></span><span id="grid-dns-enable-dnstap-responses"></span><span id="grid:dns.enable_dnstap_responses"></span>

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
  "_ref": "grid:dns/<object-reference>",
  "enable_dnstap_responses": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-dnstap-violations-tls">
<span id="enable-dnstap-violations-tls"></span><span id="grid-dns-enable-dnstap-violations-tls"></span><span id="grid:dns.enable_dnstap_violations_tls"></span>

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
  "_ref": "grid:dns/<object-reference>",
  "enable_dnstap_violations_tls": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-excluded-domain-names">
<span id="enable-excluded-domain-names"></span><span id="grid-dns-enable-excluded-domain-names"></span><span id="grid:dns.enable_excluded_domain_names"></span>

<h3 id="field-enable-excluded-domain-names"><code>enable_excluded_domain_names</code></h3>

<p>Determines if excluding domain names from captured
DNS queries and responses is enabled or disabled.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "enable_excluded_domain_names": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-fixed-rrset-order-fqdns">
<span id="enable-fixed-rrset-order-fqdns"></span><span id="grid-dns-enable-fixed-rrset-order-fqdns"></span><span id="grid:dns.enable_fixed_rrset_order_fqdns"></span>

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
  "_ref": "grid:dns/<object-reference>",
  "enable_fixed_rrset_order_fqdns": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-ftc">
<span id="enable-ftc"></span><span id="grid-dns-enable-ftc"></span><span id="grid:dns.enable_ftc"></span>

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
  "_ref": "grid:dns/<object-reference>",
  "enable_ftc": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-gss-tsig">
<span id="enable-gss-tsig"></span><span id="grid-dns-enable-gss-tsig"></span><span id="grid:dns.enable_gss_tsig"></span>

<h3 id="field-enable-gss-tsig"><code>enable_gss_tsig</code></h3>

<p>Determines whether all appliances in the Grid are enabled to receive
GSS-TSIG authenticated updates from DNS clients.</p>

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

Request body example:

```json
{
  "enable_gss_tsig": true
}
```

Response field example:

```json
{
  "_ref": "grid:dns/<object-reference>",
  "enable_gss_tsig": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-host-rrset-order">
<span id="enable-host-rrset-order"></span><span id="grid-dns-enable-host-rrset-order"></span><span id="grid:dns.enable_host_rrset_order"></span>

<h3 id="field-enable-host-rrset-order"><code>enable_host_rrset_order</code></h3>

<p>Determines if the host RRset order is enabled or not.</p>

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



#### enable_host_rrset_order examples

<div class="field-examples" data-field-example="field-enable-host-rrset-order">

Request body example:

```json
{
  "enable_host_rrset_order": true
}
```

Response field example:

```json
{
  "_ref": "grid:dns/<object-reference>",
  "enable_host_rrset_order": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-hsm-signing">
<span id="enable-hsm-signing"></span><span id="grid-dns-enable-hsm-signing"></span><span id="grid:dns.enable_hsm_signing"></span>

<h3 id="field-enable-hsm-signing"><code>enable_hsm_signing</code></h3>

<p>Determines whether Hardware Security Modules (HSMs) are enabled for
key generation and signing. Note, that you must configure the HSM
group with at least one enabled HSM.</p>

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



#### enable_hsm_signing examples

<div class="field-examples" data-field-example="field-enable-hsm-signing">

Request body example:

```json
{
  "enable_hsm_signing": true
}
```

Response field example:

```json
{
  "_ref": "grid:dns/<object-reference>",
  "enable_hsm_signing": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-notify-source-port">
<span id="enable-notify-source-port"></span><span id="grid-dns-enable-notify-source-port"></span><span id="grid:dns.enable_notify_source_port"></span>

<h3 id="field-enable-notify-source-port"><code>enable_notify_source_port</code></h3>

<p>Determines if the notify source port at the Grid Level is enabled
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
  "_ref": "grid:dns/<object-reference>",
  "enable_notify_source_port": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-query-rewrite">
<span id="enable-query-rewrite"></span><span id="grid-dns-enable-query-rewrite"></span><span id="grid:dns.enable_query_rewrite"></span>

<h3 id="field-enable-query-rewrite"><code>enable_query_rewrite</code></h3>

<p>Determines if the DNS query rewrite is enabled or not.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "enable_query_rewrite": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-query-source-port">
<span id="enable-query-source-port"></span><span id="grid-dns-enable-query-source-port"></span><span id="grid:dns.enable_query_source_port"></span>

<h3 id="field-enable-query-source-port"><code>enable_query_source_port</code></h3>

<p>Determines if the query source port at the Grid Level is enabled or not.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "enable_query_source_port": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-excluded-domain-names">
<span id="excluded-domain-names"></span><span id="grid-dns-excluded-domain-names"></span><span id="grid:dns.excluded_domain_names"></span>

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
  "_ref": "grid:dns/<object-reference>",
  "excluded_domain_names": ["<excluded_domain_names>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-expire-after">
<span id="expire-after"></span><span id="grid-dns-expire-after"></span><span id="grid:dns.expire_after"></span>

<h3 id="field-expire-after"><code>expire_after</code></h3>

<p>The expiration time of a Grid DNS object.
If the secondary DNS server fails to contact the primary server
for the specified interval, the secondary server stops giving
out answers about the zone because the zone data is too old to
be useful.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 2419200 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>2419200</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### expire_after examples

<div class="field-examples" data-field-example="field-expire-after">

Request body example:

```json
{
  "expire_after": 10
}
```

Response field example:

```json
{
  "_ref": "grid:dns/<object-reference>",
  "expire_after": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-file-transfer-setting">
<span id="file-transfer-setting"></span><span id="grid-dns-file-transfer-setting"></span><span id="grid:dns.file_transfer_setting"></span>

<h3 id="field-file-transfer-setting"><code>file_transfer_setting</code></h3>

<p>The DNS capture file transfer settings.Include the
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
  "_ref": "grid:dns/<object-reference>",
  "file_transfer_setting": {"value":"<file_transfer_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-filter-aaaa">
<span id="filter-aaaa"></span><span id="grid-dns-filter-aaaa"></span><span id="grid:dns.filter_aaaa"></span>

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
  "_ref": "grid:dns/<object-reference>",
  "filter_aaaa": "<filter_aaaa>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-filter-aaaa-list">
<span id="filter-aaaa-list"></span><span id="grid-dns-filter-aaaa-list"></span><span id="grid:dns.filter_aaaa_list"></span>

<h3 id="field-filter-aaaa-list"><code>filter_aaaa_list</code></h3>

<p>The list of IPv4 addresses and networks from which queries
are received. AAAA filtering is applied to these addresses.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "filter_aaaa_list": ["<filter_aaaa_list>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-fixed-rrset-order-fqdns">
<span id="fixed-rrset-order-fqdns"></span><span id="grid-dns-fixed-rrset-order-fqdns"></span><span id="grid:dns.fixed_rrset_order_fqdns"></span>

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
  "_ref": "grid:dns/<object-reference>",
  "fixed_rrset_order_fqdns": ["<fixed_rrset_order_fqdns>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-forward-only">
<span id="forward-only"></span><span id="grid-dns-forward-only"></span><span id="grid:dns.forward_only"></span>

<h3 id="field-forward-only"><code>forward_only</code></h3>

<p>Determines if member sends queries to forwarders only.
When the value is “true”, the member sends queries
to forwarders only, and not to other internal or Internet root servers.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "forward_only": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-forward-updates">
<span id="forward-updates"></span><span id="grid-dns-forward-updates"></span><span id="grid:dns.forward_updates"></span>

<h3 id="field-forward-updates"><code>forward_updates</code></h3>

<p>Determines if secondary servers is allowed to forward updates
to the DNS server or not.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "forward_updates": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-forwarders">
<span id="forwarders"></span><span id="grid-dns-forwarders"></span><span id="grid:dns.forwarders"></span>

<h3 id="field-forwarders"><code>forwarders</code></h3>

<p>The forwarders for the member. A forwarder is essentially a name
server to which other name servers first send all of their
off-site queries. The forwarder builds up a cache of information,
avoiding the need for the other name servers to send queries
off-site.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "forwarders": ["<forwarders>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ftc-expired-record-timeout">
<span id="ftc-expired-record-timeout"></span><span id="grid-dns-ftc-expired-record-timeout"></span><span id="grid:dns.ftc_expired_record_timeout"></span>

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
  "_ref": "grid:dns/<object-reference>",
  "ftc_expired_record_timeout": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ftc-expired-record-ttl">
<span id="ftc-expired-record-ttl"></span><span id="grid-dns-ftc-expired-record-ttl"></span><span id="grid:dns.ftc_expired_record_ttl"></span>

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
  "_ref": "grid:dns/<object-reference>",
  "ftc_expired_record_ttl": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-gen-eadb-from-hosts">
<span id="gen-eadb-from-hosts"></span><span id="grid-dns-gen-eadb-from-hosts"></span><span id="grid:dns.gen_eadb_from_hosts"></span>

<h3 id="field-gen-eadb-from-hosts"><code>gen_eadb_from_hosts</code></h3>

<p>Flag for taking EA values from IPAM Hosts into consideration for the
DTC topology EA database.</p>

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



#### gen_eadb_from_hosts examples

<div class="field-examples" data-field-example="field-gen-eadb-from-hosts">

Request body example:

```json
{
  "gen_eadb_from_hosts": true
}
```

Response field example:

```json
{
  "_ref": "grid:dns/<object-reference>",
  "gen_eadb_from_hosts": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-gen-eadb-from-network-containers">
<span id="gen-eadb-from-network-containers"></span><span id="grid-dns-gen-eadb-from-network-containers"></span><span id="grid:dns.gen_eadb_from_network_containers"></span>

<h3 id="field-gen-eadb-from-network-containers"><code>gen_eadb_from_network_containers</code></h3>

<p>Flag for taking EA values from IPAM Network Containers into
consideration for the DTC topology EA database.</p>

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



#### gen_eadb_from_network_containers examples

<div class="field-examples" data-field-example="field-gen-eadb-from-network-containers">

Request body example:

```json
{
  "gen_eadb_from_network_containers": true
}
```

Response field example:

```json
{
  "_ref": "grid:dns/<object-reference>",
  "gen_eadb_from_network_containers": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-gen-eadb-from-networks">
<span id="gen-eadb-from-networks"></span><span id="grid-dns-gen-eadb-from-networks"></span><span id="grid:dns.gen_eadb_from_networks"></span>

<h3 id="field-gen-eadb-from-networks"><code>gen_eadb_from_networks</code></h3>

<p>Flag for taking EA values from IPAM Network into consideration for the
DTC topology EA database.</p>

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



#### gen_eadb_from_networks examples

<div class="field-examples" data-field-example="field-gen-eadb-from-networks">

Request body example:

```json
{
  "gen_eadb_from_networks": true
}
```

Response field example:

```json
{
  "_ref": "grid:dns/<object-reference>",
  "gen_eadb_from_networks": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-gen-eadb-from-ranges">
<span id="gen-eadb-from-ranges"></span><span id="grid-dns-gen-eadb-from-ranges"></span><span id="grid:dns.gen_eadb_from_ranges"></span>

<h3 id="field-gen-eadb-from-ranges"><code>gen_eadb_from_ranges</code></h3>

<p>Flag for taking EA values from IPAM Ranges into consideration for the
DTC topology EA database.</p>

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



#### gen_eadb_from_ranges examples

<div class="field-examples" data-field-example="field-gen-eadb-from-ranges">

Request body example:

```json
{
  "gen_eadb_from_ranges": true
}
```

Response field example:

```json
{
  "_ref": "grid:dns/<object-reference>",
  "gen_eadb_from_ranges": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-gss-tsig-keys">
<span id="gss-tsig-keys"></span><span id="grid-dns-gss-tsig-keys"></span><span id="grid:dns.gss_tsig_keys"></span>

<h3 id="field-gss-tsig-keys"><code>gss_tsig_keys</code></h3>

<p>The list of GSS-TSIG keys for a Grid DNS object.</p>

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

Request body example:

```json
{
  "gss_tsig_keys": ["<gss_tsig_keys>"]
}
```

Response field example:

```json
{
  "_ref": "grid:dns/<object-reference>",
  "gss_tsig_keys": ["<gss_tsig_keys>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-last-queried-acl">
<span id="last-queried-acl"></span><span id="grid-dns-last-queried-acl"></span><span id="grid:dns.last_queried_acl"></span>

<h3 id="field-last-queried-acl"><code>last_queried_acl</code></h3>

<p>Determines last queried ACL for the specified IPv4 or
IPv6 addresses and networks in scavenging settings.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "last_queried_acl": ["<last_queried_acl>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-logging-categories">
<span id="logging-categories"></span><span id="grid-dns-logging-categories"></span><span id="grid:dns.logging_categories"></span>

<h3 id="field-logging-categories"><code>logging_categories</code></h3>

<p>The logging categories.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "logging_categories": {"value":"<logging_categories>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-max-cache-ttl">
<span id="max-cache-ttl"></span><span id="grid-dns-max-cache-ttl"></span><span id="grid:dns.max_cache_ttl"></span>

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
  "_ref": "grid:dns/<object-reference>",
  "max_cache_ttl": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-max-cached-lifetime">
<span id="max-cached-lifetime"></span><span id="grid-dns-max-cached-lifetime"></span><span id="grid:dns.max_cached_lifetime"></span>

<h3 id="field-max-cached-lifetime"><code>max_cached_lifetime</code></h3>

<p>The maximum time (in seconds) a DNS response can be stored in the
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
  "_ref": "grid:dns/<object-reference>",
  "max_cached_lifetime": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-max-ncache-ttl">
<span id="max-ncache-ttl"></span><span id="grid-dns-max-ncache-ttl"></span><span id="grid:dns.max_ncache_ttl"></span>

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
  "_ref": "grid:dns/<object-reference>",
  "max_ncache_ttl": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-max-udp-size">
<span id="max-udp-size"></span><span id="grid-dns-max-udp-size"></span><span id="grid:dns.max_udp_size"></span>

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
  "_ref": "grid:dns/<object-reference>",
  "max_udp_size": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-member-secondary-notify">
<span id="member-secondary-notify"></span><span id="grid-dns-member-secondary-notify"></span><span id="grid:dns.member_secondary_notify"></span>

<h3 id="field-member-secondary-notify"><code>member_secondary_notify</code></h3>

<p>Determines if Grid members that are authoritative secondary servers
are allowed to send notification messages to external name servers,
if the Grid member that is primary for a zone fails or loses
connectivity.</p>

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



#### member_secondary_notify examples

<div class="field-examples" data-field-example="field-member-secondary-notify">

Request body example:

```json
{
  "member_secondary_notify": true
}
```

Response field example:

```json
{
  "_ref": "grid:dns/<object-reference>",
  "member_secondary_notify": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-negative-ttl">
<span id="negative-ttl"></span><span id="grid-dns-negative-ttl"></span><span id="grid:dns.negative_ttl"></span>

<h3 id="field-negative-ttl"><code>negative_ttl</code></h3>

<p>The negative TTL value of a Grid DNS object. This interval tells the
secondary how long data can be cached for “Does Not Respond” responses.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 900 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>900</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### negative_ttl examples

<div class="field-examples" data-field-example="field-negative-ttl">

Request body example:

```json
{
  "negative_ttl": 10
}
```

Response field example:

```json
{
  "_ref": "grid:dns/<object-reference>",
  "negative_ttl": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-notify-delay">
<span id="notify-delay"></span><span id="grid-dns-notify-delay"></span><span id="grid:dns.notify_delay"></span>

<h3 id="field-notify-delay"><code>notify_delay</code></h3>

<p>Specifies with how many seconds of delay the notify messages are sent
to secondaries.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "notify_delay": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-notify-source-port">
<span id="notify-source-port"></span><span id="grid-dns-notify-source-port"></span><span id="grid:dns.notify_source_port"></span>

<h3 id="field-notify-source-port"><code>notify_source_port</code></h3>

<p>The source port for notify messages. When requesting zone transfers
from the primary server, some secondary DNS servers use the source
port number (the primary server used to send the notify message) as
the destination port number in the zone transfer request.</p>
<p>Valid values are between 1 and 63999. The default is picked by BIND.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "notify_source_port": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-nsgroup-default">
<span id="nsgroup-default"></span><span id="grid-dns-nsgroup-default"></span><span id="grid:dns.nsgroup_default"></span>

<h3 id="field-nsgroup-default"><code>nsgroup_default</code></h3>

<p>The default nameserver group.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### nsgroup_default examples

<div class="field-examples" data-field-example="field-nsgroup-default">

Request body example:

```json
{
  "nsgroup_default": "<nsgroup_default>"
}
```

Response field example:

```json
{
  "_ref": "grid:dns/<object-reference>",
  "nsgroup_default": "<nsgroup_default>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-nsgroups">
<span id="nsgroups"></span><span id="grid-dns-nsgroups"></span><span id="grid:dns.nsgroups"></span>

<h3 id="field-nsgroups"><code>nsgroups</code></h3>

<p>A name server group is a collection of one primary
DNS server and one or more secondary DNS servers.</p>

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



#### nsgroups examples

<div class="field-examples" data-field-example="field-nsgroups">

Request body example:

```json
{
  "nsgroups": ["<nsgroups>"]
}
```

Response field example:

```json
{
  "_ref": "grid:dns/<object-reference>",
  "nsgroups": ["<nsgroups>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-nxdomain-log-query">
<span id="nxdomain-log-query"></span><span id="grid-dns-nxdomain-log-query"></span><span id="grid:dns.nxdomain_log_query"></span>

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
  "_ref": "grid:dns/<object-reference>",
  "nxdomain_log_query": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-nxdomain-redirect">
<span id="nxdomain-redirect"></span><span id="grid-dns-nxdomain-redirect"></span><span id="grid:dns.nxdomain_redirect"></span>

<h3 id="field-nxdomain-redirect"><code>nxdomain_redirect</code></h3>

<p>Determines if NXDOMAIN redirection is enabled or not.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "nxdomain_redirect": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-nxdomain-redirect-addresses">
<span id="nxdomain-redirect-addresses"></span><span id="grid-dns-nxdomain-redirect-addresses"></span><span id="grid:dns.nxdomain_redirect_addresses"></span>

<h3 id="field-nxdomain-redirect-addresses"><code>nxdomain_redirect_addresses</code></h3>

<p>The list of IPv4 NXDOMAIN redirection addresses.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "nxdomain_redirect_addresses": ["<nxdomain_redirect_addresses>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-nxdomain-redirect-addresses-v6">
<span id="nxdomain-redirect-addresses-v6"></span><span id="grid-dns-nxdomain-redirect-addresses-v6"></span><span id="grid:dns.nxdomain_redirect_addresses_v6"></span>

<h3 id="field-nxdomain-redirect-addresses-v6"><code>nxdomain_redirect_addresses_v6</code></h3>

<p>The list of IPv6 NXDOMAIN redirection addresses.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "nxdomain_redirect_addresses_v6": ["<nxdomain_redirect_addresses_v6>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-nxdomain-redirect-ttl">
<span id="nxdomain-redirect-ttl"></span><span id="grid-dns-nxdomain-redirect-ttl"></span><span id="grid:dns.nxdomain_redirect_ttl"></span>

<h3 id="field-nxdomain-redirect-ttl"><code>nxdomain_redirect_ttl</code></h3>

<p>The TTL value (in seconds) of synthetic DNS responses that result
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
  "_ref": "grid:dns/<object-reference>",
  "nxdomain_redirect_ttl": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-nxdomain-rulesets">
<span id="nxdomain-rulesets"></span><span id="grid-dns-nxdomain-rulesets"></span><span id="grid:dns.nxdomain_rulesets"></span>

<h3 id="field-nxdomain-rulesets"><code>nxdomain_rulesets</code></h3>

<p>The Ruleset object names assigned at the Grid level for NXDOMAIN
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
  "_ref": "grid:dns/<object-reference>",
  "nxdomain_rulesets": ["<nxdomain_rulesets>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-preserve-host-rrset-order-on-secondaries">
<span id="preserve-host-rrset-order-on-secondaries"></span><span id="grid-dns-preserve-host-rrset-order-on-secondaries"></span><span id="grid:dns.preserve_host_rrset_order_on_secondaries"></span>

<h3 id="field-preserve-host-rrset-order-on-secondaries"><code>preserve_host_rrset_order_on_secondaries</code></h3>

<p>Determines if the host RRset order on secondaries is preserved or not.</p>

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



#### preserve_host_rrset_order_on_secondaries examples

<div class="field-examples" data-field-example="field-preserve-host-rrset-order-on-secondaries">

Request body example:

```json
{
  "preserve_host_rrset_order_on_secondaries": true
}
```

Response field example:

```json
{
  "_ref": "grid:dns/<object-reference>",
  "preserve_host_rrset_order_on_secondaries": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-protocol-record-name-policies">
<span id="protocol-record-name-policies"></span><span id="grid-dns-protocol-record-name-policies"></span><span id="grid:dns.protocol_record_name_policies"></span>

<h3 id="field-protocol-record-name-policies"><code>protocol_record_name_policies</code></h3>

<p>The list of record name policies.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="#legacy-link">recordnamepolicy</a> object array.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | [{‘name’: ‘Strict Hostname Checking’, ‘regex’: ‘^[a-zA-Z0-9]$|^[a-zA-Z0-9][-a-zA-Z0-9 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>[{‘name’: ‘Strict Hostname Checking’, ‘regex’: ‘^[a-zA-Z0-9]$|^[a-zA-Z0-9][-a-zA-Z0-9.]*[a-zA-Z0-9]$’, ‘is_default’: False}, {‘name’: ‘Allow Underscore’, ‘regex’: ‘^[-a-zA-Z0-9_.]+$’, ‘is_default’: True}, {‘name’: ‘Allow Any’, ‘regex’: ‘.+’, ‘is_default’: False}]</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### protocol_record_name_policies examples

<div class="field-examples" data-field-example="field-protocol-record-name-policies">

Request body example:

```json
{
  "protocol_record_name_policies": ["<protocol_record_name_policies>"]
}
```

Response field example:

```json
{
  "_ref": "grid:dns/<object-reference>",
  "protocol_record_name_policies": ["<protocol_record_name_policies>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-query-rewrite-domain-names">
<span id="query-rewrite-domain-names"></span><span id="grid-dns-query-rewrite-domain-names"></span><span id="grid:dns.query_rewrite_domain_names"></span>

<h3 id="field-query-rewrite-domain-names"><code>query_rewrite_domain_names</code></h3>

<p>The list of domain names that trigger DNS query rewrite.</p>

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



#### query_rewrite_domain_names examples

<div class="field-examples" data-field-example="field-query-rewrite-domain-names">

Request body example:

```json
{
  "query_rewrite_domain_names": ["<query_rewrite_domain_names>"]
}
```

Response field example:

```json
{
  "_ref": "grid:dns/<object-reference>",
  "query_rewrite_domain_names": ["<query_rewrite_domain_names>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-query-rewrite-prefix">
<span id="query-rewrite-prefix"></span><span id="grid-dns-query-rewrite-prefix"></span><span id="grid:dns.query_rewrite_prefix"></span>

<h3 id="field-query-rewrite-prefix"><code>query_rewrite_prefix</code></h3>

<p>The domain name prefix for DNS query rewrite.</p>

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



#### query_rewrite_prefix examples

<div class="field-examples" data-field-example="field-query-rewrite-prefix">

Request body example:

```json
{
  "query_rewrite_prefix": "<query_rewrite_prefix>"
}
```

Response field example:

```json
{
  "_ref": "grid:dns/<object-reference>",
  "query_rewrite_prefix": "<query_rewrite_prefix>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-query-source-port">
<span id="query-source-port"></span><span id="grid-dns-query-source-port"></span><span id="grid:dns.query_source_port"></span>

<h3 id="field-query-source-port"><code>query_source_port</code></h3>

<p>The source port for queries. Specifying a source port number
for recursive queries ensures that a firewall will allow the response.</p>
<p>Valid values are between 1 and 63999. The default is picked by BIND.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "query_source_port": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-recursive-query-list">
<span id="recursive-query-list"></span><span id="grid-dns-recursive-query-list"></span><span id="grid:dns.recursive_query_list"></span>

<h3 id="field-recursive-query-list"><code>recursive_query_list</code></h3>

<p>The list of IPv4 or IPv6 addresses, networks or hosts authenticated
by Transaction signature (TSIG) key from which recursive queries
are allowed or denied.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "recursive_query_list": ["<recursive_query_list>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-refresh-timer">
<span id="refresh-timer"></span><span id="grid-dns-refresh-timer"></span><span id="grid:dns.refresh_timer"></span>

<h3 id="field-refresh-timer"><code>refresh_timer</code></h3>

<p>The refresh time. This interval tells the secondary how
often to send a message to the primary for a zone to check
that its data is current, and retrieve fresh data if it is not.</p>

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



#### refresh_timer examples

<div class="field-examples" data-field-example="field-refresh-timer">

Request body example:

```json
{
  "refresh_timer": 10
}
```

Response field example:

```json
{
  "_ref": "grid:dns/<object-reference>",
  "refresh_timer": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-resolver-query-timeout">
<span id="resolver-query-timeout"></span><span id="grid-dns-resolver-query-timeout"></span><span id="grid:dns.resolver_query_timeout"></span>

<h3 id="field-resolver-query-timeout"><code>resolver_query_timeout</code></h3>

<p>The recursive query timeout for the member.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "resolver_query_timeout": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-response-rate-limiting">
<span id="response-rate-limiting"></span><span id="grid-dns-response-rate-limiting"></span><span id="grid:dns.response_rate_limiting"></span>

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
  "_ref": "grid:dns/<object-reference>",
  "response_rate_limiting": {"value":"<response_rate_limiting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-restart-setting">
<span id="restart-setting"></span><span id="grid-dns-restart-setting"></span><span id="grid:dns.restart_setting"></span>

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

Request body example:

```json
{
  "restart_setting": {"value":"<restart_setting>"}
}
```

Response field example:

```json
{
  "_ref": "grid:dns/<object-reference>",
  "restart_setting": {"value":"<restart_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-retry-timer">
<span id="retry-timer"></span><span id="grid-dns-retry-timer"></span><span id="grid:dns.retry_timer"></span>

<h3 id="field-retry-timer"><code>retry_timer</code></h3>

<p>The retry time. This interval tells the secondary how long
to wait before attempting to recontact the primary after a
connection failure occurs between the two servers.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 3600 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>3600</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### retry_timer examples

<div class="field-examples" data-field-example="field-retry-timer">

Request body example:

```json
{
  "retry_timer": 10
}
```

Response field example:

```json
{
  "_ref": "grid:dns/<object-reference>",
  "retry_timer": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-root-name-server-type">
<span id="root-name-server-type"></span><span id="grid-dns-root-name-server-type"></span><span id="grid:dns.root_name_server_type"></span>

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
  "_ref": "grid:dns/<object-reference>",
  "root_name_server_type": "<root_name_server_type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-rpz-disable-nsdname-nsip">
<span id="rpz-disable-nsdname-nsip"></span><span id="grid-dns-rpz-disable-nsdname-nsip"></span><span id="grid:dns.rpz_disable_nsdname_nsip"></span>

<h3 id="field-rpz-disable-nsdname-nsip"><code>rpz_disable_nsdname_nsip</code></h3>

<p>Determines if NSDNAME and NSIP resource records from RPZ
feeds are enabled or not.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "rpz_disable_nsdname_nsip": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-rpz-drop-ip-rule-enabled">
<span id="rpz-drop-ip-rule-enabled"></span><span id="grid-dns-rpz-drop-ip-rule-enabled"></span><span id="grid:dns.rpz_drop_ip_rule_enabled"></span>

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
  "_ref": "grid:dns/<object-reference>",
  "rpz_drop_ip_rule_enabled": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-rpz-drop-ip-rule-min-prefix-length-ipv4">
<span id="rpz-drop-ip-rule-min-prefix-length-ipv4"></span><span id="grid-dns-rpz-drop-ip-rule-min-prefix-length-ipv4"></span><span id="grid:dns.rpz_drop_ip_rule_min_prefix_length_ipv4"></span>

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
  "_ref": "grid:dns/<object-reference>",
  "rpz_drop_ip_rule_min_prefix_length_ipv4": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-rpz-drop-ip-rule-min-prefix-length-ipv6">
<span id="rpz-drop-ip-rule-min-prefix-length-ipv6"></span><span id="grid-dns-rpz-drop-ip-rule-min-prefix-length-ipv6"></span><span id="grid:dns.rpz_drop_ip_rule_min_prefix_length_ipv6"></span>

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
  "_ref": "grid:dns/<object-reference>",
  "rpz_drop_ip_rule_min_prefix_length_ipv6": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-rpz-qname-wait-recurse">
<span id="rpz-qname-wait-recurse"></span><span id="grid-dns-rpz-qname-wait-recurse"></span><span id="grid:dns.rpz_qname_wait_recurse"></span>

<h3 id="field-rpz-qname-wait-recurse"><code>rpz_qname_wait_recurse</code></h3>

<p>Determines if recursive RPZ lookups are enabled.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "rpz_qname_wait_recurse": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-scavenging-settings">
<span id="scavenging-settings"></span><span id="grid-dns-scavenging-settings"></span><span id="grid:dns.scavenging_settings"></span>

<h3 id="field-scavenging-settings"><code>scavenging_settings</code></h3>

<p>The Grid level scavenging settings.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-setting-scavenging">DNS scavenging settings</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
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
  "_ref": "grid:dns/<object-reference>",
  "scavenging_settings": {"value":"<scavenging_settings>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-serial-query-rate">
<span id="serial-query-rate"></span><span id="grid-dns-serial-query-rate"></span><span id="grid:dns.serial_query_rate"></span>

<h3 id="field-serial-query-rate"><code>serial_query_rate</code></h3>

<p>The number of maximum concurrent SOA queries per second.</p>
<p>Valid values are unsigned integer between 20 and 1000, inclusive.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "serial_query_rate": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-server-id-directive">
<span id="server-id-directive"></span><span id="grid-dns-server-id-directive"></span><span id="grid:dns.server_id_directive"></span>

<h3 id="field-server-id-directive"><code>server_id_directive</code></h3>

<p>The value of the server-id directive for BIND DNS.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>HOSTNAME</p></li> <li><p>NONE</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | NONE |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>NONE</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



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
  "_ref": "grid:dns/<object-reference>",
  "server_id_directive": "<server_id_directive>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-sortlist">
<span id="sortlist"></span><span id="grid-dns-sortlist"></span><span id="grid:dns.sortlist"></span>

<h3 id="field-sortlist"><code>sortlist</code></h3>

<p>A sort list determines the order of addresses in responses made to
DNS queries.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "sortlist": ["<sortlist>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-store-locally">
<span id="store-locally"></span><span id="grid-dns-store-locally"></span><span id="grid:dns.store_locally"></span>

<h3 id="field-store-locally"><code>store_locally</code></h3>

<p>Determines if the storage of query capture reports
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
  "_ref": "grid:dns/<object-reference>",
  "store_locally": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-syslog-facility">
<span id="syslog-facility"></span><span id="grid-dns-syslog-facility"></span><span id="grid:dns.syslog_facility"></span>

<h3 id="field-syslog-facility"><code>syslog_facility</code></h3>

<p>The syslog facility. This is the location on the syslog
server to which you want to sort the DNS logging messages.</p>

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

Request body example:

```json
{
  "syslog_facility": "<syslog_facility>"
}
```

Response field example:

```json
{
  "_ref": "grid:dns/<object-reference>",
  "syslog_facility": "<syslog_facility>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-transfer-excluded-servers">
<span id="transfer-excluded-servers"></span><span id="grid-dns-transfer-excluded-servers"></span><span id="grid:dns.transfer_excluded_servers"></span>

<h3 id="field-transfer-excluded-servers"><code>transfer_excluded_servers</code></h3>

<p>The list of excluded DNS servers during zone transfers.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "transfer_excluded_servers": ["<transfer_excluded_servers>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-transfer-format">
<span id="transfer-format"></span><span id="grid-dns-transfer-format"></span><span id="grid:dns.transfer_format"></span>

<h3 id="field-transfer-format"><code>transfer_format</code></h3>

<p>The BIND format for a zone transfer. This provides
tracking capabilities for single or multiple transfers and their
associated servers.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "transfer_format": "<transfer_format>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-transfers-in">
<span id="transfers-in"></span><span id="grid-dns-transfers-in"></span><span id="grid:dns.transfers_in"></span>

<h3 id="field-transfers-in"><code>transfers_in</code></h3>

<p>The number of maximum concurrent transfers for the Grid.</p>
<p>Valid values are unsigned integer between 10 and 10000, inclusive.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "transfers_in": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-transfers-out">
<span id="transfers-out"></span><span id="grid-dns-transfers-out"></span><span id="grid:dns.transfers_out"></span>

<h3 id="field-transfers-out"><code>transfers_out</code></h3>

<p>The number of maximum outbound concurrent zone transfers.</p>
<p>Valid values are unsigned integer between 10 and 10000, inclusive.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "transfers_out": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-transfers-per-ns">
<span id="transfers-per-ns"></span><span id="grid-dns-transfers-per-ns"></span><span id="grid:dns.transfers_per_ns"></span>

<h3 id="field-transfers-per-ns"><code>transfers_per_ns</code></h3>

<p>The number of maximum concurrent transfers per member.</p>
<p>Valid values are unsigned integer between 2 and 10000, inclusive.</p>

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
  "_ref": "grid:dns/<object-reference>",
  "transfers_per_ns": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-zone-deletion-double-confirm">
<span id="zone-deletion-double-confirm"></span><span id="grid-dns-zone-deletion-double-confirm"></span><span id="grid:dns.zone_deletion_double_confirm"></span>

<h3 id="field-zone-deletion-double-confirm"><code>zone_deletion_double_confirm</code></h3>

<p>Determines if the double confirmation during zone deletion is
enabled or not.</p>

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



#### zone_deletion_double_confirm examples

<div class="field-examples" data-field-example="field-zone-deletion-double-confirm">

Request body example:

```json
{
  "zone_deletion_double_confirm": true
}
```

Response field example:

```json
{
  "_ref": "grid:dns/<object-reference>",
  "zone_deletion_double_confirm": true
}
```

</div>

</section>

<div class="callout info"><strong>Function calls:</strong> Call object functions with <code>POST</code> and the method-specific <code>_function</code> option. Supply documented input fields either as query arguments or in the request body, but not both. See the <a href="/getting-started/methods/#function-calls">function-call method guide</a> for the general request pattern; the function sections below remain the authoritative source for object-specific inputs, outputs, and restrictions.</div>

<section id="function-calls">
<h2>Function Calls</h2>
<section id="run-scavenging">
<a id="grid-dns-run-scavenging"></a><h3>run_scavenging</h3>
<p>This function performs the scavenging of the DNS Records.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>action</strong> ( String. Valid values are: “ANALYZE”, “RECLAIM”, “ANALYZE_RECLAIM”, “RESET” ). This parameter is mandatory.
The scavenging action to perform.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
</section>

## Examples

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-268-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-268-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-268-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-268-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-268-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-268-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-268-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-268-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-268-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-268-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-268-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-268-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-268-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-268-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:dns?_return_fields=add_client_ip_mac_options%2Callow_bulkhost_ddns%2Callow_gss_tsig_zone_updates%2Callow_query&_max_results=25"
```

</div>
<div id="tabs-268-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-268-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:dns?_return_fields=add_client_ip_mac_options%2Callow_bulkhost_ddns%2Callow_gss_tsig_zone_updates%2Callow_query&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-268-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-268-python-tab" data-language="python">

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
    "grid:dns",
    params={"_return_fields": "add_client_ip_mac_options,allow_bulkhost_ddns,allow_gss_tsig_zone_updates,allow_query", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-268-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-268-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/grid:dns?_return_fields=add_client_ip_mac_options%2Callow_bulkhost_ddns%2Callow_gss_tsig_zone_updates%2Callow_query&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-268-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-268-go-tab" data-language="go">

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

    object := newWAPIObject("grid:dns", []string{"add_client_ip_mac_options", "allow_bulkhost_ddns", "allow_gss_tsig_zone_updates", "allow_query"}, nil)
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
<div id="tabs-268-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-268-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/grid:dns", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "add_client_ip_mac_options,allow_bulkhost_ddns,allow_gss_tsig_zone_updates,allow_query"), ("_max_results", "25")])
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
<button id="tabs-269-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-269-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-269-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-269-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-269-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-269-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-269-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-269-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-269-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-269-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-269-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-269-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-269-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-269-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "add_client_ip_mac_options": true,   "allow_bulkhost_ddns": "<allow_bulkhost_ddns>" }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-269-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-269-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "add_client_ip_mac_options": true,   "allow_bulkhost_ddns": "<allow_bulkhost_ddns>" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-269-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-269-python-tab" data-language="python">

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
  "allow_bulkhost_ddns": "<allow_bulkhost_ddns>"
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-269-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-269-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "add_client_ip_mac_options": true,
  "allow_bulkhost_ddns": "<allow_bulkhost_ddns>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-269-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-269-go-tab" data-language="go">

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
  "allow_bulkhost_ddns": "<allow_bulkhost_ddns>"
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
<div id="tabs-269-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-269-rust-tab" data-language="rust">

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
  "allow_bulkhost_ddns": "<allow_bulkhost_ddns>"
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
    "_ref": "grid:dns/<object-reference>",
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
<tr class="row-odd"><td><p>allow_bulkhost_ddns</p></td>
<td><p>String</p></td>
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
<tr class="row-even"><td><p>allow_recursive_query</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>allow_transfer</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>allow_update</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>anonymize_response_logging</p></td>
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
<tr class="row-even"><td><p>bind_check_names_policy</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>bind_hostname_directive</p></td>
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
<tr class="row-even"><td><p>bulk_host_name_templates</p></td>
<td><p>[obj]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>capture_dns_queries_on_all_domains</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>check_names_for_ddns_and_zone_transfer</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>client_subnet_domains</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>client_subnet_ipv4_prefix_length</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>client_subnet_ipv6_prefix_length</p></td>
<td><p>Unsigned int</p></td>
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
<tr class="row-odd"><td><p>ddns_force_creation_timestamp_update</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ddns_principal_group</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ddns_principal_tracking</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ddns_restrict_patterns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ddns_restrict_patterns_list</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ddns_restrict_protected</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ddns_restrict_secure</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ddns_restrict_static</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>default_bulk_host_name_template</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>default_ttl</p></td>
<td><p>Unsigned int</p></td>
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
<tr class="row-odd"><td><p>dns_cache_acceleration_ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns_health_check_anycast_control</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns_health_check_domain_list</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns_health_check_interval</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns_health_check_recursion_flag</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns_health_check_retries</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns_health_check_timeout</p></td>
<td><p>Unsigned int</p></td>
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
<tr class="row-odd"><td><p>dnssec_blacklist_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dnssec_dns64_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dnssec_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dnssec_expired_signatures_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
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
<tr class="row-even"><td><p>dtc_dnssec_mode</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dtc_edns_prefer_client_subnet</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dtc_scheduled_backup</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dtc_topology_ea_list</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>edns_udp_size</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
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
<tr class="row-even"><td><p>enable_client_subnet_forwarding</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_client_subnet_recursive</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_delete_associated_ptr</p></td>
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
<tr class="row-even"><td><p>enable_dns_health_check</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_dnstap_queries</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_dnstap_responses</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_dnstap_violations_tls</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_excluded_domain_names</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_fixed_rrset_order_fqdns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_ftc</p></td>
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
<tr class="row-even"><td><p>enable_host_rrset_order</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_hsm_signing</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_notify_source_port</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_query_rewrite</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_query_source_port</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>excluded_domain_names</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>expire_after</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>file_transfer_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>filter_aaaa</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>filter_aaaa_list</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>fixed_rrset_order_fqdns</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>forward_only</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>forward_updates</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>forwarders</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ftc_expired_record_timeout</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ftc_expired_record_ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>gen_eadb_from_hosts</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>gen_eadb_from_network_containers</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>gen_eadb_from_networks</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>gen_eadb_from_ranges</p></td>
<td><p>Bool</p></td>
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
<tr class="row-odd"><td><p>last_queried_acl</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>logging_categories</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>max_cache_ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>max_cached_lifetime</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>max_ncache_ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>max_udp_size</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>member_secondary_notify</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>negative_ttl</p></td>
<td><p>Unsigned int</p></td>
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
<tr class="row-odd"><td><p>nsgroup_default</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>nsgroups</p></td>
<td><p>[String]</p></td>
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
<tr class="row-odd"><td><p>preserve_host_rrset_order_on_secondaries</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>protocol_record_name_policies</p></td>
<td><p>[obj]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>query_rewrite_domain_names</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>query_rewrite_prefix</p></td>
<td><p>String</p></td>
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
<tr class="row-even"><td><p>recursive_query_list</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>refresh_timer</p></td>
<td><p>Unsigned int</p></td>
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
<tr class="row-even"><td><p>restart_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>retry_timer</p></td>
<td><p>Unsigned int</p></td>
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
<tr class="row-even"><td><p>scavenging_settings</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>serial_query_rate</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>server_id_directive</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>sortlist</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>store_locally</p></td>
<td><p>Bool</p></td>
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
<tr class="row-even"><td><p>transfer_excluded_servers</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>transfer_format</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>transfers_in</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>transfers_out</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>transfers_per_ns</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>zone_deletion_double_confirm</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
