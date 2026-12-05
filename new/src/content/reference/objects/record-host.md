---
layout: "layouts/object.njk"
title: "record:host : DNS Host record object."
objectName: "record:host"
objectTitle: "DNS Host record object"
description: "A host record defines attributes for a node, such as the name-to-address and address-to-name mapping. This alleviates having to specify an A record and a PTR record separately for the same node. A host can also define aliases and DHCP fixed address nodes. The zone must be created first before adding a host record for the zone."
sourcePath: "objects/record.host.html"
permalink: "/reference/objects/record-host/index.html"
---

<span id="module-record:host"></span><span id="record-host-dns-host-record-object"></span>

## Object reference

<p>References to record:host are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of a Host Record object reference has the following components:</p>
<blockquote><ul>
<li><p>Name of the host record</p></li>
<li><p>Name of the view</p></li>
</ul>
</blockquote>
<p>Example: record:host/ZG5zLmhvc3QkLl9kZWZhd3QuaDE:some.name.com/default</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/record:host` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/record:host` | Create operation against the object collection. Request body contains writable fields. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |
| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are omitted from this table.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

<p>The object does not support the following operations when managed on Cloud Platform members:</p>
<ul>
<li><p>Function calls</p></li>
</ul>

## Required fields for create

- `ipv4addrs`
- `ipv6addrs`
- `name`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`aliases`](#field-aliases) | String array. | Optional/conditional | Yes | Yes | No |
| [`allow_telnet`](#field-allow-telnet) | Bool. | Optional/conditional | Yes | Yes | No |
| [`cli_credentials`](#field-cli-credentials) | A <a href="/reference/structs/#struct-discovery-clicredential">CLI credential</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`cloud_info`](#field-cloud-info) | A <a href="/reference/structs/#struct-grid-cloudapi-info">Cloud Information</a> struct. | Optional/conditional | Yes | No | No |
| [`comment`](#field-comment) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`configure_for_dns`](#field-configure-for-dns) | Bool. | Optional/conditional | Yes | Yes | No |
| [`creation_time`](#field-creation-time) | Timestamp. | Optional/conditional | Yes | No | No |
| [`ddns_protected`](#field-ddns-protected) | Bool. | Optional/conditional | Yes | Yes | No |
| [`device_description`](#field-device-description) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`device_location`](#field-device-location) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`device_type`](#field-device-type) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`device_vendor`](#field-device-vendor) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`disable`](#field-disable) | Bool. | Optional/conditional | Yes | Yes | No |
| [`disable_discovery`](#field-disable-discovery) | Bool. | Optional/conditional | Yes | Yes | No |
| [`dns_aliases`](#field-dns-aliases) | String array. | Optional/conditional | Yes | Yes | No |
| [`dns_name`](#field-dns-name) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`enable_immediate_discovery`](#field-enable-immediate-discovery) | Bool. | Optional/conditional | No | Yes | No |
| [`extattrs`](#field-extattrs) | Extensible attributes. This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. | Optional/conditional | Yes | Yes | Yes |
| [`ipv4addrs`](#field-ipv4addrs) | A <a href="#legacy-link">record:host_ipv4addr</a> object array. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. This field allows +/- to be specified as part of the field name when updating the object that adds or removes the specified value(s) to the list. An error will be returned if you add already existing value(s) or if you remove non-existent values(s). Note that this is supported only if you use JSON to access the WAPI. | Required | Yes | Yes | No |
| [`ipv6addrs`](#field-ipv6addrs) | A <a href="#legacy-link">record:host_ipv6addr</a> object array. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. This field allows +/- to be specified as part of the field name when updating the object that adds or removes the specified value(s) to the list. An error will be returned if you add already existing value(s) or if you remove non-existent values(s). Note that this is supported only if you use JSON to access the WAPI. | Required | Yes | Yes | No |
| [`last_queried`](#field-last-queried) | Timestamp. | Optional/conditional | Yes | No | No |
| [`ms_ad_user_data`](#field-ms-ad-user-data) | An <a href="/reference/structs/#struct-msserver-aduser-data">Active Directory User Data</a> struct. | Optional/conditional | Yes | No | No |
| [`name`](#field-name) | String. Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`network_view`](#field-network-view) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`restart_if_needed`](#field-restart-if-needed) | Bool. | Optional/conditional | No | Yes | No |
| [`rrset_order`](#field-rrset-order) | String. | Optional/conditional | Yes | Yes | No |
| [`snmp3_credential`](#field-snmp3-credential) | A <a href="/reference/structs/#struct-discovery-snmp3credential">SNMP v3 Credential</a> struct. | Optional/conditional | Yes | Yes | No |
| [`snmp_credential`](#field-snmp-credential) | A <a href="/reference/structs/#struct-discovery-snmpcredential">SNMP Credential</a> struct. | Optional/conditional | Yes | Yes | No |
| [`ttl`](#field-ttl) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`use_cli_credentials`](#field-use-cli-credentials) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_dns_ea_inheritance`](#field-use-dns-ea-inheritance) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_snmp3_credential`](#field-use-snmp3-credential) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_snmp_credential`](#field-use-snmp-credential) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ttl`](#field-use-ttl) | Bool. | Optional/conditional | Yes | Yes | No |
| [`view`](#field-view) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`zone`](#field-zone) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |

<section class="field-detail" aria-labelledby="field-aliases">
<span id="aliases"></span><span id="record-host-aliases"></span><span id="record:host.aliases"></span>

<h3 id="field-aliases"><code>aliases</code></h3>

<p>This is a list of aliases for the host. The aliases must be in <a href="/reference/glossary/#glossary-fqdn">FQDN</a> format.
This value can be in unicode format.</p>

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



#### aliases examples

<div class="field-examples" data-field-example="field-aliases">

Request body example:

```json
{
  "aliases": ["<aliases>"]
}
```

Response field example:

```json
{
  "_ref": "record:host/<object-reference>",
  "aliases": ["<aliases>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-allow-telnet">
<span id="allow-telnet"></span><span id="record-host-allow-telnet"></span><span id="record:host.allow_telnet"></span>

<h3 id="field-allow-telnet"><code>allow_telnet</code></h3>

<p>This field controls whether the credential is used for both the Telnet
and SSH credentials. If set to False, the credential is used only for
SSH.</p>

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



#### allow_telnet examples

<div class="field-examples" data-field-example="field-allow-telnet">

Request body example:

```json
{
  "allow_telnet": true
}
```

Response field example:

```json
{
  "_ref": "record:host/<object-reference>",
  "allow_telnet": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cli-credentials">
<span id="cli-credentials"></span><span id="record-host-cli-credentials"></span><span id="record:host.cli_credentials"></span>

<h3 id="field-cli-credentials"><code>cli_credentials</code></h3>

<p>The CLI credentials for the host record.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-discovery-clicredential">CLI credential</a> struct array. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### cli_credentials examples

<div class="field-examples" data-field-example="field-cli-credentials">

Request body example:

```json
{
  "cli_credentials": ["<cli_credentials>"]
}
```

Response field example:

```json
{
  "_ref": "record:host/<object-reference>",
  "cli_credentials": ["<cli_credentials>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cloud-info">
<span id="cloud-info"></span><span id="record-host-cloud-info"></span><span id="record:host.cloud_info"></span>

<h3 id="field-cloud-info"><code>cloud_info</code></h3>

<p>Structure containing all cloud API related information for this object.</p>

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
  "_ref": "record:host/<object-reference>",
  "cloud_info": {"value":"<cloud_info>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="record-host-comment"></span><span id="record:host.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>Comment for the record; maximum 256 characters.</p>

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
GET https://<host>/wapi/v2.13.7/record:host?comment=%3Ccomment%3E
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
  "_ref": "record:host/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-configure-for-dns">
<span id="configure-for-dns"></span><span id="record-host-configure-for-dns"></span><span id="record:host.configure_for_dns"></span>

<h3 id="field-configure-for-dns"><code>configure_for_dns</code></h3>

<p>When configure_for_dns is false, the host does not have
parent zone information.</p>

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



#### configure_for_dns examples

<div class="field-examples" data-field-example="field-configure-for-dns">

Request body example:

```json
{
  "configure_for_dns": true
}
```

Response field example:

```json
{
  "_ref": "record:host/<object-reference>",
  "configure_for_dns": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-creation-time">
<span id="creation-time"></span><span id="record-host-creation-time"></span><span id="record:host.creation_time"></span>

<h3 id="field-creation-time"><code>creation_time</code></h3>

<p>The time of the record creation in <a href="/reference/glossary/#glossary-epoch">Epoch seconds</a> format.</p>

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

<p>The creation_time cannot be updated.</p>
<p>creation_time cannot be written.</p></div>

#### creation_time examples

<div class="field-examples" data-field-example="field-creation-time">

Response field example:

```json
{
  "_ref": "record:host/<object-reference>",
  "creation_time": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-protected">
<span id="ddns-protected"></span><span id="record-host-ddns-protected"></span><span id="record:host.ddns_protected"></span>

<h3 id="field-ddns-protected"><code>ddns_protected</code></h3>

<p>Determines if the DDNS updates for this record are allowed or not.</p>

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



#### ddns_protected examples

<div class="field-examples" data-field-example="field-ddns-protected">

Request body example:

```json
{
  "ddns_protected": true
}
```

Response field example:

```json
{
  "_ref": "record:host/<object-reference>",
  "ddns_protected": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-device-description">
<span id="device-description"></span><span id="record-host-device-description"></span><span id="record:host.device_description"></span>

<h3 id="field-device-description"><code>device_description</code></h3>

<p>The description of the device.</p>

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



#### device_description examples

<div class="field-examples" data-field-example="field-device-description">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/record:host?device_description=%3Cdevice_description%3E
```

Request body example:

```json
{
  "device_description": "<device_description>"
}
```

Response field example:

```json
{
  "_ref": "record:host/<object-reference>",
  "device_description": "<device_description>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-device-location">
<span id="device-location"></span><span id="record-host-device-location"></span><span id="record:host.device_location"></span>

<h3 id="field-device-location"><code>device_location</code></h3>

<p>The location of the device.</p>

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



#### device_location examples

<div class="field-examples" data-field-example="field-device-location">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/record:host?device_location=%3Cdevice_location%3E
```

Request body example:

```json
{
  "device_location": "<device_location>"
}
```

Response field example:

```json
{
  "_ref": "record:host/<object-reference>",
  "device_location": "<device_location>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-device-type">
<span id="device-type"></span><span id="record-host-device-type"></span><span id="record:host.device_type"></span>

<h3 id="field-device-type"><code>device_type</code></h3>

<p>The type of the device.</p>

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



#### device_type examples

<div class="field-examples" data-field-example="field-device-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/record:host?device_type=%3Cdevice_type%3E
```

Request body example:

```json
{
  "device_type": "<device_type>"
}
```

Response field example:

```json
{
  "_ref": "record:host/<object-reference>",
  "device_type": "<device_type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-device-vendor">
<span id="device-vendor"></span><span id="record-host-device-vendor"></span><span id="record:host.device_vendor"></span>

<h3 id="field-device-vendor"><code>device_vendor</code></h3>

<p>The vendor of the device.</p>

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



#### device_vendor examples

<div class="field-examples" data-field-example="field-device-vendor">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/record:host?device_vendor=%3Cdevice_vendor%3E
```

Request body example:

```json
{
  "device_vendor": "<device_vendor>"
}
```

Response field example:

```json
{
  "_ref": "record:host/<object-reference>",
  "device_vendor": "<device_vendor>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disable">
<span id="disable"></span><span id="record-host-disable"></span><span id="record:host.disable"></span>

<h3 id="field-disable"><code>disable</code></h3>

<p>Determines if the record is disabled or not.
False means that the record is enabled.</p>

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
  "_ref": "record:host/<object-reference>",
  "disable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disable-discovery">
<span id="disable-discovery"></span><span id="record-host-disable-discovery"></span><span id="record:host.disable_discovery"></span>

<h3 id="field-disable-discovery"><code>disable_discovery</code></h3>

<p>Determines if the discovery for the record is disabled or not.
False means that the discovery is enabled.</p>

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



#### disable_discovery examples

<div class="field-examples" data-field-example="field-disable-discovery">

Request body example:

```json
{
  "disable_discovery": true
}
```

Response field example:

```json
{
  "_ref": "record:host/<object-reference>",
  "disable_discovery": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-aliases">
<span id="dns-aliases"></span><span id="record-host-dns-aliases"></span><span id="record:host.dns_aliases"></span>

<h3 id="field-dns-aliases"><code>dns_aliases</code></h3>

<p>The list of aliases for the host in punycode format.</p>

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



#### dns_aliases examples

<div class="field-examples" data-field-example="field-dns-aliases">

Request body example:

```json
{
  "dns_aliases": ["<dns_aliases>"]
}
```

Response field example:

```json
{
  "_ref": "record:host/<object-reference>",
  "dns_aliases": ["<dns_aliases>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-name">
<span id="dns-name"></span><span id="record-host-dns-name"></span><span id="record:host.dns_name"></span>

<h3 id="field-dns-name"><code>dns_name</code></h3>

<p>The name for a host record in punycode format.</p>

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

<p>The dns_name cannot be updated.</p>
<p>dns_name cannot be written.</p></div>

#### dns_name examples

<div class="field-examples" data-field-example="field-dns-name">

Response field example:

```json
{
  "_ref": "record:host/<object-reference>",
  "dns_name": "<dns_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-immediate-discovery">
<span id="enable-immediate-discovery"></span><span id="record-host-enable-immediate-discovery"></span><span id="record:host.enable_immediate_discovery"></span>

<h3 id="field-enable-immediate-discovery"><code>enable_immediate_discovery</code></h3>

<p>Determines if the discovery for the record should be immediately enabled.</p>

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

<section class="field-detail" aria-labelledby="field-extattrs">
<span id="extattrs"></span><span id="record-host-extattrs"></span><span id="record:host.extattrs"></span>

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
GET https://<host>/wapi/v2.13.7/record:host?extattrs=%3Cextattrs%3E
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
  "_ref": "record:host/<object-reference>",
  "extattrs": {"<attribute-name>": {"value": "<value>"}}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv4addrs">
<span id="ipv4addrs"></span><span id="record-host-ipv4addrs"></span><span id="record:host.ipv4addrs"></span>

<h3 id="field-ipv4addrs"><code>ipv4addrs</code></h3>

<p>This is a list of <a href="/reference/glossary/#glossary-ipv4addrs">IPv4 Addresses</a> for the host.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="#legacy-link">record:host_ipv4addr</a> object array. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. This field allows +/- to be specified as part of the field name when updating the object that adds or removes the specified value(s) to the list. An error will be returned if you add already existing value(s) or if you remove non-existent values(s). Note that this is supported only if you use JSON to access the WAPI. |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required only for an IPv4 object.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The ipv4addrs is part of the base object.</p></div>

#### ipv4addrs examples

<div class="field-examples" data-field-example="field-ipv4addrs">

Request body example:

```json
{
  "ipv4addrs": ["<ipv4addrs>"]
}
```

Response field example:

```json
{
  "_ref": "record:host/<object-reference>",
  "ipv4addrs": ["<ipv4addrs>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6addrs">
<span id="ipv6addrs"></span><span id="record-host-ipv6addrs"></span><span id="record:host.ipv6addrs"></span>

<h3 id="field-ipv6addrs"><code>ipv6addrs</code></h3>

<p>This is a list of <a href="/reference/glossary/#glossary-ipv6addrs">IPv6 Addresses</a> for the host.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="#legacy-link">record:host_ipv6addr</a> object array. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. This field allows +/- to be specified as part of the field name when updating the object that adds or removes the specified value(s) to the list. An error will be returned if you add already existing value(s) or if you remove non-existent values(s). Note that this is supported only if you use JSON to access the WAPI. |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required only for an IPv6 object.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The ipv6addrs is part of the base object.</p></div>

#### ipv6addrs examples

<div class="field-examples" data-field-example="field-ipv6addrs">

Request body example:

```json
{
  "ipv6addrs": ["<ipv6addrs>"]
}
```

Response field example:

```json
{
  "_ref": "record:host/<object-reference>",
  "ipv6addrs": ["<ipv6addrs>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-last-queried">
<span id="last-queried"></span><span id="record-host-last-queried"></span><span id="record:host.last_queried"></span>

<h3 id="field-last-queried"><code>last_queried</code></h3>

<p>The time of the last DNS query in <a href="/reference/glossary/#glossary-epoch">Epoch seconds</a> format.</p>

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

<p>The last_queried cannot be updated.</p>
<p>last_queried cannot be written.</p></div>

#### last_queried examples

<div class="field-examples" data-field-example="field-last-queried">

Response field example:

```json
{
  "_ref": "record:host/<object-reference>",
  "last_queried": "<last_queried>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-ad-user-data">
<span id="ms-ad-user-data"></span><span id="record-host-ms-ad-user-data"></span><span id="record:host.ms_ad_user_data"></span>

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
  "_ref": "record:host/<object-reference>",
  "ms_ad_user_data": {"value":"<ms_ad_user_data>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="record-host-name"></span><span id="record:host.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The host name in <a href="/reference/glossary/#glossary-fqdn">FQDN</a> format
This value can be in unicode format. Regular expression search is not supported
for unicode values.</p>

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
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The name is part of the base object.</p></div>

#### name examples

<div class="field-examples" data-field-example="field-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/record:host?name=%3Cname%3E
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
  "_ref": "record:host/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-network-view">
<span id="network-view"></span><span id="record-host-network-view"></span><span id="record:host.network_view"></span>

<h3 id="field-network-view"><code>network_view</code></h3>

<p>The name of the network view in which the host record resides.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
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

<p>The network_view cannot be updated.</p></div>

#### network_view examples

<div class="field-examples" data-field-example="field-network-view">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/record:host?network_view=%3Cnetwork_view%3E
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
  "_ref": "record:host/<object-reference>",
  "network_view": "<network_view>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-restart-if-needed">
<span id="restart-if-needed"></span><span id="record-host-restart-if-needed"></span><span id="record:host.restart_if_needed"></span>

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

<section class="field-detail" aria-labelledby="field-rrset-order">
<span id="rrset-order"></span><span id="record-host-rrset-order"></span><span id="record:host.rrset_order"></span>

<h3 id="field-rrset-order"><code>rrset_order</code></h3>

<p>The value of this field specifies the order in which
resource record sets are returned.</p>
<p>The possible values are “cyclic”, “random” and “fixed”.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | cyclic |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>cyclic</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### rrset_order examples

<div class="field-examples" data-field-example="field-rrset-order">

Request body example:

```json
{
  "rrset_order": "<rrset_order>"
}
```

Response field example:

```json
{
  "_ref": "record:host/<object-reference>",
  "rrset_order": "<rrset_order>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-snmp3-credential">
<span id="snmp3-credential"></span><span id="record-host-snmp3-credential"></span><span id="record:host.snmp3_credential"></span>

<h3 id="field-snmp3-credential"><code>snmp3_credential</code></h3>

<p>The SNMPv3 credential for a host record.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-discovery-snmp3credential">SNMP v3 Credential</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### snmp3_credential examples

<div class="field-examples" data-field-example="field-snmp3-credential">

Request body example:

```json
{
  "snmp3_credential": {"value":"<snmp3_credential>"}
}
```

Response field example:

```json
{
  "_ref": "record:host/<object-reference>",
  "snmp3_credential": {"value":"<snmp3_credential>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-snmp-credential">
<span id="snmp-credential"></span><span id="record-host-snmp-credential"></span><span id="record:host.snmp_credential"></span>

<h3 id="field-snmp-credential"><code>snmp_credential</code></h3>

<p>The SNMPv1 or SNMPv2 credential for a host record.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-discovery-snmpcredential">SNMP Credential</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### snmp_credential examples

<div class="field-examples" data-field-example="field-snmp-credential">

Request body example:

```json
{
  "snmp_credential": {"value":"<snmp_credential>"}
}
```

Response field example:

```json
{
  "_ref": "record:host/<object-reference>",
  "snmp_credential": {"value":"<snmp_credential>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ttl">
<span id="ttl"></span><span id="record-host-ttl"></span><span id="record:host.ttl"></span>

<h3 id="field-ttl"><code>ttl</code></h3>

<p>The Time To Live (TTL) value for record. A <a href="/reference/glossary/#glossary-uint">32-bit unsigned integer</a> that represents
the duration, in seconds, for which the record is valid (cached). Zero
indicates that the record should not be cached.</p>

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

<p>ttl is associated with the field <a href="/reference/objects/record-host/#record-host-use-ttl">use_ttl</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ttl examples

<div class="field-examples" data-field-example="field-ttl">

Request body example:

```json
{
  "ttl": 10
}
```

Response field example:

```json
{
  "_ref": "record:host/<object-reference>",
  "ttl": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-cli-credentials">
<span id="use-cli-credentials"></span><span id="record-host-use-cli-credentials"></span><span id="record:host.use_cli_credentials"></span>

<h3 id="field-use-cli-credentials"><code>use_cli_credentials</code></h3>

<p>If set to true, the CLI credential will override member-level settings.</p>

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



#### use_cli_credentials examples

<div class="field-examples" data-field-example="field-use-cli-credentials">

Request body example:

```json
{
  "use_cli_credentials": true
}
```

Response field example:

```json
{
  "_ref": "record:host/<object-reference>",
  "use_cli_credentials": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-dns-ea-inheritance">
<span id="use-dns-ea-inheritance"></span><span id="record-host-use-dns-ea-inheritance"></span><span id="record:host.use_dns_ea_inheritance"></span>

<h3 id="field-use-dns-ea-inheritance"><code>use_dns_ea_inheritance</code></h3>

<p>When use_dns_ea_inheritance is True, the EA is inherited
from associated zone.</p>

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



#### use_dns_ea_inheritance examples

<div class="field-examples" data-field-example="field-use-dns-ea-inheritance">

Request body example:

```json
{
  "use_dns_ea_inheritance": true
}
```

Response field example:

```json
{
  "_ref": "record:host/<object-reference>",
  "use_dns_ea_inheritance": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-snmp3-credential">
<span id="use-snmp3-credential"></span><span id="record-host-use-snmp3-credential"></span><span id="record:host.use_snmp3_credential"></span>

<h3 id="field-use-snmp3-credential"><code>use_snmp3_credential</code></h3>

<p>Determines if the SNMPv3 credential should be used for the record.</p>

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



#### use_snmp3_credential examples

<div class="field-examples" data-field-example="field-use-snmp3-credential">

Request body example:

```json
{
  "use_snmp3_credential": true
}
```

Response field example:

```json
{
  "_ref": "record:host/<object-reference>",
  "use_snmp3_credential": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-snmp-credential">
<span id="use-snmp-credential"></span><span id="record-host-use-snmp-credential"></span><span id="record:host.use_snmp_credential"></span>

<h3 id="field-use-snmp-credential"><code>use_snmp_credential</code></h3>

<p>If set to true, the SNMP credential will override member-level settings.</p>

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



#### use_snmp_credential examples

<div class="field-examples" data-field-example="field-use-snmp-credential">

Request body example:

```json
{
  "use_snmp_credential": true
}
```

Response field example:

```json
{
  "_ref": "record:host/<object-reference>",
  "use_snmp_credential": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ttl">
<span id="use-ttl"></span><span id="record-host-use-ttl"></span><span id="record:host.use_ttl"></span>

<h3 id="field-use-ttl"><code>use_ttl</code></h3>

<p>Use flag for: ttl</p>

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



#### use_ttl examples

<div class="field-examples" data-field-example="field-use-ttl">

Request body example:

```json
{
  "use_ttl": true
}
```

Response field example:

```json
{
  "_ref": "record:host/<object-reference>",
  "use_ttl": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-view">
<span id="view"></span><span id="record-host-view"></span><span id="record:host.view"></span>

<h3 id="field-view"><code>view</code></h3>

<p>The name of the DNS view in which the record resides. Example: “external”.</p>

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
GET https://<host>/wapi/v2.13.7/record:host?view=%3Cview%3E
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
  "_ref": "record:host/<object-reference>",
  "view": "<view>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-zone">
<span id="zone"></span><span id="record-host-zone"></span><span id="record:host.zone"></span>

<h3 id="field-zone"><code>zone</code></h3>

<p>The name of the zone in which the record resides. Example: “zone.com”.
If a view is not specified when searching by zone, the default view is used.</p>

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

<p>The zone cannot be updated.</p>
<p>zone cannot be written.</p></div>

#### zone examples

<div class="field-examples" data-field-example="field-zone">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/record:host?zone=%3Czone%3E
```

Response field example:

```json
{
  "_ref": "record:host/<object-reference>",
  "zone": "<zone>"
}
```

</div>

</section>

## Search-only fields

Every documented legacy search-only field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`alias`](#field-alias) | String. | Search-only | No | No | Yes |
| [`ipv4addr`](#field-ipv4addr) | String. | Search-only | No | No | Yes |
| [`ipv6addr`](#field-ipv6addr) | String. | Search-only | No | No | Yes |
| [`mac`](#field-mac) | String. | Search-only | No | No | Yes |
| [`network`](#field-network) | String. | Search-only | No | No | Yes |

<section class="field-detail" aria-labelledby="field-alias">
<span id="alias"></span><span id="record-host-alias"></span><span id="record:host.alias"></span>

<h3 id="field-alias"><code>alias</code></h3>

<p>The alias to search for.</p>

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
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>alias is a search-only field.</p></div>

#### alias examples

<div class="field-examples" data-field-example="field-alias">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/record:host?alias=%3Calias%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv4addr">
<span id="ipv4addr"></span><span id="record-host-ipv4addr"></span><span id="record:host.ipv4addr"></span>

<h3 id="field-ipv4addr"><code>ipv4addr</code></h3>

<p>The <a href="/reference/glossary/#glossary-ipv4addr">IPv4 Address</a> to search for.</p>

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
<li><p>‘&lt;=’ (less than search)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>ipv4addr is a search-only field.</p></div>

#### ipv4addr examples

<div class="field-examples" data-field-example="field-ipv4addr">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/record:host?ipv4addr=%3Cipv4addr%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6addr">
<span id="ipv6addr"></span><span id="record-host-ipv6addr"></span><span id="record:host.ipv6addr"></span>

<h3 id="field-ipv6addr"><code>ipv6addr</code></h3>

<p>The <a href="/reference/glossary/#glossary-ipv6addr">IPv6 Address</a> to search for.</p>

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
<li><p>‘&lt;=’ (less than search)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>ipv6addr is a search-only field.</p></div>

#### ipv6addr examples

<div class="field-examples" data-field-example="field-ipv6addr">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/record:host?ipv6addr=%3Cipv6addr%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-mac">
<span id="mac"></span><span id="record-host-mac"></span><span id="record:host.mac"></span>

<h3 id="field-mac"><code>mac</code></h3>

<p>The MAC address to search for.</p>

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
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>mac is a search-only field.</p></div>

#### mac examples

<div class="field-examples" data-field-example="field-mac">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/record:host?mac=%3Cmac%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-network">
<span id="network"></span><span id="record-host-network"></span><span id="record:host.network"></span>

<h3 id="field-network"><code>network</code></h3>

<p>Search-only field to perform host searches based on provided network.
Expects network in <a href="/reference/glossary/#glossary-fqdn">FQDN</a>/<a href="/reference/glossary/#glossary-cidr">CIDR</a> format.</p>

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

<p>network is a search-only field.</p></div>

#### network examples

<div class="field-examples" data-field-example="field-network">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/record:host?network=%3Cnetwork%3E
```

</div>

</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-554-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-554-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-554-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-554-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-554-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-554-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-554-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-554-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-554-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-554-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-554-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-554-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-554-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-554-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/record:host?_return_fields=ipv4addrs%2Cipv6addrs%2Cname%2Cview&_max_results=25"
```

</div>
<div id="tabs-554-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-554-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/record:host?_return_fields=ipv4addrs%2Cipv6addrs%2Cname%2Cview&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-554-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-554-python-tab" data-language="python">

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
    "record:host",
    params={"_return_fields": "ipv4addrs,ipv6addrs,name,view", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-554-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-554-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/record:host?_return_fields=ipv4addrs%2Cipv6addrs%2Cname%2Cview&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-554-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-554-go-tab" data-language="go">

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

    object := newWAPIObject("record:host", []string{"ipv4addrs", "ipv6addrs", "name", "view"}, nil)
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
<div id="tabs-554-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-554-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/record:host", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "ipv4addrs,ipv6addrs,name,view"), ("_max_results", "25")])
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
https://GRID_HOST/wapi/v2.13.7/record:host?comment%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

### Create example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-555-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-555-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-555-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-555-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-555-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-555-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-555-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-555-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-555-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-555-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-555-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-555-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-555-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-555-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "ipv4addrs": "<ipv4addrs>",   "ipv6addrs": "<ipv6addrs>",   "name": "<name>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/record:host"
```

</div>
<div id="tabs-555-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-555-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "ipv4addrs": "<ipv4addrs>",   "ipv6addrs": "<ipv6addrs>",   "name": "<name>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/record:host"
```

</div>
<div id="tabs-555-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-555-python-tab" data-language="python">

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
  "ipv4addrs": "<ipv4addrs>",
  "ipv6addrs": "<ipv6addrs>",
  "name": "<name>"
}

# Create operations target the object collection endpoint.
response = wapi.post("record:host", json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-555-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-555-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "ipv4addrs": "<ipv4addrs>",
  "ipv6addrs": "<ipv6addrs>",
  "name": "<name>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/record:host"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-555-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-555-go-tab" data-language="go">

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
  "ipv4addrs": "<ipv4addrs>",
  "ipv6addrs": "<ipv6addrs>",
  "name": "<name>"
}`
    payload := map[string]interface{}{}
    if err := json.Unmarshal([]byte(payloadJSON), &payload); err != nil {
        panic(err)
    }

    object := newWAPIObject("record:host", nil, payload)
    ref, err := conn.CreateObject(object)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-555-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-555-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/record:host", host);
    let payload: Value = serde_json::from_str(r#"{
  "ipv4addrs": "<ipv4addrs>",
  "ipv6addrs": "<ipv6addrs>",
  "name": "<name>"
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
<button id="tabs-556-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-556-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-556-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-556-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-556-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-556-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-556-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-556-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-556-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-556-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-556-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-556-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-556-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-556-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "aliases": ["<aliases>"],   "allow_telnet": true }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-556-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-556-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "aliases": ["<aliases>"],   "allow_telnet": true }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-556-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-556-python-tab" data-language="python">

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
  "aliases": ["<aliases>"],
  "allow_telnet": True
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-556-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-556-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "aliases": ["<aliases>"],
  "allow_telnet": true
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-556-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-556-go-tab" data-language="go">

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
  "aliases": ["<aliases>"],
  "allow_telnet": true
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
<div id="tabs-556-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-556-rust-tab" data-language="rust">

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
  "aliases": ["<aliases>"],
  "allow_telnet": true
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
<button id="tabs-557-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-557-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-557-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-557-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-557-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-557-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-557-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-557-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-557-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-557-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-557-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-557-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-557-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-557-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-557-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-557-bash-tab" data-language="bash">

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
<div id="tabs-557-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-557-python-tab" data-language="python">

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
<div id="tabs-557-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-557-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-557-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-557-go-tab" data-language="go">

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
<div id="tabs-557-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-557-rust-tab" data-language="rust">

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
    "_ref": "record:host/<object-reference>",
    "aliases": ["<aliases>"]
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
<tr class="row-even"><td><p>aliases</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>allow_telnet</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cli_credentials</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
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
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>configure_for_dns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>creation_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ddns_protected</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>device_description</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>device_location</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>device_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>device_vendor</p></td>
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
<tr class="row-odd"><td><p>disable_discovery</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns_aliases</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_immediate_discovery</p></td>
<td><p>Bool</p></td>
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
<tr class="row-even"><td><p>ipv4addrs</p></td>
<td><p>[obj]</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6addrs</p></td>
<td><p>[obj]</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>last_queried</p></td>
<td><p>Timestamp</p></td>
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
<tr class="row-even"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>network_view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>restart_if_needed</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>rrset_order</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>snmp3_credential</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>snmp_credential</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_cli_credentials</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_dns_ea_inheritance</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_snmp3_credential</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_snmp_credential</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ttl</p></td>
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
<tr class="row-odd"><td><p>zone</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
<p>* Required in some cases, see detailed field description above.</p>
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
<tr class="row-even"><td><p>alias</p></td>
<td><p>String</p></td>
<td><p>! : ~</p></td>
</tr>
<tr class="row-odd"><td><p>ipv4addr</p></td>
<td><p>String</p></td>
<td><p>! : &lt; &gt; ~</p></td>
</tr>
<tr class="row-even"><td><p>ipv6addr</p></td>
<td><p>String</p></td>
<td><p>! : &lt; &gt; ~</p></td>
</tr>
<tr class="row-odd"><td><p>mac</p></td>
<td><p>String</p></td>
<td><p>! : ~</p></td>
</tr>
<tr class="row-even"><td><p>network</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
