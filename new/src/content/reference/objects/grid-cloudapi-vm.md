---
layout: "layouts/object.njk"
title: "grid:cloudapi:vm : Grid Cloud API vm object."
objectName: "grid:cloudapi:vm"
objectTitle: "Grid Cloud API vm object"
description: "A vm object represents a virtual machine which encompasses network elements such as IP addresses (fixed and floating, private and public), DNS names and all related extensive attributes."
sourcePath: "objects/grid.cloudapi.vm.html"
permalink: "/reference/objects/grid-cloudapi-vm/index.html"
---

<span id="module-grid:cloudapi:vm"></span><span id="grid-cloudapi-vm-grid-cloud-api-vm-object"></span>

## Object reference

<p>References to grid:cloudapi:vm are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of a vm object reference has the following
components:</p>
<blockquote><ul>
<li><p>ID of the VM</p></li>
<li><p>Name of the VM</p></li>
</ul>
</blockquote>
<p>Example: grid:cloudapi:vm/ZGldHdvcmtfdmlldyQxMTk:i-bfc15674/vm1</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/grid:cloudapi:vm` | Collection query. Returns matching objects; request body is not used. |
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
<li><p>Permissions</p></li>
<li><p>Global search (searches via <a href="#legacy-link">the search object</a>)</p></li>
<li><p>Scheduling</p></li>
<li><p>CSV export</p></li>
</ul>

## Required fields for create

This object has no required create fields documented in the source reference, or creation is not supported.

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`availability_zone`](#field-availability-zone) | String. | Optional/conditional | Yes | No | No |
| [`cloud_info`](#field-cloud-info) | A <a href="/reference/structs/#struct-grid-cloudapi-info">Cloud Information</a> struct. | Optional/conditional | Yes | No | No |
| [`comment`](#field-comment) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`elastic_ip_address`](#field-elastic-ip-address) | String. | Optional/conditional | Yes | No | Yes |
| [`extattrs`](#field-extattrs) | Extensible attributes. This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. | Optional/conditional | Yes | Yes | Yes |
| [`first_seen`](#field-first-seen) | Timestamp. | Optional/conditional | Yes | No | No |
| [`hostname`](#field-hostname) | String. | Optional/conditional | Yes | No | No |
| [`id`](#field-id) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`kernel_id`](#field-kernel-id) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`last_seen`](#field-last-seen) | Timestamp. | Optional/conditional | Yes | No | No |
| [`name`](#field-name) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`network_count`](#field-network-count) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`operating_system`](#field-operating-system) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`primary_mac_address`](#field-primary-mac-address) | String. | Optional/conditional | Yes | No | Yes |
| [`subnet_address`](#field-subnet-address) | String. | Optional/conditional | Yes | No | No |
| [`subnet_cidr`](#field-subnet-cidr) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`subnet_id`](#field-subnet-id) | String. | Optional/conditional | Yes | No | No |
| [`tenant_name`](#field-tenant-name) | String. | Optional/conditional | Yes | No | No |
| [`vm_type`](#field-vm-type) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`vpc_address`](#field-vpc-address) | String. | Optional/conditional | Yes | No | No |
| [`vpc_cidr`](#field-vpc-cidr) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`vpc_id`](#field-vpc-id) | String. | Optional/conditional | Yes | No | No |
| [`vpc_name`](#field-vpc-name) | String. | Optional/conditional | Yes | No | No |

<section class="field-detail" aria-labelledby="field-availability-zone">
<span id="availability-zone"></span><span id="grid-cloudapi-vm-availability-zone"></span><span id="grid:cloudapi:vm.availability_zone"></span>

<h3 id="field-availability-zone"><code>availability_zone</code></h3>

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

<p>The availability_zone cannot be updated.</p>
<p>availability_zone cannot be written.</p></div>

#### availability_zone examples

<div class="field-examples" data-field-example="field-availability-zone">

Response field example:

```json
{
  "_ref": "grid:cloudapi:vm/<object-reference>",
  "availability_zone": "<availability_zone>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cloud-info">
<span id="cloud-info"></span><span id="grid-cloudapi-vm-cloud-info"></span><span id="grid:cloudapi:vm.cloud_info"></span>

<h3 id="field-cloud-info"><code>cloud_info</code></h3>

<p>Structure containing all the cloud API related information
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
  "_ref": "grid:cloudapi:vm/<object-reference>",
  "cloud_info": {"value":"<cloud_info>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="grid-cloudapi-vm-comment"></span><span id="grid:cloudapi:vm.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>Comment for the vm object; maximum 1024 characters.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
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
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The comment is part of the base object.</p></div>

#### comment examples

<div class="field-examples" data-field-example="field-comment">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/grid:cloudapi:vm?comment=%3Ccomment%3E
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
  "_ref": "grid:cloudapi:vm/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-elastic-ip-address">
<span id="elastic-ip-address"></span><span id="grid-cloudapi-vm-elastic-ip-address"></span><span id="grid:cloudapi:vm.elastic_ip_address"></span>

<h3 id="field-elastic-ip-address"><code>elastic_ip_address</code></h3>

<p>Elastic IP address associated with the VM’s primary interface.</p>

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

<p>The elastic_ip_address cannot be updated.</p>
<p>elastic_ip_address cannot be written.</p></div>

#### elastic_ip_address examples

<div class="field-examples" data-field-example="field-elastic-ip-address">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/grid:cloudapi:vm?elastic_ip_address=%3Celastic_ip_address%3E
```

Response field example:

```json
{
  "_ref": "grid:cloudapi:vm/<object-reference>",
  "elastic_ip_address": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-extattrs">
<span id="extattrs"></span><span id="grid-cloudapi-vm-extattrs"></span><span id="grid:cloudapi:vm.extattrs"></span>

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
GET https://<host>/wapi/v2.13.7/grid:cloudapi:vm?extattrs=%3Cextattrs%3E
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
  "_ref": "grid:cloudapi:vm/<object-reference>",
  "extattrs": {"<attribute-name>": {"value": "<value>"}}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-first-seen">
<span id="first-seen"></span><span id="grid-cloudapi-vm-first-seen"></span><span id="grid:cloudapi:vm.first_seen"></span>

<h3 id="field-first-seen"><code>first_seen</code></h3>

<p>The timestamp when the VM was first seen in the system.</p>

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

<p>The first_seen cannot be updated.</p>
<p>first_seen cannot be written.</p></div>

#### first_seen examples

<div class="field-examples" data-field-example="field-first-seen">

Response field example:

```json
{
  "_ref": "grid:cloudapi:vm/<object-reference>",
  "first_seen": "<first_seen>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-hostname">
<span id="hostname"></span><span id="grid-cloudapi-vm-hostname"></span><span id="grid:cloudapi:vm.hostname"></span>

<h3 id="field-hostname"><code>hostname</code></h3>

<p>Hostname part of the FQDN for the address associated with the VM’s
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

<p>The hostname cannot be updated.</p>
<p>hostname cannot be written.</p></div>

#### hostname examples

<div class="field-examples" data-field-example="field-hostname">

Response field example:

```json
{
  "_ref": "grid:cloudapi:vm/<object-reference>",
  "hostname": "<hostname>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-id">
<span id="id"></span><span id="grid-cloudapi-vm-id"></span><span id="grid:cloudapi:vm.id"></span>

<h3 id="field-id"><code>id</code></h3>

<p>Unique ID associated with the VM. This is set only when the VM
is first created.</p>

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

<p>The id is part of the base object.</p>
<p>The id cannot be updated.</p>
<p>id cannot be written.</p></div>

#### id examples

<div class="field-examples" data-field-example="field-id">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/grid:cloudapi:vm?id=%3Cid%3E
```

Response field example:

```json
{
  "_ref": "grid:cloudapi:vm/<object-reference>",
  "id": "<id>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-kernel-id">
<span id="kernel-id"></span><span id="grid-cloudapi-vm-kernel-id"></span><span id="grid:cloudapi:vm.kernel_id"></span>

<h3 id="field-kernel-id"><code>kernel_id</code></h3>

<p>Identifier of the kernel that this VM is running;
maximum 128 characters.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### kernel_id examples

<div class="field-examples" data-field-example="field-kernel-id">

Request body example:

```json
{
  "kernel_id": "<kernel_id>"
}
```

Response field example:

```json
{
  "_ref": "grid:cloudapi:vm/<object-reference>",
  "kernel_id": "<kernel_id>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-last-seen">
<span id="last-seen"></span><span id="grid-cloudapi-vm-last-seen"></span><span id="grid:cloudapi:vm.last_seen"></span>

<h3 id="field-last-seen"><code>last_seen</code></h3>

<p>The timestamp when the last event associated with the VM happened.</p>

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

<p>The last_seen cannot be updated.</p>
<p>last_seen cannot be written.</p></div>

#### last_seen examples

<div class="field-examples" data-field-example="field-last-seen">

Response field example:

```json
{
  "_ref": "grid:cloudapi:vm/<object-reference>",
  "last_seen": "<last_seen>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="grid-cloudapi-vm-name"></span><span id="grid:cloudapi:vm.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>Name of the VM.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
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
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The name is part of the base object.</p></div>

#### name examples

<div class="field-examples" data-field-example="field-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/grid:cloudapi:vm?name=%3Cname%3E
```

Request body example:

```json
{
  "name": "<name>"
}
```

Response field example:

```json
{
  "_ref": "grid:cloudapi:vm/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-network-count">
<span id="network-count"></span><span id="grid-cloudapi-vm-network-count"></span><span id="grid:cloudapi:vm.network_count"></span>

<h3 id="field-network-count"><code>network_count</code></h3>

<p>Number of Networks containing any address associated with this VM.</p>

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

<p>The network_count cannot be updated.</p>
<p>network_count cannot be written.</p></div>

#### network_count examples

<div class="field-examples" data-field-example="field-network-count">

Response field example:

```json
{
  "_ref": "grid:cloudapi:vm/<object-reference>",
  "network_count": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-operating-system">
<span id="operating-system"></span><span id="grid-cloudapi-vm-operating-system"></span><span id="grid:cloudapi:vm.operating_system"></span>

<h3 id="field-operating-system"><code>operating_system</code></h3>

<p>Guest Operating system that this VM is running; maximum 128 characters.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### operating_system examples

<div class="field-examples" data-field-example="field-operating-system">

Request body example:

```json
{
  "operating_system": "<operating_system>"
}
```

Response field example:

```json
{
  "_ref": "grid:cloudapi:vm/<object-reference>",
  "operating_system": "<operating_system>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-primary-mac-address">
<span id="primary-mac-address"></span><span id="grid-cloudapi-vm-primary-mac-address"></span><span id="grid:cloudapi:vm.primary_mac_address"></span>

<h3 id="field-primary-mac-address"><code>primary_mac_address</code></h3>

<p>MAC address associated with the VM’s primary interface.</p>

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

<p>The primary_mac_address cannot be updated.</p>
<p>primary_mac_address cannot be written.</p></div>

#### primary_mac_address examples

<div class="field-examples" data-field-example="field-primary-mac-address">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/grid:cloudapi:vm?primary_mac_address=%3Cprimary_mac_address%3E
```

Response field example:

```json
{
  "_ref": "grid:cloudapi:vm/<object-reference>",
  "primary_mac_address": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-subnet-address">
<span id="subnet-address"></span><span id="grid-cloudapi-vm-subnet-address"></span><span id="grid:cloudapi:vm.subnet_address"></span>

<h3 id="field-subnet-address"><code>subnet_address</code></h3>

<p>Address of the network that is the container of the address
associated with the VM’s primary interface.</p>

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
  "_ref": "grid:cloudapi:vm/<object-reference>",
  "subnet_address": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-subnet-cidr">
<span id="subnet-cidr"></span><span id="grid-cloudapi-vm-subnet-cidr"></span><span id="grid:cloudapi:vm.subnet_cidr"></span>

<h3 id="field-subnet-cidr"><code>subnet_cidr</code></h3>

<p>CIDR of the network that is the container of the address
associated with the VM’s primary interface.</p>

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
  "_ref": "grid:cloudapi:vm/<object-reference>",
  "subnet_cidr": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-subnet-id">
<span id="subnet-id"></span><span id="grid-cloudapi-vm-subnet-id"></span><span id="grid:cloudapi:vm.subnet_id"></span>

<h3 id="field-subnet-id"><code>subnet_id</code></h3>

<p>Subnet ID of the network that is the container of the address
associated with the VM’s primary interface.</p>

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
  "_ref": "grid:cloudapi:vm/<object-reference>",
  "subnet_id": "<subnet_id>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-tenant-name">
<span id="tenant-name"></span><span id="grid-cloudapi-vm-tenant-name"></span><span id="grid:cloudapi:vm.tenant_name"></span>

<h3 id="field-tenant-name"><code>tenant_name</code></h3>

<p>Name of the tenant associated with the VM.</p>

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

<p>The tenant_name cannot be updated.</p>
<p>tenant_name cannot be written.</p></div>

#### tenant_name examples

<div class="field-examples" data-field-example="field-tenant-name">

Response field example:

```json
{
  "_ref": "grid:cloudapi:vm/<object-reference>",
  "tenant_name": "<tenant_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vm-type">
<span id="vm-type"></span><span id="grid-cloudapi-vm-vm-type"></span><span id="grid:cloudapi:vm.vm_type"></span>

<h3 id="field-vm-type"><code>vm_type</code></h3>

<p>VM type; maximum 64 characters.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### vm_type examples

<div class="field-examples" data-field-example="field-vm-type">

Request body example:

```json
{
  "vm_type": "<vm_type>"
}
```

Response field example:

```json
{
  "_ref": "grid:cloudapi:vm/<object-reference>",
  "vm_type": "<vm_type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vpc-address">
<span id="vpc-address"></span><span id="grid-cloudapi-vm-vpc-address"></span><span id="grid:cloudapi:vm.vpc_address"></span>

<h3 id="field-vpc-address"><code>vpc_address</code></h3>

<p>Network address of the parent VPC.</p>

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

<p>The vpc_address cannot be updated.</p>
<p>vpc_address cannot be written.</p></div>

#### vpc_address examples

<div class="field-examples" data-field-example="field-vpc-address">

Response field example:

```json
{
  "_ref": "grid:cloudapi:vm/<object-reference>",
  "vpc_address": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vpc-cidr">
<span id="vpc-cidr"></span><span id="grid-cloudapi-vm-vpc-cidr"></span><span id="grid:cloudapi:vm.vpc_cidr"></span>

<h3 id="field-vpc-cidr"><code>vpc_cidr</code></h3>

<p>Network CIDR of the parent VPC.</p>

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

<p>The vpc_cidr cannot be updated.</p>
<p>vpc_cidr cannot be written.</p></div>

#### vpc_cidr examples

<div class="field-examples" data-field-example="field-vpc-cidr">

Response field example:

```json
{
  "_ref": "grid:cloudapi:vm/<object-reference>",
  "vpc_cidr": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vpc-id">
<span id="vpc-id"></span><span id="grid-cloudapi-vm-vpc-id"></span><span id="grid:cloudapi:vm.vpc_id"></span>

<h3 id="field-vpc-id"><code>vpc_id</code></h3>

<p>Identifier of the parent VPC.</p>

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

<p>The vpc_id cannot be updated.</p>
<p>vpc_id cannot be written.</p></div>

#### vpc_id examples

<div class="field-examples" data-field-example="field-vpc-id">

Response field example:

```json
{
  "_ref": "grid:cloudapi:vm/<object-reference>",
  "vpc_id": "<vpc_id>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vpc-name">
<span id="vpc-name"></span><span id="grid-cloudapi-vm-vpc-name"></span><span id="grid:cloudapi:vm.vpc_name"></span>

<h3 id="field-vpc-name"><code>vpc_name</code></h3>

<p>Name of the parent VPC.</p>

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

<p>The vpc_name cannot be updated.</p>
<p>vpc_name cannot be written.</p></div>

#### vpc_name examples

<div class="field-examples" data-field-example="field-vpc-name">

Response field example:

```json
{
  "_ref": "grid:cloudapi:vm/<object-reference>",
  "vpc_name": "<vpc_name>"
}
```

</div>

</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-262-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-262-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-262-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-262-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-262-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-262-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-262-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-262-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-262-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-262-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-262-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-262-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-262-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-262-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:cloudapi:vm?_return_fields=comment%2Cid%2Cname&_max_results=25"
```

</div>
<div id="tabs-262-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-262-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:cloudapi:vm?_return_fields=comment%2Cid%2Cname&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-262-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-262-python-tab" data-language="python">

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
    "grid:cloudapi:vm",
    params={"_return_fields": "comment,id,name", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-262-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-262-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/grid:cloudapi:vm?_return_fields=comment%2Cid%2Cname&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-262-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-262-go-tab" data-language="go">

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

    object := newWAPIObject("grid:cloudapi:vm", []string{"comment", "id", "name"}, nil)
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
<div id="tabs-262-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-262-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/grid:cloudapi:vm", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "comment,id,name"), ("_max_results", "25")])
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
https://GRID_HOST/wapi/v2.13.7/grid:cloudapi:vm?comment%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

### Create example

This object is documented as not supporting create operations in the current WAPI reference.

### Update example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-263-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-263-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-263-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-263-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-263-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-263-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-263-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-263-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-263-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-263-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-263-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-263-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-263-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-263-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "comment": "<comment>",   "extattrs": {"<attribute-name>": {"value": "<value>"}} }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-263-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-263-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "comment": "<comment>",   "extattrs": {"<attribute-name>": {"value": "<value>"}} }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-263-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-263-python-tab" data-language="python">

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
  "comment": "<comment>",
  "extattrs": {"<attribute-name>": {"value": "<value>"}}
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-263-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-263-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "comment": "<comment>",
  "extattrs": {"<attribute-name>": {"value": "<value>"}}
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-263-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-263-go-tab" data-language="go">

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
  "comment": "<comment>",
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
<div id="tabs-263-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-263-rust-tab" data-language="rust">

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
  "comment": "<comment>",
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
    "_ref": "grid:cloudapi:vm/<object-reference>",
    "availability_zone": "<availability_zone>"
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
<tr class="row-even"><td><p>availability_zone</p></td>
<td><p>String</p></td>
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
<tr class="row-even"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>elastic_ip_address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>extattrs</p></td>
<td><p>Extattr</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>ext</p></td>
</tr>
<tr class="row-odd"><td><p>first_seen</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>hostname</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>kernel_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>last_seen</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>network_count</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>operating_system</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>primary_mac_address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>subnet_address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>subnet_cidr</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>subnet_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>tenant_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>vm_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>vpc_address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>vpc_cidr</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>vpc_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>vpc_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
