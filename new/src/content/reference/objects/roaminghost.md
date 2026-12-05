---
layout: "layouts/object.njk"
title: "roaminghost : DHCP Roaming Host object."
objectName: "roaminghost"
objectTitle: "DHCP Roaming Host object"
description: "A roaming host is a specific host that a DHCP server always assigns when a lease request comes from a particular MAC address of the client."
sourcePath: "objects/roaminghost.html"
permalink: "/reference/objects/roaminghost/index.html"
---

<span id="module-roaminghost"></span><span id="roaminghost-dhcp-roaming-host-object"></span>

## Object reference

<p>References to roaminghost are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the roaming host object reference has the
following components:</p>
<blockquote><ul>
<li><p>Name of the roaming host</p></li>
<li><p>Name of the network view</p></li>
</ul>
</blockquote>
<p>Example: roaminghost/ZG5zLmJpbmRfY25h:somerhost/external</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/roaminghost` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/roaminghost` | Create operation against the object collection. Request body contains writable fields. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |
| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are omitted from this table.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

- `dhcp_client_identifier`
- `ipv6_duid`
- `ipv6_mac_address`
- `mac`
- `match_client`
- `name`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`address_type`](#field-address-type) | String. Valid values are: BOTH IPV4 IPV6 | Optional/conditional | Yes | Yes | Yes |
| [`bootfile`](#field-bootfile) | String. | Optional/conditional | Yes | Yes | No |
| [`bootserver`](#field-bootserver) | String. | Optional/conditional | Yes | Yes | No |
| [`client_identifier_prepend_zero`](#field-client-identifier-prepend-zero) | Bool. | Optional/conditional | Yes | Yes | No |
| [`comment`](#field-comment) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`ddns_domainname`](#field-ddns-domainname) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`ddns_hostname`](#field-ddns-hostname) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`deny_bootp`](#field-deny-bootp) | Bool. | Optional/conditional | Yes | Yes | No |
| [`dhcp_client_identifier`](#field-dhcp-client-identifier) | String. Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`disable`](#field-disable) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_ddns`](#field-enable-ddns) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_pxe_lease_time`](#field-enable-pxe-lease-time) | Bool. | Optional/conditional | Yes | Yes | No |
| [`extattrs`](#field-extattrs) | Extensible attributes. This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. | Optional/conditional | Yes | Yes | Yes |
| [`force_roaming_hostname`](#field-force-roaming-hostname) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ignore_dhcp_option_list_request`](#field-ignore-dhcp-option-list-request) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ipv6_client_hostname`](#field-ipv6-client-hostname) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`ipv6_ddns_domainname`](#field-ipv6-ddns-domainname) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`ipv6_ddns_hostname`](#field-ipv6-ddns-hostname) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`ipv6_domain_name`](#field-ipv6-domain-name) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`ipv6_domain_name_servers`](#field-ipv6-domain-name-servers) | String array. | Optional/conditional | Yes | Yes | No |
| [`ipv6_duid`](#field-ipv6-duid) | String. Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`ipv6_enable_ddns`](#field-ipv6-enable-ddns) | Bool. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`ipv6_force_roaming_hostname`](#field-ipv6-force-roaming-hostname) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ipv6_mac_address`](#field-ipv6-mac-address) | String. Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`ipv6_match_option`](#field-ipv6-match-option) | String. Valid values are: DUID V6_MAC_ADDRESS | Optional/conditional | Yes | Yes | Yes |
| [`ipv6_options`](#field-ipv6-options) | A <a href="/reference/structs/#struct-dhcpoption">DHCP option</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`ipv6_template`](#field-ipv6-template) | String. | Optional/conditional | No | Yes | No |
| [`mac`](#field-mac) | String. Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`match_client`](#field-match-client) | String. Valid values are: CLIENT_ID MAC_ADDRESS | Required | Yes | Yes | Yes |
| [`name`](#field-name) | String. Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`network_view`](#field-network-view) | String. | Optional/conditional | Yes | Yes | Yes |
| [`nextserver`](#field-nextserver) | String. | Optional/conditional | Yes | Yes | No |
| [`options`](#field-options) | A <a href="/reference/structs/#struct-dhcpoption">DHCP option</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`preferred_lifetime`](#field-preferred-lifetime) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`pxe_lease_time`](#field-pxe-lease-time) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`template`](#field-template) | String. | Optional/conditional | No | Yes | No |
| [`use_bootfile`](#field-use-bootfile) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_bootserver`](#field-use-bootserver) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ddns_domainname`](#field-use-ddns-domainname) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_deny_bootp`](#field-use-deny-bootp) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_enable_ddns`](#field-use-enable-ddns) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ignore_dhcp_option_list_request`](#field-use-ignore-dhcp-option-list-request) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ipv6_ddns_domainname`](#field-use-ipv6-ddns-domainname) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ipv6_domain_name`](#field-use-ipv6-domain-name) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ipv6_domain_name_servers`](#field-use-ipv6-domain-name-servers) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ipv6_enable_ddns`](#field-use-ipv6-enable-ddns) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ipv6_options`](#field-use-ipv6-options) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_nextserver`](#field-use-nextserver) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_options`](#field-use-options) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_preferred_lifetime`](#field-use-preferred-lifetime) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_pxe_lease_time`](#field-use-pxe-lease-time) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_valid_lifetime`](#field-use-valid-lifetime) | Bool. | Optional/conditional | Yes | Yes | No |
| [`valid_lifetime`](#field-valid-lifetime) | Unsigned integer. | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-address-type">
<span id="address-type"></span><span id="roaminghost-address-type"></span><span id="roaminghost.address_type"></span>

<h3 id="field-address-type"><code>address_type</code></h3>

<p>The address type for this roaming host.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: BOTH IPV4 IPV6 |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | IPV4 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>IPV4</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The address_type is part of the base object.</p></div>

#### address_type examples

<div class="field-examples" data-field-example="field-address-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/roaminghost?address_type=%3Caddress_type%3E
```

Request body example:

```json
{
  "address_type": "192.0.2.10"
}
```

Response field example:

```json
{
  "_ref": "roaminghost/<object-reference>",
  "address_type": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-bootfile">
<span id="bootfile"></span><span id="roaminghost-bootfile"></span><span id="roaminghost.bootfile"></span>

<h3 id="field-bootfile"><code>bootfile</code></h3>

<p>The bootfile name for the roaming host. You can configure the DHCP
server to support clients that use the boot file name option in their
DHCPREQUEST messages.</p>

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

<p>bootfile is associated with the field <a href="/reference/objects/roaminghost/#roaminghost-use-bootfile">use_bootfile</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "roaminghost/<object-reference>",
  "bootfile": "<bootfile>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-bootserver">
<span id="bootserver"></span><span id="roaminghost-bootserver"></span><span id="roaminghost.bootserver"></span>

<h3 id="field-bootserver"><code>bootserver</code></h3>

<p>The boot server address for the roaming host. You can specify the name
and/or IP address of the boot server that the host needs to boot.</p>
<p>The boot server <a href="/reference/glossary/#glossary-ipv4addr">IPv4 Address</a> or name in <a href="/reference/glossary/#glossary-fqdn">FQDN</a> format.</p>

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

<p>bootserver is associated with the field <a href="/reference/objects/roaminghost/#roaminghost-use-bootserver">use_bootserver</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "roaminghost/<object-reference>",
  "bootserver": "<bootserver>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-client-identifier-prepend-zero">
<span id="client-identifier-prepend-zero"></span><span id="roaminghost-client-identifier-prepend-zero"></span><span id="roaminghost.client_identifier_prepend_zero"></span>

<h3 id="field-client-identifier-prepend-zero"><code>client_identifier_prepend_zero</code></h3>

<p>This field controls whether there is a prepend for the
dhcp-client-identifier of a roaming host.</p>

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



#### client_identifier_prepend_zero examples

<div class="field-examples" data-field-example="field-client-identifier-prepend-zero">

Request body example:

```json
{
  "client_identifier_prepend_zero": true
}
```

Response field example:

```json
{
  "_ref": "roaminghost/<object-reference>",
  "client_identifier_prepend_zero": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="roaminghost-comment"></span><span id="roaminghost.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>Comment for the roaming host; maximum 256 characters.</p>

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
GET https://<host>/wapi/v2.13.7/roaminghost?comment=%3Ccomment%3E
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
  "_ref": "roaminghost/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-domainname">
<span id="ddns-domainname"></span><span id="roaminghost-ddns-domainname"></span><span id="roaminghost.ddns_domainname"></span>

<h3 id="field-ddns-domainname"><code>ddns_domainname</code></h3>

<p>The DDNS domain name for this roaming host.</p>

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

<p>ddns_domainname is associated with the field <a href="/reference/objects/roaminghost/#roaminghost-use-ddns-domainname">use_ddns_domainname</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "roaminghost/<object-reference>",
  "ddns_domainname": "<ddns_domainname>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-hostname">
<span id="ddns-hostname"></span><span id="roaminghost-ddns-hostname"></span><span id="roaminghost.ddns_hostname"></span>

<h3 id="field-ddns-hostname"><code>ddns_hostname</code></h3>

<p>The DDNS host name for this roaming host.</p>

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



#### ddns_hostname examples

<div class="field-examples" data-field-example="field-ddns-hostname">

Request body example:

```json
{
  "ddns_hostname": "<ddns_hostname>"
}
```

Response field example:

```json
{
  "_ref": "roaminghost/<object-reference>",
  "ddns_hostname": "<ddns_hostname>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-deny-bootp">
<span id="deny-bootp"></span><span id="roaminghost-deny-bootp"></span><span id="roaminghost.deny_bootp"></span>

<h3 id="field-deny-bootp"><code>deny_bootp</code></h3>

<p>If set to true, BOOTP settings are disabled and BOOTP requests will be
denied.</p>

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

<p>deny_bootp is associated with the field <a href="/reference/objects/roaminghost/#roaminghost-use-deny-bootp">use_deny_bootp</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "roaminghost/<object-reference>",
  "deny_bootp": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dhcp-client-identifier">
<span id="dhcp-client-identifier"></span><span id="roaminghost-dhcp-client-identifier"></span><span id="roaminghost.dhcp_client_identifier"></span>

<h3 id="field-dhcp-client-identifier"><code>dhcp_client_identifier</code></h3>

<p>The DHCP client ID for the roaming host.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required only when match_client is set to CLIENT_ID.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>



#### dhcp_client_identifier examples

<div class="field-examples" data-field-example="field-dhcp-client-identifier">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/roaminghost?dhcp_client_identifier=%3Cdhcp_client_identifier%3E
```

Request body example:

```json
{
  "dhcp_client_identifier": "<dhcp_client_identifier>"
}
```

Response field example:

```json
{
  "_ref": "roaminghost/<object-reference>",
  "dhcp_client_identifier": "<dhcp_client_identifier>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disable">
<span id="disable"></span><span id="roaminghost-disable"></span><span id="roaminghost.disable"></span>

<h3 id="field-disable"><code>disable</code></h3>

<p>Determines whether a roaming host is disabled or not. When this is set
to False, the roaming host is enabled.</p>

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
  "_ref": "roaminghost/<object-reference>",
  "disable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-ddns">
<span id="enable-ddns"></span><span id="roaminghost-enable-ddns"></span><span id="roaminghost.enable_ddns"></span>

<h3 id="field-enable-ddns"><code>enable_ddns</code></h3>

<p>The dynamic DNS updates flag of the roaming host object. If set to
True, the DHCP server sends DDNS updates to DNS servers in the same
Grid, and to external DNS servers.</p>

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

<p>enable_ddns is associated with the field <a href="/reference/objects/roaminghost/#roaminghost-use-enable-ddns">use_enable_ddns</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "roaminghost/<object-reference>",
  "enable_ddns": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-pxe-lease-time">
<span id="enable-pxe-lease-time"></span><span id="roaminghost-enable-pxe-lease-time"></span><span id="roaminghost.enable_pxe_lease_time"></span>

<h3 id="field-enable-pxe-lease-time"><code>enable_pxe_lease_time</code></h3>

<p>Set this to True if you want the DHCP server to use a different lease
time for PXE clients.</p>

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
  "_ref": "roaminghost/<object-reference>",
  "enable_pxe_lease_time": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-extattrs">
<span id="extattrs"></span><span id="roaminghost-extattrs"></span><span id="roaminghost.extattrs"></span>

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
GET https://<host>/wapi/v2.13.7/roaminghost?extattrs=%3Cextattrs%3E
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
  "_ref": "roaminghost/<object-reference>",
  "extattrs": {"<attribute-name>": {"value": "<value>"}}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-force-roaming-hostname">
<span id="force-roaming-hostname"></span><span id="roaminghost-force-roaming-hostname"></span><span id="roaminghost.force_roaming_hostname"></span>

<h3 id="field-force-roaming-hostname"><code>force_roaming_hostname</code></h3>

<p>Set this to True to use the roaming host name as its ddns_hostname.</p>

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



#### force_roaming_hostname examples

<div class="field-examples" data-field-example="field-force-roaming-hostname">

Request body example:

```json
{
  "force_roaming_hostname": true
}
```

Response field example:

```json
{
  "_ref": "roaminghost/<object-reference>",
  "force_roaming_hostname": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ignore-dhcp-option-list-request">
<span id="ignore-dhcp-option-list-request"></span><span id="roaminghost-ignore-dhcp-option-list-request"></span><span id="roaminghost.ignore_dhcp_option_list_request"></span>

<h3 id="field-ignore-dhcp-option-list-request"><code>ignore_dhcp_option_list_request</code></h3>

<p>If this field is set to False, the appliance returns all the DHCP
options the client is eligible to receive, rather than only the list of
options the client has requested.</p>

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

<p>ignore_dhcp_option_list_request is associated with the field <a href="/reference/objects/roaminghost/#roaminghost-use-ignore-dhcp-option-list-request">use_ignore_dhcp_option_list_request</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "roaminghost/<object-reference>",
  "ignore_dhcp_option_list_request": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-client-hostname">
<span id="ipv6-client-hostname"></span><span id="roaminghost-ipv6-client-hostname"></span><span id="roaminghost.ipv6_client_hostname"></span>

<h3 id="field-ipv6-client-hostname"><code>ipv6_client_hostname</code></h3>

<p>The client hostname of a DHCP roaming host object. This field
specifies the host name that the DHCP client sends to the Infoblox
appliance using DHCP option 12.</p>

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

<p>The ipv6_client_hostname cannot be updated.</p>
<p>ipv6_client_hostname cannot be written.</p></div>

#### ipv6_client_hostname examples

<div class="field-examples" data-field-example="field-ipv6-client-hostname">

Response field example:

```json
{
  "_ref": "roaminghost/<object-reference>",
  "ipv6_client_hostname": "2001:db8::10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-ddns-domainname">
<span id="ipv6-ddns-domainname"></span><span id="roaminghost-ipv6-ddns-domainname"></span><span id="roaminghost.ipv6_ddns_domainname"></span>

<h3 id="field-ipv6-ddns-domainname"><code>ipv6_ddns_domainname</code></h3>

<p>The IPv6 DDNS domain name for this roaming host.</p>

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

<p>ipv6_ddns_domainname is associated with the field <a href="/reference/objects/roaminghost/#roaminghost-use-ipv6-ddns-domainname">use_ipv6_ddns_domainname</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ipv6_ddns_domainname examples

<div class="field-examples" data-field-example="field-ipv6-ddns-domainname">

Request body example:

```json
{
  "ipv6_ddns_domainname": "2001:db8::10"
}
```

Response field example:

```json
{
  "_ref": "roaminghost/<object-reference>",
  "ipv6_ddns_domainname": "2001:db8::10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-ddns-hostname">
<span id="ipv6-ddns-hostname"></span><span id="roaminghost-ipv6-ddns-hostname"></span><span id="roaminghost.ipv6_ddns_hostname"></span>

<h3 id="field-ipv6-ddns-hostname"><code>ipv6_ddns_hostname</code></h3>

<p>The IPv6 DDNS host name for this roaming host.</p>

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



#### ipv6_ddns_hostname examples

<div class="field-examples" data-field-example="field-ipv6-ddns-hostname">

Request body example:

```json
{
  "ipv6_ddns_hostname": "2001:db8::10"
}
```

Response field example:

```json
{
  "_ref": "roaminghost/<object-reference>",
  "ipv6_ddns_hostname": "2001:db8::10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-domain-name">
<span id="ipv6-domain-name"></span><span id="roaminghost-ipv6-domain-name"></span><span id="roaminghost.ipv6_domain_name"></span>

<h3 id="field-ipv6-domain-name"><code>ipv6_domain_name</code></h3>

<p>The IPv6 domain name for this roaming host.</p>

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

<p>ipv6_domain_name is associated with the field <a href="/reference/objects/roaminghost/#roaminghost-use-ipv6-domain-name">use_ipv6_domain_name</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ipv6_domain_name examples

<div class="field-examples" data-field-example="field-ipv6-domain-name">

Request body example:

```json
{
  "ipv6_domain_name": "2001:db8::10"
}
```

Response field example:

```json
{
  "_ref": "roaminghost/<object-reference>",
  "ipv6_domain_name": "2001:db8::10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-domain-name-servers">
<span id="ipv6-domain-name-servers"></span><span id="roaminghost-ipv6-domain-name-servers"></span><span id="roaminghost.ipv6_domain_name_servers"></span>

<h3 id="field-ipv6-domain-name-servers"><code>ipv6_domain_name_servers</code></h3>

<p>The IPv6 addresses of DNS recursive name servers to which the DHCP
client can send name resolution requests. The DHCP server includes
this information in the DNS Recursive Name Server option in Advertise,
Rebind, Information-Request, and Reply messages.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>ipv6_domain_name_servers is associated with the field <a href="/reference/objects/roaminghost/#roaminghost-use-ipv6-domain-name-servers">use_ipv6_domain_name_servers</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ipv6_domain_name_servers examples

<div class="field-examples" data-field-example="field-ipv6-domain-name-servers">

Request body example:

```json
{
  "ipv6_domain_name_servers": ["<ipv6_domain_name_servers>"]
}
```

Response field example:

```json
{
  "_ref": "roaminghost/<object-reference>",
  "ipv6_domain_name_servers": ["<ipv6_domain_name_servers>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-duid">
<span id="ipv6-duid"></span><span id="roaminghost-ipv6-duid"></span><span id="roaminghost.ipv6_duid"></span>

<h3 id="field-ipv6-duid"><code>ipv6_duid</code></h3>

<p>The DUID value for this roaming host.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required only when ipv6_match_option is set to DUID.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>



#### ipv6_duid examples

<div class="field-examples" data-field-example="field-ipv6-duid">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/roaminghost?ipv6_duid=%3Cipv6_duid%3E
```

Request body example:

```json
{
  "ipv6_duid": "2001:db8::10"
}
```

Response field example:

```json
{
  "_ref": "roaminghost/<object-reference>",
  "ipv6_duid": "2001:db8::10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-enable-ddns">
<span id="ipv6-enable-ddns"></span><span id="roaminghost-ipv6-enable-ddns"></span><span id="roaminghost.ipv6_enable_ddns"></span>

<h3 id="field-ipv6-enable-ddns"><code>ipv6_enable_ddns</code></h3>

<p>Set this to True to enable IPv6 DDNS.</p>

| Attribute | Value |
|---|---|
| Type | Bool. Values with leading or trailing white space are not valid for this field. |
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

<p>ipv6_enable_ddns is associated with the field <a href="/reference/objects/roaminghost/#roaminghost-use-ipv6-enable-ddns">use_ipv6_enable_ddns</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ipv6_enable_ddns examples

<div class="field-examples" data-field-example="field-ipv6-enable-ddns">

Request body example:

```json
{
  "ipv6_enable_ddns": true
}
```

Response field example:

```json
{
  "_ref": "roaminghost/<object-reference>",
  "ipv6_enable_ddns": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-force-roaming-hostname">
<span id="ipv6-force-roaming-hostname"></span><span id="roaminghost-ipv6-force-roaming-hostname"></span><span id="roaminghost.ipv6_force_roaming_hostname"></span>

<h3 id="field-ipv6-force-roaming-hostname"><code>ipv6_force_roaming_hostname</code></h3>

<p>Set this to True to use the roaming host name as its ddns_hostname.</p>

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



#### ipv6_force_roaming_hostname examples

<div class="field-examples" data-field-example="field-ipv6-force-roaming-hostname">

Request body example:

```json
{
  "ipv6_force_roaming_hostname": true
}
```

Response field example:

```json
{
  "_ref": "roaminghost/<object-reference>",
  "ipv6_force_roaming_hostname": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-mac-address">
<span id="ipv6-mac-address"></span><span id="roaminghost-ipv6-mac-address"></span><span id="roaminghost.ipv6_mac_address"></span>

<h3 id="field-ipv6-mac-address"><code>ipv6_mac_address</code></h3>

<p>The MAC address for this roaming host.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required only when ipv6_match_option is set to V6_MAC_ADDRESS.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>



#### ipv6_mac_address examples

<div class="field-examples" data-field-example="field-ipv6-mac-address">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/roaminghost?ipv6_mac_address=%3Cipv6_mac_address%3E
```

Request body example:

```json
{
  "ipv6_mac_address": "2001:db8::10"
}
```

Response field example:

```json
{
  "_ref": "roaminghost/<object-reference>",
  "ipv6_mac_address": "2001:db8::10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-match-option">
<span id="ipv6-match-option"></span><span id="roaminghost-ipv6-match-option"></span><span id="roaminghost.ipv6_match_option"></span>

<h3 id="field-ipv6-match-option"><code>ipv6_match_option</code></h3>

<p>The identification method for an IPv6 or mixed IPv4/IPv6 roaming host.
The supported values for this field are “DUID” or “V6_MAC_ADDRESS”, which
specify what option should be used to identify the specific DHCPv6 client.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: DUID V6_MAC_ADDRESS |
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
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### ipv6_match_option examples

<div class="field-examples" data-field-example="field-ipv6-match-option">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/roaminghost?ipv6_match_option=%3Cipv6_match_option%3E
```

Request body example:

```json
{
  "ipv6_match_option": "2001:db8::10"
}
```

Response field example:

```json
{
  "_ref": "roaminghost/<object-reference>",
  "ipv6_match_option": "2001:db8::10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-options">
<span id="ipv6-options"></span><span id="roaminghost-ipv6-options"></span><span id="roaminghost.ipv6_options"></span>

<h3 id="field-ipv6-options"><code>ipv6_options</code></h3>

<p>An array of <a href="/reference/structs/#struct-dhcpoption">DHCP option</a> structs
that lists the DHCP options associated with the object.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-dhcpoption">DHCP option</a> struct array. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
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

<p>ipv6_options is associated with the field <a href="/reference/objects/roaminghost/#roaminghost-use-ipv6-options">use_ipv6_options</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ipv6_options examples

<div class="field-examples" data-field-example="field-ipv6-options">

Request body example:

```json
{
  "ipv6_options": ["<ipv6_options>"]
}
```

Response field example:

```json
{
  "_ref": "roaminghost/<object-reference>",
  "ipv6_options": ["<ipv6_options>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-template">
<span id="ipv6-template"></span><span id="roaminghost-ipv6-template"></span><span id="roaminghost.ipv6_template"></span>

<h3 id="field-ipv6-template"><code>ipv6_template</code></h3>

<p>If set on creation, the roaming host will be created according to
the values specified in the named IPv6 roaming host template.</p>

| Attribute | Value |
|---|---|
| Type | String. |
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

<p>The ipv6_template cannot be updated.</p>
<p>ipv6_template is not readable.</p></div>

#### ipv6_template examples

<div class="field-examples" data-field-example="field-ipv6-template">

Request body example:

```json
{
  "ipv6_template": "2001:db8::10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-mac">
<span id="mac"></span><span id="roaminghost-mac"></span><span id="roaminghost.mac"></span>

<h3 id="field-mac"><code>mac</code></h3>

<p>The MAC address for this roaming host.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required only when match_client is set to its default value - MAC_ADDRESS.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>



#### mac examples

<div class="field-examples" data-field-example="field-mac">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/roaminghost?mac=%3Cmac%3E
```

Request body example:

```json
{
  "mac": "<mac>"
}
```

Response field example:

```json
{
  "_ref": "roaminghost/<object-reference>",
  "mac": "<mac>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-match-client">
<span id="match-client"></span><span id="roaminghost-match-client"></span><span id="roaminghost.match_client"></span>

<h3 id="field-match-client"><code>match_client</code></h3>

<p>The match-client value for this roaming host.
Valid values are:</p>
<p>“MAC_ADDRESS”: The fixed IP address is leased to the matching MAC
address.</p>
<p>“CLIENT_ID”: The fixed IP address is leased to the matching DHCP client
identifier.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: CLIENT_ID MAC_ADDRESS |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required only when address_type is set to “ipv4” or “both”.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### match_client examples

<div class="field-examples" data-field-example="field-match-client">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/roaminghost?match_client=%3Cmatch_client%3E
```

Request body example:

```json
{
  "match_client": "<match_client>"
}
```

Response field example:

```json
{
  "_ref": "roaminghost/<object-reference>",
  "match_client": "<match_client>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="roaminghost-name"></span><span id="roaminghost.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The name of this roaming host.</p>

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
GET https://<host>/wapi/v2.13.7/roaminghost?name=%3Cname%3E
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
  "_ref": "roaminghost/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-network-view">
<span id="network-view"></span><span id="roaminghost-network-view"></span><span id="roaminghost.network_view"></span>

<h3 id="field-network-view"><code>network_view</code></h3>

<p>The name of the network view in which this roaming host resides.</p>

| Attribute | Value |
|---|---|
| Type | String. |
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

<p>The network_view is part of the base object.</p></div>

#### network_view examples

<div class="field-examples" data-field-example="field-network-view">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/roaminghost?network_view=%3Cnetwork_view%3E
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
  "_ref": "roaminghost/<object-reference>",
  "network_view": "<network_view>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-nextserver">
<span id="nextserver"></span><span id="roaminghost-nextserver"></span><span id="roaminghost.nextserver"></span>

<h3 id="field-nextserver"><code>nextserver</code></h3>

<p>The name in <a href="/reference/glossary/#glossary-fqdn">FQDN</a> and/or <a href="/reference/glossary/#glossary-ipv4addr">IPv4 Address</a> format of the next
server that the host needs to boot.</p>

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

<p>nextserver is associated with the field <a href="/reference/objects/roaminghost/#roaminghost-use-nextserver">use_nextserver</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "roaminghost/<object-reference>",
  "nextserver": "<nextserver>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-options">
<span id="options"></span><span id="roaminghost-options"></span><span id="roaminghost.options"></span>

<h3 id="field-options"><code>options</code></h3>

<p>An array of <a href="/reference/structs/#struct-dhcpoption">DHCP option</a> structs
that lists the DHCP options associated with the object.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-dhcpoption">DHCP option</a> struct array. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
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

<p>options is associated with the field <a href="/reference/objects/roaminghost/#roaminghost-use-options">use_options</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "roaminghost/<object-reference>",
  "options": ["<options>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-preferred-lifetime">
<span id="preferred-lifetime"></span><span id="roaminghost-preferred-lifetime"></span><span id="roaminghost.preferred_lifetime"></span>

<h3 id="field-preferred-lifetime"><code>preferred_lifetime</code></h3>

<p>The preferred lifetime value for this roaming host object.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 27000 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>27000</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>preferred_lifetime is associated with the field <a href="/reference/objects/roaminghost/#roaminghost-use-preferred-lifetime">use_preferred_lifetime</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### preferred_lifetime examples

<div class="field-examples" data-field-example="field-preferred-lifetime">

Request body example:

```json
{
  "preferred_lifetime": 10
}
```

Response field example:

```json
{
  "_ref": "roaminghost/<object-reference>",
  "preferred_lifetime": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-pxe-lease-time">
<span id="pxe-lease-time"></span><span id="roaminghost-pxe-lease-time"></span><span id="roaminghost.pxe_lease_time"></span>

<h3 id="field-pxe-lease-time"><code>pxe_lease_time</code></h3>

<p>The PXE lease time value for this roaming host object. Some hosts use
PXE (Preboot Execution Environment) to boot remotely from a server. To
better manage your IP resources, set a different lease time for PXE
boot requests. You can configure the DHCP server to allocate an IP
address with a shorter lease time to hosts that send PXE boot requests,
so IP addresses are not leased longer than necessary.</p>
<p>A <a href="/reference/glossary/#glossary-uint">32-bit unsigned integer</a> that represents the duration, in seconds, for which
the update is cached. Zero indicates that the update is not cached.</p>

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

<p>pxe_lease_time is associated with the field <a href="/reference/objects/roaminghost/#roaminghost-use-pxe-lease-time">use_pxe_lease_time</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "roaminghost/<object-reference>",
  "pxe_lease_time": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-template">
<span id="template"></span><span id="roaminghost-template"></span><span id="roaminghost.template"></span>

<h3 id="field-template"><code>template</code></h3>

<p>If set on creation, the roaming host will be created according to
the values specified in the named template.</p>

| Attribute | Value |
|---|---|
| Type | String. |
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

<section class="field-detail" aria-labelledby="field-use-bootfile">
<span id="use-bootfile"></span><span id="roaminghost-use-bootfile"></span><span id="roaminghost.use_bootfile"></span>

<h3 id="field-use-bootfile"><code>use_bootfile</code></h3>

<p>Use flag for: bootfile</p>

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
  "_ref": "roaminghost/<object-reference>",
  "use_bootfile": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-bootserver">
<span id="use-bootserver"></span><span id="roaminghost-use-bootserver"></span><span id="roaminghost.use_bootserver"></span>

<h3 id="field-use-bootserver"><code>use_bootserver</code></h3>

<p>Use flag for: bootserver</p>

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
  "_ref": "roaminghost/<object-reference>",
  "use_bootserver": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ddns-domainname">
<span id="use-ddns-domainname"></span><span id="roaminghost-use-ddns-domainname"></span><span id="roaminghost.use_ddns_domainname"></span>

<h3 id="field-use-ddns-domainname"><code>use_ddns_domainname</code></h3>

<p>Use flag for: ddns_domainname</p>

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
  "_ref": "roaminghost/<object-reference>",
  "use_ddns_domainname": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-deny-bootp">
<span id="use-deny-bootp"></span><span id="roaminghost-use-deny-bootp"></span><span id="roaminghost.use_deny_bootp"></span>

<h3 id="field-use-deny-bootp"><code>use_deny_bootp</code></h3>

<p>Use flag for: deny_bootp</p>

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
  "_ref": "roaminghost/<object-reference>",
  "use_deny_bootp": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-enable-ddns">
<span id="use-enable-ddns"></span><span id="roaminghost-use-enable-ddns"></span><span id="roaminghost.use_enable_ddns"></span>

<h3 id="field-use-enable-ddns"><code>use_enable_ddns</code></h3>

<p>Use flag for: enable_ddns</p>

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
  "_ref": "roaminghost/<object-reference>",
  "use_enable_ddns": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ignore-dhcp-option-list-request">
<span id="use-ignore-dhcp-option-list-request"></span><span id="roaminghost-use-ignore-dhcp-option-list-request"></span><span id="roaminghost.use_ignore_dhcp_option_list_request"></span>

<h3 id="field-use-ignore-dhcp-option-list-request"><code>use_ignore_dhcp_option_list_request</code></h3>

<p>Use flag for: ignore_dhcp_option_list_request</p>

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
  "_ref": "roaminghost/<object-reference>",
  "use_ignore_dhcp_option_list_request": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ipv6-ddns-domainname">
<span id="use-ipv6-ddns-domainname"></span><span id="roaminghost-use-ipv6-ddns-domainname"></span><span id="roaminghost.use_ipv6_ddns_domainname"></span>

<h3 id="field-use-ipv6-ddns-domainname"><code>use_ipv6_ddns_domainname</code></h3>

<p>Use flag for: ipv6_ddns_domainname</p>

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



#### use_ipv6_ddns_domainname examples

<div class="field-examples" data-field-example="field-use-ipv6-ddns-domainname">

Request body example:

```json
{
  "use_ipv6_ddns_domainname": true
}
```

Response field example:

```json
{
  "_ref": "roaminghost/<object-reference>",
  "use_ipv6_ddns_domainname": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ipv6-domain-name">
<span id="use-ipv6-domain-name"></span><span id="roaminghost-use-ipv6-domain-name"></span><span id="roaminghost.use_ipv6_domain_name"></span>

<h3 id="field-use-ipv6-domain-name"><code>use_ipv6_domain_name</code></h3>

<p>Use flag for: ipv6_domain_name</p>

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



#### use_ipv6_domain_name examples

<div class="field-examples" data-field-example="field-use-ipv6-domain-name">

Request body example:

```json
{
  "use_ipv6_domain_name": true
}
```

Response field example:

```json
{
  "_ref": "roaminghost/<object-reference>",
  "use_ipv6_domain_name": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ipv6-domain-name-servers">
<span id="use-ipv6-domain-name-servers"></span><span id="roaminghost-use-ipv6-domain-name-servers"></span><span id="roaminghost.use_ipv6_domain_name_servers"></span>

<h3 id="field-use-ipv6-domain-name-servers"><code>use_ipv6_domain_name_servers</code></h3>

<p>Use flag for: ipv6_domain_name_servers</p>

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



#### use_ipv6_domain_name_servers examples

<div class="field-examples" data-field-example="field-use-ipv6-domain-name-servers">

Request body example:

```json
{
  "use_ipv6_domain_name_servers": true
}
```

Response field example:

```json
{
  "_ref": "roaminghost/<object-reference>",
  "use_ipv6_domain_name_servers": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ipv6-enable-ddns">
<span id="use-ipv6-enable-ddns"></span><span id="roaminghost-use-ipv6-enable-ddns"></span><span id="roaminghost.use_ipv6_enable_ddns"></span>

<h3 id="field-use-ipv6-enable-ddns"><code>use_ipv6_enable_ddns</code></h3>

<p>Use flag for: ipv6_enable_ddns</p>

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



#### use_ipv6_enable_ddns examples

<div class="field-examples" data-field-example="field-use-ipv6-enable-ddns">

Request body example:

```json
{
  "use_ipv6_enable_ddns": true
}
```

Response field example:

```json
{
  "_ref": "roaminghost/<object-reference>",
  "use_ipv6_enable_ddns": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ipv6-options">
<span id="use-ipv6-options"></span><span id="roaminghost-use-ipv6-options"></span><span id="roaminghost.use_ipv6_options"></span>

<h3 id="field-use-ipv6-options"><code>use_ipv6_options</code></h3>

<p>Use flag for: ipv6_options</p>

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



#### use_ipv6_options examples

<div class="field-examples" data-field-example="field-use-ipv6-options">

Request body example:

```json
{
  "use_ipv6_options": true
}
```

Response field example:

```json
{
  "_ref": "roaminghost/<object-reference>",
  "use_ipv6_options": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-nextserver">
<span id="use-nextserver"></span><span id="roaminghost-use-nextserver"></span><span id="roaminghost.use_nextserver"></span>

<h3 id="field-use-nextserver"><code>use_nextserver</code></h3>

<p>Use flag for: nextserver</p>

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
  "_ref": "roaminghost/<object-reference>",
  "use_nextserver": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-options">
<span id="use-options"></span><span id="roaminghost-use-options"></span><span id="roaminghost.use_options"></span>

<h3 id="field-use-options"><code>use_options</code></h3>

<p>Use flag for: options</p>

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
  "_ref": "roaminghost/<object-reference>",
  "use_options": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-preferred-lifetime">
<span id="use-preferred-lifetime"></span><span id="roaminghost-use-preferred-lifetime"></span><span id="roaminghost.use_preferred_lifetime"></span>

<h3 id="field-use-preferred-lifetime"><code>use_preferred_lifetime</code></h3>

<p>Use flag for: preferred_lifetime</p>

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



#### use_preferred_lifetime examples

<div class="field-examples" data-field-example="field-use-preferred-lifetime">

Request body example:

```json
{
  "use_preferred_lifetime": true
}
```

Response field example:

```json
{
  "_ref": "roaminghost/<object-reference>",
  "use_preferred_lifetime": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-pxe-lease-time">
<span id="use-pxe-lease-time"></span><span id="roaminghost-use-pxe-lease-time"></span><span id="roaminghost.use_pxe_lease_time"></span>

<h3 id="field-use-pxe-lease-time"><code>use_pxe_lease_time</code></h3>

<p>Use flag for: pxe_lease_time</p>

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
  "_ref": "roaminghost/<object-reference>",
  "use_pxe_lease_time": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-valid-lifetime">
<span id="use-valid-lifetime"></span><span id="roaminghost-use-valid-lifetime"></span><span id="roaminghost.use_valid_lifetime"></span>

<h3 id="field-use-valid-lifetime"><code>use_valid_lifetime</code></h3>

<p>Use flag for: valid_lifetime</p>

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



#### use_valid_lifetime examples

<div class="field-examples" data-field-example="field-use-valid-lifetime">

Request body example:

```json
{
  "use_valid_lifetime": true
}
```

Response field example:

```json
{
  "_ref": "roaminghost/<object-reference>",
  "use_valid_lifetime": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-valid-lifetime">
<span id="valid-lifetime"></span><span id="roaminghost-valid-lifetime"></span><span id="roaminghost.valid_lifetime"></span>

<h3 id="field-valid-lifetime"><code>valid_lifetime</code></h3>

<p>The valid lifetime value for this roaming host object.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 43200 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>43200</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>valid_lifetime is associated with the field <a href="/reference/objects/roaminghost/#roaminghost-use-valid-lifetime">use_valid_lifetime</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### valid_lifetime examples

<div class="field-examples" data-field-example="field-valid-lifetime">

Request body example:

```json
{
  "valid_lifetime": 10
}
```

Response field example:

```json
{
  "_ref": "roaminghost/<object-reference>",
  "valid_lifetime": 10
}
```

</div>

</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-682-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-682-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-682-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-682-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-682-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-682-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-682-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-682-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-682-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-682-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-682-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-682-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-682-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-682-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/roaminghost?_return_fields=address_type%2Cname%2Cnetwork_view&_max_results=25"
```

</div>
<div id="tabs-682-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-682-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/roaminghost?_return_fields=address_type%2Cname%2Cnetwork_view&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-682-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-682-python-tab" data-language="python">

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
    "roaminghost",
    params={"_return_fields": "address_type,name,network_view", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-682-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-682-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/roaminghost?_return_fields=address_type%2Cname%2Cnetwork_view&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-682-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-682-go-tab" data-language="go">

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

    object := newWAPIObject("roaminghost", []string{"address_type", "name", "network_view"}, nil)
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
<div id="tabs-682-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-682-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/roaminghost", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "address_type,name,network_view"), ("_max_results", "25")])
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
https://GRID_HOST/wapi/v2.13.7/roaminghost?comment%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

### Create example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-683-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-683-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-683-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-683-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-683-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-683-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-683-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-683-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-683-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-683-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-683-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-683-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-683-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-683-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "dhcp_client_identifier": "<dhcp_client_identifier>",   "ipv6_duid": "<ipv6_duid>",   "ipv6_mac_address": "<ipv6_mac_address>",   "mac": "<mac>",   "match_client": "<match_client>",   "name": "<name>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/roaminghost"
```

</div>
<div id="tabs-683-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-683-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "dhcp_client_identifier": "<dhcp_client_identifier>",   "ipv6_duid": "<ipv6_duid>",   "ipv6_mac_address": "<ipv6_mac_address>",   "mac": "<mac>",   "match_client": "<match_client>",   "name": "<name>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/roaminghost"
```

</div>
<div id="tabs-683-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-683-python-tab" data-language="python">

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
  "dhcp_client_identifier": "<dhcp_client_identifier>",
  "ipv6_duid": "<ipv6_duid>",
  "ipv6_mac_address": "<ipv6_mac_address>",
  "mac": "<mac>",
  "match_client": "<match_client>",
  "name": "<name>"
}

# Create operations target the object collection endpoint.
response = wapi.post("roaminghost", json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-683-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-683-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "dhcp_client_identifier": "<dhcp_client_identifier>",
  "ipv6_duid": "<ipv6_duid>",
  "ipv6_mac_address": "<ipv6_mac_address>",
  "mac": "<mac>",
  "match_client": "<match_client>",
  "name": "<name>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/roaminghost"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-683-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-683-go-tab" data-language="go">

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
  "dhcp_client_identifier": "<dhcp_client_identifier>",
  "ipv6_duid": "<ipv6_duid>",
  "ipv6_mac_address": "<ipv6_mac_address>",
  "mac": "<mac>",
  "match_client": "<match_client>",
  "name": "<name>"
}`
    payload := map[string]interface{}{}
    if err := json.Unmarshal([]byte(payloadJSON), &payload); err != nil {
        panic(err)
    }

    object := newWAPIObject("roaminghost", nil, payload)
    ref, err := conn.CreateObject(object)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-683-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-683-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/roaminghost", host);
    let payload: Value = serde_json::from_str(r#"{
  "dhcp_client_identifier": "<dhcp_client_identifier>",
  "ipv6_duid": "<ipv6_duid>",
  "ipv6_mac_address": "<ipv6_mac_address>",
  "mac": "<mac>",
  "match_client": "<match_client>",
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
<button id="tabs-684-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-684-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-684-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-684-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-684-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-684-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-684-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-684-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-684-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-684-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-684-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-684-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-684-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-684-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "address_type": "192.0.2.10",   "bootfile": "<bootfile>" }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-684-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-684-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "address_type": "192.0.2.10",   "bootfile": "<bootfile>" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-684-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-684-python-tab" data-language="python">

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
  "address_type": "192.0.2.10",
  "bootfile": "<bootfile>"
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-684-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-684-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "address_type": "192.0.2.10",
  "bootfile": "<bootfile>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-684-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-684-go-tab" data-language="go">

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
  "address_type": "192.0.2.10",
  "bootfile": "<bootfile>"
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
<div id="tabs-684-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-684-rust-tab" data-language="rust">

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
  "address_type": "192.0.2.10",
  "bootfile": "<bootfile>"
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
<button id="tabs-685-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-685-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-685-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-685-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-685-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-685-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-685-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-685-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-685-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-685-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-685-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-685-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-685-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-685-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-685-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-685-bash-tab" data-language="bash">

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
<div id="tabs-685-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-685-python-tab" data-language="python">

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
<div id="tabs-685-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-685-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-685-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-685-go-tab" data-language="go">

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
<div id="tabs-685-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-685-rust-tab" data-language="rust">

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
    "_ref": "roaminghost/<object-reference>",
    "address_type": "192.0.2.10"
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
<tr class="row-even"><td><p>address_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>bootfile</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>bootserver</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>client_identifier_prepend_zero</p></td>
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
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>ddns_domainname</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ddns_hostname</p></td>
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
<tr class="row-even"><td><p>dhcp_client_identifier</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>disable</p></td>
<td><p>Bool</p></td>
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
<tr class="row-odd"><td><p>enable_pxe_lease_time</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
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
<tr class="row-odd"><td><p>force_roaming_hostname</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ignore_dhcp_option_list_request</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_client_hostname</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_ddns_domainname</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_ddns_hostname</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_domain_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_domain_name_servers</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_duid</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_enable_ddns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_force_roaming_hostname</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_mac_address</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_match_option</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_options</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_template</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>mac</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>match_client</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>network_view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>nextserver</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>options</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>preferred_lifetime</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>pxe_lease_time</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>template</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_bootfile</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_bootserver</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ddns_domainname</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_deny_bootp</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_enable_ddns</p></td>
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
<tr class="row-even"><td><p>use_ipv6_ddns_domainname</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ipv6_domain_name</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ipv6_domain_name_servers</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ipv6_enable_ddns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ipv6_options</p></td>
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
<tr class="row-odd"><td><p>use_preferred_lifetime</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_pxe_lease_time</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_valid_lifetime</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>valid_lifetime</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
<p>* Required in some cases, see detailed field description above.</p>
</section>
