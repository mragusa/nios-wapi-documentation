---
layout: "layouts/object.njk"
title: "zone_rp : DNS Response Policy Zone object."
objectName: "zone_rp"
objectTitle: "DNS Response Policy Zone object"
description: "DNS RPZs (Response Policy Zones), a technology developed by ISC (Internet System Consortium) for allowing reputable sources to dynamically communicate domain name reputation so you can implement policy controls for DNS lookups. You can configure RPZs and define RPZ rules to block DNS resolution for malicious or unauthorized domain names, or redirect clients to a walled garden by substituting responses. You can assign actions to RPZ rules. For example, abc.com can have an action of pass thru or substitute (domain) with the domain xyz.com. You can also configure a Grid member to act as a lead secondary that receives RPZ updates from external reputation sources and redistributes the updates to other Grid members."
sourcePath: "objects/zone_rp.html"
permalink: "/reference/objects/zone-rp/index.html"
---

<span id="module-zone_rp"></span><span id="zone-rp-dns-response-policy-zone-object"></span>

## Object reference

<dl>
<dt>References to zone_rp are <a href="/getting-started/overview/#glossary-references">object references</a>.</dt><dd><p>The <em>name</em> part of a DNS Response Policy Zone object reference has
the following components:</p>
<blockquote><ul>
<li><p>FQDN of the zone</p></li>
<li><p>Name of the view</p></li>
</ul>
</blockquote>
<p>Example: zone_rp/ZG5zLmJpbmRfY25h:some.name.com/myview</p>
</dd>
</dl>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/zone_rp` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/zone_rp` | Create operation against the object collection. Request body contains writable fields. |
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
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

