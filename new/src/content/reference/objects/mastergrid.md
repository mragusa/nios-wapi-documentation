---
layout: "layouts/object.njk"
title: "mastergrid : Master Grid object."
objectName: "mastergrid"
objectTitle: "Master Grid object"
description: "This object represents the Master Grid. The Master Grid object is automatically generated when a Grid successfully joins the Master Grid."
sourcePath: "objects/mastergrid.html"
permalink: "/reference/objects/mastergrid/index.html"
---

<span id="module-mastergrid"></span><span id="mastergrid-master-grid-object"></span>

## Object reference

<p>References to mastergrid are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of a Master Grid object reference has the following components:</p>
<blockquote><ul>
<li><p>The address of the Master Grid.</p></li>
</ul>
</blockquote>
<p>Example: mastergrid/ZG5zLm5ldHdvcmtfdmlldyQxMTk:10.0.0.1</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/mastergrid` | Collection query. Returns matching objects; request body is not used. |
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
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

This object has no required create fields documented in the source reference, or creation is not supported.

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`address`](#field-address) | String. | Optional/conditional | Yes | Yes | Yes |
| [`connection_disabled`](#field-connection-disabled) | Bool. | Optional/conditional | Yes | Yes | Yes |
| [`connection_timestamp`](#field-connection-timestamp) | Timestamp. | Optional/conditional | Yes | No | Yes |
| [`detached`](#field-detached) | Bool. | Optional/conditional | Yes | No | Yes |
| [`discovery_sync_disabled`](#field-discovery-sync-disabled) | Bool. | Optional/conditional | Yes | Yes | Yes |
| [`enable`](#field-enable) | Bool. | Optional/conditional | Yes | Yes | Yes |
| [`join_status`](#field-join-status) | String. Valid values are: FAILED INACTIVE WARNING WORKING | Optional/conditional | Yes | No | Yes |
| [`join_token`](#field-join-token) | String. | Optional/conditional | Yes | No | Yes |
| [`join_token_expiration`](#field-join-token-expiration) | Timestamp. | Optional/conditional | Yes | No | Yes |
| [`joined`](#field-joined) | Bool. | Optional/conditional | Yes | No | Yes |
| [`last_event`](#field-last-event) | String. Valid values are: ATTACH DETACH DISABLE EVICT MESSAGE | Optional/conditional | Yes | No | Yes |
| [`last_event_details`](#field-last-event-details) | String. | Optional/conditional | Yes | No | Yes |
| [`last_sync_timestamp`](#field-last-sync-timestamp) | Timestamp. | Optional/conditional | Yes | No | Yes |
| [`mgm_communication_mode`](#field-mgm-communication-mode) | String. Valid values are: MODE1 MODE2 | Optional/conditional | Yes | No | Yes |
| [`port`](#field-port) | Unsigned integer. | Optional/conditional | Yes | Yes | Yes |
| [`use_mgmt_port`](#field-use-mgmt-port) | Bool. | Optional/conditional | Yes | No | Yes |

<section class="field-detail" aria-labelledby="field-address">
<span id="address"></span><span id="mastergrid-address"></span><span id="mastergrid.address"></span>

<h3 id="field-address"><code>address</code></h3>

<p>IP Address or FQDN to use to contact the SGM</p>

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
GET https://<host>/wapi/v2.13.7/mastergrid?address=%3Caddress%3E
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
  "_ref": "mastergrid/<object-reference>",
  "address": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-connection-disabled">
<span id="connection-disabled"></span><span id="mastergrid-connection-disabled"></span><span id="mastergrid.connection_disabled"></span>

<h3 id="field-connection-disabled"><code>connection_disabled</code></h3>

<p>Indicates whether the sub-grid is currently
disabled (true) or not (false).</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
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



#### connection_disabled examples

<div class="field-examples" data-field-example="field-connection-disabled">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/mastergrid?connection_disabled=%3Cconnection_disabled%3E
```

Request body example:

```json
{
  "connection_disabled": true
}
```

Response field example:

```json
{
  "_ref": "mastergrid/<object-reference>",
  "connection_disabled": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-connection-timestamp">
<span id="connection-timestamp"></span><span id="mastergrid-connection-timestamp"></span><span id="mastergrid.connection_timestamp"></span>

<h3 id="field-connection-timestamp"><code>connection_timestamp</code></h3>

<p>Timestamp of the beginning of the current VPN connection with the SGM.</p>

| Attribute | Value |
|---|---|
| Type | Timestamp. |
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

<p>The connection_timestamp cannot be updated.</p>
<p>connection_timestamp cannot be written.</p></div>

#### connection_timestamp examples

<div class="field-examples" data-field-example="field-connection-timestamp">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/mastergrid?connection_timestamp=%3Cconnection_timestamp%3E
```

Response field example:

```json
{
  "_ref": "mastergrid/<object-reference>",
  "connection_timestamp": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-detached">
<span id="detached"></span><span id="mastergrid-detached"></span><span id="mastergrid.detached"></span>

<h3 id="field-detached"><code>detached</code></h3>

<p>Indicate detached state of subgrid with MGM.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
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

<p>The detached cannot be updated.</p>
<p>detached cannot be written.</p></div>

#### detached examples

<div class="field-examples" data-field-example="field-detached">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/mastergrid?detached=%3Cdetached%3E
```

Response field example:

```json
{
  "_ref": "mastergrid/<object-reference>",
  "detached": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovery-sync-disabled">
<span id="discovery-sync-disabled"></span><span id="mastergrid-discovery-sync-disabled"></span><span id="mastergrid.discovery_sync_disabled"></span>

<h3 id="field-discovery-sync-disabled"><code>discovery_sync_disabled</code></h3>

<p>Enable/Disable discovery service.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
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

<div class="field-notes"><strong>Additional notes:</strong>

<p>The discovery_sync_disabled is part of the base object.</p></div>

#### discovery_sync_disabled examples

<div class="field-examples" data-field-example="field-discovery-sync-disabled">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/mastergrid?discovery_sync_disabled=%3Cdiscovery_sync_disabled%3E
```

Request body example:

```json
{
  "discovery_sync_disabled": true
}
```

Response field example:

```json
{
  "_ref": "mastergrid/<object-reference>",
  "discovery_sync_disabled": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable">
<span id="enable"></span><span id="mastergrid-enable"></span><span id="mastergrid.enable"></span>

<h3 id="field-enable"><code>enable</code></h3>

<p>Enable/Disable SuperGrid membership feature</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The enable is part of the base object.</p></div>

#### enable examples

<div class="field-examples" data-field-example="field-enable">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/mastergrid?enable=%3Cenable%3E
```

Request body example:

```json
{
  "enable": true
}
```

Response field example:

```json
{
  "_ref": "mastergrid/<object-reference>",
  "enable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-join-status">
<span id="join-status"></span><span id="mastergrid-join-status"></span><span id="mastergrid.join_status"></span>

<h3 id="field-join-status"><code>join_status</code></h3>

<p>Gives the overall status of the Super Grid connectivity</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: FAILED INACTIVE WARNING WORKING |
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

<p>The join_status cannot be updated.</p>
<p>join_status cannot be written.</p></div>

#### join_status examples

<div class="field-examples" data-field-example="field-join-status">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/mastergrid?join_status=%3Cjoin_status%3E
```

Response field example:

```json
{
  "_ref": "mastergrid/<object-reference>",
  "join_status": "<join_status>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-join-token">
<span id="join-token"></span><span id="mastergrid-join-token"></span><span id="mastergrid.join_token"></span>

<h3 id="field-join-token"><code>join_token</code></h3>

<p>Sub grid join token value.</p>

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

<p>The join_token cannot be updated.</p>
<p>join_token cannot be written.</p></div>

#### join_token examples

<div class="field-examples" data-field-example="field-join-token">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/mastergrid?join_token=%3Cjoin_token%3E
```

Response field example:

