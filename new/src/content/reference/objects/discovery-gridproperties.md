---
layout: "layouts/object.njk"
title: "discovery:gridproperties : The Grid discovery properties object."
objectName: "discovery:gridproperties"
objectTitle: "The Grid discovery properties object"
description: "The object provides information about the Grid discovery properties."
sourcePath: "objects/discovery.gridproperties.html"
permalink: "/reference/objects/discovery-gridproperties/index.html"
---

<span id="module-discovery:gridproperties"></span><span id="discovery-gridproperties-the-grid-discovery-properties-object"></span>

## Object reference

<p>References to discovery:gridproperties are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the discovery:gridproperties object reference has the
following components:</p>
<blockquote><ul>
<li><p>The grid name.</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>discovery:gridproperties/
ZGlzY292ZXJ5LmNsdXN0ZXJfZGlzY292ZXJ5X3Byb3BlcnRpZXMkMA:Infoblox</p>
</dd>
</dl>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/discovery:gridproperties` | Collection query. Returns matching objects; request body is not used. |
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
<li><p>Global search (searches via <a href="#legacy-link">the search object</a>)</p></li>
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
| [`advanced_polling_settings`](#field-advanced-polling-settings) | A <a href="/reference/structs/#struct-discovery-advancedpollsetting">The advanced polling settings structure</a> struct. | Optional/conditional | Yes | Yes | No |
| [`advanced_sdn_polling_settings`](#field-advanced-sdn-polling-settings) | A <a href="/reference/structs/#struct-discovery-advancedsdnpollsettings">The advanced SDN polling settings structure</a> struct. | Optional/conditional | Yes | Yes | No |
| [`advisor_settings`](#field-advisor-settings) | An <a href="/reference/structs/#struct-discovery-advisorsetting">Advisor Settings structure</a> struct. | Optional/conditional | Yes | Yes | No |
| [`auto_conversion_settings`](#field-auto-conversion-settings) | A <a href="/reference/structs/#struct-discovery-autoconversionsetting">This struct contains settings for automatic conversion</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`basic_polling_settings`](#field-basic-polling-settings) | A <a href="/reference/structs/#struct-discovery-basicpollsettings">Basic Poll Settings</a> struct. | Optional/conditional | Yes | Yes | No |
| [`basic_sdn_polling_settings`](#field-basic-sdn-polling-settings) | A <a href="/reference/structs/#struct-discovery-basicsdnpollsettings">Basic SDN Poll Settings</a> struct. | Optional/conditional | Yes | Yes | No |
| [`cli_credentials`](#field-cli-credentials) | A <a href="/reference/structs/#struct-discovery-clicredential">CLI credential</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`device_hints`](#field-device-hints) | A <a href="/reference/structs/#struct-discovery-devicehint">This struct contains Device Hint</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`discovery_blackout_setting`](#field-discovery-blackout-setting) | A <a href="/reference/structs/#struct-properties-blackoutsetting">Blackout Setting</a> struct. | Optional/conditional | Yes | Yes | No |
| [`dns_lookup_option`](#field-dns-lookup-option) | String. Valid values are: ALL INFRAONLY OFF | Optional/conditional | Yes | Yes | No |
| [`dns_lookup_throttle`](#field-dns-lookup-throttle) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`enable_advisor`](#field-enable-advisor) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_auto_conversion`](#field-enable-auto-conversion) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_auto_updates`](#field-enable-auto-updates) | Bool. | Optional/conditional | Yes | Yes | No |
| [`grid_name`](#field-grid-name) | String. | Optional/conditional | Yes | No | No |
| [`ignore_conflict_duration`](#field-ignore-conflict-duration) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`port_control_blackout_setting`](#field-port-control-blackout-setting) | A <a href="/reference/structs/#struct-properties-blackoutsetting">Blackout Setting</a> struct. | Optional/conditional | Yes | Yes | No |
| [`ports`](#field-ports) | A <a href="/reference/structs/#struct-discovery-port">The discovery port structure</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`same_port_control_discovery_blackout`](#field-same-port-control-discovery-blackout) | Bool. | Optional/conditional | Yes | Yes | No |
| [`snmpv1v2_credentials`](#field-snmpv1v2-credentials) | A <a href="/reference/structs/#struct-discovery-snmpcredential">SNMP Credential</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`snmpv3_credentials`](#field-snmpv3-credentials) | A <a href="/reference/structs/#struct-discovery-snmp3credential">SNMP v3 Credential</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`unmanaged_ips_limit`](#field-unmanaged-ips-limit) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`unmanaged_ips_timeout`](#field-unmanaged-ips-timeout) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`vrf_mapping_policy`](#field-vrf-mapping-policy) | String. Valid values are: NONE RULE_AND_INTERNAL_BASED RULE_BASED | Optional/conditional | Yes | Yes | No |
| [`vrf_mapping_rules`](#field-vrf-mapping-rules) | A <a href="/reference/structs/#struct-discovery-vrfmappingrule">This struct contains VRF Mapping Rule</a> struct array. | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-advanced-polling-settings">
<span id="advanced-polling-settings"></span><span id="discovery-gridproperties-advanced-polling-settings"></span><span id="discovery:gridproperties.advanced_polling_settings"></span>

<h3 id="field-advanced-polling-settings"><code>advanced_polling_settings</code></h3>

<p>Discovery advanced polling settings.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-discovery-advancedpollsetting">The advanced polling settings structure</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;arp_aggregate_limit&#39;: 30,
&#39;arp_cache_refresh_interval&#39;: 300,
&#39;dhcp_router_as_seed&#39;: True,
&#39;disable_discovery_outside_ipam&#39;: False,
&#39;enable_purge_expired_endhost_data&#39;: True,
&#39;ping_retries&#39;: 2,
&#39;ping_sweep_interval&#39;: 86400,
&#39;ping_timeout&#39;: 1000,
&#39;polling_authenticate_snmpv2c_or_later_only&#39;: True,
&#39;purge_expired_device_data&#39;: 7,
&#39;purge_expired_endhost_data&#39;: 86400,
&#39;route_limit&#39;: 3000,
&#39;syslog_ipam_events&#39;: False,
&#39;syslog_network_events&#39;: True,
&#39;tcp_scan_technique&#39;: &#39;SYN&#39;}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### advanced_polling_settings examples

<div class="field-examples" data-field-example="field-advanced-polling-settings">

Request body example:

```json
{
  "advanced_polling_settings": {"value":"<advanced_polling_settings>"}
}
```

Response field example:

```json
{
  "_ref": "discovery:gridproperties/<object-reference>",
  "advanced_polling_settings": {"value":"<advanced_polling_settings>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-advanced-sdn-polling-settings">
<span id="advanced-sdn-polling-settings"></span><span id="discovery-gridproperties-advanced-sdn-polling-settings"></span><span id="discovery:gridproperties.advanced_sdn_polling_settings"></span>

<h3 id="field-advanced-sdn-polling-settings"><code>advanced_sdn_polling_settings</code></h3>

<p>Discovery advanced polling settings.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-discovery-advancedsdnpollsettings">The advanced SDN polling settings structure</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;disable_sdn_discovery_outside_ipam&#39;: False,
&#39;networks_mapping_policy&#39;: &#39;DISABLED&#39;}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### advanced_sdn_polling_settings examples

<div class="field-examples" data-field-example="field-advanced-sdn-polling-settings">

Request body example:

```json
{
  "advanced_sdn_polling_settings": {"value":"<advanced_sdn_polling_settings>"}
}
```

Response field example:

```json
{
  "_ref": "discovery:gridproperties/<object-reference>",
  "advanced_sdn_polling_settings": {"value":"<advanced_sdn_polling_settings>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-advisor-settings">
<span id="advisor-settings"></span><span id="discovery-gridproperties-advisor-settings"></span><span id="discovery:gridproperties.advisor_settings"></span>

<h3 id="field-advisor-settings"><code>advisor_settings</code></h3>

<p>Advisor settings.</p>

| Attribute | Value |
|---|---|
| Type | An <a href="/reference/structs/#struct-discovery-advisorsetting">Advisor Settings structure</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;auth_type&#39;: &#39;TOKEN&#39;,
&#39;enable_proxy&#39;: False,
&#39;execution_hour&#39;: 3,
&#39;execution_interval&#39;: 86400,
&#39;min_severity&#39;: &#39;8.0&#39;,
&#39;use_proxy_username_passwd&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### advisor_settings examples

<div class="field-examples" data-field-example="field-advisor-settings">

Request body example:

```json
{
  "advisor_settings": {"value":"<advisor_settings>"}
}
```

Response field example:

```json
{
  "_ref": "discovery:gridproperties/<object-reference>",
  "advisor_settings": {"value":"<advisor_settings>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-auto-conversion-settings">
<span id="auto-conversion-settings"></span><span id="discovery-gridproperties-auto-conversion-settings"></span><span id="discovery:gridproperties.auto_conversion_settings"></span>

<h3 id="field-auto-conversion-settings"><code>auto_conversion_settings</code></h3>

<p>Automatic conversion settings.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-discovery-autoconversionsetting">This struct contains settings for automatic conversion</a> struct array. |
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



#### auto_conversion_settings examples

<div class="field-examples" data-field-example="field-auto-conversion-settings">

Request body example:

```json
{
  "auto_conversion_settings": ["<auto_conversion_settings>"]
}
```

Response field example:

```json
{
  "_ref": "discovery:gridproperties/<object-reference>",
  "auto_conversion_settings": ["<auto_conversion_settings>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-basic-polling-settings">
<span id="basic-polling-settings"></span><span id="discovery-gridproperties-basic-polling-settings"></span><span id="discovery:gridproperties.basic_polling_settings"></span>

<h3 id="field-basic-polling-settings"><code>basic_polling_settings</code></h3>

<p>Discovery basic polling settings.</p>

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



#### basic_polling_settings examples

<div class="field-examples" data-field-example="field-basic-polling-settings">

Request body example:

```json
{
  "basic_polling_settings": {"value":"<basic_polling_settings>"}
}
```

Response field example:

```json
{
  "_ref": "discovery:gridproperties/<object-reference>",
  "basic_polling_settings": {"value":"<basic_polling_settings>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-basic-sdn-polling-settings">
<span id="basic-sdn-polling-settings"></span><span id="discovery-gridproperties-basic-sdn-polling-settings"></span><span id="discovery:gridproperties.basic_sdn_polling_settings"></span>

<h3 id="field-basic-sdn-polling-settings"><code>basic_sdn_polling_settings</code></h3>

<p>Discovery basic polling settings.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-discovery-basicsdnpollsettings">Basic SDN Poll Settings</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;end_host_polling&#39;: &#39;PERIODIC&#39;,
&#39;end_host_polling_interval&#39;: 3600,
&#39;sdn_discovery&#39;: True}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### basic_sdn_polling_settings examples

<div class="field-examples" data-field-example="field-basic-sdn-polling-settings">

Request body example:

```json
{
  "basic_sdn_polling_settings": {"value":"<basic_sdn_polling_settings>"}
}
```

Response field example:

```json
{
  "_ref": "discovery:gridproperties/<object-reference>",
  "basic_sdn_polling_settings": {"value":"<basic_sdn_polling_settings>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cli-credentials">
<span id="cli-credentials"></span><span id="discovery-gridproperties-cli-credentials"></span><span id="discovery:gridproperties.cli_credentials"></span>

<h3 id="field-cli-credentials"><code>cli_credentials</code></h3>

<p>Discovery CLI credentials.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-discovery-clicredential">CLI credential</a> struct array. |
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
  "_ref": "discovery:gridproperties/<object-reference>",
  "cli_credentials": ["<cli_credentials>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-device-hints">
<span id="device-hints"></span><span id="discovery-gridproperties-device-hints"></span><span id="discovery:gridproperties.device_hints"></span>

<h3 id="field-device-hints"><code>device_hints</code></h3>

<p>Device Hints.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-discovery-devicehint">This struct contains Device Hint</a> struct array. |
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



#### device_hints examples

<div class="field-examples" data-field-example="field-device-hints">

Request body example:

```json
{
  "device_hints": ["<device_hints>"]
}
```

Response field example:

```json
{
  "_ref": "discovery:gridproperties/<object-reference>",
  "device_hints": ["<device_hints>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovery-blackout-setting">
<span id="discovery-blackout-setting"></span><span id="discovery-gridproperties-discovery-blackout-setting"></span><span id="discovery:gridproperties.discovery_blackout_setting"></span>

<h3 id="field-discovery-blackout-setting"><code>discovery_blackout_setting</code></h3>

<p>Discovery blackout setting.</p>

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
  "_ref": "discovery:gridproperties/<object-reference>",
  "discovery_blackout_setting": {"value":"<discovery_blackout_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-lookup-option">
<span id="dns-lookup-option"></span><span id="discovery-gridproperties-dns-lookup-option"></span><span id="discovery:gridproperties.dns_lookup_option"></span>

<h3 id="field-dns-lookup-option"><code>dns_lookup_option</code></h3>

<p>The type of the devices the DNS processor operates on.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: ALL INFRAONLY OFF |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | INFRAONLY |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>INFRAONLY</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### dns_lookup_option examples

<div class="field-examples" data-field-example="field-dns-lookup-option">

Request body example:

```json
{
  "dns_lookup_option": "<dns_lookup_option>"
}
```

Response field example:

```json
{
  "_ref": "discovery:gridproperties/<object-reference>",
  "dns_lookup_option": "<dns_lookup_option>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-lookup-throttle">
<span id="dns-lookup-throttle"></span><span id="discovery-gridproperties-dns-lookup-throttle"></span><span id="discovery:gridproperties.dns_lookup_throttle"></span>

<h3 id="field-dns-lookup-throttle"><code>dns_lookup_throttle</code></h3>

<p>The percentage of available capacity the DNS processor operates at.</p>
<p>Valid values are unsigned integer between 1 and 100, inclusive.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 100 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>100</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### dns_lookup_throttle examples

<div class="field-examples" data-field-example="field-dns-lookup-throttle">

Request body example:

```json
{
  "dns_lookup_throttle": 10
}
```

Response field example:

```json
{
  "_ref": "discovery:gridproperties/<object-reference>",
  "dns_lookup_throttle": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-advisor">
<span id="enable-advisor"></span><span id="discovery-gridproperties-enable-advisor"></span><span id="discovery:gridproperties.enable_advisor"></span>

<h3 id="field-enable-advisor"><code>enable_advisor</code></h3>

<p>Advisor application enabled/disabled.</p>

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



#### enable_advisor examples

<div class="field-examples" data-field-example="field-enable-advisor">

Request body example:

```json
{
  "enable_advisor": true
}
```

Response field example:

```json
{
  "_ref": "discovery:gridproperties/<object-reference>",
  "enable_advisor": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-auto-conversion">
<span id="enable-auto-conversion"></span><span id="discovery-gridproperties-enable-auto-conversion"></span><span id="discovery:gridproperties.enable_auto_conversion"></span>

<h3 id="field-enable-auto-conversion"><code>enable_auto_conversion</code></h3>

<p>The flag that enables automatic conversion of discovered data.</p>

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



#### enable_auto_conversion examples

<div class="field-examples" data-field-example="field-enable-auto-conversion">

Request body example:

```json
{
  "enable_auto_conversion": true
}
```

Response field example:

```json
{
  "_ref": "discovery:gridproperties/<object-reference>",
  "enable_auto_conversion": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-auto-updates">
<span id="enable-auto-updates"></span><span id="discovery-gridproperties-enable-auto-updates"></span><span id="discovery:gridproperties.enable_auto_updates"></span>

<h3 id="field-enable-auto-updates"><code>enable_auto_updates</code></h3>

<p>The flag that enables updating discovered data for managed objects.</p>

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



#### enable_auto_updates examples

<div class="field-examples" data-field-example="field-enable-auto-updates">

Request body example:

```json
{
  "enable_auto_updates": true
}
```

Response field example:

```json
{
  "_ref": "discovery:gridproperties/<object-reference>",
  "enable_auto_updates": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-grid-name">
<span id="grid-name"></span><span id="discovery-gridproperties-grid-name"></span><span id="discovery:gridproperties.grid_name"></span>

<h3 id="field-grid-name"><code>grid_name</code></h3>

<p>The Grid name.</p>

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

<p>The grid_name is part of the base object.</p>
<p>The grid_name cannot be updated.</p>
<p>grid_name cannot be written.</p></div>

#### grid_name examples

<div class="field-examples" data-field-example="field-grid-name">

Response field example:

```json
{
  "_ref": "discovery:gridproperties/<object-reference>",
  "grid_name": "<grid_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ignore-conflict-duration">
<span id="ignore-conflict-duration"></span><span id="discovery-gridproperties-ignore-conflict-duration"></span><span id="discovery:gridproperties.ignore_conflict_duration"></span>

<h3 id="field-ignore-conflict-duration"><code>ignore_conflict_duration</code></h3>

<p>Determines the timeout to ignore the discovery conflict duration
(in seconds).</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 86400 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>86400</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ignore_conflict_duration examples

<div class="field-examples" data-field-example="field-ignore-conflict-duration">

Request body example:

```json
{
  "ignore_conflict_duration": 10
}
```

Response field example:

```json
{
  "_ref": "discovery:gridproperties/<object-reference>",
  "ignore_conflict_duration": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-port-control-blackout-setting">
<span id="port-control-blackout-setting"></span><span id="discovery-gridproperties-port-control-blackout-setting"></span><span id="discovery:gridproperties.port_control_blackout_setting"></span>

<h3 id="field-port-control-blackout-setting"><code>port_control_blackout_setting</code></h3>

<p>Port control blackout setting.</p>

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
  "_ref": "discovery:gridproperties/<object-reference>",
  "port_control_blackout_setting": {"value":"<port_control_blackout_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ports">
<span id="ports"></span><span id="discovery-gridproperties-ports"></span><span id="discovery:gridproperties.ports"></span>

<h3 id="field-ports"><code>ports</code></h3>

<p>Ports to scan.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-discovery-port">The discovery port structure</a> struct array. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  [ {&#39;comment&#39;: &#39;tcpmux&#39;, &#39;port&#39;: 1, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;echo&#39;, &#39;port&#39;: 7, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;discard&#39;, &#39;port&#39;: 9, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;systat&#39;, &#39;port&#39;: 11, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;daytime&#39;, &#39;port&#39;: 13, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;qotd&#39;, &#39;port&#39;: 17, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;chargen&#39;, &#39;port&#39;: 19, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;ftp-data&#39;, &#39;port&#39;: 20, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;ftp&#39;, &#39;port&#39;: 21, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;ssh&#39;, &#39;port&#39;: 22, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;telnet&#39;, &#39;port&#39;: 23, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;smtp&#39;, &#39;port&#39;: 25, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;time&#39;, &#39;port&#39;: 37, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;nameserver&#39;, &#39;port&#39;: 42, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;domain&#39;, &#39;port&#39;: 53, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;bootps&#39;, &#39;port&#39;: 67, &#39;type&#39;: &#39;UDP&#39;},
{&#39;comment&#39;: &#39;bootps&#39;, &#39;port&#39;: 67, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;bootpc&#39;, &#39;port&#39;: 68, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;tftp&#39;, &#39;port&#39;: 69, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;http&#39;, &#39;port&#39;: 80, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;kerberos&#39;, &#39;port&#39;: 88, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;linuxconf&#39;, &#39;port&#39;: 98, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;pop2&#39;, &#39;port&#39;: 109, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;pop3&#39;, &#39;port&#39;: 110, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;sunrpc&#39;, &#39;port&#39;: 111, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;sftp&#39;, &#39;port&#39;: 115, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;ntp&#39;, &#39;port&#39;: 123, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;netbios-ns&#39;, &#39;port&#39;: 137, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;netbios-dgm&#39;, &#39;port&#39;: 138, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;netbios-ssn&#39;, &#39;port&#39;: 139, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;imap&#39;, &#39;port&#39;: 143, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;snmp&#39;, &#39;port&#39;: 161, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;imap3&#39;, &#39;port&#39;: 220, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;bgmp&#39;, &#39;port&#39;: 264, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;https&#39;, &#39;port&#39;: 443, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;smpts&#39;, &#39;port&#39;: 465, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;printer&#39;, &#39;port&#39;: 515, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;socks&#39;, &#39;port&#39;: 1080, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;mysql&#39;, &#39;port&#39;: 3306, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;postgres&#39;, &#39;port&#39;: 5432, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;x11&#39;, &#39;port&#39;: 6000, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;ircd&#39;, &#39;port&#39;: 6667, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;webcache&#39;, &#39;port&#39;: 8080, &#39;type&#39;: &#39;TCP&#39;},
{&#39;comment&#39;: &#39;jetdirect&#39;, &#39;port&#39;: 9100, &#39;type&#39;: &#39;TCP&#39;}]
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ports examples

<div class="field-examples" data-field-example="field-ports">

Request body example:

```json
{
  "ports": ["<ports>"]
}
```

Response field example:

```json
{
  "_ref": "discovery:gridproperties/<object-reference>",
  "ports": ["<ports>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-same-port-control-discovery-blackout">
<span id="same-port-control-discovery-blackout"></span><span id="discovery-gridproperties-same-port-control-discovery-blackout"></span><span id="discovery:gridproperties.same_port_control_discovery_blackout"></span>

<h3 id="field-same-port-control-discovery-blackout"><code>same_port_control_discovery_blackout</code></h3>

<p>Determines if the same port control is used for discovery blackout.</p>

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
  "_ref": "discovery:gridproperties/<object-reference>",
  "same_port_control_discovery_blackout": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-snmpv1v2-credentials">
<span id="snmpv1v2-credentials"></span><span id="discovery-gridproperties-snmpv1v2-credentials"></span><span id="discovery:gridproperties.snmpv1v2_credentials"></span>

<h3 id="field-snmpv1v2-credentials"><code>snmpv1v2_credentials</code></h3>

<p>Discovery SNMP v1 and v2 credentials.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-discovery-snmpcredential">SNMP Credential</a> struct array. |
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



#### snmpv1v2_credentials examples

<div class="field-examples" data-field-example="field-snmpv1v2-credentials">

Request body example:

```json
{
  "snmpv1v2_credentials": ["<snmpv1v2_credentials>"]
}
```

Response field example:

```json
{
  "_ref": "discovery:gridproperties/<object-reference>",
  "snmpv1v2_credentials": ["<snmpv1v2_credentials>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-snmpv3-credentials">
<span id="snmpv3-credentials"></span><span id="discovery-gridproperties-snmpv3-credentials"></span><span id="discovery:gridproperties.snmpv3_credentials"></span>

<h3 id="field-snmpv3-credentials"><code>snmpv3_credentials</code></h3>

<p>Discovery SNMP v3 credentials.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-discovery-snmp3credential">SNMP v3 Credential</a> struct array. |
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



#### snmpv3_credentials examples

<div class="field-examples" data-field-example="field-snmpv3-credentials">

Request body example:

```json
{
  "snmpv3_credentials": ["<snmpv3_credentials>"]
}
```

Response field example:

```json
{
  "_ref": "discovery:gridproperties/<object-reference>",
  "snmpv3_credentials": ["<snmpv3_credentials>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-unmanaged-ips-limit">
<span id="unmanaged-ips-limit"></span><span id="discovery-gridproperties-unmanaged-ips-limit"></span><span id="discovery:gridproperties.unmanaged_ips_limit"></span>

<h3 id="field-unmanaged-ips-limit"><code>unmanaged_ips_limit</code></h3>

<p>Limit of discovered unmanaged IP address which determines how
frequently the user is notified about the new unmanaged IP address in
a particular network.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 20 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>20</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### unmanaged_ips_limit examples

<div class="field-examples" data-field-example="field-unmanaged-ips-limit">

Request body example:

```json
{
  "unmanaged_ips_limit": 10
}
```

Response field example:

```json
{
  "_ref": "discovery:gridproperties/<object-reference>",
  "unmanaged_ips_limit": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-unmanaged-ips-timeout">
<span id="unmanaged-ips-timeout"></span><span id="discovery-gridproperties-unmanaged-ips-timeout"></span><span id="discovery:gridproperties.unmanaged_ips_timeout"></span>

<h3 id="field-unmanaged-ips-timeout"><code>unmanaged_ips_timeout</code></h3>

<p>Determines the timeout between two notifications (in seconds) about
the new unmanaged IP address in a particular network. The value must
be between 60 seconds and the number of seconds remaining to Jan 2038.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 300 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>300</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### unmanaged_ips_timeout examples

<div class="field-examples" data-field-example="field-unmanaged-ips-timeout">

Request body example:

```json
{
  "unmanaged_ips_timeout": 10
}
```

Response field example:

```json
{
  "_ref": "discovery:gridproperties/<object-reference>",
  "unmanaged_ips_timeout": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vrf-mapping-policy">
<span id="vrf-mapping-policy"></span><span id="discovery-gridproperties-vrf-mapping-policy"></span><span id="discovery:gridproperties.vrf_mapping_policy"></span>

<h3 id="field-vrf-mapping-policy"><code>vrf_mapping_policy</code></h3>

<p>The policy type used to define the behavior of the VRF mapping.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: NONE RULE_AND_INTERNAL_BASED RULE_BASED |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | NONE |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>NONE</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### vrf_mapping_policy examples

<div class="field-examples" data-field-example="field-vrf-mapping-policy">

Request body example:

```json
{
  "vrf_mapping_policy": "<vrf_mapping_policy>"
}
```

Response field example:

```json
{
  "_ref": "discovery:gridproperties/<object-reference>",
  "vrf_mapping_policy": "<vrf_mapping_policy>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vrf-mapping-rules">
<span id="vrf-mapping-rules"></span><span id="discovery-gridproperties-vrf-mapping-rules"></span><span id="discovery:gridproperties.vrf_mapping_rules"></span>

<h3 id="field-vrf-mapping-rules"><code>vrf_mapping_rules</code></h3>

<p>VRF mapping rules.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-discovery-vrfmappingrule">This struct contains VRF Mapping Rule</a> struct array. |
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



#### vrf_mapping_rules examples

<div class="field-examples" data-field-example="field-vrf-mapping-rules">

Request body example:

```json
{
  "vrf_mapping_rules": ["<vrf_mapping_rules>"]
}
```

Response field example:

```json
{
  "_ref": "discovery:gridproperties/<object-reference>",
  "vrf_mapping_rules": ["<vrf_mapping_rules>"]
}
```

</div>

</section>

<div class="callout info"><strong>Function calls:</strong> Call object functions with <code>POST</code> and the method-specific <code>_function</code> option. Supply documented input fields either as query arguments or in the request body, but not both. See the <a href="/getting-started/methods/#function-calls">function-call method guide</a> for the general request pattern; the function sections below remain the authoritative source for object-specific inputs, outputs, and restrictions.</div>

<section id="function-calls">
<h2>Function Calls</h2>
<section id="advisor-run-now">
<a id="discovery-gridproperties-advisor-run-now"></a><h3>advisor_run_now</h3>
<p>This function is used to launch Advisor immediately</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>exec_status</strong> ( String. )
OK if funccall succeeded, otherwise ERROR.</p>
</section>
<section id="advisor-test-connection">
<a id="discovery-gridproperties-advisor-test-connection"></a><h3>advisor_test_connection</h3>
<p>This function is used to test connection to Advisor central</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>address</strong> ( String. ). This parameter is mandatory.
Host name or ip address of the Advisor server</p>
<p><strong>auth_token</strong> ( String. )
Advisor AUTH token</p>
<p><strong>auth_type</strong> ( String. Valid values are: “TOKEN”, “CREDS” ). This parameter is mandatory.
Authentication type used for Advisor server</p>
<p><strong>enable_proxy</strong> ( Bool. )
Use proxy server if true.</p>
<p><strong>min_severity</strong> ( String. ). This parameter is mandatory.
Advisor minimal severity</p>
<p><strong>network_interface_type</strong> ( String. Valid values are: “MGMT”, “LAN1”, “LAN2”, “VLAN” ). This parameter is mandatory.
The type of the network interface on consolidator member.</p>
<p><strong>network_interface_virtual_ip</strong> ( String. )
The interface for Advisor application on consolidator member.</p>
<p><strong>password</strong> ( String. )
Password for Advisor server</p>
<p><strong>port</strong> ( Unsigned integer. ). This parameter is mandatory.
Port number the Advisor server listens on</p>
<p><strong>proxy_address</strong> ( String. )
Host name or ip address of the proxy server.</p>
<p><strong>proxy_password</strong> ( String. )
Proxy password.</p>
<p><strong>proxy_port</strong> ( Unsigned integer. )
Port number the proxy listens on.</p>
<p><strong>proxy_username</strong> ( String. )
Proxy username.</p>
<p><strong>use_proxy_username_passwd</strong> ( Bool. )
Is proxy authorization required?</p>
<p><strong>username</strong> ( String. )
Username for Advisor server</p>
<p><strong>Output fields</strong></p>
<p><strong>last_exec_details</strong> ( String. )
Details of the last execution attempt of Advisor.
Describes the error or warning with a string</p>
<p><strong>last_exec_status</strong> ( String. Valid values are: “OK”, “WARNING”, “ERROR” )
Result of the last execution attempt of Advisor</p>
<p><strong>last_exec_time</strong> ( Timestamp. )
Timestamp of the Advisor last execution attempt’</p>
</section>
<section id="diagnostic">
<a id="discovery-gridproperties-diagnostic"></a><h3>diagnostic</h3>
<p>This function is used to execute a discovery diagnostic to help
determine why a specific device is presenting difficulties in
discovery.</p>
<p>For example, a given device may be reachable but may show an overall
status of Failed in the Discovery Status GUI dialog. Discovery
diagnostic steps through a complete discovery process based on the
configuration on the Probe member to which the device is assigned.
The diagnostic runs all the way from fetching the SNMP object ID
information to the ARP table reading and to ICMP pings and traceroutes.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>address</strong> ( String. ). This parameter is mandatory.
The IPv4 or IPv6 address of the device on which you want to perform
the test. The discovery diagnostic runs a full discovery procedure
against the specified IP address.</p>
<p><strong>community_string</strong> ( String. )
The community string for the device if the required SNMP credential is
not currently configured for the discovery member. It may not be
necessary to enter a community string if the device is already
discovered by NIOS and is a managed device.</p>
<p><strong>discovery_member</strong> ( String. )
Host name of the discovery member to use.
You must specify a discovery member or a network view.</p>
<p><strong>enable_snmp_debug</strong> ( Bool. )
Determines whether SNMP debug is enabled.
The default value is “True”.</p>
<p><strong>force_test</strong> ( Bool. )
Determines if a diagnostic against the device is forced.</p>
<p><strong>network_view</strong> ( String. )
Network view in which the IP address resides. NIOS conducts a
discovery diagnostic for the IP address in the selected network view.
You must specify a discovery member or a network view.</p>
<p><strong>Output fields</strong></p>
<p><strong>session_id</strong> ( String. )
The diagnostic session ID which can be used to retrieve status.</p>
</section>
<section id="diagnostic-status">
<a id="discovery-gridproperties-diagnostic-status"></a><h3>diagnostic_status</h3>
<p>This function is used to retrieve diagnostic status.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>session_id</strong> ( String. ). This parameter is mandatory.
Session ID returned by the diagnostic function call.</p>
<p><strong>start</strong> ( Integer. ). This parameter is mandatory.
Start position of the text to return or be returned.</p>
<p><strong>Output fields</strong></p>
<p><strong>end</strong> ( Integer. )
End position of the resulting text string.</p>
<p><strong>session_id</strong> ( String. )
Session ID returned by the diagnostic function call.</p>
<p><strong>start</strong> ( Integer. )
Start position of the text to return or be returned.</p>
<p><strong>status</strong> ( String. Valid values are: “INPROGRESS”, “COMPLETED”, “FAILED” )
Status of the diagnostic.</p>
<p><strong>text</strong> ( String. )
The resulting text string.</p>
</section>
</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-112-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-112-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-112-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-112-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-112-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-112-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-112-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-112-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-112-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-112-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-112-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-112-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-112-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-112-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/discovery:gridproperties?_return_fields=grid_name&_max_results=25"
```

</div>
<div id="tabs-112-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-112-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/discovery:gridproperties?_return_fields=grid_name&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-112-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-112-python-tab" data-language="python">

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
    "discovery:gridproperties",
    params={"_return_fields": "grid_name", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-112-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-112-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/discovery:gridproperties?_return_fields=grid_name&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-112-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-112-go-tab" data-language="go">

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

    object := newWAPIObject("discovery:gridproperties", []string{"grid_name"}, nil)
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
<div id="tabs-112-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-112-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/discovery:gridproperties", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "grid_name"), ("_max_results", "25")])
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

No regex-capable search field is established by this source snapshot.

Use the documented read/list example above to inspect this collection; no executable regex request is inferred.

### Create example

This object is documented as not supporting create operations in the current WAPI reference.

### Update example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-113-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-113-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-113-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-113-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-113-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-113-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-113-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-113-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-113-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-113-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-113-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-113-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-113-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-113-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "advanced_polling_settings": {"value":"<advanced_polling_settings>"},   "advanced_sdn_polling_settings": {"value":"<advanced_sdn_polling_settings>"} }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-113-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-113-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "advanced_polling_settings": {"value":"<advanced_polling_settings>"},   "advanced_sdn_polling_settings": {"value":"<advanced_sdn_polling_settings>"} }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-113-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-113-python-tab" data-language="python">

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
  "advanced_polling_settings": {"value":"<advanced_polling_settings>"},
  "advanced_sdn_polling_settings": {"value":"<advanced_sdn_polling_settings>"}
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-113-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-113-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "advanced_polling_settings": {"value":"<advanced_polling_settings>"},
  "advanced_sdn_polling_settings": {"value":"<advanced_sdn_polling_settings>"}
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-113-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-113-go-tab" data-language="go">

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
  "advanced_polling_settings": {"value":"<advanced_polling_settings>"},
  "advanced_sdn_polling_settings": {"value":"<advanced_sdn_polling_settings>"}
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
<div id="tabs-113-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-113-rust-tab" data-language="rust">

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
  "advanced_polling_settings": {"value":"<advanced_polling_settings>"},
  "advanced_sdn_polling_settings": {"value":"<advanced_sdn_polling_settings>"}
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
    "_ref": "discovery:gridproperties/<object-reference>",
    "advanced_polling_settings": {"value":"<advanced_polling_settings>"}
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
<tr class="row-even"><td><p>advanced_polling_settings</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>advanced_sdn_polling_settings</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>advisor_settings</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>auto_conversion_settings</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>basic_polling_settings</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>basic_sdn_polling_settings</p></td>
<td><p>struct</p></td>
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
<tr class="row-odd"><td><p>device_hints</p></td>
<td><p>[struct]</p></td>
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
<tr class="row-odd"><td><p>dns_lookup_option</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns_lookup_throttle</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_advisor</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_auto_conversion</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_auto_updates</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>grid_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ignore_conflict_duration</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>port_control_blackout_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ports</p></td>
<td><p>[struct]</p></td>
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
<tr class="row-odd"><td><p>snmpv1v2_credentials</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>snmpv3_credentials</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>unmanaged_ips_limit</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>unmanaged_ips_timeout</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>vrf_mapping_policy</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>vrf_mapping_rules</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