- `fqdn`
- `substitute_name`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`address`](#field-address) | String. | Optional/conditional | Yes | No | No |
| [`comment`](#field-comment) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`disable`](#field-disable) | Bool. | Optional/conditional | Yes | Yes | No |
| [`display_domain`](#field-display-domain) | String. | Optional/conditional | Yes | No | No |
| [`dns_soa_email`](#field-dns-soa-email) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`extattrs`](#field-extattrs) | Extensible attributes. This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. | Optional/conditional | Yes | Yes | Yes |
| [`external_primaries`](#field-external-primaries) | An <a href="/reference/structs/#struct-extserver">External Server</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`external_secondaries`](#field-external-secondaries) | An <a href="/reference/structs/#struct-extserver">External Server</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`fireeye_rule_mapping`](#field-fireeye-rule-mapping) | A <a href="/reference/structs/#struct-fireeye-rulemapping">Fireeye Rule Mapping</a> struct. | Optional/conditional | Yes | Yes | No |
| [`fqdn`](#field-fqdn) | String. Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`grid_primary`](#field-grid-primary) | A <a href="/reference/structs/#struct-memberserver">Member Server</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`grid_secondaries`](#field-grid-secondaries) | A <a href="/reference/structs/#struct-memberserver">Member Server</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`locked`](#field-locked) | Bool. | Optional/conditional | Yes | Yes | No |
| [`locked_by`](#field-locked-by) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`log_rpz`](#field-log-rpz) | Bool. | Optional/conditional | Yes | Yes | No |
| [`mask_prefix`](#field-mask-prefix) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`member_soa_mnames`](#field-member-soa-mnames) | A <a href="/reference/structs/#struct-gridmember-soamname">Per-master SOA MNAME Information</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`member_soa_serials`](#field-member-soa-serials) | A <a href="/reference/structs/#struct-gridmember-soaserial">Per-master SOA Serial Information</a> struct array. | Optional/conditional | Yes | No | No |
| [`network_view`](#field-network-view) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`ns_group`](#field-ns-group) | String. | Optional/conditional | Yes | Yes | No |
| [`parent`](#field-parent) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`prefix`](#field-prefix) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`primary_type`](#field-primary-type) | String. Valid values are: External Grid None | Optional/conditional | Yes | No | No |
| [`record_name_policy`](#field-record-name-policy) | String. | Optional/conditional | Yes | Yes | No |
| [`rpz_drop_ip_rule_enabled`](#field-rpz-drop-ip-rule-enabled) | Bool. | Optional/conditional | Yes | Yes | No |
| [`rpz_drop_ip_rule_min_prefix_length_ipv4`](#field-rpz-drop-ip-rule-min-prefix-length-ipv4) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`rpz_drop_ip_rule_min_prefix_length_ipv6`](#field-rpz-drop-ip-rule-min-prefix-length-ipv6) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`rpz_last_updated_time`](#field-rpz-last-updated-time) | Timestamp. | Optional/conditional | Yes | No | No |
| [`rpz_policy`](#field-rpz-policy) | String. Valid values are: DISABLED GIVEN NODATA NXDOMAIN PASSTHRU SUBSTITUTE | Optional/conditional | Yes | Yes | No |
| [`rpz_priority`](#field-rpz-priority) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`rpz_priority_end`](#field-rpz-priority-end) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`rpz_severity`](#field-rpz-severity) | String. Valid values are: CRITICAL INFORMATIONAL MAJOR WARNING | Optional/conditional | Yes | Yes | No |
| [`rpz_type`](#field-rpz-type) | String. Valid values are: FEED FIREEYE LOCAL | Optional/conditional | Yes | Yes | No |
| [`set_soa_serial_number`](#field-set-soa-serial-number) | Bool. | Optional/conditional | No | Yes | No |
| [`soa_default_ttl`](#field-soa-default-ttl) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`soa_email`](#field-soa-email) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`soa_expire`](#field-soa-expire) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`soa_negative_ttl`](#field-soa-negative-ttl) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`soa_refresh`](#field-soa-refresh) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`soa_retry`](#field-soa-retry) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`soa_serial_number`](#field-soa-serial-number) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`substitute_name`](#field-substitute-name) | String. Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | No |
| [`use_external_primary`](#field-use-external-primary) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_grid_zone_timer`](#field-use-grid-zone-timer) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_log_rpz`](#field-use-log-rpz) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_record_name_policy`](#field-use-record-name-policy) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_rpz_drop_ip_rule`](#field-use-rpz-drop-ip-rule) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_soa_email`](#field-use-soa-email) | Bool. | Optional/conditional | Yes | Yes | No |
| [`view`](#field-view) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |

<section class="field-detail" aria-labelledby="field-address">
<span id="address"></span><span id="zone-rp-address"></span><span id="zone_rp.address"></span>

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
  "_ref": "zone_rp/<object-reference>",
  "address": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="zone-rp-comment"></span><span id="zone_rp.comment"></span>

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
GET https://<host>/wapi/v2.13.7/zone_rp?comment=%3Ccomment%3E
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
  "_ref": "zone_rp/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disable">
<span id="disable"></span><span id="zone-rp-disable"></span><span id="zone_rp.disable"></span>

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
  "_ref": "zone_rp/<object-reference>",
  "disable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-display-domain">
<span id="display-domain"></span><span id="zone-rp-display-domain"></span><span id="zone_rp.display_domain"></span>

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
  "_ref": "zone_rp/<object-reference>",
  "display_domain": "<display_domain>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-soa-email">
<span id="dns-soa-email"></span><span id="zone-rp-dns-soa-email"></span><span id="zone_rp.dns_soa_email"></span>

<h3 id="field-dns-soa-email"><code>dns_soa_email</code></h3>

<p>The SOA email for the zone in punycode format.</p>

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

<p>The dns_soa_email cannot be updated.</p>
<p>dns_soa_email cannot be written.</p></div>

#### dns_soa_email examples

<div class="field-examples" data-field-example="field-dns-soa-email">

Response field example:

```json
{
  "_ref": "zone_rp/<object-reference>",
  "dns_soa_email": "<dns_soa_email>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-extattrs">
<span id="extattrs"></span><span id="zone-rp-extattrs"></span><span id="zone_rp.extattrs"></span>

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
GET https://<host>/wapi/v2.13.7/zone_rp?extattrs=%3Cextattrs%3E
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
  "_ref": "zone_rp/<object-reference>",
  "extattrs": {"<attribute-name>": {"value": "<value>"}}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-external-primaries">
<span id="external-primaries"></span><span id="zone-rp-external-primaries"></span><span id="zone_rp.external_primaries"></span>

<h3 id="field-external-primaries"><code>external_primaries</code></h3>

<p>The list of external primary servers.</p>

| Attribute | Value |
|---|---|
| Type | An <a href="/reference/structs/#struct-extserver">External Server</a> struct array. |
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



#### external_primaries examples

<div class="field-examples" data-field-example="field-external-primaries">

Request body example:

```json
{
  "external_primaries": ["<external_primaries>"]
}
```

Response field example:

```json
{
  "_ref": "zone_rp/<object-reference>",
  "external_primaries": ["<external_primaries>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-external-secondaries">
<span id="external-secondaries"></span><span id="zone-rp-external-secondaries"></span><span id="zone_rp.external_secondaries"></span>

<h3 id="field-external-secondaries"><code>external_secondaries</code></h3>

<p>The list of external secondary servers.</p>

| Attribute | Value |
|---|---|
| Type | An <a href="/reference/structs/#struct-extserver">External Server</a> struct array. |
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



#### external_secondaries examples

<div class="field-examples" data-field-example="field-external-secondaries">

Request body example:

```json
{
  "external_secondaries": ["<external_secondaries>"]
}
```

Response field example:

```json
{
  "_ref": "zone_rp/<object-reference>",
  "external_secondaries": ["<external_secondaries>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-fireeye-rule-mapping">
<span id="fireeye-rule-mapping"></span><span id="zone-rp-fireeye-rule-mapping"></span><span id="zone_rp.fireeye_rule_mapping"></span>

<h3 id="field-fireeye-rule-mapping"><code>fireeye_rule_mapping</code></h3>

<p>Rules to map fireeye alerts.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-fireeye-rulemapping">Fireeye Rule Mapping</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### fireeye_rule_mapping examples

<div class="field-examples" data-field-example="field-fireeye-rule-mapping">

Request body example:

```json
{
  "fireeye_rule_mapping": {"value":"<fireeye_rule_mapping>"}
}
```

Response field example:

```json
{
  "_ref": "zone_rp/<object-reference>",
  "fireeye_rule_mapping": {"value":"<fireeye_rule_mapping>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-fqdn">
<span id="fqdn"></span><span id="zone-rp-fqdn"></span><span id="zone_rp.fqdn"></span>

<h3 id="field-fqdn"><code>fqdn</code></h3>

<p>The name of this DNS zone in <a href="/reference/glossary/#glossary-fqdn">FQDN</a>
format.</p>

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
GET https://<host>/wapi/v2.13.7/zone_rp?fqdn=%3Cfqdn%3E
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
  "_ref": "zone_rp/<object-reference>",
  "fqdn": "<fqdn>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-grid-primary">
<span id="grid-primary"></span><span id="zone-rp-grid-primary"></span><span id="zone_rp.grid_primary"></span>

<h3 id="field-grid-primary"><code>grid_primary</code></h3>

<p>The grid primary servers for this zone.</p>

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



#### grid_primary examples

<div class="field-examples" data-field-example="field-grid-primary">

Request body example:

```json
{
  "grid_primary": ["<grid_primary>"]
}
```

Response field example:

```json
{
  "_ref": "zone_rp/<object-reference>",
  "grid_primary": ["<grid_primary>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-grid-secondaries">
<span id="grid-secondaries"></span><span id="zone-rp-grid-secondaries"></span><span id="zone_rp.grid_secondaries"></span>

<h3 id="field-grid-secondaries"><code>grid_secondaries</code></h3>

<p>The list with Grid members that
are secondary servers for this zone.</p>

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



#### grid_secondaries examples

<div class="field-examples" data-field-example="field-grid-secondaries">

Request body example:

```json
{
  "grid_secondaries": ["<grid_secondaries>"]
}
```

Response field example:

```json
{
  "_ref": "zone_rp/<object-reference>",
  "grid_secondaries": ["<grid_secondaries>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-locked">
<span id="locked"></span><span id="zone-rp-locked"></span><span id="zone_rp.locked"></span>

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
  "_ref": "zone_rp/<object-reference>",
  "locked": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-locked-by">
<span id="locked-by"></span><span id="zone-rp-locked-by"></span><span id="zone_rp.locked_by"></span>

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
  "_ref": "zone_rp/<object-reference>",
  "locked_by": "<locked_by>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-log-rpz">
<span id="log-rpz"></span><span id="zone-rp-log-rpz"></span><span id="zone_rp.log_rpz"></span>

<h3 id="field-log-rpz"><code>log_rpz</code></h3>

<p>Determines whether RPZ logging enabled or not at zone level.
When this is set to False, the logging is disabled.</p>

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

<p>log_rpz is associated with the field <a href="/reference/objects/zone-rp/#zone-rp-use-log-rpz">use_log_rpz</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### log_rpz examples

<div class="field-examples" data-field-example="field-log-rpz">

Request body example:

```json
{
  "log_rpz": true
}
```

Response field example:

```json
{
  "_ref": "zone_rp/<object-reference>",
  "log_rpz": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-mask-prefix">
<span id="mask-prefix"></span><span id="zone-rp-mask-prefix"></span><span id="zone_rp.mask_prefix"></span>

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
  "_ref": "zone_rp/<object-reference>",
  "mask_prefix": "<mask_prefix>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-member-soa-mnames">
<span id="member-soa-mnames"></span><span id="zone-rp-member-soa-mnames"></span><span id="zone_rp.member_soa_mnames"></span>

<h3 id="field-member-soa-mnames"><code>member_soa_mnames</code></h3>

<p>The list of per-member SOA MNAME information.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-gridmember-soamname">Per-master SOA MNAME Information</a> struct array. |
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



#### member_soa_mnames examples

<div class="field-examples" data-field-example="field-member-soa-mnames">

Request body example:

```json
{
  "member_soa_mnames": ["<member_soa_mnames>"]
}
```

Response field example:

```json
{
  "_ref": "zone_rp/<object-reference>",
  "member_soa_mnames": ["<member_soa_mnames>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-member-soa-serials">
<span id="member-soa-serials"></span><span id="zone-rp-member-soa-serials"></span><span id="zone_rp.member_soa_serials"></span>

<h3 id="field-member-soa-serials"><code>member_soa_serials</code></h3>

<p>The list of per-member SOA serial information.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-gridmember-soaserial">Per-master SOA Serial Information</a> struct array. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The member_soa_serials cannot be updated.</p>
<p>member_soa_serials cannot be written.</p></div>

#### member_soa_serials examples

<div class="field-examples" data-field-example="field-member-soa-serials">

Response field example:

```json
{
  "_ref": "zone_rp/<object-reference>",
  "member_soa_serials": ["<member_soa_serials>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-network-view">
<span id="network-view"></span><span id="zone-rp-network-view"></span><span id="zone_rp.network_view"></span>

<h3 id="field-network-view"><code>network_view</code></h3>

<p>The name of the network view in which this zone resides.</p>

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

<p>The network_view cannot be updated.</p>
<p>network_view cannot be written.</p></div>

#### network_view examples

<div class="field-examples" data-field-example="field-network-view">

Response field example:

```json
{
  "_ref": "zone_rp/<object-reference>",
  "network_view": "<network_view>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ns-group">
<span id="ns-group"></span><span id="zone-rp-ns-group"></span><span id="zone_rp.ns_group"></span>

<h3 id="field-ns-group"><code>ns_group</code></h3>

<p>The name server group that serves DNS for this zone.</p>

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
  "_ref": "zone_rp/<object-reference>",
  "ns_group": "<ns_group>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-parent">
<span id="parent"></span><span id="zone-rp-parent"></span><span id="zone_rp.parent"></span>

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
GET https://<host>/wapi/v2.13.7/zone_rp?parent=%3Cparent%3E
```

Response field example:

```json
{
  "_ref": "zone_rp/<object-reference>",
  "parent": "<parent>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-prefix">
<span id="prefix"></span><span id="zone-rp-prefix"></span><span id="zone_rp.prefix"></span>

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
  "_ref": "zone_rp/<object-reference>",
  "prefix": "<prefix>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-primary-type">
<span id="primary-type"></span><span id="zone-rp-primary-type"></span><span id="zone_rp.primary_type"></span>

<h3 id="field-primary-type"><code>primary_type</code></h3>

<p>The type of the primary server.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: External Grid None |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The primary_type cannot be updated.</p>
<p>primary_type cannot be written.</p></div>

#### primary_type examples

<div class="field-examples" data-field-example="field-primary-type">

Response field example:

```json
{
  "_ref": "zone_rp/<object-reference>",
  "primary_type": "<primary_type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-record-name-policy">
<span id="record-name-policy"></span><span id="zone-rp-record-name-policy"></span><span id="zone_rp.record_name_policy"></span>

<h3 id="field-record-name-policy"><code>record_name_policy</code></h3>

<p>The hostname policy for records under this zone.</p>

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

<p>record_name_policy is associated with the field <a href="/reference/objects/zone-rp/#zone-rp-use-record-name-policy">use_record_name_policy</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### record_name_policy examples

<div class="field-examples" data-field-example="field-record-name-policy">

Request body example:

```json
{
  "record_name_policy": "<record_name_policy>"
}
```

Response field example:

```json
{
  "_ref": "zone_rp/<object-reference>",
  "record_name_policy": "<record_name_policy>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-rpz-drop-ip-rule-enabled">
<span id="rpz-drop-ip-rule-enabled"></span><span id="zone-rp-rpz-drop-ip-rule-enabled"></span><span id="zone_rp.rpz_drop_ip_rule_enabled"></span>

<h3 id="field-rpz-drop-ip-rule-enabled"><code>rpz_drop_ip_rule_enabled</code></h3>

<p>Enables the appliance to ignore RPZ-IP triggers with prefix lengths
less than the specified minimum prefix length.</p>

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

<p>rpz_drop_ip_rule_enabled is associated with the field <a href="/reference/objects/zone-rp/#zone-rp-use-rpz-drop-ip-rule">use_rpz_drop_ip_rule</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### rpz_drop_ip_rule_enabled examples

<div class="field-examples" data-field-example="field-rpz-drop-ip-rule-enabled">

Request body example:

```json
{
  "rpz_drop_ip_rule_enabled": true
}
```

Response field example:

```json
{
  "_ref": "zone_rp/<object-reference>",
  "rpz_drop_ip_rule_enabled": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-rpz-drop-ip-rule-min-prefix-length-ipv4">
<span id="rpz-drop-ip-rule-min-prefix-length-ipv4"></span><span id="zone-rp-rpz-drop-ip-rule-min-prefix-length-ipv4"></span><span id="zone_rp.rpz_drop_ip_rule_min_prefix_length_ipv4"></span>

<h3 id="field-rpz-drop-ip-rule-min-prefix-length-ipv4"><code>rpz_drop_ip_rule_min_prefix_length_ipv4</code></h3>

<p>The minimum prefix length for IPv4 RPZ-IP triggers. The appliance
ignores RPZ-IP triggers with prefix lengths less than the specified
minimum IPv4 prefix length.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 29 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>29</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>rpz_drop_ip_rule_min_prefix_length_ipv4 is associated with the field <a href="/reference/objects/zone-rp/#zone-rp-use-rpz-drop-ip-rule">use_rpz_drop_ip_rule</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### rpz_drop_ip_rule_min_prefix_length_ipv4 examples

<div class="field-examples" data-field-example="field-rpz-drop-ip-rule-min-prefix-length-ipv4">

Request body example:

```json
{
  "rpz_drop_ip_rule_min_prefix_length_ipv4": 10
}
```

Response field example:

```json
{
  "_ref": "zone_rp/<object-reference>",
  "rpz_drop_ip_rule_min_prefix_length_ipv4": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-rpz-drop-ip-rule-min-prefix-length-ipv6">
<span id="rpz-drop-ip-rule-min-prefix-length-ipv6"></span><span id="zone-rp-rpz-drop-ip-rule-min-prefix-length-ipv6"></span><span id="zone_rp.rpz_drop_ip_rule_min_prefix_length_ipv6"></span>

<h3 id="field-rpz-drop-ip-rule-min-prefix-length-ipv6"><code>rpz_drop_ip_rule_min_prefix_length_ipv6</code></h3>

<p>The minimum prefix length for IPv6 RPZ-IP triggers. The appliance
ignores RPZ-IP triggers with prefix lengths less than the specified
minimum IPv6 prefix length.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 112 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>112</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>rpz_drop_ip_rule_min_prefix_length_ipv6 is associated with the field <a href="/reference/objects/zone-rp/#zone-rp-use-rpz-drop-ip-rule">use_rpz_drop_ip_rule</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### rpz_drop_ip_rule_min_prefix_length_ipv6 examples

<div class="field-examples" data-field-example="field-rpz-drop-ip-rule-min-prefix-length-ipv6">

Request body example:

```json
{
  "rpz_drop_ip_rule_min_prefix_length_ipv6": 10
}
```

Response field example:

```json
{
  "_ref": "zone_rp/<object-reference>",
  "rpz_drop_ip_rule_min_prefix_length_ipv6": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-rpz-last-updated-time">
<span id="rpz-last-updated-time"></span><span id="zone-rp-rpz-last-updated-time"></span><span id="zone_rp.rpz_last_updated_time"></span>

<h3 id="field-rpz-last-updated-time"><code>rpz_last_updated_time</code></h3>

<p>The timestamp of the last update for zone data.</p>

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

<p>The rpz_last_updated_time cannot be updated.</p>
<p>rpz_last_updated_time cannot be written.</p></div>

#### rpz_last_updated_time examples

<div class="field-examples" data-field-example="field-rpz-last-updated-time">

Response field example:

```json
{
  "_ref": "zone_rp/<object-reference>",
  "rpz_last_updated_time": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-rpz-policy">
<span id="rpz-policy"></span><span id="zone-rp-rpz-policy"></span><span id="zone_rp.rpz_policy"></span>

<h3 id="field-rpz-policy"><code>rpz_policy</code></h3>

<p>The response policy zone override policy.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: DISABLED GIVEN NODATA NXDOMAIN PASSTHRU SUBSTITUTE |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | GIVEN |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>GIVEN</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### rpz_policy examples

<div class="field-examples" data-field-example="field-rpz-policy">

Request body example:

```json
{
  "rpz_policy": "<rpz_policy>"
}
```

Response field example:

```json
{
  "_ref": "zone_rp/<object-reference>",
  "rpz_policy": "<rpz_policy>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-rpz-priority">
<span id="rpz-priority"></span><span id="zone-rp-rpz-priority"></span><span id="zone_rp.rpz_priority"></span>

<h3 id="field-rpz-priority"><code>rpz_priority</code></h3>

<p>The priority of this response policy zone.</p>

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

<p>The rpz_priority cannot be updated.</p>
<p>rpz_priority cannot be written.</p></div>

#### rpz_priority examples

<div class="field-examples" data-field-example="field-rpz-priority">

Response field example:

```json
{
  "_ref": "zone_rp/<object-reference>",
  "rpz_priority": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-rpz-priority-end">
<span id="rpz-priority-end"></span><span id="zone-rp-rpz-priority-end"></span><span id="zone_rp.rpz_priority_end"></span>

<h3 id="field-rpz-priority-end"><code>rpz_priority_end</code></h3>

<p>This number is for UI to identify the end of qualified
zone list.</p>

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

<p>The rpz_priority_end cannot be updated.</p>
<p>rpz_priority_end cannot be written.</p></div>

#### rpz_priority_end examples

<div class="field-examples" data-field-example="field-rpz-priority-end">

Response field example:

```json
{
  "_ref": "zone_rp/<object-reference>",
  "rpz_priority_end": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-rpz-severity">
<span id="rpz-severity"></span><span id="zone-rp-rpz-severity"></span><span id="zone_rp.rpz_severity"></span>

<h3 id="field-rpz-severity"><code>rpz_severity</code></h3>

<p>The severity of this response policy zone.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: CRITICAL INFORMATIONAL MAJOR WARNING |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | MAJOR |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>MAJOR</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### rpz_severity examples

<div class="field-examples" data-field-example="field-rpz-severity">

Request body example:

```json
{
  "rpz_severity": "<rpz_severity>"
}
```

Response field example:

```json
{
  "_ref": "zone_rp/<object-reference>",
  "rpz_severity": "<rpz_severity>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-rpz-type">
<span id="rpz-type"></span><span id="zone-rp-rpz-type"></span><span id="zone_rp.rpz_type"></span>

<h3 id="field-rpz-type"><code>rpz_type</code></h3>

<p>The type of rpz zone.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: FEED FIREEYE LOCAL |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | LOCAL |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>LOCAL</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The rpz_type cannot be updated.</p></div>

#### rpz_type examples

<div class="field-examples" data-field-example="field-rpz-type">

Request body example:

```json
{
  "rpz_type": "<rpz_type>"
}
```

Response field example:

```json
{
  "_ref": "zone_rp/<object-reference>",
  "rpz_type": "<rpz_type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-set-soa-serial-number">
<span id="set-soa-serial-number"></span><span id="zone-rp-set-soa-serial-number"></span><span id="zone_rp.set_soa_serial_number"></span>

<h3 id="field-set-soa-serial-number"><code>set_soa_serial_number</code></h3>

<p>The serial number in the SOA record incrementally changes every
time the record is modified. The Infoblox appliance allows you
to change the serial number (in the SOA record) for the primary
server so it is higher than the secondary server, thereby
ensuring zone transfers come from the primary server (as they
should). To change the serial number you need to set a new value
at “soa_serial_number” and pass “set_soa_serial_number” as True.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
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

<p>set_soa_serial_number is not readable.</p></div>

#### set_soa_serial_number examples

<div class="field-examples" data-field-example="field-set-soa-serial-number">

Request body example:

```json
{
  "set_soa_serial_number": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-soa-default-ttl">
<span id="soa-default-ttl"></span><span id="zone-rp-soa-default-ttl"></span><span id="zone_rp.soa_default_ttl"></span>

<h3 id="field-soa-default-ttl"><code>soa_default_ttl</code></h3>

<p>The Time to Live (TTL) value of the SOA record of this zone.
This value is the number of seconds that data is cached.</p>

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

<p>soa_default_ttl is associated with the field <a href="/reference/objects/zone-rp/#zone-rp-use-grid-zone-timer">use_grid_zone_timer</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### soa_default_ttl examples

<div class="field-examples" data-field-example="field-soa-default-ttl">

Request body example:

```json
{
  "soa_default_ttl": 10
}
```

Response field example:

```json
{
  "_ref": "zone_rp/<object-reference>",
  "soa_default_ttl": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-soa-email">
<span id="soa-email"></span><span id="zone-rp-soa-email"></span><span id="zone_rp.soa_email"></span>

<h3 id="field-soa-email"><code>soa_email</code></h3>

<p>The SOA email value for this zone.
This value can be in unicode format.</p>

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

<p>soa_email is associated with the field <a href="/reference/objects/zone-rp/#zone-rp-use-soa-email">use_soa_email</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### soa_email examples

<div class="field-examples" data-field-example="field-soa-email">

Request body example:

```json
{
  "soa_email": "<soa_email>"
}
```

Response field example:

```json
{
  "_ref": "zone_rp/<object-reference>",
  "soa_email": "<soa_email>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-soa-expire">
<span id="soa-expire"></span><span id="zone-rp-soa-expire"></span><span id="zone_rp.soa_expire"></span>

<h3 id="field-soa-expire"><code>soa_expire</code></h3>

<p>This setting defines the amount of time, in seconds, after which
the secondary server stops giving out answers about the zone
because the zone data is too old to be useful. The default is
one week.</p>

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

<p>soa_expire is associated with the field <a href="/reference/objects/zone-rp/#zone-rp-use-grid-zone-timer">use_grid_zone_timer</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### soa_expire examples

<div class="field-examples" data-field-example="field-soa-expire">

Request body example:

```json
{
  "soa_expire": 10
}
```

Response field example:

```json
{
  "_ref": "zone_rp/<object-reference>",
  "soa_expire": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-soa-negative-ttl">
<span id="soa-negative-ttl"></span><span id="zone-rp-soa-negative-ttl"></span><span id="zone_rp.soa_negative_ttl"></span>

<h3 id="field-soa-negative-ttl"><code>soa_negative_ttl</code></h3>

<p>The negative Time to Live (TTL) value of the SOA of the zone
indicates how long a secondary server can cache data for “Does
Not Respond” responses.</p>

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

<p>soa_negative_ttl is associated with the field <a href="/reference/objects/zone-rp/#zone-rp-use-grid-zone-timer">use_grid_zone_timer</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### soa_negative_ttl examples

<div class="field-examples" data-field-example="field-soa-negative-ttl">

Request body example:

```json
{
  "soa_negative_ttl": 10
}
```

Response field example:

```json
{
  "_ref": "zone_rp/<object-reference>",
  "soa_negative_ttl": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-soa-refresh">
<span id="soa-refresh"></span><span id="zone-rp-soa-refresh"></span><span id="zone_rp.soa_refresh"></span>

<h3 id="field-soa-refresh"><code>soa_refresh</code></h3>

<p>This indicates the interval at which a secondary server sends a
message to the primary server for a zone to check that its data
is current, and retrieve fresh data if it is not.</p>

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

<p>soa_refresh is associated with the field <a href="/reference/objects/zone-rp/#zone-rp-use-grid-zone-timer">use_grid_zone_timer</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### soa_refresh examples

<div class="field-examples" data-field-example="field-soa-refresh">

Request body example:

```json
{
  "soa_refresh": 10
}
```

Response field example:

```json
{
  "_ref": "zone_rp/<object-reference>",
  "soa_refresh": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-soa-retry">
<span id="soa-retry"></span><span id="zone-rp-soa-retry"></span><span id="zone_rp.soa_retry"></span>

<h3 id="field-soa-retry"><code>soa_retry</code></h3>

<p>This indicates how long a secondary server must wait before
attempting to recontact the primary server after a connection
failure between the two servers occurs.</p>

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

<p>soa_retry is associated with the field <a href="/reference/objects/zone-rp/#zone-rp-use-grid-zone-timer">use_grid_zone_timer</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### soa_retry examples

<div class="field-examples" data-field-example="field-soa-retry">

Request body example:

```json
{
  "soa_retry": 10
}
```

Response field example:

```json
{
  "_ref": "zone_rp/<object-reference>",
  "soa_retry": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-soa-serial-number">
<span id="soa-serial-number"></span><span id="zone-rp-soa-serial-number"></span><span id="zone_rp.soa_serial_number"></span>

<h3 id="field-soa-serial-number"><code>soa_serial_number</code></h3>

<p>The serial number in the SOA record incrementally changes every
time the record is modified. The Infoblox appliance allows you
to change the serial number (in the SOA record) for the primary
server so it is higher than the secondary server, thereby
ensuring zone transfers come from the primary server (as they
should). To change the serial number you need to set a new value
at “soa_serial_number” and pass “set_soa_serial_number” as True.</p>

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



#### soa_serial_number examples

<div class="field-examples" data-field-example="field-soa-serial-number">

Request body example:

```json
{
  "soa_serial_number": 10
}
```

Response field example:

```json
{
  "_ref": "zone_rp/<object-reference>",
  "soa_serial_number": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-substitute-name">
<span id="substitute-name"></span><span id="zone-rp-substitute-name"></span><span id="zone_rp.substitute_name"></span>

<h3 id="field-substitute-name"><code>substitute_name</code></h3>

<p>The canonical name of redirect target in substitute policy of
response policy zone.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required only when rpz_policy is set to SUBSTITUTE.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### substitute_name examples

<div class="field-examples" data-field-example="field-substitute-name">

Request body example:

```json
{
  "substitute_name": "<substitute_name>"
}
```

Response field example:

```json
{
  "_ref": "zone_rp/<object-reference>",
  "substitute_name": "<substitute_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-external-primary">
<span id="use-external-primary"></span><span id="zone-rp-use-external-primary"></span><span id="zone_rp.use_external_primary"></span>

<h3 id="field-use-external-primary"><code>use_external_primary</code></h3>

<p>This flag controls whether the zone is using an external
primary.</p>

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



#### use_external_primary examples

<div class="field-examples" data-field-example="field-use-external-primary">

Request body example:

```json
{
  "use_external_primary": true
}
```

Response field example:

```json
{
  "_ref": "zone_rp/<object-reference>",
  "use_external_primary": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-grid-zone-timer">
<span id="use-grid-zone-timer"></span><span id="zone-rp-use-grid-zone-timer"></span><span id="zone_rp.use_grid_zone_timer"></span>

<h3 id="field-use-grid-zone-timer"><code>use_grid_zone_timer</code></h3>

<p>Use flag for: soa_default_ttl
, soa_expire, soa_negative_ttl, soa_refresh, soa_retry</p>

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



#### use_grid_zone_timer examples

<div class="field-examples" data-field-example="field-use-grid-zone-timer">

Request body example:

```json
{
  "use_grid_zone_timer": true
}
```

Response field example:

```json
{
  "_ref": "zone_rp/<object-reference>",
  "use_grid_zone_timer": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-log-rpz">
<span id="use-log-rpz"></span><span id="zone-rp-use-log-rpz"></span><span id="zone_rp.use_log_rpz"></span>

<h3 id="field-use-log-rpz"><code>use_log_rpz</code></h3>

<p>Use flag for: log_rpz</p>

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



#### use_log_rpz examples

<div class="field-examples" data-field-example="field-use-log-rpz">

Request body example:

```json
{
  "use_log_rpz": true
}
```

Response field example:

```json
{
  "_ref": "zone_rp/<object-reference>",
  "use_log_rpz": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-record-name-policy">
<span id="use-record-name-policy"></span><span id="zone-rp-use-record-name-policy"></span><span id="zone_rp.use_record_name_policy"></span>

<h3 id="field-use-record-name-policy"><code>use_record_name_policy</code></h3>

<p>Use flag for: record_name_policy</p>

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



#### use_record_name_policy examples

<div class="field-examples" data-field-example="field-use-record-name-policy">

Request body example:

```json
{
  "use_record_name_policy": true
}
```

Response field example:

```json
{
  "_ref": "zone_rp/<object-reference>",
  "use_record_name_policy": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-rpz-drop-ip-rule">
<span id="use-rpz-drop-ip-rule"></span><span id="zone-rp-use-rpz-drop-ip-rule"></span><span id="zone_rp.use_rpz_drop_ip_rule"></span>

<h3 id="field-use-rpz-drop-ip-rule"><code>use_rpz_drop_ip_rule</code></h3>

<p>Use flag for: rpz_drop_ip_rule_enabled
, rpz_drop_ip_rule_min_prefix_length_ipv4, rpz_drop_ip_rule_min_prefix_length_ipv6</p>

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



#### use_rpz_drop_ip_rule examples

<div class="field-examples" data-field-example="field-use-rpz-drop-ip-rule">

Request body example:

```json
{
  "use_rpz_drop_ip_rule": true
}
```

Response field example:

```json
{
  "_ref": "zone_rp/<object-reference>",
  "use_rpz_drop_ip_rule": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-soa-email">
<span id="use-soa-email"></span><span id="zone-rp-use-soa-email"></span><span id="zone_rp.use_soa_email"></span>

<h3 id="field-use-soa-email"><code>use_soa_email</code></h3>

<p>Use flag for: soa_email</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | None |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>None</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### use_soa_email examples

<div class="field-examples" data-field-example="field-use-soa-email">

Request body example:

```json
{
  "use_soa_email": true
}
```

Response field example:

```json
{
  "_ref": "zone_rp/<object-reference>",
  "use_soa_email": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-view">
<span id="view"></span><span id="zone-rp-view"></span><span id="zone_rp.view"></span>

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
GET https://<host>/wapi/v2.13.7/zone_rp?view=%3Cview%3E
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
  "_ref": "zone_rp/<object-reference>",
  "view": "<view>"
}
```

</div>

</section>

<div class="callout info"><strong>Function calls:</strong> Call object functions with <code>POST</code> and the method-specific <code>_function</code> option. Supply documented input fields either as query arguments or in the request body, but not both. See the <a href="/getting-started/methods/#function-calls">function-call method guide</a> for the general request pattern; the function sections below remain the authoritative source for object-specific inputs, outputs, and restrictions.</div>

<section id="function-calls">
<h2>Function Calls</h2>
<section id="copy-rpz-records">
<a id="zone-rp-copy-rpz-records"></a><h3>copy_rpz_records</h3>
<p>Copy RPZ records (rules) between DNS views.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>clear_destination_first</strong> ( Bool. )
Remove all records in the destination zone before copying the records.
The default value is “False”.</p>
<p><strong>dest_view</strong> ( String. ). This parameter is mandatory.
The destination DNS view.</p>
<p><strong>dest_zone</strong> ( String. ). This parameter is mandatory.
The destination DNS zone.</p>
<p><strong>replace_existing_records</strong> ( Bool. )
Replace any existing records with the copied records
if duplicate records are not allowed.
The default value is “False”.</p>
<p><strong>select_records</strong> ( String. Valid values are: “PassthruIpaddr”, “PassthruDomain”, “BlockNxdomainIpaddr”, “BlockNxdomainDomain”, “BlockNoDataIpaddr”, “BlockNoDataDomain”, “SubstituteARecord”, “SubstituteAAAARecord”, “SubstituteCName”, “SubstituteHTTPSRecord”, “SubstituteMXRecord”, “SubstituteNAPTRRecord”, “SubstitutePTRRecord”, “SubstituteSRVRecord”, “SubstituteSVCBRecord”, “SubstituteTXTRecord”, “SubstituteIPv4AddressRecord”, “SubstituteIPv6AddressRecord”, “SubstituteIPAddressCname”, “PassthruClientIpaddr”, “BlockNxdomainClientIpaddr”, “BlockNoDataClientIpaddr”, “SubstituteClientIPAddressCname” )
Contains types of records that should be copied.
Omit this parameter to copy all records.
The default value is “None”.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="lock-unlock-zone">
<a id="zone-rp-lock-unlock-zone"></a><h3>lock_unlock_zone</h3>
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
<button id="tabs-829-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-829-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-829-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-829-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-829-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-829-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-829-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-829-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-829-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-829-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-829-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-829-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-829-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-829-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/zone_rp?_return_fields=fqdn%2Cview&_max_results=25"
```

</div>
<div id="tabs-829-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-829-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/zone_rp?_return_fields=fqdn%2Cview&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-829-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-829-python-tab" data-language="python">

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
    "zone_rp",
    params={"_return_fields": "fqdn,view", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-829-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-829-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/zone_rp?_return_fields=fqdn%2Cview&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-829-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-829-go-tab" data-language="go">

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

    object := newWAPIObject("zone_rp", []string{"fqdn", "view"}, nil)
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
<div id="tabs-829-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-829-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/zone_rp", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "fqdn,view"), ("_max_results", "25")])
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
https://GRID_HOST/wapi/v2.13.7/zone_rp?comment%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

### Create example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-830-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-830-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-830-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-830-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-830-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-830-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-830-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-830-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-830-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-830-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-830-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-830-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-830-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-830-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "fqdn": "<fqdn>",   "substitute_name": "<substitute_name>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/zone_rp"
```

</div>
<div id="tabs-830-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-830-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "fqdn": "<fqdn>",   "substitute_name": "<substitute_name>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/zone_rp"
```

</div>
<div id="tabs-830-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-830-python-tab" data-language="python">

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
  "substitute_name": "<substitute_name>"
}

# Create operations target the object collection endpoint.
response = wapi.post("zone_rp", json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-830-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-830-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "fqdn": "<fqdn>",
  "substitute_name": "<substitute_name>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/zone_rp"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-830-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-830-go-tab" data-language="go">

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
  "substitute_name": "<substitute_name>"
}`
    payload := map[string]interface{}{}
    if err := json.Unmarshal([]byte(payloadJSON), &payload); err != nil {
        panic(err)
    }

    object := newWAPIObject("zone_rp", nil, payload)
    ref, err := conn.CreateObject(object)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-830-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-830-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/zone_rp", host);
    let payload: Value = serde_json::from_str(r#"{
  "fqdn": "<fqdn>",
  "substitute_name": "<substitute_name>"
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
<button id="tabs-831-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-831-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-831-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-831-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-831-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-831-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-831-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-831-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-831-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-831-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-831-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-831-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-831-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-831-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "comment": "<comment>",   "disable": true }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-831-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-831-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "comment": "<comment>",   "disable": true }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-831-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-831-python-tab" data-language="python">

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
<div id="tabs-831-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-831-powershell-tab" data-language="powershell">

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
<div id="tabs-831-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-831-go-tab" data-language="go">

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
<div id="tabs-831-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-831-rust-tab" data-language="rust">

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
<button id="tabs-832-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-832-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-832-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-832-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-832-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-832-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-832-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-832-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-832-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-832-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-832-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-832-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-832-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-832-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-832-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-832-bash-tab" data-language="bash">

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
<div id="tabs-832-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-832-python-tab" data-language="python">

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
<div id="tabs-832-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-832-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-832-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-832-go-tab" data-language="go">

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
<div id="tabs-832-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-832-rust-tab" data-language="rust">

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
    "_ref": "zone_rp/<object-reference>",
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
<tr class="row-odd"><td><p>display_domain</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns_soa_email</p></td>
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
<tr class="row-even"><td><p>external_primaries</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>external_secondaries</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>fireeye_rule_mapping</p></td>
<td><p>struct</p></td>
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
<tr class="row-even"><td><p>grid_primary</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>grid_secondaries</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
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
<tr class="row-even"><td><p>log_rpz</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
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
<tr class="row-even"><td><p>member_soa_mnames</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>member_soa_serials</p></td>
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
<tr class="row-even"><td><p>primary_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>record_name_policy</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>rpz_drop_ip_rule_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>rpz_drop_ip_rule_min_prefix_length_ipv4</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>rpz_drop_ip_rule_min_prefix_length_ipv6</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>rpz_last_updated_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>rpz_policy</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>rpz_priority</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>rpz_priority_end</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>rpz_severity</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>rpz_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>set_soa_serial_number</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>soa_default_ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>soa_email</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>soa_expire</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>soa_negative_ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>soa_refresh</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>soa_retry</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>soa_serial_number</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>substitute_name</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_external_primary</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_grid_zone_timer</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_log_rpz</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_record_name_policy</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_rpz_drop_ip_rule</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_soa_email</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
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
</tbody>
</table>
<p>* Required in some cases, see detailed field description above.</p>
</section>