```json
{
  "_ref": "mastergrid/<object-reference>",
  "join_token": "<join_token>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-join-token-expiration">
<span id="join-token-expiration"></span><span id="mastergrid-join-token-expiration"></span><span id="mastergrid.join_token_expiration"></span>

<h3 id="field-join-token-expiration"><code>join_token_expiration</code></h3>

<p>Timestamp when the sub grid join token expires.</p>

| Attribute | Value |
|---|---|
| Type | Timestamp. |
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

<p>The join_token_expiration cannot be updated.</p>
<p>join_token_expiration cannot be written.</p></div>

#### join_token_expiration examples

<div class="field-examples" data-field-example="field-join-token-expiration">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/mastergrid?join_token_expiration=%3Cjoin_token_expiration%3E
```

Response field example:

```json
{
  "_ref": "mastergrid/<object-reference>",
  "join_token_expiration": "<join_token_expiration>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-joined">
<span id="joined"></span><span id="mastergrid-joined"></span><span id="mastergrid.joined"></span>

<h3 id="field-joined"><code>joined</code></h3>

<p>Indicates whether the sub-grid is currently joined or not.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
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

<p>The joined is part of the base object.</p>
<p>The joined cannot be updated.</p>
<p>joined cannot be written.</p></div>

#### joined examples

<div class="field-examples" data-field-example="field-joined">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/mastergrid?joined=%3Cjoined%3E
```

Response field example:

```json
{
  "_ref": "mastergrid/<object-reference>",
  "joined": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-last-event">
<span id="last-event"></span><span id="mastergrid-last-event"></span><span id="mastergrid.last_event"></span>

<h3 id="field-last-event"><code>last_event</code></h3>

<p>Last event notified by the Super Grid Master.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: ATTACH DETACH DISABLE EVICT MESSAGE |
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

<p>The last_event cannot be updated.</p>
<p>last_event cannot be written.</p></div>

#### last_event examples

<div class="field-examples" data-field-example="field-last-event">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/mastergrid?last_event=%3Clast_event%3E
```

Response field example:

```json
{
  "_ref": "mastergrid/<object-reference>",
  "last_event": "<last_event>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-last-event-details">
<span id="last-event-details"></span><span id="mastergrid-last-event-details"></span><span id="mastergrid.last_event_details"></span>

<h3 id="field-last-event-details"><code>last_event_details</code></h3>

<p>additional details on the event.</p>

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

<p>The last_event_details cannot be updated.</p>
<p>last_event_details cannot be written.</p></div>

#### last_event_details examples

<div class="field-examples" data-field-example="field-last-event-details">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/mastergrid?last_event_details=%3Clast_event_details%3E
```

Response field example:

```json
{
  "_ref": "mastergrid/<object-reference>",
  "last_event_details": "<last_event_details>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-last-sync-timestamp">
<span id="last-sync-timestamp"></span><span id="mastergrid-last-sync-timestamp"></span><span id="mastergrid.last_sync_timestamp"></span>

<h3 id="field-last-sync-timestamp"><code>last_sync_timestamp</code></h3>

<p>Timestamp of the last synchronization with the SGM.</p>

| Attribute | Value |
|---|---|
| Type | Timestamp. |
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

<p>The last_sync_timestamp cannot be updated.</p>
<p>last_sync_timestamp cannot be written.</p></div>

#### last_sync_timestamp examples

<div class="field-examples" data-field-example="field-last-sync-timestamp">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/mastergrid?last_sync_timestamp=%3Clast_sync_timestamp%3E
```

Response field example:

```json
{
  "_ref": "mastergrid/<object-reference>",
  "last_sync_timestamp": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-mgm-communication-mode">
<span id="mgm-communication-mode"></span><span id="mastergrid-mgm-communication-mode"></span><span id="mastergrid.mgm_communication_mode"></span>

<h3 id="field-mgm-communication-mode"><code>mgm_communication_mode</code></h3>

<p>MGM Communication Mode.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: MODE1 MODE2 |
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

<p>The mgm_communication_mode cannot be updated.</p>
<p>mgm_communication_mode cannot be written.</p></div>

#### mgm_communication_mode examples

<div class="field-examples" data-field-example="field-mgm-communication-mode">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/mastergrid?mgm_communication_mode=%3Cmgm_communication_mode%3E
```

