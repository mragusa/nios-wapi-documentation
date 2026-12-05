---
layout: "layouts/object.njk"
title: "grid:cloudapi:vmaddress : Grid Cloud API VM address object."
objectName: "grid:cloudapi:vmaddress"
objectTitle: "Grid Cloud API VM address object"
description: "VM address is an abstract object that represents a virtual machine running on the Cloud Management Platform."
sourcePath: "objects/grid.cloudapi.vmaddress.html"
permalink: "/reference/objects/grid-cloudapi-vmaddress/index.html"
---

<span id="module-grid:cloudapi:vmaddress"></span><span id="grid-cloudapi-vmaddress-grid-cloud-api-vm-address-object"></span>

## Object reference

<p>References to grid:cloudapi:vmaddress are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of a Grid Cloud API VM address object reference has the
following components:</p>
<blockquote><ul>
<li><p>Name of Grid Cloud API VM address</p></li>
</ul>
</blockquote>
<p>Example: grid:cloudapi:vmaddress/ZGldHdvcmtfdmlldyQxMTk:vnname1</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/grid:cloudapi:vmaddress` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are omitted from this table.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Modify (update)</p></li>
<li><p>Global search (searches via <a href="#legacy-link">the search object</a>)</p></li>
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
| [`address_type`](#field-address-type) | String. | Optional/conditional | Yes | No | No |
| [`associated_ip`](#field-associated-ip) | String. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | No | No |
| [`associated_object_types`](#field-associated-object-types) | String array. | Optional/conditional | Yes | No | No |
| [`associated_objects`](#field-associated-objects) | An array of the following objects: <a href="#legacy-link">fixedaddress</a>, <a href="#legacy-link">ipv6fixedaddress</a>, <a href="#legacy-link">ipv6range</a>, <a href="#legacy-link">lease</a>, <a href="#legacy-link">range</a>, <a href="#legacy-link">record:a</a>, <a href="#legacy-link">record:aaaa</a>, <a href="#legacy-link">record:host</a>, <a href="#legacy-link">record:host_ipv4addr</a>, <a href="#legacy-link">record:host_ipv6addr</a>, <a href="#legacy-link">record:ptr</a>. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | No | No |
| [`cloud_info`](#field-cloud-info) | A <a href="/reference/structs/#struct-grid-cloudapi-info">Cloud Information</a> struct. | Optional/conditional | Yes | No | No |
| [`dns_names`](#field-dns-names) | String array. | Optional/conditional | Yes | No | No |
| [`elastic_address`](#field-elastic-address) | String. | Optional/conditional | Yes | No | No |
| [`interface_name`](#field-interface-name) | String. | Optional/conditional | Yes | No | No |
| [`is_ipv4`](#field-is-ipv4) | Bool. | Optional/conditional | Yes | No | No |
| [`mac_address`](#field-mac-address) | String. | Optional/conditional | Yes | No | Yes |
| [`ms_ad_user_data`](#field-ms-ad-user-data) | An <a href="/reference/structs/#struct-msserver-aduser-data">Active Directory User Data</a> struct. | Optional/conditional | Yes | No | No |
| [`network`](#field-network) | String. | Optional/conditional | Yes | No | No |
| [`network_view`](#field-network-view) | String. | Optional/conditional | Yes | No | No |
| [`port_id`](#field-port-id) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`private_address`](#field-private-address) | String. | Optional/conditional | Yes | No | No |
| [`private_hostname`](#field-private-hostname) | String. | Optional/conditional | Yes | No | No |
| [`public_address`](#field-public-address) | String. | Optional/conditional | Yes | No | No |
| [`public_hostname`](#field-public-hostname) | String. | Optional/conditional | Yes | No | No |
| [`subnet_address`](#field-subnet-address) | String. | Optional/conditional | Yes | No | No |
| [`subnet_cidr`](#field-subnet-cidr) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`subnet_id`](#field-subnet-id) | String. | Optional/conditional | Yes | No | No |
| [`tenant`](#field-tenant) | String. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | No | No |
| [`vm_availability_zone`](#field-vm-availability-zone) | String. | Optional/conditional | Yes | No | No |
| [`vm_comment`](#field-vm-comment) | String. | Optional/conditional | Yes | No | No |
| [`vm_creation_time`](#field-vm-creation-time) | Timestamp. | Optional/conditional | Yes | No | No |
| [`vm_hostname`](#field-vm-hostname) | String. | Optional/conditional | Yes | No | No |
| [`vm_id`](#field-vm-id) | String. | Optional/conditional | Yes | No | Yes |
| [`vm_kernel_id`](#field-vm-kernel-id) | String. | Optional/conditional | Yes | No | No |
| [`vm_last_update_time`](#field-vm-last-update-time) | Timestamp. | Optional/conditional | Yes | No | No |
| [`vm_name`](#field-vm-name) | String. | Optional/conditional | Yes | No | Yes |
| [`vm_network_count`](#field-vm-network-count) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`vm_operating_system`](#field-vm-operating-system) | String. | Optional/conditional | Yes | No | No |
| [`vm_type`](#field-vm-type) | String. | Optional/conditional | Yes | No | No |
| [`vm_vpc_address`](#field-vm-vpc-address) | String. | Optional/conditional | Yes | No | No |
| [`vm_vpc_cidr`](#field-vm-vpc-cidr) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`vm_vpc_id`](#field-vm-vpc-id) | String. | Optional/conditional | Yes | No | No |
| [`vm_vpc_name`](#field-vm-vpc-name) | String. | Optional/conditional | Yes | No | No |
| [`vm_vpc_ref`](#field-vm-vpc-ref) | String. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | No | No |

<section class="field-detail" aria-labelledby="field-address">
<span id="address"></span><span id="grid-cloudapi-vmaddress-address"></span><span id="grid:cloudapi:vmaddress.address"></span>

<h3 id="field-address"><code>address</code></h3>

<p>The IP address of the interface.</p>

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
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The address is part of the base object.</p>
<p>The address cannot be updated.</p>
<p>address cannot be written.</p></div>

#### address examples

<div class="field-examples" data-field-example="field-address">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/grid:cloudapi:vmaddress?address=%3Caddress%3E
```

