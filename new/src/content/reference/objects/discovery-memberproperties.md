---
layout: "layouts/object.njk"
title: "discovery:memberproperties : The Grid discovery member properties object."
objectName: "discovery:memberproperties"
objectTitle: "The Grid discovery member properties object"
description: "The object provides information about the Grid member discovery properties."
sourcePath: "objects/discovery.memberproperties.html"
permalink: "/reference/objects/discovery-memberproperties/index.html"
---

<span id="module-discovery:memberproperties"></span><span id="discovery-memberproperties-the-grid-discovery-member-properties-object"></span>

## Object reference

<p>References to discovery:memberproperties are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the discovery:memberproperties object reference has the
following components:</p>
<blockquote><ul>
<li><p>The name of the discovery member.</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>discovery:memberproperties/
ZGlzY292ZXJ5Lm1lbWJlcl9kaXNjb3ZlcnlfcHJvcGVydGllcyQxMg:
test_discovery.com</p>
</dd>
</dl>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/discovery:memberproperties` | Collection query. Returns matching objects; request body is not used. |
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
| [`address`](#field-address) | String. | Optional/conditional | Yes | No | No |
| [`cli_credentials`](#field-cli-credentials) | A <a href="/reference/structs/#struct-discovery-clicredential">CLI credential</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`default_seed_routers`](#field-default-seed-routers) | A <a href="/reference/structs/#struct-discovery-seedrouter">The seed router structure</a> struct array. | Optional/conditional | Yes | No | No |
| [`discovery_member`](#field-discovery-member) | String. | Optional/conditional | Yes | No | Yes |
| [`enable_service`](#field-enable-service) | Bool. | Optional/conditional | Yes | Yes | Yes |
| [`gateway_seed_routers`](#field-gateway-seed-routers) | A <a href="/reference/structs/#struct-discovery-seedrouter">The seed router structure</a> struct array. | Optional/conditional | Yes | No | No |
| [`is_sa`](#field-is-sa) | Bool. | Optional/conditional | Yes | Yes | Yes |
| [`role`](#field-role) | String. Valid values are: DNM DNP NONE | Optional/conditional | Yes | Yes | Yes |
| [`scan_interfaces`](#field-scan-interfaces) | A <a href="/reference/structs/#struct-discovery-scaninterface">The discovery scan interface structure</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`sdn_configs`](#field-sdn-configs) | A <a href="/reference/structs/#struct-discovery-sdnconfig">The SDN/SDWAN configuration structure</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`seed_routers`](#field-seed-routers) | A <a href="/reference/structs/#struct-discovery-seedrouter">The seed router structure</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`snmpv1v2_credentials`](#field-snmpv1v2-credentials) | A <a href="/reference/structs/#struct-discovery-snmpcredential">SNMP Credential</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`snmpv3_credentials`](#field-snmpv3-credentials) | A <a href="/reference/structs/#struct-discovery-snmp3credential">SNMP v3 Credential</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`use_cli_credentials`](#field-use-cli-credentials) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_snmpv1v2_credentials`](#field-use-snmpv1v2-credentials) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_snmpv3_credentials`](#field-use-snmpv3-credentials) | Bool. | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-address">
<span id="address"></span><span id="discovery-memberproperties-address"></span><span id="discovery:memberproperties.address"></span>

<h3 id="field-address"><code>address</code></h3>

<p>The Grid member address IP address.</p>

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

<p>The address cannot be updated.</p>
<p>address cannot be written.</p></div>

#### address examples

<div class="field-examples" data-field-example="field-address">

Response field example:

```json
{
  "_ref": "discovery:memberproperties/<object-reference>",
  "address": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cli-credentials">
<span id="cli-credentials"></span><span id="discovery-memberproperties-cli-credentials"></span><span id="discovery:memberproperties.cli_credentials"></span>

<h3 id="field-cli-credentials"><code>cli_credentials</code></h3>

<p>Discovery CLI credentials.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-discovery-clicredential">CLI credential</a> struct array. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | The default values is inherited from the Grid |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>The default values is inherited from the Grid</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>cli_credentials is associated with the field <a href="/reference/objects/discovery-memberproperties/#discovery-memberproperties-use-cli-credentials">use_cli_credentials</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "discovery:memberproperties/<object-reference>",
  "cli_credentials": ["<cli_credentials>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-default-seed-routers">
<span id="default-seed-routers"></span><span id="discovery-memberproperties-default-seed-routers"></span><span id="discovery:memberproperties.default_seed_routers"></span>

<h3 id="field-default-seed-routers"><code>default_seed_routers</code></h3>

<p>Default seed routers.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-discovery-seedrouter">The seed router structure</a> struct array. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The default_seed_routers cannot be updated.</p>
<p>default_seed_routers cannot be written.</p></div>

#### default_seed_routers examples

<div class="field-examples" data-field-example="field-default-seed-routers">

Response field example:

```json
{
  "_ref": "discovery:memberproperties/<object-reference>",
  "default_seed_routers": ["<default_seed_routers>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovery-member">
<span id="discovery-member"></span><span id="discovery-memberproperties-discovery-member"></span><span id="discovery:memberproperties.discovery_member"></span>

<h3 id="field-discovery-member"><code>discovery_member</code></h3>

<p>The name of the network discovery Grid member.</p>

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

<p>The discovery_member is part of the base object.</p>
<p>The discovery_member cannot be updated.</p>
<p>discovery_member cannot be written.</p></div>

#### discovery_member examples

<div class="field-examples" data-field-example="field-discovery-member">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/discovery:memberproperties?discovery_member=%3Cdiscovery_member%3E
```

Response field example:

```json
{
  "_ref": "discovery:memberproperties/<object-reference>",
  "discovery_member": "<discovery_member>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-service">
<span id="enable-service"></span><span id="discovery-memberproperties-enable-service"></span><span id="discovery:memberproperties.enable_service"></span>

<h3 id="field-enable-service"><code>enable_service</code></h3>

<p>Determines if the discovery service is enabled.</p>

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



#### enable_service examples

<div class="field-examples" data-field-example="field-enable-service">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/discovery:memberproperties?enable_service=%3Cenable_service%3E
```

Request body example:

```json
{
  "enable_service": true
}
```

Response field example:

```json
{
  "_ref": "discovery:memberproperties/<object-reference>",
  "enable_service": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-gateway-seed-routers">
<span id="gateway-seed-routers"></span><span id="discovery-memberproperties-gateway-seed-routers"></span><span id="discovery:memberproperties.gateway_seed_routers"></span>

<h3 id="field-gateway-seed-routers"><code>gateway_seed_routers</code></h3>

<p>Gateway seed routers.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-discovery-seedrouter">The seed router structure</a> struct array. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The gateway_seed_routers cannot be updated.</p>
<p>gateway_seed_routers cannot be written.</p></div>

#### gateway_seed_routers examples

<div class="field-examples" data-field-example="field-gateway-seed-routers">

Response field example:

```json
{
  "_ref": "discovery:memberproperties/<object-reference>",
  "gateway_seed_routers": ["<gateway_seed_routers>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-is-sa">
<span id="is-sa"></span><span id="discovery-memberproperties-is-sa"></span><span id="discovery:memberproperties.is_sa"></span>

<h3 id="field-is-sa"><code>is_sa</code></h3>

<p>Determines if the standalone mode for discovery network monitor is
enabled or not.</p>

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



#### is_sa examples

<div class="field-examples" data-field-example="field-is-sa">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/discovery:memberproperties?is_sa=%3Cis_sa%3E
```

Request body example:

```json
{
  "is_sa": true
}
```

Response field example:

```json
{
  "_ref": "discovery:memberproperties/<object-reference>",
  "is_sa": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-role">
<span id="role"></span><span id="discovery-memberproperties-role"></span><span id="discovery:memberproperties.role"></span>

<h3 id="field-role"><code>role</code></h3>

<p>Discovery member role.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: DNM DNP NONE |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | The default values could be ‘DNM’ or ‘DNP, its value depends on member creation order |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>The default values could be ‘DNM’ or ‘DNP, its value depends on member creation order</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### role examples

<div class="field-examples" data-field-example="field-role">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/discovery:memberproperties?role=%3Crole%3E
```

Request body example:

```json
{
  "role": "<role>"
}
```

Response field example:

```json
{
  "_ref": "discovery:memberproperties/<object-reference>",
  "role": "<role>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-scan-interfaces">
<span id="scan-interfaces"></span><span id="discovery-memberproperties-scan-interfaces"></span><span id="discovery:memberproperties.scan_interfaces"></span>

<h3 id="field-scan-interfaces"><code>scan_interfaces</code></h3>

<p>Discovery networks to which the member is assigned.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-discovery-scaninterface">The discovery scan interface structure</a> struct array. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>[{&#39;network_view&#39;: &#39;default&#39;, &#39;scan_virtual_ip&#39;: None, &#39;type&#39;: &#39;LAN1&#39;}]
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### scan_interfaces examples

<div class="field-examples" data-field-example="field-scan-interfaces">

Request body example:

```json
{
  "scan_interfaces": ["<scan_interfaces>"]
}
```

Response field example:

```json
{
  "_ref": "discovery:memberproperties/<object-reference>",
  "scan_interfaces": ["<scan_interfaces>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-sdn-configs">
<span id="sdn-configs"></span><span id="discovery-memberproperties-sdn-configs"></span><span id="discovery:memberproperties.sdn_configs"></span>

<h3 id="field-sdn-configs"><code>sdn_configs</code></h3>

<p>List of SDN/SDWAN controller configurations.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-discovery-sdnconfig">The SDN/SDWAN configuration structure</a> struct array. |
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



#### sdn_configs examples

<div class="field-examples" data-field-example="field-sdn-configs">

Request body example:

```json
{
  "sdn_configs": ["<sdn_configs>"]
}
```

Response field example:

```json
{
  "_ref": "discovery:memberproperties/<object-reference>",
  "sdn_configs": ["<sdn_configs>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-seed-routers">
<span id="seed-routers"></span><span id="discovery-memberproperties-seed-routers"></span><span id="discovery:memberproperties.seed_routers"></span>

<h3 id="field-seed-routers"><code>seed_routers</code></h3>

<p>Seed routers.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-discovery-seedrouter">The seed router structure</a> struct array. |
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



#### seed_routers examples

<div class="field-examples" data-field-example="field-seed-routers">

Request body example:

```json
{
  "seed_routers": ["<seed_routers>"]
}
```

Response field example:

```json
{
  "_ref": "discovery:memberproperties/<object-reference>",
  "seed_routers": ["<seed_routers>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-snmpv1v2-credentials">
<span id="snmpv1v2-credentials"></span><span id="discovery-memberproperties-snmpv1v2-credentials"></span><span id="discovery:memberproperties.snmpv1v2_credentials"></span>

<h3 id="field-snmpv1v2-credentials"><code>snmpv1v2_credentials</code></h3>

<p>Discovery SNMP v1 and v2 credentials.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-discovery-snmpcredential">SNMP Credential</a> struct array. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | The default values is inherited from the Grid |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>The default values is inherited from the Grid</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>snmpv1v2_credentials is associated with the field <a href="/reference/objects/discovery-memberproperties/#discovery-memberproperties-use-snmpv1v2-credentials">use_snmpv1v2_credentials</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "discovery:memberproperties/<object-reference>",
  "snmpv1v2_credentials": ["<snmpv1v2_credentials>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-snmpv3-credentials">
<span id="snmpv3-credentials"></span><span id="discovery-memberproperties-snmpv3-credentials"></span><span id="discovery:memberproperties.snmpv3_credentials"></span>

<h3 id="field-snmpv3-credentials"><code>snmpv3_credentials</code></h3>

<p>Discovery SNMP v3 credentials.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-discovery-snmp3credential">SNMP v3 Credential</a> struct array. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | The default values is inherited from the Grid |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>The default values is inherited from the Grid</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>snmpv3_credentials is associated with the field <a href="/reference/objects/discovery-memberproperties/#discovery-memberproperties-use-snmpv3-credentials">use_snmpv3_credentials</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "discovery:memberproperties/<object-reference>",
  "snmpv3_credentials": ["<snmpv3_credentials>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-cli-credentials">
<span id="use-cli-credentials"></span><span id="discovery-memberproperties-use-cli-credentials"></span><span id="discovery:memberproperties.use_cli_credentials"></span>

<h3 id="field-use-cli-credentials"><code>use_cli_credentials</code></h3>

<p>Use flag for: cli_credentials</p>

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
  "_ref": "discovery:memberproperties/<object-reference>",
  "use_cli_credentials": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-snmpv1v2-credentials">
<span id="use-snmpv1v2-credentials"></span><span id="discovery-memberproperties-use-snmpv1v2-credentials"></span><span id="discovery:memberproperties.use_snmpv1v2_credentials"></span>

<h3 id="field-use-snmpv1v2-credentials"><code>use_snmpv1v2_credentials</code></h3>

<p>Use flag for: snmpv1v2_credentials</p>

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



#### use_snmpv1v2_credentials examples

<div class="field-examples" data-field-example="field-use-snmpv1v2-credentials">

Request body example:

```json
{
  "use_snmpv1v2_credentials": true
}
```

Response field example:

```json
{
  "_ref": "discovery:memberproperties/<object-reference>",
  "use_snmpv1v2_credentials": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-snmpv3-credentials">
<span id="use-snmpv3-credentials"></span><span id="discovery-memberproperties-use-snmpv3-credentials"></span><span id="discovery:memberproperties.use_snmpv3_credentials"></span>

<h3 id="field-use-snmpv3-credentials"><code>use_snmpv3_credentials</code></h3>

<p>Use flag for: snmpv3_credentials</p>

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



#### use_snmpv3_credentials examples

<div class="field-examples" data-field-example="field-use-snmpv3-credentials">

Request body example:

```json
{
  "use_snmpv3_credentials": true
}
```

Response field example:

```json
{
  "_ref": "discovery:memberproperties/<object-reference>",
  "use_snmpv3_credentials": true
}
```

</div>

</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-115-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-115-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-115-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-115-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-115-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-115-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-115-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-115-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-115-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-115-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-115-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-115-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-115-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-115-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/discovery:memberproperties?_return_fields=discovery_member&_max_results=25"
```

</div>
<div id="tabs-115-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-115-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/discovery:memberproperties?_return_fields=discovery_member&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-115-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-115-python-tab" data-language="python">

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
    "discovery:memberproperties",
    params={"_return_fields": "discovery_member", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-115-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-115-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/discovery:memberproperties?_return_fields=discovery_member&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-115-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-115-go-tab" data-language="go">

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

    object := newWAPIObject("discovery:memberproperties", []string{"discovery_member"}, nil)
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
<div id="tabs-115-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-115-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/discovery:memberproperties", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "discovery_member"), ("_max_results", "25")])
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
<button id="tabs-116-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-116-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-116-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-116-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-116-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-116-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-116-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-116-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-116-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-116-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-116-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-116-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-116-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-116-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "cli_credentials": ["<cli_credentials>"],   "enable_service": true }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-116-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-116-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "cli_credentials": ["<cli_credentials>"],   "enable_service": true }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-116-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-116-python-tab" data-language="python">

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
  "cli_credentials": ["<cli_credentials>"],
  "enable_service": True
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-116-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-116-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "cli_credentials": ["<cli_credentials>"],
  "enable_service": true
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-116-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-116-go-tab" data-language="go">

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
  "cli_credentials": ["<cli_credentials>"],
  "enable_service": true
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
<div id="tabs-116-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-116-rust-tab" data-language="rust">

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
  "cli_credentials": ["<cli_credentials>"],
  "enable_service": true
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
    "_ref": "discovery:memberproperties/<object-reference>",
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
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>cli_credentials</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>default_seed_routers</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>discovery_member</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>enable_service</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>gateway_seed_routers</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>is_sa</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>role</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>scan_interfaces</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>sdn_configs</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>seed_routers</p></td>
<td><p>[struct]</p></td>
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
<tr class="row-odd"><td><p>use_cli_credentials</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_snmpv1v2_credentials</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_snmpv3_credentials</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