Response field example:

```json
{
  "_ref": "mastergrid/<object-reference>",
  "mgm_communication_mode": "<mgm_communication_mode>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-port">
<span id="port"></span><span id="mastergrid-port"></span><span id="mastergrid.port"></span>

<h3 id="field-port"><code>port</code></h3>

<p>Alternate port number to use when connecting
to the VPN endpoint.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | 1194 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>1194</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The port is part of the base object.</p></div>

#### port examples

<div class="field-examples" data-field-example="field-port">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/mastergrid?port=%3Cport%3E
```

Request body example:

```json
{
  "port": 10
}
```

Response field example:

```json
{
  "_ref": "mastergrid/<object-reference>",
  "port": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-mgmt-port">
<span id="use-mgmt-port"></span><span id="mastergrid-use-mgmt-port"></span><span id="mastergrid.use_mgmt_port"></span>

<h3 id="field-use-mgmt-port"><code>use_mgmt_port</code></h3>

<p>Indicates whether to use the management port
to connect to the SGM.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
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

<p>The use_mgmt_port cannot be updated.</p>
<p>use_mgmt_port cannot be written.</p></div>

#### use_mgmt_port examples

<div class="field-examples" data-field-example="field-use-mgmt-port">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/mastergrid?use_mgmt_port=%3Cuse_mgmt_port%3E
```

Response field example:

```json
{
  "_ref": "mastergrid/<object-reference>",
  "use_mgmt_port": true
}
```

</div>

</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-373-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-373-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-373-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-373-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-373-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-373-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-373-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-373-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-373-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-373-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-373-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-373-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-373-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-373-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/mastergrid?_return_fields=address%2Cdiscovery_sync_disabled%2Cenable%2Cjoined&_max_results=25"
```

</div>
<div id="tabs-373-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-373-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/mastergrid?_return_fields=address%2Cdiscovery_sync_disabled%2Cenable%2Cjoined&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-373-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-373-python-tab" data-language="python">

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
    "mastergrid",
    params={"_return_fields": "address,discovery_sync_disabled,enable,joined", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-373-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-373-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/mastergrid?_return_fields=address%2Cdiscovery_sync_disabled%2Cenable%2Cjoined&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-373-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-373-go-tab" data-language="go">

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

    object := newWAPIObject("mastergrid", []string{"address", "discovery_sync_disabled", "enable", "joined"}, nil)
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
<div id="tabs-373-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-373-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/mastergrid", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "address,discovery_sync_disabled,enable,joined"), ("_max_results", "25")])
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
https://GRID_HOST/wapi/v2.13.7/mastergrid?address%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

### Create example

This object is documented as not supporting create operations in the current WAPI reference.

### Update example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-374-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-374-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-374-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-374-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-374-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-374-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-374-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-374-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-374-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-374-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-374-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-374-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-374-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-374-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "address": "192.0.2.10",   "connection_disabled": true }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-374-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-374-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "address": "192.0.2.10",   "connection_disabled": true }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-374-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-374-python-tab" data-language="python">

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
  "address": "192.0.2.10",
  "connection_disabled": True
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-374-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-374-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "address": "192.0.2.10",
  "connection_disabled": true
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-374-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-374-go-tab" data-language="go">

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
  "address": "192.0.2.10",
  "connection_disabled": true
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
<div id="tabs-374-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-374-rust-tab" data-language="rust">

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
  "address": "192.0.2.10",
  "connection_disabled": true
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
    "_ref": "mastergrid/<object-reference>",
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
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>connection_disabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>connection_timestamp</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>detached</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>discovery_sync_disabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>enable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>join_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>join_token</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>join_token_expiration</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>joined</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>last_event</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>last_event_details</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>last_sync_timestamp</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>mgm_communication_mode</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>port</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>use_mgmt_port</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
