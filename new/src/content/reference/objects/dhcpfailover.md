---
layout: "layouts/object.njk"
title: "dhcpfailover : DHCP Failover Association object."
objectName: "dhcpfailover"
objectTitle: "DHCP Failover Association object"
description: "DHCP failover is a protocol designed to allow a backup DHCP server to take over for a main server if the main server is taken off the network for any reason. DHCP failover can be used to configure two DHCP servers to operate as a redundant pair."
sourcePath: "objects/dhcpfailover.html"
permalink: "/reference/objects/dhcpfailover/index.html"
---

<span id="module-dhcpfailover"></span><span id="dhcpfailover-dhcp-failover-association-object"></span>

## Object reference

<p>References to dhcpfailover are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the dhcpfailover object reference has the
following components:</p>
<blockquote><ul>
<li><p>Name of the DHCP Failover Association object</p></li>
<li><p>Address of the primary Microsoft Server object, if you create failover
association between two Microsoft Servers</p></li>
</ul>
</blockquote>
<p>Example: dhcpfailover/ZG5zLm5ldHdvcmtfdmlldyQxMTk:dhcpf1</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/dhcpfailover` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/dhcpfailover` | Create operation against the object collection. Request body contains writable fields. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |
| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Scheduling</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

- `ms_failover_partner`
- `ms_server`
- `name`
- `primary`
- `primary_server_type`
- `secondary`
- `secondary_server_type`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`association_type`](#field-association-type) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>GRID</p></li> <li><p>MS</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | No |
| [`comment`](#field-comment) | String. | Optional/conditional | Yes | Yes | Yes |
| [`extattrs`](#field-extattrs) | Extensible attributes.</p> <p>This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. | Optional/conditional | Yes | Yes | Yes |
| [`failover_port`](#field-failover-port) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`load_balance_split`](#field-load-balance-split) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`max_client_lead_time`](#field-max-client-lead-time) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`max_load_balance_delay`](#field-max-load-balance-delay) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`max_response_delay`](#field-max-response-delay) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`max_unacked_updates`](#field-max-unacked-updates) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`ms_association_mode`](#field-ms-association-mode) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>RO</p></li> <li><p>RW</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | No |
| [`ms_enable_authentication`](#field-ms-enable-authentication) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ms_enable_switchover_interval`](#field-ms-enable-switchover-interval) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ms_failover_mode`](#field-ms-failover-mode) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>HOTSTANDBY</p></li> <li><p>LOADBALANCE</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`ms_failover_partner`](#field-ms-failover-partner) | String. | Required | Yes | Yes | No |
| [`ms_hotstandby_partner_role`](#field-ms-hotstandby-partner-role) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>ACTIVE</p></li> <li><p>PASSIVE</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`ms_is_conflict`](#field-ms-is-conflict) | Bool. | Optional/conditional | Yes | No | No |
| [`ms_previous_state`](#field-ms-previous-state) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>COMMUNICATION_INT</p></li> <li><p>CONFLICT_DONE</p></li> <li><p>INIT</p></li> <li><p>NORMAL</p></li> <li><p>NO_STATE</p></li> <li><p>PARTNER_DOWN</p></li> <li><p>POTENTIAL_CONFLICT</p></li> <li><p>RECOVER</p></li> <li><p>RECOVER_DONE</p></li> <li><p>RECOVER_WAIT</p></li> <li><p>RESOLUTION_INIT</p></li> <li><p>STARTUP</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | No |
| [`ms_server`](#field-ms-server) | String. | Required | Yes | Yes | No |
| [`ms_shared_secret`](#field-ms-shared-secret) | String. | Optional/conditional | No | Yes | No |
| [`ms_state`](#field-ms-state) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>COMMUNICATION_INT</p></li> <li><p>CONFLICT_DONE</p></li> <li><p>INIT</p></li> <li><p>NORMAL</p></li> <li><p>NO_STATE</p></li> <li><p>PARTNER_DOWN</p></li> <li><p>POTENTIAL_CONFLICT</p></li> <li><p>RECOVER</p></li> <li><p>RECOVER_DONE</p></li> <li><p>RECOVER_WAIT</p></li> <li><p>RESOLUTION_INIT</p></li> <li><p>STARTUP</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | No |
| [`ms_switchover_interval`](#field-ms-switchover-interval) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`name`](#field-name) | String. | Required | Yes | Yes | Yes |
| [`primary`](#field-primary) | String. | Required | Yes | Yes | No |
| [`primary_server_type`](#field-primary-server-type) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>EXTERNAL</p></li> <li><p>GRID</p></li> </ul> </dd> </dl> | Required | Yes | Yes | No |
| [`primary_state`](#field-primary-state) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>COMMUNICATIONS_INTERRUPTED</p></li> <li><p>CONFLICT_DONE</p></li> <li><p>NORMAL</p></li> <li><p>PARTNER_DOWN</p></li> <li><p>PAUSED</p></li> <li><p>POTENTIAL_CONFLICT</p></li> <li><p>RECOVER</p></li> <li><p>RECOVER_DONE</p></li> <li><p>RECOVER_WAIT</p></li> <li><p>RESOLUTION_INTERRUPTED</p></li> <li><p>SHUTDOWN</p></li> <li><p>START</p></li> <li><p>UNKNOWN</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | No |
| [`recycle_leases`](#field-recycle-leases) | Bool. | Optional/conditional | Yes | Yes | No |
| [`secondary`](#field-secondary) | String. | Required | Yes | Yes | No |
| [`secondary_server_type`](#field-secondary-server-type) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>EXTERNAL</p></li> <li><p>GRID</p></li> </ul> </dd> </dl> | Required | Yes | Yes | No |
| [`secondary_state`](#field-secondary-state) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>COMMUNICATIONS_INTERRUPTED</p></li> <li><p>CONFLICT_DONE</p></li> <li><p>NORMAL</p></li> <li><p>PARTNER_DOWN</p></li> <li><p>PAUSED</p></li> <li><p>POTENTIAL_CONFLICT</p></li> <li><p>RECOVER</p></li> <li><p>RECOVER_DONE</p></li> <li><p>RECOVER_WAIT</p></li> <li><p>RESOLUTION_INTERRUPTED</p></li> <li><p>SHUTDOWN</p></li> <li><p>START</p></li> <li><p>UNKNOWN</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | No |
| [`use_failover_port`](#field-use-failover-port) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ms_switchover_interval`](#field-use-ms-switchover-interval) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_recycle_leases`](#field-use-recycle-leases) | Bool. | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-association-type">
<span id="association-type"></span><span id="dhcpfailover-association-type"></span><span id="dhcpfailover.association_type"></span>

<h3 id="field-association-type"><code>association_type</code></h3>

<p>The value indicating whether the failover assoctaion is Microsoft or
Grid based. This is a read-only attribute.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>GRID</p></li> <li><p>MS</p></li> </ul> </dd> </dl> |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The association_type cannot be updated.</p>
<p>association_type cannot be written.</p></div>

#### association_type examples

<div class="field-examples" data-field-example="field-association-type">

Response field example:

```json
{
  "_ref": "dhcpfailover/<object-reference>",
  "association_type": "<association_type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="dhcpfailover-comment"></span><span id="dhcpfailover.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>A descriptive comment about a DHCP failover object.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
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
GET https://<host>/wapi/v2.13.7/dhcpfailover?comment=%3Ccomment%3E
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
  "_ref": "dhcpfailover/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-extattrs">
<span id="extattrs"></span><span id="dhcpfailover-extattrs"></span><span id="dhcpfailover.extattrs"></span>

<h3 id="field-extattrs"><code>extattrs</code></h3>

<p>Extensible attributes associated with the object.</p>
<p>For valid values for extensible attributes,
see <a href="/reference/extensible-attribute-reference/#extattrs-values">the following information</a>.</p>

| Attribute | Value |
|---|---|
| Type | Extensible attributes.</p> <p>This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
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
GET https://<host>/wapi/v2.13.7/dhcpfailover?extattrs=%3Cextattrs%3E
```

Request body example:

```json
{
  "extattrs": "<extattrs>"
}
```

Response field example:

```json
{
  "_ref": "dhcpfailover/<object-reference>",
  "extattrs": "<extattrs>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-failover-port">
<span id="failover-port"></span><span id="dhcpfailover-failover-port"></span><span id="dhcpfailover.failover_port"></span>

<h3 id="field-failover-port"><code>failover_port</code></h3>

<p>Determines the TCP port on which the server should listen for
connections from its failover peer. Valid values are between 1 and
63999.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 647 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>647</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>failover_port is associated with the field <a href="/reference/objects/dhcpfailover/#dhcpfailover-use-failover-port">use_failover_port</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### failover_port examples

<div class="field-examples" data-field-example="field-failover-port">

Request body example:

```json
{
  "failover_port": 10
}
```

Response field example:

```json
{
  "_ref": "dhcpfailover/<object-reference>",
  "failover_port": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-load-balance-split">
<span id="load-balance-split"></span><span id="dhcpfailover-load-balance-split"></span><span id="dhcpfailover.load_balance_split"></span>

<h3 id="field-load-balance-split"><code>load_balance_split</code></h3>

<p>A load balancing split value of a DHCP failover object. Specify the
value of the maximum load balancing delay in a 8-bit integer format
(range from 0 to 256).</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 128 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>128</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### load_balance_split examples

<div class="field-examples" data-field-example="field-load-balance-split">

Request body example:

```json
{
  "load_balance_split": 10
}
```

Response field example:

```json
{
  "_ref": "dhcpfailover/<object-reference>",
  "load_balance_split": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-max-client-lead-time">
<span id="max-client-lead-time"></span><span id="dhcpfailover-max-client-lead-time"></span><span id="dhcpfailover.max_client_lead_time"></span>

<h3 id="field-max-client-lead-time"><code>max_client_lead_time</code></h3>

<p>The maximum client lead time value of a DHCP failover object. Specify
the value of the maximum client lead time in a 32-bit integer format
(range from 0 to 4294967295) that represents the duration in seconds.
Valid values are between 1 and 4294967295.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 3600 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>3600</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### max_client_lead_time examples

<div class="field-examples" data-field-example="field-max-client-lead-time">

Request body example:

```json
{
  "max_client_lead_time": 10
}
```

Response field example:

```json
{
  "_ref": "dhcpfailover/<object-reference>",
  "max_client_lead_time": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-max-load-balance-delay">
<span id="max-load-balance-delay"></span><span id="dhcpfailover-max-load-balance-delay"></span><span id="dhcpfailover.max_load_balance_delay"></span>

<h3 id="field-max-load-balance-delay"><code>max_load_balance_delay</code></h3>

<p>The maximum load balancing delay value of a DHCP failover object.
Specify the value of the maximum load balancing delay in a 32-bit
integer format (range from 0 to 4294967295) that represents the duration
in seconds. Valid values are between 1 and 4294967295.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 3 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>3</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### max_load_balance_delay examples

<div class="field-examples" data-field-example="field-max-load-balance-delay">

Request body example:

```json
{
  "max_load_balance_delay": 10
}
```

Response field example:

```json
{
  "_ref": "dhcpfailover/<object-reference>",
  "max_load_balance_delay": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-max-response-delay">
<span id="max-response-delay"></span><span id="dhcpfailover-max-response-delay"></span><span id="dhcpfailover.max_response_delay"></span>

<h3 id="field-max-response-delay"><code>max_response_delay</code></h3>

<p>The maximum response delay value of a DHCP failover object. Specify the
value of the maximum response delay in a 32-bit integer format
(range from 0 to 4294967295) that represents the duration in seconds.
Valid values are between 1 and 4294967295.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 60 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>60</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### max_response_delay examples

<div class="field-examples" data-field-example="field-max-response-delay">

Request body example:

```json
{
  "max_response_delay": 10
}
```

Response field example:

```json
{
  "_ref": "dhcpfailover/<object-reference>",
  "max_response_delay": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-max-unacked-updates">
<span id="max-unacked-updates"></span><span id="dhcpfailover-max-unacked-updates"></span><span id="dhcpfailover.max_unacked_updates"></span>

<h3 id="field-max-unacked-updates"><code>max_unacked_updates</code></h3>

<p>The maximum number of unacked updates value of a DHCP failover object.
Specify the value of the maximum number of unacked updates in a 32-bit
integer format (range from 0 to 4294967295) that represents the number
of messages. Valid values are between 1 and 4294967295.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 10 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>10</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### max_unacked_updates examples

<div class="field-examples" data-field-example="field-max-unacked-updates">

Request body example:

```json
{
  "max_unacked_updates": 10
}
```

Response field example:

```json
{
  "_ref": "dhcpfailover/<object-reference>",
  "max_unacked_updates": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-association-mode">
<span id="ms-association-mode"></span><span id="dhcpfailover-ms-association-mode"></span><span id="dhcpfailover.ms_association_mode"></span>

<h3 id="field-ms-association-mode"><code>ms_association_mode</code></h3>

<p>The value that indicates whether the failover association is read-write
or read-only. This is a read-only attribute.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>RO</p></li> <li><p>RW</p></li> </ul> </dd> </dl> |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The ms_association_mode cannot be updated.</p>
<p>ms_association_mode cannot be written.</p></div>

#### ms_association_mode examples

<div class="field-examples" data-field-example="field-ms-association-mode">

Response field example:

```json
{
  "_ref": "dhcpfailover/<object-reference>",
  "ms_association_mode": "<ms_association_mode>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-enable-authentication">
<span id="ms-enable-authentication"></span><span id="dhcpfailover-ms-enable-authentication"></span><span id="dhcpfailover.ms_enable_authentication"></span>

<h3 id="field-ms-enable-authentication"><code>ms_enable_authentication</code></h3>

<p>Determines if the authentication for the failover association is enabled
or not.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | True |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>True</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ms_enable_authentication examples

<div class="field-examples" data-field-example="field-ms-enable-authentication">

Request body example:

```json
{
  "ms_enable_authentication": true
}
```

Response field example:

```json
{
  "_ref": "dhcpfailover/<object-reference>",
  "ms_enable_authentication": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-enable-switchover-interval">
<span id="ms-enable-switchover-interval"></span><span id="dhcpfailover-ms-enable-switchover-interval"></span><span id="dhcpfailover.ms_enable_switchover_interval"></span>

<h3 id="field-ms-enable-switchover-interval"><code>ms_enable_switchover_interval</code></h3>

<p>Determines if the switchover interval is enabled or not.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ms_enable_switchover_interval examples

<div class="field-examples" data-field-example="field-ms-enable-switchover-interval">

Request body example:

```json
{
  "ms_enable_switchover_interval": true
}
```

Response field example:

```json
{
  "_ref": "dhcpfailover/<object-reference>",
  "ms_enable_switchover_interval": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-failover-mode">
<span id="ms-failover-mode"></span><span id="dhcpfailover-ms-failover-mode"></span><span id="dhcpfailover.ms_failover_mode"></span>

<h3 id="field-ms-failover-mode"><code>ms_failover_mode</code></h3>

<p>The mode for the failover association.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>HOTSTANDBY</p></li> <li><p>LOADBALANCE</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | LOADBALANCE |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>LOADBALANCE</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ms_failover_mode examples

<div class="field-examples" data-field-example="field-ms-failover-mode">

Request body example:

```json
{
  "ms_failover_mode": "<ms_failover_mode>"
}
```

Response field example:

```json
{
  "_ref": "dhcpfailover/<object-reference>",
  "ms_failover_mode": "<ms_failover_mode>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-failover-partner">
<span id="ms-failover-partner"></span><span id="dhcpfailover-ms-failover-partner"></span><span id="dhcpfailover.ms_failover_partner"></span>

<h3 id="field-ms-failover-partner"><code>ms_failover_partner</code></h3>

<p>Failover partner defined in the association with the Microsoft
Server.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required only when creating a DHCP failover object associated with a Microsoft Server.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The ms_failover_partner cannot be updated.</p></div>

#### ms_failover_partner examples

<div class="field-examples" data-field-example="field-ms-failover-partner">

Request body example:

```json
{
  "ms_failover_partner": "<ms_failover_partner>"
}
```

Response field example:

```json
{
  "_ref": "dhcpfailover/<object-reference>",
  "ms_failover_partner": "<ms_failover_partner>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-hotstandby-partner-role">
<span id="ms-hotstandby-partner-role"></span><span id="dhcpfailover-ms-hotstandby-partner-role"></span><span id="dhcpfailover.ms_hotstandby_partner_role"></span>

<h3 id="field-ms-hotstandby-partner-role"><code>ms_hotstandby_partner_role</code></h3>

<p>The partner role in the case of HotStandby.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>ACTIVE</p></li> <li><p>PASSIVE</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ms_hotstandby_partner_role examples

<div class="field-examples" data-field-example="field-ms-hotstandby-partner-role">

Request body example:

```json
{
  "ms_hotstandby_partner_role": "<ms_hotstandby_partner_role>"
}
```

Response field example:

```json
{
  "_ref": "dhcpfailover/<object-reference>",
  "ms_hotstandby_partner_role": "<ms_hotstandby_partner_role>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-is-conflict">
<span id="ms-is-conflict"></span><span id="dhcpfailover-ms-is-conflict"></span><span id="dhcpfailover.ms_is_conflict"></span>

<h3 id="field-ms-is-conflict"><code>ms_is_conflict</code></h3>

<p>Determines if the matching Microsfot failover association (if any) is in
synchronization (False) or not (True). If there is no matching failover
association the returned values is False. This is a read-only
attribute.</p>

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

<p>The ms_is_conflict cannot be updated.</p>
<p>ms_is_conflict cannot be written.</p></div>

#### ms_is_conflict examples

<div class="field-examples" data-field-example="field-ms-is-conflict">

Response field example:

```json
{
  "_ref": "dhcpfailover/<object-reference>",
  "ms_is_conflict": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-previous-state">
<span id="ms-previous-state"></span><span id="dhcpfailover-ms-previous-state"></span><span id="dhcpfailover.ms_previous_state"></span>

<h3 id="field-ms-previous-state"><code>ms_previous_state</code></h3>

<p>The previous failover association state. This is a read-only attribute.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>COMMUNICATION_INT</p></li> <li><p>CONFLICT_DONE</p></li> <li><p>INIT</p></li> <li><p>NORMAL</p></li> <li><p>NO_STATE</p></li> <li><p>PARTNER_DOWN</p></li> <li><p>POTENTIAL_CONFLICT</p></li> <li><p>RECOVER</p></li> <li><p>RECOVER_DONE</p></li> <li><p>RECOVER_WAIT</p></li> <li><p>RESOLUTION_INIT</p></li> <li><p>STARTUP</p></li> </ul> </dd> </dl> |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The ms_previous_state cannot be updated.</p>
<p>ms_previous_state cannot be written.</p></div>

#### ms_previous_state examples

<div class="field-examples" data-field-example="field-ms-previous-state">

Response field example:

```json
{
  "_ref": "dhcpfailover/<object-reference>",
  "ms_previous_state": "<ms_previous_state>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-server">
<span id="ms-server"></span><span id="dhcpfailover-ms-server"></span><span id="dhcpfailover.ms_server"></span>

<h3 id="field-ms-server"><code>ms_server</code></h3>

<p>The primary Microsoft Server.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required only when creating a DHCP failover object associated with a Microsoft Server.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The ms_server cannot be updated.</p></div>

#### ms_server examples

<div class="field-examples" data-field-example="field-ms-server">

Request body example:

```json
{
  "ms_server": "<ms_server>"
}
```

Response field example:

```json
{
  "_ref": "dhcpfailover/<object-reference>",
  "ms_server": "<ms_server>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-shared-secret">
<span id="ms-shared-secret"></span><span id="dhcpfailover-ms-shared-secret"></span><span id="dhcpfailover.ms_shared_secret"></span>

<h3 id="field-ms-shared-secret"><code>ms_shared_secret</code></h3>

<p>The failover association authentication. This is a write-only attribute.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | No |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>ms_shared_secret is not readable.</p></div>

#### ms_shared_secret examples

<div class="field-examples" data-field-example="field-ms-shared-secret">

Request body example:

```json
{
  "ms_shared_secret": "<ms_shared_secret>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-state">
<span id="ms-state"></span><span id="dhcpfailover-ms-state"></span><span id="dhcpfailover.ms_state"></span>

<h3 id="field-ms-state"><code>ms_state</code></h3>

<p>The failover association state. This is a read-only attribute.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>COMMUNICATION_INT</p></li> <li><p>CONFLICT_DONE</p></li> <li><p>INIT</p></li> <li><p>NORMAL</p></li> <li><p>NO_STATE</p></li> <li><p>PARTNER_DOWN</p></li> <li><p>POTENTIAL_CONFLICT</p></li> <li><p>RECOVER</p></li> <li><p>RECOVER_DONE</p></li> <li><p>RECOVER_WAIT</p></li> <li><p>RESOLUTION_INIT</p></li> <li><p>STARTUP</p></li> </ul> </dd> </dl> |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The ms_state cannot be updated.</p>
<p>ms_state cannot be written.</p></div>

#### ms_state examples

<div class="field-examples" data-field-example="field-ms-state">

Response field example:

```json
{
  "_ref": "dhcpfailover/<object-reference>",
  "ms_state": "<ms_state>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-switchover-interval">
<span id="ms-switchover-interval"></span><span id="dhcpfailover-ms-switchover-interval"></span><span id="dhcpfailover.ms_switchover_interval"></span>

<h3 id="field-ms-switchover-interval"><code>ms_switchover_interval</code></h3>

<p>The time (in seconds) that DHCPv4 server will wait before transitioning
the server from the COMMUNICATION-INT state to PARTNER-DOWN state.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 3600 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>3600</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>ms_switchover_interval is associated with the field <a href="/reference/objects/dhcpfailover/#dhcpfailover-use-ms-switchover-interval">use_ms_switchover_interval</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ms_switchover_interval examples

<div class="field-examples" data-field-example="field-ms-switchover-interval">

Request body example:

```json
{
  "ms_switchover_interval": 10
}
```

Response field example:

```json
{
  "_ref": "dhcpfailover/<object-reference>",
  "ms_switchover_interval": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="dhcpfailover-name"></span><span id="dhcpfailover.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The name of a DHCP failover object.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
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

<p>The name is part of the base object.</p></div>

#### name examples

<div class="field-examples" data-field-example="field-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/dhcpfailover?name=%3Cname%3E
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
  "_ref": "dhcpfailover/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-primary">
<span id="primary"></span><span id="dhcpfailover-primary"></span><span id="dhcpfailover.primary"></span>

<h3 id="field-primary"><code>primary</code></h3>

<p>The primary server of a DHCP failover object.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required only when creating a DHCP failover object associated with the Grid.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### primary examples

<div class="field-examples" data-field-example="field-primary">

Request body example:

```json
{
  "primary": "<primary>"
}
```

Response field example:

```json
{
  "_ref": "dhcpfailover/<object-reference>",
  "primary": "<primary>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-primary-server-type">
<span id="primary-server-type"></span><span id="dhcpfailover-primary-server-type"></span><span id="dhcpfailover.primary_server_type"></span>

<h3 id="field-primary-server-type"><code>primary_server_type</code></h3>

<p>The type of the primary server of DHCP Failover association object.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>EXTERNAL</p></li> <li><p>GRID</p></li> </ul> </dd> </dl> |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required only when creating a DHCP failover object associated with the Grid.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### primary_server_type examples

<div class="field-examples" data-field-example="field-primary-server-type">

Request body example:

```json
{
  "primary_server_type": "<primary_server_type>"
}
```

Response field example:

```json
{
  "_ref": "dhcpfailover/<object-reference>",
  "primary_server_type": "<primary_server_type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-primary-state">
<span id="primary-state"></span><span id="dhcpfailover-primary-state"></span><span id="dhcpfailover.primary_state"></span>

<h3 id="field-primary-state"><code>primary_state</code></h3>

<p>The primary server status of a DHCP failover object.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>COMMUNICATIONS_INTERRUPTED</p></li> <li><p>CONFLICT_DONE</p></li> <li><p>NORMAL</p></li> <li><p>PARTNER_DOWN</p></li> <li><p>PAUSED</p></li> <li><p>POTENTIAL_CONFLICT</p></li> <li><p>RECOVER</p></li> <li><p>RECOVER_DONE</p></li> <li><p>RECOVER_WAIT</p></li> <li><p>RESOLUTION_INTERRUPTED</p></li> <li><p>SHUTDOWN</p></li> <li><p>START</p></li> <li><p>UNKNOWN</p></li> </ul> </dd> </dl> |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The primary_state cannot be updated.</p>
<p>primary_state cannot be written.</p></div>

#### primary_state examples

<div class="field-examples" data-field-example="field-primary-state">

Response field example:

```json
{
  "_ref": "dhcpfailover/<object-reference>",
  "primary_state": "<primary_state>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-recycle-leases">
<span id="recycle-leases"></span><span id="dhcpfailover-recycle-leases"></span><span id="dhcpfailover.recycle_leases"></span>

<h3 id="field-recycle-leases"><code>recycle_leases</code></h3>

<p>Determines if the leases are kept in recycle bin until one week after
expiration or not.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | True |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>True</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>recycle_leases is associated with the field <a href="/reference/objects/dhcpfailover/#dhcpfailover-use-recycle-leases">use_recycle_leases</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### recycle_leases examples

<div class="field-examples" data-field-example="field-recycle-leases">

Request body example:

```json
{
  "recycle_leases": true
}
```

Response field example:

```json
{
  "_ref": "dhcpfailover/<object-reference>",
  "recycle_leases": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-secondary">
<span id="secondary"></span><span id="dhcpfailover-secondary"></span><span id="dhcpfailover.secondary"></span>

<h3 id="field-secondary"><code>secondary</code></h3>

<p>The secondary server of a DHCP failover object.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required only when creating a DHCP failover object associated with the Grid.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### secondary examples

<div class="field-examples" data-field-example="field-secondary">

Request body example:

```json
{
  "secondary": "<secondary>"
}
```

Response field example:

```json
{
  "_ref": "dhcpfailover/<object-reference>",
  "secondary": "<secondary>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-secondary-server-type">
<span id="secondary-server-type"></span><span id="dhcpfailover-secondary-server-type"></span><span id="dhcpfailover.secondary_server_type"></span>

<h3 id="field-secondary-server-type"><code>secondary_server_type</code></h3>

<p>The type of the secondary server of DHCP Failover association object.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>EXTERNAL</p></li> <li><p>GRID</p></li> </ul> </dd> </dl> |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required only when creating a DHCP failover object associated with the Grid.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### secondary_server_type examples

<div class="field-examples" data-field-example="field-secondary-server-type">

Request body example:

```json
{
  "secondary_server_type": "<secondary_server_type>"
}
```

Response field example:

```json
{
  "_ref": "dhcpfailover/<object-reference>",
  "secondary_server_type": "<secondary_server_type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-secondary-state">
<span id="secondary-state"></span><span id="dhcpfailover-secondary-state"></span><span id="dhcpfailover.secondary_state"></span>

<h3 id="field-secondary-state"><code>secondary_state</code></h3>

<p>The secondary server status of a DHCP failover object.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>COMMUNICATIONS_INTERRUPTED</p></li> <li><p>CONFLICT_DONE</p></li> <li><p>NORMAL</p></li> <li><p>PARTNER_DOWN</p></li> <li><p>PAUSED</p></li> <li><p>POTENTIAL_CONFLICT</p></li> <li><p>RECOVER</p></li> <li><p>RECOVER_DONE</p></li> <li><p>RECOVER_WAIT</p></li> <li><p>RESOLUTION_INTERRUPTED</p></li> <li><p>SHUTDOWN</p></li> <li><p>START</p></li> <li><p>UNKNOWN</p></li> </ul> </dd> </dl> |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The secondary_state cannot be updated.</p>
<p>secondary_state cannot be written.</p></div>

#### secondary_state examples

<div class="field-examples" data-field-example="field-secondary-state">

Response field example:

```json
{
  "_ref": "dhcpfailover/<object-reference>",
  "secondary_state": "<secondary_state>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-failover-port">
<span id="use-failover-port"></span><span id="dhcpfailover-use-failover-port"></span><span id="dhcpfailover.use_failover_port"></span>

<h3 id="field-use-failover-port"><code>use_failover_port</code></h3>

<p>Use flag for: failover_port</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### use_failover_port examples

<div class="field-examples" data-field-example="field-use-failover-port">

Request body example:

```json
{
  "use_failover_port": true
}
```

Response field example:

```json
{
  "_ref": "dhcpfailover/<object-reference>",
  "use_failover_port": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ms-switchover-interval">
<span id="use-ms-switchover-interval"></span><span id="dhcpfailover-use-ms-switchover-interval"></span><span id="dhcpfailover.use_ms_switchover_interval"></span>

<h3 id="field-use-ms-switchover-interval"><code>use_ms_switchover_interval</code></h3>

<p>Use flag for: ms_switchover_interval</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### use_ms_switchover_interval examples

<div class="field-examples" data-field-example="field-use-ms-switchover-interval">

Request body example:

```json
{
  "use_ms_switchover_interval": true
}
```

Response field example:

```json
{
  "_ref": "dhcpfailover/<object-reference>",
  "use_ms_switchover_interval": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-recycle-leases">
<span id="use-recycle-leases"></span><span id="dhcpfailover-use-recycle-leases"></span><span id="dhcpfailover.use_recycle_leases"></span>

<h3 id="field-use-recycle-leases"><code>use_recycle_leases</code></h3>

<p>Use flag for: recycle_leases</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### use_recycle_leases examples

<div class="field-examples" data-field-example="field-use-recycle-leases">

Request body example:

```json
{
  "use_recycle_leases": true
}
```

Response field example:

```json
{
  "_ref": "dhcpfailover/<object-reference>",
  "use_recycle_leases": true
}
```

</div>

</section>

<div class="callout info"><strong>Function calls:</strong> Call object functions with <code>POST</code> and the method-specific <code>_function</code> option. Supply documented input fields either as query arguments or in the request body, but not both. See the <a href="/getting-started/methods/#function-calls">function-call method guide</a> for the general request pattern; the function sections below remain the authoritative source for object-specific inputs, outputs, and restrictions.</div>

<section id="function-calls">
<h2>Function Calls</h2>
<section id="set-dhcp-failover-partner-down">
<a id="dhcpfailover-set-dhcp-failover-partner-down"></a><h3>set_dhcp_failover_partner_down</h3>
<p>Use this function to set DHCP failover to the Partner Down state.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>peer_type</strong> ( String. Valid values are: “PRIMARY”, “SECONDARY” ). This parameter is mandatory.
The DHCP failover peer type.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="set-dhcp-failover-secondary-recovery">
<a id="dhcpfailover-set-dhcp-failover-secondary-recovery"></a><h3>set_dhcp_failover_secondary_recovery</h3>
<p>Use this function to force the Recovery state of the secondary
failover peer.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
</section>

## Examples

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-87-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-87-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-87-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-87-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-87-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-87-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-87-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-87-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-87-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-87-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-87-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-87-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-87-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-87-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dhcpfailover?_return_fields=name&_max_results=25"
```

</div>
<div id="tabs-87-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-87-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/dhcpfailover?_return_fields=name&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-87-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-87-python-tab" data-language="python">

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
    "dhcpfailover",
    params={"_return_fields": "name", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-87-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-87-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/dhcpfailover?_return_fields=name&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-87-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-87-go-tab" data-language="go">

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

    object := newWAPIObject("dhcpfailover", []string{"name"}, nil)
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
<div id="tabs-87-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-87-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/dhcpfailover", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "name"), ("_max_results", "25")])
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

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-88-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-88-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-88-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-88-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-88-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-88-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-88-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-88-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-88-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-88-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-88-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-88-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-88-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-88-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "ms_failover_partner": "<ms_failover_partner>",   "ms_server": "<ms_server>",   "name": "<name>",   "primary": "<primary>",   "primary_server_type": "<primary_server_type>",   "secondary": "<secondary>",   "secondary_server_type": "<secondary_server_type>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/dhcpfailover"
```

</div>
<div id="tabs-88-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-88-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "ms_failover_partner": "<ms_failover_partner>",   "ms_server": "<ms_server>",   "name": "<name>",   "primary": "<primary>",   "primary_server_type": "<primary_server_type>",   "secondary": "<secondary>",   "secondary_server_type": "<secondary_server_type>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dhcpfailover"
```

</div>
<div id="tabs-88-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-88-python-tab" data-language="python">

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
  "ms_failover_partner": "<ms_failover_partner>",
  "ms_server": "<ms_server>",
  "name": "<name>",
  "primary": "<primary>",
  "primary_server_type": "<primary_server_type>",
  "secondary": "<secondary>",
  "secondary_server_type": "<secondary_server_type>"
}

# Create operations target the object collection endpoint.
response = wapi.post("dhcpfailover", json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-88-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-88-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "ms_failover_partner": "<ms_failover_partner>",
  "ms_server": "<ms_server>",
  "name": "<name>",
  "primary": "<primary>",
  "primary_server_type": "<primary_server_type>",
  "secondary": "<secondary>",
  "secondary_server_type": "<secondary_server_type>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/dhcpfailover"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-88-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-88-go-tab" data-language="go">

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
  "ms_failover_partner": "<ms_failover_partner>",
  "ms_server": "<ms_server>",
  "name": "<name>",
  "primary": "<primary>",
  "primary_server_type": "<primary_server_type>",
  "secondary": "<secondary>",
  "secondary_server_type": "<secondary_server_type>"
}`
    payload := map[string]interface{}{}
    if err := json.Unmarshal([]byte(payloadJSON), &payload); err != nil {
        panic(err)
    }

    object := newWAPIObject("dhcpfailover", nil, payload)
    ref, err := conn.CreateObject(object)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-88-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-88-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/dhcpfailover", host);
    let payload: Value = serde_json::from_str(r#"{
  "ms_failover_partner": "<ms_failover_partner>",
  "ms_server": "<ms_server>",
  "name": "<name>",
  "primary": "<primary>",
  "primary_server_type": "<primary_server_type>",
  "secondary": "<secondary>",
  "secondary_server_type": "<secondary_server_type>"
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
<button id="tabs-89-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-89-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-89-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-89-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-89-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-89-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-89-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-89-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-89-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-89-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-89-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-89-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-89-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-89-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "comment": "<comment>",   "extattrs": "<extattrs>" }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-89-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-89-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "comment": "<comment>",   "extattrs": "<extattrs>" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-89-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-89-python-tab" data-language="python">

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
  "extattrs": "<extattrs>"
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-89-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-89-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "comment": "<comment>",
  "extattrs": "<extattrs>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-89-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-89-go-tab" data-language="go">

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
  "extattrs": "<extattrs>"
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
<div id="tabs-89-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-89-rust-tab" data-language="rust">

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
  "extattrs": "<extattrs>"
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
<button id="tabs-90-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-90-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-90-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-90-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-90-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-90-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-90-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-90-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-90-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-90-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-90-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-90-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-90-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-90-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-90-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-90-bash-tab" data-language="bash">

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
<div id="tabs-90-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-90-python-tab" data-language="python">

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
<div id="tabs-90-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-90-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-90-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-90-go-tab" data-language="go">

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
<div id="tabs-90-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-90-rust-tab" data-language="rust">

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
    "_ref": "dhcpfailover/<object-reference>",
    "association_type": "<association_type>"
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
<tr class="row-even"><td><p>association_type</p></td>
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
<tr class="row-even"><td><p>extattrs</p></td>
<td><p>Extattr</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>ext</p></td>
</tr>
<tr class="row-odd"><td><p>failover_port</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>load_balance_split</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>max_client_lead_time</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>max_load_balance_delay</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>max_response_delay</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>max_unacked_updates</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ms_association_mode</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ms_enable_authentication</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ms_enable_switchover_interval</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ms_failover_mode</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ms_failover_partner</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ms_hotstandby_partner_role</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ms_is_conflict</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ms_previous_state</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ms_server</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ms_shared_secret</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ms_state</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ms_switchover_interval</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>primary</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>primary_server_type</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>primary_state</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>recycle_leases</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>secondary</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>secondary_server_type</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>secondary_state</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_failover_port</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ms_switchover_interval</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_recycle_leases</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
<p>* Required in some cases, see detailed field description above.</p>
</section>
