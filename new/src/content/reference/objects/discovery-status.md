---
layout: "layouts/object.njk"
title: "discovery:status : Discovery Status object."
objectName: "discovery:status"
objectTitle: "Discovery Status object"
description: "The discovery status of discovered data"
sourcePath: "objects/discovery.status.html"
permalink: "/reference/objects/discovery-status/index.html"
---

<span id="module-discovery:status"></span><span id="discovery-status-discovery-status-object"></span>

## Object reference

<p>This object does not support references.</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/discovery:status` | Collection query. Returns matching objects; request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Modify (update)</p></li>
<li><p>Global search (searches via <a href="#legacy-link">the search object</a>)</p></li>
<li><p>Scheduling</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

This object has no required create fields documented in the source reference, or creation is not supported.

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`address`](#field-address) | String. | Optional/conditional | Yes | No | Yes |
| [`cli_collection_enabled`](#field-cli-collection-enabled) | Bool. | Optional/conditional | Yes | No | No |
| [`cli_credential_info`](#field-cli-credential-info) | A/An <a href="/reference/structs/#struct-discovery-statusinfo">Status information</a> struct. | Optional/conditional | Yes | No | No |
| [`existence_info`](#field-existence-info) | A/An <a href="/reference/structs/#struct-discovery-statusinfo">Status information</a> struct. | Optional/conditional | Yes | No | No |
| [`fingerprint_enabled`](#field-fingerprint-enabled) | Bool. | Optional/conditional | Yes | No | No |
| [`fingerprint_info`](#field-fingerprint-info) | A/An <a href="/reference/structs/#struct-discovery-statusinfo">Status information</a> struct. | Optional/conditional | Yes | No | No |
| [`first_seen`](#field-first-seen) | Timestamp. | Optional/conditional | Yes | No | No |
| [`last_action`](#field-last-action) | String. | Optional/conditional | Yes | No | No |
| [`last_seen`](#field-last-seen) | Timestamp. | Optional/conditional | Yes | No | No |
| [`last_timestamp`](#field-last-timestamp) | Timestamp. | Optional/conditional | Yes | No | No |
| [`name`](#field-name) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`network_view`](#field-network-view) | String. | Optional/conditional | Yes | No | Yes |
| [`reachable_info`](#field-reachable-info) | A/An <a href="/reference/structs/#struct-discovery-statusinfo">Status information</a> struct. | Optional/conditional | Yes | No | No |
| [`sdn_collection_enabled`](#field-sdn-collection-enabled) | Bool. | Optional/conditional | Yes | No | No |
| [`sdn_collection_info`](#field-sdn-collection-info) | A/An <a href="/reference/structs/#struct-discovery-statusinfo">Status information</a> struct. | Optional/conditional | Yes | No | No |
| [`snmp_collection_enabled`](#field-snmp-collection-enabled) | Bool. | Optional/conditional | Yes | No | No |
| [`snmp_collection_info`](#field-snmp-collection-info) | A/An <a href="/reference/structs/#struct-discovery-statusinfo">Status information</a> struct. | Optional/conditional | Yes | No | No |
| [`snmp_credential_info`](#field-snmp-credential-info) | A/An <a href="/reference/structs/#struct-discovery-statusinfo">Status information</a> struct. | Optional/conditional | Yes | No | No |
| [`status`](#field-status) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>ERROR</p></li> <li><p>NOT_REACHABLE</p></li> <li><p>OK</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | No |
| [`type`](#field-type) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |

<section class="field-detail" aria-labelledby="field-address">
<span id="address"></span><span id="discovery-status-address"></span><span id="discovery:status.address"></span>

<h3 id="field-address"><code>address</code></h3>

<p>The <a href="/reference/glossary/#glossary-ipv4addr">IPv4 Address</a> or <a href="/reference/glossary/#glossary-ipv6addr">IPv6 Address</a> of the device.</p>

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
GET https://<host>/wapi/v2.13.7/discovery:status?address=%3Caddress%3E
```

