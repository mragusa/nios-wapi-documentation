---
layout: "layouts/object.njk"
title: "dtc:pool : DTC Pool object."
objectName: "dtc:pool"
objectTitle: "DTC Pool object"
description: "The collection of IDNS resources (virtual servers)."
sourcePath: "objects/dtc.pool.html"
permalink: "/reference/objects/dtc-pool/index.html"
---

<span id="module-dtc:pool"></span><span id="dtc-pool-dtc-pool-object"></span>

## Object reference

<p>References to dtc:pool are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of a DTC Pool object reference has the following components:</p>
<blockquote><ul>
<li><p>Name of DTC Pool</p></li>
</ul>
</blockquote>
<p>Example: dtc:pool/ZG5zLm5ldHdvcmtfdmlldyQxMTk:DTCPool1</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/dtc:pool` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/dtc:pool` | Create operation against the object collection. Request body contains writable fields. |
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

- `lb_dynamic_ratio_preferred`
- `lb_preferred_method`
- `name`
- `servers`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`auto_consolidated_monitors`](#field-auto-consolidated-monitors) | Bool. | Optional/conditional | Yes | Yes | No |
| [`availability`](#field-availability) | String. Valid values are: ALL ANY QUORUM | Optional/conditional | Yes | Yes | No |
| [`comment`](#field-comment) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`consolidated_monitors`](#field-consolidated-monitors) | A <a href="/reference/structs/#struct-dtc-pool-consolidated-monitor-health">Consolidated monitor health structure</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`disable`](#field-disable) | Bool. | Optional/conditional | Yes | Yes | No |
| [`extattrs`](#field-extattrs) | Extensible attributes. This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. | Optional/conditional | Yes | Yes | Yes |
| [`health`](#field-health) | A <a href="/reference/structs/#struct-dtc-health">Health information</a> struct. | Optional/conditional | Yes | No | No |
| [`lb_alternate_method`](#field-lb-alternate-method) | String. Valid values are: ALL_AVAILABLE DYNAMIC_RATIO GLOBAL_AVAILABILITY NONE RATIO ROUND_ROBIN SOURCE_IP_HASH TOPOLOGY | Optional/conditional | Yes | Yes | No |
| [`lb_alternate_topology`](#field-lb-alternate-topology) | String. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | Yes | No |
| [`lb_dynamic_ratio_alternate`](#field-lb-dynamic-ratio-alternate) | A <a href="/reference/structs/#struct-setting-dynamicratio">Dynamic Ratio Setting for DTC Pool</a> struct. | Optional/conditional | Yes | Yes | No |
| [`lb_dynamic_ratio_preferred`](#field-lb-dynamic-ratio-preferred) | A <a href="/reference/structs/#struct-setting-dynamicratio">Dynamic Ratio Setting for DTC Pool</a> struct. | Required | Yes | Yes | No |
| [`lb_preferred_method`](#field-lb-preferred-method) | String. Valid values are: ALL_AVAILABLE DYNAMIC_RATIO GLOBAL_AVAILABILITY RATIO ROUND_ROBIN SOURCE_IP_HASH TOPOLOGY | Required | Yes | Yes | No |
| [`lb_preferred_topology`](#field-lb-preferred-topology) | String. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | Yes | No |
| [`monitors`](#field-monitors) | An array of the following objects: <a href="#legacy-link">dtc:monitor:http</a>, <a href="#legacy-link">dtc:monitor:icmp</a>, <a href="#legacy-link">dtc:monitor:tcp</a>, <a href="#legacy-link">dtc:monitor:pdp</a>, <a href="#legacy-link">dtc:monitor:sip</a>, <a href="#legacy-link">dtc:monitor:snmp</a>. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | Yes | No |
| [`name`](#field-name) | String. Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`quorum`](#field-quorum) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`servers`](#field-servers) | A <a href="/reference/structs/#struct-dtc-server-link">DTC Server link</a> struct array. | Required | Yes | Yes | No |
| [`ttl`](#field-ttl) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`use_ttl`](#field-use-ttl) | Bool. | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-auto-consolidated-monitors">
<span id="auto-consolidated-monitors"></span><span id="dtc-pool-auto-consolidated-monitors"></span><span id="dtc:pool.auto_consolidated_monitors"></span>

<h3 id="field-auto-consolidated-monitors"><code>auto_consolidated_monitors</code></h3>

<p>Flag for enabling auto managing DTC Consolidated Monitors in DTC Pool.</p>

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



#### auto_consolidated_monitors examples

<div class="field-examples" data-field-example="field-auto-consolidated-monitors">

Request body example:

```json
{
  "auto_consolidated_monitors": true
}
```

Response field example:

```json
{
  "_ref": "dtc:pool/<object-reference>",
  "auto_consolidated_monitors": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-availability">
<span id="availability"></span><span id="dtc-pool-availability"></span><span id="dtc:pool.availability"></span>

<h3 id="field-availability"><code>availability</code></h3>

<p>A resource in the pool is available if ANY, at least QUORUM, or ALL
monitors for the pool say that it is up.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: ALL ANY QUORUM |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | ALL |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>ALL</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### availability examples

<div class="field-examples" data-field-example="field-availability">

Request body example:

```json
{
  "availability": "<availability>"
}
```

Response field example:

```json
{
  "_ref": "dtc:pool/<object-reference>",
  "availability": "<availability>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="dtc-pool-comment"></span><span id="dtc:pool.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>The comment for the DTC Pool; maximum 256 characters.</p>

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
GET https://<host>/wapi/v2.13.7/dtc:pool?comment=%3Ccomment%3E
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
  "_ref": "dtc:pool/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-consolidated-monitors">
<span id="consolidated-monitors"></span><span id="dtc-pool-consolidated-monitors"></span><span id="dtc:pool.consolidated_monitors"></span>

<h3 id="field-consolidated-monitors"><code>consolidated_monitors</code></h3>

<p>List of monitors and associated members statuses of which are shared
across members and consolidated in server availability determination.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-dtc-pool-consolidated-monitor-health">Consolidated monitor health structure</a> struct array. |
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



#### consolidated_monitors examples

<div class="field-examples" data-field-example="field-consolidated-monitors">

Request body example:

```json
{
  "consolidated_monitors": ["<consolidated_monitors>"]
}
```

Response field example:

```json
{
  "_ref": "dtc:pool/<object-reference>",
  "consolidated_monitors": ["<consolidated_monitors>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disable">
<span id="disable"></span><span id="dtc-pool-disable"></span><span id="dtc:pool.disable"></span>

<h3 id="field-disable"><code>disable</code></h3>

<p>Determines whether the DTC Pool is disabled or not. When this is set
to False, the fixed address is enabled.</p>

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
  "_ref": "dtc:pool/<object-reference>",
  "disable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-extattrs">
<span id="extattrs"></span><span id="dtc-pool-extattrs"></span><span id="dtc:pool.extattrs"></span>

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
GET https://<host>/wapi/v2.13.7/dtc:pool?extattrs=%3Cextattrs%3E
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
  "_ref": "dtc:pool/<object-reference>",
  "extattrs": {"<attribute-name>": {"value": "<value>"}}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-health">
<span id="health"></span><span id="dtc-pool-health"></span><span id="dtc:pool.health"></span>

<h3 id="field-health"><code>health</code></h3>

<p>The health status.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-dtc-health">Health information</a> struct. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The health cannot be updated.</p>
<p>health cannot be written.</p></div>

#### health examples

<div class="field-examples" data-field-example="field-health">

Response field example:

```json
{
  "_ref": "dtc:pool/<object-reference>",
  "health": {"value":"<health>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-lb-alternate-method">
<span id="lb-alternate-method"></span><span id="dtc-pool-lb-alternate-method"></span><span id="dtc:pool.lb_alternate_method"></span>

<h3 id="field-lb-alternate-method"><code>lb_alternate_method</code></h3>

<p>The alternate load balancing method. Use this to select a method type
from the pool if the preferred method does not return any results.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: ALL_AVAILABLE DYNAMIC_RATIO GLOBAL_AVAILABILITY NONE RATIO ROUND_ROBIN SOURCE_IP_HASH TOPOLOGY |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### lb_alternate_method examples

<div class="field-examples" data-field-example="field-lb-alternate-method">

Request body example:

```json
{
  "lb_alternate_method": "<lb_alternate_method>"
}
```

Response field example:

```json
{
  "_ref": "dtc:pool/<object-reference>",
  "lb_alternate_method": "<lb_alternate_method>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-lb-alternate-topology">
<span id="lb-alternate-topology"></span><span id="dtc-pool-lb-alternate-topology"></span><span id="dtc:pool.lb_alternate_topology"></span>

<h3 id="field-lb-alternate-topology"><code>lb_alternate_topology</code></h3>

<p>The alternate topology for load balancing.</p>

| Attribute | Value |
|---|---|
| Type | String. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### lb_alternate_topology examples

<div class="field-examples" data-field-example="field-lb-alternate-topology">

Request body example:

```json
{
  "lb_alternate_topology": "<lb_alternate_topology>"
}
```

Response field example:

```json
{
  "_ref": "dtc:pool/<object-reference>",
  "lb_alternate_topology": "<lb_alternate_topology>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-lb-dynamic-ratio-alternate">
<span id="lb-dynamic-ratio-alternate"></span><span id="dtc-pool-lb-dynamic-ratio-alternate"></span><span id="dtc:pool.lb_dynamic_ratio_alternate"></span>

<h3 id="field-lb-dynamic-ratio-alternate"><code>lb_dynamic_ratio_alternate</code></h3>

<p>The DTC Pool settings for dynamic ratio when it’s selected as
alternate method.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-setting-dynamicratio">Dynamic Ratio Setting for DTC Pool</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;invert_monitor_metric&#39;: False,
&#39;method&#39;: &#39;MONITOR&#39;,
&#39;monitor_weighing&#39;: &#39;RATIO&#39;}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### lb_dynamic_ratio_alternate examples

<div class="field-examples" data-field-example="field-lb-dynamic-ratio-alternate">

Request body example:

```json
{
  "lb_dynamic_ratio_alternate": {"value":"<lb_dynamic_ratio_alternate>"}
}
```

Response field example:

```json
{
  "_ref": "dtc:pool/<object-reference>",
  "lb_dynamic_ratio_alternate": {"value":"<lb_dynamic_ratio_alternate>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-lb-dynamic-ratio-preferred">
<span id="lb-dynamic-ratio-preferred"></span><span id="dtc-pool-lb-dynamic-ratio-preferred"></span><span id="dtc:pool.lb_dynamic_ratio_preferred"></span>

<h3 id="field-lb-dynamic-ratio-preferred"><code>lb_dynamic_ratio_preferred</code></h3>

<p>The DTC Pool settings for dynamic ratio when it’s selected as
preferred method.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-setting-dynamicratio">Dynamic Ratio Setting for DTC Pool</a> struct. |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required only when lb_preferred_method is set to DYNAMIC_RATIO.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### lb_dynamic_ratio_preferred examples

<div class="field-examples" data-field-example="field-lb-dynamic-ratio-preferred">

Request body example:

```json
{
  "lb_dynamic_ratio_preferred": {"value":"<lb_dynamic_ratio_preferred>"}
}
```

Response field example:

```json
{
  "_ref": "dtc:pool/<object-reference>",
  "lb_dynamic_ratio_preferred": {"value":"<lb_dynamic_ratio_preferred>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-lb-preferred-method">
<span id="lb-preferred-method"></span><span id="dtc-pool-lb-preferred-method"></span><span id="dtc:pool.lb_preferred_method"></span>

<h3 id="field-lb-preferred-method"><code>lb_preferred_method</code></h3>

<p>The preferred load balancing method. Use this to select a method
type from the pool.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: ALL_AVAILABLE DYNAMIC_RATIO GLOBAL_AVAILABILITY RATIO ROUND_ROBIN SOURCE_IP_HASH TOPOLOGY |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### lb_preferred_method examples

<div class="field-examples" data-field-example="field-lb-preferred-method">

Request body example:

```json
{
  "lb_preferred_method": "<lb_preferred_method>"
}
```

Response field example:

```json
{
  "_ref": "dtc:pool/<object-reference>",
  "lb_preferred_method": "<lb_preferred_method>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-lb-preferred-topology">
<span id="lb-preferred-topology"></span><span id="dtc-pool-lb-preferred-topology"></span><span id="dtc:pool.lb_preferred_topology"></span>

<h3 id="field-lb-preferred-topology"><code>lb_preferred_topology</code></h3>

<p>The preferred topology for load balancing.</p>

| Attribute | Value |
|---|---|
| Type | String. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### lb_preferred_topology examples

<div class="field-examples" data-field-example="field-lb-preferred-topology">

Request body example:

```json
{
  "lb_preferred_topology": "<lb_preferred_topology>"
}
```

Response field example:

```json
{
  "_ref": "dtc:pool/<object-reference>",
  "lb_preferred_topology": "<lb_preferred_topology>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-monitors">
<span id="monitors"></span><span id="dtc-pool-monitors"></span><span id="dtc:pool.monitors"></span>

<h3 id="field-monitors"><code>monitors</code></h3>

<p>The monitors related to pool.</p>

| Attribute | Value |
|---|---|
| Type | An array of the following objects: <a href="#legacy-link">dtc:monitor:http</a>, <a href="#legacy-link">dtc:monitor:icmp</a>, <a href="#legacy-link">dtc:monitor:tcp</a>, <a href="#legacy-link">dtc:monitor:pdp</a>, <a href="#legacy-link">dtc:monitor:sip</a>, <a href="#legacy-link">dtc:monitor:snmp</a>. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### monitors examples

<div class="field-examples" data-field-example="field-monitors">

Request body example:

```json
{
  "monitors": ["<monitors>"]
}
```

Response field example:

```json
{
  "_ref": "dtc:pool/<object-reference>",
  "monitors": ["<monitors>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="dtc-pool-name"></span><span id="dtc:pool.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The DTC Pool display name.</p>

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
GET https://<host>/wapi/v2.13.7/dtc:pool?name=%3Cname%3E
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
  "_ref": "dtc:pool/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-quorum">
<span id="quorum"></span><span id="dtc-pool-quorum"></span><span id="dtc:pool.quorum"></span>

<h3 id="field-quorum"><code>quorum</code></h3>

<p>For availability mode QUORUM, at least this many monitors must report
the resource as up for it to be available</p>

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



#### quorum examples

<div class="field-examples" data-field-example="field-quorum">

Request body example:

```json
{
  "quorum": 10
}
```

Response field example:

```json
{
  "_ref": "dtc:pool/<object-reference>",
  "quorum": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-servers">
<span id="servers"></span><span id="dtc-pool-servers"></span><span id="dtc:pool.servers"></span>

<h3 id="field-servers"><code>servers</code></h3>

<p>The servers related to the pool.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-dtc-server-link">DTC Server link</a> struct array. |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required only when lb_method is set to other than TOPOLOGY.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### servers examples

<div class="field-examples" data-field-example="field-servers">

Request body example:

```json
{
  "servers": ["<servers>"]
}
```

Response field example:

```json
{
  "_ref": "dtc:pool/<object-reference>",
  "servers": ["<servers>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ttl">
<span id="ttl"></span><span id="dtc-pool-ttl"></span><span id="dtc:pool.ttl"></span>

<h3 id="field-ttl"><code>ttl</code></h3>

<p>The Time To Live (TTL) value for the DTC Pool.
A <a href="/reference/glossary/#glossary-uint">32-bit unsigned integer</a> that represents the duration, in seconds,
for which the record is valid (cached).
Zero indicates that the record should not be cached.</p>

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

<p>ttl is associated with the field <a href="/reference/objects/dtc-pool/#dtc-pool-use-ttl">use_ttl</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ttl examples

<div class="field-examples" data-field-example="field-ttl">

Request body example:

```json
{
  "ttl": 10
}
```

Response field example:

```json
{
  "_ref": "dtc:pool/<object-reference>",
  "ttl": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ttl">
<span id="use-ttl"></span><span id="dtc-pool-use-ttl"></span><span id="dtc:pool.use_ttl"></span>

<h3 id="field-use-ttl"><code>use_ttl</code></h3>

<p>Use flag for: ttl</p>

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



#### use_ttl examples

<div class="field-examples" data-field-example="field-use-ttl">

Request body example:

```json
{
  "use_ttl": true
}
```

Response field example:

```json
{
  "_ref": "dtc:pool/<object-reference>",
  "use_ttl": true
}
```

</div>

</section>

## Search-only fields

Every documented legacy search-only field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`status_member`](#field-status-member) | String. | Search-only | No | No | Yes |

<section class="field-detail" aria-labelledby="field-status-member">
<span id="status-member"></span><span id="dtc-pool-status-member"></span><span id="dtc:pool.status_member"></span>

<h3 id="field-status-member"><code>status_member</code></h3>

<p>The name of the status member to search for.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>status_member is a search-only field.</p></div>

#### status_member examples

<div class="field-examples" data-field-example="field-status-member">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/dtc:pool?status_member=%3Cstatus_member%3E
```

</div>

</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-161-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-161-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-161-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-161-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-161-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-161-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-161-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-161-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-161-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-161-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-161-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-161-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-161-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-161-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc:pool?_return_fields=comment%2Cname&_max_results=25"
```

</div>
<div id="tabs-161-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-161-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc:pool?_return_fields=comment%2Cname&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-161-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-161-python-tab" data-language="python">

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
    "dtc:pool",
    params={"_return_fields": "comment,name", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-161-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-161-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/dtc:pool?_return_fields=comment%2Cname&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-161-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-161-go-tab" data-language="go">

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

    object := newWAPIObject("dtc:pool", []string{"comment", "name"}, nil)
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
<div id="tabs-161-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-161-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/dtc:pool", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "comment,name"), ("_max_results", "25")])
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
https://GRID_HOST/wapi/v2.13.7/dtc:pool?comment%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

### Create example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-162-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-162-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-162-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-162-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-162-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-162-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-162-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-162-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-162-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-162-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-162-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-162-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-162-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-162-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "lb_dynamic_ratio_preferred": "<lb_dynamic_ratio_preferred>",   "lb_preferred_method": "<lb_preferred_method>",   "name": "<name>",   "servers": "<servers>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc:pool"
```

</div>
<div id="tabs-162-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-162-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "lb_dynamic_ratio_preferred": "<lb_dynamic_ratio_preferred>",   "lb_preferred_method": "<lb_preferred_method>",   "name": "<name>",   "servers": "<servers>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc:pool"
```

</div>
<div id="tabs-162-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-162-python-tab" data-language="python">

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
  "lb_dynamic_ratio_preferred": "<lb_dynamic_ratio_preferred>",
  "lb_preferred_method": "<lb_preferred_method>",
  "name": "<name>",
  "servers": "<servers>"
}

# Create operations target the object collection endpoint.
response = wapi.post("dtc:pool", json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-162-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-162-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "lb_dynamic_ratio_preferred": "<lb_dynamic_ratio_preferred>",
  "lb_preferred_method": "<lb_preferred_method>",
  "name": "<name>",
  "servers": "<servers>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/dtc:pool"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-162-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-162-go-tab" data-language="go">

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
  "lb_dynamic_ratio_preferred": "<lb_dynamic_ratio_preferred>",
  "lb_preferred_method": "<lb_preferred_method>",
  "name": "<name>",
  "servers": "<servers>"
}`
    payload := map[string]interface{}{}
    if err := json.Unmarshal([]byte(payloadJSON), &payload); err != nil {
        panic(err)
    }

    object := newWAPIObject("dtc:pool", nil, payload)
    ref, err := conn.CreateObject(object)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-162-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-162-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/dtc:pool", host);
    let payload: Value = serde_json::from_str(r#"{
  "lb_dynamic_ratio_preferred": "<lb_dynamic_ratio_preferred>",
  "lb_preferred_method": "<lb_preferred_method>",
  "name": "<name>",
  "servers": "<servers>"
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
<button id="tabs-163-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-163-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-163-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-163-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-163-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-163-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-163-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-163-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-163-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-163-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-163-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-163-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-163-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-163-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "auto_consolidated_monitors": true,   "availability": "<availability>" }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-163-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-163-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "auto_consolidated_monitors": true,   "availability": "<availability>" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-163-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-163-python-tab" data-language="python">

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
  "auto_consolidated_monitors": True,
  "availability": "<availability>"
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-163-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-163-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "auto_consolidated_monitors": true,
  "availability": "<availability>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-163-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-163-go-tab" data-language="go">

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
  "auto_consolidated_monitors": true,
  "availability": "<availability>"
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
<div id="tabs-163-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-163-rust-tab" data-language="rust">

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
  "auto_consolidated_monitors": true,
  "availability": "<availability>"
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
<button id="tabs-164-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-164-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-164-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-164-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-164-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-164-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-164-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-164-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-164-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-164-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-164-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-164-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-164-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-164-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-164-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-164-bash-tab" data-language="bash">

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
<div id="tabs-164-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-164-python-tab" data-language="python">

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
<div id="tabs-164-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-164-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-164-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-164-go-tab" data-language="go">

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
<div id="tabs-164-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-164-rust-tab" data-language="rust">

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
    "_ref": "dtc:pool/<object-reference>",
    "auto_consolidated_monitors": true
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
<tr class="row-even"><td><p>auto_consolidated_monitors</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>availability</p></td>
<td><p>String</p></td>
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
<tr class="row-odd"><td><p>consolidated_monitors</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>disable</p></td>
<td><p>Bool</p></td>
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
<tr class="row-even"><td><p>health</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>lb_alternate_method</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>lb_alternate_topology</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>lb_dynamic_ratio_alternate</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>lb_dynamic_ratio_preferred</p></td>
<td><p>struct</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>lb_preferred_method</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>lb_preferred_topology</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>monitors</p></td>
<td><p>obj</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>quorum</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>servers</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ttl</p></td>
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

<section id="search-only-fields-list">
<h2>Search-only Fields List</h2>
<table class="docutils align-default">
<colgroup>
<col />
<col />
<col />
</colgroup>
<thead>
<tr class="row-odd"><th class="head"><p>Field</p></th>
<th class="head"><p>Type</p></th>
<th class="head"><p>Search</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even"><td><p>status_member</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
</tbody>
</table>
</section>
