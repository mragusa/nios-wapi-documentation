---
layout: "layouts/object.njk"
title: "lease : DHCP Lease object."
objectName: "lease"
objectTitle: "DHCP Lease object"
description: "A DHCP lease is an IP address that the Infoblox appliance assigns to a DHCP client for a certain amount of time. When the appliance assigns a lease, it also assignes other information, such as the time when the appliance issued or freed an IP address, the MAC address and host name of the client that received the IP address, and the Grid member that supplied the lease. The DHCP Lease object allows the appliance to store and correlate DHCP lease information over the lifetime of a lease."
sourcePath: "objects/lease.html"
permalink: "/reference/objects/lease/index.html"
---

<span id="module-lease"></span><span id="lease-dhcp-lease-object"></span>

## Object reference

<p>References to lease are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of a DHCP Lease object reference has the following
components:</p>
<blockquote><ul>
<li><p>IP address of the lease</p></li>
<li><p>Name of the view</p></li>
</ul>
</blockquote>
<p>Example: lease/ZG5zLmJpbmRfY25h:12.0.10.1/external</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/lease` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Modify (update)</p></li>
<li><p>Permissions</p></li>
<li><p>Scheduling</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

This object has no required create fields documented in the source reference, or creation is not supported.

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`address`](#field-address) | String. | Optional/conditional | Yes | No | Yes |
| [`billing_class`](#field-billing-class) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`binding_state`](#field-binding-state) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>ABANDONED</p></li> <li><p>ACTIVE</p></li> <li><p>BACKUP</p></li> <li><p>DECLINED</p></li> <li><p>EXPIRED</p></li> <li><p>FREE</p></li> <li><p>OFFERED</p></li> <li><p>RELEASED</p></li> <li><p>RESET</p></li> <li><p>STATIC</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | Yes |
| [`client_hostname`](#field-client-hostname) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`cltt`](#field-cltt) | Timestamp. | Optional/conditional | Yes | No | No |
| [`discovered_data`](#field-discovered-data) | A/An <a href="/reference/structs/#struct-discoverydata">Discovered data</a> struct. | Optional/conditional | Yes | No | No |
| [`ends`](#field-ends) | Timestamp. | Optional/conditional | Yes | No | No |
| [`fingerprint`](#field-fingerprint) | String. | Optional/conditional | Yes | No | Yes |
| [`hardware`](#field-hardware) | String. | Optional/conditional | Yes | No | Yes |
| [`ipv6_duid`](#field-ipv6-duid) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`ipv6_iaid`](#field-ipv6-iaid) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`ipv6_preferred_lifetime`](#field-ipv6-preferred-lifetime) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`ipv6_prefix_bits`](#field-ipv6-prefix-bits) | Unsigned integer. | Optional/conditional | Yes | No | Yes |
| [`is_invalid_mac`](#field-is-invalid-mac) | Bool. | Optional/conditional | Yes | No | No |
| [`ms_ad_user_data`](#field-ms-ad-user-data) | A/An <a href="/reference/structs/#struct-msserver-aduser-data">Active Directory User Data</a> struct. | Optional/conditional | Yes | No | No |
| [`network`](#field-network) | String. | Optional/conditional | Yes | No | Yes |
| [`network_view`](#field-network-view) | String. | Optional/conditional | Yes | No | Yes |
| [`never_ends`](#field-never-ends) | Bool. | Optional/conditional | Yes | No | No |
| [`never_starts`](#field-never-starts) | Bool. | Optional/conditional | Yes | No | No |
| [`next_binding_state`](#field-next-binding-state) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>ABANDONED</p></li> <li><p>ACTIVE</p></li> <li><p>BACKUP</p></li> <li><p>DECLINED</p></li> <li><p>EXPIRED</p></li> <li><p>FREE</p></li> <li><p>OFFERED</p></li> <li><p>RELEASED</p></li> <li><p>RESET</p></li> <li><p>STATIC</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | No |
| [`on_commit`](#field-on-commit) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`on_expiry`](#field-on-expiry) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`on_release`](#field-on-release) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`option`](#field-option) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`protocol`](#field-protocol) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>BOTH</p></li> <li><p>IPV4</p></li> <li><p>IPV6</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | Yes |
| [`remote_id`](#field-remote-id) | String. | Optional/conditional | Yes | No | Yes |
| [`requested_options`](#field-requested-options) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`served_by`](#field-served-by) | String. | Optional/conditional | Yes | No | No |
| [`server_host_name`](#field-server-host-name) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`starts`](#field-starts) | Timestamp. | Optional/conditional | Yes | No | No |
| [`tsfp`](#field-tsfp) | Timestamp. | Optional/conditional | Yes | No | No |
| [`tstp`](#field-tstp) | Timestamp. | Optional/conditional | Yes | No | No |
| [`uid`](#field-uid) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`username`](#field-username) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`variable`](#field-variable) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |

<section class="field-detail" aria-labelledby="field-address">
<span id="address"></span><span id="lease-address"></span><span id="lease.address"></span>

<h3 id="field-address"><code>address</code></h3>

<p>The <a href="/reference/glossary/#glossary-ipv4addr">IPv4 Address</a> or <a href="/reference/glossary/#glossary-ipv6addr">IPv6 Address</a> of the lease.</p>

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
<li><p>‘&lt;=’ (less than search)</p></li>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The address is part of the base object.</p>
<p>The address cannot be updated.</p>
<p>address cannot be written.</p></div>

#### address examples

<div class="field-examples" data-field-example="field-address">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?address=%3Caddress%3E
```

Response field example:

```json
{
  "_ref": "lease/<object-reference>",
  "address": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-billing-class">
<span id="billing-class"></span><span id="lease-billing-class"></span><span id="lease.billing_class"></span>

<h3 id="field-billing-class"><code>billing_class</code></h3>

<p>The billing_class value of a DHCP Lease object. This field specifies
the class to which this lease is currently billed. This field is for
IPv4 leases only.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The billing_class cannot be updated.</p>
<p>billing_class cannot be written.</p></div>

#### billing_class examples

<div class="field-examples" data-field-example="field-billing-class">

Response field example:

```json
{
  "_ref": "lease/<object-reference>",
  "billing_class": "<billing_class>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-binding-state">
<span id="binding-state"></span><span id="lease-binding-state"></span><span id="lease.binding_state"></span>

<h3 id="field-binding-state"><code>binding_state</code></h3>

<p>The binding state for the current lease. Following are some of
the values this field can be set to:</p>
<ul>
<li><p>ABANDONED: The Infoblox appliance cannot lease this IP address
because the appliance received a response when it pinged the
address.</p></li>
<li><p>ACTIVE: The lease is currently in use by a DHCP client.</p></li>
<li><p>EXPIRED: The lease was in use, but the DHCP client never
renewed it, so it is no longer valid.</p></li>
<li><p>FREE: The lease is available for clients to use.</p></li>
<li><p>RELEASED: The DHCP client returned the lease to the appliance.</p></li>
</ul>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>ABANDONED</p></li> <li><p>ACTIVE</p></li> <li><p>BACKUP</p></li> <li><p>DECLINED</p></li> <li><p>EXPIRED</p></li> <li><p>FREE</p></li> <li><p>OFFERED</p></li> <li><p>RELEASED</p></li> <li><p>RESET</p></li> <li><p>STATIC</p></li> </ul> </dd> </dl> |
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

<p>The binding_state cannot be updated.</p>
<p>binding_state cannot be written.</p></div>

#### binding_state examples

<div class="field-examples" data-field-example="field-binding-state">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?binding_state=%3Cbinding_state%3E
```

Response field example:

```json
{
  "_ref": "lease/<object-reference>",
  "binding_state": "<binding_state>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-client-hostname">
<span id="client-hostname"></span><span id="lease-client-hostname"></span><span id="lease.client_hostname"></span>

<h3 id="field-client-hostname"><code>client_hostname</code></h3>

<p>The client_hostname of a DHCP Lease object. This field specifies the
host name that the DHCP client sends to the Infoblox appliance using
DHCP option 12.</p>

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
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The client_hostname cannot be updated.</p>
<p>client_hostname cannot be written.</p></div>

#### client_hostname examples

<div class="field-examples" data-field-example="field-client-hostname">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?client_hostname=%3Cclient_hostname%3E
```

Response field example:

```json
{
  "_ref": "lease/<object-reference>",
  "client_hostname": "<client_hostname>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cltt">
<span id="cltt"></span><span id="lease-cltt"></span><span id="lease.cltt"></span>

<h3 id="field-cltt"><code>cltt</code></h3>

<p>The CLTT (Client Last Transaction Time) value of a DHCP
Lease object. This field specifies the time of the last
transaction with the DHCP client for this lease.</p>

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

<p>The cltt cannot be updated.</p>
<p>cltt cannot be written.</p></div>

#### cltt examples

<div class="field-examples" data-field-example="field-cltt">

Response field example:

```json
{
  "_ref": "lease/<object-reference>",
  "cltt": "<cltt>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data">
<span id="discovered-data"></span><span id="lease-discovered-data"></span><span id="lease.discovered_data"></span>

<h3 id="field-discovered-data"><code>discovered_data</code></h3>

<p>The discovered data for this lease.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-discoverydata">Discovered data</a> struct. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The discovered_data cannot be updated.</p>
<p>discovered_data cannot be written.</p></div>

#### discovered_data examples

<div class="field-examples" data-field-example="field-discovered-data">

Response field example:

```json
{
  "_ref": "lease/<object-reference>",
  "discovered_data": {"value":"<discovered_data>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ends">
<span id="ends"></span><span id="lease-ends"></span><span id="lease.ends"></span>

<h3 id="field-ends"><code>ends</code></h3>

<p>The end time value of a DHCP Lease object. This field
specifies the time when a lease ended.</p>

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

<p>The ends cannot be updated.</p>
<p>ends cannot be written.</p></div>

#### ends examples

<div class="field-examples" data-field-example="field-ends">

Response field example:

```json
{
  "_ref": "lease/<object-reference>",
  "ends": "<ends>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-fingerprint">
<span id="fingerprint"></span><span id="lease-fingerprint"></span><span id="lease.fingerprint"></span>

<h3 id="field-fingerprint"><code>fingerprint</code></h3>

<p>DHCP fingerprint for the lease.</p>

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
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The fingerprint cannot be updated.</p>
<p>fingerprint cannot be written.</p></div>

#### fingerprint examples

<div class="field-examples" data-field-example="field-fingerprint">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?fingerprint=%3Cfingerprint%3E
```

Response field example:

```json
{
  "_ref": "lease/<object-reference>",
  "fingerprint": "<fingerprint>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-hardware">
<span id="hardware"></span><span id="lease-hardware"></span><span id="lease.hardware"></span>

<h3 id="field-hardware"><code>hardware</code></h3>

<p>The hardware type of a DHCP Lease object. This field specifies the
MAC address of the network interface on which the lease will be
used. This field is supported for IPv4 leases, and
from NIOS-9.0.6 onwards, also supported for IPv6 leases.</p>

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

<p>The hardware cannot be updated.</p>
<p>hardware cannot be written.</p></div>

#### hardware examples

<div class="field-examples" data-field-example="field-hardware">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?hardware=%3Chardware%3E
```

Response field example:

```json
{
  "_ref": "lease/<object-reference>",
  "hardware": "<hardware>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-duid">
<span id="ipv6-duid"></span><span id="lease-ipv6-duid"></span><span id="lease.ipv6_duid"></span>

<h3 id="field-ipv6-duid"><code>ipv6_duid</code></h3>

<p>The DUID value for this lease. This field is only applicable for IPv6
leases.</p>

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
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The ipv6_duid cannot be updated.</p>
<p>ipv6_duid cannot be written.</p></div>

#### ipv6_duid examples

<div class="field-examples" data-field-example="field-ipv6-duid">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?ipv6_duid=%3Cipv6_duid%3E
```

Response field example:

```json
{
  "_ref": "lease/<object-reference>",
  "ipv6_duid": "2001:db8::10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-iaid">
<span id="ipv6-iaid"></span><span id="lease-ipv6-iaid"></span><span id="lease.ipv6_iaid"></span>

<h3 id="field-ipv6-iaid"><code>ipv6_iaid</code></h3>

<p>The interface ID of an IPv6 address that the Infoblox appliance
leased to the DHCP client. This field is for IPv6 leases only.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The ipv6_iaid cannot be updated.</p>
<p>ipv6_iaid cannot be written.</p></div>

#### ipv6_iaid examples

<div class="field-examples" data-field-example="field-ipv6-iaid">

Response field example:

```json
{
  "_ref": "lease/<object-reference>",
  "ipv6_iaid": "2001:db8::10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-preferred-lifetime">
<span id="ipv6-preferred-lifetime"></span><span id="lease-ipv6-preferred-lifetime"></span><span id="lease.ipv6_preferred_lifetime"></span>

<h3 id="field-ipv6-preferred-lifetime"><code>ipv6_preferred_lifetime</code></h3>

<p>The preferred lifetime value of an IPv6 address that the Infoblox
appliance leased to the DHCP client. This field is for IPv6
leases only.</p>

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

<p>The ipv6_preferred_lifetime cannot be updated.</p>
<p>ipv6_preferred_lifetime cannot be written.</p></div>

#### ipv6_preferred_lifetime examples

<div class="field-examples" data-field-example="field-ipv6-preferred-lifetime">

Response field example:

```json
{
  "_ref": "lease/<object-reference>",
  "ipv6_preferred_lifetime": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-prefix-bits">
<span id="ipv6-prefix-bits"></span><span id="lease-ipv6-prefix-bits"></span><span id="lease.ipv6_prefix_bits"></span>

<h3 id="field-ipv6-prefix-bits"><code>ipv6_prefix_bits</code></h3>

<p>Prefix bits for this lease. This field is for IPv6 leases only.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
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

<p>The ipv6_prefix_bits cannot be updated.</p>
<p>ipv6_prefix_bits cannot be written.</p></div>

#### ipv6_prefix_bits examples

<div class="field-examples" data-field-example="field-ipv6-prefix-bits">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?ipv6_prefix_bits=%3Cipv6_prefix_bits%3E
```

Response field example:

```json
{
  "_ref": "lease/<object-reference>",
  "ipv6_prefix_bits": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-is-invalid-mac">
<span id="is-invalid-mac"></span><span id="lease-is-invalid-mac"></span><span id="lease.is_invalid_mac"></span>

<h3 id="field-is-invalid-mac"><code>is_invalid_mac</code></h3>

<p>This flag reflects whether the MAC address for this lease is invalid.</p>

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

<p>The is_invalid_mac cannot be updated.</p>
<p>is_invalid_mac cannot be written.</p></div>

#### is_invalid_mac examples

<div class="field-examples" data-field-example="field-is-invalid-mac">

Response field example:

```json
{
  "_ref": "lease/<object-reference>",
  "is_invalid_mac": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-ad-user-data">
<span id="ms-ad-user-data"></span><span id="lease-ms-ad-user-data"></span><span id="lease.ms_ad_user_data"></span>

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
  "_ref": "lease/<object-reference>",
  "ms_ad_user_data": {"value":"<ms_ad_user_data>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-network">
<span id="network"></span><span id="lease-network"></span><span id="lease.network"></span>

<h3 id="field-network"><code>network</code></h3>

<p>The network, in “network/netmask” format, with which
this lease is associated.</p>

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

<p>The network cannot be updated.</p>
<p>network cannot be written.</p></div>

#### network examples

<div class="field-examples" data-field-example="field-network">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?network=%3Cnetwork%3E
```

Response field example:

```json
{
  "_ref": "lease/<object-reference>",
  "network": "192.0.2.0/24"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-network-view">
<span id="network-view"></span><span id="lease-network-view"></span><span id="lease.network_view"></span>

<h3 id="field-network-view"><code>network_view</code></h3>

<p>The name of the network view in which this lease
resides.</p>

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

<p>The network_view is part of the base object.</p>
<p>The network_view cannot be updated.</p>
<p>network_view cannot be written.</p></div>

#### network_view examples

<div class="field-examples" data-field-example="field-network-view">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?network_view=%3Cnetwork_view%3E
```

Response field example:

```json
{
  "_ref": "lease/<object-reference>",
  "network_view": "<network_view>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-never-ends">
<span id="never-ends"></span><span id="lease-never-ends"></span><span id="lease.never_ends"></span>

<h3 id="field-never-ends"><code>never_ends</code></h3>

<p>If this field is set to True, the lease does not have an end
time.</p>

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

<p>The never_ends cannot be updated.</p>
<p>never_ends cannot be written.</p></div>

#### never_ends examples

<div class="field-examples" data-field-example="field-never-ends">

Response field example:

```json
{
  "_ref": "lease/<object-reference>",
  "never_ends": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-never-starts">
<span id="never-starts"></span><span id="lease-never-starts"></span><span id="lease.never_starts"></span>

<h3 id="field-never-starts"><code>never_starts</code></h3>

<p>If this field is set to True, the lease does not have a start
time.</p>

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

<p>The never_starts cannot be updated.</p>
<p>never_starts cannot be written.</p></div>

#### never_starts examples

<div class="field-examples" data-field-example="field-never-starts">

Response field example:

```json
{
  "_ref": "lease/<object-reference>",
  "never_starts": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-next-binding-state">
<span id="next-binding-state"></span><span id="lease-next-binding-state"></span><span id="lease.next_binding_state"></span>

<h3 id="field-next-binding-state"><code>next_binding_state</code></h3>

<p>The subsequent binding state when the current lease expires. This
field is for IPv4 leases only. Following are some of the values
this field can be set to:</p>
<ul>
<li><p>ABANDONED: The Infoblox appliance cannot lease this IP address
because the appliance received a response when it pinged the
address.</p></li>
<li><p>ACTIVE: The lease is currently in use by a DHCP client.</p></li>
<li><p>EXPIRED: The lease was in use, but the DHCP client never
renewed it, so it is no longer valid.</p></li>
<li><p>FREE: The lease is available for clients to use.</p></li>
<li><p>RELEASED: The DHCP client returned the lease to the appliance.</p></li>
</ul>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>ABANDONED</p></li> <li><p>ACTIVE</p></li> <li><p>BACKUP</p></li> <li><p>DECLINED</p></li> <li><p>EXPIRED</p></li> <li><p>FREE</p></li> <li><p>OFFERED</p></li> <li><p>RELEASED</p></li> <li><p>RESET</p></li> <li><p>STATIC</p></li> </ul> </dd> </dl> |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The next_binding_state cannot be updated.</p>
<p>next_binding_state cannot be written.</p></div>

#### next_binding_state examples

<div class="field-examples" data-field-example="field-next-binding-state">

Response field example:

```json
{
  "_ref": "lease/<object-reference>",
  "next_binding_state": "<next_binding_state>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-on-commit">
<span id="on-commit"></span><span id="lease-on-commit"></span><span id="lease.on_commit"></span>

<h3 id="field-on-commit"><code>on_commit</code></h3>

<p>The list of commands to be executed when the lease is granted.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The on_commit cannot be updated.</p>
<p>on_commit cannot be written.</p></div>

#### on_commit examples

<div class="field-examples" data-field-example="field-on-commit">

Response field example:

```json
{
  "_ref": "lease/<object-reference>",
  "on_commit": "<on_commit>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-on-expiry">
<span id="on-expiry"></span><span id="lease-on-expiry"></span><span id="lease.on_expiry"></span>

<h3 id="field-on-expiry"><code>on_expiry</code></h3>

<p>The list of commands to be executed when the lease expires.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The on_expiry cannot be updated.</p>
<p>on_expiry cannot be written.</p></div>

#### on_expiry examples

<div class="field-examples" data-field-example="field-on-expiry">

Response field example:

```json
{
  "_ref": "lease/<object-reference>",
  "on_expiry": "<on_expiry>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-on-release">
<span id="on-release"></span><span id="lease-on-release"></span><span id="lease.on_release"></span>

<h3 id="field-on-release"><code>on_release</code></h3>

<p>The list of commands to be executed when the lease is released.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The on_release cannot be updated.</p>
<p>on_release cannot be written.</p></div>

#### on_release examples

<div class="field-examples" data-field-example="field-on-release">

Response field example:

```json
{
  "_ref": "lease/<object-reference>",
  "on_release": "<on_release>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-option">
<span id="option"></span><span id="lease-option"></span><span id="lease.option"></span>

<h3 id="field-option"><code>option</code></h3>

<p>The option value of a DHCP Lease object. This field specifies the
agent circuit ID and remote ID sent by a DHCP relay agent in DHCP
option 82. This field is for IPv4 leases only.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The option cannot be updated.</p>
<p>option cannot be written.</p></div>

#### option examples

<div class="field-examples" data-field-example="field-option">

Response field example:

```json
{
  "_ref": "lease/<object-reference>",
  "option": "<option>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-protocol">
<span id="protocol"></span><span id="lease-protocol"></span><span id="lease.protocol"></span>

<h3 id="field-protocol"><code>protocol</code></h3>

<p>This field determines whether the lease is an IPv4 or IPv6
address.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>BOTH</p></li> <li><p>IPV4</p></li> <li><p>IPV6</p></li> </ul> </dd> </dl> |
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

<p>The protocol cannot be updated.</p>
<p>protocol cannot be written.</p></div>

#### protocol examples

<div class="field-examples" data-field-example="field-protocol">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?protocol=%3Cprotocol%3E
```

Response field example:

```json
{
  "_ref": "lease/<object-reference>",
  "protocol": "<protocol>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-remote-id">
<span id="remote-id"></span><span id="lease-remote-id"></span><span id="lease.remote_id"></span>

<h3 id="field-remote-id"><code>remote_id</code></h3>

<p>This field represents the “Remote ID” sub-option of DHCP option 82.</p>
<p>Remote ID can be in ASCII form (e.g. <code class="docutils literal notranslate">&quot;abcd&quot;</code>) or in colon-separated HEX
form (e.g. <code class="docutils literal notranslate">1:2:ab:cd</code>). HEX representation is used only when the
sub-option value contains unprintable characters. If a remote ID sub-option
value is in ASCII form, it is always enclosed in quotes to prevent
ambiguous values (e.g. <code class="docutils literal notranslate">&quot;10:20&quot;</code> - ASCII 5-byte string; <code class="docutils literal notranslate">10:20</code> - HEX
2-byte value).</p>
<ul>
<li><p>ASCII representation is used if the remote ID sub-option contains only
printable ASCII characters (ASCII characters in range <code class="docutils literal notranslate">x20-0x7E</code>).</p></li>
</ul>
<blockquote><ul>
<li><p>The backslash symbol (<code class="docutils literal notranslate">\</code>) is used as an escape symbol to escape the
quote symbol (<code class="docutils literal notranslate">&quot;</code>) in an ASCII string.</p></li>
<li><p>Double backslashes (<code class="docutils literal notranslate">\\</code>) are used to represent the backslash symbol
(<code class="docutils literal notranslate">\</code>) in an ASCII string.</p></li>
</ul>
</blockquote>
<ul>
<li><p>HEX representation is used only when the remote ID sub-option value
contains unprintable characters and is normalized as follows:</p></li>
</ul>
<blockquote><ul>
<li><p>starting zero is removed from digits: <code class="docutils literal notranslate">1</code>, <code class="docutils literal notranslate">a</code> - Valid; <code class="docutils literal notranslate">01</code>,
<code class="docutils literal notranslate">0a</code> - Invalid;</p></li>
<li><p>lowercase characters are used for symbols: <code class="docutils literal notranslate">fa</code> - Valid; <code class="docutils literal notranslate">FA</code> -
Invalid.</p></li>
</ul>
</blockquote>
<p>NIOS does not support the convertion between HEX and ASCII formats.
Searches are performed using the exact same format and value as the
sub-option is represented.</p>
<p>Query examples assume the following leases are stored in the database:</p>
<table class="docutils align-default">
<colgroup>
<col />
<col />
<col />
</colgroup>
<thead>
<tr class="row-odd"><th class="head"><p>Number</p></th>
<th class="head"><p>Option field</p></th>
<th class="head"><p>Extracted remote ID field</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even"><td><p>Lease01</p></td>
<td><p>agent.remote-id=
“00152654358700”
agent.circuit-id=
“BX1-PORT-003”</p></td>
<td><p>“00152654358700”</p></td>
</tr>
<tr class="row-odd"><td><p>Lease02</p></td>
<td><p>agent.remote-id=”Dhcp
Relay 10”
agent.circuit-id=”Port008”</p></td>
<td><p>“Dhcp Relay 10”</p></td>
</tr>
<tr class="row-even"><td><p>Lease03</p></td>
<td><p>agent.remote-id=”00:01:02”</p></td>
<td><p>“00:01:02”</p></td>
</tr>
<tr class="row-odd"><td><p>Lease04</p></td>
<td><p>agent.remote-id=0:1:2</p></td>
<td><p>0:1:2</p></td>
</tr>
<tr class="row-even"><td><p>Lease05</p></td>
<td><p>agent.remote-id=02:03</p></td>
<td><p>2:3</p></td>
</tr>
<tr class="row-odd"><td><p>Lease06</p></td>
<td><p>agent.remote-id=10:20</p></td>
<td><p>10:20</p></td>
</tr>
<tr class="row-even"><td><p>Lease07</p></td>
<td><p>agent.circuit-id=
“no-remote-id”</p></td>
<td></td>
</tr>
</tbody>
</table>
<p>Expected results:</p>
<table class="docutils align-default">
<colgroup>
<col />
<col />
<col />
</colgroup>
<thead>
<tr class="row-odd"><th class="head"><p>Query</p></th>
<th class="head"><p>Returned leases</p></th>
<th class="head"><p>Comments</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even"><td><p>remote_id=01:02</p></td>
<td><p>None</p></td>
<td><p>EXACT query. No results are
expected.</p></td>
</tr>
<tr class="row-odd"><td><p>remote_id=”Dhcp Relay 10”</p></td>
<td><p>Lease02</p></td>
<td><p>EXACT query for an ASCII
value.</p></td>
</tr>
<tr class="row-even"><td><p>remote_id=0:1:2</p></td>
<td><p>Lease04</p></td>
<td><p>EXACT query for a HEX value.</p></td>
</tr>
<tr class="row-odd"><td><p>remote_id=00:01:02</p></td>
<td><p>None</p></td>
<td><p>EXACT query for a HEX value.
No results are expected as
the search value is not
normalized to the same
format used in the database.</p></td>
</tr>
<tr class="row-even"><td><p>remote_id~=10</p></td>
<td><p>Lease02, Lease06</p></td>
<td><p>REGEX query.</p></td>
</tr>
<tr class="row-odd"><td><p>remote_id~=^”.*1</p></td>
<td><p>Lease01, Lease02,
Lease03</p></td>
<td><p>REGEX query. Only ASCII
values are expected due to
the starting quote (<code class="docutils literal notranslate">&quot;</code>) in
the search value.</p></td>
</tr>
<tr class="row-even"><td><p>remote_id~=^[^”]*2</p></td>
<td><p>Lease04, Lease05,
Lease06</p></td>
<td><p>REGEX query. Only HEX values
are expected as the starting
quote (<code class="docutils literal notranslate">&quot;</code>) is excluded
from the search value.</p></td>
</tr>
<tr class="row-odd"><td><p>remote_id=””</p></td>
<td><p>None</p></td>
<td><p>EXACT query. No results are
expected as no leases that
contain an empty remote ID
value exist in the database.
ID value in the database.</p></td>
</tr>
<tr class="row-even"><td><p>remote_id~=””</p></td>
<td><p>Lease01, Lease02,
Lease03, Lease04,
Lease05, Lease06</p></td>
<td><p>REGEX query. This query is
expected to match any
lease that contain remote ID
set to any value.</p></td>
</tr>
</tbody>
</table>
<p><strong>NOTE:</strong> Lease07 is not expected to be returned when searching for the
remote ID sub-option.</p>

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

<p>The remote_id cannot be updated.</p>
<p>remote_id cannot be written.</p></div>

#### remote_id examples

<div class="field-examples" data-field-example="field-remote-id">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?remote_id=%3Cremote_id%3E
```

Response field example:

```json
{
  "_ref": "lease/<object-reference>",
  "remote_id": "<remote_id>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-requested-options">
<span id="requested-options"></span><span id="lease-requested-options"></span><span id="lease.requested_options"></span>

<h3 id="field-requested-options"><code>requested_options</code></h3>

<p>This field contains the option request list received from the client.
For DHCPv4, it includes “Parameter Request List” data and for DHCPv6,
it includes “Option Request Option” data.</p>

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
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The requested_options cannot be updated.</p>
<p>requested_options cannot be written.</p></div>

#### requested_options examples

<div class="field-examples" data-field-example="field-requested-options">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?requested_options=%3Crequested_options%3E
```

Response field example:

```json
{
  "_ref": "lease/<object-reference>",
  "requested_options": "<requested_options>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-served-by">
<span id="served-by"></span><span id="lease-served-by"></span><span id="lease.served_by"></span>

<h3 id="field-served-by"><code>served_by</code></h3>

<p>The IP address of the server that sends an active lease
to a client.</p>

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

<p>The served_by cannot be updated.</p>
<p>served_by cannot be written.</p></div>

#### served_by examples

<div class="field-examples" data-field-example="field-served-by">

Response field example:

```json
{
  "_ref": "lease/<object-reference>",
  "served_by": "<served_by>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-server-host-name">
<span id="server-host-name"></span><span id="lease-server-host-name"></span><span id="lease.server_host_name"></span>

<h3 id="field-server-host-name"><code>server_host_name</code></h3>

<p>The host name of the Grid member or Microsoft DHCP server that
issues the lease.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The server_host_name cannot be updated.</p>
<p>server_host_name cannot be written.</p></div>

#### server_host_name examples

<div class="field-examples" data-field-example="field-server-host-name">

Response field example:

```json
{
  "_ref": "lease/<object-reference>",
  "server_host_name": "<server_host_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-starts">
<span id="starts"></span><span id="lease-starts"></span><span id="lease.starts"></span>

<h3 id="field-starts"><code>starts</code></h3>

<p>The start time of a DHCP Lease object. This field specifies
the time when the lease starts.</p>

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

<p>The starts cannot be updated.</p>
<p>starts cannot be written.</p></div>

#### starts examples

<div class="field-examples" data-field-example="field-starts">

Response field example:

```json
{
  "_ref": "lease/<object-reference>",
  "starts": "<starts>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-tsfp">
<span id="tsfp"></span><span id="lease-tsfp"></span><span id="lease.tsfp"></span>

<h3 id="field-tsfp"><code>tsfp</code></h3>

<p>The TSFP (Time Sent From Partner) value of a DHCP Lease
object. This field specifies the time that the current lease
state ends, from the point of view of a remote DHCP failover
peer. This field is for IPv4 leases only.</p>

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

<p>The tsfp cannot be updated.</p>
<p>tsfp cannot be written.</p></div>

#### tsfp examples

<div class="field-examples" data-field-example="field-tsfp">

Response field example:

```json
{
  "_ref": "lease/<object-reference>",
  "tsfp": "<tsfp>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-tstp">
<span id="tstp"></span><span id="lease-tstp"></span><span id="lease.tstp"></span>

<h3 id="field-tstp"><code>tstp</code></h3>

<p>The TSTP (Time Sent To Partner) value of a DHCP Lease
object. This field specifies the time that the current lease
state ends, from the point of view of a local DHCP failover
peer. This field is for IPv4 leases only.</p>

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

<p>The tstp cannot be updated.</p>
<p>tstp cannot be written.</p></div>

#### tstp examples

<div class="field-examples" data-field-example="field-tstp">

Response field example:

```json
{
  "_ref": "lease/<object-reference>",
  "tstp": "<tstp>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-uid">
<span id="uid"></span><span id="lease-uid"></span><span id="lease.uid"></span>

<h3 id="field-uid"><code>uid</code></h3>

<p>The UID (User ID) value of a DHCP Lease object. This field specifies
the client identifier that the DHCP client sends the Infoblox
appliance (in DHCP option 61) when it acquires the lease. Not all
DHCP clients send a UID. This field is for IPv4 leases only.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The uid cannot be updated.</p>
<p>uid cannot be written.</p></div>

#### uid examples

<div class="field-examples" data-field-example="field-uid">

Response field example:

```json
{
  "_ref": "lease/<object-reference>",
  "uid": "<uid>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-username">
<span id="username"></span><span id="lease-username"></span><span id="lease.username"></span>

<h3 id="field-username"><code>username</code></h3>

<p>The user name that the server has associated with a DHCP Lease
object.</p>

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
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The username cannot be updated.</p>
<p>username cannot be written.</p></div>

#### username examples

<div class="field-examples" data-field-example="field-username">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?username=%3Cusername%3E
```

Response field example:

```json
{
  "_ref": "lease/<object-reference>",
  "username": "<username>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-variable">
<span id="variable"></span><span id="lease-variable"></span><span id="lease.variable"></span>

<h3 id="field-variable"><code>variable</code></h3>

<p>The variable value of a DHCP Lease object. This field keeps all
variables related to the DDNS update of the DHCP lease. The variables
related to the DDNS updates of the DHCP lease. The variables can be
one of the following:</p>
<p>ddns-text: The ddns-text variable is used to record the value of the
client’s TXT identification record when the interim DDNS update style
has been used to update the DNS service for a particular lease.</p>
<p>ddns-fwd-name: When a DDNS update was successfully completed, the
ddns-fwd-name variable records the value of the name used when the
client’s A record was updated. The server may have used this name
when it updated the client’s PTR record.</p>
<p>ddns-client-fqdn: If the server is configured to use the interim DDNS
update style and is also configured to allow clients to update their
own FQDNs, the ddns-client-fqdn variable records the name that the
client used when it updated its own FQDN. This is also the name that
the server used to update the client’s PTR record.</p>
<p>ddns-rev-name: If the server successfully updates the client’s PTR
record, this variable will record the name that the DHCP server used
for the PTR record. The name to which the PTR record points will be
either the ddns-fwd-name or the ddns-client-fqdn.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The variable cannot be updated.</p>
<p>variable cannot be written.</p></div>

#### variable examples

<div class="field-examples" data-field-example="field-variable">

Response field example:

```json
{
  "_ref": "lease/<object-reference>",
  "variable": "<variable>"
}
```

</div>

</section>

## Search-only fields

Every documented legacy search-only field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`discovered_data.ap_ip_address`](#field-discovered-data-ap-ip-address) | String. | Search-only | No | No | Yes |
| [`discovered_data.ap_name`](#field-discovered-data-ap-name) | String. | Search-only | No | No | Yes |
| [`discovered_data.ap_ssid`](#field-discovered-data-ap-ssid) | String. | Search-only | No | No | Yes |
| [`discovered_data.bgp_as`](#field-discovered-data-bgp-as) | Unsigned integer. | Search-only | No | No | Yes |
| [`discovered_data.bridge_domain`](#field-discovered-data-bridge-domain) | String. | Search-only | No | No | Yes |
| [`discovered_data.cisco_ise_endpoint_profile`](#field-discovered-data-cisco-ise-endpoint-profile) | String. | Search-only | No | No | Yes |
| [`discovered_data.cisco_ise_security_group`](#field-discovered-data-cisco-ise-security-group) | String. | Search-only | No | No | Yes |
| [`discovered_data.cisco_ise_session_state`](#field-discovered-data-cisco-ise-session-state) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>AUTHENTICATED</p></li> <li><p>AUTHENTICATING</p></li> <li><p>DISCONNECTED</p></li> <li><p>POSTURED</p></li> <li><p>STARTED</p></li> </ul> </dd> </dl> | Search-only | No | No | Yes |
| [`discovered_data.cisco_ise_ssid`](#field-discovered-data-cisco-ise-ssid) | String. | Search-only | No | No | Yes |
| [`discovered_data.cmp_type`](#field-discovered-data-cmp-type) | String. | Search-only | No | No | Yes |
| [`discovered_data.device_contact`](#field-discovered-data-device-contact) | String. | Search-only | No | No | Yes |
| [`discovered_data.device_location`](#field-discovered-data-device-location) | String. | Search-only | No | No | Yes |
| [`discovered_data.device_model`](#field-discovered-data-device-model) | String. | Search-only | No | No | Yes |
| [`discovered_data.device_port_name`](#field-discovered-data-device-port-name) | String. | Search-only | No | No | Yes |
| [`discovered_data.device_port_type`](#field-discovered-data-device-port-type) | String. | Search-only | No | No | Yes |
| [`discovered_data.device_type`](#field-discovered-data-device-type) | String. | Search-only | No | No | Yes |
| [`discovered_data.device_vendor`](#field-discovered-data-device-vendor) | String. | Search-only | No | No | Yes |
| [`discovered_data.discovered_name`](#field-discovered-data-discovered-name) | String. | Search-only | No | No | Yes |
| [`discovered_data.discoverer`](#field-discovered-data-discoverer) | String. | Search-only | No | No | Yes |
| [`discovered_data.endpoint_groups`](#field-discovered-data-endpoint-groups) | String. | Search-only | No | No | Yes |
| [`discovered_data.first_discovered`](#field-discovered-data-first-discovered) | Timestamp. | Search-only | No | No | Yes |
| [`discovered_data.iprg_no`](#field-discovered-data-iprg-no) | Unsigned integer. | Search-only | No | No | Yes |
| [`discovered_data.iprg_state`](#field-discovered-data-iprg-state) | String. | Search-only | No | No | Yes |
| [`discovered_data.iprg_type`](#field-discovered-data-iprg-type) | String. | Search-only | No | No | Yes |
| [`discovered_data.last_discovered`](#field-discovered-data-last-discovered) | Timestamp. | Search-only | No | No | Yes |
| [`discovered_data.mac_address`](#field-discovered-data-mac-address) | String. | Search-only | No | No | Yes |
| [`discovered_data.mgmt_ip_address`](#field-discovered-data-mgmt-ip-address) | String. | Search-only | No | No | Yes |
| [`discovered_data.netbios_name`](#field-discovered-data-netbios-name) | String. | Search-only | No | No | Yes |
| [`discovered_data.network_component_contact`](#field-discovered-data-network-component-contact) | String. | Search-only | No | No | Yes |
| [`discovered_data.network_component_description`](#field-discovered-data-network-component-description) | String. | Search-only | No | No | Yes |
| [`discovered_data.network_component_ip`](#field-discovered-data-network-component-ip) | String. | Search-only | No | No | Yes |
| [`discovered_data.network_component_location`](#field-discovered-data-network-component-location) | String. | Search-only | No | No | Yes |
| [`discovered_data.network_component_model`](#field-discovered-data-network-component-model) | String. | Search-only | No | No | Yes |
| [`discovered_data.network_component_name`](#field-discovered-data-network-component-name) | String. | Search-only | No | No | Yes |
| [`discovered_data.network_component_port_description`](#field-discovered-data-network-component-port-description) | String. | Search-only | No | No | Yes |
| [`discovered_data.network_component_port_name`](#field-discovered-data-network-component-port-name) | String. | Search-only | No | No | Yes |
| [`discovered_data.network_component_port_number`](#field-discovered-data-network-component-port-number) | Unsigned integer. | Search-only | No | No | Yes |
| [`discovered_data.network_component_type`](#field-discovered-data-network-component-type) | String. | Search-only | No | No | Yes |
| [`discovered_data.network_component_vendor`](#field-discovered-data-network-component-vendor) | String. | Search-only | No | No | Yes |
| [`discovered_data.open_ports`](#field-discovered-data-open-ports) | String. | Search-only | No | No | Yes |
| [`discovered_data.os`](#field-discovered-data-os) | String. | Search-only | No | No | Yes |
| [`discovered_data.port_duplex`](#field-discovered-data-port-duplex) | String. | Search-only | No | No | Yes |
| [`discovered_data.port_link_status`](#field-discovered-data-port-link-status) | String. | Search-only | No | No | Yes |
| [`discovered_data.port_speed`](#field-discovered-data-port-speed) | String. | Search-only | No | No | Yes |
| [`discovered_data.port_status`](#field-discovered-data-port-status) | String. | Search-only | No | No | Yes |
| [`discovered_data.port_type`](#field-discovered-data-port-type) | String. | Search-only | No | No | Yes |
| [`discovered_data.port_vlan_description`](#field-discovered-data-port-vlan-description) | String. | Search-only | No | No | Yes |
| [`discovered_data.port_vlan_name`](#field-discovered-data-port-vlan-name) | String. | Search-only | No | No | Yes |
| [`discovered_data.port_vlan_number`](#field-discovered-data-port-vlan-number) | Unsigned integer. | Search-only | No | No | Yes |
| [`discovered_data.task_name`](#field-discovered-data-task-name) | String. | Search-only | No | No | Yes |
| [`discovered_data.tenant`](#field-discovered-data-tenant) | String. | Search-only | No | No | Yes |
| [`discovered_data.v_adapter`](#field-discovered-data-v-adapter) | String. | Search-only | No | No | Yes |
| [`discovered_data.v_cluster`](#field-discovered-data-v-cluster) | String. | Search-only | No | No | Yes |
| [`discovered_data.v_datacenter`](#field-discovered-data-v-datacenter) | String. | Search-only | No | No | Yes |
| [`discovered_data.v_entity_name`](#field-discovered-data-v-entity-name) | String. | Search-only | No | No | Yes |
| [`discovered_data.v_entity_type`](#field-discovered-data-v-entity-type) | String. | Search-only | No | No | Yes |
| [`discovered_data.v_host`](#field-discovered-data-v-host) | String. | Search-only | No | No | Yes |
| [`discovered_data.v_switch`](#field-discovered-data-v-switch) | String. | Search-only | No | No | Yes |
| [`discovered_data.vlan_port_group`](#field-discovered-data-vlan-port-group) | String. | Search-only | No | No | Yes |
| [`discovered_data.vmhost_ip_address`](#field-discovered-data-vmhost-ip-address) | String. | Search-only | No | No | Yes |
| [`discovered_data.vmhost_mac_address`](#field-discovered-data-vmhost-mac-address) | String. | Search-only | No | No | Yes |
| [`discovered_data.vmhost_name`](#field-discovered-data-vmhost-name) | String. | Search-only | No | No | Yes |
| [`discovered_data.vmhost_nic_names`](#field-discovered-data-vmhost-nic-names) | String. | Search-only | No | No | Yes |
| [`discovered_data.vmhost_subnet_cidr`](#field-discovered-data-vmhost-subnet-cidr) | Unsigned integer. | Search-only | No | No | Yes |
| [`discovered_data.vmi_id`](#field-discovered-data-vmi-id) | String. | Search-only | No | No | Yes |
| [`discovered_data.vmi_ip_type`](#field-discovered-data-vmi-ip-type) | String. | Search-only | No | No | Yes |
| [`discovered_data.vmi_is_public_address`](#field-discovered-data-vmi-is-public-address) | Bool. | Search-only | No | No | Yes |
| [`discovered_data.vmi_name`](#field-discovered-data-vmi-name) | String. | Search-only | No | No | Yes |
| [`discovered_data.vmi_private_address`](#field-discovered-data-vmi-private-address) | String. | Search-only | No | No | Yes |
| [`discovered_data.vmi_tenant_id`](#field-discovered-data-vmi-tenant-id) | String. | Search-only | No | No | Yes |
| [`discovered_data.vport_conf_mode`](#field-discovered-data-vport-conf-mode) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>Full-duplex</p></li> <li><p>Half-duplex</p></li> <li><p>Unknown</p></li> </ul> </dd> </dl> | Search-only | No | No | Yes |
| [`discovered_data.vport_conf_speed`](#field-discovered-data-vport-conf-speed) | Unsigned integer. | Search-only | No | No | Yes |
| [`discovered_data.vport_link_status`](#field-discovered-data-vport-link-status) | String. | Search-only | No | No | Yes |
| [`discovered_data.vport_mac_address`](#field-discovered-data-vport-mac-address) | String. | Search-only | No | No | Yes |
| [`discovered_data.vport_mode`](#field-discovered-data-vport-mode) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>Full-duplex</p></li> <li><p>Half-duplex</p></li> <li><p>Unknown</p></li> </ul> </dd> </dl> | Search-only | No | No | Yes |
| [`discovered_data.vport_name`](#field-discovered-data-vport-name) | String. | Search-only | No | No | Yes |
| [`discovered_data.vport_speed`](#field-discovered-data-vport-speed) | Unsigned integer. | Search-only | No | No | Yes |
| [`discovered_data.vrf_description`](#field-discovered-data-vrf-description) | String. | Search-only | No | No | Yes |
| [`discovered_data.vrf_name`](#field-discovered-data-vrf-name) | String. | Search-only | No | No | Yes |
| [`discovered_data.vrf_rd`](#field-discovered-data-vrf-rd) | String. | Search-only | No | No | Yes |
| [`discovered_data.vswitch_available_ports_count`](#field-discovered-data-vswitch-available-ports-count) | Unsigned integer. | Search-only | No | No | Yes |
| [`discovered_data.vswitch_id`](#field-discovered-data-vswitch-id) | String. | Search-only | No | No | Yes |
| [`discovered_data.vswitch_ipv6_enabled`](#field-discovered-data-vswitch-ipv6-enabled) | Bool. | Search-only | No | No | Yes |
| [`discovered_data.vswitch_name`](#field-discovered-data-vswitch-name) | String. | Search-only | No | No | Yes |
| [`discovered_data.vswitch_segment_id`](#field-discovered-data-vswitch-segment-id) | String. | Search-only | No | No | Yes |
| [`discovered_data.vswitch_segment_name`](#field-discovered-data-vswitch-segment-name) | String. | Search-only | No | No | Yes |
| [`discovered_data.vswitch_segment_port_group`](#field-discovered-data-vswitch-segment-port-group) | String. | Search-only | No | No | Yes |
| [`discovered_data.vswitch_segment_type`](#field-discovered-data-vswitch-segment-type) | String. | Search-only | No | No | Yes |
| [`discovered_data.vswitch_tep_dhcp_server`](#field-discovered-data-vswitch-tep-dhcp-server) | String. | Search-only | No | No | Yes |
| [`discovered_data.vswitch_tep_ip`](#field-discovered-data-vswitch-tep-ip) | String. | Search-only | No | No | Yes |
| [`discovered_data.vswitch_tep_multicast`](#field-discovered-data-vswitch-tep-multicast) | String. | Search-only | No | No | Yes |
| [`discovered_data.vswitch_tep_port_group`](#field-discovered-data-vswitch-tep-port-group) | String. | Search-only | No | No | Yes |
| [`discovered_data.vswitch_tep_type`](#field-discovered-data-vswitch-tep-type) | String. | Search-only | No | No | Yes |
| [`discovered_data.vswitch_tep_vlan`](#field-discovered-data-vswitch-tep-vlan) | String. | Search-only | No | No | Yes |
| [`discovered_data.vswitch_type`](#field-discovered-data-vswitch-type) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>Distributed</p></li> <li><p>Standard</p></li> <li><p>Unknown</p></li> </ul> </dd> </dl> | Search-only | No | No | Yes |

<section class="field-detail" aria-labelledby="field-discovered-data-ap-ip-address">
<span id="discovered-data-ap-ip-address"></span><span id="lease-discovered-data-ap-ip-address"></span><span id="lease.discovered_data.ap_ip_address"></span>

<h3 id="field-discovered-data-ap-ip-address"><code>discovered_data.ap_ip_address</code></h3>

<p>Discovered IP address of Wireless Access Point.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.ap_ip_address is a search-only field.</p></div>

#### discovered_data.ap_ip_address examples

<div class="field-examples" data-field-example="field-discovered-data-ap-ip-address">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.ap_ip_address=%3Cdiscovered_data.ap_ip_address%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-ap-name">
<span id="discovered-data-ap-name"></span><span id="lease-discovered-data-ap-name"></span><span id="lease.discovered_data.ap_name"></span>

<h3 id="field-discovered-data-ap-name"><code>discovered_data.ap_name</code></h3>

<p>Discovered name of Wireless Access Point.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.ap_name is a search-only field.</p></div>

#### discovered_data.ap_name examples

<div class="field-examples" data-field-example="field-discovered-data-ap-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.ap_name=%3Cdiscovered_data.ap_name%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-ap-ssid">
<span id="discovered-data-ap-ssid"></span><span id="lease-discovered-data-ap-ssid"></span><span id="lease.discovered_data.ap_ssid"></span>

<h3 id="field-discovered-data-ap-ssid"><code>discovered_data.ap_ssid</code></h3>

<p>Service set identifier (SSID) associated with Wireless Access Point.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.ap_ssid is a search-only field.</p></div>

#### discovered_data.ap_ssid examples

<div class="field-examples" data-field-example="field-discovered-data-ap-ssid">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.ap_ssid=%3Cdiscovered_data.ap_ssid%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-bgp-as">
<span id="discovered-data-bgp-as"></span><span id="lease-discovered-data-bgp-as"></span><span id="lease.discovered_data.bgp_as"></span>

<h3 id="field-discovered-data-bgp-as"><code>discovered_data.bgp_as</code></h3>

<p>The BGP autonomous system number.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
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

<p>discovered_data.bgp_as is a search-only field.</p></div>

#### discovered_data.bgp_as examples

<div class="field-examples" data-field-example="field-discovered-data-bgp-as">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.bgp_as=%3Cdiscovered_data.bgp_as%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-bridge-domain">
<span id="discovered-data-bridge-domain"></span><span id="lease-discovered-data-bridge-domain"></span><span id="lease.discovered_data.bridge_domain"></span>

<h3 id="field-discovered-data-bridge-domain"><code>discovered_data.bridge_domain</code></h3>

<p>Discovered bridge domain.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.bridge_domain is a search-only field.</p></div>

#### discovered_data.bridge_domain examples

<div class="field-examples" data-field-example="field-discovered-data-bridge-domain">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.bridge_domain=%3Cdiscovered_data.bridge_domain%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-cisco-ise-endpoint-profile">
<span id="discovered-data-cisco-ise-endpoint-profile"></span><span id="lease-discovered-data-cisco-ise-endpoint-profile"></span><span id="lease.discovered_data.cisco_ise_endpoint_profile"></span>

<h3 id="field-discovered-data-cisco-ise-endpoint-profile"><code>discovered_data.cisco_ise_endpoint_profile</code></h3>

<p>The Cisco ISE Endpoint Profile.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.cisco_ise_endpoint_profile is a search-only field.</p></div>

#### discovered_data.cisco_ise_endpoint_profile examples

<div class="field-examples" data-field-example="field-discovered-data-cisco-ise-endpoint-profile">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.cisco_ise_endpoint_profile=%3Cdiscovered_data.cisco_ise_endpoint_profile%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-cisco-ise-security-group">
<span id="discovered-data-cisco-ise-security-group"></span><span id="lease-discovered-data-cisco-ise-security-group"></span><span id="lease.discovered_data.cisco_ise_security_group"></span>

<h3 id="field-discovered-data-cisco-ise-security-group"><code>discovered_data.cisco_ise_security_group</code></h3>

<p>The Cisco ISE security group name.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.cisco_ise_security_group is a search-only field.</p></div>

#### discovered_data.cisco_ise_security_group examples

<div class="field-examples" data-field-example="field-discovered-data-cisco-ise-security-group">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.cisco_ise_security_group=%3Cdiscovered_data.cisco_ise_security_group%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-cisco-ise-session-state">
<span id="discovered-data-cisco-ise-session-state"></span><span id="lease-discovered-data-cisco-ise-session-state"></span><span id="lease.discovered_data.cisco_ise_session_state"></span>

<h3 id="field-discovered-data-cisco-ise-session-state"><code>discovered_data.cisco_ise_session_state</code></h3>

<p>The Cisco ISE session state.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>AUTHENTICATED</p></li> <li><p>AUTHENTICATING</p></li> <li><p>DISCONNECTED</p></li> <li><p>POSTURED</p></li> <li><p>STARTED</p></li> </ul> </dd> </dl> |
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

<p>discovered_data.cisco_ise_session_state is a search-only field.</p></div>

#### discovered_data.cisco_ise_session_state examples

<div class="field-examples" data-field-example="field-discovered-data-cisco-ise-session-state">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.cisco_ise_session_state=%3Cdiscovered_data.cisco_ise_session_state%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-cisco-ise-ssid">
<span id="discovered-data-cisco-ise-ssid"></span><span id="lease-discovered-data-cisco-ise-ssid"></span><span id="lease.discovered_data.cisco_ise_ssid"></span>

<h3 id="field-discovered-data-cisco-ise-ssid"><code>discovered_data.cisco_ise_ssid</code></h3>

<p>The Cisco ISE SSID.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.cisco_ise_ssid is a search-only field.</p></div>

#### discovered_data.cisco_ise_ssid examples

<div class="field-examples" data-field-example="field-discovered-data-cisco-ise-ssid">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.cisco_ise_ssid=%3Cdiscovered_data.cisco_ise_ssid%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-cmp-type">
<span id="discovered-data-cmp-type"></span><span id="lease-discovered-data-cmp-type"></span><span id="lease.discovered_data.cmp_type"></span>

<h3 id="field-discovered-data-cmp-type"><code>discovered_data.cmp_type</code></h3>

<dl>
<dt>If the IP is coming from a Cloud environment, the Cloud Management</dt><dd><p>Platform type.</p>
</dd>
</dl>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.cmp_type is a search-only field.</p></div>

#### discovered_data.cmp_type examples

<div class="field-examples" data-field-example="field-discovered-data-cmp-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.cmp_type=%3Cdiscovered_data.cmp_type%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-device-contact">
<span id="discovered-data-device-contact"></span><span id="lease-discovered-data-device-contact"></span><span id="lease.discovered_data.device_contact"></span>

<h3 id="field-discovered-data-device-contact"><code>discovered_data.device_contact</code></h3>

<p>Contact information from device on which the IP address was discovered.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.device_contact is a search-only field.</p></div>

#### discovered_data.device_contact examples

<div class="field-examples" data-field-example="field-discovered-data-device-contact">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.device_contact=%3Cdiscovered_data.device_contact%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-device-location">
<span id="discovered-data-device-location"></span><span id="lease-discovered-data-device-location"></span><span id="lease.discovered_data.device_location"></span>

<h3 id="field-discovered-data-device-location"><code>discovered_data.device_location</code></h3>

<p>Location of device on which the IP address was discovered.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.device_location is a search-only field.</p></div>

#### discovered_data.device_location examples

<div class="field-examples" data-field-example="field-discovered-data-device-location">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.device_location=%3Cdiscovered_data.device_location%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-device-model">
<span id="discovered-data-device-model"></span><span id="lease-discovered-data-device-model"></span><span id="lease.discovered_data.device_model"></span>

<h3 id="field-discovered-data-device-model"><code>discovered_data.device_model</code></h3>

<p>The model name of the end device in the vendor terminology.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.device_model is a search-only field.</p></div>

#### discovered_data.device_model examples

<div class="field-examples" data-field-example="field-discovered-data-device-model">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.device_model=%3Cdiscovered_data.device_model%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-device-port-name">
<span id="discovered-data-device-port-name"></span><span id="lease-discovered-data-device-port-name"></span><span id="lease.discovered_data.device_port_name"></span>

<h3 id="field-discovered-data-device-port-name"><code>discovered_data.device_port_name</code></h3>

<p>The system name of the interface associated with the discovered IP
address.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.device_port_name is a search-only field.</p></div>

#### discovered_data.device_port_name examples

<div class="field-examples" data-field-example="field-discovered-data-device-port-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.device_port_name=%3Cdiscovered_data.device_port_name%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-device-port-type">
<span id="discovered-data-device-port-type"></span><span id="lease-discovered-data-device-port-type"></span><span id="lease.discovered_data.device_port_type"></span>

<h3 id="field-discovered-data-device-port-type"><code>discovered_data.device_port_type</code></h3>

<p>The hardware type of the interface associated with the discovered IP
address.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.device_port_type is a search-only field.</p></div>

#### discovered_data.device_port_type examples

<div class="field-examples" data-field-example="field-discovered-data-device-port-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.device_port_type=%3Cdiscovered_data.device_port_type%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-device-type">
<span id="discovered-data-device-type"></span><span id="lease-discovered-data-device-type"></span><span id="lease.discovered_data.device_type"></span>

<h3 id="field-discovered-data-device-type"><code>discovered_data.device_type</code></h3>

<p>The type of end host in vendor terminology.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.device_type is a search-only field.</p></div>

#### discovered_data.device_type examples

<div class="field-examples" data-field-example="field-discovered-data-device-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.device_type=%3Cdiscovered_data.device_type%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-device-vendor">
<span id="discovered-data-device-vendor"></span><span id="lease-discovered-data-device-vendor"></span><span id="lease.discovered_data.device_vendor"></span>

<h3 id="field-discovered-data-device-vendor"><code>discovered_data.device_vendor</code></h3>

<p>The vendor name of the end host.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.device_vendor is a search-only field.</p></div>

#### discovered_data.device_vendor examples

<div class="field-examples" data-field-example="field-discovered-data-device-vendor">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.device_vendor=%3Cdiscovered_data.device_vendor%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-discovered-name">
<span id="discovered-data-discovered-name"></span><span id="lease-discovered-data-discovered-name"></span><span id="lease.discovered_data.discovered_name"></span>

<h3 id="field-discovered-data-discovered-name"><code>discovered_data.discovered_name</code></h3>

<p>The name of the network device associated with the discovered IP address.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.discovered_name is a search-only field.</p></div>

#### discovered_data.discovered_name examples

<div class="field-examples" data-field-example="field-discovered-data-discovered-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.discovered_name=%3Cdiscovered_data.discovered_name%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-discoverer">
<span id="discovered-data-discoverer"></span><span id="lease-discovered-data-discoverer"></span><span id="lease.discovered_data.discoverer"></span>

<h3 id="field-discovered-data-discoverer"><code>discovered_data.discoverer</code></h3>

<p>Specifies whether the IP address was discovered by a NetMRI or NIOS
discovery process.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.discoverer is a search-only field.</p></div>

#### discovered_data.discoverer examples

<div class="field-examples" data-field-example="field-discovered-data-discoverer">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.discoverer=%3Cdiscovered_data.discoverer%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-endpoint-groups">
<span id="discovered-data-endpoint-groups"></span><span id="lease-discovered-data-endpoint-groups"></span><span id="lease.discovered_data.endpoint_groups"></span>

<h3 id="field-discovered-data-endpoint-groups"><code>discovered_data.endpoint_groups</code></h3>

<p>A comma-separated list of discovered endpoint groups.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.endpoint_groups is a search-only field.</p></div>

#### discovered_data.endpoint_groups examples

<div class="field-examples" data-field-example="field-discovered-data-endpoint-groups">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.endpoint_groups=%3Cdiscovered_data.endpoint_groups%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-first-discovered">
<span id="discovered-data-first-discovered"></span><span id="lease-discovered-data-first-discovered"></span><span id="lease.discovered_data.first_discovered"></span>

<h3 id="field-discovered-data-first-discovered"><code>discovered_data.first_discovered</code></h3>

<p>The date and time the IP address was first discovered in <a href="/reference/glossary/#glossary-epoch">Epoch seconds</a>
format.</p>

| Attribute | Value |
|---|---|
| Type | Timestamp. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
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

<p>discovered_data.first_discovered is a search-only field.</p></div>

#### discovered_data.first_discovered examples

<div class="field-examples" data-field-example="field-discovered-data-first-discovered">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.first_discovered=%3Cdiscovered_data.first_discovered%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-iprg-no">
<span id="discovered-data-iprg-no"></span><span id="lease-discovered-data-iprg-no"></span><span id="lease.discovered_data.iprg_no"></span>

<h3 id="field-discovered-data-iprg-no"><code>discovered_data.iprg_no</code></h3>

<p>The port redundant group number.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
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

<p>discovered_data.iprg_no is a search-only field.</p></div>

#### discovered_data.iprg_no examples

<div class="field-examples" data-field-example="field-discovered-data-iprg-no">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.iprg_no=%3Cdiscovered_data.iprg_no%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-iprg-state">
<span id="discovered-data-iprg-state"></span><span id="lease-discovered-data-iprg-state"></span><span id="lease.discovered_data.iprg_state"></span>

<h3 id="field-discovered-data-iprg-state"><code>discovered_data.iprg_state</code></h3>

<p>The status for the IP address within port redundant group.</p>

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

<p>discovered_data.iprg_state is a search-only field.</p></div>

#### discovered_data.iprg_state examples

<div class="field-examples" data-field-example="field-discovered-data-iprg-state">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.iprg_state=%3Cdiscovered_data.iprg_state%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-iprg-type">
<span id="discovered-data-iprg-type"></span><span id="lease-discovered-data-iprg-type"></span><span id="lease.discovered_data.iprg_type"></span>

<h3 id="field-discovered-data-iprg-type"><code>discovered_data.iprg_type</code></h3>

<p>The port redundant group type.</p>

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

<p>discovered_data.iprg_type is a search-only field.</p></div>

#### discovered_data.iprg_type examples

<div class="field-examples" data-field-example="field-discovered-data-iprg-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.iprg_type=%3Cdiscovered_data.iprg_type%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-last-discovered">
<span id="discovered-data-last-discovered"></span><span id="lease-discovered-data-last-discovered"></span><span id="lease.discovered_data.last_discovered"></span>

<h3 id="field-discovered-data-last-discovered"><code>discovered_data.last_discovered</code></h3>

<p>The date and time the IP address was last discovered in <a href="/reference/glossary/#glossary-epoch">Epoch seconds</a>
format.</p>

| Attribute | Value |
|---|---|
| Type | Timestamp. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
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

<p>discovered_data.last_discovered is a search-only field.</p></div>

#### discovered_data.last_discovered examples

<div class="field-examples" data-field-example="field-discovered-data-last-discovered">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.last_discovered=%3Cdiscovered_data.last_discovered%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-mac-address">
<span id="discovered-data-mac-address"></span><span id="lease-discovered-data-mac-address"></span><span id="lease.discovered_data.mac_address"></span>

<h3 id="field-discovered-data-mac-address"><code>discovered_data.mac_address</code></h3>

<p>The discovered MAC address for the host. This is the unique identifier of a
network device. The discovery acquires the MAC address for hosts that are
located on the same network as the Grid member that is running the
discovery. This can also be the MAC address of a virtual entity on a specified
vSphere server.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.mac_address is a search-only field.</p></div>

#### discovered_data.mac_address examples

<div class="field-examples" data-field-example="field-discovered-data-mac-address">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.mac_address=%3Cdiscovered_data.mac_address%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-mgmt-ip-address">
<span id="discovered-data-mgmt-ip-address"></span><span id="lease-discovered-data-mgmt-ip-address"></span><span id="lease.discovered_data.mgmt_ip_address"></span>

<h3 id="field-discovered-data-mgmt-ip-address"><code>discovered_data.mgmt_ip_address</code></h3>

<p>The management IP address of the end host that has more than one IP.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.mgmt_ip_address is a search-only field.</p></div>

#### discovered_data.mgmt_ip_address examples

<div class="field-examples" data-field-example="field-discovered-data-mgmt-ip-address">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.mgmt_ip_address=%3Cdiscovered_data.mgmt_ip_address%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-netbios-name">
<span id="discovered-data-netbios-name"></span><span id="lease-discovered-data-netbios-name"></span><span id="lease.discovered_data.netbios_name"></span>

<h3 id="field-discovered-data-netbios-name"><code>discovered_data.netbios_name</code></h3>

<p>The name returned in the NetBIOS reply or the name you manually register for the
discovered host.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.netbios_name is a search-only field.</p></div>

#### discovered_data.netbios_name examples

<div class="field-examples" data-field-example="field-discovered-data-netbios-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.netbios_name=%3Cdiscovered_data.netbios_name%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-network-component-contact">
<span id="discovered-data-network-component-contact"></span><span id="lease-discovered-data-network-component-contact"></span><span id="lease.discovered_data.network_component_contact"></span>

<h3 id="field-discovered-data-network-component-contact"><code>discovered_data.network_component_contact</code></h3>

<p>Contact information from network component on which
the IP address was discovered.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.network_component_contact is a search-only field.</p></div>

#### discovered_data.network_component_contact examples

<div class="field-examples" data-field-example="field-discovered-data-network-component-contact">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.network_component_contact=%3Cdiscovered_data.network_component_contact%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-network-component-description">
<span id="discovered-data-network-component-description"></span><span id="lease-discovered-data-network-component-description"></span><span id="lease.discovered_data.network_component_description"></span>

<h3 id="field-discovered-data-network-component-description"><code>discovered_data.network_component_description</code></h3>

<p>A textual description of the switch that is connected to the end device.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.network_component_description is a search-only field.</p></div>

#### discovered_data.network_component_description examples

<div class="field-examples" data-field-example="field-discovered-data-network-component-description">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.network_component_description=%3Cdiscovered_data.network_component_description%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-network-component-ip">
<span id="discovered-data-network-component-ip"></span><span id="lease-discovered-data-network-component-ip"></span><span id="lease.discovered_data.network_component_ip"></span>

<h3 id="field-discovered-data-network-component-ip"><code>discovered_data.network_component_ip</code></h3>

<p>The <a href="/reference/glossary/#glossary-ipv4addr">IPv4 Address</a> or <a href="/reference/glossary/#glossary-ipv6addr">IPv6 Address</a> of the switch that is connected
to the end device.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.network_component_ip is a search-only field.</p></div>

#### discovered_data.network_component_ip examples

<div class="field-examples" data-field-example="field-discovered-data-network-component-ip">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.network_component_ip=%3Cdiscovered_data.network_component_ip%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-network-component-location">
<span id="discovered-data-network-component-location"></span><span id="lease-discovered-data-network-component-location"></span><span id="lease.discovered_data.network_component_location"></span>

<h3 id="field-discovered-data-network-component-location"><code>discovered_data.network_component_location</code></h3>

<p>Location of network component on which the IP address was discovered.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.network_component_location is a search-only field.</p></div>

#### discovered_data.network_component_location examples

<div class="field-examples" data-field-example="field-discovered-data-network-component-location">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.network_component_location=%3Cdiscovered_data.network_component_location%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-network-component-model">
<span id="discovered-data-network-component-model"></span><span id="lease-discovered-data-network-component-model"></span><span id="lease.discovered_data.network_component_model"></span>

<h3 id="field-discovered-data-network-component-model"><code>discovered_data.network_component_model</code></h3>

<p>Model name of the switch port connected to the end device in the
vendor terminology.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.network_component_model is a search-only field.</p></div>

#### discovered_data.network_component_model examples

<div class="field-examples" data-field-example="field-discovered-data-network-component-model">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.network_component_model=%3Cdiscovered_data.network_component_model%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-network-component-name">
<span id="discovered-data-network-component-name"></span><span id="lease-discovered-data-network-component-name"></span><span id="lease.discovered_data.network_component_name"></span>

<h3 id="field-discovered-data-network-component-name"><code>discovered_data.network_component_name</code></h3>

<p>If a reverse lookup was successful for the IP address associated with this
switch, the host name is displayed here.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.network_component_name is a search-only field.</p></div>

#### discovered_data.network_component_name examples

<div class="field-examples" data-field-example="field-discovered-data-network-component-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.network_component_name=%3Cdiscovered_data.network_component_name%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-network-component-port-description">
<span id="discovered-data-network-component-port-description"></span><span id="lease-discovered-data-network-component-port-description"></span><span id="lease.discovered_data.network_component_port_description"></span>

<h3 id="field-discovered-data-network-component-port-description"><code>discovered_data.network_component_port_description</code></h3>

<p>A textual description of the switch port that is connected to the end device.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.network_component_port_description is a search-only field.</p></div>

#### discovered_data.network_component_port_description examples

<div class="field-examples" data-field-example="field-discovered-data-network-component-port-description">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.network_component_port_description=%3Cdiscovered_data.network_component_port_description%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-network-component-port-name">
<span id="discovered-data-network-component-port-name"></span><span id="lease-discovered-data-network-component-port-name"></span><span id="lease.discovered_data.network_component_port_name"></span>

<h3 id="field-discovered-data-network-component-port-name"><code>discovered_data.network_component_port_name</code></h3>

<p>The name of the switch port connected to the end device.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.network_component_port_name is a search-only field.</p></div>

#### discovered_data.network_component_port_name examples

<div class="field-examples" data-field-example="field-discovered-data-network-component-port-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.network_component_port_name=%3Cdiscovered_data.network_component_port_name%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-network-component-port-number">
<span id="discovered-data-network-component-port-number"></span><span id="lease-discovered-data-network-component-port-number"></span><span id="lease.discovered_data.network_component_port_number"></span>

<h3 id="field-discovered-data-network-component-port-number"><code>discovered_data.network_component_port_number</code></h3>

<p>The number of the switch port connected to the end device.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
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

<p>discovered_data.network_component_port_number is a search-only field.</p></div>

#### discovered_data.network_component_port_number examples

<div class="field-examples" data-field-example="field-discovered-data-network-component-port-number">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.network_component_port_number=%3Cdiscovered_data.network_component_port_number%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-network-component-type">
<span id="discovered-data-network-component-type"></span><span id="lease-discovered-data-network-component-type"></span><span id="lease.discovered_data.network_component_type"></span>

<h3 id="field-discovered-data-network-component-type"><code>discovered_data.network_component_type</code></h3>

<p>Identifies the switch that is connected to the end device.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.network_component_type is a search-only field.</p></div>

#### discovered_data.network_component_type examples

<div class="field-examples" data-field-example="field-discovered-data-network-component-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.network_component_type=%3Cdiscovered_data.network_component_type%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-network-component-vendor">
<span id="discovered-data-network-component-vendor"></span><span id="lease-discovered-data-network-component-vendor"></span><span id="lease.discovered_data.network_component_vendor"></span>

<h3 id="field-discovered-data-network-component-vendor"><code>discovered_data.network_component_vendor</code></h3>

<p>The vendor name of the switch port connected to the end host.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.network_component_vendor is a search-only field.</p></div>

#### discovered_data.network_component_vendor examples

<div class="field-examples" data-field-example="field-discovered-data-network-component-vendor">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.network_component_vendor=%3Cdiscovered_data.network_component_vendor%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-open-ports">
<span id="discovered-data-open-ports"></span><span id="lease-discovered-data-open-ports"></span><span id="lease.discovered_data.open_ports"></span>

<h3 id="field-discovered-data-open-ports"><code>discovered_data.open_ports</code></h3>

<p>The list of opened ports on the IP address, represented as:
“TCP: 21,22,23 UDP: 137,139”. Limited to max total 1000 ports.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.open_ports is a search-only field.</p></div>

#### discovered_data.open_ports examples

<div class="field-examples" data-field-example="field-discovered-data-open-ports">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.open_ports=%3Cdiscovered_data.open_ports%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-os">
<span id="discovered-data-os"></span><span id="lease-discovered-data-os"></span><span id="lease.discovered_data.os"></span>

<h3 id="field-discovered-data-os"><code>discovered_data.os</code></h3>

<p>The operating system of the detected host or virtual entity. The OS can be one
of the following:</p>
<blockquote><ul>
<li><p>Microsoft for all discovered hosts that have a non-null value in the MAC
addresses using the NetBIOS discovery method.</p></li>
<li><p>A value that a TCP discovery returns.</p></li>
<li><p>The OS of a virtual entity on a vSphere server.</p></li>
</ul>
</blockquote>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.os is a search-only field.</p></div>

#### discovered_data.os examples

<div class="field-examples" data-field-example="field-discovered-data-os">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.os=%3Cdiscovered_data.os%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-port-duplex">
<span id="discovered-data-port-duplex"></span><span id="lease-discovered-data-port-duplex"></span><span id="lease.discovered_data.port_duplex"></span>

<h3 id="field-discovered-data-port-duplex"><code>discovered_data.port_duplex</code></h3>

<p>The negotiated or operational duplex setting of the switch port connected to
the end device.</p>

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

<p>discovered_data.port_duplex is a search-only field.</p></div>

#### discovered_data.port_duplex examples

<div class="field-examples" data-field-example="field-discovered-data-port-duplex">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.port_duplex=%3Cdiscovered_data.port_duplex%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-port-link-status">
<span id="discovered-data-port-link-status"></span><span id="lease-discovered-data-port-link-status"></span><span id="lease.discovered_data.port_link_status"></span>

<h3 id="field-discovered-data-port-link-status"><code>discovered_data.port_link_status</code></h3>

<p>The link status of the switch port connected to the end device. Indicates
whether it is connected.</p>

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

<p>discovered_data.port_link_status is a search-only field.</p></div>

#### discovered_data.port_link_status examples

<div class="field-examples" data-field-example="field-discovered-data-port-link-status">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.port_link_status=%3Cdiscovered_data.port_link_status%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-port-speed">
<span id="discovered-data-port-speed"></span><span id="lease-discovered-data-port-speed"></span><span id="lease.discovered_data.port_speed"></span>

<h3 id="field-discovered-data-port-speed"><code>discovered_data.port_speed</code></h3>

<p>The interface speed, in Mbps, of the switch port.</p>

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

<p>discovered_data.port_speed is a search-only field.</p></div>

#### discovered_data.port_speed examples

<div class="field-examples" data-field-example="field-discovered-data-port-speed">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.port_speed=%3Cdiscovered_data.port_speed%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-port-status">
<span id="discovered-data-port-status"></span><span id="lease-discovered-data-port-status"></span><span id="lease.discovered_data.port_status"></span>

<h3 id="field-discovered-data-port-status"><code>discovered_data.port_status</code></h3>

<p>The operational status of the switch port. Indicates whether the port is up or
down.</p>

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

<p>discovered_data.port_status is a search-only field.</p></div>

#### discovered_data.port_status examples

<div class="field-examples" data-field-example="field-discovered-data-port-status">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.port_status=%3Cdiscovered_data.port_status%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-port-type">
<span id="discovered-data-port-type"></span><span id="lease-discovered-data-port-type"></span><span id="lease.discovered_data.port_type"></span>

<h3 id="field-discovered-data-port-type"><code>discovered_data.port_type</code></h3>

<p>The type of switch port.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.port_type is a search-only field.</p></div>

#### discovered_data.port_type examples

<div class="field-examples" data-field-example="field-discovered-data-port-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.port_type=%3Cdiscovered_data.port_type%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-port-vlan-description">
<span id="discovered-data-port-vlan-description"></span><span id="lease-discovered-data-port-vlan-description"></span><span id="lease.discovered_data.port_vlan_description"></span>

<h3 id="field-discovered-data-port-vlan-description"><code>discovered_data.port_vlan_description</code></h3>

<p>The description of the VLAN of the switch port that is connected to the
end device.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.port_vlan_description is a search-only field.</p></div>

#### discovered_data.port_vlan_description examples

<div class="field-examples" data-field-example="field-discovered-data-port-vlan-description">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.port_vlan_description=%3Cdiscovered_data.port_vlan_description%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-port-vlan-name">
<span id="discovered-data-port-vlan-name"></span><span id="lease-discovered-data-port-vlan-name"></span><span id="lease.discovered_data.port_vlan_name"></span>

<h3 id="field-discovered-data-port-vlan-name"><code>discovered_data.port_vlan_name</code></h3>

<p>The name of the VLAN of the switch port.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.port_vlan_name is a search-only field.</p></div>

#### discovered_data.port_vlan_name examples

<div class="field-examples" data-field-example="field-discovered-data-port-vlan-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.port_vlan_name=%3Cdiscovered_data.port_vlan_name%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-port-vlan-number">
<span id="discovered-data-port-vlan-number"></span><span id="lease-discovered-data-port-vlan-number"></span><span id="lease.discovered_data.port_vlan_number"></span>

<h3 id="field-discovered-data-port-vlan-number"><code>discovered_data.port_vlan_number</code></h3>

<p>The ID of the VLAN of the switch port.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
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

<p>discovered_data.port_vlan_number is a search-only field.</p></div>

#### discovered_data.port_vlan_number examples

<div class="field-examples" data-field-example="field-discovered-data-port-vlan-number">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.port_vlan_number=%3Cdiscovered_data.port_vlan_number%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-task-name">
<span id="discovered-data-task-name"></span><span id="lease-discovered-data-task-name"></span><span id="lease.discovered_data.task_name"></span>

<h3 id="field-discovered-data-task-name"><code>discovered_data.task_name</code></h3>

<p>The name of the discovery task.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.task_name is a search-only field.</p></div>

#### discovered_data.task_name examples

<div class="field-examples" data-field-example="field-discovered-data-task-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.task_name=%3Cdiscovered_data.task_name%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-tenant">
<span id="discovered-data-tenant"></span><span id="lease-discovered-data-tenant"></span><span id="lease.discovered_data.tenant"></span>

<h3 id="field-discovered-data-tenant"><code>discovered_data.tenant</code></h3>

<p>Discovered tenant.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.tenant is a search-only field.</p></div>

#### discovered_data.tenant examples

<div class="field-examples" data-field-example="field-discovered-data-tenant">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.tenant=%3Cdiscovered_data.tenant%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-v-adapter">
<span id="discovered-data-v-adapter"></span><span id="lease-discovered-data-v-adapter"></span><span id="lease.discovered_data.v_adapter"></span>

<h3 id="field-discovered-data-v-adapter"><code>discovered_data.v_adapter</code></h3>

<p>The name of the physical network adapter through which the virtual entity is
connected to the appliance.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.v_adapter is a search-only field.</p></div>

#### discovered_data.v_adapter examples

<div class="field-examples" data-field-example="field-discovered-data-v-adapter">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.v_adapter=%3Cdiscovered_data.v_adapter%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-v-cluster">
<span id="discovered-data-v-cluster"></span><span id="lease-discovered-data-v-cluster"></span><span id="lease.discovered_data.v_cluster"></span>

<h3 id="field-discovered-data-v-cluster"><code>discovered_data.v_cluster</code></h3>

<p>The name of the VMware cluster to which the virtual entity belongs.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.v_cluster is a search-only field.</p></div>

#### discovered_data.v_cluster examples

<div class="field-examples" data-field-example="field-discovered-data-v-cluster">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.v_cluster=%3Cdiscovered_data.v_cluster%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-v-datacenter">
<span id="discovered-data-v-datacenter"></span><span id="lease-discovered-data-v-datacenter"></span><span id="lease.discovered_data.v_datacenter"></span>

<h3 id="field-discovered-data-v-datacenter"><code>discovered_data.v_datacenter</code></h3>

<p>The name of the vSphere datacenter or container to which the virtual entity
belongs.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.v_datacenter is a search-only field.</p></div>

#### discovered_data.v_datacenter examples

<div class="field-examples" data-field-example="field-discovered-data-v-datacenter">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.v_datacenter=%3Cdiscovered_data.v_datacenter%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-v-entity-name">
<span id="discovered-data-v-entity-name"></span><span id="lease-discovered-data-v-entity-name"></span><span id="lease.discovered_data.v_entity_name"></span>

<h3 id="field-discovered-data-v-entity-name"><code>discovered_data.v_entity_name</code></h3>

<p>The name of the virtual entity.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.v_entity_name is a search-only field.</p></div>

#### discovered_data.v_entity_name examples

<div class="field-examples" data-field-example="field-discovered-data-v-entity-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.v_entity_name=%3Cdiscovered_data.v_entity_name%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-v-entity-type">
<span id="discovered-data-v-entity-type"></span><span id="lease-discovered-data-v-entity-type"></span><span id="lease.discovered_data.v_entity_type"></span>

<h3 id="field-discovered-data-v-entity-type"><code>discovered_data.v_entity_type</code></h3>

<p>The virtual entity type. This can be blank or one of the following:
Virtual Machine, Virtual Host, or Virtual Center.
Virtual Center represents a VMware vCenter server.</p>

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

<p>discovered_data.v_entity_type is a search-only field.</p></div>

#### discovered_data.v_entity_type examples

<div class="field-examples" data-field-example="field-discovered-data-v-entity-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.v_entity_type=%3Cdiscovered_data.v_entity_type%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-v-host">
<span id="discovered-data-v-host"></span><span id="lease-discovered-data-v-host"></span><span id="lease.discovered_data.v_host"></span>

<h3 id="field-discovered-data-v-host"><code>discovered_data.v_host</code></h3>

<p>The name of the VMware server on which the virtual entity was discovered.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.v_host is a search-only field.</p></div>

#### discovered_data.v_host examples

<div class="field-examples" data-field-example="field-discovered-data-v-host">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.v_host=%3Cdiscovered_data.v_host%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-v-switch">
<span id="discovered-data-v-switch"></span><span id="lease-discovered-data-v-switch"></span><span id="lease.discovered_data.v_switch"></span>

<h3 id="field-discovered-data-v-switch"><code>discovered_data.v_switch</code></h3>

<p>The name of the switch to which the virtual entity is connected.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.v_switch is a search-only field.</p></div>

#### discovered_data.v_switch examples

<div class="field-examples" data-field-example="field-discovered-data-v-switch">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.v_switch=%3Cdiscovered_data.v_switch%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vlan-port-group">
<span id="discovered-data-vlan-port-group"></span><span id="lease-discovered-data-vlan-port-group"></span><span id="lease.discovered_data.vlan_port_group"></span>

<h3 id="field-discovered-data-vlan-port-group"><code>discovered_data.vlan_port_group</code></h3>

<p>Port group which the virtual machine belongs to.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.vlan_port_group is a search-only field.</p></div>

#### discovered_data.vlan_port_group examples

<div class="field-examples" data-field-example="field-discovered-data-vlan-port-group">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.vlan_port_group=%3Cdiscovered_data.vlan_port_group%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vmhost-ip-address">
<span id="discovered-data-vmhost-ip-address"></span><span id="lease-discovered-data-vmhost-ip-address"></span><span id="lease.discovered_data.vmhost_ip_address"></span>

<h3 id="field-discovered-data-vmhost-ip-address"><code>discovered_data.vmhost_ip_address</code></h3>

<dl>
<dt>IP address of the physical node on which the virtual machine is</dt><dd><p>hosted.</p>
</dd>
</dl>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.vmhost_ip_address is a search-only field.</p></div>

#### discovered_data.vmhost_ip_address examples

<div class="field-examples" data-field-example="field-discovered-data-vmhost-ip-address">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.vmhost_ip_address=%3Cdiscovered_data.vmhost_ip_address%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vmhost-mac-address">
<span id="discovered-data-vmhost-mac-address"></span><span id="lease-discovered-data-vmhost-mac-address"></span><span id="lease.discovered_data.vmhost_mac_address"></span>

<h3 id="field-discovered-data-vmhost-mac-address"><code>discovered_data.vmhost_mac_address</code></h3>

<dl>
<dt>MAC address of the physical node on which the virtual machine is</dt><dd><p>hosted.</p>
</dd>
</dl>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.vmhost_mac_address is a search-only field.</p></div>

#### discovered_data.vmhost_mac_address examples

<div class="field-examples" data-field-example="field-discovered-data-vmhost-mac-address">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.vmhost_mac_address=%3Cdiscovered_data.vmhost_mac_address%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vmhost-name">
<span id="discovered-data-vmhost-name"></span><span id="lease-discovered-data-vmhost-name"></span><span id="lease.discovered_data.vmhost_name"></span>

<h3 id="field-discovered-data-vmhost-name"><code>discovered_data.vmhost_name</code></h3>

<dl>
<dt>Name of the physical node on which the virtual machine is</dt><dd><p>hosted.</p>
</dd>
</dl>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.vmhost_name is a search-only field.</p></div>

#### discovered_data.vmhost_name examples

<div class="field-examples" data-field-example="field-discovered-data-vmhost-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.vmhost_name=%3Cdiscovered_data.vmhost_name%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vmhost-nic-names">
<span id="discovered-data-vmhost-nic-names"></span><span id="lease-discovered-data-vmhost-nic-names"></span><span id="lease.discovered_data.vmhost_nic_names"></span>

<h3 id="field-discovered-data-vmhost-nic-names"><code>discovered_data.vmhost_nic_names</code></h3>

<dl>
<dt>List of all physical port names used by the virtual switch on the</dt><dd><p>physical node on which the virtual machine is hosted. Represented
as: “eth1,eth2,eth3”.</p>
</dd>
</dl>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.vmhost_nic_names is a search-only field.</p></div>

#### discovered_data.vmhost_nic_names examples

<div class="field-examples" data-field-example="field-discovered-data-vmhost-nic-names">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.vmhost_nic_names=%3Cdiscovered_data.vmhost_nic_names%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vmhost-subnet-cidr">
<span id="discovered-data-vmhost-subnet-cidr"></span><span id="lease-discovered-data-vmhost-subnet-cidr"></span><span id="lease.discovered_data.vmhost_subnet_cidr"></span>

<h3 id="field-discovered-data-vmhost-subnet-cidr"><code>discovered_data.vmhost_subnet_cidr</code></h3>

<dl>
<dt>CIDR subnet of the physical node on which the virtual machine</dt><dd><p>is hosted.</p>
</dd>
</dl>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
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

<p>discovered_data.vmhost_subnet_cidr is a search-only field.</p></div>

#### discovered_data.vmhost_subnet_cidr examples

<div class="field-examples" data-field-example="field-discovered-data-vmhost-subnet-cidr">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.vmhost_subnet_cidr=%3Cdiscovered_data.vmhost_subnet_cidr%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vmi-id">
<span id="discovered-data-vmi-id"></span><span id="lease-discovered-data-vmi-id"></span><span id="lease.discovered_data.vmi_id"></span>

<h3 id="field-discovered-data-vmi-id"><code>discovered_data.vmi_id</code></h3>

<p>ID of the virtual machine.</p>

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

<p>discovered_data.vmi_id is a search-only field.</p></div>

#### discovered_data.vmi_id examples

<div class="field-examples" data-field-example="field-discovered-data-vmi-id">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.vmi_id=%3Cdiscovered_data.vmi_id%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vmi-ip-type">
<span id="discovered-data-vmi-ip-type"></span><span id="lease-discovered-data-vmi-ip-type"></span><span id="lease.discovered_data.vmi_ip_type"></span>

<h3 id="field-discovered-data-vmi-ip-type"><code>discovered_data.vmi_ip_type</code></h3>

<p>Discovered IP address type.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.vmi_ip_type is a search-only field.</p></div>

#### discovered_data.vmi_ip_type examples

<div class="field-examples" data-field-example="field-discovered-data-vmi-ip-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.vmi_ip_type=%3Cdiscovered_data.vmi_ip_type%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vmi-is-public-address">
<span id="discovered-data-vmi-is-public-address"></span><span id="lease-discovered-data-vmi-is-public-address"></span><span id="lease.discovered_data.vmi_is_public_address"></span>

<h3 id="field-discovered-data-vmi-is-public-address"><code>discovered_data.vmi_is_public_address</code></h3>

<p>Indicates whether the IP address is a public address.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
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

<p>discovered_data.vmi_is_public_address is a search-only field.</p></div>

#### discovered_data.vmi_is_public_address examples

<div class="field-examples" data-field-example="field-discovered-data-vmi-is-public-address">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.vmi_is_public_address=%3Cdiscovered_data.vmi_is_public_address%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vmi-name">
<span id="discovered-data-vmi-name"></span><span id="lease-discovered-data-vmi-name"></span><span id="lease.discovered_data.vmi_name"></span>

<h3 id="field-discovered-data-vmi-name"><code>discovered_data.vmi_name</code></h3>

<p>Name of the virtual machine.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.vmi_name is a search-only field.</p></div>

#### discovered_data.vmi_name examples

<div class="field-examples" data-field-example="field-discovered-data-vmi-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.vmi_name=%3Cdiscovered_data.vmi_name%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vmi-private-address">
<span id="discovered-data-vmi-private-address"></span><span id="lease-discovered-data-vmi-private-address"></span><span id="lease.discovered_data.vmi_private_address"></span>

<h3 id="field-discovered-data-vmi-private-address"><code>discovered_data.vmi_private_address</code></h3>

<p>Private IP address of the virtual machine.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.vmi_private_address is a search-only field.</p></div>

#### discovered_data.vmi_private_address examples

<div class="field-examples" data-field-example="field-discovered-data-vmi-private-address">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.vmi_private_address=%3Cdiscovered_data.vmi_private_address%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vmi-tenant-id">
<span id="discovered-data-vmi-tenant-id"></span><span id="lease-discovered-data-vmi-tenant-id"></span><span id="lease.discovered_data.vmi_tenant_id"></span>

<h3 id="field-discovered-data-vmi-tenant-id"><code>discovered_data.vmi_tenant_id</code></h3>

<p>ID of the tenant which virtual machine belongs to.</p>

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

<p>discovered_data.vmi_tenant_id is a search-only field.</p></div>

#### discovered_data.vmi_tenant_id examples

<div class="field-examples" data-field-example="field-discovered-data-vmi-tenant-id">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.vmi_tenant_id=%3Cdiscovered_data.vmi_tenant_id%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vport-conf-mode">
<span id="discovered-data-vport-conf-mode"></span><span id="lease-discovered-data-vport-conf-mode"></span><span id="lease.discovered_data.vport_conf_mode"></span>

<h3 id="field-discovered-data-vport-conf-mode"><code>discovered_data.vport_conf_mode</code></h3>

<dl>
<dt>Configured mode of the network adapter on the virtual switch</dt><dd><p>where the virtual machine connected to.</p>
</dd>
</dl>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>Full-duplex</p></li> <li><p>Half-duplex</p></li> <li><p>Unknown</p></li> </ul> </dd> </dl> |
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

<p>discovered_data.vport_conf_mode is a search-only field.</p></div>

#### discovered_data.vport_conf_mode examples

<div class="field-examples" data-field-example="field-discovered-data-vport-conf-mode">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.vport_conf_mode=%3Cdiscovered_data.vport_conf_mode%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vport-conf-speed">
<span id="discovered-data-vport-conf-speed"></span><span id="lease-discovered-data-vport-conf-speed"></span><span id="lease.discovered_data.vport_conf_speed"></span>

<h3 id="field-discovered-data-vport-conf-speed"><code>discovered_data.vport_conf_speed</code></h3>

<dl>
<dt>Configured speed of the network adapter on the virtual switch</dt><dd><p>where the virtual machine connected to. Unit is kb.</p>
</dd>
</dl>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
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

<p>discovered_data.vport_conf_speed is a search-only field.</p></div>

#### discovered_data.vport_conf_speed examples

<div class="field-examples" data-field-example="field-discovered-data-vport-conf-speed">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.vport_conf_speed=%3Cdiscovered_data.vport_conf_speed%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vport-link-status">
<span id="discovered-data-vport-link-status"></span><span id="lease-discovered-data-vport-link-status"></span><span id="lease.discovered_data.vport_link_status"></span>

<h3 id="field-discovered-data-vport-link-status"><code>discovered_data.vport_link_status</code></h3>

<dl>
<dt>Link status of the network adapter on the virtual switch where the</dt><dd><p>virtual machine connected to.</p>
</dd>
</dl>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.vport_link_status is a search-only field.</p></div>

#### discovered_data.vport_link_status examples

<div class="field-examples" data-field-example="field-discovered-data-vport-link-status">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.vport_link_status=%3Cdiscovered_data.vport_link_status%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vport-mac-address">
<span id="discovered-data-vport-mac-address"></span><span id="lease-discovered-data-vport-mac-address"></span><span id="lease.discovered_data.vport_mac_address"></span>

<h3 id="field-discovered-data-vport-mac-address"><code>discovered_data.vport_mac_address</code></h3>

<dl>
<dt>MAC address of the network adapter on the virtual switch where the</dt><dd><p>virtual machine connected to.</p>
</dd>
</dl>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.vport_mac_address is a search-only field.</p></div>

#### discovered_data.vport_mac_address examples

<div class="field-examples" data-field-example="field-discovered-data-vport-mac-address">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.vport_mac_address=%3Cdiscovered_data.vport_mac_address%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vport-mode">
<span id="discovered-data-vport-mode"></span><span id="lease-discovered-data-vport-mode"></span><span id="lease.discovered_data.vport_mode"></span>

<h3 id="field-discovered-data-vport-mode"><code>discovered_data.vport_mode</code></h3>

<dl>
<dt>Actual mode of the network adapter on the virtual switch where</dt><dd><p>the virtual machine connected to.</p>
</dd>
</dl>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>Full-duplex</p></li> <li><p>Half-duplex</p></li> <li><p>Unknown</p></li> </ul> </dd> </dl> |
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

<p>discovered_data.vport_mode is a search-only field.</p></div>

#### discovered_data.vport_mode examples

<div class="field-examples" data-field-example="field-discovered-data-vport-mode">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.vport_mode=%3Cdiscovered_data.vport_mode%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vport-name">
<span id="discovered-data-vport-name"></span><span id="lease-discovered-data-vport-name"></span><span id="lease.discovered_data.vport_name"></span>

<h3 id="field-discovered-data-vport-name"><code>discovered_data.vport_name</code></h3>

<dl>
<dt>Name of the network adapter on the virtual switch connected with</dt><dd><p>the virtual machine.</p>
</dd>
</dl>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.vport_name is a search-only field.</p></div>

#### discovered_data.vport_name examples

<div class="field-examples" data-field-example="field-discovered-data-vport-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.vport_name=%3Cdiscovered_data.vport_name%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vport-speed">
<span id="discovered-data-vport-speed"></span><span id="lease-discovered-data-vport-speed"></span><span id="lease.discovered_data.vport_speed"></span>

<h3 id="field-discovered-data-vport-speed"><code>discovered_data.vport_speed</code></h3>

<dl>
<dt>Actual speed of the network adapter on the virtual switch where</dt><dd><p>the virtual machine connected to. Unit is kb.</p>
</dd>
</dl>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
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

<p>discovered_data.vport_speed is a search-only field.</p></div>

#### discovered_data.vport_speed examples

<div class="field-examples" data-field-example="field-discovered-data-vport-speed">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.vport_speed=%3Cdiscovered_data.vport_speed%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vrf-description">
<span id="discovered-data-vrf-description"></span><span id="lease-discovered-data-vrf-description"></span><span id="lease.discovered_data.vrf_description"></span>

<h3 id="field-discovered-data-vrf-description"><code>discovered_data.vrf_description</code></h3>

<p>Description of the VRF.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.vrf_description is a search-only field.</p></div>

#### discovered_data.vrf_description examples

<div class="field-examples" data-field-example="field-discovered-data-vrf-description">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.vrf_description=%3Cdiscovered_data.vrf_description%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vrf-name">
<span id="discovered-data-vrf-name"></span><span id="lease-discovered-data-vrf-name"></span><span id="lease.discovered_data.vrf_name"></span>

<h3 id="field-discovered-data-vrf-name"><code>discovered_data.vrf_name</code></h3>

<p>The name of the VRF.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.vrf_name is a search-only field.</p></div>

#### discovered_data.vrf_name examples

<div class="field-examples" data-field-example="field-discovered-data-vrf-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.vrf_name=%3Cdiscovered_data.vrf_name%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vrf-rd">
<span id="discovered-data-vrf-rd"></span><span id="lease-discovered-data-vrf-rd"></span><span id="lease.discovered_data.vrf_rd"></span>

<h3 id="field-discovered-data-vrf-rd"><code>discovered_data.vrf_rd</code></h3>

<p>Route distinguisher of the VRF.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.vrf_rd is a search-only field.</p></div>

#### discovered_data.vrf_rd examples

<div class="field-examples" data-field-example="field-discovered-data-vrf-rd">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.vrf_rd=%3Cdiscovered_data.vrf_rd%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vswitch-available-ports-count">
<span id="discovered-data-vswitch-available-ports-count"></span><span id="lease-discovered-data-vswitch-available-ports-count"></span><span id="lease.discovered_data.vswitch_available_ports_count"></span>

<h3 id="field-discovered-data-vswitch-available-ports-count"><code>discovered_data.vswitch_available_ports_count</code></h3>

<dl>
<dt>Numer of available ports reported by the virtual switch on</dt><dd><p>which the virtual machine/vport connected to.</p>
</dd>
</dl>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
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

<p>discovered_data.vswitch_available_ports_count is a search-only field.</p></div>

#### discovered_data.vswitch_available_ports_count examples

<div class="field-examples" data-field-example="field-discovered-data-vswitch-available-ports-count">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.vswitch_available_ports_count=%3Cdiscovered_data.vswitch_available_ports_count%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vswitch-id">
<span id="discovered-data-vswitch-id"></span><span id="lease-discovered-data-vswitch-id"></span><span id="lease.discovered_data.vswitch_id"></span>

<h3 id="field-discovered-data-vswitch-id"><code>discovered_data.vswitch_id</code></h3>

<p>ID of the virtual switch.</p>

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

<p>discovered_data.vswitch_id is a search-only field.</p></div>

#### discovered_data.vswitch_id examples

<div class="field-examples" data-field-example="field-discovered-data-vswitch-id">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.vswitch_id=%3Cdiscovered_data.vswitch_id%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vswitch-ipv6-enabled">
<span id="discovered-data-vswitch-ipv6-enabled"></span><span id="lease-discovered-data-vswitch-ipv6-enabled"></span><span id="lease.discovered_data.vswitch_ipv6_enabled"></span>

<h3 id="field-discovered-data-vswitch-ipv6-enabled"><code>discovered_data.vswitch_ipv6_enabled</code></h3>

<p>Indicates the virtual switch has IPV6 enabled.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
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

<p>discovered_data.vswitch_ipv6_enabled is a search-only field.</p></div>

#### discovered_data.vswitch_ipv6_enabled examples

<div class="field-examples" data-field-example="field-discovered-data-vswitch-ipv6-enabled">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.vswitch_ipv6_enabled=%3Cdiscovered_data.vswitch_ipv6_enabled%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vswitch-name">
<span id="discovered-data-vswitch-name"></span><span id="lease-discovered-data-vswitch-name"></span><span id="lease.discovered_data.vswitch_name"></span>

<h3 id="field-discovered-data-vswitch-name"><code>discovered_data.vswitch_name</code></h3>

<p>Name of the virtual switch.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.vswitch_name is a search-only field.</p></div>

#### discovered_data.vswitch_name examples

<div class="field-examples" data-field-example="field-discovered-data-vswitch-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.vswitch_name=%3Cdiscovered_data.vswitch_name%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vswitch-segment-id">
<span id="discovered-data-vswitch-segment-id"></span><span id="lease-discovered-data-vswitch-segment-id"></span><span id="lease.discovered_data.vswitch_segment_id"></span>

<h3 id="field-discovered-data-vswitch-segment-id"><code>discovered_data.vswitch_segment_id</code></h3>

<dl>
<dt>ID of the network segment on which the current virtual</dt><dd><p>machine/vport connected to.</p>
</dd>
</dl>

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

<p>discovered_data.vswitch_segment_id is a search-only field.</p></div>

#### discovered_data.vswitch_segment_id examples

<div class="field-examples" data-field-example="field-discovered-data-vswitch-segment-id">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.vswitch_segment_id=%3Cdiscovered_data.vswitch_segment_id%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vswitch-segment-name">
<span id="discovered-data-vswitch-segment-name"></span><span id="lease-discovered-data-vswitch-segment-name"></span><span id="lease.discovered_data.vswitch_segment_name"></span>

<h3 id="field-discovered-data-vswitch-segment-name"><code>discovered_data.vswitch_segment_name</code></h3>

<dl>
<dt>Name of the network segment on which the current virtual</dt><dd><p>machine/vport connected to.</p>
</dd>
</dl>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.vswitch_segment_name is a search-only field.</p></div>

#### discovered_data.vswitch_segment_name examples

<div class="field-examples" data-field-example="field-discovered-data-vswitch-segment-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.vswitch_segment_name=%3Cdiscovered_data.vswitch_segment_name%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vswitch-segment-port-group">
<span id="discovered-data-vswitch-segment-port-group"></span><span id="lease-discovered-data-vswitch-segment-port-group"></span><span id="lease.discovered_data.vswitch_segment_port_group"></span>

<h3 id="field-discovered-data-vswitch-segment-port-group"><code>discovered_data.vswitch_segment_port_group</code></h3>

<dl>
<dt>Port group of the network segment on which the current virtual</dt><dd><p>machine/vport connected to.</p>
</dd>
</dl>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.vswitch_segment_port_group is a search-only field.</p></div>

#### discovered_data.vswitch_segment_port_group examples

<div class="field-examples" data-field-example="field-discovered-data-vswitch-segment-port-group">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.vswitch_segment_port_group=%3Cdiscovered_data.vswitch_segment_port_group%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vswitch-segment-type">
<span id="discovered-data-vswitch-segment-type"></span><span id="lease-discovered-data-vswitch-segment-type"></span><span id="lease.discovered_data.vswitch_segment_type"></span>

<h3 id="field-discovered-data-vswitch-segment-type"><code>discovered_data.vswitch_segment_type</code></h3>

<dl>
<dt>Type of the network segment on which the current virtual</dt><dd><p>machine/vport connected to.</p>
</dd>
</dl>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.vswitch_segment_type is a search-only field.</p></div>

#### discovered_data.vswitch_segment_type examples

<div class="field-examples" data-field-example="field-discovered-data-vswitch-segment-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.vswitch_segment_type=%3Cdiscovered_data.vswitch_segment_type%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vswitch-tep-dhcp-server">
<span id="discovered-data-vswitch-tep-dhcp-server"></span><span id="lease-discovered-data-vswitch-tep-dhcp-server"></span><span id="lease.discovered_data.vswitch_tep_dhcp_server"></span>

<h3 id="field-discovered-data-vswitch-tep-dhcp-server"><code>discovered_data.vswitch_tep_dhcp_server</code></h3>

<dl>
<dt>DHCP server of the virtual tunnel endpoint (VTEP) in the virtual</dt><dd><p>switch.</p>
</dd>
</dl>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.vswitch_tep_dhcp_server is a search-only field.</p></div>

#### discovered_data.vswitch_tep_dhcp_server examples

<div class="field-examples" data-field-example="field-discovered-data-vswitch-tep-dhcp-server">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.vswitch_tep_dhcp_server=%3Cdiscovered_data.vswitch_tep_dhcp_server%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vswitch-tep-ip">
<span id="discovered-data-vswitch-tep-ip"></span><span id="lease-discovered-data-vswitch-tep-ip"></span><span id="lease.discovered_data.vswitch_tep_ip"></span>

<h3 id="field-discovered-data-vswitch-tep-ip"><code>discovered_data.vswitch_tep_ip</code></h3>

<dl>
<dt>IP address of the virtual tunnel endpoint (VTEP) in the virtual</dt><dd><p>switch.</p>
</dd>
</dl>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.vswitch_tep_ip is a search-only field.</p></div>

#### discovered_data.vswitch_tep_ip examples

<div class="field-examples" data-field-example="field-discovered-data-vswitch-tep-ip">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.vswitch_tep_ip=%3Cdiscovered_data.vswitch_tep_ip%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vswitch-tep-multicast">
<span id="discovered-data-vswitch-tep-multicast"></span><span id="lease-discovered-data-vswitch-tep-multicast"></span><span id="lease.discovered_data.vswitch_tep_multicast"></span>

<h3 id="field-discovered-data-vswitch-tep-multicast"><code>discovered_data.vswitch_tep_multicast</code></h3>

<dl>
<dt>Muticast address of the virtual tunnel endpoint (VTEP) in the</dt><dd><p>virtual swtich.</p>
</dd>
</dl>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.vswitch_tep_multicast is a search-only field.</p></div>

#### discovered_data.vswitch_tep_multicast examples

<div class="field-examples" data-field-example="field-discovered-data-vswitch-tep-multicast">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.vswitch_tep_multicast=%3Cdiscovered_data.vswitch_tep_multicast%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vswitch-tep-port-group">
<span id="discovered-data-vswitch-tep-port-group"></span><span id="lease-discovered-data-vswitch-tep-port-group"></span><span id="lease.discovered_data.vswitch_tep_port_group"></span>

<h3 id="field-discovered-data-vswitch-tep-port-group"><code>discovered_data.vswitch_tep_port_group</code></h3>

<dl>
<dt>Port group of the virtual tunnel endpoint (VTEP) in the virtual</dt><dd><p>switch.</p>
</dd>
</dl>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.vswitch_tep_port_group is a search-only field.</p></div>

#### discovered_data.vswitch_tep_port_group examples

<div class="field-examples" data-field-example="field-discovered-data-vswitch-tep-port-group">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.vswitch_tep_port_group=%3Cdiscovered_data.vswitch_tep_port_group%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vswitch-tep-type">
<span id="discovered-data-vswitch-tep-type"></span><span id="lease-discovered-data-vswitch-tep-type"></span><span id="lease.discovered_data.vswitch_tep_type"></span>

<h3 id="field-discovered-data-vswitch-tep-type"><code>discovered_data.vswitch_tep_type</code></h3>

<p>Type of virtual tunnel endpoint (VTEP) in the virtual switch.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.vswitch_tep_type is a search-only field.</p></div>

#### discovered_data.vswitch_tep_type examples

<div class="field-examples" data-field-example="field-discovered-data-vswitch-tep-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.vswitch_tep_type=%3Cdiscovered_data.vswitch_tep_type%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vswitch-tep-vlan">
<span id="discovered-data-vswitch-tep-vlan"></span><span id="lease-discovered-data-vswitch-tep-vlan"></span><span id="lease.discovered_data.vswitch_tep_vlan"></span>

<h3 id="field-discovered-data-vswitch-tep-vlan"><code>discovered_data.vswitch_tep_vlan</code></h3>

<dl>
<dt>VLAN of the virtual tunnel endpoint (VTEP) in the virtual</dt><dd><p>switch.</p>
</dd>
</dl>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.vswitch_tep_vlan is a search-only field.</p></div>

#### discovered_data.vswitch_tep_vlan examples

<div class="field-examples" data-field-example="field-discovered-data-vswitch-tep-vlan">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.vswitch_tep_vlan=%3Cdiscovered_data.vswitch_tep_vlan%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vswitch-type">
<span id="discovered-data-vswitch-type"></span><span id="lease-discovered-data-vswitch-type"></span><span id="lease.discovered_data.vswitch_type"></span>

<h3 id="field-discovered-data-vswitch-type"><code>discovered_data.vswitch_type</code></h3>

<p>Type of the virtual switch: standard or distributed.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>Distributed</p></li> <li><p>Standard</p></li> <li><p>Unknown</p></li> </ul> </dd> </dl> |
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

<p>discovered_data.vswitch_type is a search-only field.</p></div>

#### discovered_data.vswitch_type examples

<div class="field-examples" data-field-example="field-discovered-data-vswitch-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/lease?discovered_data.vswitch_type=%3Cdiscovered_data.vswitch_type%3E
```

</div>

</section>

## Examples

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-364-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-364-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-364-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-364-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-364-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-364-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-364-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-364-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-364-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-364-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-364-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-364-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-364-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-364-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/lease?_return_fields=address%2Cnetwork_view&_max_results=25"
```

</div>
<div id="tabs-364-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-364-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/lease?_return_fields=address%2Cnetwork_view&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-364-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-364-python-tab" data-language="python">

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
    "lease",
    params={"_return_fields": "address,network_view", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-364-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-364-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/lease?_return_fields=address%2Cnetwork_view&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-364-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-364-go-tab" data-language="go">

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

    object := newWAPIObject("lease", []string{"address", "network_view"}, nil)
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
<div id="tabs-364-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-364-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/lease", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "address,network_view"), ("_max_results", "25")])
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

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-365-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-365-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-365-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-365-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-365-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-365-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-365-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-365-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-365-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-365-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-365-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-365-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-365-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-365-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-365-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-365-bash-tab" data-language="bash">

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
<div id="tabs-365-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-365-python-tab" data-language="python">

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
<div id="tabs-365-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-365-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-365-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-365-go-tab" data-language="go">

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
<div id="tabs-365-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-365-rust-tab" data-language="rust">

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
    "_ref": "lease/<object-reference>",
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
<td><p>! &lt; = &gt; ~</p></td>
</tr>
<tr class="row-odd"><td><p>billing_class</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>binding_state</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>client_hostname</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>cltt</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ends</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>fingerprint</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>hardware</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_duid</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_iaid</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_preferred_lifetime</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_prefix_bits</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>is_invalid_mac</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ms_ad_user_data</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>network</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>network_view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>never_ends</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>never_starts</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>next_binding_state</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>on_commit</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>on_expiry</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>on_release</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>option</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>protocol</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>remote_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>requested_options</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>served_by</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>server_host_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>starts</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>tsfp</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>tstp</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>uid</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>username</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>variable</p></td>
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
<tr class="row-even"><td><p>discovered_data.ap_ip_address</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.ap_name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.ap_ssid</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.bgp_as</p></td>
<td><p>Unsigned int</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.bridge_domain</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.cisco_ise_endpoint_profile</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.cisco_ise_security_group</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.cisco_ise_session_state</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.cisco_ise_ssid</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.cmp_type</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.device_contact</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.device_location</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.device_model</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.device_port_name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.device_port_type</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.device_type</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.device_vendor</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.discovered_name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.discoverer</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.endpoint_groups</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.first_discovered</p></td>
<td><p>Timestamp</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.iprg_no</p></td>
<td><p>Unsigned int</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.iprg_state</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.iprg_type</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.last_discovered</p></td>
<td><p>Timestamp</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.mac_address</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.mgmt_ip_address</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.netbios_name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.network_component_contact</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.network_component_description</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.network_component_ip</p></td>
<td><p>String</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.network_component_location</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.network_component_model</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.network_component_name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.network_component_port_description</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.network_component_port_name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.network_component_port_number</p></td>
<td><p>Unsigned int</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.network_component_type</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.network_component_vendor</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.open_ports</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.os</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.port_duplex</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.port_link_status</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.port_speed</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.port_status</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.port_type</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.port_vlan_description</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.port_vlan_name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.port_vlan_number</p></td>
<td><p>Unsigned int</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.task_name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.tenant</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.v_adapter</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.v_cluster</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.v_datacenter</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.v_entity_name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.v_entity_type</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.v_host</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.v_switch</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vlan_port_group</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vmhost_ip_address</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vmhost_mac_address</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vmhost_name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vmhost_nic_names</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vmhost_subnet_cidr</p></td>
<td><p>Unsigned int</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vmi_id</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vmi_ip_type</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vmi_is_public_address</p></td>
<td><p>Bool</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vmi_name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vmi_private_address</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vmi_tenant_id</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vport_conf_mode</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vport_conf_speed</p></td>
<td><p>Unsigned int</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vport_link_status</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vport_mac_address</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vport_mode</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vport_name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vport_speed</p></td>
<td><p>Unsigned int</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vrf_description</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vrf_name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vrf_rd</p></td>
<td><p>String</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vswitch_available_ports_count</p></td>
<td><p>Unsigned int</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vswitch_id</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vswitch_ipv6_enabled</p></td>
<td><p>Bool</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vswitch_name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vswitch_segment_id</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vswitch_segment_name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vswitch_segment_port_group</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vswitch_segment_type</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vswitch_tep_dhcp_server</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vswitch_tep_ip</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vswitch_tep_multicast</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vswitch_tep_port_group</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vswitch_tep_type</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vswitch_tep_vlan</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vswitch_type</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
