---
layout: "layouts/object.njk"
title: "range : DHCP Range object."
objectName: "range"
objectTitle: "DHCP Range object"
description: "A DHCP range defines the specified range of IP addresses in a network. A DHCP range should be added for a network so the Infoblox appliance can assign IP addresses within that specified range to DHCP clients. If the client is on a network that is assigned a DHCP range, the device distributes an available IP address from that range to the DHCP client, or to a DHCP relay agent if the request came through an agent. The DHCP range should also be assigned with a device. If devices are in a grid, the particular member serving DHCP for the DHCP range must be specified. If the server is an independent device, this device must be specified as the member that serves the DHCP range."
sourcePath: "objects/range.html"
permalink: "/reference/objects/range/index.html"
---

<span id="module-range"></span><span id="range-dhcp-range-object"></span>

## Object reference

<p>References to range are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of a DHCP Range object reference has the following
components:</p>
<blockquote><ul>
<li><p>Start address of the range</p></li>
<li><p>End address of the range</p></li>
<li><p>Name of the view</p></li>
</ul>
</blockquote>
<p>Example: range/ZG5zLmJpbmRfY25h:12.0.10.0/12.0.30.0/external</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/range` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/range` | Create operation against the object collection. Request body contains writable fields. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |
| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are omitted from this table.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

The legacy reference does not list object-level restrictions for this object.

## Required fields for create

