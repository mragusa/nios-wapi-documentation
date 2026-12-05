---
layout: "layouts/object.njk"
title: "ipv6range : DHCP IPv6 Range object."
objectName: "ipv6range"
objectTitle: "DHCP IPv6 Range object"
description: "A DHCP IPv6 range defines the specified range of IP addresses in an IPv6 network. A DHCP IPv6 range should be added for an IPv6 network so the Infoblox appliance can assign IP addresses within that specified range to DHCP clients. If the client is on an IPv6 network that is assigned a DHCP IPv6 range, the device distributes an available IP address from that range to the DHCP client, or to a DHCP relay agent if the request came through an agent. The DHCP IPv6 range should also be assigned with a device. If devices are in a grid, the particular member serving DHCP for the DHCP IPv6 range must be specified. If the server is an independent device, this device must be specified as the member that serves the DHCP IPv6 range."
sourcePath: "objects/ipv6range.html"
permalink: "/reference/objects/ipv6range/index.html"
---

<span id="module-ipv6range"></span><span id="ipv6range-dhcp-ipv6-range-object"></span>

## Object reference

<p>References to ipv6range are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of a DHCP IPv6 Range object reference has the following
components:</p>
<blockquote><ul>
<li><p>Start address of the range</p></li>
<li><p>End address of the range</p></li>
<li><p>Name of the view</p></li>
</ul>
</blockquote>
<p>Example: ipv6range/ZG5zLmJpbmRfY25h:abcd::1/abcd::10/external</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/ipv6range` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/ipv6range` | Create operation against the object collection. Request body contains writable fields. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |
| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are omitted from this table.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

The legacy reference does not list object-level restrictions for this object.

## Required fields for create

