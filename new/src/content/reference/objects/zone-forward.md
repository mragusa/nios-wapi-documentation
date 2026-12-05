---
layout: "layouts/object.njk"
title: "zone_forward : DNS Forward Zone object."
objectName: "zone_forward"
objectTitle: "DNS Forward Zone object"
description: "When you want to forward queries for data in a particular zone, define the zone as a forward zone and specify one or more name servers that can resolve queries for the zone. For example, define a forward zone so that the NIOS appliance forwards queries about a partners internal site to a name server, which the partner hosts, configured just for other partners to access."
sourcePath: "objects/zone_forward.html"
permalink: "/reference/objects/zone-forward/index.html"
---

<span id="module-zone_forward"></span><span id="zone-forward-dns-forward-zone-object"></span>

## Object reference

<p>References to zone_forward are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of a DNS Forward Zone object reference has the following
components:</p>
<blockquote><ul>
<li><p>FQDN of the zone</p></li>
<li><p>Name of the view</p></li>
</ul>
</blockquote>
<p>Example: zone_forward/ZG5zLmhvc3QkLZhd3QuaDE:zone.com/default</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/zone_forward` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/zone_forward` | Create operation against the object collection. Request body contains writable fields. |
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

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`address`](#field-address) | String. | Optional/conditional | Yes | No | No |
| [`comment`](#field-comment) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`disable`](#field-disable) | Bool. | Optional/conditional | Yes | Yes | No |
| [`disable_ns_generation`](#field-disable-ns-generation) | Bool. | Optional/conditional | Yes | Yes | No |
| [`display_domain`](#field-display-domain) | String. | Optional/conditional | Yes | No | No |
| [`dns_fqdn`](#field-dns-fqdn) | String. | Optional/conditional | Yes | No | No |
| [`extattrs`](#field-extattrs) | Extensible attributes. This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. | Optional/conditional | Yes | Yes | Yes |
| [`external_ns_group`](#field-external-ns-group) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`forward_to`](#field-forward-to) | An <a href="/reference/structs/#struct-extserver">External Server</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`forwarders_only`](#field-forwarders-only) | Bool. | Optional/conditional | Yes | Yes | No |
| [`forwarding_servers`](#field-forwarding-servers) | A <a href="/reference/structs/#struct-forwardingmemberserver">Forwarding Member Server</a> struct array. | Optional/conditional | Yes | Yes | No |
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
| [`using_srg_associations`](#field-using-srg-associations) | Bool. | Optional/conditional | Yes | No | No |
| [`view`](#field-view) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`zone_format`](#field-zone-format) | String. Valid values are: FORWARD IPV4 IPV6 | Optional/conditional | Yes | Yes | Yes |

<section class="field-detail" aria-labelledby="field-address">
<span id="address"></span><span id="zone-forward-address"></span><span id="zone_forward.address"></span>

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
  "_ref": "zone_forward/<object-reference>",
  "address": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="zone-forward-comment"></span><span id="zone_forward.comment"></span>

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
GET https://<host>/wapi/v2.13.7/zone_forward?comment=%3Ccomment%3E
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
  "_ref": "zone_forward/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disable">
<span id="disable"></span><span id="zone-forward-disable"></span><span id="zone_forward.disable"></span>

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
  "_ref": "zone_forward/<object-reference>",
  "disable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disable-ns-generation">
<span id="disable-ns-generation"></span><span id="zone-forward-disable-ns-generation"></span><span id="zone_forward.disable_ns_generation"></span>

<h3 id="field-disable-ns-generation"><code>disable_ns_generation</code></h3>

<p>Determines whether a auto-generation of NS records
in parent zone is disabled or not. When this is set
to False, the auto-generation is enabled.</p>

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



#### disable_ns_generation examples

<div class="field-examples" data-field-example="field-disable-ns-generation">

Request body example:

```json
{
  "disable_ns_generation": true
}
```

Response field example:

```json
{
  "_ref": "zone_forward/<object-reference>",
  "disable_ns_generation": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-display-domain">
<span id="display-domain"></span><span id="zone-forward-display-domain"></span><span id="zone_forward.display_domain"></span>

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
  "_ref": "zone_forward/<object-reference>",
  "display_domain": "<display_domain>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-fqdn">
<span id="dns-fqdn"></span><span id="zone-forward-dns-fqdn"></span><span id="zone_forward.dns_fqdn"></span>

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
  "_ref": "zone_forward/<object-reference>",
  "dns_fqdn": "<dns_fqdn>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-extattrs">
<span id="extattrs"></span><span id="zone-forward-extattrs"></span><span id="zone_forward.extattrs"></span>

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
GET https://<host>/wapi/v2.13.7/zone_forward?extattrs=%3Cextattrs%3E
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
  "_ref": "zone_forward/<object-reference>",
  "extattrs": {"<attribute-name>": {"value": "<value>"}}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-external-ns-group">
<span id="external-ns-group"></span><span id="zone-forward-external-ns-group"></span><span id="zone_forward.external_ns_group"></span>

<h3 id="field-external-ns-group"><code>external_ns_group</code></h3>

<p>A forward stub server name server group.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>The external_ns_group is part of the base object.</p></div>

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
  "_ref": "zone_forward/<object-reference>",
  "external_ns_group": "<external_ns_group>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-forward-to">
<span id="forward-to"></span><span id="zone-forward-forward-to"></span><span id="zone_forward.forward_to"></span>

<h3 id="field-forward-to"><code>forward_to</code></h3>

<p>The information for the remote name servers to which
you want the Infoblox appliance to forward queries
for a specified domain name.</p>

| Attribute | Value |
|---|---|
| Type | An <a href="/reference/structs/#struct-extserver">External Server</a> struct array. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The forward_to is part of the base object.</p></div>

#### forward_to examples

<div class="field-examples" data-field-example="field-forward-to">

Request body example:

```json
{
  "forward_to": ["<forward_to>"]
}
```

Response field example:

```json
{
  "_ref": "zone_forward/<object-reference>",
  "forward_to": ["<forward_to>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-forwarders-only">
<span id="forwarders-only"></span><span id="zone-forward-forwarders-only"></span><span id="zone_forward.forwarders_only"></span>

<h3 id="field-forwarders-only"><code>forwarders_only</code></h3>

<p>Determines if the appliance sends queries to forwarders only,
and not to other internal or Internet root servers.</p>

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



#### forwarders_only examples

<div class="field-examples" data-field-example="field-forwarders-only">

Request body example:

```json
{
  "forwarders_only": true
}
```

Response field example:

```json
{
  "_ref": "zone_forward/<object-reference>",
  "forwarders_only": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-forwarding-servers">
<span id="forwarding-servers"></span><span id="zone-forward-forwarding-servers"></span><span id="zone_forward.forwarding_servers"></span>

<h3 id="field-forwarding-servers"><code>forwarding_servers</code></h3>

<p>The information for the Grid members to
which you want the Infoblox appliance to forward
queries for a specified domain name.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-forwardingmemberserver">Forwarding Member Server</a> struct array. |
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



#### forwarding_servers examples

<div class="field-examples" data-field-example="field-forwarding-servers">

Request body example:

```json
{
  "forwarding_servers": ["<forwarding_servers>"]
}
```

Response field example:

```json
{
  "_ref": "zone_forward/<object-reference>",
  "forwarding_servers": ["<forwarding_servers>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-fqdn">
<span id="fqdn"></span><span id="zone-forward-fqdn"></span><span id="zone_forward.fqdn"></span>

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
GET https://<host>/wapi/v2.13.7/zone_forward?fqdn=%3Cfqdn%3E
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
  "_ref": "zone_forward/<object-reference>",
  "fqdn": "<fqdn>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-locked">
<span id="locked"></span><span id="zone-forward-locked"></span><span id="zone_forward.locked"></span>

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
  "_ref": "zone_forward/<object-reference>",
  "locked": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-locked-by">
<span id="locked-by"></span><span id="zone-forward-locked-by"></span><span id="zone_forward.locked_by"></span>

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
  "_ref": "zone_forward/<object-reference>",
  "locked_by": "<locked_by>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-mask-prefix">
<span id="mask-prefix"></span><span id="zone-forward-mask-prefix"></span><span id="zone_forward.mask_prefix"></span>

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
  "_ref": "zone_forward/<object-reference>",
  "mask_prefix": "<mask_prefix>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-mgm-private">
<span id="mgm-private"></span><span id="zone-forward-mgm-private"></span><span id="zone_forward.mgm_private"></span>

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
  "_ref": "zone_forward/<object-reference>",
  "mgm_private": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-mgm-private-overridable">
<span id="mgm-private-overridable"></span><span id="zone-forward-mgm-private-overridable"></span><span id="zone_forward.mgm_private_overridable"></span>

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
  "_ref": "zone_forward/<object-reference>",
  "mgm_private_overridable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-ad-integrated">
<span id="ms-ad-integrated"></span><span id="zone-forward-ms-ad-integrated"></span><span id="zone_forward.ms_ad_integrated"></span>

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
  "_ref": "zone_forward/<object-reference>",
  "ms_ad_integrated": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-ddns-mode">
<span id="ms-ddns-mode"></span><span id="zone-forward-ms-ddns-mode"></span><span id="zone_forward.ms_ddns_mode"></span>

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
  "_ref": "zone_forward/<object-reference>",
  "ms_ddns_mode": "<ms_ddns_mode>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-managed">
<span id="ms-managed"></span><span id="zone-forward-ms-managed"></span><span id="zone_forward.ms_managed"></span>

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
  "_ref": "zone_forward/<object-reference>",
  "ms_managed": "<ms_managed>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-read-only">
<span id="ms-read-only"></span><span id="zone-forward-ms-read-only"></span><span id="zone_forward.ms_read_only"></span>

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
  "_ref": "zone_forward/<object-reference>",
  "ms_read_only": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-sync-master-name">
<span id="ms-sync-master-name"></span><span id="zone-forward-ms-sync-master-name"></span><span id="zone_forward.ms_sync_master_name"></span>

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
  "_ref": "zone_forward/<object-reference>",
  "ms_sync_master_name": "<ms_sync_master_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ns-group">
<span id="ns-group"></span><span id="zone-forward-ns-group"></span><span id="zone_forward.ns_group"></span>

<h3 id="field-ns-group"><code>ns_group</code></h3>

<p>A forwarding member name server group.</p>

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
  "_ref": "zone_forward/<object-reference>",
  "ns_group": "<ns_group>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-parent">
<span id="parent"></span><span id="zone-forward-parent"></span><span id="zone_forward.parent"></span>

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
GET https://<host>/wapi/v2.13.7/zone_forward?parent=%3Cparent%3E
```

Response field example:

```json
{
  "_ref": "zone_forward/<object-reference>",
  "parent": "<parent>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-prefix">
<span id="prefix"></span><span id="zone-forward-prefix"></span><span id="zone_forward.prefix"></span>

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
  "_ref": "zone_forward/<object-reference>",
  "prefix": "<prefix>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-using-srg-associations">
<span id="using-srg-associations"></span><span id="zone-forward-using-srg-associations"></span><span id="zone_forward.using_srg_associations"></span>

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
  "_ref": "zone_forward/<object-reference>",
  "using_srg_associations": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-view">
<span id="view"></span><span id="zone-forward-view"></span><span id="zone_forward.view"></span>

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
GET https://<host>/wapi/v2.13.7/zone_forward?view=%3Cview%3E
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
  "_ref": "zone_forward/<object-reference>",
  "view": "<view>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-zone-format">
<span id="zone-format"></span><span id="zone-forward-zone-format"></span><span id="zone_forward.zone_format"></span>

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
GET https://<host>/wapi/v2.13.7/zone_forward?zone_format=%3Czone_format%3E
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
  "_ref": "zone_forward/<object-reference>",
  "zone_format": "<zone_format>"
}
```

</div>

</section>

<div class="callout info"><strong>Function calls:</strong> Call object functions with <code>POST</code> and the method-specific <code>_function</code> option. Supply documented input fields either as query arguments or in the request body, but not both. See the <a href="/getting-started/methods/#function-calls">function-call method guide</a> for the general request pattern; the function sections below remain the authoritative source for object-specific inputs, outputs, and restrictions.</div>

<section id="function-calls">
<h2>Function Calls</h2>
<section id="lock-unlock-zone">
<a id="zone-forward-lock-unlock-zone"></a><h3>lock_unlock_zone</h3>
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
<button id="tabs-825-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-825-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-825-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-825-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-825-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-825-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-825-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-825-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-825-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-825-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-825-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-825-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-825-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-825-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/zone_forward?_return_fields=external_ns_group%2Cforward_to%2Cfqdn%2Cview&_max_results=25"
```

</div>
<div id="tabs-825-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-825-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/zone_forward?_return_fields=external_ns_group%2Cforward_to%2Cfqdn%2Cview&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-825-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-825-python-tab" data-language="python">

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
    "zone_forward",
    params={"_return_fields": "external_ns_group,forward_to,fqdn,view", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-825-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-825-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/zone_forward?_return_fields=external_ns_group%2Cforward_to%2Cfqdn%2Cview&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-825-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-825-go-tab" data-language="go">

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

    object := newWAPIObject("zone_forward", []string{"external_ns_group", "forward_to", "fqdn", "view"}, nil)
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
<div id="tabs-825-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-825-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/zone_forward", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "external_ns_group,forward_to,fqdn,view"), ("_max_results", "25")])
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
https://GRID_HOST/wapi/v2.13.7/zone_forward?comment%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

### Create example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-826-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-826-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-826-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-826-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-826-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-826-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-826-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-826-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-826-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-826-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-826-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-826-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-826-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-826-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "fqdn": "<fqdn>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/zone_forward"
```

</div>
<div id="tabs-826-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-826-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "fqdn": "<fqdn>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/zone_forward"
```

</div>
<div id="tabs-826-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-826-python-tab" data-language="python">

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
  "fqdn": "<fqdn>"
}

# Create operations target the object collection endpoint.
response = wapi.post("zone_forward", json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-826-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-826-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "fqdn": "<fqdn>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/zone_forward"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-826-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-826-go-tab" data-language="go">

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
  "fqdn": "<fqdn>"
}`
    payload := map[string]interface{}{}
    if err := json.Unmarshal([]byte(payloadJSON), &payload); err != nil {
        panic(err)
    }

    object := newWAPIObject("zone_forward", nil, payload)
    ref, err := conn.CreateObject(object)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-826-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-826-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/zone_forward", host);
    let payload: Value = serde_json::from_str(r#"{
  "fqdn": "<fqdn>"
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
<button id="tabs-827-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-827-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-827-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-827-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-827-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-827-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-827-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-827-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-827-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-827-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-827-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-827-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-827-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-827-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "comment": "<comment>",   "disable": true }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-827-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-827-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "comment": "<comment>",   "disable": true }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-827-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-827-python-tab" data-language="python">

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
<div id="tabs-827-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-827-powershell-tab" data-language="powershell">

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
<div id="tabs-827-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-827-go-tab" data-language="go">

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
<div id="tabs-827-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-827-rust-tab" data-language="rust">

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
<button id="tabs-828-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-828-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-828-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-828-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-828-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-828-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-828-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-828-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-828-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-828-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-828-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-828-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-828-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-828-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-828-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-828-bash-tab" data-language="bash">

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
<div id="tabs-828-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-828-python-tab" data-language="python">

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
<div id="tabs-828-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-828-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-828-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-828-go-tab" data-language="go">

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
<div id="tabs-828-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-828-rust-tab" data-language="rust">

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
    "_ref": "zone_forward/<object-reference>",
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
<tr class="row-odd"><td><p>disable_ns_generation</p></td>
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
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>forward_to</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>forwarders_only</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>forwarding_servers</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>fqdn</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>locked</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>locked_by</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>mask_prefix</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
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
<tr class="row-odd"><td><p>ms_ad_integrated</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ms_ddns_mode</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ms_managed</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ms_read_only</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ms_sync_master_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ns_group</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>parent</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>prefix</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>using_srg_associations</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>zone_format</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
