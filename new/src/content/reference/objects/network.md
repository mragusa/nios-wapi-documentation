---
layout: "layouts/object.njk"
title: "network : DHCP Network object."
objectName: "network"
objectTitle: "DHCP Network object"
description: "When DHCP services are configured on an appliance, the network that it serves must be defined. After a network is created, you can either create all the subnets individually, or create a parent network that encompasses the subnets."
sourcePath: "objects/network.html"
permalink: "/reference/objects/network/index.html"
---

<span id="module-network"></span><span id="network-dhcp-network-object"></span>

## Object reference

<p>References to network are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of a network object reference has the following components:</p>
<blockquote><ul>
<li><p>Address of the network</p></li>
<li><p>CIDR of the network</p></li>
<li><p>Name of the network view</p></li>
</ul>
</blockquote>
<p>Example: network/5ldHdvcmskMTEuMC4:10.0.0.0/8/external</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/network` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/network` | Create operation against the object collection. Request body contains writable fields. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |
| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

The legacy reference does not list object-level restrictions for this object.

## Required fields for create

- `network`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`authority`](#field-authority) | Bool. | Optional/conditional | Yes | Yes | No |
| [`auto_create_reversezone`](#field-auto-create-reversezone) | Bool. | Optional/conditional | No | Yes | No |
| [`bootfile`](#field-bootfile) | String. | Optional/conditional | Yes | Yes | No |
| [`bootserver`](#field-bootserver) | String. | Optional/conditional | Yes | Yes | No |
| [`cloud_info`](#field-cloud-info) | A/An <a href="/reference/structs/#struct-grid-cloudapi-info">Cloud Information</a> struct. | Optional/conditional | Yes | Yes | No |
| [`cloud_shared`](#field-cloud-shared) | Bool. | Optional/conditional | Yes | Yes | No |
| [`comment`](#field-comment) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`conflict_count`](#field-conflict-count) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`ddns_domainname`](#field-ddns-domainname) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`ddns_generate_hostname`](#field-ddns-generate-hostname) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ddns_server_always_updates`](#field-ddns-server-always-updates) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ddns_ttl`](#field-ddns-ttl) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`ddns_update_fixed_addresses`](#field-ddns-update-fixed-addresses) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ddns_use_option81`](#field-ddns-use-option81) | Bool. | Optional/conditional | Yes | Yes | No |
| [`delete_reason`](#field-delete-reason) | String. | Optional/conditional | No | Yes | No |
| [`deny_bootp`](#field-deny-bootp) | Bool. | Optional/conditional | Yes | Yes | No |
| [`dhcp_utilization`](#field-dhcp-utilization) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`dhcp_utilization_status`](#field-dhcp-utilization-status) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>FULL</p></li> <li><p>HIGH</p></li> <li><p>LOW</p></li> <li><p>NORMAL</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | No |
| [`disable`](#field-disable) | Bool. | Optional/conditional | Yes | Yes | No |
| [`discover_now_status`](#field-discover-now-status) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>COMPLETE</p></li> <li><p>FAILED</p></li> <li><p>NONE</p></li> <li><p>PENDING</p></li> <li><p>RUNNING</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | No |
| [`discovered_bgp_as`](#field-discovered-bgp-as) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`discovered_bridge_domain`](#field-discovered-bridge-domain) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`discovered_tenant`](#field-discovered-tenant) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`discovered_vlan_id`](#field-discovered-vlan-id) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`discovered_vlan_name`](#field-discovered-vlan-name) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`discovered_vrf_description`](#field-discovered-vrf-description) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`discovered_vrf_name`](#field-discovered-vrf-name) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`discovered_vrf_rd`](#field-discovered-vrf-rd) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`discovery_basic_poll_settings`](#field-discovery-basic-poll-settings) | A/An <a href="/reference/structs/#struct-discovery-basicpollsettings">Basic Poll Settings</a> struct. | Optional/conditional | Yes | Yes | No |
| [`discovery_blackout_setting`](#field-discovery-blackout-setting) | A/An <a href="/reference/structs/#struct-properties-blackoutsetting">Blackout Setting</a> struct. | Optional/conditional | Yes | Yes | No |
| [`discovery_engine_type`](#field-discovery-engine-type) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>NETMRI</p></li> <li><p>NETWORK_INSIGHT</p></li> <li><p>NONE</p></li> <li><p>UNKNOWN</p></li> <li><p>VDISCOVERY</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | Yes |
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
| [`endpoint_sources`](#field-endpoint-sources) | A/An <a href="#legacy-link">pxgrid:endpoint</a> object array.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | No | No |
| [`extattrs`](#field-extattrs) | Extensible attributes.</p> <p>This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. | Optional/conditional | Yes | Yes | Yes |
| [`federated_realms`](#field-federated-realms) | A/An <a href="/reference/structs/#struct-federatedrealm">Federated Realms</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`high_water_mark`](#field-high-water-mark) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`high_water_mark_reset`](#field-high-water-mark-reset) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`ignore_dhcp_option_list_request`](#field-ignore-dhcp-option-list-request) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ignore_id`](#field-ignore-id) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>CLIENT</p></li> <li><p>MACADDR</p></li> <li><p>NONE</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`ignore_mac_addresses`](#field-ignore-mac-addresses) | String array. | Optional/conditional | Yes | Yes | No |
| [`ipam_email_addresses`](#field-ipam-email-addresses) | String array. | Optional/conditional | Yes | Yes | No |
| [`ipam_threshold_settings`](#field-ipam-threshold-settings) | A/An <a href="/reference/structs/#struct-setting-ipam-threshold">IPAM Threshold Settings</a> struct. | Optional/conditional | Yes | Yes | No |
| [`ipam_trap_settings`](#field-ipam-trap-settings) | A/An <a href="/reference/structs/#struct-setting-ipam-trap">IPAM Trap Settings</a> struct. | Optional/conditional | Yes | Yes | No |
| [`ipv4addr`](#field-ipv4addr) | String. | Optional/conditional | Yes | Yes | Yes |
| [`last_rir_registration_update_sent`](#field-last-rir-registration-update-sent) | Timestamp. | Optional/conditional | Yes | No | No |
| [`last_rir_registration_update_status`](#field-last-rir-registration-update-status) | String. | Optional/conditional | Yes | No | No |
| [`lease_scavenge_time`](#field-lease-scavenge-time) | Integer. | Optional/conditional | Yes | Yes | No |
| [`logic_filter_rules`](#field-logic-filter-rules) | A/An <a href="/reference/structs/#struct-logicfilterrule">Logic Filter rule</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`low_water_mark`](#field-low-water-mark) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`low_water_mark_reset`](#field-low-water-mark-reset) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`members`](#field-members) | One of the following: <a href="/reference/structs/#struct-dhcpmember">Grid member serving DHCP</a> struct, <a href="/reference/structs/#struct-msdhcpserver">MS DHCP server</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`mgm_private`](#field-mgm-private) | Bool. | Optional/conditional | Yes | Yes | No |
| [`mgm_private_overridable`](#field-mgm-private-overridable) | Bool. | Optional/conditional | Yes | No | No |
| [`ms_ad_user_data`](#field-ms-ad-user-data) | A/An <a href="/reference/structs/#struct-msserver-aduser-data">Active Directory User Data</a> struct. | Optional/conditional | Yes | No | No |
| [`netmask`](#field-netmask) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`network`](#field-network) | <p>String.</p> <blockquote><blockquote><p>The field also supports automatic selection of the next available network with selected CIDR in the specified network or network container. You can specify the network or network container in the following ways:</p> <p>Using a network or network container WAPI reference:</p> <ul> <li><p>func:nextavailablenetwork:&lt;reference&gt;,&lt;CIDR&gt;</p></li> </ul> <p>Using a network lookup (if the view is not specified, the default view will be used):</p> <ul> <li><p>func:nextavailablenetwork:&lt;network&gt;[,&lt;network view&gt;],&lt;CIDR&gt;</p></li> </ul> <p>Scheduled and approval operations are not supported when using the automatic network selection.</p> <p>If you specify a network view for automatic network selection, you should also add a network_view field in the object to be inserted with the same network view because the network view for automatic network selection is not used for the actual object insertion.</p> <p>If the grid has multiple network views, it is recommended to specify the network view information in the input data when calling the next_available_network function and also specify the same network view for the actual object insertion.</p> <p>NOTE: Automatic selection is supported only for JSON and XML requests.</p> <p>Examples:</p> <ul> <li><p>func:nextavailablenetwork:network/ZG54dfgsrDFEFfsfsLzA:10.0.0.0/8/default,16</p></li> <li><p>func:nextavailablenetwork:10.0.0.0/8,16</p></li> <li><p>func:nextavailablenetwork:10.0.0.0/8,external,16</p></li> </ul> </blockquote> <p>This field can also be retrieved from a function call as part of an object insertion. The supported function calls for this field are:</p> <blockquote><ul> <li><p><a href="/reference/objects/network/#network-next-available-network">the next_available_network function call in object network</a> (default parameters: <strong>{‘num’: 1}</strong>)</p></li> <li><p><a href="/reference/objects/networkcontainer/#networkcontainer-next-available-network">the next_available_network function call in object networkcontainer</a> (default parameters: <strong>{‘num’: 1}</strong>)</p></li> </ul> </blockquote> <p>To find out if the function can be called when _object_parameters matches multiple objects, see the function documentation.</p> <p>The default parameters are passed to the specified function call and can be overridden by passing different values for the same parameter in _parameters.</p> <p>To execute the function call, a dictionary must be set in this field with the following parameters:</p> <blockquote><table class="docutils align-default"> <colgroup> <col /> <col /> <col /> </colgroup> <thead> <tr class="row-odd"><th class="head"><p>Mandatory</p></th> <th class="head"><p>Name</p></th> <th class="head"><p>Comment</p></th> </tr> </thead> <tbody> <tr class="row-even"><td><p>Y</p></td> <td><p><strong>_object_function</strong></p></td> <td><p>The name of the function.</p></td> </tr> <tr class="row-odd"><td><p>Y</p></td> <td><p><strong>_result_field</strong></p></td> <td><p>The field in which the function returns its result.</p></td> </tr> <tr class="row-even"><td><p>See comment</p></td> <td><p><strong>_object</strong></p></td> <td><p>The WAPI object type on which the function calls. Either _object or _object_ref must be set.</p></td> </tr> <tr class="row-odd"><td><p>See comment</p></td> <td><p><strong>_object_ref</strong></p></td> <td><p>A WAPI object reference on which the function calls. Either _object or _object_ref must be set.</p></td> </tr> <tr class="row-even"><td><p>N</p></td> <td><p><strong>_parameters</strong></p></td> <td><p>The parameters to be passed to the function.</p></td> </tr> <tr class="row-odd"><td><p>See comment</p></td> <td><p><strong>_object_parameters</strong></p></td> <td><p>The parameters used for the object search, mandatory if _object is set.</p></td> </tr> </tbody> </table> </blockquote> <p>As part of the insertion, the object identified by _object and _object_parameters will be fetched, and the function identified by _object_function will be called with the parameters specified in _parameters. The result of this function will be retrieved and the field of this function specified in _result_field will be extracted and used as the value for this field.</p> <p>Note that if the function call returns a list, and the field requires a single value, the first value on the list will be used.</p> <p>The following example uses a value for the ‘next_available_ip’ field in the 9.0.0.0/8 network, excluding IP addresses 9.0.0.1 and 9.0.0.2:</p> <pre class="code-block"><code>{ &#39;_object_function&#39;: &#39;next_available_ip&#39;, &#39;_parameters&#39;: { &#39;exclude&#39;: [&#39;9.0.0.1&#39;, &#39;9.0.0.2&#39;], }, &#39;_result_field&#39;: &#39;ips&#39;, &#39;_object&#39;: &#39;network&#39;, &#39;_object_parameters&#39;: { &#39;network&#39;: &#39;9.0.0.0/8&#39;, &#39;network_view&#39;: &#39;newdefaultnv&#39;, } } </code></pre> <p>Note this function call might not be valid for this particular field, this is just an example.</p> </blockquote> | Required | Yes | Yes | Yes |
| [`network_container`](#field-network-container) | String. | Optional/conditional | Yes | No | Yes |
| [`network_view`](#field-network-view) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`nextserver`](#field-nextserver) | String. | Optional/conditional | Yes | Yes | No |
| [`options`](#field-options) | A/An <a href="/reference/structs/#struct-dhcpoption">DHCP option</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`port_control_blackout_setting`](#field-port-control-blackout-setting) | A/An <a href="/reference/structs/#struct-properties-blackoutsetting">Blackout Setting</a> struct. | Optional/conditional | Yes | Yes | No |
| [`pxe_lease_time`](#field-pxe-lease-time) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`recycle_leases`](#field-recycle-leases) | Bool. | Optional/conditional | Yes | Yes | No |
| [`restart_if_needed`](#field-restart-if-needed) | Bool. | Optional/conditional | No | Yes | No |
| [`rir`](#field-rir) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>NONE</p></li> <li><p>RIPE</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | Yes |
| [`rir_organization`](#field-rir-organization) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`rir_registration_action`](#field-rir-registration-action) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>CREATE</p></li> <li><p>DELETE</p></li> <li><p>MODIFY</p></li> <li><p>NONE</p></li> </ul> </dd> </dl> | Optional/conditional | No | Yes | No |
| [`rir_registration_status`](#field-rir-registration-status) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>NOT_REGISTERED</p></li> <li><p>REGISTERED</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`same_port_control_discovery_blackout`](#field-same-port-control-discovery-blackout) | Bool. | Optional/conditional | Yes | Yes | No |
| [`send_rir_request`](#field-send-rir-request) | Bool. | Optional/conditional | No | Yes | No |
| [`static_hosts`](#field-static-hosts) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`subscribe_settings`](#field-subscribe-settings) | A/An <a href="/reference/structs/#struct-ciscoise-subscribesetting">Cisco ISE subscribe settings struct</a> struct. | Optional/conditional | Yes | Yes | No |
| [`template`](#field-template) | String. | Optional/conditional | No | Yes | No |
| [`total_hosts`](#field-total-hosts) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`unmanaged`](#field-unmanaged) | Bool. | Optional/conditional | Yes | Yes | Yes |
| [`unmanaged_count`](#field-unmanaged-count) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`update_dns_on_lease_renewal`](#field-update-dns-on-lease-renewal) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_authority`](#field-use-authority) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_blackout_setting`](#field-use-blackout-setting) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_bootfile`](#field-use-bootfile) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_bootserver`](#field-use-bootserver) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ddns_domainname`](#field-use-ddns-domainname) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ddns_generate_hostname`](#field-use-ddns-generate-hostname) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ddns_ttl`](#field-use-ddns-ttl) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ddns_update_fixed_addresses`](#field-use-ddns-update-fixed-addresses) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ddns_use_option81`](#field-use-ddns-use-option81) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_deny_bootp`](#field-use-deny-bootp) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_discovery_basic_polling_settings`](#field-use-discovery-basic-polling-settings) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_email_list`](#field-use-email-list) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_enable_ddns`](#field-use-enable-ddns) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_enable_dhcp_thresholds`](#field-use-enable-dhcp-thresholds) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_enable_discovery`](#field-use-enable-discovery) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_enable_ifmap_publishing`](#field-use-enable-ifmap-publishing) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ignore_dhcp_option_list_request`](#field-use-ignore-dhcp-option-list-request) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ignore_id`](#field-use-ignore-id) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ipam_email_addresses`](#field-use-ipam-email-addresses) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ipam_threshold_settings`](#field-use-ipam-threshold-settings) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ipam_trap_settings`](#field-use-ipam-trap-settings) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_lease_scavenge_time`](#field-use-lease-scavenge-time) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_logic_filter_rules`](#field-use-logic-filter-rules) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_mgm_private`](#field-use-mgm-private) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_nextserver`](#field-use-nextserver) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_options`](#field-use-options) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_pxe_lease_time`](#field-use-pxe-lease-time) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_recycle_leases`](#field-use-recycle-leases) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_subscribe_settings`](#field-use-subscribe-settings) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_update_dns_on_lease_renewal`](#field-use-update-dns-on-lease-renewal) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_zone_associations`](#field-use-zone-associations) | Bool. | Optional/conditional | Yes | Yes | No |
| [`utilization`](#field-utilization) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`utilization_update`](#field-utilization-update) | Timestamp. | Optional/conditional | Yes | No | No |
| [`vlans`](#field-vlans) | A/An <a href="/reference/structs/#struct-vlanlink">VLAN link</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`zone_associations`](#field-zone-associations) | A/An <a href="/reference/structs/#struct-zoneassociation">Zone association</a> struct array. | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-authority">
<span id="authority"></span><span id="network-authority"></span><span id="network.authority"></span>

<h3 id="field-authority"><code>authority</code></h3>

<p>Authority for the DHCP network.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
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

<p>authority is associated with the field <a href="/reference/objects/network/#network-use-authority">use_authority</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### authority examples

<div class="field-examples" data-field-example="field-authority">

Request body example:

```json
{
  "authority": true
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "authority": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-auto-create-reversezone">
<span id="auto-create-reversezone"></span><span id="network-auto-create-reversezone"></span><span id="network.auto_create_reversezone"></span>

<h3 id="field-auto-create-reversezone"><code>auto_create_reversezone</code></h3>

<p>This flag controls whether reverse zones are automatically created
when the network is added.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | No |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The auto_create_reversezone cannot be updated.</p>
<p>auto_create_reversezone is not readable.</p></div>

#### auto_create_reversezone examples

<div class="field-examples" data-field-example="field-auto-create-reversezone">

Request body example:

```json
{
  "auto_create_reversezone": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-bootfile">
<span id="bootfile"></span><span id="network-bootfile"></span><span id="network.bootfile"></span>

<h3 id="field-bootfile"><code>bootfile</code></h3>

<p>The bootfile name for the network. You can configure the DHCP server to support
clients that use the boot file name option in their DHCPREQUEST messages.</p>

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

<p>bootfile is associated with the field <a href="/reference/objects/network/#network-use-bootfile">use_bootfile</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "network/<object-reference>",
  "bootfile": "<bootfile>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-bootserver">
<span id="bootserver"></span><span id="network-bootserver"></span><span id="network.bootserver"></span>

<h3 id="field-bootserver"><code>bootserver</code></h3>

<p>The bootserver address for the network. You can
specify the name and/or IP address of the boot server that the host needs to
boot.</p>
<p>The boot server <a href="/reference/glossary/#glossary-ipv4addr">IPv4 Address</a> or name in <a href="/reference/glossary/#glossary-fqdn">FQDN</a>
format.</p>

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

<p>bootserver is associated with the field <a href="/reference/objects/network/#network-use-bootserver">use_bootserver</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "network/<object-reference>",
  "bootserver": "<bootserver>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cloud-info">
<span id="cloud-info"></span><span id="network-cloud-info"></span><span id="network.cloud_info"></span>

<h3 id="field-cloud-info"><code>cloud_info</code></h3>

<p>Structure containing all cloud API related information for this object.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-grid-cloudapi-info">Cloud Information</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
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
  "_ref": "network/<object-reference>",
  "cloud_info": {"value":"<cloud_info>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cloud-shared">
<span id="cloud-shared"></span><span id="network-cloud-shared"></span><span id="network.cloud_shared"></span>

<h3 id="field-cloud-shared"><code>cloud_shared</code></h3>

<p>Boolean flag to indicate if the network is shared with cloud.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### cloud_shared examples

<div class="field-examples" data-field-example="field-cloud-shared">

Request body example:

```json
{
  "cloud_shared": true
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "cloud_shared": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="network-comment"></span><span id="network.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>Comment for the network, maximum 256 characters.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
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
GET https://<host>/wapi/v2.13.7/network?comment=%3Ccomment%3E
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
  "_ref": "network/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-conflict-count">
<span id="conflict-count"></span><span id="network-conflict-count"></span><span id="network.conflict_count"></span>

<h3 id="field-conflict-count"><code>conflict_count</code></h3>

<p>The number of conflicts discovered via network discovery.</p>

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

<p>The conflict_count cannot be updated.</p>
<p>conflict_count cannot be written.</p></div>

#### conflict_count examples

<div class="field-examples" data-field-example="field-conflict-count">

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "conflict_count": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-domainname">
<span id="ddns-domainname"></span><span id="network-ddns-domainname"></span><span id="network.ddns_domainname"></span>

<h3 id="field-ddns-domainname"><code>ddns_domainname</code></h3>

<p>The dynamic DNS domain name the appliance uses specifically for
DDNS updates for this network.</p>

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

<p>ddns_domainname is associated with the field <a href="/reference/objects/network/#network-use-ddns-domainname">use_ddns_domainname</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "network/<object-reference>",
  "ddns_domainname": "<ddns_domainname>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-generate-hostname">
<span id="ddns-generate-hostname"></span><span id="network-ddns-generate-hostname"></span><span id="network.ddns_generate_hostname"></span>

<h3 id="field-ddns-generate-hostname"><code>ddns_generate_hostname</code></h3>

<p>If this field is set to True, the DHCP server generates a hostname and updates
DNS with it when the DHCP client request does not contain a hostname.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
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

<p>ddns_generate_hostname is associated with the field <a href="/reference/objects/network/#network-use-ddns-generate-hostname">use_ddns_generate_hostname</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "network/<object-reference>",
  "ddns_generate_hostname": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-server-always-updates">
<span id="ddns-server-always-updates"></span><span id="network-ddns-server-always-updates"></span><span id="network.ddns_server_always_updates"></span>

<h3 id="field-ddns-server-always-updates"><code>ddns_server_always_updates</code></h3>

<p>This field controls whether only the DHCP server is allowed to update DNS,
regardless of the DHCP clients requests.
Note that changes for this field take effect only if ddns_use_option81 is True.</p>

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

Request body example:

```json
{
  "ddns_server_always_updates": true
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "ddns_server_always_updates": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-ttl">
<span id="ddns-ttl"></span><span id="network-ddns-ttl"></span><span id="network.ddns_ttl"></span>

<h3 id="field-ddns-ttl"><code>ddns_ttl</code></h3>

<p>The DNS update Time to Live (TTL) value of a DHCP network object.</p>
<p>The TTL is a <a href="/reference/glossary/#glossary-uint">32-bit unsigned integer</a> that represents the duration, in seconds,
for which the update is cached. Zero indicates that the update is not
cached.</p>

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

<p>ddns_ttl is associated with the field <a href="/reference/objects/network/#network-use-ddns-ttl">use_ddns_ttl</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ddns_ttl examples

<div class="field-examples" data-field-example="field-ddns-ttl">

Request body example:

```json
{
  "ddns_ttl": 10
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "ddns_ttl": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-update-fixed-addresses">
<span id="ddns-update-fixed-addresses"></span><span id="network-ddns-update-fixed-addresses"></span><span id="network.ddns_update_fixed_addresses"></span>

<h3 id="field-ddns-update-fixed-addresses"><code>ddns_update_fixed_addresses</code></h3>

<p>By default, the DHCP server does not update DNS when it
allocates a fixed address to a client. You can configure
the DHCP server to update the A and PTR records of a client
with a fixed address. When this feature is enabled and the
DHCP server adds A and PTR records for a fixed address, the
DHCP server never discards the records.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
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

<p>ddns_update_fixed_addresses is associated with the field <a href="/reference/objects/network/#network-use-ddns-update-fixed-addresses">use_ddns_update_fixed_addresses</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ddns_update_fixed_addresses examples

<div class="field-examples" data-field-example="field-ddns-update-fixed-addresses">

Request body example:

```json
{
  "ddns_update_fixed_addresses": true
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "ddns_update_fixed_addresses": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-use-option81">
<span id="ddns-use-option81"></span><span id="network-ddns-use-option81"></span><span id="network.ddns_use_option81"></span>

<h3 id="field-ddns-use-option81"><code>ddns_use_option81</code></h3>

<p>The support for DHCP Option 81 at the network level.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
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

<p>ddns_use_option81 is associated with the field <a href="/reference/objects/network/#network-use-ddns-use-option81">use_ddns_use_option81</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ddns_use_option81 examples

<div class="field-examples" data-field-example="field-ddns-use-option81">

Request body example:

```json
{
  "ddns_use_option81": true
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "ddns_use_option81": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-delete-reason">
<span id="delete-reason"></span><span id="network-delete-reason"></span><span id="network.delete_reason"></span>

<h3 id="field-delete-reason"><code>delete_reason</code></h3>

<p>The reason for deleting the RIR registration request.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | No |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>delete_reason is not readable.</p></div>

#### delete_reason examples

<div class="field-examples" data-field-example="field-delete-reason">

Request body example:

```json
{
  "delete_reason": "<delete_reason>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-deny-bootp">
<span id="deny-bootp"></span><span id="network-deny-bootp"></span><span id="network.deny_bootp"></span>

<h3 id="field-deny-bootp"><code>deny_bootp</code></h3>

<p>If set to true, BOOTP settings are disabled and BOOTP requests will be denied.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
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

<p>deny_bootp is associated with the field <a href="/reference/objects/network/#network-use-deny-bootp">use_deny_bootp</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "network/<object-reference>",
  "deny_bootp": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dhcp-utilization">
<span id="dhcp-utilization"></span><span id="network-dhcp-utilization"></span><span id="network.dhcp_utilization"></span>

<h3 id="field-dhcp-utilization"><code>dhcp_utilization</code></h3>

<p>The percentage of the total DHCP utilization of the network multiplied
by 1000. This is the percentage of the total number of available IP
addresses belonging to the network versus the total number of all IP
addresses in network.</p>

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
  "_ref": "network/<object-reference>",
  "dhcp_utilization": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dhcp-utilization-status">
<span id="dhcp-utilization-status"></span><span id="network-dhcp-utilization-status"></span><span id="network.dhcp_utilization_status"></span>

<h3 id="field-dhcp-utilization-status"><code>dhcp_utilization_status</code></h3>

<p>A string describing the utilization level of the network.</p>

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
  "_ref": "network/<object-reference>",
  "dhcp_utilization_status": "<dhcp_utilization_status>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disable">
<span id="disable"></span><span id="network-disable"></span><span id="network.disable"></span>

<h3 id="field-disable"><code>disable</code></h3>

<p>Determines whether a network is disabled or not. When this is set to False, the
network is enabled.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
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
  "_ref": "network/<object-reference>",
  "disable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discover-now-status">
<span id="discover-now-status"></span><span id="network-discover-now-status"></span><span id="network.discover_now_status"></span>

<h3 id="field-discover-now-status"><code>discover_now_status</code></h3>

<p>Discover now status for this network.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>COMPLETE</p></li> <li><p>FAILED</p></li> <li><p>NONE</p></li> <li><p>PENDING</p></li> <li><p>RUNNING</p></li> </ul> </dd> </dl> |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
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
  "_ref": "network/<object-reference>",
  "discover_now_status": "<discover_now_status>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-bgp-as">
<span id="discovered-bgp-as"></span><span id="network-discovered-bgp-as"></span><span id="network.discovered_bgp_as"></span>

<h3 id="field-discovered-bgp-as"><code>discovered_bgp_as</code></h3>

<p>Number of the discovered BGP AS.</p>
<p>When multiple BGP autonomous systems
are discovered in the network,
this field displays “Multiple”.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The discovered_bgp_as cannot be updated.</p>
<p>discovered_bgp_as cannot be written.</p></div>

#### discovered_bgp_as examples

<div class="field-examples" data-field-example="field-discovered-bgp-as">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/network?discovered_bgp_as=%3Cdiscovered_bgp_as%3E
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "discovered_bgp_as": "<discovered_bgp_as>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-bridge-domain">
<span id="discovered-bridge-domain"></span><span id="network-discovered-bridge-domain"></span><span id="network.discovered_bridge_domain"></span>

<h3 id="field-discovered-bridge-domain"><code>discovered_bridge_domain</code></h3>

<p>Discovered bridge domain.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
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



#### discovered_bridge_domain examples

<div class="field-examples" data-field-example="field-discovered-bridge-domain">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/network?discovered_bridge_domain=%3Cdiscovered_bridge_domain%3E
```

Request body example:

```json
{
  "discovered_bridge_domain": "<discovered_bridge_domain>"
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "discovered_bridge_domain": "<discovered_bridge_domain>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-tenant">
<span id="discovered-tenant"></span><span id="network-discovered-tenant"></span><span id="network.discovered_tenant"></span>

<h3 id="field-discovered-tenant"><code>discovered_tenant</code></h3>

<p>Discovered tenant.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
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



#### discovered_tenant examples

<div class="field-examples" data-field-example="field-discovered-tenant">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/network?discovered_tenant=%3Cdiscovered_tenant%3E
```

Request body example:

```json
{
  "discovered_tenant": "<discovered_tenant>"
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "discovered_tenant": "<discovered_tenant>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-vlan-id">
<span id="discovered-vlan-id"></span><span id="network-discovered-vlan-id"></span><span id="network.discovered_vlan_id"></span>

<h3 id="field-discovered-vlan-id"><code>discovered_vlan_id</code></h3>

<p>The identifier of the discovered VLAN.</p>
<p>When multiple VLANs are discovered in the network,
this field displays “Multiple”.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The discovered_vlan_id cannot be updated.</p>
<p>discovered_vlan_id cannot be written.</p></div>

#### discovered_vlan_id examples

<div class="field-examples" data-field-example="field-discovered-vlan-id">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/network?discovered_vlan_id=%3Cdiscovered_vlan_id%3E
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "discovered_vlan_id": "<discovered_vlan_id>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-vlan-name">
<span id="discovered-vlan-name"></span><span id="network-discovered-vlan-name"></span><span id="network.discovered_vlan_name"></span>

<h3 id="field-discovered-vlan-name"><code>discovered_vlan_name</code></h3>

<p>The name of the discovered VLAN.</p>
<p>When multiple VLANs are discovered in the network,
this field displays “Multiple”.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The discovered_vlan_name cannot be updated.</p>
<p>discovered_vlan_name cannot be written.</p></div>

#### discovered_vlan_name examples

<div class="field-examples" data-field-example="field-discovered-vlan-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/network?discovered_vlan_name=%3Cdiscovered_vlan_name%3E
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "discovered_vlan_name": "<discovered_vlan_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-vrf-description">
<span id="discovered-vrf-description"></span><span id="network-discovered-vrf-description"></span><span id="network.discovered_vrf_description"></span>

<h3 id="field-discovered-vrf-description"><code>discovered_vrf_description</code></h3>

<p>Description of the discovered VRF.</p>
<p>When multiple VRFs are discovered in the network,
this field displays “Multiple”.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The discovered_vrf_description cannot be updated.</p>
<p>discovered_vrf_description cannot be written.</p></div>

#### discovered_vrf_description examples

<div class="field-examples" data-field-example="field-discovered-vrf-description">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/network?discovered_vrf_description=%3Cdiscovered_vrf_description%3E
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "discovered_vrf_description": "<discovered_vrf_description>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-vrf-name">
<span id="discovered-vrf-name"></span><span id="network-discovered-vrf-name"></span><span id="network.discovered_vrf_name"></span>

<h3 id="field-discovered-vrf-name"><code>discovered_vrf_name</code></h3>

<p>The name of the discovered VRF.</p>
<p>When multiple VRFs are discovered in the network,
this field displays “Multiple”.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The discovered_vrf_name cannot be updated.</p>
<p>discovered_vrf_name cannot be written.</p></div>

#### discovered_vrf_name examples

<div class="field-examples" data-field-example="field-discovered-vrf-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/network?discovered_vrf_name=%3Cdiscovered_vrf_name%3E
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "discovered_vrf_name": "<discovered_vrf_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-vrf-rd">
<span id="discovered-vrf-rd"></span><span id="network-discovered-vrf-rd"></span><span id="network.discovered_vrf_rd"></span>

<h3 id="field-discovered-vrf-rd"><code>discovered_vrf_rd</code></h3>

<p>Route distinguisher of the discovered VRF.</p>
<p>When multiple VRFs are discovered in the network,
this field displays “Multiple”.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The discovered_vrf_rd cannot be updated.</p>
<p>discovered_vrf_rd cannot be written.</p></div>

#### discovered_vrf_rd examples

<div class="field-examples" data-field-example="field-discovered-vrf-rd">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/network?discovered_vrf_rd=%3Cdiscovered_vrf_rd%3E
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "discovered_vrf_rd": "<discovered_vrf_rd>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovery-basic-poll-settings">
<span id="discovery-basic-poll-settings"></span><span id="network-discovery-basic-poll-settings"></span><span id="network.discovery_basic_poll_settings"></span>

<h3 id="field-discovery-basic-poll-settings"><code>discovery_basic_poll_settings</code></h3>

<p>The discovery basic poll settings for this network.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-discovery-basicpollsettings">Basic Poll Settings</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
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

<p>discovery_basic_poll_settings is associated with the field <a href="/reference/objects/network/#network-use-discovery-basic-polling-settings">use_discovery_basic_polling_settings</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "network/<object-reference>",
  "discovery_basic_poll_settings": {"value":"<discovery_basic_poll_settings>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovery-blackout-setting">
<span id="discovery-blackout-setting"></span><span id="network-discovery-blackout-setting"></span><span id="network.discovery_blackout_setting"></span>

<h3 id="field-discovery-blackout-setting"><code>discovery_blackout_setting</code></h3>

<p>The discovery blackout setting for this network.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-properties-blackoutsetting">Blackout Setting</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>{&#39;enable_blackout&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovery_blackout_setting is associated with the field <a href="/reference/objects/network/#network-use-blackout-setting">use_blackout_setting</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "network/<object-reference>",
  "discovery_blackout_setting": {"value":"<discovery_blackout_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovery-engine-type">
<span id="discovery-engine-type"></span><span id="network-discovery-engine-type"></span><span id="network.discovery_engine_type"></span>

<h3 id="field-discovery-engine-type"><code>discovery_engine_type</code></h3>

<p>The network discovery engine type.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>NETMRI</p></li> <li><p>NETWORK_INSIGHT</p></li> <li><p>NONE</p></li> <li><p>UNKNOWN</p></li> <li><p>VDISCOVERY</p></li> </ul> </dd> </dl> |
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

<p>The discovery_engine_type cannot be updated.</p>
<p>discovery_engine_type cannot be written.</p></div>

#### discovery_engine_type examples

<div class="field-examples" data-field-example="field-discovery-engine-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/network?discovery_engine_type=%3Cdiscovery_engine_type%3E
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "discovery_engine_type": "<discovery_engine_type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovery-member">
<span id="discovery-member"></span><span id="network-discovery-member"></span><span id="network.discovery_member"></span>

<h3 id="field-discovery-member"><code>discovery_member</code></h3>

<p>The member that will run discovery for this network.</p>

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

<p>discovery_member is associated with the field <a href="/reference/objects/network/#network-use-enable-discovery">use_enable_discovery</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "network/<object-reference>",
  "discovery_member": "<discovery_member>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dynamic-hosts">
<span id="dynamic-hosts"></span><span id="network-dynamic-hosts"></span><span id="network.dynamic_hosts"></span>

<h3 id="field-dynamic-hosts"><code>dynamic_hosts</code></h3>

<p>The total number of DHCP leases issued for the network.</p>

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
  "_ref": "network/<object-reference>",
  "dynamic_hosts": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-email-list">
<span id="email-list"></span><span id="network-email-list"></span><span id="network.email_list"></span>

<h3 id="field-email-list"><code>email_list</code></h3>

<p>The e-mail lists to which the appliance sends DHCP threshold alarm
e-mail messages.</p>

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

<p>email_list is associated with the field <a href="/reference/objects/network/#network-use-email-list">use_email_list</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "network/<object-reference>",
  "email_list": ["<email_list>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-ddns">
<span id="enable-ddns"></span><span id="network-enable-ddns"></span><span id="network.enable_ddns"></span>

<h3 id="field-enable-ddns"><code>enable_ddns</code></h3>

<p>The dynamic DNS updates flag of a DHCP network object. If set to True, the DHCP
server sends DDNS updates to DNS servers in the same Grid, and to external DNS
servers.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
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

<p>enable_ddns is associated with the field <a href="/reference/objects/network/#network-use-enable-ddns">use_enable_ddns</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "network/<object-reference>",
  "enable_ddns": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-dhcp-thresholds">
<span id="enable-dhcp-thresholds"></span><span id="network-enable-dhcp-thresholds"></span><span id="network.enable_dhcp_thresholds"></span>

<h3 id="field-enable-dhcp-thresholds"><code>enable_dhcp_thresholds</code></h3>

<p>Determines if DHCP thresholds are enabled for the network.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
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

<p>enable_dhcp_thresholds is associated with the field <a href="/reference/objects/network/#network-use-enable-dhcp-thresholds">use_enable_dhcp_thresholds</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "network/<object-reference>",
  "enable_dhcp_thresholds": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-discovery">
<span id="enable-discovery"></span><span id="network-enable-discovery"></span><span id="network.enable_discovery"></span>

<h3 id="field-enable-discovery"><code>enable_discovery</code></h3>

<p>Determines whether a discovery is enabled or not for this network. When this is
set to False, the network discovery is disabled.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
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

<p>enable_discovery is associated with the field <a href="/reference/objects/network/#network-use-enable-discovery">use_enable_discovery</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "network/<object-reference>",
  "enable_discovery": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-email-warnings">
<span id="enable-email-warnings"></span><span id="network-enable-email-warnings"></span><span id="network.enable_email_warnings"></span>

<h3 id="field-enable-email-warnings"><code>enable_email_warnings</code></h3>

<p>Determines if DHCP threshold warnings are sent through email.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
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

Request body example:

```json
{
  "enable_email_warnings": true
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "enable_email_warnings": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-ifmap-publishing">
<span id="enable-ifmap-publishing"></span><span id="network-enable-ifmap-publishing"></span><span id="network.enable_ifmap_publishing"></span>

<h3 id="field-enable-ifmap-publishing"><code>enable_ifmap_publishing</code></h3>

<p>Determines if IFMAP publishing is enabled for the network.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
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

<p>enable_ifmap_publishing is associated with the field <a href="/reference/objects/network/#network-use-enable-ifmap-publishing">use_enable_ifmap_publishing</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "network/<object-reference>",
  "enable_ifmap_publishing": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-immediate-discovery">
<span id="enable-immediate-discovery"></span><span id="network-enable-immediate-discovery"></span><span id="network.enable_immediate_discovery"></span>

<h3 id="field-enable-immediate-discovery"><code>enable_immediate_discovery</code></h3>

<p>Determines if the discovery for the network should be immediately enabled.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | No |
| Writable/updateable | Yes, when operation restrictions allow it |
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
<span id="enable-pxe-lease-time"></span><span id="network-enable-pxe-lease-time"></span><span id="network.enable_pxe_lease_time"></span>

<h3 id="field-enable-pxe-lease-time"><code>enable_pxe_lease_time</code></h3>

<p>Set this to True if you want the DHCP server to use a different lease
time for PXE clients.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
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
  "_ref": "network/<object-reference>",
  "enable_pxe_lease_time": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-snmp-warnings">
<span id="enable-snmp-warnings"></span><span id="network-enable-snmp-warnings"></span><span id="network.enable_snmp_warnings"></span>

<h3 id="field-enable-snmp-warnings"><code>enable_snmp_warnings</code></h3>

<p>Determines if DHCP threshold warnings are send through SNMP.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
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

Request body example:

```json
{
  "enable_snmp_warnings": true
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "enable_snmp_warnings": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-endpoint-sources">
<span id="endpoint-sources"></span><span id="network-endpoint-sources"></span><span id="network.endpoint_sources"></span>

<h3 id="field-endpoint-sources"><code>endpoint_sources</code></h3>

<p>The endpoints that provides data for the DHCP Network object.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="#legacy-link">pxgrid:endpoint</a> object array.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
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
  "_ref": "network/<object-reference>",
  "endpoint_sources": ["<endpoint_sources>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-extattrs">
<span id="extattrs"></span><span id="network-extattrs"></span><span id="network.extattrs"></span>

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
GET https://<host>/wapi/v2.13.7/network?extattrs=%3Cextattrs%3E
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
  "_ref": "network/<object-reference>",
  "extattrs": "<extattrs>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-federated-realms">
<span id="federated-realms"></span><span id="network-federated-realms"></span><span id="network.federated_realms"></span>

<h3 id="field-federated-realms"><code>federated_realms</code></h3>

<p>This field contains the federated realms associated to this network</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-federatedrealm">Federated Realms</a> struct array. |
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



#### federated_realms examples

<div class="field-examples" data-field-example="field-federated-realms">

Request body example:

```json
{
  "federated_realms": ["<federated_realms>"]
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "federated_realms": ["<federated_realms>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-high-water-mark">
<span id="high-water-mark"></span><span id="network-high-water-mark"></span><span id="network.high_water_mark"></span>

<h3 id="field-high-water-mark"><code>high_water_mark</code></h3>

<p>The percentage of DHCP network usage threshold above which network usage is not
expected and may warrant your attention. When the high watermark is reached, the
Infoblox appliance generates a syslog message and sends a warning (if enabled).</p>
<p>A number that specifies the percentage of allocated
addresses. The range is from 1 to 100.</p>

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

Request body example:

```json
{
  "high_water_mark": 10
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "high_water_mark": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-high-water-mark-reset">
<span id="high-water-mark-reset"></span><span id="network-high-water-mark-reset"></span><span id="network.high_water_mark_reset"></span>

<h3 id="field-high-water-mark-reset"><code>high_water_mark_reset</code></h3>

<p>The percentage of DHCP network usage below which the
corresponding SNMP trap is reset.</p>
<p>A number that specifies the percentage of allocated
addresses. The range is from 1 to 100. The high watermark
reset value must be lower than the high watermark value.</p>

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

Request body example:

```json
{
  "high_water_mark_reset": 10
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "high_water_mark_reset": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ignore-dhcp-option-list-request">
<span id="ignore-dhcp-option-list-request"></span><span id="network-ignore-dhcp-option-list-request"></span><span id="network.ignore_dhcp_option_list_request"></span>

<h3 id="field-ignore-dhcp-option-list-request"><code>ignore_dhcp_option_list_request</code></h3>

<p>If this field is set to False, the appliance returns all DHCP options the client
is eligible to receive, rather than only the list of options the client has
requested.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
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

<p>ignore_dhcp_option_list_request is associated with the field <a href="/reference/objects/network/#network-use-ignore-dhcp-option-list-request">use_ignore_dhcp_option_list_request</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "network/<object-reference>",
  "ignore_dhcp_option_list_request": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ignore-id">
<span id="ignore-id"></span><span id="network-ignore-id"></span><span id="network.ignore_id"></span>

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

<p>ignore_id is associated with the field <a href="/reference/objects/network/#network-use-ignore-id">use_ignore_id</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "network/<object-reference>",
  "ignore_id": "<ignore_id>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ignore-mac-addresses">
<span id="ignore-mac-addresses"></span><span id="network-ignore-mac-addresses"></span><span id="network.ignore_mac_addresses"></span>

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

Request body example:

```json
{
  "ignore_mac_addresses": ["<ignore_mac_addresses>"]
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "ignore_mac_addresses": ["<ignore_mac_addresses>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipam-email-addresses">
<span id="ipam-email-addresses"></span><span id="network-ipam-email-addresses"></span><span id="network.ipam_email_addresses"></span>

<h3 id="field-ipam-email-addresses"><code>ipam_email_addresses</code></h3>

<p>The e-mail lists to which the appliance sends IPAM threshold alarm
e-mail messages.</p>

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

<p>ipam_email_addresses is associated with the field <a href="/reference/objects/network/#network-use-ipam-email-addresses">use_ipam_email_addresses</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ipam_email_addresses examples

<div class="field-examples" data-field-example="field-ipam-email-addresses">

Request body example:

```json
{
  "ipam_email_addresses": ["<ipam_email_addresses>"]
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "ipam_email_addresses": ["<ipam_email_addresses>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipam-threshold-settings">
<span id="ipam-threshold-settings"></span><span id="network-ipam-threshold-settings"></span><span id="network.ipam_threshold_settings"></span>

<h3 id="field-ipam-threshold-settings"><code>ipam_threshold_settings</code></h3>

<p>The IPAM Threshold settings for this network.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-setting-ipam-threshold">IPAM Threshold Settings</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>{&#39;reset_value&#39;: 85, &#39;trigger_value&#39;: 95}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>ipam_threshold_settings is associated with the field <a href="/reference/objects/network/#network-use-ipam-threshold-settings">use_ipam_threshold_settings</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ipam_threshold_settings examples

<div class="field-examples" data-field-example="field-ipam-threshold-settings">

Request body example:

```json
{
  "ipam_threshold_settings": {"value":"<ipam_threshold_settings>"}
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "ipam_threshold_settings": {"value":"<ipam_threshold_settings>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipam-trap-settings">
<span id="ipam-trap-settings"></span><span id="network-ipam-trap-settings"></span><span id="network.ipam_trap_settings"></span>

<h3 id="field-ipam-trap-settings"><code>ipam_trap_settings</code></h3>

<p>The IPAM Trap settings for this network.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-setting-ipam-trap">IPAM Trap Settings</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>{&#39;enable_email_warnings&#39;: False, &#39;enable_snmp_warnings&#39;: True}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>ipam_trap_settings is associated with the field <a href="/reference/objects/network/#network-use-ipam-trap-settings">use_ipam_trap_settings</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ipam_trap_settings examples

<div class="field-examples" data-field-example="field-ipam-trap-settings">

Request body example:

```json
{
  "ipam_trap_settings": {"value":"<ipam_trap_settings>"}
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "ipam_trap_settings": {"value":"<ipam_trap_settings>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv4addr">
<span id="ipv4addr"></span><span id="network-ipv4addr"></span><span id="network.ipv4addr"></span>

<h3 id="field-ipv4addr"><code>ipv4addr</code></h3>

<p>The <a href="/reference/glossary/#glossary-ipv4addr">IPv4 Address</a> of the network.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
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



#### ipv4addr examples

<div class="field-examples" data-field-example="field-ipv4addr">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/network?ipv4addr=%3Cipv4addr%3E
```

Request body example:

```json
{
  "ipv4addr": "192.0.2.10"
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "ipv4addr": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-last-rir-registration-update-sent">
<span id="last-rir-registration-update-sent"></span><span id="network-last-rir-registration-update-sent"></span><span id="network.last_rir_registration_update_sent"></span>

<h3 id="field-last-rir-registration-update-sent"><code>last_rir_registration_update_sent</code></h3>

<p>The timestamp when the last RIR registration update was sent.</p>

| Attribute | Value |
|---|---|
| Type | Timestamp. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The last_rir_registration_update_sent cannot be updated.</p>
<p>last_rir_registration_update_sent cannot be written.</p></div>

#### last_rir_registration_update_sent examples

<div class="field-examples" data-field-example="field-last-rir-registration-update-sent">

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "last_rir_registration_update_sent": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-last-rir-registration-update-status">
<span id="last-rir-registration-update-status"></span><span id="network-last-rir-registration-update-status"></span><span id="network.last_rir_registration_update_status"></span>

<h3 id="field-last-rir-registration-update-status"><code>last_rir_registration_update_status</code></h3>

<p>Last RIR registration update status.</p>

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

<p>The last_rir_registration_update_status cannot be updated.</p>
<p>last_rir_registration_update_status cannot be written.</p></div>

#### last_rir_registration_update_status examples

<div class="field-examples" data-field-example="field-last-rir-registration-update-status">

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "last_rir_registration_update_status": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-lease-scavenge-time">
<span id="lease-scavenge-time"></span><span id="network-lease-scavenge-time"></span><span id="network.lease_scavenge_time"></span>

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
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | -1 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>-1</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>lease_scavenge_time is associated with the field <a href="/reference/objects/network/#network-use-lease-scavenge-time">use_lease_scavenge_time</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "network/<object-reference>",
  "lease_scavenge_time": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-logic-filter-rules">
<span id="logic-filter-rules"></span><span id="network-logic-filter-rules"></span><span id="network.logic_filter_rules"></span>

<h3 id="field-logic-filter-rules"><code>logic_filter_rules</code></h3>

<p>This field contains the logic filters to be applied on the this network.</p>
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

<p>logic_filter_rules is associated with the field <a href="/reference/objects/network/#network-use-logic-filter-rules">use_logic_filter_rules</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "network/<object-reference>",
  "logic_filter_rules": ["<logic_filter_rules>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-low-water-mark">
<span id="low-water-mark"></span><span id="network-low-water-mark"></span><span id="network.low_water_mark"></span>

<h3 id="field-low-water-mark"><code>low_water_mark</code></h3>

<p>The percentage of DHCP network usage below which the Infoblox
appliance generates a syslog message and sends a warning (if
enabled).</p>
<p>A number that specifies the percentage of allocated
addresses. The range is from 1 to 100.</p>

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

Request body example:

```json
{
  "low_water_mark": 10
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "low_water_mark": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-low-water-mark-reset">
<span id="low-water-mark-reset"></span><span id="network-low-water-mark-reset"></span><span id="network.low_water_mark_reset"></span>

<h3 id="field-low-water-mark-reset"><code>low_water_mark_reset</code></h3>

<p>The percentage of DHCP network usage threshold below which network usage is not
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
| Writable/updateable | Yes, when operation restrictions allow it |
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
  "_ref": "network/<object-reference>",
  "low_water_mark_reset": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-members">
<span id="members"></span><span id="network-members"></span><span id="network.members"></span>

<h3 id="field-members"><code>members</code></h3>

<p>A list of members or Microsoft (r) servers that serve DHCP for this network.</p>
<blockquote><p>All members in the array must be of the same type.
The struct type must be indicated in each element, by
setting the “_struct” member to the struct type.</p>
</blockquote>

| Attribute | Value |
|---|---|
| Type | One of the following: <a href="/reference/structs/#struct-dhcpmember">Grid member serving DHCP</a> struct, <a href="/reference/structs/#struct-msdhcpserver">MS DHCP server</a> struct array. |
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



#### members examples

<div class="field-examples" data-field-example="field-members">

Request body example:

```json
{
  "members": ["<members>"]
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "members": ["<members>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-mgm-private">
<span id="mgm-private"></span><span id="network-mgm-private"></span><span id="network.mgm_private"></span>

<h3 id="field-mgm-private"><code>mgm_private</code></h3>

<p>This field controls whether this object is synchronized with the
Multi-Grid Master. If this field is set to True, objects are not
synchronized.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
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

<p>mgm_private is associated with the field <a href="/reference/objects/network/#network-use-mgm-private">use_mgm_private</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "network/<object-reference>",
  "mgm_private": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-mgm-private-overridable">
<span id="mgm-private-overridable"></span><span id="network-mgm-private-overridable"></span><span id="network.mgm_private_overridable"></span>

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
| Writable/updateable | No |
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
  "_ref": "network/<object-reference>",
  "mgm_private_overridable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-ad-user-data">
<span id="ms-ad-user-data"></span><span id="network-ms-ad-user-data"></span><span id="network.ms_ad_user_data"></span>

<h3 id="field-ms-ad-user-data"><code>ms_ad_user_data</code></h3>

<p>The Microsoft Active Directory user related information.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-msserver-aduser-data">Active Directory User Data</a> struct. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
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
  "_ref": "network/<object-reference>",
  "ms_ad_user_data": {"value":"<ms_ad_user_data>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-netmask">
<span id="netmask"></span><span id="network-netmask"></span><span id="network.netmask"></span>

<h3 id="field-netmask"><code>netmask</code></h3>

<p>The netmask of the network in <a href="/reference/glossary/#glossary-cidr">CIDR</a> format.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### netmask examples

<div class="field-examples" data-field-example="field-netmask">

Request body example:

```json
{
  "netmask": 10
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "netmask": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-network">
<span id="network"></span><span id="network-network"></span><span id="network.network"></span>

<h3 id="field-network"><code>network</code></h3>

<p>The network address in <a href="/reference/glossary/#glossary-ipv4addr">IPv4 Address</a>/<a href="/reference/glossary/#glossary-cidr">CIDR</a> format. For regular
expression searches, only the <a href="/reference/glossary/#glossary-ipv4addr">IPv4 Address</a> portion is supported.
Searches for the <a href="/reference/glossary/#glossary-cidr">CIDR</a> portion is always an exact match.</p>
<p>For example, both network containers 10.0.0.0/8 and 20.1.0.0/16 are matched
by expression ‘.0’ and only 20.1.0.0/16 is matched by ‘.0/16’.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <blockquote><blockquote><p>The field also supports automatic selection of the next available network with selected CIDR in the specified network or network container. You can specify the network or network container in the following ways:</p> <p>Using a network or network container WAPI reference:</p> <ul> <li><p>func:nextavailablenetwork:&lt;reference&gt;,&lt;CIDR&gt;</p></li> </ul> <p>Using a network lookup (if the view is not specified, the default view will be used):</p> <ul> <li><p>func:nextavailablenetwork:&lt;network&gt;[,&lt;network view&gt;],&lt;CIDR&gt;</p></li> </ul> <p>Scheduled and approval operations are not supported when using the automatic network selection.</p> <p>If you specify a network view for automatic network selection, you should also add a network_view field in the object to be inserted with the same network view because the network view for automatic network selection is not used for the actual object insertion.</p> <p>If the grid has multiple network views, it is recommended to specify the network view information in the input data when calling the next_available_network function and also specify the same network view for the actual object insertion.</p> <p>NOTE: Automatic selection is supported only for JSON and XML requests.</p> <p>Examples:</p> <ul> <li><p>func:nextavailablenetwork:network/ZG54dfgsrDFEFfsfsLzA:10.0.0.0/8/default,16</p></li> <li><p>func:nextavailablenetwork:10.0.0.0/8,16</p></li> <li><p>func:nextavailablenetwork:10.0.0.0/8,external,16</p></li> </ul> </blockquote> <p>This field can also be retrieved from a function call as part of an object insertion. The supported function calls for this field are:</p> <blockquote><ul> <li><p><a href="/reference/objects/network/#network-next-available-network">the next_available_network function call in object network</a> (default parameters: <strong>{‘num’: 1}</strong>)</p></li> <li><p><a href="/reference/objects/networkcontainer/#networkcontainer-next-available-network">the next_available_network function call in object networkcontainer</a> (default parameters: <strong>{‘num’: 1}</strong>)</p></li> </ul> </blockquote> <p>To find out if the function can be called when _object_parameters matches multiple objects, see the function documentation.</p> <p>The default parameters are passed to the specified function call and can be overridden by passing different values for the same parameter in _parameters.</p> <p>To execute the function call, a dictionary must be set in this field with the following parameters:</p> <blockquote><table class="docutils align-default"> <colgroup> <col /> <col /> <col /> </colgroup> <thead> <tr class="row-odd"><th class="head"><p>Mandatory</p></th> <th class="head"><p>Name</p></th> <th class="head"><p>Comment</p></th> </tr> </thead> <tbody> <tr class="row-even"><td><p>Y</p></td> <td><p><strong>_object_function</strong></p></td> <td><p>The name of the function.</p></td> </tr> <tr class="row-odd"><td><p>Y</p></td> <td><p><strong>_result_field</strong></p></td> <td><p>The field in which the function returns its result.</p></td> </tr> <tr class="row-even"><td><p>See comment</p></td> <td><p><strong>_object</strong></p></td> <td><p>The WAPI object type on which the function calls. Either _object or _object_ref must be set.</p></td> </tr> <tr class="row-odd"><td><p>See comment</p></td> <td><p><strong>_object_ref</strong></p></td> <td><p>A WAPI object reference on which the function calls. Either _object or _object_ref must be set.</p></td> </tr> <tr class="row-even"><td><p>N</p></td> <td><p><strong>_parameters</strong></p></td> <td><p>The parameters to be passed to the function.</p></td> </tr> <tr class="row-odd"><td><p>See comment</p></td> <td><p><strong>_object_parameters</strong></p></td> <td><p>The parameters used for the object search, mandatory if _object is set.</p></td> </tr> </tbody> </table> </blockquote> <p>As part of the insertion, the object identified by _object and _object_parameters will be fetched, and the function identified by _object_function will be called with the parameters specified in _parameters. The result of this function will be retrieved and the field of this function specified in _result_field will be extracted and used as the value for this field.</p> <p>Note that if the function call returns a list, and the field requires a single value, the first value on the list will be used.</p> <p>The following example uses a value for the ‘next_available_ip’ field in the 9.0.0.0/8 network, excluding IP addresses 9.0.0.1 and 9.0.0.2:</p> <pre class="code-block"><code>{ &#39;_object_function&#39;: &#39;next_available_ip&#39;, &#39;_parameters&#39;: { &#39;exclude&#39;: [&#39;9.0.0.1&#39;, &#39;9.0.0.2&#39;], }, &#39;_result_field&#39;: &#39;ips&#39;, &#39;_object&#39;: &#39;network&#39;, &#39;_object_parameters&#39;: { &#39;network&#39;: &#39;9.0.0.0/8&#39;, &#39;network_view&#39;: &#39;newdefaultnv&#39;, } } </code></pre> <p>Note this function call might not be valid for this particular field, this is just an example.</p> </blockquote> |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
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

<p>The network is part of the base object.</p></div>

#### network examples

<div class="field-examples" data-field-example="field-network">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/network?network=%3Cnetwork%3E
```

Request body example:

```json
{
  "network": ["<network>"]
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "network": ["<network>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-network-container">
<span id="network-container"></span><span id="network-network-container"></span><span id="network.network_container"></span>

<h3 id="field-network-container"><code>network_container</code></h3>

<p>The network container to which this network belongs (if any).</p>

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

<p>The network_container cannot be updated.</p>
<p>network_container cannot be written.</p></div>

#### network_container examples

<div class="field-examples" data-field-example="field-network-container">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/network?network_container=%3Cnetwork_container%3E
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "network_container": "<network_container>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-network-view">
<span id="network-view"></span><span id="network-network-view"></span><span id="network.network_view"></span>

<h3 id="field-network-view"><code>network_view</code></h3>

<p>The name of the network view in which this network resides.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | The default Network view |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>The default Network view</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The network_view is part of the base object.</p>
<p>The network_view cannot be updated.</p></div>

#### network_view examples

<div class="field-examples" data-field-example="field-network-view">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/network?network_view=%3Cnetwork_view%3E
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
  "_ref": "network/<object-reference>",
  "network_view": "<network_view>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-nextserver">
<span id="nextserver"></span><span id="network-nextserver"></span><span id="network.nextserver"></span>

<h3 id="field-nextserver"><code>nextserver</code></h3>

<p>The name in <a href="/reference/glossary/#glossary-fqdn">FQDN</a> and/or <a href="/reference/glossary/#glossary-ipv4addr">IPv4 Address</a> of the next
server that the host needs to boot.</p>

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

<p>nextserver is associated with the field <a href="/reference/objects/network/#network-use-nextserver">use_nextserver</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "network/<object-reference>",
  "nextserver": "<nextserver>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-options">
<span id="options"></span><span id="network-options"></span><span id="network.options"></span>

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

<p>options is associated with the field <a href="/reference/objects/network/#network-use-options">use_options</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "network/<object-reference>",
  "options": ["<options>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-port-control-blackout-setting">
<span id="port-control-blackout-setting"></span><span id="network-port-control-blackout-setting"></span><span id="network.port_control_blackout_setting"></span>

<h3 id="field-port-control-blackout-setting"><code>port_control_blackout_setting</code></h3>

<p>The port control blackout setting for this network.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-properties-blackoutsetting">Blackout Setting</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>{&#39;enable_blackout&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>port_control_blackout_setting is associated with the field <a href="/reference/objects/network/#network-use-blackout-setting">use_blackout_setting</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "network/<object-reference>",
  "port_control_blackout_setting": {"value":"<port_control_blackout_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-pxe-lease-time">
<span id="pxe-lease-time"></span><span id="network-pxe-lease-time"></span><span id="network.pxe_lease_time"></span>

<h3 id="field-pxe-lease-time"><code>pxe_lease_time</code></h3>

<p>The PXE lease time value of a DHCP Network object. Some hosts use PXE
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
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>pxe_lease_time is associated with the field <a href="/reference/objects/network/#network-use-pxe-lease-time">use_pxe_lease_time</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "network/<object-reference>",
  "pxe_lease_time": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-recycle-leases">
<span id="recycle-leases"></span><span id="network-recycle-leases"></span><span id="network.recycle_leases"></span>

<h3 id="field-recycle-leases"><code>recycle_leases</code></h3>

<p>If the field is set to True, the leases are kept in the Recycle Bin until one
week after expiration. Otherwise, the leases are permanently deleted.</p>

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

<p>recycle_leases is associated with the field <a href="/reference/objects/network/#network-use-recycle-leases">use_recycle_leases</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "network/<object-reference>",
  "recycle_leases": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-restart-if-needed">
<span id="restart-if-needed"></span><span id="network-restart-if-needed"></span><span id="network.restart_if_needed"></span>

<h3 id="field-restart-if-needed"><code>restart_if_needed</code></h3>

<p>Restarts the member service.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | No |
| Writable/updateable | Yes, when operation restrictions allow it |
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

<section class="field-detail" aria-labelledby="field-rir">
<span id="rir"></span><span id="network-rir"></span><span id="network.rir"></span>

<h3 id="field-rir"><code>rir</code></h3>

<p>The registry (RIR) that allocated the network address space.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>NONE</p></li> <li><p>RIPE</p></li> </ul> </dd> </dl> |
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

<p>The rir cannot be updated.</p>
<p>rir cannot be written.</p></div>

#### rir examples

<div class="field-examples" data-field-example="field-rir">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/network?rir=%3Crir%3E
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "rir": "<rir>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-rir-organization">
<span id="rir-organization"></span><span id="network-rir-organization"></span><span id="network.rir_organization"></span>

<h3 id="field-rir-organization"><code>rir_organization</code></h3>

<p>The RIR organization assoicated with the network.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### rir_organization examples

<div class="field-examples" data-field-example="field-rir-organization">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/network?rir_organization=%3Crir_organization%3E
```

Request body example:

```json
{
  "rir_organization": "<rir_organization>"
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "rir_organization": "<rir_organization>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-rir-registration-action">
<span id="rir-registration-action"></span><span id="network-rir-registration-action"></span><span id="network.rir_registration_action"></span>

<h3 id="field-rir-registration-action"><code>rir_registration_action</code></h3>

<p>The RIR registration action.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>CREATE</p></li> <li><p>DELETE</p></li> <li><p>MODIFY</p></li> <li><p>NONE</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | No |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>rir_registration_action is not readable.</p></div>

#### rir_registration_action examples

<div class="field-examples" data-field-example="field-rir-registration-action">

Request body example:

```json
{
  "rir_registration_action": "<rir_registration_action>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-rir-registration-status">
<span id="rir-registration-status"></span><span id="network-rir-registration-status"></span><span id="network.rir_registration_status"></span>

<h3 id="field-rir-registration-status"><code>rir_registration_status</code></h3>

<p>The registration status of the network in RIR.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>NOT_REGISTERED</p></li> <li><p>REGISTERED</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | NOT_REGISTERED |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>NOT_REGISTERED</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### rir_registration_status examples

<div class="field-examples" data-field-example="field-rir-registration-status">

Request body example:

```json
{
  "rir_registration_status": "<rir_registration_status>"
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "rir_registration_status": "<rir_registration_status>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-same-port-control-discovery-blackout">
<span id="same-port-control-discovery-blackout"></span><span id="network-same-port-control-discovery-blackout"></span><span id="network.same_port_control_discovery_blackout"></span>

<h3 id="field-same-port-control-discovery-blackout"><code>same_port_control_discovery_blackout</code></h3>

<p>If the field is set to True, the discovery blackout setting will be used
for port control blackout setting.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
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

<p>same_port_control_discovery_blackout is associated with the field <a href="/reference/objects/network/#network-use-blackout-setting">use_blackout_setting</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "network/<object-reference>",
  "same_port_control_discovery_blackout": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-send-rir-request">
<span id="send-rir-request"></span><span id="network-send-rir-request"></span><span id="network.send_rir_request"></span>

<h3 id="field-send-rir-request"><code>send_rir_request</code></h3>

<p>Determines whether to send the RIR registration request.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | No |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>send_rir_request is not readable.</p></div>

#### send_rir_request examples

<div class="field-examples" data-field-example="field-send-rir-request">

Request body example:

```json
{
  "send_rir_request": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-static-hosts">
<span id="static-hosts"></span><span id="network-static-hosts"></span><span id="network.static_hosts"></span>

<h3 id="field-static-hosts"><code>static_hosts</code></h3>

<p>The number of static DHCP addresses configured in the network.</p>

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
  "_ref": "network/<object-reference>",
  "static_hosts": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-subscribe-settings">
<span id="subscribe-settings"></span><span id="network-subscribe-settings"></span><span id="network.subscribe_settings"></span>

<h3 id="field-subscribe-settings"><code>subscribe_settings</code></h3>

<p>The DHCP Network Cisco ISE subscribe settings.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-ciscoise-subscribesetting">Cisco ISE subscribe settings struct</a> struct. |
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

<p>subscribe_settings is associated with the field <a href="/reference/objects/network/#network-use-subscribe-settings">use_subscribe_settings</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "network/<object-reference>",
  "subscribe_settings": {"value":"<subscribe_settings>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-template">
<span id="template"></span><span id="network-template"></span><span id="network.template"></span>

<h3 id="field-template"><code>template</code></h3>

<p>If set on creation, the network is created according to the values
specified in the selected template.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | No |
| Writable/updateable | Yes, when operation restrictions allow it |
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
<span id="total-hosts"></span><span id="network-total-hosts"></span><span id="network.total_hosts"></span>

<h3 id="field-total-hosts"><code>total_hosts</code></h3>

<p>The total number of DHCP addresses configured in the network.</p>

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
  "_ref": "network/<object-reference>",
  "total_hosts": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-unmanaged">
<span id="unmanaged"></span><span id="network-unmanaged"></span><span id="network.unmanaged"></span>

<h3 id="field-unmanaged"><code>unmanaged</code></h3>

<p>Determines whether the DHCP IPv4 Network is unmanaged or not.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### unmanaged examples

<div class="field-examples" data-field-example="field-unmanaged">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/network?unmanaged=%3Cunmanaged%3E
```

Request body example:

```json
{
  "unmanaged": true
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "unmanaged": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-unmanaged-count">
<span id="unmanaged-count"></span><span id="network-unmanaged-count"></span><span id="network.unmanaged_count"></span>

<h3 id="field-unmanaged-count"><code>unmanaged_count</code></h3>

<p>The number of unmanaged IP addresses as discovered by network
discovery.</p>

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

<p>The unmanaged_count cannot be updated.</p>
<p>unmanaged_count cannot be written.</p></div>

#### unmanaged_count examples

<div class="field-examples" data-field-example="field-unmanaged-count">

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "unmanaged_count": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-update-dns-on-lease-renewal">
<span id="update-dns-on-lease-renewal"></span><span id="network-update-dns-on-lease-renewal"></span><span id="network.update_dns_on_lease_renewal"></span>

<h3 id="field-update-dns-on-lease-renewal"><code>update_dns_on_lease_renewal</code></h3>

<p>This field controls whether the DHCP server updates DNS when a DHCP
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

<div class="field-notes"><strong>Additional notes:</strong>

<p>update_dns_on_lease_renewal is associated with the field <a href="/reference/objects/network/#network-use-update-dns-on-lease-renewal">use_update_dns_on_lease_renewal</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "network/<object-reference>",
  "update_dns_on_lease_renewal": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-authority">
<span id="use-authority"></span><span id="network-use-authority"></span><span id="network.use_authority"></span>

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

Request body example:

```json
{
  "use_authority": true
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "use_authority": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-blackout-setting">
<span id="use-blackout-setting"></span><span id="network-use-blackout-setting"></span><span id="network.use_blackout_setting"></span>

<h3 id="field-use-blackout-setting"><code>use_blackout_setting</code></h3>

<p>Use flag for: discovery_blackout_setting
, port_control_blackout_setting, same_port_control_discovery_blackout</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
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
  "_ref": "network/<object-reference>",
  "use_blackout_setting": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-bootfile">
<span id="use-bootfile"></span><span id="network-use-bootfile"></span><span id="network.use_bootfile"></span>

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

Request body example:

```json
{
  "use_bootfile": true
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "use_bootfile": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-bootserver">
<span id="use-bootserver"></span><span id="network-use-bootserver"></span><span id="network.use_bootserver"></span>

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

Request body example:

```json
{
  "use_bootserver": true
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "use_bootserver": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ddns-domainname">
<span id="use-ddns-domainname"></span><span id="network-use-ddns-domainname"></span><span id="network.use_ddns_domainname"></span>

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

Request body example:

```json
{
  "use_ddns_domainname": true
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "use_ddns_domainname": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ddns-generate-hostname">
<span id="use-ddns-generate-hostname"></span><span id="network-use-ddns-generate-hostname"></span><span id="network.use_ddns_generate_hostname"></span>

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

Request body example:

```json
{
  "use_ddns_generate_hostname": true
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "use_ddns_generate_hostname": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ddns-ttl">
<span id="use-ddns-ttl"></span><span id="network-use-ddns-ttl"></span><span id="network.use_ddns_ttl"></span>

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

Request body example:

```json
{
  "use_ddns_ttl": true
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "use_ddns_ttl": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ddns-update-fixed-addresses">
<span id="use-ddns-update-fixed-addresses"></span><span id="network-use-ddns-update-fixed-addresses"></span><span id="network.use_ddns_update_fixed_addresses"></span>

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

Request body example:

```json
{
  "use_ddns_update_fixed_addresses": true
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "use_ddns_update_fixed_addresses": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ddns-use-option81">
<span id="use-ddns-use-option81"></span><span id="network-use-ddns-use-option81"></span><span id="network.use_ddns_use_option81"></span>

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

Request body example:

```json
{
  "use_ddns_use_option81": true
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "use_ddns_use_option81": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-deny-bootp">
<span id="use-deny-bootp"></span><span id="network-use-deny-bootp"></span><span id="network.use_deny_bootp"></span>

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

Request body example:

```json
{
  "use_deny_bootp": true
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "use_deny_bootp": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-discovery-basic-polling-settings">
<span id="use-discovery-basic-polling-settings"></span><span id="network-use-discovery-basic-polling-settings"></span><span id="network.use_discovery_basic_polling_settings"></span>

<h3 id="field-use-discovery-basic-polling-settings"><code>use_discovery_basic_polling_settings</code></h3>

<p>Use flag for: discovery_basic_poll_settings</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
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
  "_ref": "network/<object-reference>",
  "use_discovery_basic_polling_settings": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-email-list">
<span id="use-email-list"></span><span id="network-use-email-list"></span><span id="network.use_email_list"></span>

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

Request body example:

```json
{
  "use_email_list": true
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "use_email_list": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-enable-ddns">
<span id="use-enable-ddns"></span><span id="network-use-enable-ddns"></span><span id="network.use_enable_ddns"></span>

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

Request body example:

```json
{
  "use_enable_ddns": true
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "use_enable_ddns": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-enable-dhcp-thresholds">
<span id="use-enable-dhcp-thresholds"></span><span id="network-use-enable-dhcp-thresholds"></span><span id="network.use_enable_dhcp_thresholds"></span>

<h3 id="field-use-enable-dhcp-thresholds"><code>use_enable_dhcp_thresholds</code></h3>

<p>Use flag for: enable_dhcp_thresholds</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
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

Request body example:

```json
{
  "use_enable_dhcp_thresholds": true
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "use_enable_dhcp_thresholds": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-enable-discovery">
<span id="use-enable-discovery"></span><span id="network-use-enable-discovery"></span><span id="network.use_enable_discovery"></span>

<h3 id="field-use-enable-discovery"><code>use_enable_discovery</code></h3>

<p>Use flag for: discovery_member
, enable_discovery</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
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
  "_ref": "network/<object-reference>",
  "use_enable_discovery": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-enable-ifmap-publishing">
<span id="use-enable-ifmap-publishing"></span><span id="network-use-enable-ifmap-publishing"></span><span id="network.use_enable_ifmap_publishing"></span>

<h3 id="field-use-enable-ifmap-publishing"><code>use_enable_ifmap_publishing</code></h3>

<p>Use flag for: enable_ifmap_publishing</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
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
  "_ref": "network/<object-reference>",
  "use_enable_ifmap_publishing": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ignore-dhcp-option-list-request">
<span id="use-ignore-dhcp-option-list-request"></span><span id="network-use-ignore-dhcp-option-list-request"></span><span id="network.use_ignore_dhcp_option_list_request"></span>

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

Request body example:

```json
{
  "use_ignore_dhcp_option_list_request": true
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "use_ignore_dhcp_option_list_request": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ignore-id">
<span id="use-ignore-id"></span><span id="network-use-ignore-id"></span><span id="network.use_ignore_id"></span>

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

Request body example:

```json
{
  "use_ignore_id": true
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "use_ignore_id": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ipam-email-addresses">
<span id="use-ipam-email-addresses"></span><span id="network-use-ipam-email-addresses"></span><span id="network.use_ipam_email_addresses"></span>

<h3 id="field-use-ipam-email-addresses"><code>use_ipam_email_addresses</code></h3>

<p>Use flag for: ipam_email_addresses</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### use_ipam_email_addresses examples

<div class="field-examples" data-field-example="field-use-ipam-email-addresses">

Request body example:

```json
{
  "use_ipam_email_addresses": true
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "use_ipam_email_addresses": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ipam-threshold-settings">
<span id="use-ipam-threshold-settings"></span><span id="network-use-ipam-threshold-settings"></span><span id="network.use_ipam_threshold_settings"></span>

<h3 id="field-use-ipam-threshold-settings"><code>use_ipam_threshold_settings</code></h3>

<p>Use flag for: ipam_threshold_settings</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### use_ipam_threshold_settings examples

<div class="field-examples" data-field-example="field-use-ipam-threshold-settings">

Request body example:

```json
{
  "use_ipam_threshold_settings": true
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "use_ipam_threshold_settings": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ipam-trap-settings">
<span id="use-ipam-trap-settings"></span><span id="network-use-ipam-trap-settings"></span><span id="network.use_ipam_trap_settings"></span>

<h3 id="field-use-ipam-trap-settings"><code>use_ipam_trap_settings</code></h3>

<p>Use flag for: ipam_trap_settings</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### use_ipam_trap_settings examples

<div class="field-examples" data-field-example="field-use-ipam-trap-settings">

Request body example:

```json
{
  "use_ipam_trap_settings": true
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "use_ipam_trap_settings": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-lease-scavenge-time">
<span id="use-lease-scavenge-time"></span><span id="network-use-lease-scavenge-time"></span><span id="network.use_lease_scavenge_time"></span>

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

Request body example:

```json
{
  "use_lease_scavenge_time": true
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "use_lease_scavenge_time": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-logic-filter-rules">
<span id="use-logic-filter-rules"></span><span id="network-use-logic-filter-rules"></span><span id="network.use_logic_filter_rules"></span>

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

Request body example:

```json
{
  "use_logic_filter_rules": true
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "use_logic_filter_rules": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-mgm-private">
<span id="use-mgm-private"></span><span id="network-use-mgm-private"></span><span id="network.use_mgm_private"></span>

<h3 id="field-use-mgm-private"><code>use_mgm_private</code></h3>

<p>Use flag for: mgm_private</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### use_mgm_private examples

<div class="field-examples" data-field-example="field-use-mgm-private">

Request body example:

```json
{
  "use_mgm_private": true
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "use_mgm_private": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-nextserver">
<span id="use-nextserver"></span><span id="network-use-nextserver"></span><span id="network.use_nextserver"></span>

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

Request body example:

```json
{
  "use_nextserver": true
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "use_nextserver": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-options">
<span id="use-options"></span><span id="network-use-options"></span><span id="network.use_options"></span>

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

Request body example:

```json
{
  "use_options": true
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "use_options": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-pxe-lease-time">
<span id="use-pxe-lease-time"></span><span id="network-use-pxe-lease-time"></span><span id="network.use_pxe_lease_time"></span>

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

Request body example:

```json
{
  "use_pxe_lease_time": true
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "use_pxe_lease_time": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-recycle-leases">
<span id="use-recycle-leases"></span><span id="network-use-recycle-leases"></span><span id="network.use_recycle_leases"></span>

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

Request body example:

```json
{
  "use_recycle_leases": true
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "use_recycle_leases": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-subscribe-settings">
<span id="use-subscribe-settings"></span><span id="network-use-subscribe-settings"></span><span id="network.use_subscribe_settings"></span>

<h3 id="field-use-subscribe-settings"><code>use_subscribe_settings</code></h3>

<p>Use flag for: subscribe_settings</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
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
  "_ref": "network/<object-reference>",
  "use_subscribe_settings": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-update-dns-on-lease-renewal">
<span id="use-update-dns-on-lease-renewal"></span><span id="network-use-update-dns-on-lease-renewal"></span><span id="network.use_update_dns_on_lease_renewal"></span>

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

Request body example:

```json
{
  "use_update_dns_on_lease_renewal": true
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "use_update_dns_on_lease_renewal": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-zone-associations">
<span id="use-zone-associations"></span><span id="network-use-zone-associations"></span><span id="network.use_zone_associations"></span>

<h3 id="field-use-zone-associations"><code>use_zone_associations</code></h3>

<p>Use flag for: zone_associations</p>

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



#### use_zone_associations examples

<div class="field-examples" data-field-example="field-use-zone-associations">

Request body example:

```json
{
  "use_zone_associations": true
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "use_zone_associations": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-utilization">
<span id="utilization"></span><span id="network-utilization"></span><span id="network.utilization"></span>

<h3 id="field-utilization"><code>utilization</code></h3>

<p>The network utilization in percentage.</p>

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

<p>The utilization cannot be updated.</p>
<p>utilization cannot be written.</p></div>

#### utilization examples

<div class="field-examples" data-field-example="field-utilization">

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "utilization": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-utilization-update">
<span id="utilization-update"></span><span id="network-utilization-update"></span><span id="network.utilization_update"></span>

<h3 id="field-utilization-update"><code>utilization_update</code></h3>

<p>The timestamp when the utilization statistics were last updated.</p>

| Attribute | Value |
|---|---|
| Type | Timestamp. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The utilization_update cannot be updated.</p>
<p>utilization_update cannot be written.</p></div>

#### utilization_update examples

<div class="field-examples" data-field-example="field-utilization-update">

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "utilization_update": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vlans">
<span id="vlans"></span><span id="network-vlans"></span><span id="network.vlans"></span>

<h3 id="field-vlans"><code>vlans</code></h3>

<p>List of VLANs assigned to Network.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-vlanlink">VLAN link</a> struct array. |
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



#### vlans examples

<div class="field-examples" data-field-example="field-vlans">

Request body example:

```json
{
  "vlans": ["<vlans>"]
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "vlans": ["<vlans>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-zone-associations">
<span id="zone-associations"></span><span id="network-zone-associations"></span><span id="network.zone_associations"></span>

<h3 id="field-zone-associations"><code>zone_associations</code></h3>

<p>The list of zones associated with this network.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-zoneassociation">Zone association</a> struct array. |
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

<p>zone_associations is associated with the field <a href="/reference/objects/network/#network-use-zone-associations">use_zone_associations</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### zone_associations examples

<div class="field-examples" data-field-example="field-zone-associations">

Request body example:

```json
{
  "zone_associations": ["<zone_associations>"]
}
```

Response field example:

```json
{
  "_ref": "network/<object-reference>",
  "zone_associations": ["<zone_associations>"]
}
```

</div>

</section>

<div class="callout info"><strong>Function calls:</strong> Call object functions with <code>POST</code> and the method-specific <code>_function</code> option. Supply documented input fields either as query arguments or in the request body, but not both. See the <a href="/getting-started/methods/#function-calls">function-call method guide</a> for the general request pattern; the function sections below remain the authoritative source for object-specific inputs, outputs, and restrictions.</div>

<section id="function-calls">
<h2>Function Calls</h2>
<section id="expand-network">
<a id="network-expand-network"></a><h3>expand_network</h3>
<p>This function reduces the subnet masks of a network by joining all
networks that fall under it. All the ranges and fixed addresses of the original
networks are reparented to the new joined network. Any network containers that
fall inside the bounds of the joined network are removed. The member
assignments for all the encompassed networks are joined together. The default
router, broadcast address, and subnet mask overrided from the joined network,
including the ranges and fixed addresses, are all cleaned up.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>auto_create_reversezone</strong> ( Bool. )
Determines whether or not to automatically create reverse-mapping zones.</p>
<p><strong>option_delete_ea</strong> ( String. Valid values are: “RETAIN”, “REMOVE” )
The option to be applied on deleted networks with existing extensible attribute.</p>
<p><strong>prefix</strong> ( Unsigned integer. ). This parameter is mandatory.
The netmask of the networks after the expand operation.</p>
<p><strong>Output fields</strong></p>
<p><strong>network</strong> ( String. )
The reference to the resulting network that is created after the expand
operation.</p>
</section>
<section id="next-available-ip">
<a id="network-next-available-ip"></a><h3>next_available_ip</h3>
<p>This function retrieves the next available IP in the network.</p>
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
<section id="next-available-network">
<a id="network-next-available-network"></a><h3>next_available_network</h3>
<p>This function will retrieve the next available network in the network.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>cidr</strong> ( Unsigned integer. )
The <a href="/reference/glossary/#glossary-cidr">CIDR</a> of the requested network(s). This is a required
parameter.</p>
<p><strong>exclude</strong> ( String array. )
An array of networks you want to exclude from the results.</p>
<p><strong>num</strong> ( Unsigned integer. )
The number of networks you are requesting.</p>
<p><strong>Output fields</strong></p>
<p><strong>networks</strong> ( String array. )
The requested network(s).</p>
</section>
<section id="next-available-vlan">
<a id="network-next-available-vlan"></a><h3>next_available_vlan</h3>
<p>This function retrieves the next available VLANs for
network to assign by given VLAN View/Range as parent.</p>
<p>This function supports multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>exclude</strong> ( String array. )
A list of VLAN IDs to exclude.</p>
<p><strong>num</strong> ( Unsigned integer. )
The number of VLANs you are requesting.</p>
<p><strong>Output fields</strong></p>
<p><strong>vlans</strong> ( A/An <a href="#legacy-link">vlan</a> object array. )
The requested VLANs.
The default value is “[]”.</p>
</section>
<section id="resize">
<a id="network-resize"></a><h3>resize</h3>
<p>This function will resize the current network.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>auto_create_reversezone</strong> ( Bool. )
Determines whether or not to automatically create reverse-mapping zones.</p>
<p><strong>prefix</strong> ( Unsigned integer. ). This parameter is mandatory.
The netmask of the network after resizing.</p>
<p><strong>reason</strong> ( String. )
The reason for resizing the network.</p>
<p><strong>send_rir_request</strong> ( Bool. )
Determines if it is required to send a request to update RIR registration.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="split-network">
<a id="network-split-network"></a><h3>split_network</h3>
<p>This function will split the current network into multiple smaller networks.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>add_all_subnetworks</strong> ( Bool. )
If this flag is True, then all possible subnets will be added.
Otherwise, only networks with fixed addresses will be added.</p>
<p><strong>auto_create_reversezone</strong> ( Bool. )
Determines whether or not to automatically create reverse-mapping zones
for the subnets.</p>
<p><strong>inherit_attributes</strong> ( Bool. )
Determines if extensible attributes from the pre-split network will be
inherited by the resulting networks.</p>
<p><strong>prefix</strong> ( Unsigned integer. ). This parameter is mandatory.
The appropriate subnet mask for each subnet created after splitting
the network.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
</section>

## Search-only fields

Every documented legacy search-only field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`contains_address`](#field-contains-address) | String. | Search-only | No | No | Yes |
| [`member`](#field-member) | String. | Search-only | No | No | Yes |

<section class="field-detail" aria-labelledby="field-contains-address">
<span id="contains-address"></span><span id="network-contains-address"></span><span id="network.contains_address"></span>

<h3 id="field-contains-address"><code>contains_address</code></h3>

<p>When specified in searches, the returned network is the smallest
network that contains this <a href="/reference/glossary/#glossary-ipv4addr">IPv4 Address</a>.</p>
<p>If specified, all other search attributes are ignored, except for
network_view.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>contains_address is a search-only field.</p></div>

#### contains_address examples

<div class="field-examples" data-field-example="field-contains-address">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/network?contains_address=%3Ccontains_address%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-member">
<span id="member"></span><span id="network-member"></span><span id="network.member"></span>

<h3 id="field-member"><code>member</code></h3>

<p>Used for searching networks by members that serve the network.
The input value must be “dhcpmember,ipv4address[,name]”
to search by Grid DHCP member by its IPv4 address, or
“ipv6dhcpmember,ipv6address[,name]”
to search by Grid DHCP member by its IPv6 address, or
“msdhcpserver,ipv4address” to search by Microsoft DHCP server.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>member is a search-only field.</p></div>

#### member examples

<div class="field-examples" data-field-example="field-member">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/network?member=%3Cmember%3E
```

</div>

</section>

## Examples

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-428-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-428-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-428-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-428-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-428-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-428-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-428-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-428-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-428-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-428-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-428-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-428-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-428-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-428-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/network?_return_fields=comment%2Cnetwork%2Cnetwork_view&_max_results=25"
```

</div>
<div id="tabs-428-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-428-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/network?_return_fields=comment%2Cnetwork%2Cnetwork_view&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-428-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-428-python-tab" data-language="python">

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
    "network",
    params={"_return_fields": "comment,network,network_view", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-428-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-428-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/network?_return_fields=comment%2Cnetwork%2Cnetwork_view&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-428-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-428-go-tab" data-language="go">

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

    object := newWAPIObject("network", []string{"comment", "network", "network_view"}, nil)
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
<div id="tabs-428-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-428-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/network", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "comment,network,network_view"), ("_max_results", "25")])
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

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-429-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-429-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-429-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-429-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-429-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-429-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-429-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-429-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-429-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-429-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-429-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-429-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-429-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-429-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "network": "<network>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/network"
```

</div>
<div id="tabs-429-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-429-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "network": "<network>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/network"
```

</div>
<div id="tabs-429-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-429-python-tab" data-language="python">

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
  "network": "<network>"
}

# Create operations target the object collection endpoint.
response = wapi.post("network", json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-429-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-429-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "network": "<network>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/network"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-429-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-429-go-tab" data-language="go">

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
  "network": "<network>"
}`
    payload := map[string]interface{}{}
    if err := json.Unmarshal([]byte(payloadJSON), &payload); err != nil {
        panic(err)
    }

    object := newWAPIObject("network", nil, payload)
    ref, err := conn.CreateObject(object)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-429-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-429-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/network", host);
    let payload: Value = serde_json::from_str(r#"{
  "network": "<network>"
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
<button id="tabs-430-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-430-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-430-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-430-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-430-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-430-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-430-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-430-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-430-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-430-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-430-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-430-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-430-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-430-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "authority": true,   "auto_create_reversezone": true }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-430-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-430-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "authority": true,   "auto_create_reversezone": true }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-430-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-430-python-tab" data-language="python">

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
  "authority": True,
  "auto_create_reversezone": True
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-430-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-430-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "authority": true,
  "auto_create_reversezone": true
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-430-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-430-go-tab" data-language="go">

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
  "authority": true,
  "auto_create_reversezone": true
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
<div id="tabs-430-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-430-rust-tab" data-language="rust">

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
  "authority": true,
  "auto_create_reversezone": true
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
<button id="tabs-431-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-431-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-431-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-431-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-431-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-431-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-431-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-431-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-431-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-431-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-431-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-431-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-431-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-431-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-431-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-431-bash-tab" data-language="bash">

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
<div id="tabs-431-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-431-python-tab" data-language="python">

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
<div id="tabs-431-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-431-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-431-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-431-go-tab" data-language="go">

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
<div id="tabs-431-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-431-rust-tab" data-language="rust">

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

Successful collection GET requests return matching objects. Successful create, update, and delete operations commonly return an object reference string unless return-field options request an object.

```json
[
  {
    "_ref": "network/<object-reference>",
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
<tr class="row-odd"><td><p>auto_create_reversezone</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>bootfile</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>bootserver</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cloud_info</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>cloud_shared</p></td>
<td><p>Bool</p></td>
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
<tr class="row-odd"><td><p>conflict_count</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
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
<tr class="row-even"><td><p>delete_reason</p></td>
<td><p>String</p></td>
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
<tr class="row-even"><td><p>disable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>discover_now_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>discovered_bgp_as</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_bridge_domain</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_tenant</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_vlan_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_vlan_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_vrf_description</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_vrf_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_vrf_rd</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovery_basic_poll_settings</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>discovery_blackout_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>discovery_engine_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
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
<tr class="row-even"><td><p>endpoint_sources</p></td>
<td><p>[obj]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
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
<tr class="row-even"><td><p>federated_realms</p></td>
<td><p>[struct]</p></td>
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
<tr class="row-even"><td><p>ipam_email_addresses</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipam_threshold_settings</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipam_trap_settings</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv4addr</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>last_rir_registration_update_sent</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>last_rir_registration_update_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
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
<tr class="row-odd"><td><p>logic_filter_rules</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>low_water_mark</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>low_water_mark_reset</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>members</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>mgm_private</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>mgm_private_overridable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ms_ad_user_data</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>netmask</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>network</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>network_container</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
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
<tr class="row-odd"><td><p>options</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>port_control_blackout_setting</p></td>
<td><p>struct</p></td>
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
<tr class="row-odd"><td><p>restart_if_needed</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>rir</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>rir_organization</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>rir_registration_action</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>rir_registration_status</p></td>
<td><p>String</p></td>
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
<tr class="row-odd"><td><p>send_rir_request</p></td>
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
<tr class="row-odd"><td><p>subscribe_settings</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>template</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>total_hosts</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>unmanaged</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>unmanaged_count</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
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
<tr class="row-odd"><td><p>use_authority</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_blackout_setting</p></td>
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
<tr class="row-odd"><td><p>use_ipam_email_addresses</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ipam_threshold_settings</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ipam_trap_settings</p></td>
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
<tr class="row-even"><td><p>use_mgm_private</p></td>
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
<tr class="row-even"><td><p>use_update_dns_on_lease_renewal</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_zone_associations</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>utilization</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>utilization_update</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>vlans</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>zone_associations</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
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
<tr class="row-even"><td><p>contains_address</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>member</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