Response field example:

```json
{
  "_ref": "grid:cloudapi:vmaddress/<object-reference>",
  "address": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-address-type">
<span id="address-type"></span><span id="grid-cloudapi-vmaddress-address-type"></span><span id="grid:cloudapi:vmaddress.address_type"></span>

<h3 id="field-address-type"><code>address_type</code></h3>

<p>IP address type (Public, Private, Elastic, Floating, …).</p>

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

<p>The address_type cannot be updated.</p>
<p>address_type cannot be written.</p></div>

#### address_type examples

<div class="field-examples" data-field-example="field-address-type">

Response field example:

```json
{
  "_ref": "grid:cloudapi:vmaddress/<object-reference>",
  "address_type": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-associated-ip">
<span id="associated-ip"></span><span id="grid-cloudapi-vmaddress-associated-ip"></span><span id="grid:cloudapi:vmaddress.associated_ip"></span>

<h3 id="field-associated-ip"><code>associated_ip</code></h3>

<p>Reference to associated IPv4 or IPv6 address.</p>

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

<p>The associated_ip cannot be updated.</p>
<p>associated_ip cannot be written.</p></div>

#### associated_ip examples

<div class="field-examples" data-field-example="field-associated-ip">

Response field example:

```json
{
  "_ref": "grid:cloudapi:vmaddress/<object-reference>",
  "associated_ip": "<associated_ip>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-associated-object-types">
<span id="associated-object-types"></span><span id="grid-cloudapi-vmaddress-associated-object-types"></span><span id="grid:cloudapi:vmaddress.associated_object_types"></span>

<h3 id="field-associated-object-types"><code>associated_object_types</code></h3>

<p>Array of string denoting the types of underlying objects
IPv4/IPv6 - “A”, “AAAA”, “PTR”, “HOST”, “FA”, “RESERVATION”,
“UNMANAGED” + (“BULKHOST”, “DHCP_RANGE”, “RESERVED_RANGE”, “LEASE”,
“NETWORK”, “BROADCAST”, “PENDING”),</p>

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

<p>The associated_object_types cannot be updated.</p>
<p>associated_object_types cannot be written.</p></div>

#### associated_object_types examples

<div class="field-examples" data-field-example="field-associated-object-types">

Response field example:

```json
{
  "_ref": "grid:cloudapi:vmaddress/<object-reference>",
  "associated_object_types": ["<associated_object_types>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-associated-objects">
<span id="associated-objects"></span><span id="grid-cloudapi-vmaddress-associated-objects"></span><span id="grid:cloudapi:vmaddress.associated_objects"></span>

<h3 id="field-associated-objects"><code>associated_objects</code></h3>

<p>The list of references to the object (Host, Fixed Address, RR, …)
that defines this IP.</p>

| Attribute | Value |
|---|---|
| Type | An array of the following objects: <a href="#legacy-link">fixedaddress</a>, <a href="#legacy-link">ipv6fixedaddress</a>, <a href="#legacy-link">ipv6range</a>, <a href="#legacy-link">lease</a>, <a href="#legacy-link">range</a>, <a href="#legacy-link">record:a</a>, <a href="#legacy-link">record:aaaa</a>, <a href="#legacy-link">record:host</a>, <a href="#legacy-link">record:host_ipv4addr</a>, <a href="#legacy-link">record:host_ipv6addr</a>, <a href="#legacy-link">record:ptr</a>. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The associated_objects cannot be updated.</p>
<p>associated_objects cannot be written.</p></div>

#### associated_objects examples

<div class="field-examples" data-field-example="field-associated-objects">

Response field example:

```json
{
  "_ref": "grid:cloudapi:vmaddress/<object-reference>",
  "associated_objects": ["<associated_objects>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cloud-info">
<span id="cloud-info"></span><span id="grid-cloudapi-vmaddress-cloud-info"></span><span id="grid:cloudapi:vmaddress.cloud_info"></span>

<h3 id="field-cloud-info"><code>cloud_info</code></h3>

<p>Structure containing all the cloud API related information.
Only management platform “mgmt_platform” is updated
for this object.</p>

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
  "_ref": "grid:cloudapi:vmaddress/<object-reference>",
  "cloud_info": {"value":"<cloud_info>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-names">
<span id="dns-names"></span><span id="grid-cloudapi-vmaddress-dns-names"></span><span id="grid:cloudapi:vmaddress.dns_names"></span>

<h3 id="field-dns-names"><code>dns_names</code></h3>

<p>The list of all FQDNs associated with the IP address.</p>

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

<p>The dns_names cannot be updated.</p>
<p>dns_names cannot be written.</p></div>

#### dns_names examples

<div class="field-examples" data-field-example="field-dns-names">

Response field example:

```json
{
  "_ref": "grid:cloudapi:vmaddress/<object-reference>",
  "dns_names": ["<dns_names>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-elastic-address">
<span id="elastic-address"></span><span id="grid-cloudapi-vmaddress-elastic-address"></span><span id="grid:cloudapi:vmaddress.elastic_address"></span>

<h3 id="field-elastic-address"><code>elastic_address</code></h3>

<p>Elastic IP address associated with this private address,
if this address is a private address; otherwise empty.</p>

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

<p>The elastic_address cannot be updated.</p>
<p>elastic_address cannot be written.</p></div>

#### elastic_address examples

<div class="field-examples" data-field-example="field-elastic-address">

Response field example:

```json
{
  "_ref": "grid:cloudapi:vmaddress/<object-reference>",
  "elastic_address": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-interface-name">
<span id="interface-name"></span><span id="grid-cloudapi-vmaddress-interface-name"></span><span id="grid:cloudapi:vmaddress.interface_name"></span>

<h3 id="field-interface-name"><code>interface_name</code></h3>

<p>Name of the interface associated with this IP address.</p>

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

<p>The interface_name cannot be updated.</p>
<p>interface_name cannot be written.</p></div>

#### interface_name examples

<div class="field-examples" data-field-example="field-interface-name">

Response field example:

```json
{
  "_ref": "grid:cloudapi:vmaddress/<object-reference>",
  "interface_name": "<interface_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-is-ipv4">
<span id="is-ipv4"></span><span id="grid-cloudapi-vmaddress-is-ipv4"></span><span id="grid:cloudapi:vmaddress.is_ipv4"></span>

<h3 id="field-is-ipv4"><code>is_ipv4</code></h3>

<p>Indicates whether the address is IPv4 or IPv6.</p>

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

<p>The is_ipv4 is part of the base object.</p>
<p>The is_ipv4 cannot be updated.</p>
<p>is_ipv4 cannot be written.</p></div>

#### is_ipv4 examples

<div class="field-examples" data-field-example="field-is-ipv4">

Response field example:

```json
{
  "_ref": "grid:cloudapi:vmaddress/<object-reference>",
  "is_ipv4": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-mac-address">
<span id="mac-address"></span><span id="grid-cloudapi-vmaddress-mac-address"></span><span id="grid:cloudapi:vmaddress.mac_address"></span>

<h3 id="field-mac-address"><code>mac_address</code></h3>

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
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The mac_address cannot be updated.</p>
<p>mac_address cannot be written.</p></div>

#### mac_address examples

<div class="field-examples" data-field-example="field-mac-address">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/grid:cloudapi:vmaddress?mac_address=%3Cmac_address%3E
```

Response field example:

```json
{
  "_ref": "grid:cloudapi:vmaddress/<object-reference>",
  "mac_address": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-ad-user-data">
<span id="ms-ad-user-data"></span><span id="grid-cloudapi-vmaddress-ms-ad-user-data"></span><span id="grid:cloudapi:vmaddress.ms_ad_user_data"></span>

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
  "_ref": "grid:cloudapi:vmaddress/<object-reference>",
  "ms_ad_user_data": {"value":"<ms_ad_user_data>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-network">
<span id="network"></span><span id="grid-cloudapi-vmaddress-network"></span><span id="grid:cloudapi:vmaddress.network"></span>

<h3 id="field-network"><code>network</code></h3>

<p>The network to which this address belongs, in
<a href="/reference/glossary/#glossary-ipv4addr">IPv4 Address</a>/<a href="/reference/glossary/#glossary-cidr">CIDR</a> format.</p>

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

<p>The network cannot be updated.</p>
<p>network cannot be written.</p></div>

#### network examples

<div class="field-examples" data-field-example="field-network">

Response field example:

```json
{
  "_ref": "grid:cloudapi:vmaddress/<object-reference>",
  "network": "192.0.2.0/24"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-network-view">
<span id="network-view"></span><span id="grid-cloudapi-vmaddress-network-view"></span><span id="grid:cloudapi:vmaddress.network_view"></span>

<h3 id="field-network-view"><code>network_view</code></h3>

<p>Network view name of the delegated object.</p>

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

<p>The network_view is part of the base object.</p>
<p>The network_view cannot be updated.</p>
<p>network_view cannot be written.</p></div>

#### network_view examples

<div class="field-examples" data-field-example="field-network-view">

Response field example:

```json
{
  "_ref": "grid:cloudapi:vmaddress/<object-reference>",
  "network_view": "<network_view>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-port-id">
<span id="port-id"></span><span id="grid-cloudapi-vmaddress-port-id"></span><span id="grid:cloudapi:vmaddress.port_id"></span>

<h3 id="field-port-id"><code>port_id</code></h3>

<p>Port identifier of the interface.</p>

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

<p>The port_id is part of the base object.</p>
<p>The port_id cannot be updated.</p>
<p>port_id cannot be written.</p></div>

#### port_id examples

<div class="field-examples" data-field-example="field-port-id">

Response field example:

```json
{
  "_ref": "grid:cloudapi:vmaddress/<object-reference>",
  "port_id": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-private-address">
<span id="private-address"></span><span id="grid-cloudapi-vmaddress-private-address"></span><span id="grid:cloudapi:vmaddress.private_address"></span>

<h3 id="field-private-address"><code>private_address</code></h3>

<p>Private IP address associated with this public
(or elastic or floating) address, if this address is a
public address; otherwise empty.</p>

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

<p>The private_address cannot be updated.</p>
<p>private_address cannot be written.</p></div>

#### private_address examples

<div class="field-examples" data-field-example="field-private-address">

Response field example:

```json
{
  "_ref": "grid:cloudapi:vmaddress/<object-reference>",
  "private_address": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-private-hostname">
<span id="private-hostname"></span><span id="grid-cloudapi-vmaddress-private-hostname"></span><span id="grid:cloudapi:vmaddress.private_hostname"></span>

<h3 id="field-private-hostname"><code>private_hostname</code></h3>

<p>Host part of the FQDN of this address if this address
is a private address; otherwise empty</p>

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

<p>The private_hostname cannot be updated.</p>
<p>private_hostname cannot be written.</p></div>

#### private_hostname examples

<div class="field-examples" data-field-example="field-private-hostname">

Response field example:

```json
{
  "_ref": "grid:cloudapi:vmaddress/<object-reference>",
  "private_hostname": "<private_hostname>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-public-address">
<span id="public-address"></span><span id="grid-cloudapi-vmaddress-public-address"></span><span id="grid:cloudapi:vmaddress.public_address"></span>

<h3 id="field-public-address"><code>public_address</code></h3>

<p>Public IP address associated with this private address,
if this address is a private address; otherwise empty.</p>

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

<p>The public_address cannot be updated.</p>
<p>public_address cannot be written.</p></div>

#### public_address examples

<div class="field-examples" data-field-example="field-public-address">

Response field example:

```json
{
  "_ref": "grid:cloudapi:vmaddress/<object-reference>",
  "public_address": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-public-hostname">
<span id="public-hostname"></span><span id="grid-cloudapi-vmaddress-public-hostname"></span><span id="grid:cloudapi:vmaddress.public_hostname"></span>

<h3 id="field-public-hostname"><code>public_hostname</code></h3>

<p>Host part of the FQDN of this address if this address
is a public (or elastic or floating) address; otherwise empty</p>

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

<p>The public_hostname cannot be updated.</p>
<p>public_hostname cannot be written.</p></div>

#### public_hostname examples

<div class="field-examples" data-field-example="field-public-hostname">

Response field example:

```json
{
  "_ref": "grid:cloudapi:vmaddress/<object-reference>",
  "public_hostname": "<public_hostname>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-subnet-address">
<span id="subnet-address"></span><span id="grid-cloudapi-vmaddress-subnet-address"></span><span id="grid:cloudapi:vmaddress.subnet_address"></span>

<h3 id="field-subnet-address"><code>subnet_address</code></h3>

<p>Network address of the subnet that is the container of this address.</p>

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

<p>The subnet_address cannot be updated.</p>
<p>subnet_address cannot be written.</p></div>

#### subnet_address examples

<div class="field-examples" data-field-example="field-subnet-address">

Response field example:

```json
{
  "_ref": "grid:cloudapi:vmaddress/<object-reference>",
  "subnet_address": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-subnet-cidr">
<span id="subnet-cidr"></span><span id="grid-cloudapi-vmaddress-subnet-cidr"></span><span id="grid:cloudapi:vmaddress.subnet_cidr"></span>

<h3 id="field-subnet-cidr"><code>subnet_cidr</code></h3>

<p>CIDR of the subnet that is the container of this address.</p>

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

<p>The subnet_cidr cannot be updated.</p>
<p>subnet_cidr cannot be written.</p></div>

#### subnet_cidr examples

<div class="field-examples" data-field-example="field-subnet-cidr">

Response field example:

```json
{
  "_ref": "grid:cloudapi:vmaddress/<object-reference>",
  "subnet_cidr": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-subnet-id">
<span id="subnet-id"></span><span id="grid-cloudapi-vmaddress-subnet-id"></span><span id="grid:cloudapi:vmaddress.subnet_id"></span>

<h3 id="field-subnet-id"><code>subnet_id</code></h3>

<p>Subnet ID that is the container of this address.</p>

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

<p>The subnet_id cannot be updated.</p>
<p>subnet_id cannot be written.</p></div>

#### subnet_id examples

<div class="field-examples" data-field-example="field-subnet-id">

Response field example:

```json
{
  "_ref": "grid:cloudapi:vmaddress/<object-reference>",
  "subnet_id": "<subnet_id>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-tenant">
<span id="tenant"></span><span id="grid-cloudapi-vmaddress-tenant"></span><span id="grid:cloudapi:vmaddress.tenant"></span>

<h3 id="field-tenant"><code>tenant</code></h3>

<p>The Cloud API Tenant object.</p>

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

<p>The tenant cannot be updated.</p>
<p>tenant cannot be written.</p></div>

#### tenant examples

<div class="field-examples" data-field-example="field-tenant">

Response field example:

```json
{
  "_ref": "grid:cloudapi:vmaddress/<object-reference>",
  "tenant": "<tenant>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vm-availability-zone">
<span id="vm-availability-zone"></span><span id="grid-cloudapi-vmaddress-vm-availability-zone"></span><span id="grid:cloudapi:vmaddress.vm_availability_zone"></span>

<h3 id="field-vm-availability-zone"><code>vm_availability_zone</code></h3>

<p>Availability zone of the VM.</p>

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

<p>The vm_availability_zone cannot be updated.</p>
<p>vm_availability_zone cannot be written.</p></div>

#### vm_availability_zone examples

<div class="field-examples" data-field-example="field-vm-availability-zone">

Response field example:

```json
{
  "_ref": "grid:cloudapi:vmaddress/<object-reference>",
  "vm_availability_zone": "<vm_availability_zone>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vm-comment">
<span id="vm-comment"></span><span id="grid-cloudapi-vmaddress-vm-comment"></span><span id="grid:cloudapi:vmaddress.vm_comment"></span>

<h3 id="field-vm-comment"><code>vm_comment</code></h3>

<p>VM comment.</p>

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

<p>The vm_comment cannot be updated.</p>
<p>vm_comment cannot be written.</p></div>

#### vm_comment examples

<div class="field-examples" data-field-example="field-vm-comment">

Response field example:

```json
{
  "_ref": "grid:cloudapi:vmaddress/<object-reference>",
  "vm_comment": "<vm_comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vm-creation-time">
<span id="vm-creation-time"></span><span id="grid-cloudapi-vmaddress-vm-creation-time"></span><span id="grid:cloudapi:vmaddress.vm_creation_time"></span>

<h3 id="field-vm-creation-time"><code>vm_creation_time</code></h3>

<p>Date/time the VM was first created as NIOS object.</p>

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

<p>The vm_creation_time cannot be updated.</p>
<p>vm_creation_time cannot be written.</p></div>

#### vm_creation_time examples

<div class="field-examples" data-field-example="field-vm-creation-time">

Response field example:

```json
{
  "_ref": "grid:cloudapi:vmaddress/<object-reference>",
  "vm_creation_time": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vm-hostname">
<span id="vm-hostname"></span><span id="grid-cloudapi-vmaddress-vm-hostname"></span><span id="grid:cloudapi:vmaddress.vm_hostname"></span>

<h3 id="field-vm-hostname"><code>vm_hostname</code></h3>

<p>Host part of the FQDN of the address attached to the
primary interface.</p>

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

<p>The vm_hostname cannot be updated.</p>
<p>vm_hostname cannot be written.</p></div>

#### vm_hostname examples

<div class="field-examples" data-field-example="field-vm-hostname">

Response field example:

```json
{
  "_ref": "grid:cloudapi:vmaddress/<object-reference>",
  "vm_hostname": "<vm_hostname>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vm-id">
<span id="vm-id"></span><span id="grid-cloudapi-vmaddress-vm-id"></span><span id="grid:cloudapi:vmaddress.vm_id"></span>

<h3 id="field-vm-id"><code>vm_id</code></h3>

<p>The UUID of the Virtual Machine.</p>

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
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The vm_id cannot be updated.</p>
<p>vm_id cannot be written.</p></div>

#### vm_id examples

<div class="field-examples" data-field-example="field-vm-id">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/grid:cloudapi:vmaddress?vm_id=%3Cvm_id%3E
```

Response field example:

```json
{
  "_ref": "grid:cloudapi:vmaddress/<object-reference>",
  "vm_id": "<vm_id>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vm-kernel-id">
<span id="vm-kernel-id"></span><span id="grid-cloudapi-vmaddress-vm-kernel-id"></span><span id="grid:cloudapi:vmaddress.vm_kernel_id"></span>

<h3 id="field-vm-kernel-id"><code>vm_kernel_id</code></h3>

<p>Kernel ID of the VM that this address is associated with.</p>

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

<p>The vm_kernel_id cannot be updated.</p>
<p>vm_kernel_id cannot be written.</p></div>

#### vm_kernel_id examples

<div class="field-examples" data-field-example="field-vm-kernel-id">

Response field example:

```json
{
  "_ref": "grid:cloudapi:vmaddress/<object-reference>",
  "vm_kernel_id": "<vm_kernel_id>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vm-last-update-time">
<span id="vm-last-update-time"></span><span id="grid-cloudapi-vmaddress-vm-last-update-time"></span><span id="grid:cloudapi:vmaddress.vm_last_update_time"></span>

<h3 id="field-vm-last-update-time"><code>vm_last_update_time</code></h3>

<p>Last time the VM was updated.</p>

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

<p>The vm_last_update_time cannot be updated.</p>
<p>vm_last_update_time cannot be written.</p></div>

#### vm_last_update_time examples

<div class="field-examples" data-field-example="field-vm-last-update-time">

Response field example:

```json
{
  "_ref": "grid:cloudapi:vmaddress/<object-reference>",
  "vm_last_update_time": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vm-name">
<span id="vm-name"></span><span id="grid-cloudapi-vmaddress-vm-name"></span><span id="grid:cloudapi:vmaddress.vm_name"></span>

<h3 id="field-vm-name"><code>vm_name</code></h3>

<p>The name of the Virtual Machine.</p>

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
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The vm_name is part of the base object.</p>
<p>The vm_name cannot be updated.</p>
<p>vm_name cannot be written.</p></div>

#### vm_name examples

<div class="field-examples" data-field-example="field-vm-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/grid:cloudapi:vmaddress?vm_name=%3Cvm_name%3E
```

Response field example:

```json
{
  "_ref": "grid:cloudapi:vmaddress/<object-reference>",
  "vm_name": "<vm_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vm-network-count">
<span id="vm-network-count"></span><span id="grid-cloudapi-vmaddress-vm-network-count"></span><span id="grid:cloudapi:vmaddress.vm_network_count"></span>

<h3 id="field-vm-network-count"><code>vm_network_count</code></h3>

<p>Count of networks containing all the addresses of the VM.</p>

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

<p>The vm_network_count cannot be updated.</p>
<p>vm_network_count cannot be written.</p></div>

#### vm_network_count examples

<div class="field-examples" data-field-example="field-vm-network-count">

Response field example:

```json
{
  "_ref": "grid:cloudapi:vmaddress/<object-reference>",
  "vm_network_count": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vm-operating-system">
<span id="vm-operating-system"></span><span id="grid-cloudapi-vmaddress-vm-operating-system"></span><span id="grid:cloudapi:vmaddress.vm_operating_system"></span>

<h3 id="field-vm-operating-system"><code>vm_operating_system</code></h3>

<p>Operating system that the VM is running.</p>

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

<p>The vm_operating_system cannot be updated.</p>
<p>vm_operating_system cannot be written.</p></div>

#### vm_operating_system examples

<div class="field-examples" data-field-example="field-vm-operating-system">

Response field example:

```json
{
  "_ref": "grid:cloudapi:vmaddress/<object-reference>",
  "vm_operating_system": "<vm_operating_system>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vm-type">
<span id="vm-type"></span><span id="grid-cloudapi-vmaddress-vm-type"></span><span id="grid:cloudapi:vmaddress.vm_type"></span>

<h3 id="field-vm-type"><code>vm_type</code></h3>

<p>Type of the VM this address is associated with.</p>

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

<p>The vm_type cannot be updated.</p>
<p>vm_type cannot be written.</p></div>

#### vm_type examples

<div class="field-examples" data-field-example="field-vm-type">

Response field example:

```json
{
  "_ref": "grid:cloudapi:vmaddress/<object-reference>",
  "vm_type": "<vm_type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vm-vpc-address">
<span id="vm-vpc-address"></span><span id="grid-cloudapi-vmaddress-vm-vpc-address"></span><span id="grid:cloudapi:vmaddress.vm_vpc_address"></span>

<h3 id="field-vm-vpc-address"><code>vm_vpc_address</code></h3>

<p>Network address of the VPC of the VM that this address is
associated with.</p>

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

<p>The vm_vpc_address cannot be updated.</p>
<p>vm_vpc_address cannot be written.</p></div>

#### vm_vpc_address examples

<div class="field-examples" data-field-example="field-vm-vpc-address">

Response field example:

```json
{
  "_ref": "grid:cloudapi:vmaddress/<object-reference>",
  "vm_vpc_address": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vm-vpc-cidr">
<span id="vm-vpc-cidr"></span><span id="grid-cloudapi-vmaddress-vm-vpc-cidr"></span><span id="grid:cloudapi:vmaddress.vm_vpc_cidr"></span>

<h3 id="field-vm-vpc-cidr"><code>vm_vpc_cidr</code></h3>

<p>CIDR of the VPC of the VM that this address is
associated with.</p>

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

<p>The vm_vpc_cidr cannot be updated.</p>
<p>vm_vpc_cidr cannot be written.</p></div>

#### vm_vpc_cidr examples

<div class="field-examples" data-field-example="field-vm-vpc-cidr">

Response field example:

```json
{
  "_ref": "grid:cloudapi:vmaddress/<object-reference>",
  "vm_vpc_cidr": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vm-vpc-id">
<span id="vm-vpc-id"></span><span id="grid-cloudapi-vmaddress-vm-vpc-id"></span><span id="grid:cloudapi:vmaddress.vm_vpc_id"></span>

<h3 id="field-vm-vpc-id"><code>vm_vpc_id</code></h3>

<p>Identifier of the VPC where the VM is defined.</p>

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

<p>The vm_vpc_id cannot be updated.</p>
<p>vm_vpc_id cannot be written.</p></div>

#### vm_vpc_id examples

<div class="field-examples" data-field-example="field-vm-vpc-id">

Response field example:

```json
{
  "_ref": "grid:cloudapi:vmaddress/<object-reference>",
  "vm_vpc_id": "<vm_vpc_id>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vm-vpc-name">
<span id="vm-vpc-name"></span><span id="grid-cloudapi-vmaddress-vm-vpc-name"></span><span id="grid:cloudapi:vmaddress.vm_vpc_name"></span>

<h3 id="field-vm-vpc-name"><code>vm_vpc_name</code></h3>

<p>Name of the VPC where the VM is defined.</p>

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

<p>The vm_vpc_name cannot be updated.</p>
<p>vm_vpc_name cannot be written.</p></div>

#### vm_vpc_name examples

<div class="field-examples" data-field-example="field-vm-vpc-name">

Response field example:

```json
{
  "_ref": "grid:cloudapi:vmaddress/<object-reference>",
  "vm_vpc_name": "<vm_vpc_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vm-vpc-ref">
<span id="vm-vpc-ref"></span><span id="grid-cloudapi-vmaddress-vm-vpc-ref"></span><span id="grid:cloudapi:vmaddress.vm_vpc_ref"></span>

<h3 id="field-vm-vpc-ref"><code>vm_vpc_ref</code></h3>

<p>Reference to the VPC where the VM is defined.</p>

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

<p>The vm_vpc_ref cannot be updated.</p>
<p>vm_vpc_ref cannot be written.</p></div>

#### vm_vpc_ref examples

<div class="field-examples" data-field-example="field-vm-vpc-ref">

Response field example:

```json
{
  "_ref": "grid:cloudapi:vmaddress/<object-reference>",
  "vm_vpc_ref": "<vm_vpc_ref>"
}
```

</div>

</section>

## Search-only fields

Every documented legacy search-only field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`tenant_name`](#field-tenant-name) | String. | Search-only | No | No | Yes |

<section class="field-detail" aria-labelledby="field-tenant-name">
<span id="tenant-name"></span><span id="grid-cloudapi-vmaddress-tenant-name"></span><span id="grid:cloudapi:vmaddress.tenant_name"></span>

<h3 id="field-tenant-name"><code>tenant_name</code></h3>

<p>The name of the tenant associated with the VM.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>tenant_name is a search-only field.</p></div>

#### tenant_name examples

<div class="field-examples" data-field-example="field-tenant-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/grid:cloudapi:vmaddress?tenant_name=%3Ctenant_name%3E
```

</div>

</section>

## Examples


### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-264-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-264-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-264-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-264-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-264-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-264-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-264-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-264-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-264-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-264-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-264-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-264-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-264-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-264-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:cloudapi:vmaddress?_return_fields=address%2Cis_ipv4%2Cnetwork_view%2Cport_id&_max_results=25"
```

</div>
<div id="tabs-264-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-264-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:cloudapi:vmaddress?_return_fields=address%2Cis_ipv4%2Cnetwork_view%2Cport_id&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-264-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-264-python-tab" data-language="python">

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
    "grid:cloudapi:vmaddress",
    params={"_return_fields": "address,is_ipv4,network_view,port_id", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-264-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-264-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/grid:cloudapi:vmaddress?_return_fields=address%2Cis_ipv4%2Cnetwork_view%2Cport_id&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-264-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-264-go-tab" data-language="go">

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

    object := newWAPIObject("grid:cloudapi:vmaddress", []string{"address", "is_ipv4", "network_view", "port_id"}, nil)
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
<div id="tabs-264-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-264-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/grid:cloudapi:vmaddress", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "address,is_ipv4,network_view,port_id"), ("_max_results", "25")])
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
https://GRID_HOST/wapi/v2.13.7/grid:cloudapi:vmaddress?address%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

### Create example

This object is documented as not supporting create operations in the current WAPI reference.

### Update example

This object is documented as not supporting update operations in the current WAPI reference.

### Delete example

This object is documented as not supporting delete operations in the current WAPI reference.



## Usage guidance

### Success response

Successful collection GET requests return matching objects.

```json
[
  {
    "_ref": "grid:cloudapi:vmaddress/<object-reference>",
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
<td><p>= ~</p></td>
</tr>
<tr class="row-odd"><td><p>address_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>associated_ip</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>associated_object_types</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>associated_objects</p></td>
<td><p>obj</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>cloud_info</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns_names</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>elastic_address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>interface_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>is_ipv4</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>mac_address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-odd"><td><p>ms_ad_user_data</p></td>
<td><p>struct</p></td>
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
<tr class="row-odd"><td><p>network_view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>port_id</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>private_address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>private_hostname</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>public_address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>public_hostname</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>subnet_address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>subnet_cidr</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>subnet_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>tenant</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>vm_availability_zone</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>vm_comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>vm_creation_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>vm_hostname</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>vm_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>vm_kernel_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>vm_last_update_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>vm_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-odd"><td><p>vm_network_count</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>vm_operating_system</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>vm_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>vm_vpc_address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>vm_vpc_cidr</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>vm_vpc_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>vm_vpc_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>vm_vpc_ref</p></td>
<td><p>String</p></td>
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
<tr class="row-even"><td><p>tenant_name</p></td>
<td><p>String</p></td>
<td><p>= ~</p></td>
</tr>
</tbody>
</table>
</section>
