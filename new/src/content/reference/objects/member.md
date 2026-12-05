---
layout: "layouts/object.njk"
title: "member : Member object."
objectName: "member"
objectTitle: "Member object"
description: "This object represents the Infoblox Grid Member. Support for the Liquid Crystal Display (LCD) fields lcd_input and use_lcd_input has been deprecated from NIOS 9.0.4 onwards."
sourcePath: "objects/member.html"
permalink: "/reference/objects/member/index.html"
---

<span id="module-member"></span><span id="member-member-object"></span>

## Object reference

<p>References to member are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of a member object reference has the following
components:</p>
<blockquote><ul>
<li><p>The member host name.</p></li>
</ul>
</blockquote>
<p>Example: member/ZG5zLm5ldHdvcmtfdmlldyQxMTk:member.com</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/member` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/member` | Create operation against the object collection. Request body contains writable fields. |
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

## Required fields for create

- `host_name`
- `ipv6_setting`
- `vip_setting`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`active_position`](#field-active-position) | String. | Optional/conditional | Yes | No | No |
| [`additional_ip_list`](#field-additional-ip-list) | An <a href="/reference/structs/#struct-interface">IPv6/IPv4 interfaces settings</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`automated_traffic_capture_setting`](#field-automated-traffic-capture-setting) | An <a href="/reference/structs/#struct-setting-automatedtrafficcapture">Automated Traffic Capture</a> struct. | Optional/conditional | Yes | Yes | No |
| [`bgp_as`](#field-bgp-as) | A <a href="/reference/structs/#struct-bgpas">BGP (Border Gateway Protocol) Autonomous System (AS)</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`comment`](#field-comment) | String. | Optional/conditional | Yes | Yes | Yes |
| [`config_addr_type`](#field-config-addr-type) | String. Valid values are: BOTH IPV4 IPV6 | Optional/conditional | Yes | Yes | Yes |
| [`csp_access_key`](#field-csp-access-key) | String array. | Optional/conditional | Yes | Yes | No |
| [`csp_member_setting`](#field-csp-member-setting) | A <a href="/reference/structs/#struct-member-cspmembersetting">CSP Member setting</a> struct. | Optional/conditional | Yes | Yes | No |
| [`dns_resolver_setting`](#field-dns-resolver-setting) | A <a href="/reference/structs/#struct-setting-dnsresolver">DNS resolver Setting</a> struct. | Optional/conditional | Yes | Yes | No |
| [`dscp`](#field-dscp) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`email_setting`](#field-email-setting) | A <a href="/reference/structs/#struct-setting-email">The email settings for the Grid member</a> struct. | Optional/conditional | Yes | Yes | No |
| [`enable_ha`](#field-enable-ha) | Bool. | Optional/conditional | Yes | Yes | Yes |
| [`enable_lom`](#field-enable-lom) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_member_redirect`](#field-enable-member-redirect) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_ro_api_access`](#field-enable-ro-api-access) | Bool. | Optional/conditional | Yes | No | Yes |
| [`extattrs`](#field-extattrs) | Extensible attributes. This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. | Optional/conditional | Yes | Yes | Yes |
| [`external_syslog_backup_servers`](#field-external-syslog-backup-servers) | An <a href="/reference/structs/#struct-extsyslogbackupserver">External syslog backup server</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`external_syslog_server_enable`](#field-external-syslog-server-enable) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ha_cloud_platform`](#field-ha-cloud-platform) | String. Valid values are: AWS AZURE GCP | Optional/conditional | Yes | Yes | No |
| [`ha_on_cloud`](#field-ha-on-cloud) | Bool. | Optional/conditional | Yes | Yes | No |
| [`host_name`](#field-host-name) | String. Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`ipv6_setting`](#field-ipv6-setting) | An <a href="/reference/structs/#struct-ipv6setting">IPv6 Settings</a> struct. | Required | Yes | Yes | No |
| [`ipv6_static_routes`](#field-ipv6-static-routes) | An <a href="/reference/structs/#struct-ipv6networksetting">IPv6 Network Settings</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`is_dscp_capable`](#field-is-dscp-capable) | Bool. | Optional/conditional | Yes | No | No |
| [`lan2_enabled`](#field-lan2-enabled) | Bool. | Optional/conditional | Yes | Yes | No |
| [`lan2_port_setting`](#field-lan2-port-setting) | A <a href="/reference/structs/#struct-lan2portsetting">LAN2 Port Setting</a> struct. | Optional/conditional | Yes | Yes | No |
| [`lom_network_config`](#field-lom-network-config) | A <a href="/reference/structs/#struct-lomnetworkconfig">The LOM network configuration structure</a> struct array. The array supports a maximum of 2 element(s). | Optional/conditional | Yes | Yes | No |
| [`lom_users`](#field-lom-users) | A <a href="/reference/structs/#struct-lomuser">The Lights Out Management (LOM) user</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`master_candidate`](#field-master-candidate) | Bool. | Optional/conditional | Yes | Yes | Yes |
| [`member_service_communication`](#field-member-service-communication) | A <a href="/reference/structs/#struct-memberservicecommunication">Member Service Communication</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`mgmt_port_setting`](#field-mgmt-port-setting) | A <a href="/reference/structs/#struct-mgmtportsetting">MGMT Port Setting</a> struct. | Optional/conditional | Yes | Yes | No |
| [`mmdb_ea_build_time`](#field-mmdb-ea-build-time) | Timestamp. | Optional/conditional | Yes | No | No |
| [`mmdb_geoip_build_time`](#field-mmdb-geoip-build-time) | Timestamp. | Optional/conditional | Yes | No | No |
| [`nat_setting`](#field-nat-setting) | A <a href="/reference/structs/#struct-natsetting">NAT Settings</a> struct. | Optional/conditional | Yes | Yes | No |
| [`node_info`](#field-node-info) | A <a href="/reference/structs/#struct-nodeinfo">Node Info</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`ntp_setting`](#field-ntp-setting) | A <a href="/reference/structs/#struct-member-ntp">The member Network Time Protocol (NTP) settings structure</a> struct. | Optional/conditional | Yes | Yes | No |
| [`ospf_list`](#field-ospf-list) | An <a href="/reference/structs/#struct-ospf">OSPF Settings</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`passive_ha_arp_enabled`](#field-passive-ha-arp-enabled) | Bool. | Optional/conditional | Yes | Yes | No |
| [`platform`](#field-platform) | String. Valid values are: CISCO IBVM INFOBLOX RIVERBED VNIOS | Optional/conditional | Yes | Yes | Yes |
| [`pre_provisioning`](#field-pre-provisioning) | A <a href="/reference/structs/#struct-preprovision">Pre-provisioning Settings</a> struct. | Optional/conditional | Yes | Yes | No |
| [`preserve_if_owns_delegation`](#field-preserve-if-owns-delegation) | Bool. | Optional/conditional | Yes | Yes | Yes |
| [`remote_console_access_enable`](#field-remote-console-access-enable) | Bool. | Optional/conditional | Yes | Yes | No |
| [`router_id`](#field-router-id) | Unsigned integer. | Optional/conditional | Yes | Yes | Yes |
| [`service_status`](#field-service-status) | A <a href="/reference/structs/#struct-memberservicestatus">Member Service Status</a> struct array. | Optional/conditional | Yes | No | No |
| [`service_type_configuration`](#field-service-type-configuration) | String. Valid values are: ALL_V4 ALL_V6 CUSTOM | Optional/conditional | Yes | Yes | Yes |
| [`snmp_setting`](#field-snmp-setting) | A <a href="/reference/structs/#struct-setting-snmp">SNMP setting</a> struct. | Optional/conditional | Yes | Yes | No |
| [`static_routes`](#field-static-routes) | A <a href="/reference/structs/#struct-setting-network">Network settings</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`support_access_enable`](#field-support-access-enable) | Bool. | Optional/conditional | Yes | Yes | No |
| [`support_access_info`](#field-support-access-info) | String. | Optional/conditional | Yes | No | No |
| [`syslog_proxy_setting`](#field-syslog-proxy-setting) | A <a href="/reference/structs/#struct-setting-syslogproxy">Syslog proxy settings</a> struct. | Optional/conditional | Yes | Yes | No |
| [`syslog_servers`](#field-syslog-servers) | A <a href="/reference/structs/#struct-syslogserver">Syslog server</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`syslog_size`](#field-syslog-size) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`threshold_traps`](#field-threshold-traps) | A <a href="/reference/structs/#struct-thresholdtrap">The Grid SNMP threshold trap structure</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`time_zone`](#field-time-zone) | String. | Optional/conditional | Yes | Yes | No |
| [`traffic_capture_auth_dns_setting`](#field-traffic-capture-auth-dns-setting) | A <a href="/reference/structs/#struct-setting-triggeruthdnslatency">Member level settings for traffic based on authoritative DNS</a> struct. | Optional/conditional | Yes | Yes | No |
| [`traffic_capture_chr_setting`](#field-traffic-capture-chr-setting) | A <a href="/reference/structs/#struct-setting-trafficcapturechr">Grid level Traffic capture chr setting</a> struct. | Optional/conditional | Yes | Yes | No |
| [`traffic_capture_qps_setting`](#field-traffic-capture-qps-setting) | A <a href="/reference/structs/#struct-setting-trafficcaptureqps">Grid level traffic capture QPS setting</a> struct. | Optional/conditional | Yes | Yes | No |
| [`traffic_capture_rec_dns_setting`](#field-traffic-capture-rec-dns-setting) | A <a href="/reference/structs/#struct-setting-triggerrecdnslatency">Grid level settings for traffic capture based on recursive</a> struct. | Optional/conditional | Yes | Yes | No |
| [`traffic_capture_rec_queries_setting`](#field-traffic-capture-rec-queries-setting) | A <a href="/reference/structs/#struct-setting-triggerrecqueries">Grid level settings for traffic capture based on recursive</a> struct. | Optional/conditional | Yes | Yes | No |
| [`trap_notifications`](#field-trap-notifications) | A <a href="/reference/structs/#struct-trapnotification">The Grid SNMP trap notification structure</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`upgrade_group`](#field-upgrade-group) | String. | Optional/conditional | Yes | Yes | No |
| [`use_automated_traffic_capture`](#field-use-automated-traffic-capture) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_dns_resolver_setting`](#field-use-dns-resolver-setting) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_dscp`](#field-use-dscp) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_email_setting`](#field-use-email-setting) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_enable_lom`](#field-use-enable-lom) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_enable_member_redirect`](#field-use-enable-member-redirect) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_external_syslog_backup_servers`](#field-use-external-syslog-backup-servers) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_remote_console_access_enable`](#field-use-remote-console-access-enable) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_snmp_setting`](#field-use-snmp-setting) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_support_access_enable`](#field-use-support-access-enable) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_syslog_proxy_setting`](#field-use-syslog-proxy-setting) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_threshold_traps`](#field-use-threshold-traps) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_time_zone`](#field-use-time-zone) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_traffic_capture_auth_dns`](#field-use-traffic-capture-auth-dns) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_traffic_capture_chr`](#field-use-traffic-capture-chr) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_traffic_capture_qps`](#field-use-traffic-capture-qps) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_traffic_capture_rec_dns`](#field-use-traffic-capture-rec-dns) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_traffic_capture_rec_queries`](#field-use-traffic-capture-rec-queries) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_trap_notifications`](#field-use-trap-notifications) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_v4_vrrp`](#field-use-v4-vrrp) | Bool. | Optional/conditional | Yes | Yes | No |
| [`vip_setting`](#field-vip-setting) | A <a href="/reference/structs/#struct-setting-network">Network settings</a> struct. | Required | Yes | Yes | No |
| [`vpn_mtu`](#field-vpn-mtu) | Unsigned integer. | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-active-position">
<span id="active-position"></span><span id="member-active-position"></span><span id="member.active_position"></span>

<h3 id="field-active-position"><code>active_position</code></h3>

<p>The active server of a Grid member.</p>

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

<p>The active_position cannot be updated.</p>
<p>active_position cannot be written.</p></div>

#### active_position examples

<div class="field-examples" data-field-example="field-active-position">

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "active_position": "<active_position>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-additional-ip-list">
<span id="additional-ip-list"></span><span id="member-additional-ip-list"></span><span id="member.additional_ip_list"></span>

<h3 id="field-additional-ip-list"><code>additional_ip_list</code></h3>

<p>The additional IP list of a Grid member.
This list contains additional interface information that can be used
at the member level.</p>
<p>Note that interface structure(s) with interface type set
to ‘MGMT’ are not supported.</p>

| Attribute | Value |
|---|---|
| Type | An <a href="/reference/structs/#struct-interface">IPv6/IPv4 interfaces settings</a> struct array. |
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
  "_ref": "member/<object-reference>",
  "additional_ip_list": ["<additional_ip_list>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-automated-traffic-capture-setting">
<span id="automated-traffic-capture-setting"></span><span id="member-automated-traffic-capture-setting"></span><span id="member.automated_traffic_capture_setting"></span>

<h3 id="field-automated-traffic-capture-setting"><code>automated_traffic_capture_setting</code></h3>

<p>Member level settings for automated traffic capture.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>automated_traffic_capture_setting is associated with the field <a href="/reference/objects/member/#member-use-automated-traffic-capture">use_automated_traffic_capture</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### automated_traffic_capture_setting examples

<div class="field-examples" data-field-example="field-automated-traffic-capture-setting">

Request body example:

```json
{
  "automated_traffic_capture_setting": {"value":"<automated_traffic_capture_setting>"}
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "automated_traffic_capture_setting": {"value":"<automated_traffic_capture_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-bgp-as">
<span id="bgp-as"></span><span id="member-bgp-as"></span><span id="member.bgp_as"></span>

<h3 id="field-bgp-as"><code>bgp_as</code></h3>

<p>The BGP configuration for anycast for a Grid member.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-bgpas">BGP (Border Gateway Protocol) Autonomous System (AS)</a> struct array. |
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



#### bgp_as examples

<div class="field-examples" data-field-example="field-bgp-as">

Request body example:

```json
{
  "bgp_as": ["<bgp_as>"]
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "bgp_as": ["<bgp_as>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="member-comment"></span><span id="member.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>A descriptive comment of the Grid member.</p>

| Attribute | Value |
|---|---|
| Type | String. |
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
GET https://<host>/wapi/v2.13.7/member?comment=%3Ccomment%3E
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
  "_ref": "member/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-config-addr-type">
<span id="config-addr-type"></span><span id="member-config-addr-type"></span><span id="member.config_addr_type"></span>

<h3 id="field-config-addr-type"><code>config_addr_type</code></h3>

<p>Address configuration type.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: BOTH IPV4 IPV6 |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | IPV4 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>IPV4</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The config_addr_type is part of the base object.</p></div>

#### config_addr_type examples

<div class="field-examples" data-field-example="field-config-addr-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/member?config_addr_type=%3Cconfig_addr_type%3E
```

Request body example:

```json
{
  "config_addr_type": "<config_addr_type>"
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "config_addr_type": "<config_addr_type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-csp-access-key">
<span id="csp-access-key"></span><span id="member-csp-access-key"></span><span id="member.csp_access_key"></span>

<h3 id="field-csp-access-key"><code>csp_access_key</code></h3>

<p>CSP portal on-prem host access key</p>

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



#### csp_access_key examples

<div class="field-examples" data-field-example="field-csp-access-key">

Request body example:

```json
{
  "csp_access_key": ["<csp_access_key>"]
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "csp_access_key": ["<csp_access_key>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-csp-member-setting">
<span id="csp-member-setting"></span><span id="member-csp-member-setting"></span><span id="member.csp_member_setting"></span>

<h3 id="field-csp-member-setting"><code>csp_member_setting</code></h3>

<p>csp setting at member level. Test Setting will be performed for any change under CSP_member_setting.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-member-cspmembersetting">CSP Member setting</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>{}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### csp_member_setting examples

<div class="field-examples" data-field-example="field-csp-member-setting">

Request body example:

```json
{
  "csp_member_setting": {"value":"<csp_member_setting>"}
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "csp_member_setting": {"value":"<csp_member_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-resolver-setting">
<span id="dns-resolver-setting"></span><span id="member-dns-resolver-setting"></span><span id="member.dns_resolver_setting"></span>

<h3 id="field-dns-resolver-setting"><code>dns_resolver_setting</code></h3>

<p>DNS resolver setting for member.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-setting-dnsresolver">DNS resolver Setting</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | See the dns resolver setting struct for default values |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>See the dns resolver setting struct for default values</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>dns_resolver_setting is associated with the field <a href="/reference/objects/member/#member-use-dns-resolver-setting">use_dns_resolver_setting</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### dns_resolver_setting examples

<div class="field-examples" data-field-example="field-dns-resolver-setting">

Request body example:

```json
{
  "dns_resolver_setting": {"value":"<dns_resolver_setting>"}
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "dns_resolver_setting": {"value":"<dns_resolver_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dscp">
<span id="dscp"></span><span id="member-dscp"></span><span id="member.dscp"></span>

<h3 id="field-dscp"><code>dscp</code></h3>

<p>The DSCP (Differentiated Services Code Point) value.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>dscp is associated with the field <a href="/reference/objects/member/#member-use-dscp">use_dscp</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### dscp examples

<div class="field-examples" data-field-example="field-dscp">

Request body example:

```json
{
  "dscp": 10
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "dscp": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-email-setting">
<span id="email-setting"></span><span id="member-email-setting"></span><span id="member.email_setting"></span>

<h3 id="field-email-setting"><code>email_setting</code></h3>

<p>The email setting for member.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>email_setting is associated with the field <a href="/reference/objects/member/#member-use-email-setting">use_email_setting</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### email_setting examples

<div class="field-examples" data-field-example="field-email-setting">

Request body example:

```json
{
  "email_setting": {"value":"<email_setting>"}
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "email_setting": {"value":"<email_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-ha">
<span id="enable-ha"></span><span id="member-enable-ha"></span><span id="member.enable_ha"></span>

<h3 id="field-enable-ha"><code>enable_ha</code></h3>

<p>If set to True, the member has two physical nodes (HA pair).</p>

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



#### enable_ha examples

<div class="field-examples" data-field-example="field-enable-ha">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/member?enable_ha=%3Cenable_ha%3E
```

Request body example:

```json
{
  "enable_ha": true
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "enable_ha": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-lom">
<span id="enable-lom"></span><span id="member-enable-lom"></span><span id="member.enable_lom"></span>

<h3 id="field-enable-lom"><code>enable_lom</code></h3>

<p>Determines if the LOM functionality is enabled or not.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>enable_lom is associated with the field <a href="/reference/objects/member/#member-use-enable-lom">use_enable_lom</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### enable_lom examples

<div class="field-examples" data-field-example="field-enable-lom">

Request body example:

```json
{
  "enable_lom": true
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "enable_lom": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-member-redirect">
<span id="enable-member-redirect"></span><span id="member-enable-member-redirect"></span><span id="member.enable_member_redirect"></span>

<h3 id="field-enable-member-redirect"><code>enable_member_redirect</code></h3>

<p>Determines if the member will redirect GUI connections to the
Grid Master or not.</p>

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

<p>enable_member_redirect is associated with the field <a href="/reference/objects/member/#member-use-enable-member-redirect">use_enable_member_redirect</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### enable_member_redirect examples

<div class="field-examples" data-field-example="field-enable-member-redirect">

Request body example:

```json
{
  "enable_member_redirect": true
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "enable_member_redirect": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-ro-api-access">
<span id="enable-ro-api-access"></span><span id="member-enable-ro-api-access"></span><span id="member.enable_ro_api_access"></span>

<h3 id="field-enable-ro-api-access"><code>enable_ro_api_access</code></h3>

<p>If set to True and the member object is a Grid Master Candidate,
then read-only API access is enabled.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | No |
| Searchable | Yes |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### enable_ro_api_access examples

<div class="field-examples" data-field-example="field-enable-ro-api-access">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/member?enable_ro_api_access=%3Cenable_ro_api_access%3E
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "enable_ro_api_access": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-extattrs">
<span id="extattrs"></span><span id="member-extattrs"></span><span id="member.extattrs"></span>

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
GET https://<host>/wapi/v2.13.7/member?extattrs=%3Cextattrs%3E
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
  "_ref": "member/<object-reference>",
  "extattrs": {"<attribute-name>": {"value": "<value>"}}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-external-syslog-backup-servers">
<span id="external-syslog-backup-servers"></span><span id="member-external-syslog-backup-servers"></span><span id="member.external_syslog_backup_servers"></span>

<h3 id="field-external-syslog-backup-servers"><code>external_syslog_backup_servers</code></h3>

<p>The list of external syslog backup servers.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>external_syslog_backup_servers is associated with the field <a href="/reference/objects/member/#member-use-external-syslog-backup-servers">use_external_syslog_backup_servers</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### external_syslog_backup_servers examples

<div class="field-examples" data-field-example="field-external-syslog-backup-servers">

Request body example:

```json
{
  "external_syslog_backup_servers": ["<external_syslog_backup_servers>"]
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "external_syslog_backup_servers": ["<external_syslog_backup_servers>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-external-syslog-server-enable">
<span id="external-syslog-server-enable"></span><span id="member-external-syslog-server-enable"></span><span id="member.external_syslog_server_enable"></span>

<h3 id="field-external-syslog-server-enable"><code>external_syslog_server_enable</code></h3>

<p>Determines if external syslog servers should be enabled.</p>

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

<p>external_syslog_server_enable is associated with the field <a href="/reference/objects/member/#member-use-syslog-proxy-setting">use_syslog_proxy_setting</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### external_syslog_server_enable examples

<div class="field-examples" data-field-example="field-external-syslog-server-enable">

Request body example:

```json
{
  "external_syslog_server_enable": true
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "external_syslog_server_enable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ha-cloud-platform">
<span id="ha-cloud-platform"></span><span id="member-ha-cloud-platform"></span><span id="member.ha_cloud_platform"></span>

<h3 id="field-ha-cloud-platform"><code>ha_cloud_platform</code></h3>

<p>Cloud platform for HA.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: AWS AZURE GCP |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ha_cloud_platform examples

<div class="field-examples" data-field-example="field-ha-cloud-platform">

Request body example:

```json
{
  "ha_cloud_platform": "<ha_cloud_platform>"
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "ha_cloud_platform": "<ha_cloud_platform>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ha-on-cloud">
<span id="ha-on-cloud"></span><span id="member-ha-on-cloud"></span><span id="member.ha_on_cloud"></span>

<h3 id="field-ha-on-cloud"><code>ha_on_cloud</code></h3>

<p>True: HA on cloud. False: HA not on cloud.</p>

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



#### ha_on_cloud examples

<div class="field-examples" data-field-example="field-ha-on-cloud">

Request body example:

```json
{
  "ha_on_cloud": true
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "ha_on_cloud": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-host-name">
<span id="host-name"></span><span id="member-host-name"></span><span id="member.host_name"></span>

<h3 id="field-host-name"><code>host_name</code></h3>

<p>The host name of the Grid member.</p>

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

<p>The host_name is part of the base object.</p></div>

#### host_name examples

<div class="field-examples" data-field-example="field-host-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/member?host_name=%3Chost_name%3E
```

Request body example:

```json
{
  "host_name": "<host_name>"
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "host_name": "<host_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-setting">
<span id="ipv6-setting"></span><span id="member-ipv6-setting"></span><span id="member.ipv6_setting"></span>

<h3 id="field-ipv6-setting"><code>ipv6_setting</code></h3>

<p>IPV6 setting for member.</p>

| Attribute | Value |
|---|---|
| Type | An <a href="/reference/structs/#struct-ipv6setting">IPv6 Settings</a> struct. |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>At least one of vip_setting and ipv6_setting is required.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ipv6_setting examples

<div class="field-examples" data-field-example="field-ipv6-setting">

Request body example:

```json
{
  "ipv6_setting": {"value":"<ipv6_setting>"}
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "ipv6_setting": {"value":"<ipv6_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-static-routes">
<span id="ipv6-static-routes"></span><span id="member-ipv6-static-routes"></span><span id="member.ipv6_static_routes"></span>

<h3 id="field-ipv6-static-routes"><code>ipv6_static_routes</code></h3>

<p>List of IPv6 static routes.</p>

| Attribute | Value |
|---|---|
| Type | An <a href="/reference/structs/#struct-ipv6networksetting">IPv6 Network Settings</a> struct array. |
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



#### ipv6_static_routes examples

<div class="field-examples" data-field-example="field-ipv6-static-routes">

Request body example:

```json
{
  "ipv6_static_routes": ["<ipv6_static_routes>"]
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "ipv6_static_routes": ["<ipv6_static_routes>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-is-dscp-capable">
<span id="is-dscp-capable"></span><span id="member-is-dscp-capable"></span><span id="member.is_dscp_capable"></span>

<h3 id="field-is-dscp-capable"><code>is_dscp_capable</code></h3>

<p>Determines if a Grid member supports DSCP
(Differentiated Services Code Point).</p>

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

<p>The is_dscp_capable cannot be updated.</p>
<p>is_dscp_capable cannot be written.</p></div>

#### is_dscp_capable examples

<div class="field-examples" data-field-example="field-is-dscp-capable">

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "is_dscp_capable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-lan2-enabled">
<span id="lan2-enabled"></span><span id="member-lan2-enabled"></span><span id="member.lan2_enabled"></span>

<h3 id="field-lan2-enabled"><code>lan2_enabled</code></h3>

<p>If this is set to “true”, the LAN2 port is enabled
as an independent port or as a port for failover purposes.</p>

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



#### lan2_enabled examples

<div class="field-examples" data-field-example="field-lan2-enabled">

Request body example:

```json
{
  "lan2_enabled": true
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "lan2_enabled": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-lan2-port-setting">
<span id="lan2-port-setting"></span><span id="member-lan2-port-setting"></span><span id="member.lan2_port_setting"></span>

<h3 id="field-lan2-port-setting"><code>lan2_port_setting</code></h3>

<p>Settings for the Grid member LAN2 port
if ‘lan2_enabled’ is set to “true”.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-lan2portsetting">LAN2 Port Setting</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### lan2_port_setting examples

<div class="field-examples" data-field-example="field-lan2-port-setting">

Request body example:

```json
{
  "lan2_port_setting": {"value":"<lan2_port_setting>"}
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "lan2_port_setting": {"value":"<lan2_port_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-lom-network-config">
<span id="lom-network-config"></span><span id="member-lom-network-config"></span><span id="member.lom_network_config"></span>

<h3 id="field-lom-network-config"><code>lom_network_config</code></h3>

<p>The Network configurations for LOM.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-lomnetworkconfig">The LOM network configuration structure</a> struct array. The array supports a maximum of 2 element(s). |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>[{&#39;is_lom_capable&#39;: False}, {&#39;is_lom_capable&#39;: False}]
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### lom_network_config examples

<div class="field-examples" data-field-example="field-lom-network-config">

Request body example:

```json
{
  "lom_network_config": ["<lom_network_config>"]
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "lom_network_config": ["<lom_network_config>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-lom-users">
<span id="lom-users"></span><span id="member-lom-users"></span><span id="member.lom_users"></span>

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

Request body example:

```json
{
  "lom_users": ["<lom_users>"]
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "lom_users": ["<lom_users>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-master-candidate">
<span id="master-candidate"></span><span id="member-master-candidate"></span><span id="member.master_candidate"></span>

<h3 id="field-master-candidate"><code>master_candidate</code></h3>

<p>Determines if a Grid member is a Grid Master Candidate or not.
This flag enables the Grid member to assume the role of the
Grid Master as a disaster recovery measure.</p>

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



#### master_candidate examples

<div class="field-examples" data-field-example="field-master-candidate">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/member?master_candidate=%3Cmaster_candidate%3E
```

Request body example:

```json
{
  "master_candidate": true
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "master_candidate": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-member-service-communication">
<span id="member-service-communication"></span><span id="member-member-service-communication"></span><span id="member.member_service_communication"></span>

<h3 id="field-member-service-communication"><code>member_service_communication</code></h3>

<p>Configure communication type for various services.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-memberservicecommunication">Member Service Communication</a> struct array. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### member_service_communication examples

<div class="field-examples" data-field-example="field-member-service-communication">

Request body example:

```json
{
  "member_service_communication": ["<member_service_communication>"]
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "member_service_communication": ["<member_service_communication>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-mgmt-port-setting">
<span id="mgmt-port-setting"></span><span id="member-mgmt-port-setting"></span><span id="member.mgmt_port_setting"></span>

<h3 id="field-mgmt-port-setting"><code>mgmt_port_setting</code></h3>

<p>Settings for the member MGMT port.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-mgmtportsetting">MGMT Port Setting</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### mgmt_port_setting examples

<div class="field-examples" data-field-example="field-mgmt-port-setting">

Request body example:

```json
{
  "mgmt_port_setting": {"value":"<mgmt_port_setting>"}
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "mgmt_port_setting": {"value":"<mgmt_port_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-mmdb-ea-build-time">
<span id="mmdb-ea-build-time"></span><span id="member-mmdb-ea-build-time"></span><span id="member.mmdb_ea_build_time"></span>

<h3 id="field-mmdb-ea-build-time"><code>mmdb_ea_build_time</code></h3>

<p>Extensible attributes Topology database build time.</p>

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

<p>The mmdb_ea_build_time cannot be updated.</p>
<p>mmdb_ea_build_time cannot be written.</p></div>

#### mmdb_ea_build_time examples

<div class="field-examples" data-field-example="field-mmdb-ea-build-time">

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "mmdb_ea_build_time": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-mmdb-geoip-build-time">
<span id="mmdb-geoip-build-time"></span><span id="member-mmdb-geoip-build-time"></span><span id="member.mmdb_geoip_build_time"></span>

<h3 id="field-mmdb-geoip-build-time"><code>mmdb_geoip_build_time</code></h3>

<p>GeoIP Topology database build time.</p>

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

<p>The mmdb_geoip_build_time cannot be updated.</p>
<p>mmdb_geoip_build_time cannot be written.</p></div>

#### mmdb_geoip_build_time examples

<div class="field-examples" data-field-example="field-mmdb-geoip-build-time">

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "mmdb_geoip_build_time": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-nat-setting">
<span id="nat-setting"></span><span id="member-nat-setting"></span><span id="member.nat_setting"></span>

<h3 id="field-nat-setting"><code>nat_setting</code></h3>

<p>NAT settings for the member.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-natsetting">NAT Settings</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### nat_setting examples

<div class="field-examples" data-field-example="field-nat-setting">

Request body example:

```json
{
  "nat_setting": {"value":"<nat_setting>"}
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "nat_setting": {"value":"<nat_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-node-info">
<span id="node-info"></span><span id="member-node-info"></span><span id="member.node_info"></span>

<h3 id="field-node-info"><code>node_info</code></h3>

<p>The node information list with detailed status
report on the operations of the Grid Member,
mgmt_port_setting must be enabled when configuring
the MGMT Port using the node_info field.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-nodeinfo">Node Info</a> struct array. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>[{}]
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### node_info examples

<div class="field-examples" data-field-example="field-node-info">

Request body example:

```json
{
  "node_info": ["<node_info>"]
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "node_info": ["<node_info>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ntp-setting">
<span id="ntp-setting"></span><span id="member-ntp-setting"></span><span id="member.ntp_setting"></span>

<h3 id="field-ntp-setting"><code>ntp_setting</code></h3>

<p>The member Network Time Protocol (NTP) settings.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-member-ntp">The member Network Time Protocol (NTP) settings structure</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;enable_external_ntp_servers&#39;: False,
&#39;enable_ntp&#39;: False,
&#39;exclude_grid_master_ntp_server&#39;: False,
&#39;local_ntp_stratum:&#39;: 15,
&#39;ntp_acl&#39;: {&#39;ac_list&#39;: [], &#39;acl_type&#39;: &#39;NONE&#39;, &#39;service&#39;: &#39;TIME&#39;},
&#39;ntp_keys&#39;: [],
&#39;ntp_kod&#39;: False,
&#39;ntp_servers&#39;: [],
&#39;use_default_stratum:&#39;: True,
&#39;use_local_ntp_stratum&#39;: False,
&#39;use_ntp_acl&#39;: False,
&#39;use_ntp_keys&#39;: False,
&#39;use_ntp_kod&#39;: False,
&#39;use_ntp_servers&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ntp_setting examples

<div class="field-examples" data-field-example="field-ntp-setting">

Request body example:

```json
{
  "ntp_setting": {"value":"<ntp_setting>"}
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "ntp_setting": {"value":"<ntp_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ospf-list">
<span id="ospf-list"></span><span id="member-ospf-list"></span><span id="member.ospf_list"></span>

<h3 id="field-ospf-list"><code>ospf_list</code></h3>

<p>The OSPF area configuration (for anycast)
list for a Grid member.</p>

| Attribute | Value |
|---|---|
| Type | An <a href="/reference/structs/#struct-ospf">OSPF Settings</a> struct array. |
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



#### ospf_list examples

<div class="field-examples" data-field-example="field-ospf-list">

Request body example:

```json
{
  "ospf_list": ["<ospf_list>"]
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "ospf_list": ["<ospf_list>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-passive-ha-arp-enabled">
<span id="passive-ha-arp-enabled"></span><span id="member-passive-ha-arp-enabled"></span><span id="member.passive_ha_arp_enabled"></span>

<h3 id="field-passive-ha-arp-enabled"><code>passive_ha_arp_enabled</code></h3>

<p>The ARP protocol setting on the passive node of an HA pair.
If you do not specify a value, the default value is “false”.
You can only set this value to “true” if the member is an
HA pair.</p>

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



#### passive_ha_arp_enabled examples

<div class="field-examples" data-field-example="field-passive-ha-arp-enabled">

Request body example:

```json
{
  "passive_ha_arp_enabled": true
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "passive_ha_arp_enabled": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-platform">
<span id="platform"></span><span id="member-platform"></span><span id="member.platform"></span>

<h3 id="field-platform"><code>platform</code></h3>

<p>Hardware Platform.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: CISCO IBVM INFOBLOX RIVERBED VNIOS |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | INFOBLOX |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>INFOBLOX</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The platform is part of the base object.</p></div>

#### platform examples

<div class="field-examples" data-field-example="field-platform">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/member?platform=%3Cplatform%3E
```

Request body example:

```json
{
  "platform": "<platform>"
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "platform": "<platform>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-pre-provisioning">
<span id="pre-provisioning"></span><span id="member-pre-provisioning"></span><span id="member.pre_provisioning"></span>

<h3 id="field-pre-provisioning"><code>pre_provisioning</code></h3>

<p>Pre-provisioning information.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-preprovision">Pre-provisioning Settings</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### pre_provisioning examples

<div class="field-examples" data-field-example="field-pre-provisioning">

Request body example:

```json
{
  "pre_provisioning": {"value":"<pre_provisioning>"}
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "pre_provisioning": {"value":"<pre_provisioning>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-preserve-if-owns-delegation">
<span id="preserve-if-owns-delegation"></span><span id="member-preserve-if-owns-delegation"></span><span id="member.preserve_if_owns_delegation"></span>

<h3 id="field-preserve-if-owns-delegation"><code>preserve_if_owns_delegation</code></h3>

<p>Set this flag to “true” to prevent the deletion of
the member if any delegated object remains attached to it.</p>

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



#### preserve_if_owns_delegation examples

<div class="field-examples" data-field-example="field-preserve-if-owns-delegation">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/member?preserve_if_owns_delegation=%3Cpreserve_if_owns_delegation%3E
```

Request body example:

```json
{
  "preserve_if_owns_delegation": true
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "preserve_if_owns_delegation": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-remote-console-access-enable">
<span id="remote-console-access-enable"></span><span id="member-remote-console-access-enable"></span><span id="member.remote_console_access_enable"></span>

<h3 id="field-remote-console-access-enable"><code>remote_console_access_enable</code></h3>

<p>If set to True, superuser admins can access the Infoblox CLI from a
remote location using an SSH (Secure Shell) v2 client.</p>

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

<p>remote_console_access_enable is associated with the field <a href="/reference/objects/member/#member-use-remote-console-access-enable">use_remote_console_access_enable</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### remote_console_access_enable examples

<div class="field-examples" data-field-example="field-remote-console-access-enable">

Request body example:

```json
{
  "remote_console_access_enable": true
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "remote_console_access_enable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-router-id">
<span id="router-id"></span><span id="member-router-id"></span><span id="member.router_id"></span>

<h3 id="field-router-id"><code>router_id</code></h3>

<p>Virutal router identifier. Provide this ID if “ha_enabled”
is set to “true”. This is a unique VRID number (from 1 to 255)
for the local subnet.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### router_id examples

<div class="field-examples" data-field-example="field-router-id">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/member?router_id=%3Crouter_id%3E
```

Request body example:

```json
{
  "router_id": 10
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "router_id": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-service-status">
<span id="service-status"></span><span id="member-service-status"></span><span id="member.service_status"></span>

<h3 id="field-service-status"><code>service_status</code></h3>

<p>The service status list of a grid member.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-memberservicestatus">Member Service Status</a> struct array. |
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
  "_ref": "member/<object-reference>",
  "service_status": ["<service_status>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-service-type-configuration">
<span id="service-type-configuration"></span><span id="member-service-type-configuration"></span><span id="member.service_type_configuration"></span>

<h3 id="field-service-type-configuration"><code>service_type_configuration</code></h3>

<p>Configure all services to the given type.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: ALL_V4 ALL_V6 CUSTOM |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | ALL_V4 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>ALL_V4</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The service_type_configuration is part of the base object.</p></div>

#### service_type_configuration examples

<div class="field-examples" data-field-example="field-service-type-configuration">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/member?service_type_configuration=%3Cservice_type_configuration%3E
```

Request body example:

```json
{
  "service_type_configuration": "<service_type_configuration>"
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "service_type_configuration": "<service_type_configuration>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-snmp-setting">
<span id="snmp-setting"></span><span id="member-snmp-setting"></span><span id="member.snmp_setting"></span>

<h3 id="field-snmp-setting"><code>snmp_setting</code></h3>

<p>The Grid Member SNMP settings.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-setting-snmp">SNMP setting</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | See the SNMP settings struct for default values |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>See the SNMP settings struct for default values</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>snmp_setting is associated with the field <a href="/reference/objects/member/#member-use-snmp-setting">use_snmp_setting</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### snmp_setting examples

<div class="field-examples" data-field-example="field-snmp-setting">

Request body example:

```json
{
  "snmp_setting": {"value":"<snmp_setting>"}
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "snmp_setting": {"value":"<snmp_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-static-routes">
<span id="static-routes"></span><span id="member-static-routes"></span><span id="member.static_routes"></span>

<h3 id="field-static-routes"><code>static_routes</code></h3>

<p>List of static routes.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-setting-network">Network settings</a> struct array. |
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



#### static_routes examples

<div class="field-examples" data-field-example="field-static-routes">

Request body example:

```json
{
  "static_routes": ["<static_routes>"]
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "static_routes": ["<static_routes>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-support-access-enable">
<span id="support-access-enable"></span><span id="member-support-access-enable"></span><span id="member.support_access_enable"></span>

<h3 id="field-support-access-enable"><code>support_access_enable</code></h3>

<p>Determines if support access for the Grid member should be enabled.</p>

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

<p>support_access_enable is associated with the field <a href="/reference/objects/member/#member-use-support-access-enable">use_support_access_enable</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### support_access_enable examples

<div class="field-examples" data-field-example="field-support-access-enable">

Request body example:

```json
{
  "support_access_enable": true
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "support_access_enable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-support-access-info">
<span id="support-access-info"></span><span id="member-support-access-info"></span><span id="member.support_access_info"></span>

<h3 id="field-support-access-info"><code>support_access_info</code></h3>

<p>The information string for support access.</p>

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

<p>The support_access_info cannot be updated.</p>
<p>support_access_info cannot be written.</p></div>

#### support_access_info examples

<div class="field-examples" data-field-example="field-support-access-info">

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "support_access_info": "<support_access_info>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-syslog-proxy-setting">
<span id="syslog-proxy-setting"></span><span id="member-syslog-proxy-setting"></span><span id="member.syslog_proxy_setting"></span>

<h3 id="field-syslog-proxy-setting"><code>syslog_proxy_setting</code></h3>

<p>The Grid Member syslog proxy settings.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-setting-syslogproxy">Syslog proxy settings</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | See the syslog proxy settings struct for default values |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>See the syslog proxy settings struct for default values</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>syslog_proxy_setting is associated with the field <a href="/reference/objects/member/#member-use-syslog-proxy-setting">use_syslog_proxy_setting</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### syslog_proxy_setting examples

<div class="field-examples" data-field-example="field-syslog-proxy-setting">

Request body example:

```json
{
  "syslog_proxy_setting": {"value":"<syslog_proxy_setting>"}
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "syslog_proxy_setting": {"value":"<syslog_proxy_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-syslog-servers">
<span id="syslog-servers"></span><span id="member-syslog-servers"></span><span id="member.syslog_servers"></span>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>syslog_servers is associated with the field <a href="/reference/objects/member/#member-use-syslog-proxy-setting">use_syslog_proxy_setting</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### syslog_servers examples

<div class="field-examples" data-field-example="field-syslog-servers">

Request body example:

```json
{
  "syslog_servers": ["<syslog_servers>"]
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "syslog_servers": ["<syslog_servers>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-syslog-size">
<span id="syslog-size"></span><span id="member-syslog-size"></span><span id="member.syslog_size"></span>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>syslog_size is associated with the field <a href="/reference/objects/member/#member-use-syslog-proxy-setting">use_syslog_proxy_setting</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### syslog_size examples

<div class="field-examples" data-field-example="field-syslog-size">

Request body example:

```json
{
  "syslog_size": 10
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "syslog_size": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-threshold-traps">
<span id="threshold-traps"></span><span id="member-threshold-traps"></span><span id="member.threshold_traps"></span>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>threshold_traps is associated with the field <a href="/reference/objects/member/#member-use-threshold-traps">use_threshold_traps</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### threshold_traps examples

<div class="field-examples" data-field-example="field-threshold-traps">

Request body example:

```json
{
  "threshold_traps": ["<threshold_traps>"]
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "threshold_traps": ["<threshold_traps>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-time-zone">
<span id="time-zone"></span><span id="member-time-zone"></span><span id="member.time_zone"></span>

<h3 id="field-time-zone"><code>time_zone</code></h3>

<p>The time zone of the Grid member. The UTC string that represents
the time zone, such as “Asia/Kolkata”.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>time_zone is associated with the field <a href="/reference/objects/member/#member-use-time-zone">use_time_zone</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "member/<object-reference>",
  "time_zone": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-traffic-capture-auth-dns-setting">
<span id="traffic-capture-auth-dns-setting"></span><span id="member-traffic-capture-auth-dns-setting"></span><span id="member.traffic_capture_auth_dns_setting"></span>

<h3 id="field-traffic-capture-auth-dns-setting"><code>traffic_capture_auth_dns_setting</code></h3>

<p>Grid level settings for enabling authoritative DNS latency
thresholds for automated traffic capture.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-setting-triggeruthdnslatency">Member level settings for traffic based on authoritative DNS</a> struct. |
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

<div class="field-notes"><strong>Additional notes:</strong>

<p>traffic_capture_auth_dns_setting is associated with the field <a href="/reference/objects/member/#member-use-traffic-capture-auth-dns">use_traffic_capture_auth_dns</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### traffic_capture_auth_dns_setting examples

<div class="field-examples" data-field-example="field-traffic-capture-auth-dns-setting">

Request body example:

```json
{
  "traffic_capture_auth_dns_setting": {"value":"<traffic_capture_auth_dns_setting>"}
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "traffic_capture_auth_dns_setting": {"value":"<traffic_capture_auth_dns_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-traffic-capture-chr-setting">
<span id="traffic-capture-chr-setting"></span><span id="member-traffic-capture-chr-setting"></span><span id="member.traffic_capture_chr_setting"></span>

<h3 id="field-traffic-capture-chr-setting"><code>traffic_capture_chr_setting</code></h3>

<p>Member level settings for enabling DNS cache hit ratio threshold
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

<div class="field-notes"><strong>Additional notes:</strong>

<p>traffic_capture_chr_setting is associated with the field <a href="/reference/objects/member/#member-use-traffic-capture-chr">use_traffic_capture_chr</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### traffic_capture_chr_setting examples

<div class="field-examples" data-field-example="field-traffic-capture-chr-setting">

Request body example:

```json
{
  "traffic_capture_chr_setting": {"value":"<traffic_capture_chr_setting>"}
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "traffic_capture_chr_setting": {"value":"<traffic_capture_chr_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-traffic-capture-qps-setting">
<span id="traffic-capture-qps-setting"></span><span id="member-traffic-capture-qps-setting"></span><span id="member.traffic_capture_qps_setting"></span>

<h3 id="field-traffic-capture-qps-setting"><code>traffic_capture_qps_setting</code></h3>

<p>Member level settings for enabling DNS query per second threshold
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

<div class="field-notes"><strong>Additional notes:</strong>

<p>traffic_capture_qps_setting is associated with the field <a href="/reference/objects/member/#member-use-traffic-capture-qps">use_traffic_capture_qps</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### traffic_capture_qps_setting examples

<div class="field-examples" data-field-example="field-traffic-capture-qps-setting">

Request body example:

```json
{
  "traffic_capture_qps_setting": {"value":"<traffic_capture_qps_setting>"}
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "traffic_capture_qps_setting": {"value":"<traffic_capture_qps_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-traffic-capture-rec-dns-setting">
<span id="traffic-capture-rec-dns-setting"></span><span id="member-traffic-capture-rec-dns-setting"></span><span id="member.traffic_capture_rec_dns_setting"></span>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>traffic_capture_rec_dns_setting is associated with the field <a href="/reference/objects/member/#member-use-traffic-capture-rec-dns">use_traffic_capture_rec_dns</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### traffic_capture_rec_dns_setting examples

<div class="field-examples" data-field-example="field-traffic-capture-rec-dns-setting">

Request body example:

```json
{
  "traffic_capture_rec_dns_setting": {"value":"<traffic_capture_rec_dns_setting>"}
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "traffic_capture_rec_dns_setting": {"value":"<traffic_capture_rec_dns_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-traffic-capture-rec-queries-setting">
<span id="traffic-capture-rec-queries-setting"></span><span id="member-traffic-capture-rec-queries-setting"></span><span id="member.traffic_capture_rec_queries_setting"></span>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>traffic_capture_rec_queries_setting is associated with the field <a href="/reference/objects/member/#member-use-traffic-capture-rec-queries">use_traffic_capture_rec_queries</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### traffic_capture_rec_queries_setting examples

<div class="field-examples" data-field-example="field-traffic-capture-rec-queries-setting">

Request body example:

```json
{
  "traffic_capture_rec_queries_setting": {"value":"<traffic_capture_rec_queries_setting>"}
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "traffic_capture_rec_queries_setting": {"value":"<traffic_capture_rec_queries_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-trap-notifications">
<span id="trap-notifications"></span><span id="member-trap-notifications"></span><span id="member.trap_notifications"></span>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>trap_notifications is associated with the field <a href="/reference/objects/member/#member-use-trap-notifications">use_trap_notifications</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### trap_notifications examples

<div class="field-examples" data-field-example="field-trap-notifications">

Request body example:

```json
{
  "trap_notifications": ["<trap_notifications>"]
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "trap_notifications": ["<trap_notifications>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-upgrade-group">
<span id="upgrade-group"></span><span id="member-upgrade-group"></span><span id="member.upgrade_group"></span>

<h3 id="field-upgrade-group"><code>upgrade_group</code></h3>

<p>The name of the upgrade group to which this Grid
member belongs.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | Default |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>Default</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### upgrade_group examples

<div class="field-examples" data-field-example="field-upgrade-group">

Request body example:

```json
{
  "upgrade_group": "<upgrade_group>"
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "upgrade_group": "<upgrade_group>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-automated-traffic-capture">
<span id="use-automated-traffic-capture"></span><span id="member-use-automated-traffic-capture"></span><span id="member.use_automated_traffic_capture"></span>

<h3 id="field-use-automated-traffic-capture"><code>use_automated_traffic_capture</code></h3>

<p>This flag is the use flag for enabling automated traffic capture
based on DNS cache ratio thresholds.</p>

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



#### use_automated_traffic_capture examples

<div class="field-examples" data-field-example="field-use-automated-traffic-capture">

Request body example:

```json
{
  "use_automated_traffic_capture": true
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "use_automated_traffic_capture": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-dns-resolver-setting">
<span id="use-dns-resolver-setting"></span><span id="member-use-dns-resolver-setting"></span><span id="member.use_dns_resolver_setting"></span>

<h3 id="field-use-dns-resolver-setting"><code>use_dns_resolver_setting</code></h3>

<p>Use flag for: dns_resolver_setting</p>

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



#### use_dns_resolver_setting examples

<div class="field-examples" data-field-example="field-use-dns-resolver-setting">

Request body example:

```json
{
  "use_dns_resolver_setting": true
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "use_dns_resolver_setting": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-dscp">
<span id="use-dscp"></span><span id="member-use-dscp"></span><span id="member.use_dscp"></span>

<h3 id="field-use-dscp"><code>use_dscp</code></h3>

<p>Use flag for: dscp</p>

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



#### use_dscp examples

<div class="field-examples" data-field-example="field-use-dscp">

Request body example:

```json
{
  "use_dscp": true
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "use_dscp": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-email-setting">
<span id="use-email-setting"></span><span id="member-use-email-setting"></span><span id="member.use_email_setting"></span>

<h3 id="field-use-email-setting"><code>use_email_setting</code></h3>

<p>Use flag for: email_setting</p>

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



#### use_email_setting examples

<div class="field-examples" data-field-example="field-use-email-setting">

Request body example:

```json
{
  "use_email_setting": true
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "use_email_setting": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-enable-lom">
<span id="use-enable-lom"></span><span id="member-use-enable-lom"></span><span id="member.use_enable_lom"></span>

<h3 id="field-use-enable-lom"><code>use_enable_lom</code></h3>

<p>Use flag for: enable_lom</p>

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



#### use_enable_lom examples

<div class="field-examples" data-field-example="field-use-enable-lom">

Request body example:

```json
{
  "use_enable_lom": true
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "use_enable_lom": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-enable-member-redirect">
<span id="use-enable-member-redirect"></span><span id="member-use-enable-member-redirect"></span><span id="member.use_enable_member_redirect"></span>

<h3 id="field-use-enable-member-redirect"><code>use_enable_member_redirect</code></h3>

<p>Use flag for: enable_member_redirect</p>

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



#### use_enable_member_redirect examples

<div class="field-examples" data-field-example="field-use-enable-member-redirect">

Request body example:

```json
{
  "use_enable_member_redirect": true
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "use_enable_member_redirect": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-external-syslog-backup-servers">
<span id="use-external-syslog-backup-servers"></span><span id="member-use-external-syslog-backup-servers"></span><span id="member.use_external_syslog_backup_servers"></span>

<h3 id="field-use-external-syslog-backup-servers"><code>use_external_syslog_backup_servers</code></h3>

<p>Use flag for: external_syslog_backup_servers</p>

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



#### use_external_syslog_backup_servers examples

<div class="field-examples" data-field-example="field-use-external-syslog-backup-servers">

Request body example:

```json
{
  "use_external_syslog_backup_servers": true
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "use_external_syslog_backup_servers": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-remote-console-access-enable">
<span id="use-remote-console-access-enable"></span><span id="member-use-remote-console-access-enable"></span><span id="member.use_remote_console_access_enable"></span>

<h3 id="field-use-remote-console-access-enable"><code>use_remote_console_access_enable</code></h3>

<p>Use flag for: remote_console_access_enable</p>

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



#### use_remote_console_access_enable examples

<div class="field-examples" data-field-example="field-use-remote-console-access-enable">

Request body example:

```json
{
  "use_remote_console_access_enable": true
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "use_remote_console_access_enable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-snmp-setting">
<span id="use-snmp-setting"></span><span id="member-use-snmp-setting"></span><span id="member.use_snmp_setting"></span>

<h3 id="field-use-snmp-setting"><code>use_snmp_setting</code></h3>

<p>Use flag for: snmp_setting</p>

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



#### use_snmp_setting examples

<div class="field-examples" data-field-example="field-use-snmp-setting">

Request body example:

```json
{
  "use_snmp_setting": true
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "use_snmp_setting": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-support-access-enable">
<span id="use-support-access-enable"></span><span id="member-use-support-access-enable"></span><span id="member.use_support_access_enable"></span>

<h3 id="field-use-support-access-enable"><code>use_support_access_enable</code></h3>

<p>Use flag for: support_access_enable</p>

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



#### use_support_access_enable examples

<div class="field-examples" data-field-example="field-use-support-access-enable">

Request body example:

```json
{
  "use_support_access_enable": true
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "use_support_access_enable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-syslog-proxy-setting">
<span id="use-syslog-proxy-setting"></span><span id="member-use-syslog-proxy-setting"></span><span id="member.use_syslog_proxy_setting"></span>

<h3 id="field-use-syslog-proxy-setting"><code>use_syslog_proxy_setting</code></h3>

<p>Use flag for: external_syslog_server_enable
, syslog_servers, syslog_proxy_setting, syslog_size</p>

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



#### use_syslog_proxy_setting examples

<div class="field-examples" data-field-example="field-use-syslog-proxy-setting">

Request body example:

```json
{
  "use_syslog_proxy_setting": true
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "use_syslog_proxy_setting": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-threshold-traps">
<span id="use-threshold-traps"></span><span id="member-use-threshold-traps"></span><span id="member.use_threshold_traps"></span>

<h3 id="field-use-threshold-traps"><code>use_threshold_traps</code></h3>

<p>Use flag for: threshold_traps</p>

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



#### use_threshold_traps examples

<div class="field-examples" data-field-example="field-use-threshold-traps">

Request body example:

```json
{
  "use_threshold_traps": true
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "use_threshold_traps": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-time-zone">
<span id="use-time-zone"></span><span id="member-use-time-zone"></span><span id="member.use_time_zone"></span>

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
  "_ref": "member/<object-reference>",
  "use_time_zone": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-traffic-capture-auth-dns">
<span id="use-traffic-capture-auth-dns"></span><span id="member-use-traffic-capture-auth-dns"></span><span id="member.use_traffic_capture_auth_dns"></span>

<h3 id="field-use-traffic-capture-auth-dns"><code>use_traffic_capture_auth_dns</code></h3>

<p>This flag is the use flag for enabling automated traffic capture
based on authorative DNS latency.</p>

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



#### use_traffic_capture_auth_dns examples

<div class="field-examples" data-field-example="field-use-traffic-capture-auth-dns">

Request body example:

```json
{
  "use_traffic_capture_auth_dns": true
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "use_traffic_capture_auth_dns": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-traffic-capture-chr">
<span id="use-traffic-capture-chr"></span><span id="member-use-traffic-capture-chr"></span><span id="member.use_traffic_capture_chr"></span>

<h3 id="field-use-traffic-capture-chr"><code>use_traffic_capture_chr</code></h3>

<p>This flag is the use flag for automated traffic capture settings
at member level.</p>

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



#### use_traffic_capture_chr examples

<div class="field-examples" data-field-example="field-use-traffic-capture-chr">

Request body example:

```json
{
  "use_traffic_capture_chr": true
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "use_traffic_capture_chr": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-traffic-capture-qps">
<span id="use-traffic-capture-qps"></span><span id="member-use-traffic-capture-qps"></span><span id="member.use_traffic_capture_qps"></span>

<h3 id="field-use-traffic-capture-qps"><code>use_traffic_capture_qps</code></h3>

<p>This flag is the use flag for enabling automated traffic capture
based on DNS querie per second thresholds.</p>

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



#### use_traffic_capture_qps examples

<div class="field-examples" data-field-example="field-use-traffic-capture-qps">

Request body example:

```json
{
  "use_traffic_capture_qps": true
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "use_traffic_capture_qps": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-traffic-capture-rec-dns">
<span id="use-traffic-capture-rec-dns"></span><span id="member-use-traffic-capture-rec-dns"></span><span id="member.use_traffic_capture_rec_dns"></span>

<h3 id="field-use-traffic-capture-rec-dns"><code>use_traffic_capture_rec_dns</code></h3>

<p>This flag is the use flag for enabling automated traffic capture
based on recursive DNS latency.</p>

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



#### use_traffic_capture_rec_dns examples

<div class="field-examples" data-field-example="field-use-traffic-capture-rec-dns">

Request body example:

```json
{
  "use_traffic_capture_rec_dns": true
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "use_traffic_capture_rec_dns": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-traffic-capture-rec-queries">
<span id="use-traffic-capture-rec-queries"></span><span id="member-use-traffic-capture-rec-queries"></span><span id="member.use_traffic_capture_rec_queries"></span>

<h3 id="field-use-traffic-capture-rec-queries"><code>use_traffic_capture_rec_queries</code></h3>

<p>This flag is the use flag for enabling automated traffic capture
based on outgoing recursive queries.</p>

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



#### use_traffic_capture_rec_queries examples

<div class="field-examples" data-field-example="field-use-traffic-capture-rec-queries">

Request body example:

```json
{
  "use_traffic_capture_rec_queries": true
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "use_traffic_capture_rec_queries": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-trap-notifications">
<span id="use-trap-notifications"></span><span id="member-use-trap-notifications"></span><span id="member.use_trap_notifications"></span>

<h3 id="field-use-trap-notifications"><code>use_trap_notifications</code></h3>

<p>Use flag for: trap_notifications</p>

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



#### use_trap_notifications examples

<div class="field-examples" data-field-example="field-use-trap-notifications">

Request body example:

```json
{
  "use_trap_notifications": true
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "use_trap_notifications": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-v4-vrrp">
<span id="use-v4-vrrp"></span><span id="member-use-v4-vrrp"></span><span id="member.use_v4_vrrp"></span>

<h3 id="field-use-v4-vrrp"><code>use_v4_vrrp</code></h3>

<p>Specify “true” to use VRRPv4 or “false” to use VRRPv6.</p>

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



#### use_v4_vrrp examples

<div class="field-examples" data-field-example="field-use-v4-vrrp">

Request body example:

```json
{
  "use_v4_vrrp": true
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "use_v4_vrrp": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vip-setting">
<span id="vip-setting"></span><span id="member-vip-setting"></span><span id="member.vip_setting"></span>

<h3 id="field-vip-setting"><code>vip_setting</code></h3>

<p>The network settings for the Grid member.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-setting-network">Network settings</a> struct. |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>At least one of vip_setting and ipv6_setting is required.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### vip_setting examples

<div class="field-examples" data-field-example="field-vip-setting">

Request body example:

```json
{
  "vip_setting": {"value":"<vip_setting>"}
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "vip_setting": {"value":"<vip_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vpn-mtu">
<span id="vpn-mtu"></span><span id="member-vpn-mtu"></span><span id="member.vpn_mtu"></span>

<h3 id="field-vpn-mtu"><code>vpn_mtu</code></h3>

<p>The VPN maximum transmission unit (MTU).</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 1450 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>1450</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### vpn_mtu examples

<div class="field-examples" data-field-example="field-vpn-mtu">

Request body example:

```json
{
  "vpn_mtu": 10
}
```

Response field example:

```json
{
  "_ref": "member/<object-reference>",
  "vpn_mtu": 10
}
```

</div>

</section>

<div class="callout info"><strong>Function calls:</strong> Call object functions with <code>POST</code> and the method-specific <code>_function</code> option. Supply documented input fields either as query arguments or in the request body, but not both. See the <a href="/getting-started/methods/#function-calls">function-call method guide</a> for the general request pattern; the function sections below remain the authoritative source for object-specific inputs, outputs, and restrictions.</div>

<section id="function-calls">
<h2>Function Calls</h2>
<section id="capture-traffic-control">
<a id="member-capture-traffic-control"></a><h3>capture_traffic_control</h3>
<p>Starts/Stops a traffic capture session on the specified member node.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>action</strong> ( String. Valid values are: “START”, “STOP” ). This parameter is mandatory.
The traffic capture action.</p>
<p><strong>interface</strong> ( String. Valid values are: “ALL”, “HA”, “LAN1”, “LAN2”, “MGMT” ). This parameter is mandatory.
The interface on which the traffic is captured.</p>
<p><strong>seconds_to_run</strong> ( Unsigned integer. )
The number of seconds for which the traffic capture
is going to run.
The default value is “30”.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="capture-traffic-status">
<a id="member-capture-traffic-status"></a><h3>capture_traffic_status</h3>
<p>Gets traffic capture status on the specified member node.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>file_exists</strong> ( Bool. )
Determines if the capture file for the member exist or not.</p>
<p><strong>file_size</strong> ( Unsigned integer. )
The size of the traffic capture file for the member.</p>
<p><strong>status</strong> ( String. Valid values are: “STOPPED”, “RUNNING”, “UNKNOWN” )
The status of the capture operation for the member.</p>
</section>
<section id="create-token">
<a id="member-create-token"></a><h3>create_token</h3>
<p>Creates tokens for all available physical nodes
on the member (virtual_node) and returns an array
of records for pnode_token (physical_oid, token,
and token_exp_date).</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>pnode_tokens</strong> ( A/An <a href="/reference/structs/#struct-member-pnodetoken">Pysical Node Token</a> struct array. )
An array of tokens. One token for each physical node of
the Grid member.</p>
</section>
<section id="member-admin-operation">
<a id="member-member-admin-operation"></a><h3>member_admin_operation</h3>
<p>Performs requested admin operation on the specified member node.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>operation</strong> ( String. Valid values are: “FORCE_FAILOVER” ). This parameter is mandatory.
The operation to be performed on the member.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="read-token">
<a id="member-read-token"></a><h3>read_token</h3>
<p>Returns tokens for all available physical nodes
on the member (virtual_node).</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>pnode_tokens</strong> ( A/An <a href="/reference/structs/#struct-member-pnodetoken">Pysical Node Token</a> struct array. )
An array of tokens. One token for each physical node of
the Grid member.</p>
</section>
<section id="requestrestartservicestatus">
<a id="member-requestrestartservicestatus"></a><h3>requestrestartservicestatus</h3>
<p>Use this function to request the Member service status.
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
<a id="member-restartservices"></a><h3>restartservices</h3>
<p>This function controls the Member services.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>restart_option</strong> ( String. Valid values are: “FORCE_RESTART”, “RESTART_IF_NEEDED” ). This parameter is mandatory.
This field controls whether services are restarted
unconditionally or when needed.</p>
<p><strong>service_option</strong> ( String. Valid values are: “ALL”, “DHCP”, “DNS” ). This parameter is mandatory.
This field indicates the services that the appliance
restarts.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
</section>

## Search-only fields

Every documented legacy search-only field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`ipv4_address`](#field-ipv4-address) | String. | Search-only | No | No | Yes |
| [`ipv6_address`](#field-ipv6-address) | String. | Search-only | No | No | Yes |

<section class="field-detail" aria-labelledby="field-ipv4-address">
<span id="ipv4-address"></span><span id="member-ipv4-address"></span><span id="member.ipv4_address"></span>

<h3 id="field-ipv4-address"><code>ipv4_address</code></h3>

<p>The member’s <a href="/reference/glossary/#glossary-ipv4addr">IPv4 Address</a>.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable on update | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>ipv4_address is a search-only field.</p></div>

#### ipv4_address examples

<div class="field-examples" data-field-example="field-ipv4-address">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/member?ipv4_address=%3Cipv4_address%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-address">
<span id="ipv6-address"></span><span id="member-ipv6-address"></span><span id="member.ipv6_address"></span>

<h3 id="field-ipv6-address"><code>ipv6_address</code></h3>

<p>The member’s <a href="/reference/glossary/#glossary-ipv6addr">IPv6 Address</a>.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable on update | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>ipv6_address is a search-only field.</p></div>

#### ipv6_address examples

<div class="field-examples" data-field-example="field-ipv6-address">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/member?ipv6_address=%3Cipv6_address%3E
```

</div>

</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-380-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-380-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-380-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-380-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-380-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-380-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-380-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-380-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-380-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-380-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-380-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-380-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-380-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-380-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/member?_return_fields=config_addr_type%2Chost_name%2Cplatform%2Cservice_type_configuration&_max_results=25"
```

</div>
<div id="tabs-380-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-380-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/member?_return_fields=config_addr_type%2Chost_name%2Cplatform%2Cservice_type_configuration&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-380-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-380-python-tab" data-language="python">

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
    "member",
    params={"_return_fields": "config_addr_type,host_name,platform,service_type_configuration", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-380-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-380-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/member?_return_fields=config_addr_type%2Chost_name%2Cplatform%2Cservice_type_configuration&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-380-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-380-go-tab" data-language="go">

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

    object := newWAPIObject("member", []string{"config_addr_type", "host_name", "platform", "service_type_configuration"}, nil)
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
<div id="tabs-380-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-380-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/member", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "config_addr_type,host_name,platform,service_type_configuration"), ("_max_results", "25")])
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
https://GRID_HOST/wapi/v2.13.7/member?comment%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

### Create example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-381-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-381-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-381-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-381-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-381-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-381-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-381-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-381-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-381-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-381-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-381-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-381-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-381-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-381-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "host_name": "<host_name>",   "ipv6_setting": "<ipv6_setting>",   "vip_setting": "<vip_setting>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/member"
```

</div>
<div id="tabs-381-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-381-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "host_name": "<host_name>",   "ipv6_setting": "<ipv6_setting>",   "vip_setting": "<vip_setting>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/member"
```

</div>
<div id="tabs-381-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-381-python-tab" data-language="python">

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
  "host_name": "<host_name>",
  "ipv6_setting": "<ipv6_setting>",
  "vip_setting": "<vip_setting>"
}

# Create operations target the object collection endpoint.
response = wapi.post("member", json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-381-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-381-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "host_name": "<host_name>",
  "ipv6_setting": "<ipv6_setting>",
  "vip_setting": "<vip_setting>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/member"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-381-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-381-go-tab" data-language="go">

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
  "host_name": "<host_name>",
  "ipv6_setting": "<ipv6_setting>",
  "vip_setting": "<vip_setting>"
}`
    payload := map[string]interface{}{}
    if err := json.Unmarshal([]byte(payloadJSON), &payload); err != nil {
        panic(err)
    }

    object := newWAPIObject("member", nil, payload)
    ref, err := conn.CreateObject(object)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-381-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-381-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/member", host);
    let payload: Value = serde_json::from_str(r#"{
  "host_name": "<host_name>",
  "ipv6_setting": "<ipv6_setting>",
  "vip_setting": "<vip_setting>"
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
<button id="tabs-382-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-382-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-382-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-382-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-382-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-382-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-382-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-382-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-382-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-382-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-382-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-382-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-382-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-382-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "additional_ip_list": ["<additional_ip_list>"],   "automated_traffic_capture_setting": {"value":"<automated_traffic_capture_setting>"} }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-382-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-382-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "additional_ip_list": ["<additional_ip_list>"],   "automated_traffic_capture_setting": {"value":"<automated_traffic_capture_setting>"} }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-382-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-382-python-tab" data-language="python">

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
  "additional_ip_list": ["<additional_ip_list>"],
  "automated_traffic_capture_setting": {"value":"<automated_traffic_capture_setting>"}
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-382-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-382-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "additional_ip_list": ["<additional_ip_list>"],
  "automated_traffic_capture_setting": {"value":"<automated_traffic_capture_setting>"}
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-382-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-382-go-tab" data-language="go">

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
  "additional_ip_list": ["<additional_ip_list>"],
  "automated_traffic_capture_setting": {"value":"<automated_traffic_capture_setting>"}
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
<div id="tabs-382-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-382-rust-tab" data-language="rust">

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
  "additional_ip_list": ["<additional_ip_list>"],
  "automated_traffic_capture_setting": {"value":"<automated_traffic_capture_setting>"}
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
<button id="tabs-383-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-383-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-383-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-383-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-383-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-383-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-383-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-383-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-383-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-383-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-383-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-383-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-383-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-383-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-383-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-383-bash-tab" data-language="bash">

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
<div id="tabs-383-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-383-python-tab" data-language="python">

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
<div id="tabs-383-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-383-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-383-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-383-go-tab" data-language="go">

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
<div id="tabs-383-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-383-rust-tab" data-language="rust">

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
    "_ref": "member/<object-reference>",
    "active_position": "<active_position>"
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
<tr class="row-even"><td><p>active_position</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>additional_ip_list</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>automated_traffic_capture_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>bgp_as</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>config_addr_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>csp_access_key</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>csp_member_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns_resolver_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dscp</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>email_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_ha</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>enable_lom</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_member_redirect</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_ro_api_access</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>extattrs</p></td>
<td><p>Extattr</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>ext</p></td>
</tr>
<tr class="row-even"><td><p>external_syslog_backup_servers</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>external_syslog_server_enable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ha_cloud_platform</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ha_on_cloud</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>host_name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_setting</p></td>
<td><p>struct</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_static_routes</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>is_dscp_capable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>lan2_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>lan2_port_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>lom_network_config</p></td>
<td><p>[struct]</p></td>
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
<tr class="row-even"><td><p>master_candidate</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>member_service_communication</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>mgmt_port_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>mmdb_ea_build_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>mmdb_geoip_build_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>nat_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>node_info</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ntp_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ospf_list</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>passive_ha_arp_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>platform</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>pre_provisioning</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>preserve_if_owns_delegation</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>remote_console_access_enable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>router_id</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>service_status</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>service_type_configuration</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>snmp_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>static_routes</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>support_access_enable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>support_access_info</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>syslog_proxy_setting</p></td>
<td><p>struct</p></td>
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
<tr class="row-even"><td><p>traffic_capture_auth_dns_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>traffic_capture_chr_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>traffic_capture_qps_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>traffic_capture_rec_dns_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>traffic_capture_rec_queries_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>trap_notifications</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>upgrade_group</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_automated_traffic_capture</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_dns_resolver_setting</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_dscp</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_email_setting</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_enable_lom</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_enable_member_redirect</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_external_syslog_backup_servers</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_remote_console_access_enable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_snmp_setting</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_support_access_enable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_syslog_proxy_setting</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_threshold_traps</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_time_zone</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_traffic_capture_auth_dns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_traffic_capture_chr</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_traffic_capture_qps</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_traffic_capture_rec_dns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_traffic_capture_rec_queries</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_trap_notifications</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_v4_vrrp</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>vip_setting</p></td>
<td><p>struct</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>vpn_mtu</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
<p>* Required in some cases, see detailed field description above.</p>
</section>

<section id="search-only-fields-list">
<h2>Search-only Fields List</h2>
<table class="docutils align-default">
<colgroup>
<col />
<col />
<col />
</colgroup>
<thead>
<tr class="row-odd"><th class="head"><p>Field</p></th>
<th class="head"><p>Type</p></th>
<th class="head"><p>Search</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even"><td><p>ipv4_address</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_address</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