Response field example:

```json
{
  "_ref": "discovery:status/<object-reference>",
  "address": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cli-collection-enabled">
<span id="cli-collection-enabled"></span><span id="discovery-status-cli-collection-enabled"></span><span id="discovery:status.cli_collection_enabled"></span>

<h3 id="field-cli-collection-enabled"><code>cli_collection_enabled</code></h3>

<p>Indicates if CLI collection is enabled.</p>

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

<p>The cli_collection_enabled cannot be updated.</p>
<p>cli_collection_enabled cannot be written.</p></div>

#### cli_collection_enabled examples

<div class="field-examples" data-field-example="field-cli-collection-enabled">

Response field example:

```json
{
  "_ref": "discovery:status/<object-reference>",
  "cli_collection_enabled": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cli-credential-info">
<span id="cli-credential-info"></span><span id="discovery-status-cli-credential-info"></span><span id="discovery:status.cli_credential_info"></span>

<h3 id="field-cli-credential-info"><code>cli_credential_info</code></h3>

<p>The CLI credential status information of the device.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-discovery-statusinfo">Status information</a> struct. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The cli_credential_info cannot be updated.</p>
<p>cli_credential_info cannot be written.</p></div>

#### cli_credential_info examples

<div class="field-examples" data-field-example="field-cli-credential-info">

Response field example:

```json
{
  "_ref": "discovery:status/<object-reference>",
  "cli_credential_info": {"value":"<cli_credential_info>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-existence-info">
<span id="existence-info"></span><span id="discovery-status-existence-info"></span><span id="discovery:status.existence_info"></span>

<h3 id="field-existence-info"><code>existence_info</code></h3>

<p>The existence status information of the device.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-discovery-statusinfo">Status information</a> struct. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The existence_info cannot be updated.</p>
<p>existence_info cannot be written.</p></div>

#### existence_info examples

<div class="field-examples" data-field-example="field-existence-info">

Response field example:

```json
{
  "_ref": "discovery:status/<object-reference>",
  "existence_info": {"value":"<existence_info>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-fingerprint-enabled">
<span id="fingerprint-enabled"></span><span id="discovery-status-fingerprint-enabled"></span><span id="discovery:status.fingerprint_enabled"></span>

<h3 id="field-fingerprint-enabled"><code>fingerprint_enabled</code></h3>

<p>Indicates if DHCP finterprinting is enabled.</p>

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

<p>The fingerprint_enabled cannot be updated.</p>
<p>fingerprint_enabled cannot be written.</p></div>

#### fingerprint_enabled examples

<div class="field-examples" data-field-example="field-fingerprint-enabled">

Response field example:

```json
{
  "_ref": "discovery:status/<object-reference>",
  "fingerprint_enabled": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-fingerprint-info">
<span id="fingerprint-info"></span><span id="discovery-status-fingerprint-info"></span><span id="discovery:status.fingerprint_info"></span>

<h3 id="field-fingerprint-info"><code>fingerprint_info</code></h3>

<p>This DHCP finterprinting status information of the device.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-discovery-statusinfo">Status information</a> struct. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The fingerprint_info cannot be updated.</p>
<p>fingerprint_info cannot be written.</p></div>

#### fingerprint_info examples

<div class="field-examples" data-field-example="field-fingerprint-info">

Response field example:

```json
{
  "_ref": "discovery:status/<object-reference>",
  "fingerprint_info": {"value":"<fingerprint_info>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-first-seen">
<span id="first-seen"></span><span id="discovery-status-first-seen"></span><span id="discovery:status.first_seen"></span>

<h3 id="field-first-seen"><code>first_seen</code></h3>

<p>The timestamp when the device was first discovered.</p>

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

<p>The first_seen cannot be updated.</p>
<p>first_seen cannot be written.</p></div>

#### first_seen examples

<div class="field-examples" data-field-example="field-first-seen">

Response field example:

```json
{
  "_ref": "discovery:status/<object-reference>",
  "first_seen": "<first_seen>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-last-action">
<span id="last-action"></span><span id="discovery-status-last-action"></span><span id="discovery:status.last_action"></span>

<h3 id="field-last-action"><code>last_action</code></h3>

<p>The timestamp of the last detected interface property change.</p>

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

<p>The last_action cannot be updated.</p>
<p>last_action cannot be written.</p></div>

#### last_action examples

<div class="field-examples" data-field-example="field-last-action">

Response field example:

```json
{
  "_ref": "discovery:status/<object-reference>",
  "last_action": "<last_action>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-last-seen">
<span id="last-seen"></span><span id="discovery-status-last-seen"></span><span id="discovery:status.last_seen"></span>

<h3 id="field-last-seen"><code>last_seen</code></h3>

<p>The timestamp when the device was last discovered.</p>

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

<p>The last_seen cannot be updated.</p>
<p>last_seen cannot be written.</p></div>

#### last_seen examples

<div class="field-examples" data-field-example="field-last-seen">

Response field example:

```json
{
  "_ref": "discovery:status/<object-reference>",
  "last_seen": "<last_seen>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-last-timestamp">
<span id="last-timestamp"></span><span id="discovery-status-last-timestamp"></span><span id="discovery:status.last_timestamp"></span>

<h3 id="field-last-timestamp"><code>last_timestamp</code></h3>

<p>The timestamp of the last executed action for the device.</p>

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

<p>The last_timestamp cannot be updated.</p>
<p>last_timestamp cannot be written.</p></div>

#### last_timestamp examples

<div class="field-examples" data-field-example="field-last-timestamp">

Response field example:

```json
{
  "_ref": "discovery:status/<object-reference>",
  "last_timestamp": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="discovery-status-name"></span><span id="discovery:status.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The name of the device.</p>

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
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The name is part of the base object.</p>
<p>The name cannot be updated.</p>
<p>name cannot be written.</p></div>

#### name examples

<div class="field-examples" data-field-example="field-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/discovery:status?name=%3Cname%3E
```

Response field example:

```json
{
  "_ref": "discovery:status/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-network-view">
<span id="network-view"></span><span id="discovery-status-network-view"></span><span id="discovery:status.network_view"></span>

<h3 id="field-network-view"><code>network_view</code></h3>

<p>The name of the network view in which this device resides.</p>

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
GET https://<host>/wapi/v2.13.7/discovery:status?network_view=%3Cnetwork_view%3E
```

Response field example:

```json
{
  "_ref": "discovery:status/<object-reference>",
  "network_view": "<network_view>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-reachable-info">
<span id="reachable-info"></span><span id="discovery-status-reachable-info"></span><span id="discovery:status.reachable_info"></span>

<h3 id="field-reachable-info"><code>reachable_info</code></h3>

<p>The reachable status information of the device.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-discovery-statusinfo">Status information</a> struct. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The reachable_info cannot be updated.</p>
<p>reachable_info cannot be written.</p></div>

#### reachable_info examples

<div class="field-examples" data-field-example="field-reachable-info">

Response field example:

```json
{
  "_ref": "discovery:status/<object-reference>",
  "reachable_info": {"value":"<reachable_info>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-sdn-collection-enabled">
<span id="sdn-collection-enabled"></span><span id="discovery-status-sdn-collection-enabled"></span><span id="discovery:status.sdn_collection_enabled"></span>

<h3 id="field-sdn-collection-enabled"><code>sdn_collection_enabled</code></h3>

<p>Indicate whether SDN collection enabled for the device.</p>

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

<p>The sdn_collection_enabled cannot be updated.</p>
<p>sdn_collection_enabled cannot be written.</p></div>

#### sdn_collection_enabled examples

<div class="field-examples" data-field-example="field-sdn-collection-enabled">

Response field example:

```json
{
  "_ref": "discovery:status/<object-reference>",
  "sdn_collection_enabled": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-sdn-collection-info">
<span id="sdn-collection-info"></span><span id="discovery-status-sdn-collection-info"></span><span id="discovery:status.sdn_collection_info"></span>

<h3 id="field-sdn-collection-info"><code>sdn_collection_info</code></h3>

<p>Device SDN collection status information.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-discovery-statusinfo">Status information</a> struct. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The sdn_collection_info cannot be updated.</p>
<p>sdn_collection_info cannot be written.</p></div>

#### sdn_collection_info examples

<div class="field-examples" data-field-example="field-sdn-collection-info">

Response field example:

```json
{
  "_ref": "discovery:status/<object-reference>",
  "sdn_collection_info": {"value":"<sdn_collection_info>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-snmp-collection-enabled">
<span id="snmp-collection-enabled"></span><span id="discovery-status-snmp-collection-enabled"></span><span id="discovery:status.snmp_collection_enabled"></span>

<h3 id="field-snmp-collection-enabled"><code>snmp_collection_enabled</code></h3>

<p>Indicates if SNMP collection is enabled.</p>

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

<p>The snmp_collection_enabled cannot be updated.</p>
<p>snmp_collection_enabled cannot be written.</p></div>

#### snmp_collection_enabled examples

<div class="field-examples" data-field-example="field-snmp-collection-enabled">

Response field example:

```json
{
  "_ref": "discovery:status/<object-reference>",
  "snmp_collection_enabled": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-snmp-collection-info">
<span id="snmp-collection-info"></span><span id="discovery-status-snmp-collection-info"></span><span id="discovery:status.snmp_collection_info"></span>

<h3 id="field-snmp-collection-info"><code>snmp_collection_info</code></h3>

<p>The SNMP collection status information of the device.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-discovery-statusinfo">Status information</a> struct. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The snmp_collection_info cannot be updated.</p>
<p>snmp_collection_info cannot be written.</p></div>

#### snmp_collection_info examples

<div class="field-examples" data-field-example="field-snmp-collection-info">

Response field example:

```json
{
  "_ref": "discovery:status/<object-reference>",
  "snmp_collection_info": {"value":"<snmp_collection_info>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-snmp-credential-info">
<span id="snmp-credential-info"></span><span id="discovery-status-snmp-credential-info"></span><span id="discovery:status.snmp_credential_info"></span>

<h3 id="field-snmp-credential-info"><code>snmp_credential_info</code></h3>

<p>The SNMP credential status information of the device.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-discovery-statusinfo">Status information</a> struct. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The snmp_credential_info cannot be updated.</p>
<p>snmp_credential_info cannot be written.</p></div>

#### snmp_credential_info examples

<div class="field-examples" data-field-example="field-snmp-credential-info">

Response field example:

```json
{
  "_ref": "discovery:status/<object-reference>",
  "snmp_credential_info": {"value":"<snmp_credential_info>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-status">
<span id="status"></span><span id="discovery-status-status"></span><span id="discovery:status.status"></span>

<h3 id="field-status"><code>status</code></h3>

<p>The overall status of the device.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>ERROR</p></li> <li><p>NOT_REACHABLE</p></li> <li><p>OK</p></li> </ul> </dd> </dl> |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The status is part of the base object.</p>
<p>The status cannot be updated.</p>
<p>status cannot be written.</p></div>

#### status examples

<div class="field-examples" data-field-example="field-status">

Response field example:

```json
{
  "_ref": "discovery:status/<object-reference>",
  "status": "<status>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-type">
<span id="type"></span><span id="discovery-status-type"></span><span id="discovery:status.type"></span>

<h3 id="field-type"><code>type</code></h3>

<p>The type of device.</p>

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

<p>The type cannot be updated.</p>
<p>type cannot be written.</p></div>

#### type examples

<div class="field-examples" data-field-example="field-type">

Response field example:

```json
{
  "_ref": "discovery:status/<object-reference>",
  "type": "<type>"
}
```

</div>

</section>

## Examples

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-118-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-118-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-118-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-118-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-118-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-118-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-118-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-118-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-118-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-118-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-118-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-118-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-118-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-118-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/discovery:status?_return_fields=address%2Cname%2Cnetwork_view%2Cstatus&_max_results=25"
```

</div>
<div id="tabs-118-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-118-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/discovery:status?_return_fields=address%2Cname%2Cnetwork_view%2Cstatus&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-118-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-118-python-tab" data-language="python">

```python
import os
import requests

# Read connection settings from the environment so credentials are not stored
# in the script. WAPI_HOST should be the Grid Manager hostname or IP address.
host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

# Use the object collection endpoint for searches and request only fields the
# example needs. Replace the WAPI version in the path if your Grid requires it.
url = f"https://{host}/wapi/v2.13.7/discovery:status"
params = {"_return_fields": "address,name,network_view,status", "_max_results": 25}

response = requests.get(
    url,
    params=params,
    auth=(username, password),
    headers={"Accept": "application/json"},
    timeout=30,
)
# Raise an exception for HTTP errors before parsing the JSON response.
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-118-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-118-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/discovery:status?_return_fields=address%2Cname%2Cnetwork_view%2Cstatus&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-118-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-118-go-tab" data-language="go">

```go
package main

import (
    "context"
    "encoding/json"
    "fmt"
    "net/http"
    "net/url"
    "os"
    "time"
)

func main() {
    host := os.Getenv("WAPI_HOST")
    username := os.Getenv("WAPI_USERNAME")
    password := os.Getenv("WAPI_PASSWORD")

    endpoint := url.URL{Scheme: "https", Host: host, Path: "/wapi/v2.13.7/discovery:status"}
    query := endpoint.Query()
    query.Set("_return_fields", "address,name,network_view,status")
    query.Set("_max_results", "25")
    endpoint.RawQuery = query.Encode()

    ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
    defer cancel()

    req, err := http.NewRequestWithContext(ctx, http.MethodGet, endpoint.String(), nil)
    if err != nil {
        panic(err)
    }
    req.SetBasicAuth(username, password)
    req.Header.Set("Accept", "application/json")

    resp, err := http.DefaultClient.Do(req)
    if err != nil {
        panic(err)
    }
    defer resp.Body.Close()
    if resp.StatusCode >= 300 {
        panic(fmt.Sprintf("WAPI request failed: %s", resp.Status))
    }

    var data any
    if err := json.NewDecoder(resp.Body).Decode(&data); err != nil {
        panic(err)
    }
    output, _ := json.MarshalIndent(data, "", "  ")
    fmt.Println(string(output))
}
```

</div>
<div id="tabs-118-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-118-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/discovery:status", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "address,name,network_view,status"), ("_max_results", "25")])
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

This object is documented as not supporting delete operations in the current WAPI reference.



## Usage guidance

### Success response

Successful collection GET requests return matching objects. Successful create, update, and delete operations commonly return an object reference string unless return-field options request an object.

```json
[
  {
    "_ref": "discovery:status/<object-reference>",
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

The legacy reference does not support standard object-reference read, update, or delete operations for this object. Use the documented collection query, search-only, or request-body behavior instead.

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
<td><p>: =</p></td>
</tr>
<tr class="row-odd"><td><p>cli_collection_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cli_credential_info</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>existence_info</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>fingerprint_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>fingerprint_info</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>first_seen</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>last_action</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>last_seen</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>last_timestamp</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>: =</p></td>
</tr>
<tr class="row-odd"><td><p>network_view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>reachable_info</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>sdn_collection_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>sdn_collection_info</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>snmp_collection_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>snmp_collection_info</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>snmp_credential_info</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
