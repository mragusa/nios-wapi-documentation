---
layout: "layouts/object.njk"
title: "msserver : Microsoft Server object."
objectName: "msserver"
objectTitle: "Microsoft Server object"
description: "This object represents the Microsoft Server."
sourcePath: "objects/msserver.html"
permalink: "/reference/objects/msserver/index.html"
---

<span id="module-msserver"></span><span id="msserver-microsoft-server-object"></span>

## Object reference

<p>References to msserver are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of a Microsoft Server object reference has the following
components:</p>
<blockquote><ul>
<li><p>The address of the Microsoft Server.</p></li>
</ul>
</blockquote>
<p>Example: msserver/ZG5zLm5ldHdvcmtfdmlldyQxMTk:1.0.0.1</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/msserver` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/msserver` | Create operation against the object collection. Request body contains writable fields. |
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

- `address`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`ad_domain`](#field-ad-domain) | String. | Optional/conditional | Yes | No | No |
| [`ad_sites`](#field-ad-sites) | A <a href="/reference/structs/#struct-adsites">Microsoft Server AD Sites</a> struct. | Optional/conditional | Yes | Yes | No |
| [`ad_user`](#field-ad-user) | A <a href="/reference/structs/#struct-msserver-aduser">Microsoft Server AD user</a> struct. | Optional/conditional | Yes | Yes | No |
| [`address`](#field-address) | String. Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`comment`](#field-comment) | String. | Optional/conditional | Yes | Yes | No |
| [`connection_status`](#field-connection-status) | String. | Optional/conditional | Yes | No | No |
| [`connection_status_detail`](#field-connection-status-detail) | String. | Optional/conditional | Yes | No | No |
| [`dhcp_server`](#field-dhcp-server) | A <a href="/reference/structs/#struct-dhcpserver">Microsoft Server DHCP Properties struct for MsServer Object</a> struct. | Optional/conditional | Yes | Yes | No |
| [`disabled`](#field-disabled) | Bool. | Optional/conditional | Yes | Yes | No |
| [`dns_server`](#field-dns-server) | A <a href="/reference/structs/#struct-dnsserver">Microsoft server DNS</a> struct. | Optional/conditional | Yes | Yes | No |
| [`dns_view`](#field-dns-view) | String. | Optional/conditional | Yes | Yes | No |
| [`extattrs`](#field-extattrs) | Extensible attributes. This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. | Optional/conditional | Yes | Yes | Yes |
| [`grid_member`](#field-grid-member) | String. | Optional/conditional | Yes | Yes | Yes |
| [`last_seen`](#field-last-seen) | Timestamp. | Optional/conditional | Yes | No | No |
| [`log_destination`](#field-log-destination) | String. Valid values are: MSLOG SYSLOG | Optional/conditional | Yes | Yes | No |
| [`log_level`](#field-log-level) | String. Valid values are: ADVANCED FULL MINIMUM NORMAL | Optional/conditional | Yes | Yes | No |
| [`login_name`](#field-login-name) | String. | Optional/conditional | Yes | Yes | No |
| [`login_password`](#field-login-password) | String. | Optional/conditional | No | Yes | No |
| [`managing_member`](#field-managing-member) | String. | Optional/conditional | Yes | No | No |
| [`ms_max_connection`](#field-ms-max-connection) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`ms_rpc_timeout_in_seconds`](#field-ms-rpc-timeout-in-seconds) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`network_view`](#field-network-view) | String. | Optional/conditional | Yes | Yes | No |
| [`read_only`](#field-read-only) | Bool. | Optional/conditional | Yes | No | No |
| [`root_ad_domain`](#field-root-ad-domain) | String. | Optional/conditional | Yes | No | No |
| [`server_name`](#field-server-name) | String. | Optional/conditional | Yes | No | No |
| [`synchronization_min_delay`](#field-synchronization-min-delay) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`synchronization_status`](#field-synchronization-status) | String. Valid values are: ERROR OK WARNING | Optional/conditional | Yes | No | No |
| [`synchronization_status_detail`](#field-synchronization-status-detail) | String. | Optional/conditional | Yes | No | No |
| [`use_log_destination`](#field-use-log-destination) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ms_max_connection`](#field-use-ms-max-connection) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ms_rpc_timeout_in_seconds`](#field-use-ms-rpc-timeout-in-seconds) | Bool. | Optional/conditional | Yes | Yes | No |
| [`version`](#field-version) | String. | Optional/conditional | Yes | No | No |

<section class="field-detail" aria-labelledby="field-ad-domain">
<span id="ad-domain"></span><span id="msserver-ad-domain"></span><span id="msserver.ad_domain"></span>

<h3 id="field-ad-domain"><code>ad_domain</code></h3>

<p>The Active Directory domain to which this server belongs
(if applicable).</p>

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

<p>The ad_domain cannot be updated.</p>
<p>ad_domain cannot be written.</p></div>

#### ad_domain examples

<div class="field-examples" data-field-example="field-ad-domain">

Response field example:

```json
{
  "_ref": "msserver/<object-reference>",
  "ad_domain": "<ad_domain>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ad-sites">
<span id="ad-sites"></span><span id="msserver-ad-sites"></span><span id="msserver.ad_sites"></span>

<h3 id="field-ad-sites"><code>ad_sites</code></h3>

<p>The Active Directory Sites information</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-adsites">Microsoft Server AD Sites</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ad_sites examples

<div class="field-examples" data-field-example="field-ad-sites">

Request body example:

```json
{
  "ad_sites": {"value":"<ad_sites>"}
}
```

Response field example:

```json
{
  "_ref": "msserver/<object-reference>",
  "ad_sites": {"value":"<ad_sites>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ad-user">
<span id="ad-user"></span><span id="msserver-ad-user"></span><span id="msserver.ad_user"></span>

<h3 id="field-ad-user"><code>ad_user</code></h3>

<p>The Active Directory User synchronization information.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-msserver-aduser">Microsoft Server AD user</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ad_user examples

<div class="field-examples" data-field-example="field-ad-user">

Request body example:

```json
{
  "ad_user": {"value":"<ad_user>"}
}
```

Response field example:

```json
{
  "_ref": "msserver/<object-reference>",
  "ad_user": {"value":"<ad_user>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-address">
<span id="address"></span><span id="msserver-address"></span><span id="msserver.address"></span>

<h3 id="field-address"><code>address</code></h3>

<p>The address or FQDN of the server.</p>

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

<p>The address is part of the base object.</p></div>

#### address examples

<div class="field-examples" data-field-example="field-address">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/msserver?address=%3Caddress%3E
```

Request body example:

```json
{
  "address": "192.0.2.10"
}
```

Response field example:

```json
{
  "_ref": "msserver/<object-reference>",
  "address": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="msserver-comment"></span><span id="msserver.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>User comments for this Microsoft Server</p>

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



#### comment examples

<div class="field-examples" data-field-example="field-comment">

Request body example:

```json
{
  "comment": "<comment>"
}
```

Response field example:

```json
{
  "_ref": "msserver/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-connection-status">
<span id="connection-status"></span><span id="msserver-connection-status"></span><span id="msserver.connection_status"></span>

<h3 id="field-connection-status"><code>connection_status</code></h3>

<p>Result of the last RPC connection attempt made</p>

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

<p>The connection_status cannot be updated.</p>
<p>connection_status cannot be written.</p></div>

#### connection_status examples

<div class="field-examples" data-field-example="field-connection-status">

Response field example:

```json
{
  "_ref": "msserver/<object-reference>",
  "connection_status": "<connection_status>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-connection-status-detail">
<span id="connection-status-detail"></span><span id="msserver-connection-status-detail"></span><span id="msserver.connection_status_detail"></span>

<h3 id="field-connection-status-detail"><code>connection_status_detail</code></h3>

<p>Detail of the last connection attempt made</p>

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

<p>The connection_status_detail cannot be updated.</p>
<p>connection_status_detail cannot be written.</p></div>

#### connection_status_detail examples

<div class="field-examples" data-field-example="field-connection-status-detail">

Response field example:

```json
{
  "_ref": "msserver/<object-reference>",
  "connection_status_detail": "<connection_status_detail>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dhcp-server">
<span id="dhcp-server"></span><span id="msserver-dhcp-server"></span><span id="msserver.dhcp_server"></span>

<h3 id="field-dhcp-server"><code>dhcp_server</code></h3>

<p>RW fields needed for DHCP purposes at Microsoft Server level</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-dhcpserver">Microsoft Server DHCP Properties struct for MsServer Object</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### dhcp_server examples

<div class="field-examples" data-field-example="field-dhcp-server">

Request body example:

```json
{
  "dhcp_server": {"value":"<dhcp_server>"}
}
```

Response field example:

```json
{
  "_ref": "msserver/<object-reference>",
  "dhcp_server": {"value":"<dhcp_server>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disabled">
<span id="disabled"></span><span id="msserver-disabled"></span><span id="msserver.disabled"></span>

<h3 id="field-disabled"><code>disabled</code></h3>

<p>Allow/forbids usage of this Microsoft Server</p>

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



#### disabled examples

<div class="field-examples" data-field-example="field-disabled">

Request body example:

```json
{
  "disabled": true
}
```

Response field example:

```json
{
  "_ref": "msserver/<object-reference>",
  "disabled": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-server">
<span id="dns-server"></span><span id="msserver-dns-server"></span><span id="msserver.dns_server"></span>

<h3 id="field-dns-server"><code>dns_server</code></h3>

<p>Structure containing DNS information</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-dnsserver">Microsoft server DNS</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### dns_server examples

<div class="field-examples" data-field-example="field-dns-server">

Request body example:

```json
{
  "dns_server": {"value":"<dns_server>"}
}
```

Response field example:

```json
{
  "_ref": "msserver/<object-reference>",
  "dns_server": {"value":"<dns_server>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-view">
<span id="dns-view"></span><span id="msserver-dns-view"></span><span id="msserver.dns_view"></span>

<h3 id="field-dns-view"><code>dns_view</code></h3>

<p>Reference to the DNS view</p>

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



#### dns_view examples

<div class="field-examples" data-field-example="field-dns-view">

Request body example:

```json
{
  "dns_view": "<dns_view>"
}
```

Response field example:

```json
{
  "_ref": "msserver/<object-reference>",
  "dns_view": "<dns_view>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-extattrs">
<span id="extattrs"></span><span id="msserver-extattrs"></span><span id="msserver.extattrs"></span>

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
GET https://<host>/wapi/v2.13.7/msserver?extattrs=%3Cextattrs%3E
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
  "_ref": "msserver/<object-reference>",
  "extattrs": {"<attribute-name>": {"value": "<value>"}}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-grid-member">
<span id="grid-member"></span><span id="msserver-grid-member"></span><span id="msserver.grid_member"></span>

<h3 id="field-grid-member"><code>grid_member</code></h3>

<p>eference to the assigned grid member</p>

| Attribute | Value |
|---|---|
| Type | String. |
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
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### grid_member examples

<div class="field-examples" data-field-example="field-grid-member">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/msserver?grid_member=%3Cgrid_member%3E
```

Request body example:

```json
{
  "grid_member": "<grid_member>"
}
```

Response field example:

```json
{
  "_ref": "msserver/<object-reference>",
  "grid_member": "<grid_member>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-last-seen">
<span id="last-seen"></span><span id="msserver-last-seen"></span><span id="msserver.last_seen"></span>

<h3 id="field-last-seen"><code>last_seen</code></h3>

<p>Timestamp of the last message received</p>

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
  "_ref": "msserver/<object-reference>",
  "last_seen": "<last_seen>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-log-destination">
<span id="log-destination"></span><span id="msserver-log-destination"></span><span id="msserver.log_destination"></span>

<h3 id="field-log-destination"><code>log_destination</code></h3>

<p>Directs logging of sync messages either to syslog or mslog</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: MSLOG SYSLOG |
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

<p>log_destination is associated with the field <a href="/reference/objects/msserver/#msserver-use-log-destination">use_log_destination</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### log_destination examples

<div class="field-examples" data-field-example="field-log-destination">

Request body example:

```json
{
  "log_destination": "<log_destination>"
}
```

Response field example:

```json
{
  "_ref": "msserver/<object-reference>",
  "log_destination": "<log_destination>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-log-level">
<span id="log-level"></span><span id="msserver-log-level"></span><span id="msserver.log_level"></span>

<h3 id="field-log-level"><code>log_level</code></h3>

<p>Log level for this Microsoft Server</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: ADVANCED FULL MINIMUM NORMAL |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### log_level examples

<div class="field-examples" data-field-example="field-log-level">

Request body example:

```json
{
  "log_level": "<log_level>"
}
```

Response field example:

```json
{
  "_ref": "msserver/<object-reference>",
  "log_level": "<log_level>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-login-name">
<span id="login-name"></span><span id="msserver-login-name"></span><span id="msserver.login_name"></span>

<h3 id="field-login-name"><code>login_name</code></h3>

<p>Microsoft Server login name, with optional domainname</p>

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



#### login_name examples

<div class="field-examples" data-field-example="field-login-name">

Request body example:

```json
{
  "login_name": "<login_name>"
}
```

Response field example:

```json
{
  "_ref": "msserver/<object-reference>",
  "login_name": "<login_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-login-password">
<span id="login-password"></span><span id="msserver-login-password"></span><span id="msserver.login_password"></span>

<h3 id="field-login-password"><code>login_password</code></h3>

<p>Microsoft Server login password</p>

| Attribute | Value |
|---|---|
| Type | String. |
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

<p>login_password is not readable.</p></div>

#### login_password examples

<div class="field-examples" data-field-example="field-login-password">

Request body example:

```json
{
  "login_password": "<login_password>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-managing-member">
<span id="managing-member"></span><span id="msserver-managing-member"></span><span id="msserver.managing_member"></span>

<h3 id="field-managing-member"><code>managing_member</code></h3>

<p>Hostname of grid member managing this Microsoft Server</p>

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

<p>The managing_member cannot be updated.</p>
<p>managing_member cannot be written.</p></div>

#### managing_member examples

<div class="field-examples" data-field-example="field-managing-member">

Response field example:

```json
{
  "_ref": "msserver/<object-reference>",
  "managing_member": "<managing_member>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-max-connection">
<span id="ms-max-connection"></span><span id="msserver-ms-max-connection"></span><span id="msserver.ms_max_connection"></span>

<h3 id="field-ms-max-connection"><code>ms_max_connection</code></h3>

<p>Maximum number of connections to MS server</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 10 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>10</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>ms_max_connection is associated with the field <a href="/reference/objects/msserver/#msserver-use-ms-max-connection">use_ms_max_connection</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ms_max_connection examples

<div class="field-examples" data-field-example="field-ms-max-connection">

Request body example:

```json
{
  "ms_max_connection": 10
}
```

Response field example:

```json
{
  "_ref": "msserver/<object-reference>",
  "ms_max_connection": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-rpc-timeout-in-seconds">
<span id="ms-rpc-timeout-in-seconds"></span><span id="msserver-ms-rpc-timeout-in-seconds"></span><span id="msserver.ms_rpc_timeout_in_seconds"></span>

<h3 id="field-ms-rpc-timeout-in-seconds"><code>ms_rpc_timeout_in_seconds</code></h3>

<p>Timeout in seconds of RPC connections for this MS Server</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 60 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>60</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>ms_rpc_timeout_in_seconds is associated with the field <a href="/reference/objects/msserver/#msserver-use-ms-rpc-timeout-in-seconds">use_ms_rpc_timeout_in_seconds</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ms_rpc_timeout_in_seconds examples

<div class="field-examples" data-field-example="field-ms-rpc-timeout-in-seconds">

Request body example:

```json
{
  "ms_rpc_timeout_in_seconds": 10
}
```

Response field example:

```json
{
  "_ref": "msserver/<object-reference>",
  "ms_rpc_timeout_in_seconds": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-network-view">
<span id="network-view"></span><span id="msserver-network-view"></span><span id="msserver.network_view"></span>

<h3 id="field-network-view"><code>network_view</code></h3>

<p>Reference to the network view</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | default |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>default</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### network_view examples

<div class="field-examples" data-field-example="field-network-view">

Request body example:

```json
{
  "network_view": "<network_view>"
}
```

Response field example:

```json
{
  "_ref": "msserver/<object-reference>",
  "network_view": "<network_view>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-read-only">
<span id="read-only"></span><span id="msserver-read-only"></span><span id="msserver.read_only"></span>

<h3 id="field-read-only"><code>read_only</code></h3>

<p>Enable read-only management for this Microsoft Server</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### read_only examples

<div class="field-examples" data-field-example="field-read-only">

Response field example:

```json
{
  "_ref": "msserver/<object-reference>",
  "read_only": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-root-ad-domain">
<span id="root-ad-domain"></span><span id="msserver-root-ad-domain"></span><span id="msserver.root_ad_domain"></span>

<h3 id="field-root-ad-domain"><code>root_ad_domain</code></h3>

<p>The root Active Directory domain to which this server belongs
(if applicable).</p>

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

<p>The root_ad_domain cannot be updated.</p>
<p>root_ad_domain cannot be written.</p></div>

#### root_ad_domain examples

<div class="field-examples" data-field-example="field-root-ad-domain">

Response field example:

```json
{
  "_ref": "msserver/<object-reference>",
  "root_ad_domain": "<root_ad_domain>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-server-name">
<span id="server-name"></span><span id="msserver-server-name"></span><span id="msserver.server_name"></span>

<h3 id="field-server-name"><code>server_name</code></h3>

<p>Gives the server name as reported by itself</p>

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

<p>The server_name cannot be updated.</p>
<p>server_name cannot be written.</p></div>

#### server_name examples

<div class="field-examples" data-field-example="field-server-name">

Response field example:

```json
{
  "_ref": "msserver/<object-reference>",
  "server_name": "<server_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-synchronization-min-delay">
<span id="synchronization-min-delay"></span><span id="msserver-synchronization-min-delay"></span><span id="msserver.synchronization_min_delay"></span>

<h3 id="field-synchronization-min-delay"><code>synchronization_min_delay</code></h3>

<p>Minimum number of minutes between two synchronizations</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 2 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>2</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### synchronization_min_delay examples

<div class="field-examples" data-field-example="field-synchronization-min-delay">

Request body example:

```json
{
  "synchronization_min_delay": 10
}
```

Response field example:

```json
{
  "_ref": "msserver/<object-reference>",
  "synchronization_min_delay": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-synchronization-status">
<span id="synchronization-status"></span><span id="msserver-synchronization-status"></span><span id="msserver.synchronization_status"></span>

<h3 id="field-synchronization-status"><code>synchronization_status</code></h3>

<p>Synchronization status summary</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: ERROR OK WARNING |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The synchronization_status cannot be updated.</p>
<p>synchronization_status cannot be written.</p></div>

#### synchronization_status examples

<div class="field-examples" data-field-example="field-synchronization-status">

Response field example:

```json
{
  "_ref": "msserver/<object-reference>",
  "synchronization_status": "<synchronization_status>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-synchronization-status-detail">
<span id="synchronization-status-detail"></span><span id="msserver-synchronization-status-detail"></span><span id="msserver.synchronization_status_detail"></span>

<h3 id="field-synchronization-status-detail"><code>synchronization_status_detail</code></h3>

<p>Detail status if synchronization_status is ERROR</p>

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

<p>The synchronization_status_detail cannot be updated.</p>
<p>synchronization_status_detail cannot be written.</p></div>

#### synchronization_status_detail examples

<div class="field-examples" data-field-example="field-synchronization-status-detail">

Response field example:

```json
{
  "_ref": "msserver/<object-reference>",
  "synchronization_status_detail": "<synchronization_status_detail>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-log-destination">
<span id="use-log-destination"></span><span id="msserver-use-log-destination"></span><span id="msserver.use_log_destination"></span>

<h3 id="field-use-log-destination"><code>use_log_destination</code></h3>

<p>Override log_destination inherited from grid level</p>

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



#### use_log_destination examples

<div class="field-examples" data-field-example="field-use-log-destination">

Request body example:

```json
{
  "use_log_destination": true
}
```

Response field example:

```json
{
  "_ref": "msserver/<object-reference>",
  "use_log_destination": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ms-max-connection">
<span id="use-ms-max-connection"></span><span id="msserver-use-ms-max-connection"></span><span id="msserver.use_ms_max_connection"></span>

<h3 id="field-use-ms-max-connection"><code>use_ms_max_connection</code></h3>

<p>Override grid ms_max_connection setting</p>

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



#### use_ms_max_connection examples

<div class="field-examples" data-field-example="field-use-ms-max-connection">

Request body example:

```json
{
  "use_ms_max_connection": true
}
```

Response field example:

```json
{
  "_ref": "msserver/<object-reference>",
  "use_ms_max_connection": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ms-rpc-timeout-in-seconds">
<span id="use-ms-rpc-timeout-in-seconds"></span><span id="msserver-use-ms-rpc-timeout-in-seconds"></span><span id="msserver.use_ms_rpc_timeout_in_seconds"></span>

<h3 id="field-use-ms-rpc-timeout-in-seconds"><code>use_ms_rpc_timeout_in_seconds</code></h3>

<p>Flag to override cluster RPC timeout</p>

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



#### use_ms_rpc_timeout_in_seconds examples

<div class="field-examples" data-field-example="field-use-ms-rpc-timeout-in-seconds">

Request body example:

```json
{
  "use_ms_rpc_timeout_in_seconds": true
}
```

Response field example:

```json
{
  "_ref": "msserver/<object-reference>",
  "use_ms_rpc_timeout_in_seconds": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-version">
<span id="version"></span><span id="msserver-version"></span><span id="msserver.version"></span>

<h3 id="field-version"><code>version</code></h3>

<p>Version of the Microsoft Server</p>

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

<p>The version cannot be updated.</p>
<p>version cannot be written.</p></div>

#### version examples

<div class="field-examples" data-field-example="field-version">

Response field example:

```json
{
  "_ref": "msserver/<object-reference>",
  "version": "<version>"
}
```

</div>

</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-411-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-411-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-411-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-411-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-411-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-411-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-411-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-411-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-411-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-411-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-411-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-411-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-411-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-411-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/msserver?_return_fields=address&_max_results=25"
```

</div>
<div id="tabs-411-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-411-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/msserver?_return_fields=address&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-411-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-411-python-tab" data-language="python">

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
    "msserver",
    params={"_return_fields": "address", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-411-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-411-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/msserver?_return_fields=address&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-411-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-411-go-tab" data-language="go">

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

    object := newWAPIObject("msserver", []string{"address"}, nil)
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
<div id="tabs-411-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-411-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/msserver", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "address"), ("_max_results", "25")])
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
https://GRID_HOST/wapi/v2.13.7/msserver?address%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

### Create example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-412-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-412-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-412-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-412-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-412-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-412-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-412-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-412-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-412-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-412-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-412-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-412-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-412-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-412-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "address": "<address>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/msserver"
```

</div>
<div id="tabs-412-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-412-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "address": "<address>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/msserver"
```

</div>
<div id="tabs-412-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-412-python-tab" data-language="python">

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
  "address": "<address>"
}

# Create operations target the object collection endpoint.
response = wapi.post("msserver", json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-412-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-412-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "address": "<address>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/msserver"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-412-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-412-go-tab" data-language="go">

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
  "address": "<address>"
}`
    payload := map[string]interface{}{}
    if err := json.Unmarshal([]byte(payloadJSON), &payload); err != nil {
        panic(err)
    }

    object := newWAPIObject("msserver", nil, payload)
    ref, err := conn.CreateObject(object)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-412-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-412-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/msserver", host);
    let payload: Value = serde_json::from_str(r#"{
  "address": "<address>"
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
<button id="tabs-413-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-413-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-413-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-413-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-413-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-413-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-413-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-413-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-413-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-413-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-413-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-413-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-413-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-413-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "ad_sites": {"value":"<ad_sites>"},   "ad_user": {"value":"<ad_user>"} }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-413-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-413-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "ad_sites": {"value":"<ad_sites>"},   "ad_user": {"value":"<ad_user>"} }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-413-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-413-python-tab" data-language="python">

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
  "ad_sites": {"value":"<ad_sites>"},
  "ad_user": {"value":"<ad_user>"}
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-413-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-413-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "ad_sites": {"value":"<ad_sites>"},
  "ad_user": {"value":"<ad_user>"}
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-413-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-413-go-tab" data-language="go">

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
  "ad_sites": {"value":"<ad_sites>"},
  "ad_user": {"value":"<ad_user>"}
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
<div id="tabs-413-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-413-rust-tab" data-language="rust">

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
  "ad_sites": {"value":"<ad_sites>"},
  "ad_user": {"value":"<ad_user>"}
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
<button id="tabs-414-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-414-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-414-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-414-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-414-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-414-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-414-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-414-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-414-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-414-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-414-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-414-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-414-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-414-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-414-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-414-bash-tab" data-language="bash">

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
<div id="tabs-414-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-414-python-tab" data-language="python">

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
<div id="tabs-414-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-414-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-414-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-414-go-tab" data-language="go">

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
<div id="tabs-414-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-414-rust-tab" data-language="rust">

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
    "_ref": "msserver/<object-reference>",
    "ad_domain": "<ad_domain>"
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
<tr class="row-even"><td><p>ad_domain</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ad_sites</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ad_user</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>address</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>connection_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>connection_status_detail</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dhcp_server</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>disabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns_server</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns_view</p></td>
<td><p>String</p></td>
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
<tr class="row-even"><td><p>grid_member</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>last_seen</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>log_destination</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>log_level</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>login_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>login_password</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>managing_member</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ms_max_connection</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ms_rpc_timeout_in_seconds</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>network_view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>read_only</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>root_ad_domain</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>server_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>synchronization_min_delay</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>synchronization_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>synchronization_status_detail</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_log_destination</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ms_max_connection</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ms_rpc_timeout_in_seconds</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>version</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
