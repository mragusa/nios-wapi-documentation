---
layout: "layouts/object.njk"
title: "member:threatprotection : Member threat protection object."
objectName: "member:threatprotection"
objectTitle: "Member threat protection object"
description: "This object provides information about the member threat protection settings."
sourcePath: "objects/member.threatprotection.html"
permalink: "/reference/objects/member-threatprotection/index.html"
---

<span id="module-member:threatprotection"></span><span id="member-threatprotection-member-threat-protection-object"></span>

## Object reference

<p>References to member:threatprotection are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the userprofile object reference has the
following components:</p>
<blockquote><ul>
<li><p>The name of a Grid member.</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>member:threatprotection/YXRwLm1lbWJlcl9hdHBfcHJvcGVydGllcyQw:
infoblox.localdomain</p>
</dd>
</dl>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/member:threatprotection` | Collection query. Returns matching objects; request body is not used. |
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
<li><p>Scheduling</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

This object has no required create fields documented in the source reference, or creation is not supported.

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`comment`](#field-comment) | String. | Optional/conditional | Yes | No | Yes |
| [`current_ruleset`](#field-current-ruleset) | String. | Optional/conditional | Yes | Yes | Yes |
| [`disable_multiple_dns_tcp_request`](#field-disable-multiple-dns-tcp-request) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_accel_resp_before_threat_protection`](#field-enable-accel-resp-before-threat-protection) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_nat_rules`](#field-enable-nat-rules) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_service`](#field-enable-service) | Bool. | Optional/conditional | Yes | Yes | No |
| [`events_per_second_per_rule`](#field-events-per-second-per-rule) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`hardware_model`](#field-hardware-model) | String. | Optional/conditional | Yes | No | Yes |
| [`hardware_type`](#field-hardware-type) | String. | Optional/conditional | Yes | No | Yes |
| [`host_name`](#field-host-name) | String. | Optional/conditional | Yes | No | Yes |
| [`ipv4address`](#field-ipv4address) | String. | Optional/conditional | Yes | No | Yes |
| [`ipv6address`](#field-ipv6address) | String. | Optional/conditional | Yes | No | Yes |
| [`nat_rules`](#field-nat-rules) | A <a href="/reference/structs/#struct-threatprotection-natrule">NAT Threat Protection Rule</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`outbound_settings`](#field-outbound-settings) | An <a href="/reference/structs/#struct-setting-atpoutbound">Outbound settings for ATP events</a> struct. | Optional/conditional | Yes | Yes | No |
| [`profile`](#field-profile) | String. | Optional/conditional | Yes | Yes | Yes |
| [`use_current_ruleset`](#field-use-current-ruleset) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_disable_multiple_dns_tcp_request`](#field-use-disable-multiple-dns-tcp-request) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_enable_accel_resp_before_threat_protection`](#field-use-enable-accel-resp-before-threat-protection) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_enable_nat_rules`](#field-use-enable-nat-rules) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_events_per_second_per_rule`](#field-use-events-per-second-per-rule) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_outbound_settings`](#field-use-outbound-settings) | Bool. | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="member-threatprotection-comment"></span><span id="member:threatprotection.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>The human readable comment for member threat protection properties.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The comment cannot be updated.</p>
<p>comment cannot be written.</p></div>

#### comment examples

<div class="field-examples" data-field-example="field-comment">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/member:threatprotection?comment=%3Ccomment%3E
```

Response field example:

```json
{
  "_ref": "member:threatprotection/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-current-ruleset">
<span id="current-ruleset"></span><span id="member-threatprotection-current-ruleset"></span><span id="member:threatprotection.current_ruleset"></span>

<h3 id="field-current-ruleset"><code>current_ruleset</code></h3>

<p>The ruleset used for threat protection.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>current_ruleset is associated with the field <a href="/reference/objects/member-threatprotection/#member-threatprotection-use-current-ruleset">use_current_ruleset</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### current_ruleset examples

<div class="field-examples" data-field-example="field-current-ruleset">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/member:threatprotection?current_ruleset=%3Ccurrent_ruleset%3E
```

Request body example:

```json
{
  "current_ruleset": "<current_ruleset>"
}
```

Response field example:

```json
{
  "_ref": "member:threatprotection/<object-reference>",
  "current_ruleset": "<current_ruleset>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disable-multiple-dns-tcp-request">
<span id="disable-multiple-dns-tcp-request"></span><span id="member-threatprotection-disable-multiple-dns-tcp-request"></span><span id="member:threatprotection.disable_multiple_dns_tcp_request"></span>

<h3 id="field-disable-multiple-dns-tcp-request"><code>disable_multiple_dns_tcp_request</code></h3>

<p>Determines if multiple BIND responses via TCP connection
is enabled or not.</p>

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

<p>disable_multiple_dns_tcp_request is associated with the field <a href="/reference/objects/member-threatprotection/#member-threatprotection-use-disable-multiple-dns-tcp-request">use_disable_multiple_dns_tcp_request</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### disable_multiple_dns_tcp_request examples

<div class="field-examples" data-field-example="field-disable-multiple-dns-tcp-request">

Request body example:

```json
{
  "disable_multiple_dns_tcp_request": true
}
```

Response field example:

```json
{
  "_ref": "member:threatprotection/<object-reference>",
  "disable_multiple_dns_tcp_request": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-accel-resp-before-threat-protection">
<span id="enable-accel-resp-before-threat-protection"></span><span id="member-threatprotection-enable-accel-resp-before-threat-protection"></span><span id="member:threatprotection.enable_accel_resp_before_threat_protection"></span>

<h3 id="field-enable-accel-resp-before-threat-protection"><code>enable_accel_resp_before_threat_protection</code></h3>

<p>Determines if DNS responses are sent from acceleration cache before
applying Threat Protection rules. Recommended for better performance
when using DNS Cache Acceleration.</p>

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

<p>enable_accel_resp_before_threat_protection is associated with the field <a href="/reference/objects/member-threatprotection/#member-threatprotection-use-enable-accel-resp-before-threat-protection">use_enable_accel_resp_before_threat_protection</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### enable_accel_resp_before_threat_protection examples

<div class="field-examples" data-field-example="field-enable-accel-resp-before-threat-protection">

Request body example:

```json
{
  "enable_accel_resp_before_threat_protection": true
}
```

Response field example:

```json
{
  "_ref": "member:threatprotection/<object-reference>",
  "enable_accel_resp_before_threat_protection": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-nat-rules">
<span id="enable-nat-rules"></span><span id="member-threatprotection-enable-nat-rules"></span><span id="member:threatprotection.enable_nat_rules"></span>

<h3 id="field-enable-nat-rules"><code>enable_nat_rules</code></h3>

<p>Determines if NAT (Network Address Translation) mapping for
threat protection is enabled or not.</p>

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

<p>enable_nat_rules is associated with the field <a href="/reference/objects/member-threatprotection/#member-threatprotection-use-enable-nat-rules">use_enable_nat_rules</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### enable_nat_rules examples

<div class="field-examples" data-field-example="field-enable-nat-rules">

Request body example:

```json
{
  "enable_nat_rules": true
}
```

Response field example:

```json
{
  "_ref": "member:threatprotection/<object-reference>",
  "enable_nat_rules": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-service">
<span id="enable-service"></span><span id="member-threatprotection-enable-service"></span><span id="member:threatprotection.enable_service"></span>

<h3 id="field-enable-service"><code>enable_service</code></h3>

<p>Determines if the Threat protection service is enabled or not.</p>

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



#### enable_service examples

<div class="field-examples" data-field-example="field-enable-service">

Request body example:

```json
{
  "enable_service": true
}
```

Response field example:

```json
{
  "_ref": "member:threatprotection/<object-reference>",
  "enable_service": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-events-per-second-per-rule">
<span id="events-per-second-per-rule"></span><span id="member-threatprotection-events-per-second-per-rule"></span><span id="member:threatprotection.events_per_second_per_rule"></span>

<h3 id="field-events-per-second-per-rule"><code>events_per_second_per_rule</code></h3>

<p>The number of events logged per second per rule.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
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

<p>events_per_second_per_rule is associated with the field <a href="/reference/objects/member-threatprotection/#member-threatprotection-use-events-per-second-per-rule">use_events_per_second_per_rule</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### events_per_second_per_rule examples

<div class="field-examples" data-field-example="field-events-per-second-per-rule">

Request body example:

```json
{
  "events_per_second_per_rule": 10
}
```

Response field example:

```json
{
  "_ref": "member:threatprotection/<object-reference>",
  "events_per_second_per_rule": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-hardware-model">
<span id="hardware-model"></span><span id="member-threatprotection-hardware-model"></span><span id="member:threatprotection.hardware_model"></span>

<h3 id="field-hardware-model"><code>hardware_model</code></h3>

<p>The hardware model of the member.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The hardware_model cannot be updated.</p>
<p>hardware_model cannot be written.</p></div>

#### hardware_model examples

<div class="field-examples" data-field-example="field-hardware-model">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/member:threatprotection?hardware_model=%3Chardware_model%3E
```

Response field example:

```json
{
  "_ref": "member:threatprotection/<object-reference>",
  "hardware_model": "<hardware_model>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-hardware-type">
<span id="hardware-type"></span><span id="member-threatprotection-hardware-type"></span><span id="member:threatprotection.hardware_type"></span>

<h3 id="field-hardware-type"><code>hardware_type</code></h3>

<p>The hardware type of the member.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The hardware_type cannot be updated.</p>
<p>hardware_type cannot be written.</p></div>

#### hardware_type examples

<div class="field-examples" data-field-example="field-hardware-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/member:threatprotection?hardware_type=%3Chardware_type%3E
```

Response field example:

```json
{
  "_ref": "member:threatprotection/<object-reference>",
  "hardware_type": "<hardware_type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-host-name">
<span id="host-name"></span><span id="member-threatprotection-host-name"></span><span id="member:threatprotection.host_name"></span>

<h3 id="field-host-name"><code>host_name</code></h3>

<p>A Grid member name.</p>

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

<p>The host_name cannot be updated.</p>
<p>host_name cannot be written.</p></div>

#### host_name examples

<div class="field-examples" data-field-example="field-host-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/member:threatprotection?host_name=%3Chost_name%3E
```

Response field example:

```json
{
  "_ref": "member:threatprotection/<object-reference>",
  "host_name": "<host_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv4address">
<span id="ipv4address"></span><span id="member-threatprotection-ipv4address"></span><span id="member:threatprotection.ipv4address"></span>

<h3 id="field-ipv4address"><code>ipv4address</code></h3>

<p>The IPv4 address of member threat protection service.</p>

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

<p>The ipv4address cannot be updated.</p>
<p>ipv4address cannot be written.</p></div>

#### ipv4address examples

<div class="field-examples" data-field-example="field-ipv4address">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/member:threatprotection?ipv4address=%3Cipv4address%3E
```

Response field example:

```json
{
  "_ref": "member:threatprotection/<object-reference>",
  "ipv4address": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6address">
<span id="ipv6address"></span><span id="member-threatprotection-ipv6address"></span><span id="member:threatprotection.ipv6address"></span>

<h3 id="field-ipv6address"><code>ipv6address</code></h3>

<p>The IPv6 address of member threat protection service.</p>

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

<p>The ipv6address cannot be updated.</p>
<p>ipv6address cannot be written.</p></div>

#### ipv6address examples

<div class="field-examples" data-field-example="field-ipv6address">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/member:threatprotection?ipv6address=%3Cipv6address%3E
```

Response field example:

```json
{
  "_ref": "member:threatprotection/<object-reference>",
  "ipv6address": "2001:db8::10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-nat-rules">
<span id="nat-rules"></span><span id="member-threatprotection-nat-rules"></span><span id="member:threatprotection.nat_rules"></span>

<h3 id="field-nat-rules"><code>nat_rules</code></h3>

<p>The list of NAT rules.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-threatprotection-natrule">NAT Threat Protection Rule</a> struct array. |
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



#### nat_rules examples

<div class="field-examples" data-field-example="field-nat-rules">

Request body example:

```json
{
  "nat_rules": ["<nat_rules>"]
}
```

Response field example:

```json
{
  "_ref": "member:threatprotection/<object-reference>",
  "nat_rules": ["<nat_rules>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-outbound-settings">
<span id="outbound-settings"></span><span id="member-threatprotection-outbound-settings"></span><span id="member:threatprotection.outbound_settings"></span>

<h3 id="field-outbound-settings"><code>outbound_settings</code></h3>

<p>Outbound settings for ATP events.</p>

| Attribute | Value |
|---|---|
| Type | An <a href="/reference/structs/#struct-setting-atpoutbound">Outbound settings for ATP events</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>{&#39;enable_query_fqdn&#39;: False, &#39;query_fqdn_limit&#39;: 2}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>outbound_settings is associated with the field <a href="/reference/objects/member-threatprotection/#member-threatprotection-use-outbound-settings">use_outbound_settings</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### outbound_settings examples

<div class="field-examples" data-field-example="field-outbound-settings">

Request body example:

```json
{
  "outbound_settings": {"value":"<outbound_settings>"}
}
```

Response field example:

```json
{
  "_ref": "member:threatprotection/<object-reference>",
  "outbound_settings": {"value":"<outbound_settings>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-profile">
<span id="profile"></span><span id="member-threatprotection-profile"></span><span id="member:threatprotection.profile"></span>

<h3 id="field-profile"><code>profile</code></h3>

<p>The Threat Protection profile associated with the member.</p>

| Attribute | Value |
|---|---|
| Type | String. |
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



#### profile examples

<div class="field-examples" data-field-example="field-profile">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/member:threatprotection?profile=%3Cprofile%3E
```

Request body example:

```json
{
  "profile": "<profile>"
}
```

Response field example:

```json
{
  "_ref": "member:threatprotection/<object-reference>",
  "profile": "<profile>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-current-ruleset">
<span id="use-current-ruleset"></span><span id="member-threatprotection-use-current-ruleset"></span><span id="member:threatprotection.use_current_ruleset"></span>

<h3 id="field-use-current-ruleset"><code>use_current_ruleset</code></h3>

<p>Use flag for: current_ruleset</p>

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



#### use_current_ruleset examples

<div class="field-examples" data-field-example="field-use-current-ruleset">

Request body example:

```json
{
  "use_current_ruleset": true
}
```

Response field example:

```json
{
  "_ref": "member:threatprotection/<object-reference>",
  "use_current_ruleset": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-disable-multiple-dns-tcp-request">
<span id="use-disable-multiple-dns-tcp-request"></span><span id="member-threatprotection-use-disable-multiple-dns-tcp-request"></span><span id="member:threatprotection.use_disable_multiple_dns_tcp_request"></span>

<h3 id="field-use-disable-multiple-dns-tcp-request"><code>use_disable_multiple_dns_tcp_request</code></h3>

<p>Use flag for: disable_multiple_dns_tcp_request</p>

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



#### use_disable_multiple_dns_tcp_request examples

<div class="field-examples" data-field-example="field-use-disable-multiple-dns-tcp-request">

Request body example:

```json
{
  "use_disable_multiple_dns_tcp_request": true
}
```

Response field example:

```json
{
  "_ref": "member:threatprotection/<object-reference>",
  "use_disable_multiple_dns_tcp_request": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-enable-accel-resp-before-threat-protection">
<span id="use-enable-accel-resp-before-threat-protection"></span><span id="member-threatprotection-use-enable-accel-resp-before-threat-protection"></span><span id="member:threatprotection.use_enable_accel_resp_before_threat_protection"></span>

<h3 id="field-use-enable-accel-resp-before-threat-protection"><code>use_enable_accel_resp_before_threat_protection</code></h3>

<p>Use flag for: enable_accel_resp_before_threat_protection</p>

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



#### use_enable_accel_resp_before_threat_protection examples

<div class="field-examples" data-field-example="field-use-enable-accel-resp-before-threat-protection">

Request body example:

```json
{
  "use_enable_accel_resp_before_threat_protection": true
}
```

Response field example:

```json
{
  "_ref": "member:threatprotection/<object-reference>",
  "use_enable_accel_resp_before_threat_protection": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-enable-nat-rules">
<span id="use-enable-nat-rules"></span><span id="member-threatprotection-use-enable-nat-rules"></span><span id="member:threatprotection.use_enable_nat_rules"></span>

<h3 id="field-use-enable-nat-rules"><code>use_enable_nat_rules</code></h3>

<p>Use flag for: enable_nat_rules</p>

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



#### use_enable_nat_rules examples

<div class="field-examples" data-field-example="field-use-enable-nat-rules">

Request body example:

```json
{
  "use_enable_nat_rules": true
}
```

Response field example:

```json
{
  "_ref": "member:threatprotection/<object-reference>",
  "use_enable_nat_rules": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-events-per-second-per-rule">
<span id="use-events-per-second-per-rule"></span><span id="member-threatprotection-use-events-per-second-per-rule"></span><span id="member:threatprotection.use_events_per_second_per_rule"></span>

<h3 id="field-use-events-per-second-per-rule"><code>use_events_per_second_per_rule</code></h3>

<p>Use flag for: events_per_second_per_rule</p>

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



#### use_events_per_second_per_rule examples

<div class="field-examples" data-field-example="field-use-events-per-second-per-rule">

Request body example:

```json
{
  "use_events_per_second_per_rule": true
}
```

Response field example:

```json
{
  "_ref": "member:threatprotection/<object-reference>",
  "use_events_per_second_per_rule": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-outbound-settings">
<span id="use-outbound-settings"></span><span id="member-threatprotection-use-outbound-settings"></span><span id="member:threatprotection.use_outbound_settings"></span>

<h3 id="field-use-outbound-settings"><code>use_outbound_settings</code></h3>

<p>Use flag for: outbound_settings</p>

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



#### use_outbound_settings examples

<div class="field-examples" data-field-example="field-use-outbound-settings">

Request body example:

```json
{
  "use_outbound_settings": true
}
```

Response field example:

```json
{
  "_ref": "member:threatprotection/<object-reference>",
  "use_outbound_settings": true
}
```

</div>

</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-390-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-390-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-390-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-390-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-390-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-390-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-390-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-390-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-390-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-390-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-390-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-390-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-390-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-390-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/member:threatprotection?_return_fields=comment%2Ccurrent_ruleset%2Cdisable_multiple_dns_tcp_request%2Cenable_accel_resp_before_threat_protection&_max_results=25"
```

</div>
<div id="tabs-390-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-390-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/member:threatprotection?_return_fields=comment%2Ccurrent_ruleset%2Cdisable_multiple_dns_tcp_request%2Cenable_accel_resp_before_threat_protection&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-390-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-390-python-tab" data-language="python">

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
    "member:threatprotection",
    params={"_return_fields": "comment,current_ruleset,disable_multiple_dns_tcp_request,enable_accel_resp_before_threat_protection", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-390-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-390-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/member:threatprotection?_return_fields=comment%2Ccurrent_ruleset%2Cdisable_multiple_dns_tcp_request%2Cenable_accel_resp_before_threat_protection&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-390-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-390-go-tab" data-language="go">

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

    object := newWAPIObject("member:threatprotection", []string{"comment", "current_ruleset", "disable_multiple_dns_tcp_request", "enable_accel_resp_before_threat_protection"}, nil)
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
<div id="tabs-390-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-390-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/member:threatprotection", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "comment,current_ruleset,disable_multiple_dns_tcp_request,enable_accel_resp_before_threat_protection"), ("_max_results", "25")])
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
https://GRID_HOST/wapi/v2.13.7/member:threatprotection?comment%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

### Create example

This object is documented as not supporting create operations in the current WAPI reference.

### Update example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-391-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-391-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-391-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-391-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-391-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-391-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-391-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-391-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-391-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-391-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-391-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-391-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-391-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-391-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "current_ruleset": "<current_ruleset>",   "disable_multiple_dns_tcp_request": true }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-391-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-391-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "current_ruleset": "<current_ruleset>",   "disable_multiple_dns_tcp_request": true }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-391-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-391-python-tab" data-language="python">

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
  "current_ruleset": "<current_ruleset>",
  "disable_multiple_dns_tcp_request": True
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-391-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-391-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "current_ruleset": "<current_ruleset>",
  "disable_multiple_dns_tcp_request": true
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-391-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-391-go-tab" data-language="go">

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
  "current_ruleset": "<current_ruleset>",
  "disable_multiple_dns_tcp_request": true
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
<div id="tabs-391-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-391-rust-tab" data-language="rust">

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
  "current_ruleset": "<current_ruleset>",
  "disable_multiple_dns_tcp_request": true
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
    "_ref": "member:threatprotection/<object-reference>",
    "comment": "<comment>"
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
<tr class="row-even"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>current_ruleset</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>disable_multiple_dns_tcp_request</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_accel_resp_before_threat_protection</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_nat_rules</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_service</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>events_per_second_per_rule</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>hardware_model</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>hardware_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>host_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>ipv4address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>nat_rules</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>outbound_settings</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>profile</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>use_current_ruleset</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_disable_multiple_dns_tcp_request</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_enable_accel_resp_before_threat_protection</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_enable_nat_rules</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_events_per_second_per_rule</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_outbound_settings</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
