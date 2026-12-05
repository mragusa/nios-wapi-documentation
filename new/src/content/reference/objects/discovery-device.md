---
layout: "layouts/object.njk"
title: "discovery:device : Discovery Device object."
objectName: "discovery:device"
objectTitle: "Discovery Device object"
description: "The devices discovered by Network Automation"
sourcePath: "objects/discovery.device.html"
permalink: "/reference/objects/discovery-device/index.html"
---

<span id="module-discovery:device"></span><span id="discovery-device-discovery-device-object"></span>

## Object reference

<p>References to discovery:device are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of a Discovery Device object reference has the following
components:</p>
<blockquote><ul>
<li><p>Name of the device</p></li>
<li><p>Name of the network view</p></li>
</ul>
</blockquote>
<p>Example: discovery:device/ZG5zLmJpbmRfY25h:somedevice/mynview</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/discovery:device` | Collection query. Returns matching objects; request body is not used. |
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
| [`address`](#field-address) | String. | Optional/conditional | Yes | No | Yes |
| [`address_ref`](#field-address-ref) | String. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | No | No |
| [`available_mgmt_ips`](#field-available-mgmt-ips) | String array. | Optional/conditional | Yes | No | No |
| [`cap_admin_status_ind`](#field-cap-admin-status-ind) | Bool. | Optional/conditional | Yes | No | No |
| [`cap_admin_status_na_reason`](#field-cap-admin-status-na-reason) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`cap_description_ind`](#field-cap-description-ind) | Bool. | Optional/conditional | Yes | No | No |
| [`cap_description_na_reason`](#field-cap-description-na-reason) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`cap_net_deprovisioning_ind`](#field-cap-net-deprovisioning-ind) | Bool. | Optional/conditional | Yes | No | No |
| [`cap_net_deprovisioning_na_reason`](#field-cap-net-deprovisioning-na-reason) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`cap_net_provisioning_ind`](#field-cap-net-provisioning-ind) | Bool. | Optional/conditional | Yes | No | No |
| [`cap_net_provisioning_na_reason`](#field-cap-net-provisioning-na-reason) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`cap_net_vlan_provisioning_ind`](#field-cap-net-vlan-provisioning-ind) | Bool. | Optional/conditional | Yes | No | No |
| [`cap_net_vlan_provisioning_na_reason`](#field-cap-net-vlan-provisioning-na-reason) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`cap_vlan_assignment_ind`](#field-cap-vlan-assignment-ind) | Bool. | Optional/conditional | Yes | No | No |
| [`cap_vlan_assignment_na_reason`](#field-cap-vlan-assignment-na-reason) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`cap_voice_vlan_ind`](#field-cap-voice-vlan-ind) | Bool. | Optional/conditional | Yes | No | No |
| [`cap_voice_vlan_na_reason`](#field-cap-voice-vlan-na-reason) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`chassis_serial_number`](#field-chassis-serial-number) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`description`](#field-description) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`extattrs`](#field-extattrs) | Extensible attributes. This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. | Optional/conditional | Yes | Yes | Yes |
| [`interfaces`](#field-interfaces) | A <a href="#legacy-link">discovery:deviceinterface</a> object array. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | No | No |
| [`location`](#field-location) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`model`](#field-model) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`ms_ad_user_data`](#field-ms-ad-user-data) | An <a href="/reference/structs/#struct-msserver-aduser-data">Active Directory User Data</a> struct. | Optional/conditional | Yes | No | No |
| [`name`](#field-name) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`neighbors`](#field-neighbors) | A <a href="#legacy-link">discovery:deviceneighbor</a> object array. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | No | No |
| [`network`](#field-network) | String. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | No | No |
| [`network_infos`](#field-network-infos) | A <a href="/reference/structs/#struct-discovery-networkinfo">Network info</a> struct array. | Optional/conditional | Yes | No | No |
| [`network_view`](#field-network-view) | String. | Optional/conditional | Yes | No | Yes |
| [`networks`](#field-networks) | An array of the following objects: <a href="#legacy-link">network</a>, <a href="#legacy-link">networkcontainer</a>, <a href="#legacy-link">ipv6network</a>. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | No | No |
| [`os_version`](#field-os-version) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`port_stats`](#field-port-stats) | A <a href="/reference/structs/#struct-discovery-device-portstatistics">Port statistics</a> struct. | Optional/conditional | Yes | No | No |
| [`privileged_polling`](#field-privileged-polling) | Bool. | Optional/conditional | Yes | Yes | No |
| [`type`](#field-type) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`user_defined_mgmt_ip`](#field-user-defined-mgmt-ip) | String. | Optional/conditional | Yes | Yes | No |
| [`vendor`](#field-vendor) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`vlan_infos`](#field-vlan-infos) | A <a href="/reference/structs/#struct-discovery-vlaninfo">VLAN information</a> struct array. | Optional/conditional | Yes | No | No |

<section class="field-detail" aria-labelledby="field-address">
<span id="address"></span><span id="discovery-device-address"></span><span id="discovery:device.address"></span>

<h3 id="field-address"><code>address</code></h3>

<p>The <a href="/reference/glossary/#glossary-ipv4addr">IPv4 Address</a> or <a href="/reference/glossary/#glossary-ipv6addr">IPv6 Address</a> of the device.</p>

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

<p>The address is part of the base object.</p>
<p>The address cannot be updated.</p>
<p>address cannot be written.</p></div>

#### address examples

<div class="field-examples" data-field-example="field-address">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/discovery:device?address=%3Caddress%3E
```

