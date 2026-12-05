---
layout: "layouts/object.njk"
title: "discovery:deviceinterface : Device Interface object."
objectName: "discovery:deviceinterface"
objectTitle: "Device Interface object"
description: "Interfaces on devices discovered by Network Automation"
sourcePath: "objects/discovery.deviceinterface.html"
permalink: "/reference/objects/discovery-deviceinterface/index.html"
---

<span id="module-discovery:deviceinterface"></span><span id="discovery-deviceinterface-device-interface-object"></span>

## Object reference

<p>References to discovery:deviceinterface are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of a Discovery Device Interface object reference has the
following components:</p>
<blockquote><ul>
<li><p>Name of the device interface</p></li>
</ul>
</blockquote>
<p>Example: discovery:deviceinterface/ZG5zLmJpbmRfY25h:deviceinterface</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/discovery:deviceinterface` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are omitted from this table.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Scheduling</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

This object has no required create fields documented in the source reference, or creation is not supported.

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`admin_status`](#field-admin-status) | String. Valid values are: DOWN UP | Optional/conditional | Yes | No | No |
| [`admin_status_task_info`](#field-admin-status-task-info) | A <a href="/reference/structs/#struct-discovery-port-config-adminstatus">Port Config Admin Status</a> struct. | Optional/conditional | Yes | No | No |
| [`aggr_interface_name`](#field-aggr-interface-name) | String. | Optional/conditional | Yes | No | Yes |
| [`cap_if_admin_status_ind`](#field-cap-if-admin-status-ind) | Bool. | Optional/conditional | Yes | No | No |
| [`cap_if_admin_status_na_reason`](#field-cap-if-admin-status-na-reason) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`cap_if_description_ind`](#field-cap-if-description-ind) | Bool. | Optional/conditional | Yes | No | No |
| [`cap_if_description_na_reason`](#field-cap-if-description-na-reason) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`cap_if_net_deprovisioning_ipv4_ind`](#field-cap-if-net-deprovisioning-ipv4-ind) | Bool. | Optional/conditional | Yes | No | No |
| [`cap_if_net_deprovisioning_ipv4_na_reason`](#field-cap-if-net-deprovisioning-ipv4-na-reason) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`cap_if_net_deprovisioning_ipv6_ind`](#field-cap-if-net-deprovisioning-ipv6-ind) | Bool. | Optional/conditional | Yes | No | No |
| [`cap_if_net_deprovisioning_ipv6_na_reason`](#field-cap-if-net-deprovisioning-ipv6-na-reason) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`cap_if_net_provisioning_ipv4_ind`](#field-cap-if-net-provisioning-ipv4-ind) | Bool. | Optional/conditional | Yes | No | No |
| [`cap_if_net_provisioning_ipv4_na_reason`](#field-cap-if-net-provisioning-ipv4-na-reason) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`cap_if_net_provisioning_ipv6_ind`](#field-cap-if-net-provisioning-ipv6-ind) | Bool. | Optional/conditional | Yes | No | No |
| [`cap_if_net_provisioning_ipv6_na_reason`](#field-cap-if-net-provisioning-ipv6-na-reason) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`cap_if_vlan_assignment_ind`](#field-cap-if-vlan-assignment-ind) | Bool. | Optional/conditional | Yes | No | No |
| [`cap_if_vlan_assignment_na_reason`](#field-cap-if-vlan-assignment-na-reason) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`cap_if_voice_vlan_ind`](#field-cap-if-voice-vlan-ind) | Bool. | Optional/conditional | Yes | No | No |
| [`cap_if_voice_vlan_na_reason`](#field-cap-if-voice-vlan-na-reason) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`description`](#field-description) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`description_task_info`](#field-description-task-info) | A <a href="/reference/structs/#struct-discovery-port-config-description">Port Config Descrition</a> struct. | Optional/conditional | Yes | No | No |
| [`device`](#field-device) | String. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | No | No |
| [`duplex`](#field-duplex) | String. Valid values are: FULL HALF UNKNOWN UNSUPPORTED | Optional/conditional | Yes | No | No |
| [`extattrs`](#field-extattrs) | Extensible attributes. This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. | Optional/conditional | Yes | Yes | Yes |
| [`ifaddr_infos`](#field-ifaddr-infos) | An <a href="/reference/structs/#struct-discovery-ifaddrinfo">IfAddr information</a> struct array. | Optional/conditional | Yes | No | No |
| [`index`](#field-index) | Integer. | Optional/conditional | Yes | No | No |
| [`last_change`](#field-last-change) | Timestamp. | Optional/conditional | Yes | No | No |
| [`link_aggregation`](#field-link-aggregation) | Bool. | Optional/conditional | Yes | No | No |
| [`mac`](#field-mac) | String. | Optional/conditional | Yes | No | Yes |
| [`ms_ad_user_data`](#field-ms-ad-user-data) | An <a href="/reference/structs/#struct-msserver-aduser-data">Active Directory User Data</a> struct. | Optional/conditional | Yes | No | No |
| [`name`](#field-name) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`network_view`](#field-network-view) | String. | Optional/conditional | Yes | No | Yes |
| [`oper_status`](#field-oper-status) | String. Valid values are: DOWN UP | Optional/conditional | Yes | No | Yes |
| [`port_fast`](#field-port-fast) | String. Valid values are: DISABLED ENABLED | Optional/conditional | Yes | No | No |
| [`reserved_object`](#field-reserved-object) | String. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | No | No |
| [`speed`](#field-speed) | Unsigned integer. | Optional/conditional | Yes | No | Yes |
| [`trunk_status`](#field-trunk-status) | String. Valid values are: OFF ON | Optional/conditional | Yes | No | No |
| [`type`](#field-type) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`vlan_info_task_info`](#field-vlan-info-task-info) | A <a href="/reference/structs/#struct-discovery-port-config-vlaninfo">Port Config VLAN info</a> struct. | Optional/conditional | Yes | No | No |
| [`vlan_infos`](#field-vlan-infos) | A <a href="/reference/structs/#struct-discovery-vlaninfo">VLAN information</a> struct array. | Optional/conditional | Yes | No | No |
| [`vpc_peer`](#field-vpc-peer) | String. | Optional/conditional | Yes | No | Yes |
| [`vpc_peer_device`](#field-vpc-peer-device) | String. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | No | No |
| [`vrf_description`](#field-vrf-description) | String. | Optional/conditional | Yes | No | Yes |
| [`vrf_name`](#field-vrf-name) | String. | Optional/conditional | Yes | No | Yes |
| [`vrf_rd`](#field-vrf-rd) | String. | Optional/conditional | Yes | No | Yes |

<section class="field-detail" aria-labelledby="field-admin-status">
<span id="admin-status"></span><span id="discovery-deviceinterface-admin-status"></span><span id="discovery:deviceinterface.admin_status"></span>

<h3 id="field-admin-status"><code>admin_status</code></h3>

<p>Administrative state of the interface.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: DOWN UP |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The admin_status cannot be updated.</p>
<p>admin_status cannot be written.</p></div>

#### admin_status examples

<div class="field-examples" data-field-example="field-admin-status">

Response field example:

```json
{
  "_ref": "discovery:deviceinterface/<object-reference>",
  "admin_status": "<admin_status>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-admin-status-task-info">
<span id="admin-status-task-info"></span><span id="discovery-deviceinterface-admin-status-task-info"></span><span id="discovery:deviceinterface.admin_status_task_info"></span>

<h3 id="field-admin-status-task-info"><code>admin_status_task_info</code></h3>

<p>The configured admin status task info of the interface.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-discovery-port-config-adminstatus">Port Config Admin Status</a> struct. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The admin_status_task_info cannot be updated.</p>
<p>admin_status_task_info cannot be written.</p></div>

#### admin_status_task_info examples

<div class="field-examples" data-field-example="field-admin-status-task-info">

Response field example:

```json
{
  "_ref": "discovery:deviceinterface/<object-reference>",
  "admin_status_task_info": {"value":"<admin_status_task_info>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-aggr-interface-name">
<span id="aggr-interface-name"></span><span id="discovery-deviceinterface-aggr-interface-name"></span><span id="discovery:deviceinterface.aggr_interface_name"></span>

<h3 id="field-aggr-interface-name"><code>aggr_interface_name</code></h3>

<p>Name of the port channel current interface belongs to.</p>

| Attribute | Value |
|---|---|
| Type | String. |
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

<p>The aggr_interface_name cannot be updated.</p>
<p>aggr_interface_name cannot be written.</p></div>

#### aggr_interface_name examples

<div class="field-examples" data-field-example="field-aggr-interface-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/discovery:deviceinterface?aggr_interface_name=%3Caggr_interface_name%3E
```

Response field example:

```json
{
  "_ref": "discovery:deviceinterface/<object-reference>",
  "aggr_interface_name": "<aggr_interface_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cap-if-admin-status-ind">
<span id="cap-if-admin-status-ind"></span><span id="discovery-deviceinterface-cap-if-admin-status-ind"></span><span id="discovery:deviceinterface.cap_if_admin_status_ind"></span>

<h3 id="field-cap-if-admin-status-ind"><code>cap_if_admin_status_ind</code></h3>

<p>Determines whether to modify the admin status of the interface.</p>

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

<p>The cap_if_admin_status_ind cannot be updated.</p>
<p>cap_if_admin_status_ind cannot be written.</p></div>

#### cap_if_admin_status_ind examples

<div class="field-examples" data-field-example="field-cap-if-admin-status-ind">

Response field example:

```json
{
  "_ref": "discovery:deviceinterface/<object-reference>",
  "cap_if_admin_status_ind": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cap-if-admin-status-na-reason">
<span id="cap-if-admin-status-na-reason"></span><span id="discovery-deviceinterface-cap-if-admin-status-na-reason"></span><span id="discovery:deviceinterface.cap_if_admin_status_na_reason"></span>

<h3 id="field-cap-if-admin-status-na-reason"><code>cap_if_admin_status_na_reason</code></h3>

<p>The reason that the edit admin status action is not available.</p>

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

<p>The cap_if_admin_status_na_reason cannot be updated.</p>
<p>cap_if_admin_status_na_reason cannot be written.</p></div>

#### cap_if_admin_status_na_reason examples

<div class="field-examples" data-field-example="field-cap-if-admin-status-na-reason">

Response field example:

```json
{
  "_ref": "discovery:deviceinterface/<object-reference>",
  "cap_if_admin_status_na_reason": "<cap_if_admin_status_na_reason>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cap-if-description-ind">
<span id="cap-if-description-ind"></span><span id="discovery-deviceinterface-cap-if-description-ind"></span><span id="discovery:deviceinterface.cap_if_description_ind"></span>

<h3 id="field-cap-if-description-ind"><code>cap_if_description_ind</code></h3>

<p>Determines whether to modify the description of the interface.</p>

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

<p>The cap_if_description_ind cannot be updated.</p>
<p>cap_if_description_ind cannot be written.</p></div>

#### cap_if_description_ind examples

<div class="field-examples" data-field-example="field-cap-if-description-ind">

Response field example:

```json
{
  "_ref": "discovery:deviceinterface/<object-reference>",
  "cap_if_description_ind": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cap-if-description-na-reason">
<span id="cap-if-description-na-reason"></span><span id="discovery-deviceinterface-cap-if-description-na-reason"></span><span id="discovery:deviceinterface.cap_if_description_na_reason"></span>

<h3 id="field-cap-if-description-na-reason"><code>cap_if_description_na_reason</code></h3>

<p>The reason that the edit description action is not available.</p>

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

<p>The cap_if_description_na_reason cannot be updated.</p>
<p>cap_if_description_na_reason cannot be written.</p></div>

#### cap_if_description_na_reason examples

<div class="field-examples" data-field-example="field-cap-if-description-na-reason">

Response field example:

```json
{
  "_ref": "discovery:deviceinterface/<object-reference>",
  "cap_if_description_na_reason": "<cap_if_description_na_reason>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cap-if-net-deprovisioning-ipv4-ind">
<span id="cap-if-net-deprovisioning-ipv4-ind"></span><span id="discovery-deviceinterface-cap-if-net-deprovisioning-ipv4-ind"></span><span id="discovery:deviceinterface.cap_if_net_deprovisioning_ipv4_ind"></span>

<h3 id="field-cap-if-net-deprovisioning-ipv4-ind"><code>cap_if_net_deprovisioning_ipv4_ind</code></h3>

<p>Determines whether to deprovision a IPv4 network from the
interfaces.</p>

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

<p>The cap_if_net_deprovisioning_ipv4_ind cannot be updated.</p>
<p>cap_if_net_deprovisioning_ipv4_ind cannot be written.</p></div>

#### cap_if_net_deprovisioning_ipv4_ind examples

<div class="field-examples" data-field-example="field-cap-if-net-deprovisioning-ipv4-ind">

Response field example:

```json
{
  "_ref": "discovery:deviceinterface/<object-reference>",
  "cap_if_net_deprovisioning_ipv4_ind": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cap-if-net-deprovisioning-ipv4-na-reason">
<span id="cap-if-net-deprovisioning-ipv4-na-reason"></span><span id="discovery-deviceinterface-cap-if-net-deprovisioning-ipv4-na-reason"></span><span id="discovery:deviceinterface.cap_if_net_deprovisioning_ipv4_na_reason"></span>

<h3 id="field-cap-if-net-deprovisioning-ipv4-na-reason"><code>cap_if_net_deprovisioning_ipv4_na_reason</code></h3>

<p>The reason that the deprovision a IPv4 network from the interface.</p>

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

<p>The cap_if_net_deprovisioning_ipv4_na_reason cannot be updated.</p>
<p>cap_if_net_deprovisioning_ipv4_na_reason cannot be written.</p></div>

#### cap_if_net_deprovisioning_ipv4_na_reason examples

<div class="field-examples" data-field-example="field-cap-if-net-deprovisioning-ipv4-na-reason">

Response field example:

```json
{
  "_ref": "discovery:deviceinterface/<object-reference>",
  "cap_if_net_deprovisioning_ipv4_na_reason": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cap-if-net-deprovisioning-ipv6-ind">
<span id="cap-if-net-deprovisioning-ipv6-ind"></span><span id="discovery-deviceinterface-cap-if-net-deprovisioning-ipv6-ind"></span><span id="discovery:deviceinterface.cap_if_net_deprovisioning_ipv6_ind"></span>

<h3 id="field-cap-if-net-deprovisioning-ipv6-ind"><code>cap_if_net_deprovisioning_ipv6_ind</code></h3>

<p>Determines whether to deprovision a IPv6 network from the
interfaces.</p>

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

<p>The cap_if_net_deprovisioning_ipv6_ind cannot be updated.</p>
<p>cap_if_net_deprovisioning_ipv6_ind cannot be written.</p></div>

#### cap_if_net_deprovisioning_ipv6_ind examples

<div class="field-examples" data-field-example="field-cap-if-net-deprovisioning-ipv6-ind">

Response field example:

```json
{
  "_ref": "discovery:deviceinterface/<object-reference>",
  "cap_if_net_deprovisioning_ipv6_ind": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cap-if-net-deprovisioning-ipv6-na-reason">
<span id="cap-if-net-deprovisioning-ipv6-na-reason"></span><span id="discovery-deviceinterface-cap-if-net-deprovisioning-ipv6-na-reason"></span><span id="discovery:deviceinterface.cap_if_net_deprovisioning_ipv6_na_reason"></span>

<h3 id="field-cap-if-net-deprovisioning-ipv6-na-reason"><code>cap_if_net_deprovisioning_ipv6_na_reason</code></h3>

<p>The reason that the deprovision a IPv6 network from the interface.</p>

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

<p>The cap_if_net_deprovisioning_ipv6_na_reason cannot be updated.</p>
<p>cap_if_net_deprovisioning_ipv6_na_reason cannot be written.</p></div>

#### cap_if_net_deprovisioning_ipv6_na_reason examples

<div class="field-examples" data-field-example="field-cap-if-net-deprovisioning-ipv6-na-reason">

Response field example:

```json
{
  "_ref": "discovery:deviceinterface/<object-reference>",
  "cap_if_net_deprovisioning_ipv6_na_reason": "2001:db8::10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cap-if-net-provisioning-ipv4-ind">
<span id="cap-if-net-provisioning-ipv4-ind"></span><span id="discovery-deviceinterface-cap-if-net-provisioning-ipv4-ind"></span><span id="discovery:deviceinterface.cap_if_net_provisioning_ipv4_ind"></span>

<h3 id="field-cap-if-net-provisioning-ipv4-ind"><code>cap_if_net_provisioning_ipv4_ind</code></h3>

<p>Determines whether to modify the IPv4 network associated to the
interface.</p>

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

<p>The cap_if_net_provisioning_ipv4_ind cannot be updated.</p>
<p>cap_if_net_provisioning_ipv4_ind cannot be written.</p></div>

#### cap_if_net_provisioning_ipv4_ind examples

<div class="field-examples" data-field-example="field-cap-if-net-provisioning-ipv4-ind">

Response field example:

```json
{
  "_ref": "discovery:deviceinterface/<object-reference>",
  "cap_if_net_provisioning_ipv4_ind": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cap-if-net-provisioning-ipv4-na-reason">
<span id="cap-if-net-provisioning-ipv4-na-reason"></span><span id="discovery-deviceinterface-cap-if-net-provisioning-ipv4-na-reason"></span><span id="discovery:deviceinterface.cap_if_net_provisioning_ipv4_na_reason"></span>

<h3 id="field-cap-if-net-provisioning-ipv4-na-reason"><code>cap_if_net_provisioning_ipv4_na_reason</code></h3>

<p>The reason that IPv4 network provisioning is not available.</p>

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

<p>The cap_if_net_provisioning_ipv4_na_reason cannot be updated.</p>
<p>cap_if_net_provisioning_ipv4_na_reason cannot be written.</p></div>

#### cap_if_net_provisioning_ipv4_na_reason examples

<div class="field-examples" data-field-example="field-cap-if-net-provisioning-ipv4-na-reason">

Response field example:

```json
{
  "_ref": "discovery:deviceinterface/<object-reference>",
  "cap_if_net_provisioning_ipv4_na_reason": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cap-if-net-provisioning-ipv6-ind">
<span id="cap-if-net-provisioning-ipv6-ind"></span><span id="discovery-deviceinterface-cap-if-net-provisioning-ipv6-ind"></span><span id="discovery:deviceinterface.cap_if_net_provisioning_ipv6_ind"></span>

<h3 id="field-cap-if-net-provisioning-ipv6-ind"><code>cap_if_net_provisioning_ipv6_ind</code></h3>

<p>Determines whether to modify the IPv6 network associated to the
interface.</p>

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

<p>The cap_if_net_provisioning_ipv6_ind cannot be updated.</p>
<p>cap_if_net_provisioning_ipv6_ind cannot be written.</p></div>

#### cap_if_net_provisioning_ipv6_ind examples

<div class="field-examples" data-field-example="field-cap-if-net-provisioning-ipv6-ind">

Response field example:

```json
{
  "_ref": "discovery:deviceinterface/<object-reference>",
  "cap_if_net_provisioning_ipv6_ind": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cap-if-net-provisioning-ipv6-na-reason">
<span id="cap-if-net-provisioning-ipv6-na-reason"></span><span id="discovery-deviceinterface-cap-if-net-provisioning-ipv6-na-reason"></span><span id="discovery:deviceinterface.cap_if_net_provisioning_ipv6_na_reason"></span>

<h3 id="field-cap-if-net-provisioning-ipv6-na-reason"><code>cap_if_net_provisioning_ipv6_na_reason</code></h3>

<p>The reason that IPv6 network provisioning is not available.</p>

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

<p>The cap_if_net_provisioning_ipv6_na_reason cannot be updated.</p>
<p>cap_if_net_provisioning_ipv6_na_reason cannot be written.</p></div>

#### cap_if_net_provisioning_ipv6_na_reason examples

<div class="field-examples" data-field-example="field-cap-if-net-provisioning-ipv6-na-reason">

Response field example:

```json
{
  "_ref": "discovery:deviceinterface/<object-reference>",
  "cap_if_net_provisioning_ipv6_na_reason": "2001:db8::10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cap-if-vlan-assignment-ind">
<span id="cap-if-vlan-assignment-ind"></span><span id="discovery-deviceinterface-cap-if-vlan-assignment-ind"></span><span id="discovery:deviceinterface.cap_if_vlan_assignment_ind"></span>

<h3 id="field-cap-if-vlan-assignment-ind"><code>cap_if_vlan_assignment_ind</code></h3>

<p>Determines whether to modify the VLAN assignement of the
interface.</p>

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

<p>The cap_if_vlan_assignment_ind cannot be updated.</p>
<p>cap_if_vlan_assignment_ind cannot be written.</p></div>

#### cap_if_vlan_assignment_ind examples

<div class="field-examples" data-field-example="field-cap-if-vlan-assignment-ind">

Response field example:

```json
{
  "_ref": "discovery:deviceinterface/<object-reference>",
  "cap_if_vlan_assignment_ind": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cap-if-vlan-assignment-na-reason">
<span id="cap-if-vlan-assignment-na-reason"></span><span id="discovery-deviceinterface-cap-if-vlan-assignment-na-reason"></span><span id="discovery:deviceinterface.cap_if_vlan_assignment_na_reason"></span>

<h3 id="field-cap-if-vlan-assignment-na-reason"><code>cap_if_vlan_assignment_na_reason</code></h3>

<p>The reason that VLAN assignment action is not available.</p>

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

<p>The cap_if_vlan_assignment_na_reason cannot be updated.</p>
<p>cap_if_vlan_assignment_na_reason cannot be written.</p></div>

#### cap_if_vlan_assignment_na_reason examples

<div class="field-examples" data-field-example="field-cap-if-vlan-assignment-na-reason">

Response field example:

```json
{
  "_ref": "discovery:deviceinterface/<object-reference>",
  "cap_if_vlan_assignment_na_reason": "<cap_if_vlan_assignment_na_reason>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cap-if-voice-vlan-ind">
<span id="cap-if-voice-vlan-ind"></span><span id="discovery-deviceinterface-cap-if-voice-vlan-ind"></span><span id="discovery:deviceinterface.cap_if_voice_vlan_ind"></span>

<h3 id="field-cap-if-voice-vlan-ind"><code>cap_if_voice_vlan_ind</code></h3>

<p>Determines whether to modify the voice VLAN assignement
of the interface.</p>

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

<p>The cap_if_voice_vlan_ind cannot be updated.</p>
<p>cap_if_voice_vlan_ind cannot be written.</p></div>

#### cap_if_voice_vlan_ind examples

<div class="field-examples" data-field-example="field-cap-if-voice-vlan-ind">

Response field example:

```json
{
  "_ref": "discovery:deviceinterface/<object-reference>",
  "cap_if_voice_vlan_ind": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cap-if-voice-vlan-na-reason">
<span id="cap-if-voice-vlan-na-reason"></span><span id="discovery-deviceinterface-cap-if-voice-vlan-na-reason"></span><span id="discovery:deviceinterface.cap_if_voice_vlan_na_reason"></span>

<h3 id="field-cap-if-voice-vlan-na-reason"><code>cap_if_voice_vlan_na_reason</code></h3>

<p>The reason that voice VLAN assignment action is not available.</p>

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

<p>The cap_if_voice_vlan_na_reason cannot be updated.</p>
<p>cap_if_voice_vlan_na_reason cannot be written.</p></div>

#### cap_if_voice_vlan_na_reason examples

<div class="field-examples" data-field-example="field-cap-if-voice-vlan-na-reason">

Response field example:

```json
{
  "_ref": "discovery:deviceinterface/<object-reference>",
  "cap_if_voice_vlan_na_reason": "<cap_if_voice_vlan_na_reason>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-description">
<span id="description"></span><span id="discovery-deviceinterface-description"></span><span id="discovery:deviceinterface.description"></span>

<h3 id="field-description"><code>description</code></h3>

<p>The description of the interface.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The description cannot be updated.</p>
<p>description cannot be written.</p></div>

#### description examples

<div class="field-examples" data-field-example="field-description">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/discovery:deviceinterface?description=%3Cdescription%3E
```

Response field example:

```json
{
  "_ref": "discovery:deviceinterface/<object-reference>",
  "description": "<description>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-description-task-info">
<span id="description-task-info"></span><span id="discovery-deviceinterface-description-task-info"></span><span id="discovery:deviceinterface.description_task_info"></span>

<h3 id="field-description-task-info"><code>description_task_info</code></h3>

<p>The configured description task info of the interface.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-discovery-port-config-description">Port Config Descrition</a> struct. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The description_task_info cannot be updated.</p>
<p>description_task_info cannot be written.</p></div>

#### description_task_info examples

<div class="field-examples" data-field-example="field-description-task-info">

Response field example:

```json
{
  "_ref": "discovery:deviceinterface/<object-reference>",
  "description_task_info": {"value":"<description_task_info>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-device">
<span id="device"></span><span id="discovery-deviceinterface-device"></span><span id="discovery:deviceinterface.device"></span>

<h3 id="field-device"><code>device</code></h3>

<p>The ref to the device to which the interface belongs.</p>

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

<p>The device cannot be updated.</p>
<p>device cannot be written.</p></div>

#### device examples

<div class="field-examples" data-field-example="field-device">

Response field example:

```json
{
  "_ref": "discovery:deviceinterface/<object-reference>",
  "device": "<device>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-duplex">
<span id="duplex"></span><span id="discovery-deviceinterface-duplex"></span><span id="discovery:deviceinterface.duplex"></span>

<h3 id="field-duplex"><code>duplex</code></h3>

<p>The duplex state of the interface.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: FULL HALF UNKNOWN UNSUPPORTED |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The duplex cannot be updated.</p>
<p>duplex cannot be written.</p></div>

#### duplex examples

<div class="field-examples" data-field-example="field-duplex">

Response field example:

```json
{
  "_ref": "discovery:deviceinterface/<object-reference>",
  "duplex": "<duplex>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-extattrs">
<span id="extattrs"></span><span id="discovery-deviceinterface-extattrs"></span><span id="discovery:deviceinterface.extattrs"></span>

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
GET https://<host>/wapi/v2.13.7/discovery:deviceinterface?extattrs=%3Cextattrs%3E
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
  "_ref": "discovery:deviceinterface/<object-reference>",
  "extattrs": {"<attribute-name>": {"value": "<value>"}}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ifaddr-infos">
<span id="ifaddr-infos"></span><span id="discovery-deviceinterface-ifaddr-infos"></span><span id="discovery:deviceinterface.ifaddr_infos"></span>

<h3 id="field-ifaddr-infos"><code>ifaddr_infos</code></h3>

<p>List of IFaddr information associated with the interface.</p>

| Attribute | Value |
|---|---|
| Type | An <a href="/reference/structs/#struct-discovery-ifaddrinfo">IfAddr information</a> struct array. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The ifaddr_infos cannot be updated.</p>
<p>ifaddr_infos cannot be written.</p></div>

#### ifaddr_infos examples

<div class="field-examples" data-field-example="field-ifaddr-infos">

Response field example:

```json
{
  "_ref": "discovery:deviceinterface/<object-reference>",
  "ifaddr_infos": ["<ifaddr_infos>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-index">
<span id="index"></span><span id="discovery-deviceinterface-index"></span><span id="discovery:deviceinterface.index"></span>

<h3 id="field-index"><code>index</code></h3>

<p>The interface index number, as reported by SNMP.</p>

| Attribute | Value |
|---|---|
| Type | Integer. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The index cannot be updated.</p>
<p>index cannot be written.</p></div>

#### index examples

<div class="field-examples" data-field-example="field-index">

Response field example:

```json
{
  "_ref": "discovery:deviceinterface/<object-reference>",
  "index": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-last-change">
<span id="last-change"></span><span id="discovery-deviceinterface-last-change"></span><span id="discovery:deviceinterface.last_change"></span>

<h3 id="field-last-change"><code>last_change</code></h3>

<p>Timestamp of the last interface property change detected.</p>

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

<p>The last_change cannot be updated.</p>
<p>last_change cannot be written.</p></div>

#### last_change examples

<div class="field-examples" data-field-example="field-last-change">

Response field example:

```json
{
  "_ref": "discovery:deviceinterface/<object-reference>",
  "last_change": "<last_change>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-link-aggregation">
<span id="link-aggregation"></span><span id="discovery-deviceinterface-link-aggregation"></span><span id="discovery:deviceinterface.link_aggregation"></span>

<h3 id="field-link-aggregation"><code>link_aggregation</code></h3>

<p>This field indicates if this is a link aggregation interface.</p>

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

<p>The link_aggregation cannot be updated.</p>
<p>link_aggregation cannot be written.</p></div>

#### link_aggregation examples

<div class="field-examples" data-field-example="field-link-aggregation">

Response field example:

```json
{
  "_ref": "discovery:deviceinterface/<object-reference>",
  "link_aggregation": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-mac">
<span id="mac"></span><span id="discovery-deviceinterface-mac"></span><span id="discovery:deviceinterface.mac"></span>

<h3 id="field-mac"><code>mac</code></h3>

<p>The MAC address of the interface.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The mac cannot be updated.</p>
<p>mac cannot be written.</p></div>

#### mac examples

<div class="field-examples" data-field-example="field-mac">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/discovery:deviceinterface?mac=%3Cmac%3E
```

Response field example:

```json
{
  "_ref": "discovery:deviceinterface/<object-reference>",
  "mac": "<mac>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-ad-user-data">
<span id="ms-ad-user-data"></span><span id="discovery-deviceinterface-ms-ad-user-data"></span><span id="discovery:deviceinterface.ms_ad_user_data"></span>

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
  "_ref": "discovery:deviceinterface/<object-reference>",
  "ms_ad_user_data": {"value":"<ms_ad_user_data>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="discovery-deviceinterface-name"></span><span id="discovery:deviceinterface.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The interface system name.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The name is part of the base object.</p>
<p>The name cannot be updated.</p>
<p>name cannot be written.</p></div>

#### name examples

<div class="field-examples" data-field-example="field-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/discovery:deviceinterface?name=%3Cname%3E
```

Response field example:

```json
{
  "_ref": "discovery:deviceinterface/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-network-view">
<span id="network-view"></span><span id="discovery-deviceinterface-network-view"></span><span id="discovery:deviceinterface.network_view"></span>

<h3 id="field-network-view"><code>network_view</code></h3>

<p>Th name of the network view.</p>

| Attribute | Value |
|---|---|
| Type | String. |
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

<p>The network_view cannot be updated.</p>
<p>network_view cannot be written.</p></div>

#### network_view examples

<div class="field-examples" data-field-example="field-network-view">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/discovery:deviceinterface?network_view=%3Cnetwork_view%3E
```

Response field example:

```json
{
  "_ref": "discovery:deviceinterface/<object-reference>",
  "network_view": "<network_view>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-oper-status">
<span id="oper-status"></span><span id="discovery-deviceinterface-oper-status"></span><span id="discovery:deviceinterface.oper_status"></span>

<h3 id="field-oper-status"><code>oper_status</code></h3>

<p>Operating state of the interface.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: DOWN UP |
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

<p>The oper_status cannot be updated.</p>
<p>oper_status cannot be written.</p></div>

#### oper_status examples

<div class="field-examples" data-field-example="field-oper-status">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/discovery:deviceinterface?oper_status=%3Coper_status%3E
```

Response field example:

```json
{
  "_ref": "discovery:deviceinterface/<object-reference>",
  "oper_status": "<oper_status>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-port-fast">
<span id="port-fast"></span><span id="discovery-deviceinterface-port-fast"></span><span id="discovery:deviceinterface.port_fast"></span>

<h3 id="field-port-fast"><code>port_fast</code></h3>

<p>The Port Fast status of the interface.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: DISABLED ENABLED |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The port_fast cannot be updated.</p>
<p>port_fast cannot be written.</p></div>

#### port_fast examples

<div class="field-examples" data-field-example="field-port-fast">

Response field example:

```json
{
  "_ref": "discovery:deviceinterface/<object-reference>",
  "port_fast": "<port_fast>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-reserved-object">
<span id="reserved-object"></span><span id="discovery-deviceinterface-reserved-object"></span><span id="discovery:deviceinterface.reserved_object"></span>

<h3 id="field-reserved-object"><code>reserved_object</code></h3>

<p>The reference to object(Host/FixedAddress/GridMember) to which this
port is reserved.</p>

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

<p>The reserved_object cannot be updated.</p>
<p>reserved_object cannot be written.</p></div>

#### reserved_object examples

<div class="field-examples" data-field-example="field-reserved-object">

Response field example:

```json
{
  "_ref": "discovery:deviceinterface/<object-reference>",
  "reserved_object": "<reserved_object>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-speed">
<span id="speed"></span><span id="discovery-deviceinterface-speed"></span><span id="discovery:deviceinterface.speed"></span>

<h3 id="field-speed"><code>speed</code></h3>

<p>The interface speed in bps.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The speed cannot be updated.</p>
<p>speed cannot be written.</p></div>

#### speed examples

<div class="field-examples" data-field-example="field-speed">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/discovery:deviceinterface?speed=%3Cspeed%3E
```

Response field example:

```json
{
  "_ref": "discovery:deviceinterface/<object-reference>",
  "speed": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-trunk-status">
<span id="trunk-status"></span><span id="discovery-deviceinterface-trunk-status"></span><span id="discovery:deviceinterface.trunk_status"></span>

<h3 id="field-trunk-status"><code>trunk_status</code></h3>

<p>Indicates if the interface is tagged as a VLAN trunk or not.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: OFF ON |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The trunk_status cannot be updated.</p>
<p>trunk_status cannot be written.</p></div>

#### trunk_status examples

<div class="field-examples" data-field-example="field-trunk-status">

Response field example:

```json
{
  "_ref": "discovery:deviceinterface/<object-reference>",
  "trunk_status": "<trunk_status>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-type">
<span id="type"></span><span id="discovery-deviceinterface-type"></span><span id="discovery:deviceinterface.type"></span>

<h3 id="field-type"><code>type</code></h3>

<p>The type of interface.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The type is part of the base object.</p>
<p>The type cannot be updated.</p>
<p>type cannot be written.</p></div>

#### type examples

<div class="field-examples" data-field-example="field-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/discovery:deviceinterface?type=%3Ctype%3E
```

Response field example:

```json
{
  "_ref": "discovery:deviceinterface/<object-reference>",
  "type": "<type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vlan-info-task-info">
<span id="vlan-info-task-info"></span><span id="discovery-deviceinterface-vlan-info-task-info"></span><span id="discovery:deviceinterface.vlan_info_task_info"></span>

<h3 id="field-vlan-info-task-info"><code>vlan_info_task_info</code></h3>

<p>The configured VLAN status task info of the interface.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-discovery-port-config-vlaninfo">Port Config VLAN info</a> struct. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The vlan_info_task_info cannot be updated.</p>
<p>vlan_info_task_info cannot be written.</p></div>

#### vlan_info_task_info examples

<div class="field-examples" data-field-example="field-vlan-info-task-info">

Response field example:

```json
{
  "_ref": "discovery:deviceinterface/<object-reference>",
  "vlan_info_task_info": {"value":"<vlan_info_task_info>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vlan-infos">
<span id="vlan-infos"></span><span id="discovery-deviceinterface-vlan-infos"></span><span id="discovery:deviceinterface.vlan_infos"></span>

<h3 id="field-vlan-infos"><code>vlan_infos</code></h3>

<p>The list of VLAN information associated with the interface.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-discovery-vlaninfo">VLAN information</a> struct array. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The vlan_infos cannot be updated.</p>
<p>vlan_infos cannot be written.</p></div>

#### vlan_infos examples

<div class="field-examples" data-field-example="field-vlan-infos">

Response field example:

```json
{
  "_ref": "discovery:deviceinterface/<object-reference>",
  "vlan_infos": ["<vlan_infos>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vpc-peer">
<span id="vpc-peer"></span><span id="discovery-deviceinterface-vpc-peer"></span><span id="discovery:deviceinterface.vpc_peer"></span>

<h3 id="field-vpc-peer"><code>vpc_peer</code></h3>

<p>Aggregated interface name of vPC peer device current port is connected to.</p>

| Attribute | Value |
|---|---|
| Type | String. |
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

<p>The vpc_peer cannot be updated.</p>
<p>vpc_peer cannot be written.</p></div>

#### vpc_peer examples

<div class="field-examples" data-field-example="field-vpc-peer">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/discovery:deviceinterface?vpc_peer=%3Cvpc_peer%3E
```

Response field example:

```json
{
  "_ref": "discovery:deviceinterface/<object-reference>",
  "vpc_peer": "<vpc_peer>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vpc-peer-device">
<span id="vpc-peer-device"></span><span id="discovery-deviceinterface-vpc-peer-device"></span><span id="discovery:deviceinterface.vpc_peer_device"></span>

<h3 id="field-vpc-peer-device"><code>vpc_peer_device</code></h3>

<p>The reference to vPC peer device.</p>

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

<p>The vpc_peer_device cannot be updated.</p>
<p>vpc_peer_device cannot be written.</p></div>

#### vpc_peer_device examples

<div class="field-examples" data-field-example="field-vpc-peer-device">

Response field example:

```json
{
  "_ref": "discovery:deviceinterface/<object-reference>",
  "vpc_peer_device": "<vpc_peer_device>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vrf-description">
<span id="vrf-description"></span><span id="discovery-deviceinterface-vrf-description"></span><span id="discovery:deviceinterface.vrf_description"></span>

<h3 id="field-vrf-description"><code>vrf_description</code></h3>

<p>The description of the Virtual Routing and Forwarding (VRF) associated
with the interface.</p>

| Attribute | Value |
|---|---|
| Type | String. |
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

<p>The vrf_description cannot be updated.</p>
<p>vrf_description cannot be written.</p></div>

#### vrf_description examples

<div class="field-examples" data-field-example="field-vrf-description">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/discovery:deviceinterface?vrf_description=%3Cvrf_description%3E
```

Response field example:

```json
{
  "_ref": "discovery:deviceinterface/<object-reference>",
  "vrf_description": "<vrf_description>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vrf-name">
<span id="vrf-name"></span><span id="discovery-deviceinterface-vrf-name"></span><span id="discovery:deviceinterface.vrf_name"></span>

<h3 id="field-vrf-name"><code>vrf_name</code></h3>

<p>The name of the Virtual Routing and Forwarding (VRF) associated with
the interface.</p>

| Attribute | Value |
|---|---|
| Type | String. |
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

<p>The vrf_name cannot be updated.</p>
<p>vrf_name cannot be written.</p></div>

#### vrf_name examples

<div class="field-examples" data-field-example="field-vrf-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/discovery:deviceinterface?vrf_name=%3Cvrf_name%3E
```

Response field example:

```json
{
  "_ref": "discovery:deviceinterface/<object-reference>",
  "vrf_name": "<vrf_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vrf-rd">
<span id="vrf-rd"></span><span id="discovery-deviceinterface-vrf-rd"></span><span id="discovery:deviceinterface.vrf_rd"></span>

<h3 id="field-vrf-rd"><code>vrf_rd</code></h3>

<p>The route distinguisher of the Virtual Routing and Forwarding (VRF)
associated with the interface.</p>

| Attribute | Value |
|---|---|
| Type | String. |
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

<p>The vrf_rd cannot be updated.</p>
<p>vrf_rd cannot be written.</p></div>

#### vrf_rd examples

<div class="field-examples" data-field-example="field-vrf-rd">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/discovery:deviceinterface?vrf_rd=%3Cvrf_rd%3E
```

Response field example:

```json
{
  "_ref": "discovery:deviceinterface/<object-reference>",
  "vrf_rd": "<vrf_rd>"
}
```

</div>

</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-106-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-106-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-106-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-106-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-106-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-106-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-106-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-106-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-106-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-106-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-106-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-106-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-106-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-106-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/discovery:deviceinterface?_return_fields=name%2Ctype&_max_results=25"
```

</div>
<div id="tabs-106-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-106-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/discovery:deviceinterface?_return_fields=name%2Ctype&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-106-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-106-python-tab" data-language="python">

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
    "discovery:deviceinterface",
    params={"_return_fields": "name,type", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-106-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-106-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/discovery:deviceinterface?_return_fields=name%2Ctype&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-106-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-106-go-tab" data-language="go">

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

    object := newWAPIObject("discovery:deviceinterface", []string{"name", "type"}, nil)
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
<div id="tabs-106-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-106-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/discovery:deviceinterface", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "name,type"), ("_max_results", "25")])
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

The Search section for `description` documents regex support. The pattern `^(example1|example2)$` selects either complete value, not a literal list: replace these illustrative values with appropriate data. Matches depend on actual Grid data and may be empty.

Read-only GET URL template (replace the host; the WAPI version matches the legacy capability evidence):

```text
https://GRID_HOST/wapi/v2.13.7/discovery:deviceinterface?description%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

### Create example

This object is documented as not supporting create operations in the current WAPI reference.

### Update example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-107-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-107-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-107-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-107-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-107-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-107-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-107-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-107-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-107-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-107-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-107-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-107-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-107-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-107-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "extattrs": {"<attribute-name>": {"value": "<value>"}} }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-107-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-107-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "extattrs": {"<attribute-name>": {"value": "<value>"}} }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-107-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-107-python-tab" data-language="python">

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
  "extattrs": {"<attribute-name>": {"value": "<value>"}}
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-107-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-107-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "extattrs": {"<attribute-name>": {"value": "<value>"}}
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-107-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-107-go-tab" data-language="go">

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
  "extattrs": {"<attribute-name>": {"value": "<value>"}}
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
<div id="tabs-107-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-107-rust-tab" data-language="rust">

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
  "extattrs": {"<attribute-name>": {"value": "<value>"}}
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

Successful collection GET requests return matching objects. Successful update operations commonly return an object reference string unless return-field options request an object.

```json
[
  {
    "_ref": "discovery:deviceinterface/<object-reference>",
    "admin_status": "<admin_status>"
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
<tr class="row-even"><td><p>admin_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>admin_status_task_info</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>aggr_interface_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>cap_if_admin_status_ind</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cap_if_admin_status_na_reason</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>cap_if_description_ind</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cap_if_description_na_reason</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>cap_if_net_deprovisioning_ipv4_ind</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cap_if_net_deprovisioning_ipv4_na_reason</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>cap_if_net_deprovisioning_ipv6_ind</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cap_if_net_deprovisioning_ipv6_na_reason</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>cap_if_net_provisioning_ipv4_ind</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cap_if_net_provisioning_ipv4_na_reason</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>cap_if_net_provisioning_ipv6_ind</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cap_if_net_provisioning_ipv6_na_reason</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>cap_if_vlan_assignment_ind</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cap_if_vlan_assignment_na_reason</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>cap_if_voice_vlan_ind</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cap_if_voice_vlan_na_reason</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>description</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>description_task_info</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>device</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>duplex</p></td>
<td><p>String</p></td>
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
<tr class="row-even"><td><p>ifaddr_infos</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>index</p></td>
<td><p>Integer</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>last_change</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>link_aggregation</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>mac</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>ms_ad_user_data</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>network_view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>oper_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>port_fast</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>reserved_object</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>speed</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-even"><td><p>trunk_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>vlan_info_task_info</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>vlan_infos</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>vpc_peer</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>vpc_peer_device</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>vrf_description</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>vrf_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>vrf_rd</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