- `end_addr`
- `ipv6_end_prefix`
- `ipv6_prefix_bits`
- `ipv6_start_prefix`
- `network`
- `start_addr`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`address_type`](#field-address-type) | String. | Optional/conditional | Yes | Yes | Yes |
| [`cloud_info`](#field-cloud-info) | A <a href="/reference/structs/#struct-grid-cloudapi-info">Cloud Information</a> struct. | Optional/conditional | Yes | Yes | No |
| [`comment`](#field-comment) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`disable`](#field-disable) | Bool. | Optional/conditional | Yes | Yes | No |
| [`discover_now_status`](#field-discover-now-status) | String. Valid values are: COMPLETE FAILED NONE PENDING RUNNING | Optional/conditional | Yes | No | No |
| [`discovery_basic_poll_settings`](#field-discovery-basic-poll-settings) | A <a href="/reference/structs/#struct-discovery-basicpollsettings">Basic Poll Settings</a> struct. | Optional/conditional | Yes | Yes | No |
| [`discovery_blackout_setting`](#field-discovery-blackout-setting) | A <a href="/reference/structs/#struct-properties-blackoutsetting">Blackout Setting</a> struct. | Optional/conditional | Yes | Yes | No |
| [`discovery_member`](#field-discovery-member) | String. | Optional/conditional | Yes | Yes | No |
| [`enable_discovery`](#field-enable-discovery) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_immediate_discovery`](#field-enable-immediate-discovery) | Bool. | Optional/conditional | No | Yes | No |
| [`end_addr`](#field-end-addr) | String. | Required | Yes | Yes | Yes |
| [`endpoint_sources`](#field-endpoint-sources) | A <a href="#legacy-link">pxgrid:endpoint</a> object array. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | No | No |
| [`exclude`](#field-exclude) | An <a href="/reference/structs/#struct-exclusionrange">Exclusion range</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`extattrs`](#field-extattrs) | Extensible attributes. This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. | Optional/conditional | Yes | Yes | Yes |
| [`ipv6_end_prefix`](#field-ipv6-end-prefix) | String. | Required | Yes | Yes | Yes |
| [`ipv6_prefix_bits`](#field-ipv6-prefix-bits) | Unsigned integer. | Required | Yes | Yes | Yes |
| [`ipv6_start_prefix`](#field-ipv6-start-prefix) | String. | Required | Yes | Yes | Yes |
| [`logic_filter_rules`](#field-logic-filter-rules) | A <a href="/reference/structs/#struct-logicfilterrule">Logic Filter rule</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`member`](#field-member) | A <a href="/reference/structs/#struct-dhcpmember">Grid member serving DHCP</a> struct. | Optional/conditional | Yes | Yes | Yes |
| [`name`](#field-name) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`network`](#field-network) | String. | Required | Yes | Yes | Yes |
| [`network_view`](#field-network-view) | String. | Optional/conditional | Yes | Yes | Yes |
| [`option_filter_rules`](#field-option-filter-rules) | A <a href="/reference/structs/#struct-filterrule">Filter rule</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`port_control_blackout_setting`](#field-port-control-blackout-setting) | A <a href="/reference/structs/#struct-properties-blackoutsetting">Blackout Setting</a> struct. | Optional/conditional | Yes | Yes | No |
| [`recycle_leases`](#field-recycle-leases) | Bool. | Optional/conditional | Yes | Yes | No |
| [`restart_if_needed`](#field-restart-if-needed) | Bool. | Optional/conditional | No | Yes | No |
| [`same_port_control_discovery_blackout`](#field-same-port-control-discovery-blackout) | Bool. | Optional/conditional | Yes | Yes | No |
| [`server_association_type`](#field-server-association-type) | String. | Optional/conditional | Yes | Yes | Yes |
| [`start_addr`](#field-start-addr) | String. | Required | Yes | Yes | Yes |
| [`subscribe_settings`](#field-subscribe-settings) | A <a href="/reference/structs/#struct-ciscoise-subscribesetting">Cisco ISE subscribe settings struct</a> struct. | Optional/conditional | Yes | Yes | No |
| [`template`](#field-template) | String. | Optional/conditional | No | Yes | No |
| [`use_blackout_setting`](#field-use-blackout-setting) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_discovery_basic_polling_settings`](#field-use-discovery-basic-polling-settings) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_enable_discovery`](#field-use-enable-discovery) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_logic_filter_rules`](#field-use-logic-filter-rules) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_recycle_leases`](#field-use-recycle-leases) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_subscribe_settings`](#field-use-subscribe-settings) | Bool. | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-address-type">
<span id="address-type"></span><span id="ipv6range-address-type"></span><span id="ipv6range.address_type"></span>

<h3 id="field-address-type"><code>address_type</code></h3>

<p>Type of a DHCP IPv6 Range object.
Valid values are “ADDRESS”, “PREFIX”, or “BOTH”.
When the address type is “ADDRESS”, values for the ‘start_addr’ and
‘end_addr’ members are required. When the address type is “PREFIX”,
values for ‘ipv6_start_prefix’, ‘ipv6_end_prefix’, and
‘ipv6_prefix_bits’ are required. When the address type is “BOTH”,
values for ‘start_addr’, ‘end_addr’, ‘ipv6_start_prefix’,
‘ipv6_end_prefix’, and ‘ipv6_prefix_bits’ are all required.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | ADDRESS |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>ADDRESS</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### address_type examples

<div class="field-examples" data-field-example="field-address-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/ipv6range?address_type=%3Caddress_type%3E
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
  "_ref": "ipv6range/<object-reference>",
  "address_type": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cloud-info">
<span id="cloud-info"></span><span id="ipv6range-cloud-info"></span><span id="ipv6range.cloud_info"></span>

<h3 id="field-cloud-info"><code>cloud_info</code></h3>

<p>Structure containing all cloud API related information for this object.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-grid-cloudapi-info">Cloud Information</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### cloud_info examples

<div class="field-examples" data-field-example="field-cloud-info">

Request body example:

```json
{
  "cloud_info": {"value":"<cloud_info>"}
}
```

Response field example:

```json
{
  "_ref": "ipv6range/<object-reference>",
  "cloud_info": {"value":"<cloud_info>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="ipv6range-comment"></span><span id="ipv6range.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>Comment for the range; maximum 256 characters.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>The comment is part of the base object.</p></div>

#### comment examples

<div class="field-examples" data-field-example="field-comment">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/ipv6range?comment=%3Ccomment%3E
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
  "_ref": "ipv6range/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disable">
<span id="disable"></span><span id="ipv6range-disable"></span><span id="ipv6range.disable"></span>

<h3 id="field-disable"><code>disable</code></h3>

<p>Determines whether a range is disabled or not.
When this is set to False, the range is enabled.</p>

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
  "_ref": "ipv6range/<object-reference>",
  "disable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discover-now-status">
<span id="discover-now-status"></span><span id="ipv6range-discover-now-status"></span><span id="ipv6range.discover_now_status"></span>

<h3 id="field-discover-now-status"><code>discover_now_status</code></h3>

<p>Discover now status for this range.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: COMPLETE FAILED NONE PENDING RUNNING |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The discover_now_status cannot be updated.</p>
<p>discover_now_status cannot be written.</p></div>

#### discover_now_status examples

<div class="field-examples" data-field-example="field-discover-now-status">

Response field example:

```json
{
  "_ref": "ipv6range/<object-reference>",
  "discover_now_status": "<discover_now_status>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovery-basic-poll-settings">
<span id="discovery-basic-poll-settings"></span><span id="ipv6range-discovery-basic-poll-settings"></span><span id="ipv6range.discovery_basic_poll_settings"></span>

<h3 id="field-discovery-basic-poll-settings"><code>discovery_basic_poll_settings</code></h3>

<p>The discovery basic poll settings for this range.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-discovery-basicpollsettings">Basic Poll Settings</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;auto_arp_refresh_before_switch_port_polling&#39;: True,
&#39;cli_collection&#39;: True,
&#39;complete_ping_sweep&#39;: False,
&#39;credential_group&#39;: &#39;default&#39;,
&#39;device_profile&#39;: False,
&#39;netbios_scanning&#39;: False,
&#39;polling_frequency_modifier&#39;: &#39;1&#39;,
&#39;port_scanning&#39;: False,
&#39;smart_subnet_ping_sweep&#39;: False,
&#39;snmp_collection&#39;: True,
&#39;switch_port_data_collection_polling&#39;: &#39;PERIODIC&#39;,
&#39;switch_port_data_collection_polling_interval&#39;: 3600,
&#39;use_global_polling_frequency_modifier&#39;: True}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovery_basic_poll_settings is associated with the field <a href="/reference/objects/ipv6range/#ipv6range-use-discovery-basic-polling-settings">use_discovery_basic_polling_settings</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### discovery_basic_poll_settings examples

<div class="field-examples" data-field-example="field-discovery-basic-poll-settings">

Request body example:

```json
{
  "discovery_basic_poll_settings": {"value":"<discovery_basic_poll_settings>"}
}
```

Response field example:

```json
{
  "_ref": "ipv6range/<object-reference>",
  "discovery_basic_poll_settings": {"value":"<discovery_basic_poll_settings>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovery-blackout-setting">
<span id="discovery-blackout-setting"></span><span id="ipv6range-discovery-blackout-setting"></span><span id="ipv6range.discovery_blackout_setting"></span>

<h3 id="field-discovery-blackout-setting"><code>discovery_blackout_setting</code></h3>

<p>The discovery blackout setting for this range.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-properties-blackoutsetting">Blackout Setting</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>{&#39;enable_blackout&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovery_blackout_setting is associated with the field <a href="/reference/objects/ipv6range/#ipv6range-use-blackout-setting">use_blackout_setting</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### discovery_blackout_setting examples

<div class="field-examples" data-field-example="field-discovery-blackout-setting">

Request body example:

```json
{
  "discovery_blackout_setting": {"value":"<discovery_blackout_setting>"}
}
```

Response field example:

```json
{
  "_ref": "ipv6range/<object-reference>",
  "discovery_blackout_setting": {"value":"<discovery_blackout_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovery-member">
<span id="discovery-member"></span><span id="ipv6range-discovery-member"></span><span id="ipv6range.discovery_member"></span>

<h3 id="field-discovery-member"><code>discovery_member</code></h3>

<p>The member that will run discovery for this range.</p>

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

<p>discovery_member is associated with the field <a href="/reference/objects/ipv6range/#ipv6range-use-enable-discovery">use_enable_discovery</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### discovery_member examples

<div class="field-examples" data-field-example="field-discovery-member">

Request body example:

```json
{
  "discovery_member": "<discovery_member>"
}
```

Response field example:

```json
{
  "_ref": "ipv6range/<object-reference>",
  "discovery_member": "<discovery_member>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-discovery">
<span id="enable-discovery"></span><span id="ipv6range-enable-discovery"></span><span id="ipv6range.enable_discovery"></span>

<h3 id="field-enable-discovery"><code>enable_discovery</code></h3>

<p>Determines whether a discovery is enabled or not for this range.
When this is set to False, the discovery for this range is disabled.</p>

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

<p>enable_discovery is associated with the field <a href="/reference/objects/ipv6range/#ipv6range-use-enable-discovery">use_enable_discovery</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### enable_discovery examples

<div class="field-examples" data-field-example="field-enable-discovery">

Request body example:

```json
{
  "enable_discovery": true
}
```

Response field example:

```json
{
  "_ref": "ipv6range/<object-reference>",
  "enable_discovery": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-immediate-discovery">
<span id="enable-immediate-discovery"></span><span id="ipv6range-enable-immediate-discovery"></span><span id="ipv6range.enable_immediate_discovery"></span>

<h3 id="field-enable-immediate-discovery"><code>enable_immediate_discovery</code></h3>

<p>Determines if the discovery for the range should be immediately
enabled.</p>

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

<section class="field-detail" aria-labelledby="field-end-addr">
<span id="end-addr"></span><span id="ipv6range-end-addr"></span><span id="ipv6range.end_addr"></span>

<h3 id="field-end-addr"><code>end_addr</code></h3>

<p>The <a href="/reference/glossary/#glossary-ipv6addr">IPv6 Address</a> end address of the DHCP IPv6 range.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required if address_type is ADDRESS/BOTH.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The end_addr is part of the base object.</p></div>

#### end_addr examples

<div class="field-examples" data-field-example="field-end-addr">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/ipv6range?end_addr=%3Cend_addr%3E
```

Request body example:

```json
{
  "end_addr": "192.0.2.10"
}
```

Response field example:

```json
{
  "_ref": "ipv6range/<object-reference>",
  "end_addr": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-endpoint-sources">
<span id="endpoint-sources"></span><span id="ipv6range-endpoint-sources"></span><span id="ipv6range.endpoint_sources"></span>

<h3 id="field-endpoint-sources"><code>endpoint_sources</code></h3>

<p>The endpoints that provides data for the DHCP IPv6 Range object.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="#legacy-link">pxgrid:endpoint</a> object array. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The endpoint_sources cannot be updated.</p>
<p>endpoint_sources cannot be written.</p></div>

#### endpoint_sources examples

<div class="field-examples" data-field-example="field-endpoint-sources">

Response field example:

```json
{
  "_ref": "ipv6range/<object-reference>",
  "endpoint_sources": ["<endpoint_sources>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-exclude">
<span id="exclude"></span><span id="ipv6range-exclude"></span><span id="ipv6range.exclude"></span>

<h3 id="field-exclude"><code>exclude</code></h3>

<p>These are ranges of IP addresses that the appliance does not use
to assign to clients. You can use these exclusion addresses as static
IP addresses. They contain the start and end addresses of the exclusion
range, and optionally,information about this exclusion range.</p>

| Attribute | Value |
|---|---|
| Type | An <a href="/reference/structs/#struct-exclusionrange">Exclusion range</a> struct array. |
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



#### exclude examples

<div class="field-examples" data-field-example="field-exclude">

Request body example:

```json
{
  "exclude": ["<exclude>"]
}
```

Response field example:

```json
{
  "_ref": "ipv6range/<object-reference>",
  "exclude": ["<exclude>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-extattrs">
<span id="extattrs"></span><span id="ipv6range-extattrs"></span><span id="ipv6range.extattrs"></span>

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
GET https://<host>/wapi/v2.13.7/ipv6range?extattrs=%3Cextattrs%3E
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
  "_ref": "ipv6range/<object-reference>",
  "extattrs": {"<attribute-name>": {"value": "<value>"}}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-end-prefix">
<span id="ipv6-end-prefix"></span><span id="ipv6range-ipv6-end-prefix"></span><span id="ipv6range.ipv6_end_prefix"></span>

<h3 id="field-ipv6-end-prefix"><code>ipv6_end_prefix</code></h3>

<p>The <a href="/reference/glossary/#glossary-ipv6addr">IPv6 Address</a> end prefix of the DHCP IPv6 range.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required if address_type is PREFIX/BOTH.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### ipv6_end_prefix examples

<div class="field-examples" data-field-example="field-ipv6-end-prefix">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/ipv6range?ipv6_end_prefix=%3Cipv6_end_prefix%3E
```

Request body example:

```json
{
  "ipv6_end_prefix": "2001:db8::10"
}
```

Response field example:

```json
{
  "_ref": "ipv6range/<object-reference>",
  "ipv6_end_prefix": "2001:db8::10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-prefix-bits">
<span id="ipv6-prefix-bits"></span><span id="ipv6range-ipv6-prefix-bits"></span><span id="ipv6range.ipv6_prefix_bits"></span>

<h3 id="field-ipv6-prefix-bits"><code>ipv6_prefix_bits</code></h3>

<p>Prefix bits of the DHCP IPv6 range.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required if address_type is PREFIX/BOTH.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### ipv6_prefix_bits examples

<div class="field-examples" data-field-example="field-ipv6-prefix-bits">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/ipv6range?ipv6_prefix_bits=%3Cipv6_prefix_bits%3E
```

Request body example:

```json
{
  "ipv6_prefix_bits": 10
}
```

Response field example:

```json
{
  "_ref": "ipv6range/<object-reference>",
  "ipv6_prefix_bits": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-start-prefix">
<span id="ipv6-start-prefix"></span><span id="ipv6range-ipv6-start-prefix"></span><span id="ipv6range.ipv6_start_prefix"></span>

<h3 id="field-ipv6-start-prefix"><code>ipv6_start_prefix</code></h3>

<p>The <a href="/reference/glossary/#glossary-ipv6addr">IPv6 Address</a> starting prefix of the DHCP IPv6 range.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required if address_type is PREFIX/BOTH.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### ipv6_start_prefix examples

<div class="field-examples" data-field-example="field-ipv6-start-prefix">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/ipv6range?ipv6_start_prefix=%3Cipv6_start_prefix%3E
```

Request body example:

```json
{
  "ipv6_start_prefix": "2001:db8::10"
}
```

Response field example:

```json
{
  "_ref": "ipv6range/<object-reference>",
  "ipv6_start_prefix": "2001:db8::10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-logic-filter-rules">
<span id="logic-filter-rules"></span><span id="ipv6range-logic-filter-rules"></span><span id="ipv6range.logic_filter_rules"></span>

<h3 id="field-logic-filter-rules"><code>logic_filter_rules</code></h3>

<p>This field contains the logic filters to be applied to this IPv6 range.
This list corresponds to the match rules that are written to the DHCPv6
configuration file.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-logicfilterrule">Logic Filter rule</a> struct array. |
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

<div class="field-notes"><strong>Additional notes:</strong>

<p>logic_filter_rules is associated with the field <a href="/reference/objects/ipv6range/#ipv6range-use-logic-filter-rules">use_logic_filter_rules</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### logic_filter_rules examples

<div class="field-examples" data-field-example="field-logic-filter-rules">

Request body example:

```json
{
  "logic_filter_rules": ["<logic_filter_rules>"]
}
```

Response field example:

```json
{
  "_ref": "ipv6range/<object-reference>",
  "logic_filter_rules": ["<logic_filter_rules>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-member">
<span id="member"></span><span id="ipv6range-member"></span><span id="ipv6range.member"></span>

<h3 id="field-member"><code>member</code></h3>

<p>The member that will provide service for this range.</p>
<p><a href="/reference/objects/ipv6range/#ipv6range-server-association-type">server_association_type</a> needs to be set to ‘MEMBER’ if you want
the server specified here to serve the range.
For searching by this field you should use a HTTP method that
contains a body (POST or PUT) with :ref:
<cite>Dhcp Member structure&lt;struct:dhcpmember&gt;</cite>
and the request should have option _method=GET.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-dhcpmember">Grid member serving DHCP</a> struct. |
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



#### member examples

<div class="field-examples" data-field-example="field-member">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/ipv6range?member=%3Cmember%3E
```

Request body example:

```json
{
  "member": {"value":"<member>"}
}
```

Response field example:

```json
{
  "_ref": "ipv6range/<object-reference>",
  "member": {"value":"<member>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="ipv6range-name"></span><span id="ipv6range.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>This field contains the name of the Microsoft scope.</p>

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
</ul></div>



#### name examples

<div class="field-examples" data-field-example="field-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/ipv6range?name=%3Cname%3E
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
  "_ref": "ipv6range/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-network">
<span id="network"></span><span id="ipv6range-network"></span><span id="ipv6range.network"></span>

<h3 id="field-network"><code>network</code></h3>

<p>The network this range belongs to,
in <a href="/reference/glossary/#glossary-ipv6addr">IPv6 Address</a>/<a href="/reference/glossary/#glossary-cidr">CIDR</a> format.</p>

| Attribute | Value |
|---|---|
| Type | String. |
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

<p>The network is part of the base object.</p></div>

#### network examples

<div class="field-examples" data-field-example="field-network">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/ipv6range?network=%3Cnetwork%3E
```

Request body example:

```json
{
  "network": "192.0.2.0/24"
}
```

Response field example:

```json
{
  "_ref": "ipv6range/<object-reference>",
  "network": "192.0.2.0/24"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-network-view">
<span id="network-view"></span><span id="ipv6range-network-view"></span><span id="ipv6range.network_view"></span>

<h3 id="field-network-view"><code>network_view</code></h3>

<p>The name of the network view in which this range resides.</p>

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
GET https://<host>/wapi/v2.13.7/ipv6range?network_view=%3Cnetwork_view%3E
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
  "_ref": "ipv6range/<object-reference>",
  "network_view": "<network_view>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-option-filter-rules">
<span id="option-filter-rules"></span><span id="ipv6range-option-filter-rules"></span><span id="ipv6range.option_filter_rules"></span>

<h3 id="field-option-filter-rules"><code>option_filter_rules</code></h3>

<p>This field contains the Option filters to be applied to this IPv6 range.
The appliance uses the matching rules of these filters to select the
address range from which it assigns a lease.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-filterrule">Filter rule</a> struct array. |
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



#### option_filter_rules examples

<div class="field-examples" data-field-example="field-option-filter-rules">

Request body example:

```json
{
  "option_filter_rules": ["<option_filter_rules>"]
}
```

Response field example:

```json
{
  "_ref": "ipv6range/<object-reference>",
  "option_filter_rules": ["<option_filter_rules>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-port-control-blackout-setting">
<span id="port-control-blackout-setting"></span><span id="ipv6range-port-control-blackout-setting"></span><span id="ipv6range.port_control_blackout_setting"></span>

<h3 id="field-port-control-blackout-setting"><code>port_control_blackout_setting</code></h3>

<p>The port control blackout setting for this range.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-properties-blackoutsetting">Blackout Setting</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>{&#39;enable_blackout&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>port_control_blackout_setting is associated with the field <a href="/reference/objects/ipv6range/#ipv6range-use-blackout-setting">use_blackout_setting</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### port_control_blackout_setting examples

<div class="field-examples" data-field-example="field-port-control-blackout-setting">

Request body example:

```json
{
  "port_control_blackout_setting": {"value":"<port_control_blackout_setting>"}
}
```

Response field example:

```json
{
  "_ref": "ipv6range/<object-reference>",
  "port_control_blackout_setting": {"value":"<port_control_blackout_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-recycle-leases">
<span id="recycle-leases"></span><span id="ipv6range-recycle-leases"></span><span id="ipv6range.recycle_leases"></span>

<h3 id="field-recycle-leases"><code>recycle_leases</code></h3>

<p>If the field is set to True, the leases are kept in the Recycle
Bin until one week after expiration. Otherwise, the leases are
permanently deleted.</p>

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

<p>recycle_leases is associated with the field <a href="/reference/objects/ipv6range/#ipv6range-use-recycle-leases">use_recycle_leases</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "ipv6range/<object-reference>",
  "recycle_leases": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-restart-if-needed">
<span id="restart-if-needed"></span><span id="ipv6range-restart-if-needed"></span><span id="ipv6range.restart_if_needed"></span>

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

<section class="field-detail" aria-labelledby="field-same-port-control-discovery-blackout">
<span id="same-port-control-discovery-blackout"></span><span id="ipv6range-same-port-control-discovery-blackout"></span><span id="ipv6range.same_port_control_discovery_blackout"></span>

<h3 id="field-same-port-control-discovery-blackout"><code>same_port_control_discovery_blackout</code></h3>

<p>If the field is set to True, the discovery blackout setting will be
used for port control blackout setting.</p>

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

<p>same_port_control_discovery_blackout is associated with the field <a href="/reference/objects/ipv6range/#ipv6range-use-blackout-setting">use_blackout_setting</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### same_port_control_discovery_blackout examples

<div class="field-examples" data-field-example="field-same-port-control-discovery-blackout">

Request body example:

```json
{
  "same_port_control_discovery_blackout": true
}
```

Response field example:

```json
{
  "_ref": "ipv6range/<object-reference>",
  "same_port_control_discovery_blackout": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-server-association-type">
<span id="server-association-type"></span><span id="ipv6range-server-association-type"></span><span id="ipv6range.server_association_type"></span>

<h3 id="field-server-association-type"><code>server_association_type</code></h3>

<p>The type of server that is going to serve the range. Valid values are:</p>
<blockquote><ul>
<li><p>MEMBER</p></li>
<li><p>NONE</p></li>
</ul>
</blockquote>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | NONE |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>NONE</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### server_association_type examples

<div class="field-examples" data-field-example="field-server-association-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/ipv6range?server_association_type=%3Cserver_association_type%3E
```

Request body example:

```json
{
  "server_association_type": "<server_association_type>"
}
```

Response field example:

```json
{
  "_ref": "ipv6range/<object-reference>",
  "server_association_type": "<server_association_type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-start-addr">
<span id="start-addr"></span><span id="ipv6range-start-addr"></span><span id="ipv6range.start_addr"></span>

<h3 id="field-start-addr"><code>start_addr</code></h3>

<p>The <a href="/reference/glossary/#glossary-ipv6addr">IPv6 Address</a> starting address of the DHCP IPv6 range.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required if address_type is ADDRESS/BOTH.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The start_addr is part of the base object.</p></div>

#### start_addr examples

<div class="field-examples" data-field-example="field-start-addr">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/ipv6range?start_addr=%3Cstart_addr%3E
```

Request body example:

```json
{
  "start_addr": "192.0.2.10"
}
```

Response field example:

```json
{
  "_ref": "ipv6range/<object-reference>",
  "start_addr": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-subscribe-settings">
<span id="subscribe-settings"></span><span id="ipv6range-subscribe-settings"></span><span id="ipv6range.subscribe_settings"></span>

<h3 id="field-subscribe-settings"><code>subscribe_settings</code></h3>

<p>The DHCP IPv6 Range Cisco ISE subscribe settings.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-ciscoise-subscribesetting">Cisco ISE subscribe settings struct</a> struct. |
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

<p>subscribe_settings is associated with the field <a href="/reference/objects/ipv6range/#ipv6range-use-subscribe-settings">use_subscribe_settings</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### subscribe_settings examples

<div class="field-examples" data-field-example="field-subscribe-settings">

Request body example:

```json
{
  "subscribe_settings": {"value":"<subscribe_settings>"}
}
```

Response field example:

```json
{
  "_ref": "ipv6range/<object-reference>",
  "subscribe_settings": {"value":"<subscribe_settings>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-template">
<span id="template"></span><span id="ipv6range-template"></span><span id="ipv6range.template"></span>

<h3 id="field-template"><code>template</code></h3>

<p>If set on creation, the range will be created according to the
values specified in the named template.</p>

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

<section class="field-detail" aria-labelledby="field-use-blackout-setting">
<span id="use-blackout-setting"></span><span id="ipv6range-use-blackout-setting"></span><span id="ipv6range.use_blackout_setting"></span>

<h3 id="field-use-blackout-setting"><code>use_blackout_setting</code></h3>

<p>Use flag for: discovery_blackout_setting
, port_control_blackout_setting, same_port_control_discovery_blackout</p>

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



#### use_blackout_setting examples

<div class="field-examples" data-field-example="field-use-blackout-setting">

Request body example:

```json
{
  "use_blackout_setting": true
}
```

Response field example:

```json
{
  "_ref": "ipv6range/<object-reference>",
  "use_blackout_setting": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-discovery-basic-polling-settings">
<span id="use-discovery-basic-polling-settings"></span><span id="ipv6range-use-discovery-basic-polling-settings"></span><span id="ipv6range.use_discovery_basic_polling_settings"></span>

<h3 id="field-use-discovery-basic-polling-settings"><code>use_discovery_basic_polling_settings</code></h3>

<p>Use flag for: discovery_basic_poll_settings</p>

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



#### use_discovery_basic_polling_settings examples

<div class="field-examples" data-field-example="field-use-discovery-basic-polling-settings">

Request body example:

```json
{
  "use_discovery_basic_polling_settings": true
}
```

Response field example:

```json
{
  "_ref": "ipv6range/<object-reference>",
  "use_discovery_basic_polling_settings": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-enable-discovery">
<span id="use-enable-discovery"></span><span id="ipv6range-use-enable-discovery"></span><span id="ipv6range.use_enable_discovery"></span>

<h3 id="field-use-enable-discovery"><code>use_enable_discovery</code></h3>

<p>Use flag for: discovery_member
, enable_discovery</p>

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



#### use_enable_discovery examples

<div class="field-examples" data-field-example="field-use-enable-discovery">

Request body example:

```json
{
  "use_enable_discovery": true
}
```

Response field example:

```json
{
  "_ref": "ipv6range/<object-reference>",
  "use_enable_discovery": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-logic-filter-rules">
<span id="use-logic-filter-rules"></span><span id="ipv6range-use-logic-filter-rules"></span><span id="ipv6range.use_logic_filter_rules"></span>

<h3 id="field-use-logic-filter-rules"><code>use_logic_filter_rules</code></h3>

<p>Use flag for: logic_filter_rules</p>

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



#### use_logic_filter_rules examples

<div class="field-examples" data-field-example="field-use-logic-filter-rules">

Request body example:

```json
{
  "use_logic_filter_rules": true
}
```

Response field example:

```json
{
  "_ref": "ipv6range/<object-reference>",
  "use_logic_filter_rules": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-recycle-leases">
<span id="use-recycle-leases"></span><span id="ipv6range-use-recycle-leases"></span><span id="ipv6range.use_recycle_leases"></span>

<h3 id="field-use-recycle-leases"><code>use_recycle_leases</code></h3>

<p>Use flag for: recycle_leases</p>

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
  "_ref": "ipv6range/<object-reference>",
  "use_recycle_leases": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-subscribe-settings">
<span id="use-subscribe-settings"></span><span id="ipv6range-use-subscribe-settings"></span><span id="ipv6range.use_subscribe_settings"></span>

<h3 id="field-use-subscribe-settings"><code>use_subscribe_settings</code></h3>

<p>Use flag for: subscribe_settings</p>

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



#### use_subscribe_settings examples

<div class="field-examples" data-field-example="field-use-subscribe-settings">

Request body example:

```json
{
  "use_subscribe_settings": true
}
```

Response field example:

```json
{
  "_ref": "ipv6range/<object-reference>",
  "use_subscribe_settings": true
}
```

</div>

</section>

<div class="callout info"><strong>Function calls:</strong> Call object functions with <code>POST</code> and the method-specific <code>_function</code> option. Supply documented input fields either as query arguments or in the request body, but not both. See the <a href="/getting-started/methods/#function-calls">function-call method guide</a> for the general request pattern; the function sections below remain the authoritative source for object-specific inputs, outputs, and restrictions.</div>

<section id="function-calls">
<h2>Function Calls</h2>
<section id="next-available-ip">
<a id="ipv6range-next-available-ip"></a><h3>next_available_ip</h3>
<p>This function retrieves the next available IP in the range.</p>
<p>This function supports multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>exclude</strong> ( String array. )
A list of IP addresses to exclude.</p>
<p><strong>num</strong> ( Unsigned integer. )
The number of IP addresses you are requesting.</p>
<p><strong>Output fields</strong></p>
<p><strong>ips</strong> ( String array. )
The requested IP addresses.</p>
</section>
</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-346-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-346-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-346-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-346-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-346-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-346-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-346-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-346-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-346-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-346-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-346-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-346-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-346-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-346-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/ipv6range?_return_fields=comment%2Cend_addr%2Cnetwork%2Cnetwork_view&_max_results=25"
```

</div>
<div id="tabs-346-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-346-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/ipv6range?_return_fields=comment%2Cend_addr%2Cnetwork%2Cnetwork_view&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-346-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-346-python-tab" data-language="python">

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
    "ipv6range",
    params={"_return_fields": "comment,end_addr,network,network_view", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-346-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-346-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/ipv6range?_return_fields=comment%2Cend_addr%2Cnetwork%2Cnetwork_view&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-346-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-346-go-tab" data-language="go">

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

    object := newWAPIObject("ipv6range", []string{"comment", "end_addr", "network", "network_view"}, nil)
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
<div id="tabs-346-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-346-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/ipv6range", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "comment,end_addr,network,network_view"), ("_max_results", "25")])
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
https://GRID_HOST/wapi/v2.13.7/ipv6range?comment%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

### Create example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-347-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-347-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-347-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-347-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-347-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-347-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-347-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-347-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-347-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-347-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-347-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-347-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-347-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-347-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "end_addr": "<end_addr>",   "ipv6_end_prefix": "<ipv6_end_prefix>",   "ipv6_prefix_bits": "<ipv6_prefix_bits>",   "ipv6_start_prefix": "<ipv6_start_prefix>",   "network": "<network>",   "start_addr": "<start_addr>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/ipv6range"
```

</div>
<div id="tabs-347-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-347-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "end_addr": "<end_addr>",   "ipv6_end_prefix": "<ipv6_end_prefix>",   "ipv6_prefix_bits": "<ipv6_prefix_bits>",   "ipv6_start_prefix": "<ipv6_start_prefix>",   "network": "<network>",   "start_addr": "<start_addr>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/ipv6range"
```

</div>
<div id="tabs-347-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-347-python-tab" data-language="python">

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
  "end_addr": "<end_addr>",
  "ipv6_end_prefix": "<ipv6_end_prefix>",
  "ipv6_prefix_bits": "<ipv6_prefix_bits>",
  "ipv6_start_prefix": "<ipv6_start_prefix>",
  "network": "<network>",
  "start_addr": "<start_addr>"
}

# Create operations target the object collection endpoint.
response = wapi.post("ipv6range", json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-347-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-347-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "end_addr": "<end_addr>",
  "ipv6_end_prefix": "<ipv6_end_prefix>",
  "ipv6_prefix_bits": "<ipv6_prefix_bits>",
  "ipv6_start_prefix": "<ipv6_start_prefix>",
  "network": "<network>",
  "start_addr": "<start_addr>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/ipv6range"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-347-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-347-go-tab" data-language="go">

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
  "end_addr": "<end_addr>",
  "ipv6_end_prefix": "<ipv6_end_prefix>",
  "ipv6_prefix_bits": "<ipv6_prefix_bits>",
  "ipv6_start_prefix": "<ipv6_start_prefix>",
  "network": "<network>",
  "start_addr": "<start_addr>"
}`
    payload := map[string]interface{}{}
    if err := json.Unmarshal([]byte(payloadJSON), &payload); err != nil {
        panic(err)
    }

    object := newWAPIObject("ipv6range", nil, payload)
    ref, err := conn.CreateObject(object)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-347-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-347-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/ipv6range", host);
    let payload: Value = serde_json::from_str(r#"{
  "end_addr": "<end_addr>",
  "ipv6_end_prefix": "<ipv6_end_prefix>",
  "ipv6_prefix_bits": "<ipv6_prefix_bits>",
  "ipv6_start_prefix": "<ipv6_start_prefix>",
  "network": "<network>",
  "start_addr": "<start_addr>"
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
<button id="tabs-348-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-348-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-348-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-348-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-348-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-348-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-348-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-348-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-348-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-348-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-348-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-348-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-348-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-348-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "address_type": "192.0.2.10",   "cloud_info": {"value":"<cloud_info>"} }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-348-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-348-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "address_type": "192.0.2.10",   "cloud_info": {"value":"<cloud_info>"} }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-348-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-348-python-tab" data-language="python">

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
  "cloud_info": {"value":"<cloud_info>"}
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-348-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-348-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "address_type": "192.0.2.10",
  "cloud_info": {"value":"<cloud_info>"}
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-348-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-348-go-tab" data-language="go">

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
  "cloud_info": {"value":"<cloud_info>"}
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
<div id="tabs-348-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-348-rust-tab" data-language="rust">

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
  "cloud_info": {"value":"<cloud_info>"}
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
<button id="tabs-349-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-349-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-349-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-349-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-349-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-349-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-349-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-349-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-349-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-349-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-349-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-349-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-349-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-349-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-349-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-349-bash-tab" data-language="bash">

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
<div id="tabs-349-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-349-python-tab" data-language="python">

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
<div id="tabs-349-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-349-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-349-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-349-go-tab" data-language="go">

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
<div id="tabs-349-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-349-rust-tab" data-language="rust">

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
    "_ref": "ipv6range/<object-reference>",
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
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>cloud_info</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>disable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>discover_now_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>discovery_basic_poll_settings</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>discovery_blackout_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>discovery_member</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_discovery</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_immediate_discovery</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>end_addr</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-odd"><td><p>endpoint_sources</p></td>
<td><p>[obj]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>exclude</p></td>
<td><p>[struct]</p></td>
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
<tr class="row-even"><td><p>ipv6_end_prefix</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_prefix_bits</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_start_prefix</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-odd"><td><p>logic_filter_rules</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>member</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>network</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-odd"><td><p>network_view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>option_filter_rules</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>port_control_blackout_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>recycle_leases</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>restart_if_needed</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>same_port_control_discovery_blackout</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>server_association_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>start_addr</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-odd"><td><p>subscribe_settings</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>template</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_blackout_setting</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_discovery_basic_polling_settings</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_enable_discovery</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_logic_filter_rules</p></td>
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
<tr class="row-even"><td><p>use_subscribe_settings</p></td>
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