- `end_addr`
- `start_addr`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`always_update_dns`](#field-always-update-dns) | Bool. | Optional/conditional | Yes | Yes | No |
| [`bootfile`](#field-bootfile) | String. | Optional/conditional | Yes | Yes | No |
| [`bootserver`](#field-bootserver) | String. | Optional/conditional | Yes | Yes | No |
| [`cloud_info`](#field-cloud-info) | A <a href="/reference/structs/#struct-grid-cloudapi-info">Cloud Information</a> struct. | Optional/conditional | Yes | Yes | No |
| [`comment`](#field-comment) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`ddns_domainname`](#field-ddns-domainname) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`ddns_generate_hostname`](#field-ddns-generate-hostname) | Bool. | Optional/conditional | Yes | Yes | No |
| [`deny_all_clients`](#field-deny-all-clients) | Bool. | Optional/conditional | Yes | Yes | No |
| [`deny_bootp`](#field-deny-bootp) | Bool. | Optional/conditional | Yes | Yes | No |
| [`dhcp_utilization`](#field-dhcp-utilization) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`dhcp_utilization_status`](#field-dhcp-utilization-status) | String. Valid values are: FULL HIGH LOW NORMAL | Optional/conditional | Yes | No | No |
| [`disable`](#field-disable) | Bool. | Optional/conditional | Yes | Yes | No |
| [`discover_now_status`](#field-discover-now-status) | String. Valid values are: COMPLETE FAILED NONE PENDING RUNNING | Optional/conditional | Yes | No | No |
| [`discovery_basic_poll_settings`](#field-discovery-basic-poll-settings) | A <a href="/reference/structs/#struct-discovery-basicpollsettings">Basic Poll Settings</a> struct. | Optional/conditional | Yes | Yes | No |
| [`discovery_blackout_setting`](#field-discovery-blackout-setting) | A <a href="/reference/structs/#struct-properties-blackoutsetting">Blackout Setting</a> struct. | Optional/conditional | Yes | Yes | No |
| [`discovery_member`](#field-discovery-member) | String. | Optional/conditional | Yes | Yes | No |
| [`dynamic_hosts`](#field-dynamic-hosts) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`email_list`](#field-email-list) | String array. | Optional/conditional | Yes | Yes | No |
| [`enable_ddns`](#field-enable-ddns) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_dhcp_thresholds`](#field-enable-dhcp-thresholds) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_discovery`](#field-enable-discovery) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_email_warnings`](#field-enable-email-warnings) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_ifmap_publishing`](#field-enable-ifmap-publishing) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_immediate_discovery`](#field-enable-immediate-discovery) | Bool. | Optional/conditional | No | Yes | No |
| [`enable_pxe_lease_time`](#field-enable-pxe-lease-time) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_snmp_warnings`](#field-enable-snmp-warnings) | Bool. | Optional/conditional | Yes | Yes | No |
| [`end_addr`](#field-end-addr) | String. | Required | Yes | Yes | Yes |
| [`endpoint_sources`](#field-endpoint-sources) | A <a href="#legacy-link">pxgrid:endpoint</a> object array. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | No | No |
| [`exclude`](#field-exclude) | An <a href="/reference/structs/#struct-exclusionrange">Exclusion range</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`extattrs`](#field-extattrs) | Extensible attributes. This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. | Optional/conditional | Yes | Yes | Yes |
| [`failover_association`](#field-failover-association) | String. | Optional/conditional | Yes | Yes | Yes |
| [`fingerprint_filter_rules`](#field-fingerprint-filter-rules) | A <a href="/reference/structs/#struct-filterrule">Filter rule</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`high_water_mark`](#field-high-water-mark) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`high_water_mark_reset`](#field-high-water-mark-reset) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`ignore_dhcp_option_list_request`](#field-ignore-dhcp-option-list-request) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ignore_id`](#field-ignore-id) | String. Valid values are: CLIENT MACADDR NONE | Optional/conditional | Yes | Yes | No |
| [`ignore_mac_addresses`](#field-ignore-mac-addresses) | String array. | Optional/conditional | Yes | Yes | No |
| [`is_split_scope`](#field-is-split-scope) | Bool. | Optional/conditional | Yes | No | No |
| [`known_clients`](#field-known-clients) | String. | Optional/conditional | Yes | Yes | No |
| [`lease_scavenge_time`](#field-lease-scavenge-time) | Integer. | Optional/conditional | Yes | Yes | No |
| [`logic_filter_rules`](#field-logic-filter-rules) | A <a href="/reference/structs/#struct-logicfilterrule">Logic Filter rule</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`low_water_mark`](#field-low-water-mark) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`low_water_mark_reset`](#field-low-water-mark-reset) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`mac_filter_rules`](#field-mac-filter-rules) | A <a href="/reference/structs/#struct-filterrule">Filter rule</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`member`](#field-member) | A <a href="/reference/structs/#struct-dhcpmember">Grid member serving DHCP</a> struct. | Optional/conditional | Yes | Yes | Yes |
| [`ms_ad_user_data`](#field-ms-ad-user-data) | An <a href="/reference/structs/#struct-msserver-aduser-data">Active Directory User Data</a> struct. | Optional/conditional | Yes | No | No |
| [`ms_options`](#field-ms-options) | A <a href="/reference/structs/#struct-msdhcpoption">Microsoft DHCP Options</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`ms_server`](#field-ms-server) | A <a href="/reference/structs/#struct-msdhcpserver">MS DHCP server</a> struct. | Optional/conditional | Yes | Yes | Yes |
| [`nac_filter_rules`](#field-nac-filter-rules) | A <a href="/reference/structs/#struct-filterrule">Filter rule</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`name`](#field-name) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`network`](#field-network) | String. | Optional/conditional | Yes | Yes | Yes |
| [`network_view`](#field-network-view) | String. | Optional/conditional | Yes | Yes | Yes |
| [`nextserver`](#field-nextserver) | String. | Optional/conditional | Yes | Yes | No |
| [`option_filter_rules`](#field-option-filter-rules) | A <a href="/reference/structs/#struct-filterrule">Filter rule</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`options`](#field-options) | A <a href="/reference/structs/#struct-dhcpoption">DHCP option</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`port_control_blackout_setting`](#field-port-control-blackout-setting) | A <a href="/reference/structs/#struct-properties-blackoutsetting">Blackout Setting</a> struct. | Optional/conditional | Yes | Yes | No |
| [`pxe_lease_time`](#field-pxe-lease-time) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`recycle_leases`](#field-recycle-leases) | Bool. | Optional/conditional | Yes | Yes | No |
| [`relay_agent_filter_rules`](#field-relay-agent-filter-rules) | A <a href="/reference/structs/#struct-filterrule">Filter rule</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`restart_if_needed`](#field-restart-if-needed) | Bool. | Optional/conditional | No | Yes | No |
| [`same_port_control_discovery_blackout`](#field-same-port-control-discovery-blackout) | Bool. | Optional/conditional | Yes | Yes | No |
| [`server_association_type`](#field-server-association-type) | String. Valid values are: FAILOVER MEMBER MS_FAILOVER MS_SERVER NONE | Optional/conditional | Yes | Yes | Yes |
| [`split_member`](#field-split-member) | A <a href="/reference/structs/#struct-msdhcpserver">MS DHCP server</a> struct. | Optional/conditional | No | Yes | No |
| [`split_scope_exclusion_percent`](#field-split-scope-exclusion-percent) | Unsigned integer. | Optional/conditional | No | Yes | No |
| [`start_addr`](#field-start-addr) | String. | Required | Yes | Yes | Yes |
| [`static_hosts`](#field-static-hosts) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`subscribe_settings`](#field-subscribe-settings) | A <a href="/reference/structs/#struct-ciscoise-subscribesetting">Cisco ISE subscribe settings struct</a> struct. | Optional/conditional | Yes | Yes | No |
| [`template`](#field-template) | String. | Optional/conditional | No | Yes | No |
| [`total_hosts`](#field-total-hosts) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`unknown_clients`](#field-unknown-clients) | String. | Optional/conditional | Yes | Yes | No |
| [`update_dns_on_lease_renewal`](#field-update-dns-on-lease-renewal) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_blackout_setting`](#field-use-blackout-setting) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_bootfile`](#field-use-bootfile) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_bootserver`](#field-use-bootserver) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ddns_domainname`](#field-use-ddns-domainname) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ddns_generate_hostname`](#field-use-ddns-generate-hostname) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_deny_bootp`](#field-use-deny-bootp) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_discovery_basic_polling_settings`](#field-use-discovery-basic-polling-settings) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_email_list`](#field-use-email-list) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_enable_ddns`](#field-use-enable-ddns) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_enable_dhcp_thresholds`](#field-use-enable-dhcp-thresholds) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_enable_discovery`](#field-use-enable-discovery) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_enable_ifmap_publishing`](#field-use-enable-ifmap-publishing) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ignore_dhcp_option_list_request`](#field-use-ignore-dhcp-option-list-request) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ignore_id`](#field-use-ignore-id) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_known_clients`](#field-use-known-clients) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_lease_scavenge_time`](#field-use-lease-scavenge-time) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_logic_filter_rules`](#field-use-logic-filter-rules) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ms_options`](#field-use-ms-options) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_nextserver`](#field-use-nextserver) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_options`](#field-use-options) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_pxe_lease_time`](#field-use-pxe-lease-time) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_recycle_leases`](#field-use-recycle-leases) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_subscribe_settings`](#field-use-subscribe-settings) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_unknown_clients`](#field-use-unknown-clients) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_update_dns_on_lease_renewal`](#field-use-update-dns-on-lease-renewal) | Bool. | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-always-update-dns">
<span id="always-update-dns"></span><span id="range-always-update-dns"></span><span id="range.always_update_dns"></span>

<h3 id="field-always-update-dns"><code>always_update_dns</code></h3>

<p>This field controls whether only the DHCP server is allowed to update DNS,
regardless of the DHCP clients requests.</p>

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



#### always_update_dns examples

<div class="field-examples" data-field-example="field-always-update-dns">

Request body example:

```json
{
  "always_update_dns": true
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "always_update_dns": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-bootfile">
<span id="bootfile"></span><span id="range-bootfile"></span><span id="range.bootfile"></span>

<h3 id="field-bootfile"><code>bootfile</code></h3>

<p>The bootfile name for the range. You can configure the DHCP server to support
clients that use the boot file name option in their DHCPREQUEST messages.</p>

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

<p>bootfile is associated with the field <a href="/reference/objects/range/#range-use-bootfile">use_bootfile</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### bootfile examples

<div class="field-examples" data-field-example="field-bootfile">

Request body example:

```json
{
  "bootfile": "<bootfile>"
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "bootfile": "<bootfile>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-bootserver">
<span id="bootserver"></span><span id="range-bootserver"></span><span id="range.bootserver"></span>

<h3 id="field-bootserver"><code>bootserver</code></h3>

<p>The bootserver address for the range. You can
specify the name and/or IP address of the boot server that the host needs to
boot.</p>
<p>The boot server <a href="/reference/glossary/#glossary-ipv4addr">IPv4 Address</a> or name in <a href="/reference/glossary/#glossary-fqdn">FQDN</a>
format.</p>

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

<p>bootserver is associated with the field <a href="/reference/objects/range/#range-use-bootserver">use_bootserver</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### bootserver examples

<div class="field-examples" data-field-example="field-bootserver">

Request body example:

```json
{
  "bootserver": "<bootserver>"
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "bootserver": "<bootserver>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cloud-info">
<span id="cloud-info"></span><span id="range-cloud-info"></span><span id="range.cloud_info"></span>

<h3 id="field-cloud-info"><code>cloud_info</code></h3>

<p>Structure containing all cloud API related information for this object.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-grid-cloudapi-info">Cloud Information</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### cloud_info examples

<div class="field-examples" data-field-example="field-cloud-info">

Request body example:

```json
{
  "cloud_info": {"value":"<cloud_info>"}
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "cloud_info": {"value":"<cloud_info>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="range-comment"></span><span id="range.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>Comment for the range; maximum 256 characters.</p>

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
GET https://<host>/wapi/v2.13.7/range?comment=%3Ccomment%3E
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
  "_ref": "range/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-domainname">
<span id="ddns-domainname"></span><span id="range-ddns-domainname"></span><span id="range.ddns_domainname"></span>

<h3 id="field-ddns-domainname"><code>ddns_domainname</code></h3>

<p>The dynamic DNS domain name the appliance uses specifically for
DDNS updates for this range.</p>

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

<p>ddns_domainname is associated with the field <a href="/reference/objects/range/#range-use-ddns-domainname">use_ddns_domainname</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ddns_domainname examples

<div class="field-examples" data-field-example="field-ddns-domainname">

Request body example:

```json
{
  "ddns_domainname": "<ddns_domainname>"
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "ddns_domainname": "<ddns_domainname>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-generate-hostname">
<span id="ddns-generate-hostname"></span><span id="range-ddns-generate-hostname"></span><span id="range.ddns_generate_hostname"></span>

<h3 id="field-ddns-generate-hostname"><code>ddns_generate_hostname</code></h3>

<p>If this field is set to True, the DHCP server generates a hostname and updates
DNS with it when the DHCP client request does not contain a hostname.</p>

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

<p>ddns_generate_hostname is associated with the field <a href="/reference/objects/range/#range-use-ddns-generate-hostname">use_ddns_generate_hostname</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ddns_generate_hostname examples

<div class="field-examples" data-field-example="field-ddns-generate-hostname">

Request body example:

```json
{
  "ddns_generate_hostname": true
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "ddns_generate_hostname": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-deny-all-clients">
<span id="deny-all-clients"></span><span id="range-deny-all-clients"></span><span id="range.deny_all_clients"></span>

<h3 id="field-deny-all-clients"><code>deny_all_clients</code></h3>

<p>If True, send NAK forcing the client to take the new address.</p>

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



#### deny_all_clients examples

<div class="field-examples" data-field-example="field-deny-all-clients">

Request body example:

```json
{
  "deny_all_clients": true
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "deny_all_clients": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-deny-bootp">
<span id="deny-bootp"></span><span id="range-deny-bootp"></span><span id="range.deny_bootp"></span>

<h3 id="field-deny-bootp"><code>deny_bootp</code></h3>

<p>If set to true, BOOTP settings are disabled and BOOTP requests will be denied.</p>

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

<p>deny_bootp is associated with the field <a href="/reference/objects/range/#range-use-deny-bootp">use_deny_bootp</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### deny_bootp examples

<div class="field-examples" data-field-example="field-deny-bootp">

Request body example:

```json
{
  "deny_bootp": true
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "deny_bootp": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dhcp-utilization">
<span id="dhcp-utilization"></span><span id="range-dhcp-utilization"></span><span id="range.dhcp_utilization"></span>

<h3 id="field-dhcp-utilization"><code>dhcp_utilization</code></h3>

<p>The percentage of the total DHCP utilization of the range multiplied
by 1000. This is the percentage of the total number of available IP
addresses belonging to the range versus the total number of all IP
addresses in the range.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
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
  "_ref": "range/<object-reference>",
  "dhcp_utilization": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dhcp-utilization-status">
<span id="dhcp-utilization-status"></span><span id="range-dhcp-utilization-status"></span><span id="range.dhcp_utilization_status"></span>

<h3 id="field-dhcp-utilization-status"><code>dhcp_utilization_status</code></h3>

<p>A string describing the utilization level of the range.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: FULL HIGH LOW NORMAL |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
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
  "_ref": "range/<object-reference>",
  "dhcp_utilization_status": "<dhcp_utilization_status>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disable">
<span id="disable"></span><span id="range-disable"></span><span id="range.disable"></span>

<h3 id="field-disable"><code>disable</code></h3>

<p>Determines whether a range is disabled or not. When this is set to False, the
range is enabled.</p>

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
  "_ref": "range/<object-reference>",
  "disable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discover-now-status">
<span id="discover-now-status"></span><span id="range-discover-now-status"></span><span id="range.discover_now_status"></span>

<h3 id="field-discover-now-status"><code>discover_now_status</code></h3>

<p>Discover now status for this range.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: COMPLETE FAILED NONE PENDING RUNNING |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The discover_now_status cannot be updated.</p>
<p>discover_now_status cannot be written.</p></div>

#### discover_now_status examples

<div class="field-examples" data-field-example="field-discover-now-status">

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "discover_now_status": "<discover_now_status>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovery-basic-poll-settings">
<span id="discovery-basic-poll-settings"></span><span id="range-discovery-basic-poll-settings"></span><span id="range.discovery_basic_poll_settings"></span>

<h3 id="field-discovery-basic-poll-settings"><code>discovery_basic_poll_settings</code></h3>

<p>The discovery basic poll settings for this range.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-discovery-basicpollsettings">Basic Poll Settings</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;auto_arp_refresh_before_switch_port_polling&#39;: True,
&#39;cli_collection&#39;: True,
&#39;complete_ping_sweep&#39;: False,
&#39;credential_group&#39;: &#39;default&#39;,
&#39;device_profile&#39;: False,
&#39;netbios_scanning&#39;: False,
&#39;polling_frequency_modifier&#39;: &#39;1&#39;,
&#39;port_scanning&#39;: False,
&#39;smart_subnet_ping_sweep&#39;: False,
&#39;snmp_collection&#39;: True,
&#39;switch_port_data_collection_polling&#39;: &#39;PERIODIC&#39;,
&#39;switch_port_data_collection_polling_interval&#39;: 3600,
&#39;use_global_polling_frequency_modifier&#39;: True}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovery_basic_poll_settings is associated with the field <a href="/reference/objects/range/#range-use-discovery-basic-polling-settings">use_discovery_basic_polling_settings</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### discovery_basic_poll_settings examples

<div class="field-examples" data-field-example="field-discovery-basic-poll-settings">

Request body example:

```json
{
  "discovery_basic_poll_settings": {"value":"<discovery_basic_poll_settings>"}
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "discovery_basic_poll_settings": {"value":"<discovery_basic_poll_settings>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovery-blackout-setting">
<span id="discovery-blackout-setting"></span><span id="range-discovery-blackout-setting"></span><span id="range.discovery_blackout_setting"></span>

<h3 id="field-discovery-blackout-setting"><code>discovery_blackout_setting</code></h3>

<p>The discovery blackout setting for this range.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-properties-blackoutsetting">Blackout Setting</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>{&#39;enable_blackout&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovery_blackout_setting is associated with the field <a href="/reference/objects/range/#range-use-blackout-setting">use_blackout_setting</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### discovery_blackout_setting examples

<div class="field-examples" data-field-example="field-discovery-blackout-setting">

Request body example:

```json
{
  "discovery_blackout_setting": {"value":"<discovery_blackout_setting>"}
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "discovery_blackout_setting": {"value":"<discovery_blackout_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovery-member">
<span id="discovery-member"></span><span id="range-discovery-member"></span><span id="range.discovery_member"></span>

<h3 id="field-discovery-member"><code>discovery_member</code></h3>

<p>The member that will run discovery for this range.</p>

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

<p>discovery_member is associated with the field <a href="/reference/objects/range/#range-use-enable-discovery">use_enable_discovery</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### discovery_member examples

<div class="field-examples" data-field-example="field-discovery-member">

Request body example:

```json
{
  "discovery_member": "<discovery_member>"
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "discovery_member": "<discovery_member>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dynamic-hosts">
<span id="dynamic-hosts"></span><span id="range-dynamic-hosts"></span><span id="range.dynamic_hosts"></span>

<h3 id="field-dynamic-hosts"><code>dynamic_hosts</code></h3>

<p>The total number of DHCP leases issued for the range.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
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
  "_ref": "range/<object-reference>",
  "dynamic_hosts": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-email-list">
<span id="email-list"></span><span id="range-email-list"></span><span id="range.email_list"></span>

<h3 id="field-email-list"><code>email_list</code></h3>

<p>The e-mail lists to which the appliance sends DHCP threshold alarm
e-mail messages.</p>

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

<p>email_list is associated with the field <a href="/reference/objects/range/#range-use-email-list">use_email_list</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### email_list examples

<div class="field-examples" data-field-example="field-email-list">

Request body example:

```json
{
  "email_list": ["<email_list>"]
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "email_list": ["<email_list>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-ddns">
<span id="enable-ddns"></span><span id="range-enable-ddns"></span><span id="range.enable_ddns"></span>

<h3 id="field-enable-ddns"><code>enable_ddns</code></h3>

<p>The dynamic DNS updates flag of a DHCP range object. If set to True, the DHCP
server sends DDNS updates to DNS servers in the same Grid, and to external DNS
servers.</p>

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

<p>enable_ddns is associated with the field <a href="/reference/objects/range/#range-use-enable-ddns">use_enable_ddns</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### enable_ddns examples

<div class="field-examples" data-field-example="field-enable-ddns">

Request body example:

```json
{
  "enable_ddns": true
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "enable_ddns": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-dhcp-thresholds">
<span id="enable-dhcp-thresholds"></span><span id="range-enable-dhcp-thresholds"></span><span id="range.enable_dhcp_thresholds"></span>

<h3 id="field-enable-dhcp-thresholds"><code>enable_dhcp_thresholds</code></h3>

<p>Determines if DHCP thresholds are enabled for the range.</p>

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

<p>enable_dhcp_thresholds is associated with the field <a href="/reference/objects/range/#range-use-enable-dhcp-thresholds">use_enable_dhcp_thresholds</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### enable_dhcp_thresholds examples

<div class="field-examples" data-field-example="field-enable-dhcp-thresholds">

Request body example:

```json
{
  "enable_dhcp_thresholds": true
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "enable_dhcp_thresholds": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-discovery">
<span id="enable-discovery"></span><span id="range-enable-discovery"></span><span id="range.enable_discovery"></span>

<h3 id="field-enable-discovery"><code>enable_discovery</code></h3>

<p>Determines whether a discovery is enabled or not for this range. When this is
set to False, the discovery for this range is disabled.</p>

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

<p>enable_discovery is associated with the field <a href="/reference/objects/range/#range-use-enable-discovery">use_enable_discovery</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### enable_discovery examples

<div class="field-examples" data-field-example="field-enable-discovery">

Request body example:

```json
{
  "enable_discovery": true
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "enable_discovery": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-email-warnings">
<span id="enable-email-warnings"></span><span id="range-enable-email-warnings"></span><span id="range.enable_email_warnings"></span>

<h3 id="field-enable-email-warnings"><code>enable_email_warnings</code></h3>

<p>Determines if DHCP threshold warnings are sent through email.</p>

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



#### enable_email_warnings examples

<div class="field-examples" data-field-example="field-enable-email-warnings">

Request body example:

```json
{
  "enable_email_warnings": true
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "enable_email_warnings": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-ifmap-publishing">
<span id="enable-ifmap-publishing"></span><span id="range-enable-ifmap-publishing"></span><span id="range.enable_ifmap_publishing"></span>

<h3 id="field-enable-ifmap-publishing"><code>enable_ifmap_publishing</code></h3>

<p>Determines if IFMAP publishing is enabled for the range.</p>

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

<p>enable_ifmap_publishing is associated with the field <a href="/reference/objects/range/#range-use-enable-ifmap-publishing">use_enable_ifmap_publishing</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### enable_ifmap_publishing examples

<div class="field-examples" data-field-example="field-enable-ifmap-publishing">

Request body example:

```json
{
  "enable_ifmap_publishing": true
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "enable_ifmap_publishing": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-immediate-discovery">
<span id="enable-immediate-discovery"></span><span id="range-enable-immediate-discovery"></span><span id="range.enable_immediate_discovery"></span>

<h3 id="field-enable-immediate-discovery"><code>enable_immediate_discovery</code></h3>

<p>Determines if the discovery for the range should be immediately enabled.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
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

<p>enable_immediate_discovery is not readable.</p></div>

#### enable_immediate_discovery examples

<div class="field-examples" data-field-example="field-enable-immediate-discovery">

Request body example:

```json
{
  "enable_immediate_discovery": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-pxe-lease-time">
<span id="enable-pxe-lease-time"></span><span id="range-enable-pxe-lease-time"></span><span id="range.enable_pxe_lease_time"></span>

<h3 id="field-enable-pxe-lease-time"><code>enable_pxe_lease_time</code></h3>

<p>Set this to True if you want the DHCP server to use a different lease
time for PXE clients.</p>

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



#### enable_pxe_lease_time examples

<div class="field-examples" data-field-example="field-enable-pxe-lease-time">

Request body example:

```json
{
  "enable_pxe_lease_time": true
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "enable_pxe_lease_time": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-snmp-warnings">
<span id="enable-snmp-warnings"></span><span id="range-enable-snmp-warnings"></span><span id="range.enable_snmp_warnings"></span>

<h3 id="field-enable-snmp-warnings"><code>enable_snmp_warnings</code></h3>

<p>Determines if DHCP threshold warnings are send through SNMP.</p>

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



#### enable_snmp_warnings examples

<div class="field-examples" data-field-example="field-enable-snmp-warnings">

Request body example:

```json
{
  "enable_snmp_warnings": true
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "enable_snmp_warnings": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-end-addr">
<span id="end-addr"></span><span id="range-end-addr"></span><span id="range.end_addr"></span>

<h3 id="field-end-addr"><code>end_addr</code></h3>

<p>The <a href="/reference/glossary/#glossary-ipv4addr">IPv4 Address</a> end address of the range.</p>

| Attribute | Value |
|---|---|
| Type | String. |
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

<p>The end_addr is part of the base object.</p></div>

#### end_addr examples

<div class="field-examples" data-field-example="field-end-addr">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/range?end_addr=%3Cend_addr%3E
```

Request body example:

```json
{
  "end_addr": "192.0.2.10"
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "end_addr": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-endpoint-sources">
<span id="endpoint-sources"></span><span id="range-endpoint-sources"></span><span id="range.endpoint_sources"></span>

<h3 id="field-endpoint-sources"><code>endpoint_sources</code></h3>

<p>The endpoints that provides data for the DHCP Range object.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="#legacy-link">pxgrid:endpoint</a> object array. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The endpoint_sources cannot be updated.</p>
<p>endpoint_sources cannot be written.</p></div>

#### endpoint_sources examples

<div class="field-examples" data-field-example="field-endpoint-sources">

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "endpoint_sources": ["<endpoint_sources>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-exclude">
<span id="exclude"></span><span id="range-exclude"></span><span id="range.exclude"></span>

<h3 id="field-exclude"><code>exclude</code></h3>

<p>These are ranges of IP addresses that the appliance does not use to assign to
clients. You can use these exclusion addresses as static IP addresses.
They contain the start and end addresses of the exclusion range, and
optionally, information about this exclusion range.</p>

| Attribute | Value |
|---|---|
| Type | An <a href="/reference/structs/#struct-exclusionrange">Exclusion range</a> struct array. |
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



#### exclude examples

<div class="field-examples" data-field-example="field-exclude">

Request body example:

```json
{
  "exclude": ["<exclude>"]
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "exclude": ["<exclude>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-extattrs">
<span id="extattrs"></span><span id="range-extattrs"></span><span id="range.extattrs"></span>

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
GET https://<host>/wapi/v2.13.7/range?extattrs=%3Cextattrs%3E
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
  "_ref": "range/<object-reference>",
  "extattrs": {"<attribute-name>": {"value": "<value>"}}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-failover-association">
<span id="failover-association"></span><span id="range-failover-association"></span><span id="range.failover_association"></span>

<h3 id="field-failover-association"><code>failover_association</code></h3>

<p>The name of the failover association: the server in this failover association
will serve the IPv4 range in case the main server is out of service.</p>
<p><a href="/reference/objects/range/#range-server-association-type">server_association_type</a> must be set to ‘FAILOVER’ or ‘FAILOVER_MS’
if you want the failover association specified here to serve the range.</p>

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
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### failover_association examples

<div class="field-examples" data-field-example="field-failover-association">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/range?failover_association=%3Cfailover_association%3E
```

Request body example:

```json
{
  "failover_association": "<failover_association>"
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "failover_association": "<failover_association>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-fingerprint-filter-rules">
<span id="fingerprint-filter-rules"></span><span id="range-fingerprint-filter-rules"></span><span id="range.fingerprint_filter_rules"></span>

<h3 id="field-fingerprint-filter-rules"><code>fingerprint_filter_rules</code></h3>

<p>This field contains the fingerprint filters for this DHCP range.</p>
<p>The appliance uses matching rules in these filters to select the address range
from which it assigns a lease.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-filterrule">Filter rule</a> struct array. |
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



#### fingerprint_filter_rules examples

<div class="field-examples" data-field-example="field-fingerprint-filter-rules">

Request body example:

```json
{
  "fingerprint_filter_rules": ["<fingerprint_filter_rules>"]
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "fingerprint_filter_rules": ["<fingerprint_filter_rules>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-high-water-mark">
<span id="high-water-mark"></span><span id="range-high-water-mark"></span><span id="range.high_water_mark"></span>

<h3 id="field-high-water-mark"><code>high_water_mark</code></h3>

<p>The percentage of DHCP range usage threshold above which range usage is not
expected and may warrant your attention. When the high watermark is reached, the
Infoblox appliance generates a syslog message and sends a warning (if enabled).</p>
<p>A number that specifies the percentage of allocated
addresses. The range is from 1 to 100.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 95 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>95</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### high_water_mark examples

<div class="field-examples" data-field-example="field-high-water-mark">

Request body example:

```json
{
  "high_water_mark": 10
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "high_water_mark": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-high-water-mark-reset">
<span id="high-water-mark-reset"></span><span id="range-high-water-mark-reset"></span><span id="range.high_water_mark_reset"></span>

<h3 id="field-high-water-mark-reset"><code>high_water_mark_reset</code></h3>

<p>The percentage of DHCP range usage below which the
corresponding SNMP trap is reset.</p>
<p>A number that specifies the percentage of allocated
addresses. The range is from 1 to 100. The high watermark
reset value must be lower than the high watermark value.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 85 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>85</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### high_water_mark_reset examples

<div class="field-examples" data-field-example="field-high-water-mark-reset">

Request body example:

```json
{
  "high_water_mark_reset": 10
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "high_water_mark_reset": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ignore-dhcp-option-list-request">
<span id="ignore-dhcp-option-list-request"></span><span id="range-ignore-dhcp-option-list-request"></span><span id="range.ignore_dhcp_option_list_request"></span>

<h3 id="field-ignore-dhcp-option-list-request"><code>ignore_dhcp_option_list_request</code></h3>

<p>If this field is set to False, the appliance returns all DHCP options the client
is eligible to receive, rather than only the list of options the client has
requested.</p>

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

<p>ignore_dhcp_option_list_request is associated with the field <a href="/reference/objects/range/#range-use-ignore-dhcp-option-list-request">use_ignore_dhcp_option_list_request</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ignore_dhcp_option_list_request examples

<div class="field-examples" data-field-example="field-ignore-dhcp-option-list-request">

Request body example:

```json
{
  "ignore_dhcp_option_list_request": true
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "ignore_dhcp_option_list_request": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ignore-id">
<span id="ignore-id"></span><span id="range-ignore-id"></span><span id="range.ignore_id"></span>

<h3 id="field-ignore-id"><code>ignore_id</code></h3>

<p>Indicates whether the appliance will ignore DHCP client IDs or
MAC addresses. Valid values are “NONE”, “CLIENT”, or “MACADDR”.
The default is “NONE”.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: CLIENT MACADDR NONE |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | NONE |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>NONE</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>ignore_id is associated with the field <a href="/reference/objects/range/#range-use-ignore-id">use_ignore_id</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ignore_id examples

<div class="field-examples" data-field-example="field-ignore-id">

Request body example:

```json
{
  "ignore_id": "<ignore_id>"
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "ignore_id": "<ignore_id>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ignore-mac-addresses">
<span id="ignore-mac-addresses"></span><span id="range-ignore-mac-addresses"></span><span id="range.ignore_mac_addresses"></span>

<h3 id="field-ignore-mac-addresses"><code>ignore_mac_addresses</code></h3>

<p>A list of MAC addresses the appliance will ignore.</p>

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



#### ignore_mac_addresses examples

<div class="field-examples" data-field-example="field-ignore-mac-addresses">

Request body example:

```json
{
  "ignore_mac_addresses": ["<ignore_mac_addresses>"]
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "ignore_mac_addresses": ["<ignore_mac_addresses>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-is-split-scope">
<span id="is-split-scope"></span><span id="range-is-split-scope"></span><span id="range.is_split_scope"></span>

<h3 id="field-is-split-scope"><code>is_split_scope</code></h3>

<p>This field will be ‘true’ if this particular range is part of a split scope.</p>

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

<p>The is_split_scope cannot be updated.</p>
<p>is_split_scope cannot be written.</p></div>

#### is_split_scope examples

<div class="field-examples" data-field-example="field-is-split-scope">

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "is_split_scope": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-known-clients">
<span id="known-clients"></span><span id="range-known-clients"></span><span id="range.known_clients"></span>

<h3 id="field-known-clients"><code>known_clients</code></h3>

<p>Permission for known clients. This can be ‘Allow’ or ‘Deny’. If set to ‘Deny’
known clients will be denied IP addresses.</p>
<p>Known clients include roaming hosts and clients with fixed addresses or DHCP
host entries. Unknown clients include clients that are not roaming hosts and
clients that do not have fixed addresses or DHCP host entries.</p>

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

<p>known_clients is associated with the field <a href="/reference/objects/range/#range-use-known-clients">use_known_clients</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### known_clients examples

<div class="field-examples" data-field-example="field-known-clients">

Request body example:

```json
{
  "known_clients": "<known_clients>"
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "known_clients": "<known_clients>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-lease-scavenge-time">
<span id="lease-scavenge-time"></span><span id="range-lease-scavenge-time"></span><span id="range.lease_scavenge_time"></span>

<h3 id="field-lease-scavenge-time"><code>lease_scavenge_time</code></h3>

<p>An integer that specifies the period of time (in seconds) that frees and backs
up leases remained in the database before they are automatically deleted. To
disable lease scavenging, set the parameter to -1. The minimum positive value
must be greater than 86400 seconds (1 day).</p>

| Attribute | Value |
|---|---|
| Type | Integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | -1 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>-1</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>lease_scavenge_time is associated with the field <a href="/reference/objects/range/#range-use-lease-scavenge-time">use_lease_scavenge_time</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### lease_scavenge_time examples

<div class="field-examples" data-field-example="field-lease-scavenge-time">

Request body example:

```json
{
  "lease_scavenge_time": 10
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "lease_scavenge_time": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-logic-filter-rules">
<span id="logic-filter-rules"></span><span id="range-logic-filter-rules"></span><span id="range.logic_filter_rules"></span>

<h3 id="field-logic-filter-rules"><code>logic_filter_rules</code></h3>

<p>This field contains the logic filters to be applied to this range.</p>
<p>This list corresponds to the match rules that are written to the dhcpd
configuration file.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-logicfilterrule">Logic Filter rule</a> struct array. |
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

<p>logic_filter_rules is associated with the field <a href="/reference/objects/range/#range-use-logic-filter-rules">use_logic_filter_rules</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### logic_filter_rules examples

<div class="field-examples" data-field-example="field-logic-filter-rules">

Request body example:

```json
{
  "logic_filter_rules": ["<logic_filter_rules>"]
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "logic_filter_rules": ["<logic_filter_rules>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-low-water-mark">
<span id="low-water-mark"></span><span id="range-low-water-mark"></span><span id="range.low_water_mark"></span>

<h3 id="field-low-water-mark"><code>low_water_mark</code></h3>

<p>The percentage of DHCP range usage below which the Infoblox
appliance generates a syslog message and sends a warning (if
enabled).</p>
<p>A number that specifies the percentage of allocated
addresses. The range is from 1 to 100.</p>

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



#### low_water_mark examples

<div class="field-examples" data-field-example="field-low-water-mark">

Request body example:

```json
{
  "low_water_mark": 10
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "low_water_mark": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-low-water-mark-reset">
<span id="low-water-mark-reset"></span><span id="range-low-water-mark-reset"></span><span id="range.low_water_mark_reset"></span>

<h3 id="field-low-water-mark-reset"><code>low_water_mark_reset</code></h3>

<p>The percentage of DHCP range usage threshold below which range usage is not
expected and may warrant your attention. When the low watermark is crossed, the
Infoblox appliance generates a syslog message and sends a warning (if enabled).</p>
<p>A number that specifies the percentage of allocated
addresses. The range is from 1 to 100. The low watermark
reset value must be higher than the low watermark value.</p>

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



#### low_water_mark_reset examples

<div class="field-examples" data-field-example="field-low-water-mark-reset">

Request body example:

```json
{
  "low_water_mark_reset": 10
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "low_water_mark_reset": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-mac-filter-rules">
<span id="mac-filter-rules"></span><span id="range-mac-filter-rules"></span><span id="range.mac_filter_rules"></span>

<h3 id="field-mac-filter-rules"><code>mac_filter_rules</code></h3>

<p>This field contains the MAC filters to be applied to this range.</p>
<p>The appliance uses the matching rules of these filters to select the
address range from which it assigns a lease.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-filterrule">Filter rule</a> struct array. |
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



#### mac_filter_rules examples

<div class="field-examples" data-field-example="field-mac-filter-rules">

Request body example:

```json
{
  "mac_filter_rules": ["<mac_filter_rules>"]
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "mac_filter_rules": ["<mac_filter_rules>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-member">
<span id="member"></span><span id="range-member"></span><span id="range.member"></span>

<h3 id="field-member"><code>member</code></h3>

<p>The member that will provide service for this range.</p>
<p><a href="/reference/objects/range/#range-server-association-type">server_association_type</a> needs to be set to ‘MEMBER’ if you want
the server specified here to serve the range.
For searching by this field you should use a HTTP method that contains a body
(POST or PUT) with <a href="/reference/structs/#struct-dhcpmember">Dhcp Member structure</a>
and the request should have option _method=GET.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-dhcpmember">Grid member serving DHCP</a> struct. |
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



#### member examples

<div class="field-examples" data-field-example="field-member">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/range?member=%3Cmember%3E
```

Request body example:

```json
{
  "member": {"value":"<member>"}
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "member": {"value":"<member>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-ad-user-data">
<span id="ms-ad-user-data"></span><span id="range-ms-ad-user-data"></span><span id="range.ms_ad_user_data"></span>

<h3 id="field-ms-ad-user-data"><code>ms_ad_user_data</code></h3>

<p>The Microsoft Active Directory user related information.</p>

| Attribute | Value |
|---|---|
| Type | An <a href="/reference/structs/#struct-msserver-aduser-data">Active Directory User Data</a> struct. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The ms_ad_user_data cannot be updated.</p>
<p>ms_ad_user_data cannot be written.</p></div>

#### ms_ad_user_data examples

<div class="field-examples" data-field-example="field-ms-ad-user-data">

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "ms_ad_user_data": {"value":"<ms_ad_user_data>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-options">
<span id="ms-options"></span><span id="range-ms-options"></span><span id="range.ms_options"></span>

<h3 id="field-ms-options"><code>ms_options</code></h3>

<p>This field contains the Microsoft DHCP options for this range.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-msdhcpoption">Microsoft DHCP Options</a> struct array. |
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

<p>ms_options is associated with the field <a href="/reference/objects/range/#range-use-ms-options">use_ms_options</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ms_options examples

<div class="field-examples" data-field-example="field-ms-options">

Request body example:

```json
{
  "ms_options": ["<ms_options>"]
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "ms_options": ["<ms_options>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-server">
<span id="ms-server"></span><span id="range-ms-server"></span><span id="range.ms_server"></span>

<h3 id="field-ms-server"><code>ms_server</code></h3>

<p>The Microsoft server that will provide service for this range.</p>
<p><a href="/reference/objects/range/#range-server-association-type">server_association_type</a> needs to be set to ‘MS_SERVER’ if you want
the server specified here to serve the range.
For searching by this field you should use a HTTP method that contains a body
(POST or PUT) with <a href="/reference/structs/#struct-msdhcpserver">MS DHCP server structure</a>
and the request should have option _method=GET.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-msdhcpserver">MS DHCP server</a> struct. |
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



#### ms_server examples

<div class="field-examples" data-field-example="field-ms-server">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/range?ms_server=%3Cms_server%3E
```

Request body example:

```json
{
  "ms_server": {"value":"<ms_server>"}
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "ms_server": {"value":"<ms_server>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-nac-filter-rules">
<span id="nac-filter-rules"></span><span id="range-nac-filter-rules"></span><span id="range.nac_filter_rules"></span>

<h3 id="field-nac-filter-rules"><code>nac_filter_rules</code></h3>

<p>This field contains the NAC filters to be applied to this range.</p>
<p>The appliance uses the matching rules of these filters to select the
address range from which it assigns a lease.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-filterrule">Filter rule</a> struct array. |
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



#### nac_filter_rules examples

<div class="field-examples" data-field-example="field-nac-filter-rules">

Request body example:

```json
{
  "nac_filter_rules": ["<nac_filter_rules>"]
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "nac_filter_rules": ["<nac_filter_rules>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="range-name"></span><span id="range.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>This field contains the name of the Microsoft scope.</p>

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



#### name examples

<div class="field-examples" data-field-example="field-name">

Request body example:

```json
{
  "name": "<name>"
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-network">
<span id="network"></span><span id="range-network"></span><span id="range.network"></span>

<h3 id="field-network"><code>network</code></h3>

<p>The network to which this range belongs, in <a href="/reference/glossary/#glossary-ipv4addr">IPv4 Address</a>/<a href="/reference/glossary/#glossary-cidr">CIDR</a>
format.</p>

| Attribute | Value |
|---|---|
| Type | String. |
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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The network is part of the base object.</p></div>

#### network examples

<div class="field-examples" data-field-example="field-network">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/range?network=%3Cnetwork%3E
```

Request body example:

```json
{
  "network": "192.0.2.0/24"
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "network": "192.0.2.0/24"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-network-view">
<span id="network-view"></span><span id="range-network-view"></span><span id="range.network_view"></span>

<h3 id="field-network-view"><code>network_view</code></h3>

<p>The name of the network view in which this range resides.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | The default network view |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>The default network view</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The network_view is part of the base object.</p></div>

#### network_view examples

<div class="field-examples" data-field-example="field-network-view">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/range?network_view=%3Cnetwork_view%3E
```

Request body example:

```json
{
  "network_view": "<network_view>"
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "network_view": "<network_view>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-nextserver">
<span id="nextserver"></span><span id="range-nextserver"></span><span id="range.nextserver"></span>

<h3 id="field-nextserver"><code>nextserver</code></h3>

<p>The name in <a href="/reference/glossary/#glossary-fqdn">FQDN</a> and/or <a href="/reference/glossary/#glossary-ipv4addr">IPv4 Address</a> of the next
server that the host needs to boot.</p>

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

<p>nextserver is associated with the field <a href="/reference/objects/range/#range-use-nextserver">use_nextserver</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### nextserver examples

<div class="field-examples" data-field-example="field-nextserver">

Request body example:

```json
{
  "nextserver": "<nextserver>"
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "nextserver": "<nextserver>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-option-filter-rules">
<span id="option-filter-rules"></span><span id="range-option-filter-rules"></span><span id="range.option_filter_rules"></span>

<h3 id="field-option-filter-rules"><code>option_filter_rules</code></h3>

<p>This field contains the Option filters to be applied to this range.</p>
<p>The appliance uses the matching rules of these filters to select the
address range from which it assigns a lease.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-filterrule">Filter rule</a> struct array. |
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



#### option_filter_rules examples

<div class="field-examples" data-field-example="field-option-filter-rules">

Request body example:

```json
{
  "option_filter_rules": ["<option_filter_rules>"]
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "option_filter_rules": ["<option_filter_rules>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-options">
<span id="options"></span><span id="range-options"></span><span id="range.options"></span>

<h3 id="field-options"><code>options</code></h3>

<p>An array of <a href="/reference/structs/#struct-dhcpoption">DHCP option</a> structs
that lists the DHCP options associated with the object.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-dhcpoption">DHCP option</a> struct array. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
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

<p>options is associated with the field <a href="/reference/objects/range/#range-use-options">use_options</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### options examples

<div class="field-examples" data-field-example="field-options">

Request body example:

```json
{
  "options": ["<options>"]
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "options": ["<options>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-port-control-blackout-setting">
<span id="port-control-blackout-setting"></span><span id="range-port-control-blackout-setting"></span><span id="range.port_control_blackout_setting"></span>

<h3 id="field-port-control-blackout-setting"><code>port_control_blackout_setting</code></h3>

<p>The port control blackout setting for this range.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-properties-blackoutsetting">Blackout Setting</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>{&#39;enable_blackout&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>port_control_blackout_setting is associated with the field <a href="/reference/objects/range/#range-use-blackout-setting">use_blackout_setting</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### port_control_blackout_setting examples

<div class="field-examples" data-field-example="field-port-control-blackout-setting">

Request body example:

```json
{
  "port_control_blackout_setting": {"value":"<port_control_blackout_setting>"}
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "port_control_blackout_setting": {"value":"<port_control_blackout_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-pxe-lease-time">
<span id="pxe-lease-time"></span><span id="range-pxe-lease-time"></span><span id="range.pxe_lease_time"></span>

<h3 id="field-pxe-lease-time"><code>pxe_lease_time</code></h3>

<p>The PXE lease time value of a DHCP Range object. Some hosts use PXE
(Preboot Execution Environment) to boot remotely from a server. To
better manage your IP resources, set a different lease time for PXE
boot requests. You can configure the DHCP server to allocate an IP
address with a shorter lease time to hosts that send PXE boot
requests, so IP addresses are not leased longer than necessary.</p>
<p>A <a href="/reference/glossary/#glossary-uint">32-bit unsigned integer</a> that represents the duration, in seconds, for which the
update is cached. Zero indicates that the update is not cached.</p>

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

<p>pxe_lease_time is associated with the field <a href="/reference/objects/range/#range-use-pxe-lease-time">use_pxe_lease_time</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### pxe_lease_time examples

<div class="field-examples" data-field-example="field-pxe-lease-time">

Request body example:

```json
{
  "pxe_lease_time": 10
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "pxe_lease_time": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-recycle-leases">
<span id="recycle-leases"></span><span id="range-recycle-leases"></span><span id="range.recycle_leases"></span>

<h3 id="field-recycle-leases"><code>recycle_leases</code></h3>

<p>If the field is set to True, the leases are kept in the Recycle Bin until one
week after expiration. Otherwise, the leases are permanently deleted.</p>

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

<p>recycle_leases is associated with the field <a href="/reference/objects/range/#range-use-recycle-leases">use_recycle_leases</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### recycle_leases examples

<div class="field-examples" data-field-example="field-recycle-leases">

Request body example:

```json
{
  "recycle_leases": true
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "recycle_leases": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-relay-agent-filter-rules">
<span id="relay-agent-filter-rules"></span><span id="range-relay-agent-filter-rules"></span><span id="range.relay_agent_filter_rules"></span>

<h3 id="field-relay-agent-filter-rules"><code>relay_agent_filter_rules</code></h3>

<p>This field contains the Relay Agent filters to be applied to this range.</p>
<p>The appliance uses the matching rules of these filters to select the
address range from which it assigns a lease.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-filterrule">Filter rule</a> struct array. |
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



#### relay_agent_filter_rules examples

<div class="field-examples" data-field-example="field-relay-agent-filter-rules">

Request body example:

```json
{
  "relay_agent_filter_rules": ["<relay_agent_filter_rules>"]
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "relay_agent_filter_rules": ["<relay_agent_filter_rules>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-restart-if-needed">
<span id="restart-if-needed"></span><span id="range-restart-if-needed"></span><span id="range.restart_if_needed"></span>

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

<section class="field-detail" aria-labelledby="field-same-port-control-discovery-blackout">
<span id="same-port-control-discovery-blackout"></span><span id="range-same-port-control-discovery-blackout"></span><span id="range.same_port_control_discovery_blackout"></span>

<h3 id="field-same-port-control-discovery-blackout"><code>same_port_control_discovery_blackout</code></h3>

<p>If the field is set to True, the discovery blackout setting will be
used for port control blackout setting.</p>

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

<p>same_port_control_discovery_blackout is associated with the field <a href="/reference/objects/range/#range-use-blackout-setting">use_blackout_setting</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### same_port_control_discovery_blackout examples

<div class="field-examples" data-field-example="field-same-port-control-discovery-blackout">

Request body example:

```json
{
  "same_port_control_discovery_blackout": true
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "same_port_control_discovery_blackout": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-server-association-type">
<span id="server-association-type"></span><span id="range-server-association-type"></span><span id="range.server_association_type"></span>

<h3 id="field-server-association-type"><code>server_association_type</code></h3>

<p>The type of server that is going to serve the range.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: FAILOVER MEMBER MS_FAILOVER MS_SERVER NONE |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | NONE |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>NONE</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### server_association_type examples

<div class="field-examples" data-field-example="field-server-association-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/range?server_association_type=%3Cserver_association_type%3E
```

Request body example:

```json
{
  "server_association_type": "<server_association_type>"
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "server_association_type": "<server_association_type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-split-member">
<span id="split-member"></span><span id="range-split-member"></span><span id="range.split_member"></span>

<h3 id="field-split-member"><code>split_member</code></h3>

<p>The Microsoft member to which the split scope is assigned. See
<a href="/reference/objects/range/#range-split-scope-exclusion-percent">split_scope_exclusion_percent</a> for more information</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-msdhcpserver">MS DHCP server</a> struct. |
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

<p>The split_member cannot be updated.</p>
<p>split_member is not readable.</p></div>

#### split_member examples

<div class="field-examples" data-field-example="field-split-member">

Request body example:

```json
{
  "split_member": {"value":"<split_member>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-split-scope-exclusion-percent">
<span id="split-scope-exclusion-percent"></span><span id="range-split-scope-exclusion-percent"></span><span id="range.split_scope_exclusion_percent"></span>

<h3 id="field-split-scope-exclusion-percent"><code>split_scope_exclusion_percent</code></h3>

<p>This field controls the percentage used when creating a split scope.</p>
<p>Valid values are numbers between 1 and 99. If the value is 40, it means that the
top 40% of the exclusion will be created on the DHCP range assigned to
<a href="/reference/objects/range/#range-ms-server">ms_server</a> and the lower 60% of the range will be assigned to DHCP range
assigned to <a href="/reference/objects/range/#range-split-member">split_member</a></p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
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

<p>The split_scope_exclusion_percent cannot be updated.</p>
<p>split_scope_exclusion_percent is not readable.</p></div>

#### split_scope_exclusion_percent examples

<div class="field-examples" data-field-example="field-split-scope-exclusion-percent">

Request body example:

```json
{
  "split_scope_exclusion_percent": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-start-addr">
<span id="start-addr"></span><span id="range-start-addr"></span><span id="range.start_addr"></span>

<h3 id="field-start-addr"><code>start_addr</code></h3>

<p>The <a href="/reference/glossary/#glossary-ipv4addr">IPv4 Address</a> starting address of the range.</p>

| Attribute | Value |
|---|---|
| Type | String. |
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

<p>The start_addr is part of the base object.</p></div>

#### start_addr examples

<div class="field-examples" data-field-example="field-start-addr">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/range?start_addr=%3Cstart_addr%3E
```

Request body example:

```json
{
  "start_addr": "192.0.2.10"
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "start_addr": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-static-hosts">
<span id="static-hosts"></span><span id="range-static-hosts"></span><span id="range.static_hosts"></span>

<h3 id="field-static-hosts"><code>static_hosts</code></h3>

<p>The number of static DHCP addresses configured in the range.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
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
  "_ref": "range/<object-reference>",
  "static_hosts": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-subscribe-settings">
<span id="subscribe-settings"></span><span id="range-subscribe-settings"></span><span id="range.subscribe_settings"></span>

<h3 id="field-subscribe-settings"><code>subscribe_settings</code></h3>

<p>The DHCP Range Cisco ISE subscribe settings.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-ciscoise-subscribesetting">Cisco ISE subscribe settings struct</a> struct. |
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

<p>subscribe_settings is associated with the field <a href="/reference/objects/range/#range-use-subscribe-settings">use_subscribe_settings</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### subscribe_settings examples

<div class="field-examples" data-field-example="field-subscribe-settings">

Request body example:

```json
{
  "subscribe_settings": {"value":"<subscribe_settings>"}
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "subscribe_settings": {"value":"<subscribe_settings>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-template">
<span id="template"></span><span id="range-template"></span><span id="range.template"></span>

<h3 id="field-template"><code>template</code></h3>

<p>If set on creation, the range will be created according to the
values specified in the named template.</p>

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

<p>The template cannot be updated.</p>
<p>template is not readable.</p></div>

#### template examples

<div class="field-examples" data-field-example="field-template">

Request body example:

```json
{
  "template": "<template>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-total-hosts">
<span id="total-hosts"></span><span id="range-total-hosts"></span><span id="range.total_hosts"></span>

<h3 id="field-total-hosts"><code>total_hosts</code></h3>

<p>The total number of DHCP addresses configured in the range.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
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
  "_ref": "range/<object-reference>",
  "total_hosts": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-unknown-clients">
<span id="unknown-clients"></span><span id="range-unknown-clients"></span><span id="range.unknown_clients"></span>

<h3 id="field-unknown-clients"><code>unknown_clients</code></h3>

<p>Permission for unknown clients. This can be ‘Allow’ or ‘Deny’. If set to ‘Deny’,
unknown clients will be denied IP addresses.</p>
<p>Known clients include roaming hosts and clients with fixed addresses or DHCP
host entries. Unknown clients include clients that are not roaming hosts and
clients that do not have fixed addresses or DHCP host entries.</p>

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

<p>unknown_clients is associated with the field <a href="/reference/objects/range/#range-use-unknown-clients">use_unknown_clients</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### unknown_clients examples

<div class="field-examples" data-field-example="field-unknown-clients">

Request body example:

```json
{
  "unknown_clients": "<unknown_clients>"
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "unknown_clients": "<unknown_clients>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-update-dns-on-lease-renewal">
<span id="update-dns-on-lease-renewal"></span><span id="range-update-dns-on-lease-renewal"></span><span id="range.update_dns_on_lease_renewal"></span>

<h3 id="field-update-dns-on-lease-renewal"><code>update_dns_on_lease_renewal</code></h3>

<p>This field controls whether the DHCP server updates DNS when a DHCP
lease is renewed.</p>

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

<p>update_dns_on_lease_renewal is associated with the field <a href="/reference/objects/range/#range-use-update-dns-on-lease-renewal">use_update_dns_on_lease_renewal</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### update_dns_on_lease_renewal examples

<div class="field-examples" data-field-example="field-update-dns-on-lease-renewal">

Request body example:

```json
{
  "update_dns_on_lease_renewal": true
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "update_dns_on_lease_renewal": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-blackout-setting">
<span id="use-blackout-setting"></span><span id="range-use-blackout-setting"></span><span id="range.use_blackout_setting"></span>

<h3 id="field-use-blackout-setting"><code>use_blackout_setting</code></h3>

<p>Use flag for: discovery_blackout_setting
, port_control_blackout_setting, same_port_control_discovery_blackout</p>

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



#### use_blackout_setting examples

<div class="field-examples" data-field-example="field-use-blackout-setting">

Request body example:

```json
{
  "use_blackout_setting": true
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "use_blackout_setting": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-bootfile">
<span id="use-bootfile"></span><span id="range-use-bootfile"></span><span id="range.use_bootfile"></span>

<h3 id="field-use-bootfile"><code>use_bootfile</code></h3>

<p>Use flag for: bootfile</p>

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



#### use_bootfile examples

<div class="field-examples" data-field-example="field-use-bootfile">

Request body example:

```json
{
  "use_bootfile": true
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "use_bootfile": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-bootserver">
<span id="use-bootserver"></span><span id="range-use-bootserver"></span><span id="range.use_bootserver"></span>

<h3 id="field-use-bootserver"><code>use_bootserver</code></h3>

<p>Use flag for: bootserver</p>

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



#### use_bootserver examples

<div class="field-examples" data-field-example="field-use-bootserver">

Request body example:

```json
{
  "use_bootserver": true
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "use_bootserver": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ddns-domainname">
<span id="use-ddns-domainname"></span><span id="range-use-ddns-domainname"></span><span id="range.use_ddns_domainname"></span>

<h3 id="field-use-ddns-domainname"><code>use_ddns_domainname</code></h3>

<p>Use flag for: ddns_domainname</p>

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



#### use_ddns_domainname examples

<div class="field-examples" data-field-example="field-use-ddns-domainname">

Request body example:

```json
{
  "use_ddns_domainname": true
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "use_ddns_domainname": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ddns-generate-hostname">
<span id="use-ddns-generate-hostname"></span><span id="range-use-ddns-generate-hostname"></span><span id="range.use_ddns_generate_hostname"></span>

<h3 id="field-use-ddns-generate-hostname"><code>use_ddns_generate_hostname</code></h3>

<p>Use flag for: ddns_generate_hostname</p>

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



#### use_ddns_generate_hostname examples

<div class="field-examples" data-field-example="field-use-ddns-generate-hostname">

Request body example:

```json
{
  "use_ddns_generate_hostname": true
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "use_ddns_generate_hostname": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-deny-bootp">
<span id="use-deny-bootp"></span><span id="range-use-deny-bootp"></span><span id="range.use_deny_bootp"></span>

<h3 id="field-use-deny-bootp"><code>use_deny_bootp</code></h3>

<p>Use flag for: deny_bootp</p>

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



#### use_deny_bootp examples

<div class="field-examples" data-field-example="field-use-deny-bootp">

Request body example:

```json
{
  "use_deny_bootp": true
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "use_deny_bootp": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-discovery-basic-polling-settings">
<span id="use-discovery-basic-polling-settings"></span><span id="range-use-discovery-basic-polling-settings"></span><span id="range.use_discovery_basic_polling_settings"></span>

<h3 id="field-use-discovery-basic-polling-settings"><code>use_discovery_basic_polling_settings</code></h3>

<p>Use flag for: discovery_basic_poll_settings</p>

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



#### use_discovery_basic_polling_settings examples

<div class="field-examples" data-field-example="field-use-discovery-basic-polling-settings">

Request body example:

```json
{
  "use_discovery_basic_polling_settings": true
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "use_discovery_basic_polling_settings": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-email-list">
<span id="use-email-list"></span><span id="range-use-email-list"></span><span id="range.use_email_list"></span>

<h3 id="field-use-email-list"><code>use_email_list</code></h3>

<p>Use flag for: email_list</p>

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



#### use_email_list examples

<div class="field-examples" data-field-example="field-use-email-list">

Request body example:

```json
{
  "use_email_list": true
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "use_email_list": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-enable-ddns">
<span id="use-enable-ddns"></span><span id="range-use-enable-ddns"></span><span id="range.use_enable_ddns"></span>

<h3 id="field-use-enable-ddns"><code>use_enable_ddns</code></h3>

<p>Use flag for: enable_ddns</p>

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



#### use_enable_ddns examples

<div class="field-examples" data-field-example="field-use-enable-ddns">

Request body example:

```json
{
  "use_enable_ddns": true
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "use_enable_ddns": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-enable-dhcp-thresholds">
<span id="use-enable-dhcp-thresholds"></span><span id="range-use-enable-dhcp-thresholds"></span><span id="range.use_enable_dhcp_thresholds"></span>

<h3 id="field-use-enable-dhcp-thresholds"><code>use_enable_dhcp_thresholds</code></h3>

<p>Use flag for: enable_dhcp_thresholds</p>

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



#### use_enable_dhcp_thresholds examples

<div class="field-examples" data-field-example="field-use-enable-dhcp-thresholds">

Request body example:

```json
{
  "use_enable_dhcp_thresholds": true
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "use_enable_dhcp_thresholds": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-enable-discovery">
<span id="use-enable-discovery"></span><span id="range-use-enable-discovery"></span><span id="range.use_enable_discovery"></span>

<h3 id="field-use-enable-discovery"><code>use_enable_discovery</code></h3>

<p>Use flag for: discovery_member
, enable_discovery</p>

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



#### use_enable_discovery examples

<div class="field-examples" data-field-example="field-use-enable-discovery">

Request body example:

```json
{
  "use_enable_discovery": true
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "use_enable_discovery": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-enable-ifmap-publishing">
<span id="use-enable-ifmap-publishing"></span><span id="range-use-enable-ifmap-publishing"></span><span id="range.use_enable_ifmap_publishing"></span>

<h3 id="field-use-enable-ifmap-publishing"><code>use_enable_ifmap_publishing</code></h3>

<p>Use flag for: enable_ifmap_publishing</p>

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



#### use_enable_ifmap_publishing examples

<div class="field-examples" data-field-example="field-use-enable-ifmap-publishing">

Request body example:

```json
{
  "use_enable_ifmap_publishing": true
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "use_enable_ifmap_publishing": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ignore-dhcp-option-list-request">
<span id="use-ignore-dhcp-option-list-request"></span><span id="range-use-ignore-dhcp-option-list-request"></span><span id="range.use_ignore_dhcp_option_list_request"></span>

<h3 id="field-use-ignore-dhcp-option-list-request"><code>use_ignore_dhcp_option_list_request</code></h3>

<p>Use flag for: ignore_dhcp_option_list_request</p>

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



#### use_ignore_dhcp_option_list_request examples

<div class="field-examples" data-field-example="field-use-ignore-dhcp-option-list-request">

Request body example:

```json
{
  "use_ignore_dhcp_option_list_request": true
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "use_ignore_dhcp_option_list_request": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ignore-id">
<span id="use-ignore-id"></span><span id="range-use-ignore-id"></span><span id="range.use_ignore_id"></span>

<h3 id="field-use-ignore-id"><code>use_ignore_id</code></h3>

<p>Use flag for: ignore_id</p>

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



#### use_ignore_id examples

<div class="field-examples" data-field-example="field-use-ignore-id">

Request body example:

```json
{
  "use_ignore_id": true
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "use_ignore_id": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-known-clients">
<span id="use-known-clients"></span><span id="range-use-known-clients"></span><span id="range.use_known_clients"></span>

<h3 id="field-use-known-clients"><code>use_known_clients</code></h3>

<p>Use flag for: known_clients</p>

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



#### use_known_clients examples

<div class="field-examples" data-field-example="field-use-known-clients">

Request body example:

```json
{
  "use_known_clients": true
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "use_known_clients": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-lease-scavenge-time">
<span id="use-lease-scavenge-time"></span><span id="range-use-lease-scavenge-time"></span><span id="range.use_lease_scavenge_time"></span>

<h3 id="field-use-lease-scavenge-time"><code>use_lease_scavenge_time</code></h3>

<p>Use flag for: lease_scavenge_time</p>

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



#### use_lease_scavenge_time examples

<div class="field-examples" data-field-example="field-use-lease-scavenge-time">

Request body example:

```json
{
  "use_lease_scavenge_time": true
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "use_lease_scavenge_time": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-logic-filter-rules">
<span id="use-logic-filter-rules"></span><span id="range-use-logic-filter-rules"></span><span id="range.use_logic_filter_rules"></span>

<h3 id="field-use-logic-filter-rules"><code>use_logic_filter_rules</code></h3>

<p>Use flag for: logic_filter_rules</p>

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



#### use_logic_filter_rules examples

<div class="field-examples" data-field-example="field-use-logic-filter-rules">

Request body example:

```json
{
  "use_logic_filter_rules": true
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "use_logic_filter_rules": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ms-options">
<span id="use-ms-options"></span><span id="range-use-ms-options"></span><span id="range.use_ms_options"></span>

<h3 id="field-use-ms-options"><code>use_ms_options</code></h3>

<p>Use flag for: ms_options</p>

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



#### use_ms_options examples

<div class="field-examples" data-field-example="field-use-ms-options">

Request body example:

```json
{
  "use_ms_options": true
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "use_ms_options": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-nextserver">
<span id="use-nextserver"></span><span id="range-use-nextserver"></span><span id="range.use_nextserver"></span>

<h3 id="field-use-nextserver"><code>use_nextserver</code></h3>

<p>Use flag for: nextserver</p>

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



#### use_nextserver examples

<div class="field-examples" data-field-example="field-use-nextserver">

Request body example:

```json
{
  "use_nextserver": true
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "use_nextserver": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-options">
<span id="use-options"></span><span id="range-use-options"></span><span id="range.use_options"></span>

<h3 id="field-use-options"><code>use_options</code></h3>

<p>Use flag for: options</p>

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



#### use_options examples

<div class="field-examples" data-field-example="field-use-options">

Request body example:

```json
{
  "use_options": true
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "use_options": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-pxe-lease-time">
<span id="use-pxe-lease-time"></span><span id="range-use-pxe-lease-time"></span><span id="range.use_pxe_lease_time"></span>

<h3 id="field-use-pxe-lease-time"><code>use_pxe_lease_time</code></h3>

<p>Use flag for: pxe_lease_time</p>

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



#### use_pxe_lease_time examples

<div class="field-examples" data-field-example="field-use-pxe-lease-time">

Request body example:

```json
{
  "use_pxe_lease_time": true
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "use_pxe_lease_time": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-recycle-leases">
<span id="use-recycle-leases"></span><span id="range-use-recycle-leases"></span><span id="range.use_recycle_leases"></span>

<h3 id="field-use-recycle-leases"><code>use_recycle_leases</code></h3>

<p>Use flag for: recycle_leases</p>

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



#### use_recycle_leases examples

<div class="field-examples" data-field-example="field-use-recycle-leases">

Request body example:

```json
{
  "use_recycle_leases": true
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "use_recycle_leases": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-subscribe-settings">
<span id="use-subscribe-settings"></span><span id="range-use-subscribe-settings"></span><span id="range.use_subscribe_settings"></span>

<h3 id="field-use-subscribe-settings"><code>use_subscribe_settings</code></h3>

<p>Use flag for: subscribe_settings</p>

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



#### use_subscribe_settings examples

<div class="field-examples" data-field-example="field-use-subscribe-settings">

Request body example:

```json
{
  "use_subscribe_settings": true
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "use_subscribe_settings": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-unknown-clients">
<span id="use-unknown-clients"></span><span id="range-use-unknown-clients"></span><span id="range.use_unknown_clients"></span>

<h3 id="field-use-unknown-clients"><code>use_unknown_clients</code></h3>

<p>Use flag for: unknown_clients</p>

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



#### use_unknown_clients examples

<div class="field-examples" data-field-example="field-use-unknown-clients">

Request body example:

```json
{
  "use_unknown_clients": true
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "use_unknown_clients": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-update-dns-on-lease-renewal">
<span id="use-update-dns-on-lease-renewal"></span><span id="range-use-update-dns-on-lease-renewal"></span><span id="range.use_update_dns_on_lease_renewal"></span>

<h3 id="field-use-update-dns-on-lease-renewal"><code>use_update_dns_on_lease_renewal</code></h3>

<p>Use flag for: update_dns_on_lease_renewal</p>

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



#### use_update_dns_on_lease_renewal examples

<div class="field-examples" data-field-example="field-use-update-dns-on-lease-renewal">

Request body example:

```json
{
  "use_update_dns_on_lease_renewal": true
}
```

Response field example:

```json
{
  "_ref": "range/<object-reference>",
  "use_update_dns_on_lease_renewal": true
}
```

</div>

</section>

<div class="callout info"><strong>Function calls:</strong> Call object functions with <code>POST</code> and the method-specific <code>_function</code> option. Supply documented input fields either as query arguments or in the request body, but not both. See the <a href="/getting-started/methods/#function-calls">function-call method guide</a> for the general request pattern; the function sections below remain the authoritative source for object-specific inputs, outputs, and restrictions.</div>

<section id="function-calls">
<h2>Function Calls</h2>
<section id="next-available-ip">
<a id="range-next-available-ip"></a><h3>next_available_ip</h3>
<p>This function retrieves the next available IP in the range.</p>
<p>This function supports multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>exclude</strong> ( String array. )
A list of IP addresses to exclude.</p>
<p><strong>num</strong> ( Unsigned integer. )
The number of IP addresses you are requesting.</p>
<p><strong>Output fields</strong></p>
<p><strong>ips</strong> ( String array. )
The requested IP addresses.</p>
</section>
</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-516-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-516-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-516-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-516-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-516-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-516-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-516-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-516-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-516-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-516-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-516-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-516-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-516-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-516-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/range?_return_fields=comment%2Cend_addr%2Cnetwork%2Cnetwork_view&_max_results=25"
```

</div>
<div id="tabs-516-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-516-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/range?_return_fields=comment%2Cend_addr%2Cnetwork%2Cnetwork_view&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-516-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-516-python-tab" data-language="python">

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
    "range",
    params={"_return_fields": "comment,end_addr,network,network_view", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-516-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-516-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/range?_return_fields=comment%2Cend_addr%2Cnetwork%2Cnetwork_view&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-516-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-516-go-tab" data-language="go">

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

    object := newWAPIObject("range", []string{"comment", "end_addr", "network", "network_view"}, nil)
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
<div id="tabs-516-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-516-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/range", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "comment,end_addr,network,network_view"), ("_max_results", "25")])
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
https://GRID_HOST/wapi/v2.13.7/range?comment%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

### Create example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-517-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-517-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-517-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-517-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-517-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-517-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-517-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-517-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-517-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-517-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-517-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-517-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-517-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-517-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "end_addr": "<end_addr>",   "start_addr": "<start_addr>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/range"
```

</div>
<div id="tabs-517-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-517-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "end_addr": "<end_addr>",   "start_addr": "<start_addr>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/range"
```

</div>
<div id="tabs-517-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-517-python-tab" data-language="python">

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
  "end_addr": "<end_addr>",
  "start_addr": "<start_addr>"
}

# Create operations target the object collection endpoint.
response = wapi.post("range", json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-517-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-517-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "end_addr": "<end_addr>",
  "start_addr": "<start_addr>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/range"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-517-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-517-go-tab" data-language="go">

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
  "end_addr": "<end_addr>",
  "start_addr": "<start_addr>"
}`
    payload := map[string]interface{}{}
    if err := json.Unmarshal([]byte(payloadJSON), &payload); err != nil {
        panic(err)
    }

    object := newWAPIObject("range", nil, payload)
    ref, err := conn.CreateObject(object)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-517-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-517-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/range", host);
    let payload: Value = serde_json::from_str(r#"{
  "end_addr": "<end_addr>",
  "start_addr": "<start_addr>"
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
<button id="tabs-518-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-518-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-518-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-518-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-518-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-518-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-518-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-518-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-518-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-518-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-518-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-518-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-518-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-518-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "always_update_dns": true,   "bootfile": "<bootfile>" }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-518-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-518-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "always_update_dns": true,   "bootfile": "<bootfile>" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-518-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-518-python-tab" data-language="python">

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
  "always_update_dns": True,
  "bootfile": "<bootfile>"
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-518-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-518-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "always_update_dns": true,
  "bootfile": "<bootfile>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-518-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-518-go-tab" data-language="go">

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
  "always_update_dns": true,
  "bootfile": "<bootfile>"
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
<div id="tabs-518-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-518-rust-tab" data-language="rust">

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
  "always_update_dns": true,
  "bootfile": "<bootfile>"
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
<button id="tabs-519-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-519-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-519-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-519-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-519-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-519-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-519-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-519-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-519-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-519-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-519-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-519-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-519-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-519-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-519-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-519-bash-tab" data-language="bash">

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
<div id="tabs-519-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-519-python-tab" data-language="python">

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
<div id="tabs-519-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-519-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-519-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-519-go-tab" data-language="go">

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
<div id="tabs-519-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-519-rust-tab" data-language="rust">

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
    "_ref": "range/<object-reference>",
    "always_update_dns": true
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
<tr class="row-even"><td><p>always_update_dns</p></td>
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
<tr class="row-odd"><td><p>cloud_info</p></td>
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
<tr class="row-odd"><td><p>deny_all_clients</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>deny_bootp</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dhcp_utilization</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dhcp_utilization_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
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
<tr class="row-even"><td><p>discover_now_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>discovery_basic_poll_settings</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>discovery_blackout_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>discovery_member</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dynamic_hosts</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>email_list</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_ddns</p></td>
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
<tr class="row-even"><td><p>enable_discovery</p></td>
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
<tr class="row-even"><td><p>enable_ifmap_publishing</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_immediate_discovery</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_pxe_lease_time</p></td>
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
<tr class="row-even"><td><p>end_addr</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-odd"><td><p>endpoint_sources</p></td>
<td><p>[obj]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>exclude</p></td>
<td><p>[struct]</p></td>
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
<tr class="row-even"><td><p>failover_association</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>fingerprint_filter_rules</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>high_water_mark</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>high_water_mark_reset</p></td>
<td><p>Unsigned int</p></td>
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
<tr class="row-odd"><td><p>is_split_scope</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>known_clients</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>lease_scavenge_time</p></td>
<td><p>Integer</p></td>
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
<tr class="row-odd"><td><p>mac_filter_rules</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>member</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>ms_ad_user_data</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ms_options</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ms_server</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>nac_filter_rules</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>network</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-odd"><td><p>network_view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>nextserver</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>option_filter_rules</p></td>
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
<tr class="row-odd"><td><p>port_control_blackout_setting</p></td>
<td><p>struct</p></td>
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
<tr class="row-even"><td><p>relay_agent_filter_rules</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>restart_if_needed</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>same_port_control_discovery_blackout</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>server_association_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>split_member</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>split_scope_exclusion_percent</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>start_addr</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-odd"><td><p>static_hosts</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>subscribe_settings</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>template</p></td>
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
<tr class="row-odd"><td><p>unknown_clients</p></td>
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
<tr class="row-odd"><td><p>use_blackout_setting</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_bootfile</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_bootserver</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ddns_domainname</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ddns_generate_hostname</p></td>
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
<tr class="row-odd"><td><p>use_discovery_basic_polling_settings</p></td>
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
<tr class="row-odd"><td><p>use_enable_discovery</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_enable_ifmap_publishing</p></td>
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
<tr class="row-odd"><td><p>use_known_clients</p></td>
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
<tr class="row-odd"><td><p>use_logic_filter_rules</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ms_options</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_nextserver</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_options</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_pxe_lease_time</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_recycle_leases</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_subscribe_settings</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_unknown_clients</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_update_dns_on_lease_renewal</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
