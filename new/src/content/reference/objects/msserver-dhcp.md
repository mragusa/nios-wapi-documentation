---
layout: "layouts/object.njk"
title: "msserver:dhcp : Microsoft Server DHCP properties object."
objectName: "msserver:dhcp"
objectTitle: "Microsoft Server DHCP properties object"
description: "This object represents a subset of the Microsoft Server DHCP properties."
sourcePath: "objects/msserver.dhcp.html"
permalink: "/reference/objects/msserver-dhcp/index.html"
---

<span id="module-msserver:dhcp"></span><span id="msserver-dhcp-microsoft-server-dhcp-properties-object"></span>

## Object reference

<p>References to msserver:dhcp are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of a Microsoft Server DHCP properties object reference has the
following components:</p>
<blockquote><ul>
<li><p>The address of the Microsoft Server to which the DHCP properties apply.</p></li>
</ul>
</blockquote>
<p>Example: msserver:dhcp/ZG5zLm5ldHdvcmtfdmlldyQxMTk:1.0.0.1</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/msserver:dhcp` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/msserver:dhcp` | Create operation against the object collection. Request body contains writable fields. |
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

This object has no required create fields documented in the source reference, or creation is not supported.

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`address`](#field-address) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`comment`](#field-comment) | String. | Optional/conditional | Yes | No | No |
| [`dhcp_utilization`](#field-dhcp-utilization) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`dhcp_utilization_status`](#field-dhcp-utilization-status) | String. Valid values are: FULL HIGH LOW NORMAL | Optional/conditional | Yes | No | No |
| [`dynamic_hosts`](#field-dynamic-hosts) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`last_sync_ts`](#field-last-sync-ts) | Timestamp. | Optional/conditional | Yes | No | No |
| [`login_name`](#field-login-name) | String. | Optional/conditional | Yes | Yes | No |
| [`login_password`](#field-login-password) | String. | Optional/conditional | No | Yes | No |
| [`network_view`](#field-network-view) | String. | Optional/conditional | Yes | No | No |
| [`next_sync_control`](#field-next-sync-control) | String. Valid values are: NONE START STOP | Optional/conditional | Yes | Yes | No |
| [`read_only`](#field-read-only) | Bool. | Optional/conditional | Yes | No | No |
| [`server_name`](#field-server-name) | String. | Optional/conditional | Yes | No | No |
| [`static_hosts`](#field-static-hosts) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`status`](#field-status) | String. Valid values are: FAILED INACTIVE OFFLINE UNKNOWN WARNING WORKING | Optional/conditional | Yes | Yes | No |
| [`status_detail`](#field-status-detail) | String. | Optional/conditional | Yes | No | No |
| [`status_last_updated`](#field-status-last-updated) | Timestamp. | Optional/conditional | Yes | No | No |
| [`supports_failover`](#field-supports-failover) | Bool. | Optional/conditional | Yes | No | No |
| [`synchronization_interval`](#field-synchronization-interval) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`total_hosts`](#field-total-hosts) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`use_login`](#field-use-login) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_synchronization_interval`](#field-use-synchronization-interval) | Bool. | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-address">
<span id="address"></span><span id="msserver-dhcp-address"></span><span id="msserver:dhcp.address"></span>

<h3 id="field-address"><code>address</code></h3>

<p>The address or FQDN of the DHCP Microsoft Server.</p>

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

<p>The address is part of the base object.</p>
<p>The address cannot be updated.</p>
<p>address cannot be written.</p></div>

#### address examples

<div class="field-examples" data-field-example="field-address">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/msserver:dhcp?address=%3Caddress%3E
```

Response field example:

```json
{
  "_ref": "msserver:dhcp/<object-reference>",
  "address": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="msserver-dhcp-comment"></span><span id="msserver:dhcp.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>Comment from Microsoft Server</p>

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

<p>The comment cannot be updated.</p>
<p>comment cannot be written.</p></div>

#### comment examples

<div class="field-examples" data-field-example="field-comment">

Response field example:

```json
{
  "_ref": "msserver:dhcp/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dhcp-utilization">
<span id="dhcp-utilization"></span><span id="msserver-dhcp-dhcp-utilization"></span><span id="msserver:dhcp.dhcp_utilization"></span>

<h3 id="field-dhcp-utilization"><code>dhcp_utilization</code></h3>

<p>The percentage of the total DHCP utilization of DHCP objects belonging
to the DHCP Microsoft Server multiplied by 1000. This is the percentage
of the total number of available IP addresses from all the DHCP objects
belonging to the DHCP Microsoft Server versus the total number of all IP
addresses in all of the DHCP objects on the DHCP Microsoft Server.</p>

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

<p>The dhcp_utilization cannot be updated.</p>
<p>dhcp_utilization cannot be written.</p></div>

#### dhcp_utilization examples

<div class="field-examples" data-field-example="field-dhcp-utilization">

Response field example:

```json
{
  "_ref": "msserver:dhcp/<object-reference>",
  "dhcp_utilization": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dhcp-utilization-status">
<span id="dhcp-utilization-status"></span><span id="msserver-dhcp-dhcp-utilization-status"></span><span id="msserver:dhcp.dhcp_utilization_status"></span>

<h3 id="field-dhcp-utilization-status"><code>dhcp_utilization_status</code></h3>

<p>A string describing the utilization level of
DHCP objects that belong to the DHCP Microsoft Server.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: FULL HIGH LOW NORMAL |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The dhcp_utilization_status cannot be updated.</p>
<p>dhcp_utilization_status cannot be written.</p></div>

#### dhcp_utilization_status examples

<div class="field-examples" data-field-example="field-dhcp-utilization-status">

Response field example:

```json
{
  "_ref": "msserver:dhcp/<object-reference>",
  "dhcp_utilization_status": "<dhcp_utilization_status>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dynamic-hosts">
<span id="dynamic-hosts"></span><span id="msserver-dhcp-dynamic-hosts"></span><span id="msserver:dhcp.dynamic_hosts"></span>

<h3 id="field-dynamic-hosts"><code>dynamic_hosts</code></h3>

<p>The total number of DHCP leases issued for the DHCP objects on the
DHCP Microsoft Server.</p>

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

<p>The dynamic_hosts cannot be updated.</p>
<p>dynamic_hosts cannot be written.</p></div>

#### dynamic_hosts examples

<div class="field-examples" data-field-example="field-dynamic-hosts">

Response field example:

```json
{
  "_ref": "msserver:dhcp/<object-reference>",
  "dynamic_hosts": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-last-sync-ts">
<span id="last-sync-ts"></span><span id="msserver-dhcp-last-sync-ts"></span><span id="msserver:dhcp.last_sync_ts"></span>

<h3 id="field-last-sync-ts"><code>last_sync_ts</code></h3>

<p>Timestamp of the last synchronization attempt</p>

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

<p>The last_sync_ts cannot be updated.</p>
<p>last_sync_ts cannot be written.</p></div>

#### last_sync_ts examples

<div class="field-examples" data-field-example="field-last-sync-ts">

Response field example:

```json
{
  "_ref": "msserver:dhcp/<object-reference>",
  "last_sync_ts": "<last_sync_ts>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-login-name">
<span id="login-name"></span><span id="msserver-dhcp-login-name"></span><span id="msserver:dhcp.login_name"></span>

<h3 id="field-login-name"><code>login_name</code></h3>

<p>The login name of the DHCP Microsoft Server.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>login_name is associated with the field <a href="/reference/objects/msserver-dhcp/#msserver-dhcp-use-login">use_login</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "msserver:dhcp/<object-reference>",
  "login_name": "<login_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-login-password">
<span id="login-password"></span><span id="msserver-dhcp-login-password"></span><span id="msserver:dhcp.login_password"></span>

<h3 id="field-login-password"><code>login_password</code></h3>

<p>The login password of the DHCP Microsoft Server.</p>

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

<p>login_password is associated with the field <a href="/reference/objects/msserver-dhcp/#msserver-dhcp-use-login">use_login</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p>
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

<section class="field-detail" aria-labelledby="field-network-view">
<span id="network-view"></span><span id="msserver-dhcp-network-view"></span><span id="msserver:dhcp.network_view"></span>

<h3 id="field-network-view"><code>network_view</code></h3>

<p>Network view to update</p>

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

<p>The network_view cannot be updated.</p>
<p>network_view cannot be written.</p></div>

#### network_view examples

<div class="field-examples" data-field-example="field-network-view">

Response field example:

```json
{
  "_ref": "msserver:dhcp/<object-reference>",
  "network_view": "<network_view>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-next-sync-control">
<span id="next-sync-control"></span><span id="msserver-dhcp-next-sync-control"></span><span id="msserver:dhcp.next_sync_control"></span>

<h3 id="field-next-sync-control"><code>next_sync_control</code></h3>

<p>Defines what control to apply on the DHCP server</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: NONE START STOP |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### next_sync_control examples

<div class="field-examples" data-field-example="field-next-sync-control">

Request body example:

```json
{
  "next_sync_control": "<next_sync_control>"
}
```

Response field example:

```json
{
  "_ref": "msserver:dhcp/<object-reference>",
  "next_sync_control": "<next_sync_control>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-read-only">
<span id="read-only"></span><span id="msserver-dhcp-read-only"></span><span id="msserver:dhcp.read_only"></span>

<h3 id="field-read-only"><code>read_only</code></h3>

<p>Whether Microsoft server is read only</p>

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

<p>The read_only cannot be updated.</p>
<p>read_only cannot be written.</p></div>

#### read_only examples

<div class="field-examples" data-field-example="field-read-only">

Response field example:

```json
{
  "_ref": "msserver:dhcp/<object-reference>",
  "read_only": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-server-name">
<span id="server-name"></span><span id="msserver-dhcp-server-name"></span><span id="msserver:dhcp.server_name"></span>

<h3 id="field-server-name"><code>server_name</code></h3>

<p>Microsoft server address</p>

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
  "_ref": "msserver:dhcp/<object-reference>",
  "server_name": "<server_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-static-hosts">
<span id="static-hosts"></span><span id="msserver-dhcp-static-hosts"></span><span id="msserver:dhcp.static_hosts"></span>

<h3 id="field-static-hosts"><code>static_hosts</code></h3>

<p>The number of static DHCP addresses configured in DHCP objects that
belong to the DHCP Microsoft Server.</p>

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

<p>The static_hosts cannot be updated.</p>
<p>static_hosts cannot be written.</p></div>

#### static_hosts examples

<div class="field-examples" data-field-example="field-static-hosts">

Response field example:

```json
{
  "_ref": "msserver:dhcp/<object-reference>",
  "static_hosts": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-status">
<span id="status"></span><span id="msserver-dhcp-status"></span><span id="msserver:dhcp.status"></span>

<h3 id="field-status"><code>status</code></h3>

<p>Status of the Microsoft DHCP Service</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: FAILED INACTIVE OFFLINE UNKNOWN WARNING WORKING |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### status examples

<div class="field-examples" data-field-example="field-status">

Request body example:

```json
{
  "status": "<status>"
}
```

Response field example:

```json
{
  "_ref": "msserver:dhcp/<object-reference>",
  "status": "<status>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-status-detail">
<span id="status-detail"></span><span id="msserver-dhcp-status-detail"></span><span id="msserver:dhcp.status_detail"></span>

<h3 id="field-status-detail"><code>status_detail</code></h3>

<p>Detailed status of the DHCP status</p>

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

<p>The status_detail cannot be updated.</p>
<p>status_detail cannot be written.</p></div>

#### status_detail examples

<div class="field-examples" data-field-example="field-status-detail">

Response field example:

```json
{
  "_ref": "msserver:dhcp/<object-reference>",
  "status_detail": "<status_detail>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-status-last-updated">
<span id="status-last-updated"></span><span id="msserver-dhcp-status-last-updated"></span><span id="msserver:dhcp.status_last_updated"></span>

<h3 id="field-status-last-updated"><code>status_last_updated</code></h3>

<p>Timestamp of the last update</p>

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

<p>The status_last_updated cannot be updated.</p>
<p>status_last_updated cannot be written.</p></div>

#### status_last_updated examples

<div class="field-examples" data-field-example="field-status-last-updated">

Response field example:

```json
{
  "_ref": "msserver:dhcp/<object-reference>",
  "status_last_updated": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-supports-failover">
<span id="supports-failover"></span><span id="msserver-dhcp-supports-failover"></span><span id="msserver:dhcp.supports_failover"></span>

<h3 id="field-supports-failover"><code>supports_failover</code></h3>

<p>Flag indicating if the DHCP supports Failover</p>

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

<p>The supports_failover cannot be updated.</p>
<p>supports_failover cannot be written.</p></div>

#### supports_failover examples

<div class="field-examples" data-field-example="field-supports-failover">

Response field example:

```json
{
  "_ref": "msserver:dhcp/<object-reference>",
  "supports_failover": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-synchronization-interval">
<span id="synchronization-interval"></span><span id="msserver-dhcp-synchronization-interval"></span><span id="msserver:dhcp.synchronization_interval"></span>

<h3 id="field-synchronization-interval"><code>synchronization_interval</code></h3>

<p>The minimum number of minutes between two synchronizations.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>synchronization_interval is associated with the field <a href="/reference/objects/msserver-dhcp/#msserver-dhcp-use-synchronization-interval">use_synchronization_interval</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### synchronization_interval examples

<div class="field-examples" data-field-example="field-synchronization-interval">

Request body example:

```json
{
  "synchronization_interval": 10
}
```

Response field example:

```json
{
  "_ref": "msserver:dhcp/<object-reference>",
  "synchronization_interval": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-total-hosts">
<span id="total-hosts"></span><span id="msserver-dhcp-total-hosts"></span><span id="msserver:dhcp.total_hosts"></span>

<h3 id="field-total-hosts"><code>total_hosts</code></h3>

<p>The total number of DHCP addresses configured in DHCP objects that
belong to the DHCP Microsoft Server.</p>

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

<p>The total_hosts cannot be updated.</p>
<p>total_hosts cannot be written.</p></div>

#### total_hosts examples

<div class="field-examples" data-field-example="field-total-hosts">

Response field example:

```json
{
  "_ref": "msserver:dhcp/<object-reference>",
  "total_hosts": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-login">
<span id="use-login"></span><span id="msserver-dhcp-use-login"></span><span id="msserver:dhcp.use_login"></span>

<h3 id="field-use-login"><code>use_login</code></h3>

<p>Use flag for: login_name
, login_password</p>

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



#### use_login examples

<div class="field-examples" data-field-example="field-use-login">

Request body example:

```json
{
  "use_login": true
}
```

Response field example:

```json
{
  "_ref": "msserver:dhcp/<object-reference>",
  "use_login": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-synchronization-interval">
<span id="use-synchronization-interval"></span><span id="msserver-dhcp-use-synchronization-interval"></span><span id="msserver:dhcp.use_synchronization_interval"></span>

<h3 id="field-use-synchronization-interval"><code>use_synchronization_interval</code></h3>

<p>Use flag for: synchronization_interval</p>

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



#### use_synchronization_interval examples

<div class="field-examples" data-field-example="field-use-synchronization-interval">

Request body example:

```json
{
  "use_synchronization_interval": true
}
```

Response field example:

```json
{
  "_ref": "msserver:dhcp/<object-reference>",
  "use_synchronization_interval": true
}
```

</div>

</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-403-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-403-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-403-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-403-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-403-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-403-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-403-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-403-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-403-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-403-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-403-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-403-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-403-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-403-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/msserver:dhcp?_return_fields=address&_max_results=25"
```

</div>
<div id="tabs-403-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-403-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/msserver:dhcp?_return_fields=address&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-403-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-403-python-tab" data-language="python">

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
    "msserver:dhcp",
    params={"_return_fields": "address", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-403-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-403-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/msserver:dhcp?_return_fields=address&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-403-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-403-go-tab" data-language="go">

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

    object := newWAPIObject("msserver:dhcp", []string{"address"}, nil)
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
<div id="tabs-403-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-403-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/msserver:dhcp", host);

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
https://GRID_HOST/wapi/v2.13.7/msserver:dhcp?address%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

### Create example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-404-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-404-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-404-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-404-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-404-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-404-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-404-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-404-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-404-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-404-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-404-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-404-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-404-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-404-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{}' \
  "https://${WAPI_HOST}/wapi/v2.13.7/msserver:dhcp"
```

</div>
<div id="tabs-404-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-404-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{}'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/msserver:dhcp"
```

</div>
<div id="tabs-404-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-404-python-tab" data-language="python">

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
payload = {}

# Create operations target the object collection endpoint.
response = wapi.post("msserver:dhcp", json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-404-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-404-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/msserver:dhcp"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-404-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-404-go-tab" data-language="go">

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

    payloadJSON := `{}`
    payload := map[string]interface{}{}
    if err := json.Unmarshal([]byte(payloadJSON), &payload); err != nil {
        panic(err)
    }

    object := newWAPIObject("msserver:dhcp", nil, payload)
    ref, err := conn.CreateObject(object)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-404-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-404-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/msserver:dhcp", host);
    let payload: Value = serde_json::from_str(r#"{}"#)?;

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
<button id="tabs-405-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-405-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-405-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-405-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-405-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-405-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-405-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-405-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-405-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-405-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-405-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-405-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-405-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-405-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "login_name": "<login_name>",   "login_password": "<login_password>" }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-405-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-405-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "login_name": "<login_name>",   "login_password": "<login_password>" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-405-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-405-python-tab" data-language="python">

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
  "login_name": "<login_name>",
  "login_password": "<login_password>"
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-405-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-405-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "login_name": "<login_name>",
  "login_password": "<login_password>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-405-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-405-go-tab" data-language="go">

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
  "login_name": "<login_name>",
  "login_password": "<login_password>"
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
<div id="tabs-405-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-405-rust-tab" data-language="rust">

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
  "login_name": "<login_name>",
  "login_password": "<login_password>"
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
<button id="tabs-406-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-406-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-406-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-406-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-406-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-406-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-406-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-406-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-406-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-406-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-406-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-406-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-406-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-406-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-406-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-406-bash-tab" data-language="bash">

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
<div id="tabs-406-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-406-python-tab" data-language="python">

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
<div id="tabs-406-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-406-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-406-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-406-go-tab" data-language="go">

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
<div id="tabs-406-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-406-rust-tab" data-language="rust">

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
    "_ref": "msserver:dhcp/<object-reference>",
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
<tr class="row-odd"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dhcp_utilization</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dhcp_utilization_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dynamic_hosts</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>last_sync_ts</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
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
<tr class="row-even"><td><p>network_view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>next_sync_control</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>read_only</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>server_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>static_hosts</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>status_detail</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>status_last_updated</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>supports_failover</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>synchronization_interval</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>total_hosts</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_login</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_synchronization_interval</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