Response field example:

```json
{
  "_ref": "discovery:device/<object-reference>",
  "address": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-address-ref">
<span id="address-ref"></span><span id="discovery-device-address-ref"></span><span id="discovery:device.address_ref"></span>

<h3 id="field-address-ref"><code>address_ref</code></h3>

<p>The ref to management IP address of the device.</p>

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

<p>The address_ref cannot be updated.</p>
<p>address_ref cannot be written.</p></div>

#### address_ref examples

<div class="field-examples" data-field-example="field-address-ref">

Response field example:

```json
{
  "_ref": "discovery:device/<object-reference>",
  "address_ref": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-available-mgmt-ips">
<span id="available-mgmt-ips"></span><span id="discovery-device-available-mgmt-ips"></span><span id="discovery:device.available_mgmt_ips"></span>

<h3 id="field-available-mgmt-ips"><code>available_mgmt_ips</code></h3>

<p>The list of available management IPs for the device.</p>

| Attribute | Value |
|---|---|
| Type | String array. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The available_mgmt_ips cannot be updated.</p>
<p>available_mgmt_ips cannot be written.</p></div>

#### available_mgmt_ips examples

<div class="field-examples" data-field-example="field-available-mgmt-ips">

Response field example:

```json
{
  "_ref": "discovery:device/<object-reference>",
  "available_mgmt_ips": ["<available_mgmt_ips>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cap-admin-status-ind">
<span id="cap-admin-status-ind"></span><span id="discovery-device-cap-admin-status-ind"></span><span id="discovery:device.cap_admin_status_ind"></span>

<h3 id="field-cap-admin-status-ind"><code>cap_admin_status_ind</code></h3>

<p>Determines whether to modify the admin status of an interface
of the device.</p>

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

<p>The cap_admin_status_ind cannot be updated.</p>
<p>cap_admin_status_ind cannot be written.</p></div>

#### cap_admin_status_ind examples

<div class="field-examples" data-field-example="field-cap-admin-status-ind">

Response field example:

```json
{
  "_ref": "discovery:device/<object-reference>",
  "cap_admin_status_ind": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cap-admin-status-na-reason">
<span id="cap-admin-status-na-reason"></span><span id="discovery-device-cap-admin-status-na-reason"></span><span id="discovery:device.cap_admin_status_na_reason"></span>

<h3 id="field-cap-admin-status-na-reason"><code>cap_admin_status_na_reason</code></h3>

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

<p>The cap_admin_status_na_reason cannot be updated.</p>
<p>cap_admin_status_na_reason cannot be written.</p></div>

#### cap_admin_status_na_reason examples

<div class="field-examples" data-field-example="field-cap-admin-status-na-reason">

Response field example:

```json
{
  "_ref": "discovery:device/<object-reference>",
  "cap_admin_status_na_reason": "<cap_admin_status_na_reason>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cap-description-ind">
<span id="cap-description-ind"></span><span id="discovery-device-cap-description-ind"></span><span id="discovery:device.cap_description_ind"></span>

<h3 id="field-cap-description-ind"><code>cap_description_ind</code></h3>

<p>Determines whether to modify the description of an interface
on the device.</p>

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

<p>The cap_description_ind cannot be updated.</p>
<p>cap_description_ind cannot be written.</p></div>

#### cap_description_ind examples

<div class="field-examples" data-field-example="field-cap-description-ind">

Response field example:

```json
{
  "_ref": "discovery:device/<object-reference>",
  "cap_description_ind": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cap-description-na-reason">
<span id="cap-description-na-reason"></span><span id="discovery-device-cap-description-na-reason"></span><span id="discovery:device.cap_description_na_reason"></span>

<h3 id="field-cap-description-na-reason"><code>cap_description_na_reason</code></h3>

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

<p>The cap_description_na_reason cannot be updated.</p>
<p>cap_description_na_reason cannot be written.</p></div>

#### cap_description_na_reason examples

<div class="field-examples" data-field-example="field-cap-description-na-reason">

Response field example:

```json
{
  "_ref": "discovery:device/<object-reference>",
  "cap_description_na_reason": "<cap_description_na_reason>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cap-net-deprovisioning-ind">
<span id="cap-net-deprovisioning-ind"></span><span id="discovery-device-cap-net-deprovisioning-ind"></span><span id="discovery:device.cap_net_deprovisioning_ind"></span>

<h3 id="field-cap-net-deprovisioning-ind"><code>cap_net_deprovisioning_ind</code></h3>

<p>Determines whether to deprovision a network from interfaces
of the device.</p>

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

<p>The cap_net_deprovisioning_ind cannot be updated.</p>
<p>cap_net_deprovisioning_ind cannot be written.</p></div>

#### cap_net_deprovisioning_ind examples

<div class="field-examples" data-field-example="field-cap-net-deprovisioning-ind">

Response field example:

```json
{
  "_ref": "discovery:device/<object-reference>",
  "cap_net_deprovisioning_ind": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cap-net-deprovisioning-na-reason">
<span id="cap-net-deprovisioning-na-reason"></span><span id="discovery-device-cap-net-deprovisioning-na-reason"></span><span id="discovery:device.cap_net_deprovisioning_na_reason"></span>

<h3 id="field-cap-net-deprovisioning-na-reason"><code>cap_net_deprovisioning_na_reason</code></h3>

<p>The reason that the deprovision a network from interfaces of this
device is not available.</p>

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

<p>The cap_net_deprovisioning_na_reason cannot be updated.</p>
<p>cap_net_deprovisioning_na_reason cannot be written.</p></div>

#### cap_net_deprovisioning_na_reason examples

<div class="field-examples" data-field-example="field-cap-net-deprovisioning-na-reason">

Response field example:

```json
{
  "_ref": "discovery:device/<object-reference>",
  "cap_net_deprovisioning_na_reason": "<cap_net_deprovisioning_na_reason>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cap-net-provisioning-ind">
<span id="cap-net-provisioning-ind"></span><span id="discovery-device-cap-net-provisioning-ind"></span><span id="discovery:device.cap_net_provisioning_ind"></span>

<h3 id="field-cap-net-provisioning-ind"><code>cap_net_provisioning_ind</code></h3>

<p>Determines whether to modify the network associated to an
interface of the device.</p>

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

<p>The cap_net_provisioning_ind cannot be updated.</p>
<p>cap_net_provisioning_ind cannot be written.</p></div>

#### cap_net_provisioning_ind examples

<div class="field-examples" data-field-example="field-cap-net-provisioning-ind">

Response field example:

```json
{
  "_ref": "discovery:device/<object-reference>",
  "cap_net_provisioning_ind": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cap-net-provisioning-na-reason">
<span id="cap-net-provisioning-na-reason"></span><span id="discovery-device-cap-net-provisioning-na-reason"></span><span id="discovery:device.cap_net_provisioning_na_reason"></span>

<h3 id="field-cap-net-provisioning-na-reason"><code>cap_net_provisioning_na_reason</code></h3>

<p>The reason that network provisioning is not available.</p>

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

<p>The cap_net_provisioning_na_reason cannot be updated.</p>
<p>cap_net_provisioning_na_reason cannot be written.</p></div>

#### cap_net_provisioning_na_reason examples

<div class="field-examples" data-field-example="field-cap-net-provisioning-na-reason">

Response field example:

```json
{
  "_ref": "discovery:device/<object-reference>",
  "cap_net_provisioning_na_reason": "<cap_net_provisioning_na_reason>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cap-net-vlan-provisioning-ind">
<span id="cap-net-vlan-provisioning-ind"></span><span id="discovery-device-cap-net-vlan-provisioning-ind"></span><span id="discovery:device.cap_net_vlan_provisioning_ind"></span>

<h3 id="field-cap-net-vlan-provisioning-ind"><code>cap_net_vlan_provisioning_ind</code></h3>

<p>Determines whether to create a VLAN and then provision a network
to the interface of the device.</p>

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

<p>The cap_net_vlan_provisioning_ind cannot be updated.</p>
<p>cap_net_vlan_provisioning_ind cannot be written.</p></div>

#### cap_net_vlan_provisioning_ind examples

<div class="field-examples" data-field-example="field-cap-net-vlan-provisioning-ind">

Response field example:

```json
{
  "_ref": "discovery:device/<object-reference>",
  "cap_net_vlan_provisioning_ind": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cap-net-vlan-provisioning-na-reason">
<span id="cap-net-vlan-provisioning-na-reason"></span><span id="discovery-device-cap-net-vlan-provisioning-na-reason"></span><span id="discovery:device.cap_net_vlan_provisioning_na_reason"></span>

<h3 id="field-cap-net-vlan-provisioning-na-reason"><code>cap_net_vlan_provisioning_na_reason</code></h3>

<p>The reason that network provisioning on VLAN is not available.</p>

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

<p>The cap_net_vlan_provisioning_na_reason cannot be updated.</p>
<p>cap_net_vlan_provisioning_na_reason cannot be written.</p></div>

#### cap_net_vlan_provisioning_na_reason examples

<div class="field-examples" data-field-example="field-cap-net-vlan-provisioning-na-reason">

Response field example:

```json
{
  "_ref": "discovery:device/<object-reference>",
  "cap_net_vlan_provisioning_na_reason": "<cap_net_vlan_provisioning_na_reason>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cap-vlan-assignment-ind">
<span id="cap-vlan-assignment-ind"></span><span id="discovery-device-cap-vlan-assignment-ind"></span><span id="discovery:device.cap_vlan_assignment_ind"></span>

<h3 id="field-cap-vlan-assignment-ind"><code>cap_vlan_assignment_ind</code></h3>

<p>Determines whether to modify the VLAN assignement of an
interface of the device.</p>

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

<p>The cap_vlan_assignment_ind cannot be updated.</p>
<p>cap_vlan_assignment_ind cannot be written.</p></div>

#### cap_vlan_assignment_ind examples

<div class="field-examples" data-field-example="field-cap-vlan-assignment-ind">

Response field example:

```json
{
  "_ref": "discovery:device/<object-reference>",
  "cap_vlan_assignment_ind": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cap-vlan-assignment-na-reason">
<span id="cap-vlan-assignment-na-reason"></span><span id="discovery-device-cap-vlan-assignment-na-reason"></span><span id="discovery:device.cap_vlan_assignment_na_reason"></span>

<h3 id="field-cap-vlan-assignment-na-reason"><code>cap_vlan_assignment_na_reason</code></h3>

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

<p>The cap_vlan_assignment_na_reason cannot be updated.</p>
<p>cap_vlan_assignment_na_reason cannot be written.</p></div>

#### cap_vlan_assignment_na_reason examples

<div class="field-examples" data-field-example="field-cap-vlan-assignment-na-reason">

Response field example:

```json
{
  "_ref": "discovery:device/<object-reference>",
  "cap_vlan_assignment_na_reason": "<cap_vlan_assignment_na_reason>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cap-voice-vlan-ind">
<span id="cap-voice-vlan-ind"></span><span id="discovery-device-cap-voice-vlan-ind"></span><span id="discovery:device.cap_voice_vlan_ind"></span>

<h3 id="field-cap-voice-vlan-ind"><code>cap_voice_vlan_ind</code></h3>

<p>Determines whether to modify the voice VLAN assignment of an
interface of the device.</p>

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

<p>The cap_voice_vlan_ind cannot be updated.</p>
<p>cap_voice_vlan_ind cannot be written.</p></div>

#### cap_voice_vlan_ind examples

<div class="field-examples" data-field-example="field-cap-voice-vlan-ind">

Response field example:

```json
{
  "_ref": "discovery:device/<object-reference>",
  "cap_voice_vlan_ind": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cap-voice-vlan-na-reason">
<span id="cap-voice-vlan-na-reason"></span><span id="discovery-device-cap-voice-vlan-na-reason"></span><span id="discovery:device.cap_voice_vlan_na_reason"></span>

<h3 id="field-cap-voice-vlan-na-reason"><code>cap_voice_vlan_na_reason</code></h3>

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

<p>The cap_voice_vlan_na_reason cannot be updated.</p>
<p>cap_voice_vlan_na_reason cannot be written.</p></div>

#### cap_voice_vlan_na_reason examples

<div class="field-examples" data-field-example="field-cap-voice-vlan-na-reason">

Response field example:

```json
{
  "_ref": "discovery:device/<object-reference>",
  "cap_voice_vlan_na_reason": "<cap_voice_vlan_na_reason>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-chassis-serial-number">
<span id="chassis-serial-number"></span><span id="discovery-device-chassis-serial-number"></span><span id="discovery:device.chassis_serial_number"></span>

<h3 id="field-chassis-serial-number"><code>chassis_serial_number</code></h3>

<p>The device chassis serial number.</p>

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

<p>The chassis_serial_number cannot be updated.</p>
<p>chassis_serial_number cannot be written.</p></div>

#### chassis_serial_number examples

<div class="field-examples" data-field-example="field-chassis-serial-number">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/discovery:device?chassis_serial_number=%3Cchassis_serial_number%3E
```

Response field example:

```json
{
  "_ref": "discovery:device/<object-reference>",
  "chassis_serial_number": "<chassis_serial_number>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-description">
<span id="description"></span><span id="discovery-device-description"></span><span id="discovery:device.description"></span>

<h3 id="field-description"><code>description</code></h3>

<p>The description of the device.</p>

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

<p>The description cannot be updated.</p>
<p>description cannot be written.</p></div>

#### description examples

<div class="field-examples" data-field-example="field-description">

Response field example:

```json
{
  "_ref": "discovery:device/<object-reference>",
  "description": "<description>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-extattrs">
<span id="extattrs"></span><span id="discovery-device-extattrs"></span><span id="discovery:device.extattrs"></span>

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
GET https://<host>/wapi/v2.13.7/discovery:device?extattrs=%3Cextattrs%3E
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
  "_ref": "discovery:device/<object-reference>",
  "extattrs": {"<attribute-name>": {"value": "<value>"}}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-interfaces">
<span id="interfaces"></span><span id="discovery-device-interfaces"></span><span id="discovery:device.interfaces"></span>

<h3 id="field-interfaces"><code>interfaces</code></h3>

<p>List of the device interfaces.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="#legacy-link">discovery:deviceinterface</a> object array. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The interfaces cannot be updated.</p>
<p>interfaces cannot be written.</p></div>

#### interfaces examples

<div class="field-examples" data-field-example="field-interfaces">

Response field example:

```json
{
  "_ref": "discovery:device/<object-reference>",
  "interfaces": ["<interfaces>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-location">
<span id="location"></span><span id="discovery-device-location"></span><span id="discovery:device.location"></span>

<h3 id="field-location"><code>location</code></h3>

<p>The location of the device.</p>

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

<p>The location cannot be updated.</p>
<p>location cannot be written.</p></div>

#### location examples

<div class="field-examples" data-field-example="field-location">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/discovery:device?location=%3Clocation%3E
```

Response field example:

```json
{
  "_ref": "discovery:device/<object-reference>",
  "location": "<location>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-model">
<span id="model"></span><span id="discovery-device-model"></span><span id="discovery:device.model"></span>

<h3 id="field-model"><code>model</code></h3>

<p>The model name of the device.</p>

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

<p>The model cannot be updated.</p>
<p>model cannot be written.</p></div>

#### model examples

<div class="field-examples" data-field-example="field-model">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/discovery:device?model=%3Cmodel%3E
```

Response field example:

```json
{
  "_ref": "discovery:device/<object-reference>",
  "model": "<model>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-ad-user-data">
<span id="ms-ad-user-data"></span><span id="discovery-device-ms-ad-user-data"></span><span id="discovery:device.ms_ad_user_data"></span>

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
  "_ref": "discovery:device/<object-reference>",
  "ms_ad_user_data": {"value":"<ms_ad_user_data>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="discovery-device-name"></span><span id="discovery:device.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The name of the device.</p>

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
GET https://<host>/wapi/v2.13.7/discovery:device?name=%3Cname%3E
```

Response field example:

```json
{
  "_ref": "discovery:device/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-neighbors">
<span id="neighbors"></span><span id="discovery-device-neighbors"></span><span id="discovery:device.neighbors"></span>

<h3 id="field-neighbors"><code>neighbors</code></h3>

<p>List of the device neighbors.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="#legacy-link">discovery:deviceneighbor</a> object array. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The neighbors cannot be updated.</p>
<p>neighbors cannot be written.</p></div>

#### neighbors examples

<div class="field-examples" data-field-example="field-neighbors">

Response field example:

```json
{
  "_ref": "discovery:device/<object-reference>",
  "neighbors": ["<neighbors>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-network">
<span id="network"></span><span id="discovery-device-network"></span><span id="discovery:device.network"></span>

<h3 id="field-network"><code>network</code></h3>

<p>The ref to the network to which belongs the management IP address
belongs.</p>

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

<p>The network cannot be updated.</p>
<p>network cannot be written.</p></div>

#### network examples

<div class="field-examples" data-field-example="field-network">

Response field example:

```json
{
  "_ref": "discovery:device/<object-reference>",
  "network": "192.0.2.0/24"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-network-infos">
<span id="network-infos"></span><span id="discovery-device-network-infos"></span><span id="discovery:device.network_infos"></span>

<h3 id="field-network-infos"><code>network_infos</code></h3>

<p>The list of networks to which the device interfaces belong.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-discovery-networkinfo">Network info</a> struct array. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The network_infos cannot be updated.</p>
<p>network_infos cannot be written.</p></div>

#### network_infos examples

<div class="field-examples" data-field-example="field-network-infos">

Response field example:

```json
{
  "_ref": "discovery:device/<object-reference>",
  "network_infos": ["<network_infos>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-network-view">
<span id="network-view"></span><span id="discovery-device-network-view"></span><span id="discovery:device.network_view"></span>

<h3 id="field-network-view"><code>network_view</code></h3>

<p>The name of the network view in which this device resides.</p>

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

<p>The network_view is part of the base object.</p>
<p>The network_view cannot be updated.</p>
<p>network_view cannot be written.</p></div>

#### network_view examples

<div class="field-examples" data-field-example="field-network-view">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/discovery:device?network_view=%3Cnetwork_view%3E
```

Response field example:

```json
{
  "_ref": "discovery:device/<object-reference>",
  "network_view": "<network_view>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-networks">
<span id="networks"></span><span id="discovery-device-networks"></span><span id="discovery:device.networks"></span>

<h3 id="field-networks"><code>networks</code></h3>

<p>The list of networks to which the device interfaces belong.</p>

| Attribute | Value |
|---|---|
| Type | An array of the following objects: <a href="#legacy-link">network</a>, <a href="#legacy-link">networkcontainer</a>, <a href="#legacy-link">ipv6network</a>. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The networks cannot be updated.</p>
<p>networks cannot be written.</p></div>

#### networks examples

<div class="field-examples" data-field-example="field-networks">

Response field example:

```json
{
  "_ref": "discovery:device/<object-reference>",
  "networks": ["<networks>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-os-version">
<span id="os-version"></span><span id="discovery-device-os-version"></span><span id="discovery:device.os_version"></span>

<h3 id="field-os-version"><code>os_version</code></h3>

<p>The Operating System version running on the device.</p>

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

<p>The os_version cannot be updated.</p>
<p>os_version cannot be written.</p></div>

#### os_version examples

<div class="field-examples" data-field-example="field-os-version">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/discovery:device?os_version=%3Cos_version%3E
```

Response field example:

```json
{
  "_ref": "discovery:device/<object-reference>",
  "os_version": "<os_version>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-port-stats">
<span id="port-stats"></span><span id="discovery-device-port-stats"></span><span id="discovery:device.port_stats"></span>

<h3 id="field-port-stats"><code>port_stats</code></h3>

<p>The port statistics of the device.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-discovery-device-portstatistics">Port statistics</a> struct. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The port_stats cannot be updated.</p>
<p>port_stats cannot be written.</p></div>

#### port_stats examples

<div class="field-examples" data-field-example="field-port-stats">

Response field example:

```json
{
  "_ref": "discovery:device/<object-reference>",
  "port_stats": {"value":"<port_stats>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-privileged-polling">
<span id="privileged-polling"></span><span id="discovery-device-privileged-polling"></span><span id="discovery:device.privileged_polling"></span>

<h3 id="field-privileged-polling"><code>privileged_polling</code></h3>

<p>A flag indicated that NI should send enable command
when interacting with device.</p>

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



#### privileged_polling examples

<div class="field-examples" data-field-example="field-privileged-polling">

Request body example:

```json
{
  "privileged_polling": true
}
```

Response field example:

```json
{
  "_ref": "discovery:device/<object-reference>",
  "privileged_polling": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-type">
<span id="type"></span><span id="discovery-device-type"></span><span id="discovery:device.type"></span>

<h3 id="field-type"><code>type</code></h3>

<p>The type of the device.</p>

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

<p>The type cannot be updated.</p>
<p>type cannot be written.</p></div>

#### type examples

<div class="field-examples" data-field-example="field-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/discovery:device?type=%3Ctype%3E
```

Response field example:

```json
{
  "_ref": "discovery:device/<object-reference>",
  "type": "<type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-user-defined-mgmt-ip">
<span id="user-defined-mgmt-ip"></span><span id="discovery-device-user-defined-mgmt-ip"></span><span id="discovery:device.user_defined_mgmt_ip"></span>

<h3 id="field-user-defined-mgmt-ip"><code>user_defined_mgmt_ip</code></h3>

<p>User-defined management IP address of the device.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### user_defined_mgmt_ip examples

<div class="field-examples" data-field-example="field-user-defined-mgmt-ip">

Request body example:

```json
{
  "user_defined_mgmt_ip": "<user_defined_mgmt_ip>"
}
```

Response field example:

```json
{
  "_ref": "discovery:device/<object-reference>",
  "user_defined_mgmt_ip": "<user_defined_mgmt_ip>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vendor">
<span id="vendor"></span><span id="discovery-device-vendor"></span><span id="discovery:device.vendor"></span>

<h3 id="field-vendor"><code>vendor</code></h3>

<p>The vendor name of the device.</p>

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

<p>The vendor cannot be updated.</p>
<p>vendor cannot be written.</p></div>

#### vendor examples

<div class="field-examples" data-field-example="field-vendor">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/discovery:device?vendor=%3Cvendor%3E
```

Response field example:

```json
{
  "_ref": "discovery:device/<object-reference>",
  "vendor": "<vendor>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vlan-infos">
<span id="vlan-infos"></span><span id="discovery-device-vlan-infos"></span><span id="discovery:device.vlan_infos"></span>

<h3 id="field-vlan-infos"><code>vlan_infos</code></h3>

<p>The list of VLAN information associated with the device.</p>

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
  "_ref": "discovery:device/<object-reference>",
  "vlan_infos": ["<vlan_infos>"]
}
```

</div>

</section>

## Search-only fields

Every documented legacy search-only field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`discovery_member`](#field-discovery-member) | String. | Search-only | No | No | Yes |

<section class="field-detail" aria-labelledby="field-discovery-member">
<span id="discovery-member"></span><span id="discovery-device-discovery-member"></span><span id="discovery:device.discovery_member"></span>

<h3 id="field-discovery-member"><code>discovery_member</code></h3>

<p>The member that will run discovery for this Device.</p>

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

<p>discovery_member is a search-only field.</p></div>

#### discovery_member examples

<div class="field-examples" data-field-example="field-discovery-member">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/discovery:device?discovery_member=%3Cdiscovery_member%3E
```

</div>

</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-103-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-103-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-103-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-103-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-103-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-103-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-103-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-103-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-103-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-103-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-103-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-103-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-103-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-103-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/discovery:device?_return_fields=address%2Cname%2Cnetwork_view&_max_results=25"
```

</div>
<div id="tabs-103-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-103-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/discovery:device?_return_fields=address%2Cname%2Cnetwork_view&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-103-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-103-python-tab" data-language="python">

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
    "discovery:device",
    params={"_return_fields": "address,name,network_view", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-103-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-103-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/discovery:device?_return_fields=address%2Cname%2Cnetwork_view&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-103-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-103-go-tab" data-language="go">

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

    object := newWAPIObject("discovery:device", []string{"address", "name", "network_view"}, nil)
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
<div id="tabs-103-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-103-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/discovery:device", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "address,name,network_view"), ("_max_results", "25")])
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

The Search section for `address` documents regex support. The pattern `^(example1|example2)$` selects either complete value, not a literal list: replace these illustrative values with appropriate data. Matches depend on actual Grid data and may be empty.

Read-only GET URL template (replace the host; the WAPI version matches the legacy capability evidence):

```text
https://GRID_HOST/wapi/v2.13.7/discovery:device?address%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

### Create example

This object is documented as not supporting create operations in the current WAPI reference.

### Update example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-104-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-104-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-104-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-104-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-104-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-104-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-104-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-104-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-104-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-104-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-104-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-104-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-104-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-104-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "extattrs": {"<attribute-name>": {"value": "<value>"}},   "privileged_polling": true }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-104-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-104-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "extattrs": {"<attribute-name>": {"value": "<value>"}},   "privileged_polling": true }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-104-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-104-python-tab" data-language="python">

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
  "extattrs": {"<attribute-name>": {"value": "<value>"}},
  "privileged_polling": True
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-104-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-104-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "extattrs": {"<attribute-name>": {"value": "<value>"}},
  "privileged_polling": true
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-104-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-104-go-tab" data-language="go">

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
  "extattrs": {"<attribute-name>": {"value": "<value>"}},
  "privileged_polling": true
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
<div id="tabs-104-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-104-rust-tab" data-language="rust">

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
  "extattrs": {"<attribute-name>": {"value": "<value>"}},
  "privileged_polling": true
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
    "_ref": "discovery:device/<object-reference>",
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
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>address_ref</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>available_mgmt_ips</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>cap_admin_status_ind</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cap_admin_status_na_reason</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>cap_description_ind</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cap_description_na_reason</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>cap_net_deprovisioning_ind</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cap_net_deprovisioning_na_reason</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>cap_net_provisioning_ind</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cap_net_provisioning_na_reason</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>cap_net_vlan_provisioning_ind</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cap_net_vlan_provisioning_na_reason</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>cap_vlan_assignment_ind</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cap_vlan_assignment_na_reason</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>cap_voice_vlan_ind</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cap_voice_vlan_na_reason</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>chassis_serial_number</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>description</p></td>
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
<tr class="row-even"><td><p>interfaces</p></td>
<td><p>[obj]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>location</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>model</p></td>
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
<tr class="row-odd"><td><p>neighbors</p></td>
<td><p>[obj]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>network</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>network_infos</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>network_view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>networks</p></td>
<td><p>obj</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>os_version</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>port_stats</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>privileged_polling</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>user_defined_mgmt_ip</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>vendor</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>vlan_infos</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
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
<tr class="row-even"><td><p>discovery_member</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
