---
layout: "layouts/object.njk"
title: "zone_stub : DNS Stub Zone object."
objectName: "zone_stub"
objectTitle: "DNS Stub Zone object"
description: "A stub zone contains records that identify the authoritative name servers in the zone. It does not contain resource records for resolving IP addresses to hosts in the zone. Instead, it contains the following records:"
sourcePath: "objects/zone_stub.html"
permalink: "/reference/objects/zone-stub/index.html"
---

<span id="module-zone_stub"></span><span id="zone-stub-dns-stub-zone-object"></span>

## Object reference

<p>References to zone_stub are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of a DNS Stub Zone object reference has the following
components:</p>
<blockquote><ul>
<li><p>FQDN of the zone</p></li>
<li><p>Name of the view</p></li>
</ul>
</blockquote>
<p>Example: zone_stub/ZG5zLmhvc3QkLZhd3QuaDE:zone.com/default</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/zone_stub` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/zone_stub` | Create operation against the object collection. Request body contains writable fields. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |
| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are omitted from this table.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Global search (searches via <a href="#legacy-link">the search object</a>)</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

- `fqdn`
- `stub_from`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`address`](#field-address) | String. | Optional/conditional | Yes | No | No |
| [`comment`](#field-comment) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`disable`](#field-disable) | Bool. | Optional/conditional | Yes | Yes | No |
| [`disable_forwarding`](#field-disable-forwarding) | Bool. | Optional/conditional | Yes | Yes | No |
| [`display_domain`](#field-display-domain) | String. | Optional/conditional | Yes | No | No |
| [`dns_fqdn`](#field-dns-fqdn) | String. | Optional/conditional | Yes | No | No |
| [`extattrs`](#field-extattrs) | Extensible attributes. This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. | Optional/conditional | Yes | Yes | Yes |
| [`external_ns_group`](#field-external-ns-group) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`fqdn`](#field-fqdn) | String. Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`locked`](#field-locked) | Bool. | Optional/conditional | Yes | Yes | No |
| [`locked_by`](#field-locked-by) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`mask_prefix`](#field-mask-prefix) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`mgm_private`](#field-mgm-private) | Bool. | Optional/conditional | Yes | Yes | No |
| [`mgm_private_overridable`](#field-mgm-private-overridable) | Bool. | Optional/conditional | Yes | No | No |
| [`ms_ad_integrated`](#field-ms-ad-integrated) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ms_ddns_mode`](#field-ms-ddns-mode) | String. Valid values are: ANY NONE SECURE | Optional/conditional | Yes | Yes | No |
| [`ms_managed`](#field-ms-managed) | String. Valid values are: AUTH_BOTH AUTH_PRIMARY AUTH_SECONDARY NONE STUB | Optional/conditional | Yes | No | No |
| [`ms_read_only`](#field-ms-read-only) | Bool. | Optional/conditional | Yes | No | No |
| [`ms_sync_master_name`](#field-ms-sync-master-name) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`ns_group`](#field-ns-group) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`parent`](#field-parent) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`prefix`](#field-prefix) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`soa_email`](#field-soa-email) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`soa_expire`](#field-soa-expire) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`soa_mname`](#field-soa-mname) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`soa_negative_ttl`](#field-soa-negative-ttl) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`soa_refresh`](#field-soa-refresh) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`soa_retry`](#field-soa-retry) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`soa_serial_number`](#field-soa-serial-number) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`stub_from`](#field-stub-from) | An <a href="/reference/structs/#struct-extserver">External Server</a> struct array. | Required | Yes | Yes | No |
| [`stub_members`](#field-stub-members) | A <a href="/reference/structs/#struct-memberserver">Member Server</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`stub_msservers`](#field-stub-msservers) | A <a href="/reference/structs/#struct-msdnsserver">Msserver Server</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`using_srg_associations`](#field-using-srg-associations) | Bool. | Optional/conditional | Yes | No | No |
| [`view`](#field-view) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`zone_format`](#field-zone-format) | String. Valid values are: FORWARD IPV4 IPV6 | Optional/conditional | Yes | Yes | Yes |

<section class="field-detail" aria-labelledby="field-address">
<span id="address"></span><span id="zone-stub-address"></span><span id="zone_stub.address"></span>

<h3 id="field-address"><code>address</code></h3>

<p>The IP address of the server that is serving this zone.</p>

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

<p>The address cannot be updated.</p>
<p>address cannot be written.</p></div>

#### address examples

<div class="field-examples" data-field-example="field-address">

Response field example:

```json
{
  "_ref": "zone_stub/<object-reference>",
  "address": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="zone-stub-comment"></span><span id="zone_stub.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>Comment for the zone; maximum 256 characters.</p>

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



#### comment examples

<div class="field-examples" data-field-example="field-comment">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/zone_stub?comment=%3Ccomment%3E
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
  "_ref": "zone_stub/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disable">
<span id="disable"></span><span id="zone-stub-disable"></span><span id="zone_stub.disable"></span>

<h3 id="field-disable"><code>disable</code></h3>

<p>Determines whether a zone is disabled or
not. When this is set to False, the zone is enabled.</p>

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
  "_ref": "zone_stub/<object-reference>",
  "disable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disable-forwarding">
<span id="disable-forwarding"></span><span id="zone-stub-disable-forwarding"></span><span id="zone_stub.disable_forwarding"></span>

<h3 id="field-disable-forwarding"><code>disable_forwarding</code></h3>

<p>Determines if the name servers that host the zone should not
forward queries that end with the domain name of the zone to
any configured forwarders.</p>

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



#### disable_forwarding examples

<div class="field-examples" data-field-example="field-disable-forwarding">

Request body example:

```json
{
  "disable_forwarding": true
}
```

Response field example:

```json
{
  "_ref": "zone_stub/<object-reference>",
  "disable_forwarding": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-display-domain">
<span id="display-domain"></span><span id="zone-stub-display-domain"></span><span id="zone_stub.display_domain"></span>

<h3 id="field-display-domain"><code>display_domain</code></h3>

<p>The displayed name of the DNS zone.</p>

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

<p>The display_domain cannot be updated.</p>
<p>display_domain cannot be written.</p></div>

#### display_domain examples

<div class="field-examples" data-field-example="field-display-domain">

Response field example:

```json
{
  "_ref": "zone_stub/<object-reference>",
  "display_domain": "<display_domain>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-fqdn">
<span id="dns-fqdn"></span><span id="zone-stub-dns-fqdn"></span><span id="zone_stub.dns_fqdn"></span>

<h3 id="field-dns-fqdn"><code>dns_fqdn</code></h3>

<p>The name of this DNS zone in punycode format.
For a reverse zone, this is in “address/cidr” format. For other
zones, this is in <a href="/reference/glossary/#glossary-fqdn">FQDN</a> format in punycode format.</p>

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

<p>The dns_fqdn cannot be updated.</p>
<p>dns_fqdn cannot be written.</p></div>

#### dns_fqdn examples

<div class="field-examples" data-field-example="field-dns-fqdn">

Response field example:

```json
{
  "_ref": "zone_stub/<object-reference>",
  "dns_fqdn": "<dns_fqdn>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-extattrs">
<span id="extattrs"></span><span id="zone-stub-extattrs"></span><span id="zone_stub.extattrs"></span>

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
GET https://<host>/wapi/v2.13.7/zone_stub?extattrs=%3Cextattrs%3E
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
  "_ref": "zone_stub/<object-reference>",
  "extattrs": {"<attribute-name>": {"value": "<value>"}}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-external-ns-group">
<span id="external-ns-group"></span><span id="zone-stub-external-ns-group"></span><span id="zone_stub.external_ns_group"></span>

<h3 id="field-external-ns-group"><code>external_ns_group</code></h3>

<p>A forward stub server name server group.</p>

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



#### external_ns_group examples

<div class="field-examples" data-field-example="field-external-ns-group">

Request body example:

```json
{
  "external_ns_group": "<external_ns_group>"
}
```

Response field example:

```json
{
  "_ref": "zone_stub/<object-reference>",
  "external_ns_group": "<external_ns_group>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-fqdn">
<span id="fqdn"></span><span id="zone-stub-fqdn"></span><span id="zone_stub.fqdn"></span>

<h3 id="field-fqdn"><code>fqdn</code></h3>

<p>The name of this DNS zone. For a reverse zone, this is in
“address/cidr” format. For other zones, this is in <a href="/reference/glossary/#glossary-fqdn">FQDN</a>
format.
This value can be in unicode format.</p>
<p>Note that for a reverse zone, the corresponding zone_format value
should be set.</p>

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
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The fqdn is part of the base object.</p>
<p>The fqdn cannot be updated.</p></div>

#### fqdn examples

<div class="field-examples" data-field-example="field-fqdn">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/zone_stub?fqdn=%3Cfqdn%3E
```

Request body example:

```json
{
  "fqdn": "<fqdn>"
}
```

Response field example:

```json
{
  "_ref": "zone_stub/<object-reference>",
  "fqdn": "<fqdn>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-locked">
<span id="locked"></span><span id="zone-stub-locked"></span><span id="zone_stub.locked"></span>

<h3 id="field-locked"><code>locked</code></h3>

<p>If you enable this flag, other administrators cannot make
conflicting changes. This is for administration
purposes only. The zone will continue to serve DNS data even
when it is locked.</p>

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



#### locked examples

<div class="field-examples" data-field-example="field-locked">

Request body example:

```json
{
  "locked": true
}
```

Response field example:

```json
{
  "_ref": "zone_stub/<object-reference>",
  "locked": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-locked-by">
<span id="locked-by"></span><span id="zone-stub-locked-by"></span><span id="zone_stub.locked_by"></span>

<h3 id="field-locked-by"><code>locked_by</code></h3>

<p>The name of a superuser or the administrator who locked this zone.</p>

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

<p>The locked_by cannot be updated.</p>
<p>locked_by cannot be written.</p></div>

#### locked_by examples

<div class="field-examples" data-field-example="field-locked-by">

Response field example:

```json
{
  "_ref": "zone_stub/<object-reference>",
  "locked_by": "<locked_by>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-mask-prefix">
<span id="mask-prefix"></span><span id="zone-stub-mask-prefix"></span><span id="zone_stub.mask_prefix"></span>

<h3 id="field-mask-prefix"><code>mask_prefix</code></h3>

<p>IPv4 Netmask or IPv6 prefix for this zone.</p>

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

<p>The mask_prefix cannot be updated.</p>
<p>mask_prefix cannot be written.</p></div>

#### mask_prefix examples

<div class="field-examples" data-field-example="field-mask-prefix">

Response field example:

```json
{
  "_ref": "zone_stub/<object-reference>",
  "mask_prefix": "<mask_prefix>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-mgm-private">
<span id="mgm-private"></span><span id="zone-stub-mgm-private"></span><span id="zone_stub.mgm_private"></span>

<h3 id="field-mgm-private"><code>mgm_private</code></h3>

<p>This field controls whether this object is synchronized with the
Multi-Grid Master. If this field is set to True, objects are not
synchronized.</p>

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
  "_ref": "zone_stub/<object-reference>",
  "mgm_private": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-mgm-private-overridable">
<span id="mgm-private-overridable"></span><span id="zone-stub-mgm-private-overridable"></span><span id="zone_stub.mgm_private_overridable"></span>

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
| Writable on update | No |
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
  "_ref": "zone_stub/<object-reference>",
  "mgm_private_overridable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-ad-integrated">
<span id="ms-ad-integrated"></span><span id="zone-stub-ms-ad-integrated"></span><span id="zone_stub.ms_ad_integrated"></span>

<h3 id="field-ms-ad-integrated"><code>ms_ad_integrated</code></h3>

<p>The flag that determines whether Active Directory is
integrated or not. This field is valid only when ms_managed
is “STUB”, “AUTH_PRIMARY”, or “AUTH_BOTH”.</p>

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



#### ms_ad_integrated examples

<div class="field-examples" data-field-example="field-ms-ad-integrated">

Request body example:

```json
{
  "ms_ad_integrated": true
}
```

Response field example:

```json
{
  "_ref": "zone_stub/<object-reference>",
  "ms_ad_integrated": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-ddns-mode">
<span id="ms-ddns-mode"></span><span id="zone-stub-ms-ddns-mode"></span><span id="zone_stub.ms_ddns_mode"></span>

<h3 id="field-ms-ddns-mode"><code>ms_ddns_mode</code></h3>

<p>Determines whether an Active Directory-integrated zone with a
Microsoft DNS server as primary allows dynamic updates. Valid
values are:</p>
<p>“SECURE” if the zone allows secure updates only.</p>
<p>“NONE” if the zone forbids dynamic updates.</p>
<p>“ANY” if the zone accepts both secure and nonsecure updates.</p>
<p>This field is valid only if ms_managed is either “AUTH_PRIMARY”
or “AUTH_BOTH”. If the flag ms_ad_integrated is false, the
value “SECURE” is not allowed.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: ANY NONE SECURE |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | NONE |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>NONE</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ms_ddns_mode examples

<div class="field-examples" data-field-example="field-ms-ddns-mode">

Request body example:

```json
{
  "ms_ddns_mode": "<ms_ddns_mode>"
}
```

Response field example:

```json
{
  "_ref": "zone_stub/<object-reference>",
  "ms_ddns_mode": "<ms_ddns_mode>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-managed">
<span id="ms-managed"></span><span id="zone-stub-ms-managed"></span><span id="zone_stub.ms_managed"></span>

<h3 id="field-ms-managed"><code>ms_managed</code></h3>

<p>The flag that indicates whether the zone is assigned to a
Microsoft DNS server. This flag returns the authoritative
name server type of the Microsoft DNS server. Valid values are:</p>
<p>“NONE” if the zone is not assigned to any Microsoft DNS server.</p>
<p>“STUB” if the zone is assigned to a Microsoft DNS server as a
stub zone.</p>
<p>“AUTH_PRIMARY” if only the primary server of the zone is a
Microsoft DNS server.</p>
<p>“AUTH_SECONDARY” if only the secondary server of the zone is a
Microsoft DNS server.</p>
<p>“AUTH_BOTH” if both the primary and secondary servers of the zone
are Microsoft DNS servers.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: AUTH_BOTH AUTH_PRIMARY AUTH_SECONDARY NONE STUB |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The ms_managed cannot be updated.</p>
<p>ms_managed cannot be written.</p></div>

#### ms_managed examples

<div class="field-examples" data-field-example="field-ms-managed">

Response field example:

```json
{
  "_ref": "zone_stub/<object-reference>",
  "ms_managed": "<ms_managed>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-read-only">
<span id="ms-read-only"></span><span id="zone-stub-ms-read-only"></span><span id="zone_stub.ms_read_only"></span>

<h3 id="field-ms-read-only"><code>ms_read_only</code></h3>

<p>Determines if a Grid member manages the zone served by a
Microsoft DNS server in read-only mode. This flag is true
when a Grid member manages the zone in read-only mode, false
otherwise.</p>
<p>When the zone has the ms_read_only flag set to True, no
changes can be made to this zone.</p>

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

<p>The ms_read_only cannot be updated.</p>
<p>ms_read_only cannot be written.</p></div>

#### ms_read_only examples

<div class="field-examples" data-field-example="field-ms-read-only">

Response field example:

```json
{
  "_ref": "zone_stub/<object-reference>",
  "ms_read_only": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-sync-master-name">
<span id="ms-sync-master-name"></span><span id="zone-stub-ms-sync-master-name"></span><span id="zone_stub.ms_sync_master_name"></span>

<h3 id="field-ms-sync-master-name"><code>ms_sync_master_name</code></h3>

<p>The name of MS synchronization master for this zone.</p>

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

<p>The ms_sync_master_name cannot be updated.</p>
<p>ms_sync_master_name cannot be written.</p></div>

#### ms_sync_master_name examples

<div class="field-examples" data-field-example="field-ms-sync-master-name">

Response field example:

```json
{
  "_ref": "zone_stub/<object-reference>",
  "ms_sync_master_name": "<ms_sync_master_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ns-group">
<span id="ns-group"></span><span id="zone-stub-ns-group"></span><span id="zone_stub.ns_group"></span>

<h3 id="field-ns-group"><code>ns_group</code></h3>

<p>A stub member name server group.</p>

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



#### ns_group examples

<div class="field-examples" data-field-example="field-ns-group">

Request body example:

```json
{
  "ns_group": "<ns_group>"
}
```

Response field example:

```json
{
  "_ref": "zone_stub/<object-reference>",
  "ns_group": "<ns_group>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-parent">
<span id="parent"></span><span id="zone-stub-parent"></span><span id="zone_stub.parent"></span>

<h3 id="field-parent"><code>parent</code></h3>

<p>The parent zone of this zone.</p>
<p>Note that when searching for reverse zones, the “in-addr.arpa”
notation should be used.</p>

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

<p>The parent cannot be updated.</p>
<p>parent cannot be written.</p></div>

#### parent examples

<div class="field-examples" data-field-example="field-parent">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/zone_stub?parent=%3Cparent%3E
```

Response field example:

```json
{
  "_ref": "zone_stub/<object-reference>",
  "parent": "<parent>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-prefix">
<span id="prefix"></span><span id="zone-stub-prefix"></span><span id="zone_stub.prefix"></span>

<h3 id="field-prefix"><code>prefix</code></h3>

<p>The RFC2317 prefix value of this DNS zone.</p>
<p>Use this field only when the netmask is greater than 24 bits; that
is, for a mask between 25 and 31 bits. Enter a prefix, such as the
name of the allocated address block. The prefix can be alphanumeric
characters, such as 128/26 , 128-189 , or sub-B.</p>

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



#### prefix examples

<div class="field-examples" data-field-example="field-prefix">

Request body example:

```json
{
  "prefix": "<prefix>"
}
```

Response field example:

```json
{
  "_ref": "zone_stub/<object-reference>",
  "prefix": "<prefix>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-soa-email">
<span id="soa-email"></span><span id="zone-stub-soa-email"></span><span id="zone_stub.soa_email"></span>

<h3 id="field-soa-email"><code>soa_email</code></h3>

<p>The SOA email for the zone.
This value can be in unicode format.</p>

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

<p>The soa_email cannot be updated.</p>
<p>soa_email cannot be written.</p></div>

#### soa_email examples

<div class="field-examples" data-field-example="field-soa-email">

Response field example:

```json
{
  "_ref": "zone_stub/<object-reference>",
  "soa_email": "<soa_email>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-soa-expire">
<span id="soa-expire"></span><span id="zone-stub-soa-expire"></span><span id="zone_stub.soa_expire"></span>

<h3 id="field-soa-expire"><code>soa_expire</code></h3>

<p>This setting defines the amount of time, in seconds, after which
the secondary server stops giving out answers about the zone
because the zone data is too old to be useful.</p>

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

<p>The soa_expire cannot be updated.</p>
<p>soa_expire cannot be written.</p></div>

#### soa_expire examples

<div class="field-examples" data-field-example="field-soa-expire">

Response field example:

```json
{
  "_ref": "zone_stub/<object-reference>",
  "soa_expire": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-soa-mname">
<span id="soa-mname"></span><span id="zone-stub-soa-mname"></span><span id="zone_stub.soa_mname"></span>

<h3 id="field-soa-mname"><code>soa_mname</code></h3>

<p>The SOA mname value for this zone. The Infoblox appliance allows you
to change the name of the primary server on the SOA record that is
automatically created when you initially configure a zone. Use this
method to change the name of the primary server on the SOA record.
For example, you may want to hide the primary server for a zone. If
your device is named dns1.zone.tld, and for security reasons, you
want to show a secondary server called dns2.zone.tld as the primary
server. To do so, you would go to dns1.zone.tld zone (being the true
primary) and change the primary server on the SOA to dns2.zone.tld
to hide the true identity of the real primary server.
This value can be in unicode format.</p>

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

<p>The soa_mname cannot be updated.</p>
<p>soa_mname cannot be written.</p></div>

#### soa_mname examples

<div class="field-examples" data-field-example="field-soa-mname">

Response field example:

```json
{
  "_ref": "zone_stub/<object-reference>",
  "soa_mname": "<soa_mname>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-soa-negative-ttl">
<span id="soa-negative-ttl"></span><span id="zone-stub-soa-negative-ttl"></span><span id="zone_stub.soa_negative_ttl"></span>

<h3 id="field-soa-negative-ttl"><code>soa_negative_ttl</code></h3>

<p>The negative Time to Live (TTL) value of the SOA of the zone
indicates how long a secondary server can cache data for “Does
Not Respond” responses.</p>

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

<p>The soa_negative_ttl cannot be updated.</p>
<p>soa_negative_ttl cannot be written.</p></div>

#### soa_negative_ttl examples

<div class="field-examples" data-field-example="field-soa-negative-ttl">

Response field example:

```json
{
  "_ref": "zone_stub/<object-reference>",
  "soa_negative_ttl": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-soa-refresh">
<span id="soa-refresh"></span><span id="zone-stub-soa-refresh"></span><span id="zone_stub.soa_refresh"></span>

<h3 id="field-soa-refresh"><code>soa_refresh</code></h3>

<p>This indicates the interval at which a secondary server sends a
message to the primary server for a zone to check that its data
is current, and retrieve fresh data if it is not.</p>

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

<p>The soa_refresh cannot be updated.</p>
<p>soa_refresh cannot be written.</p></div>

#### soa_refresh examples

<div class="field-examples" data-field-example="field-soa-refresh">

Response field example:

```json
{
  "_ref": "zone_stub/<object-reference>",
  "soa_refresh": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-soa-retry">
<span id="soa-retry"></span><span id="zone-stub-soa-retry"></span><span id="zone_stub.soa_retry"></span>

<h3 id="field-soa-retry"><code>soa_retry</code></h3>

<p>This indicates how long a secondary server must wait before
attempting to recontact the primary server after a connection
failure between the two servers occurs.</p>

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

<p>The soa_retry cannot be updated.</p>
<p>soa_retry cannot be written.</p></div>

#### soa_retry examples

<div class="field-examples" data-field-example="field-soa-retry">

Response field example:

```json
{
  "_ref": "zone_stub/<object-reference>",
  "soa_retry": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-soa-serial-number">
<span id="soa-serial-number"></span><span id="zone-stub-soa-serial-number"></span><span id="zone_stub.soa_serial_number"></span>

<h3 id="field-soa-serial-number"><code>soa_serial_number</code></h3>

<p>The serial number in the SOA record incrementally changes every
time the record is modified. The Infoblox appliance allows you
to change the serial number (in the SOA record) for the primary
server so it is higher than the secondary server, thereby
ensuring zone transfers come from the primary server.</p>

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

<p>The soa_serial_number cannot be updated.</p>
<p>soa_serial_number cannot be written.</p></div>

#### soa_serial_number examples

<div class="field-examples" data-field-example="field-soa-serial-number">

Response field example:

```json
{
  "_ref": "zone_stub/<object-reference>",
  "soa_serial_number": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-stub-from">
<span id="stub-from"></span><span id="zone-stub-stub-from"></span><span id="zone_stub.stub_from"></span>

<h3 id="field-stub-from"><code>stub_from</code></h3>

<p>The primary servers (masters) of this stub zone.</p>

| Attribute | Value |
|---|---|
| Type | An <a href="/reference/structs/#struct-extserver">External Server</a> struct array. |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The stub_from is part of the base object.</p></div>

#### stub_from examples

<div class="field-examples" data-field-example="field-stub-from">

Request body example:

```json
{
  "stub_from": ["<stub_from>"]
}
```

Response field example:

```json
{
  "_ref": "zone_stub/<object-reference>",
  "stub_from": ["<stub_from>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-stub-members">
<span id="stub-members"></span><span id="zone-stub-stub-members"></span><span id="zone_stub.stub_members"></span>

<h3 id="field-stub-members"><code>stub_members</code></h3>

<p>The Grid member servers of this stub zone.</p>
<p>Note that the lead/stealth/grid_replicate/
preferred_primaries/override_preferred_primaries
fields of the struct will be ignored when
set in this field.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-memberserver">Member Server</a> struct array. |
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



#### stub_members examples

<div class="field-examples" data-field-example="field-stub-members">

Request body example:

```json
{
  "stub_members": ["<stub_members>"]
}
```

Response field example:

```json
{
  "_ref": "zone_stub/<object-reference>",
  "stub_members": ["<stub_members>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-stub-msservers">
<span id="stub-msservers"></span><span id="zone-stub-stub-msservers"></span><span id="zone_stub.stub_msservers"></span>

<h3 id="field-stub-msservers"><code>stub_msservers</code></h3>

<p>The Microsoft DNS servers of this stub zone.</p>
<p>Note that the stealth field of the struct will be
ignored when set in this field.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-msdnsserver">Msserver Server</a> struct array. |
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



#### stub_msservers examples

<div class="field-examples" data-field-example="field-stub-msservers">

Request body example:

```json
{
  "stub_msservers": ["<stub_msservers>"]
}
```

Response field example:

```json
{
  "_ref": "zone_stub/<object-reference>",
  "stub_msservers": ["<stub_msservers>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-using-srg-associations">
<span id="using-srg-associations"></span><span id="zone-stub-using-srg-associations"></span><span id="zone_stub.using_srg_associations"></span>

<h3 id="field-using-srg-associations"><code>using_srg_associations</code></h3>

<p>This is true if the zone is associated with a shared
record group.</p>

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

<p>The using_srg_associations cannot be updated.</p>
<p>using_srg_associations cannot be written.</p></div>

#### using_srg_associations examples

<div class="field-examples" data-field-example="field-using-srg-associations">

Response field example:

```json
{
  "_ref": "zone_stub/<object-reference>",
  "using_srg_associations": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-view">
<span id="view"></span><span id="zone-stub-view"></span><span id="zone_stub.view"></span>

<h3 id="field-view"><code>view</code></h3>

<p>The name of the DNS view in which the zone resides.
Example “external”.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | The default DNS view |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>The default DNS view</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The view is part of the base object.</p></div>

#### view examples

<div class="field-examples" data-field-example="field-view">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/zone_stub?view=%3Cview%3E
```

Request body example:

```json
{
  "view": "<view>"
}
```

Response field example:

```json
{
  "_ref": "zone_stub/<object-reference>",
  "view": "<view>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-zone-format">
<span id="zone-format"></span><span id="zone-stub-zone-format"></span><span id="zone_stub.zone_format"></span>

<h3 id="field-zone-format"><code>zone_format</code></h3>

<p>Determines the format of this zone.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: FORWARD IPV4 IPV6 |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | FORWARD |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>FORWARD</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The zone_format cannot be updated.</p></div>

#### zone_format examples

<div class="field-examples" data-field-example="field-zone-format">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/zone_stub?zone_format=%3Czone_format%3E
```

Request body example:

```json
{
  "zone_format": "<zone_format>"
}
```

Response field example:

```json
{
  "_ref": "zone_stub/<object-reference>",
  "zone_format": "<zone_format>"
}
```

</div>

</section>

<div class="callout info"><strong>Function calls:</strong> Call object functions with <code>POST</code> and the method-specific <code>_function</code> option. Supply documented input fields either as query arguments or in the request body, but not both. See the <a href="/getting-started/methods/#function-calls">function-call method guide</a> for the general request pattern; the function sections below remain the authoritative source for object-specific inputs, outputs, and restrictions.</div>

<section id="function-calls">
<h2>Function Calls</h2>
<section id="lock-unlock-zone">
<a id="zone-stub-lock-unlock-zone"></a><h3>lock_unlock_zone</h3>
<p>This function is used to lock or unlock a zone to prevent
other administrators from making conflicting changes.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>operation</strong> ( String. Valid values are: “LOCK”, “UNLOCK” ). This parameter is mandatory.
The operation to perform.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-833-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-833-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-833-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-833-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-833-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-833-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-833-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-833-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-833-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-833-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-833-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-833-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-833-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-833-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/zone_stub?_return_fields=fqdn%2Cstub_from%2Cview&_max_results=25"
```

</div>
<div id="tabs-833-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-833-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/zone_stub?_return_fields=fqdn%2Cstub_from%2Cview&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-833-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-833-python-tab" data-language="python">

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
    "zone_stub",
    params={"_return_fields": "fqdn,stub_from,view", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-833-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-833-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/zone_stub?_return_fields=fqdn%2Cstub_from%2Cview&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-833-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-833-go-tab" data-language="go">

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

    object := newWAPIObject("zone_stub", []string{"fqdn", "stub_from", "view"}, nil)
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
<div id="tabs-833-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-833-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/zone_stub", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "fqdn,stub_from,view"), ("_max_results", "25")])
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
https://GRID_HOST/wapi/v2.13.7/zone_stub?comment%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

### Create example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-834-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-834-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-834-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-834-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-834-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-834-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-834-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-834-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-834-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-834-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-834-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-834-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-834-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-834-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "fqdn": "<fqdn>",   "stub_from": "<stub_from>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/zone_stub"
```

</div>
<div id="tabs-834-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-834-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "fqdn": "<fqdn>",   "stub_from": "<stub_from>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/zone_stub"
```

</div>
<div id="tabs-834-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-834-python-tab" data-language="python">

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
  "fqdn": "<fqdn>",
  "stub_from": "<stub_from>"
}

# Create operations target the object collection endpoint.
response = wapi.post("zone_stub", json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-834-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-834-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "fqdn": "<fqdn>",
  "stub_from": "<stub_from>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/zone_stub"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-834-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-834-go-tab" data-language="go">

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
  "fqdn": "<fqdn>",
  "stub_from": "<stub_from>"
}`
    payload := map[string]interface{}{}
    if err := json.Unmarshal([]byte(payloadJSON), &payload); err != nil {
        panic(err)
    }

    object := newWAPIObject("zone_stub", nil, payload)
    ref, err := conn.CreateObject(object)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-834-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-834-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/zone_stub", host);
    let payload: Value = serde_json::from_str(r#"{
  "fqdn": "<fqdn>",
  "stub_from": "<stub_from>"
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
<button id="tabs-835-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-835-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-835-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-835-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-835-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-835-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-835-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-835-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-835-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-835-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-835-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-835-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-835-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-835-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "comment": "<comment>",   "disable": true }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-835-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-835-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "comment": "<comment>",   "disable": true }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-835-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-835-python-tab" data-language="python">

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
  "disable": True
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-835-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-835-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "comment": "<comment>",
  "disable": true
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-835-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-835-go-tab" data-language="go">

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
  "disable": true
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
<div id="tabs-835-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-835-rust-tab" data-language="rust">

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
  "disable": true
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
<button id="tabs-836-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-836-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-836-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-836-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-836-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-836-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-836-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-836-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-836-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-836-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-836-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-836-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-836-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-836-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-836-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-836-bash-tab" data-language="bash">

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
<div id="tabs-836-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-836-python-tab" data-language="python">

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
<div id="tabs-836-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-836-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-836-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-836-go-tab" data-language="go">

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
<div id="tabs-836-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-836-rust-tab" data-language="rust">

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
    "_ref": "zone_stub/<object-reference>",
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
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>disable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>disable_forwarding</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>display_domain</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns_fqdn</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>extattrs</p></td>
<td><p>Extattr</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>ext</p></td>
</tr>
<tr class="row-odd"><td><p>external_ns_group</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>fqdn</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-odd"><td><p>locked</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>locked_by</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>mask_prefix</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>mgm_private</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>mgm_private_overridable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ms_ad_integrated</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ms_ddns_mode</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ms_managed</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ms_read_only</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ms_sync_master_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ns_group</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>parent</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>prefix</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>soa_email</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>soa_expire</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>soa_mname</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>soa_negative_ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>soa_refresh</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>soa_retry</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>soa_serial_number</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>stub_from</p></td>
<td><p>[struct]</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>stub_members</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>stub_msservers</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>using_srg_associations</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>zone_format</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
