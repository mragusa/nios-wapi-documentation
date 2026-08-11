---
layout: "layouts/object.njk"
title: "dtc:lbdn : DTC LBDN object."
objectName: "dtc:lbdn"
objectTitle: "DTC LBDN object"
description: "Load Balanced Domain Name (LBDN) is a Load balanced domain name record type, which is served by Infoblox Name Servers. LBDN is a qualified domain name associated with a specific service such as ftp.abc.com or www.abc.com."
sourcePath: "objects/dtc.lbdn.html"
permalink: "/reference/objects/dtc-lbdn/index.html"
---

<span id="module-dtc:lbdn"></span><span id="dtc-lbdn-dtc-lbdn-object"></span>

## Object reference

<p>References to dtc:lbdn are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of a DTC LBDN object reference has the following components:</p>
<blockquote><ul>
<li><p>Name of DTC LBDN</p></li>
</ul>
</blockquote>
<p>Example: dtc:lbdn/ZG5zLm5ldHdvcmtfdmlldyQxMTk:DTCLBDN1</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/dtc:lbdn` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/dtc:lbdn` | Create operation against the object collection. Request body contains writable fields. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |
| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.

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

- `lb_method`
- `name`
- `pools`
- `topology`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`auth_zones`](#field-auth-zones) | A/An <a href="#legacy-link">zone_auth</a> object array.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | Yes | No |
| [`auto_consolidated_monitors`](#field-auto-consolidated-monitors) | Bool. | Optional/conditional | Yes | Yes | No |
| [`comment`](#field-comment) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`disable`](#field-disable) | Bool. | Optional/conditional | Yes | Yes | No |
| [`extattrs`](#field-extattrs) | Extensible attributes.</p> <p>This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. | Optional/conditional | Yes | Yes | Yes |
| [`health`](#field-health) | A/An <a href="/reference/structs/#struct-dtc-health">Health information</a> struct. | Optional/conditional | Yes | No | No |
| [`lb_method`](#field-lb-method) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>GLOBAL_AVAILABILITY</p></li> <li><p>RATIO</p></li> <li><p>ROUND_ROBIN</p></li> <li><p>SOURCE_IP_HASH</p></li> <li><p>TOPOLOGY</p></li> </ul> </dd> </dl> | Required | Yes | Yes | No |
| [`name`](#field-name) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`patterns`](#field-patterns) | String array. | Optional/conditional | Yes | Yes | No |
| [`persistence`](#field-persistence) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`pools`](#field-pools) | A/An <a href="/reference/structs/#struct-dtc-pool-link">DTC Pool link</a> struct array. | Required | Yes | Yes | No |
| [`priority`](#field-priority) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`topology`](#field-topology) | String.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Required | Yes | Yes | No |
| [`ttl`](#field-ttl) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`types`](#field-types) | <p>Enum values array.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>A</p></li> <li><p>AAAA</p></li> <li><p>CNAME</p></li> <li><p>NAPTR</p></li> <li><p>SRV</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`use_ttl`](#field-use-ttl) | Bool. | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-auth-zones">
<span id="auth-zones"></span><span id="dtc-lbdn-auth-zones"></span><span id="dtc:lbdn.auth_zones"></span>

<h3 id="field-auth-zones"><code>auth_zones</code></h3>

<p>List of linked auth zones.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="#legacy-link">zone_auth</a> object array.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### auth_zones examples

<div class="field-examples" data-field-example="field-auth-zones">

Request body example:

```json
{
  "auth_zones": ["<auth_zones>"]
}
```

Response field example:

```json
{
  "_ref": "dtc:lbdn/<object-reference>",
  "auth_zones": ["<auth_zones>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-auto-consolidated-monitors">
<span id="auto-consolidated-monitors"></span><span id="dtc-lbdn-auto-consolidated-monitors"></span><span id="dtc:lbdn.auto_consolidated_monitors"></span>

<h3 id="field-auto-consolidated-monitors"><code>auto_consolidated_monitors</code></h3>

<p>Flag for enabling auto managing DTC Consolidated Monitors
on related DTC Pools.</p>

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
  "_ref": "dtc:lbdn/<object-reference>",
  "auto_consolidated_monitors": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="dtc-lbdn-comment"></span><span id="dtc:lbdn.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>Comment for the DTC LBDN; maximum 256 characters.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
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

<div class="field-notes"><strong>Additional notes:</strong>

<p>The comment is part of the base object.</p></div>

#### comment examples

<div class="field-examples" data-field-example="field-comment">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/dtc:lbdn?comment=%3Ccomment%3E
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
  "_ref": "dtc:lbdn/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disable">
<span id="disable"></span><span id="dtc-lbdn-disable"></span><span id="dtc:lbdn.disable"></span>

<h3 id="field-disable"><code>disable</code></h3>

<p>Determines whether the DTC LBDN is disabled or not. When this is set
to False, the fixed address is enabled.</p>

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
  "_ref": "dtc:lbdn/<object-reference>",
  "disable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-extattrs">
<span id="extattrs"></span><span id="dtc-lbdn-extattrs"></span><span id="dtc:lbdn.extattrs"></span>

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
GET https://<host>/wapi/v2.13.7/dtc:lbdn?extattrs=%3Cextattrs%3E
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
  "_ref": "dtc:lbdn/<object-reference>",
  "extattrs": "<extattrs>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-health">
<span id="health"></span><span id="dtc-lbdn-health"></span><span id="dtc:lbdn.health"></span>

<h3 id="field-health"><code>health</code></h3>

<p>The LBDN health information.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-dtc-health">Health information</a> struct. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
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
  "_ref": "dtc:lbdn/<object-reference>",
  "health": {"value":"<health>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-lb-method">
<span id="lb-method"></span><span id="dtc-lbdn-lb-method"></span><span id="dtc:lbdn.lb_method"></span>

<h3 id="field-lb-method"><code>lb_method</code></h3>

<p>The load balancing method. Used to select pool.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>GLOBAL_AVAILABILITY</p></li> <li><p>RATIO</p></li> <li><p>ROUND_ROBIN</p></li> <li><p>SOURCE_IP_HASH</p></li> <li><p>TOPOLOGY</p></li> </ul> </dd> </dl> |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### lb_method examples

<div class="field-examples" data-field-example="field-lb-method">

Request body example:

```json
{
  "lb_method": "<lb_method>"
}
```

Response field example:

```json
{
  "_ref": "dtc:lbdn/<object-reference>",
  "lb_method": "<lb_method>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="dtc-lbdn-name"></span><span id="dtc:lbdn.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The display name of the DTC LBDN, not DNS related.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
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
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The name is part of the base object.</p></div>

#### name examples

<div class="field-examples" data-field-example="field-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/dtc:lbdn?name=%3Cname%3E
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
  "_ref": "dtc:lbdn/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-patterns">
<span id="patterns"></span><span id="dtc-lbdn-patterns"></span><span id="dtc:lbdn.patterns"></span>

<h3 id="field-patterns"><code>patterns</code></h3>

<p>LBDN wildcards for pattern match.</p>

| Attribute | Value |
|---|---|
| Type | String array. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### patterns examples

<div class="field-examples" data-field-example="field-patterns">

Request body example:

```json
{
  "patterns": ["<patterns>"]
}
```

Response field example:

```json
{
  "_ref": "dtc:lbdn/<object-reference>",
  "patterns": ["<patterns>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-persistence">
<span id="persistence"></span><span id="dtc-lbdn-persistence"></span><span id="dtc:lbdn.persistence"></span>

<h3 id="field-persistence"><code>persistence</code></h3>

<p>Maximum time, in seconds, for which client specific LBDN responses
will be cached. Zero specifies no caching.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 0 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>0</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### persistence examples

<div class="field-examples" data-field-example="field-persistence">

Request body example:

```json
{
  "persistence": 10
}
```

Response field example:

```json
{
  "_ref": "dtc:lbdn/<object-reference>",
  "persistence": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-pools">
<span id="pools"></span><span id="dtc-lbdn-pools"></span><span id="dtc:lbdn.pools"></span>

<h3 id="field-pools"><code>pools</code></h3>

<p>Pools linked to LBDN.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-dtc-pool-link">DTC Pool link</a> struct array. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required only when lb_method is set to other than TOPOLOGY.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### pools examples

<div class="field-examples" data-field-example="field-pools">

Request body example:

```json
{
  "pools": ["<pools>"]
}
```

Response field example:

```json
{
  "_ref": "dtc:lbdn/<object-reference>",
  "pools": ["<pools>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-priority">
<span id="priority"></span><span id="dtc-lbdn-priority"></span><span id="dtc:lbdn.priority"></span>

<h3 id="field-priority"><code>priority</code></h3>

<p>The LBDN pattern match priority for “overlapping” DTC LBDN objects.
LBDNs are “overlapping” if they are simultaneously assigned to a
zone and have patterns that can match the same FQDN. The matching
LBDN with highest priority (lowest ordinal) will be used.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 1 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>1</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### priority examples

<div class="field-examples" data-field-example="field-priority">

Request body example:

```json
{
  "priority": 10
}
```

Response field example:

```json
{
  "_ref": "dtc:lbdn/<object-reference>",
  "priority": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-topology">
<span id="topology"></span><span id="dtc-lbdn-topology"></span><span id="dtc:lbdn.topology"></span>

<h3 id="field-topology"><code>topology</code></h3>

<p>The topology rules for TOPOLOGY method.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required only when lb_method is set to TOPOLOGY.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### topology examples

<div class="field-examples" data-field-example="field-topology">

Request body example:

```json
{
  "topology": "<topology>"
}
```

Response field example:

```json
{
  "_ref": "dtc:lbdn/<object-reference>",
  "topology": "<topology>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ttl">
<span id="ttl"></span><span id="dtc-lbdn-ttl"></span><span id="dtc:lbdn.ttl"></span>

<h3 id="field-ttl"><code>ttl</code></h3>

<p>The Time To Live (TTL) value for the DTC LBDN.
A <a href="/reference/glossary/#glossary-uint">32-bit unsigned integer</a> that represents the duration, in seconds,
for which the record is valid (cached).
Zero indicates that the record should not be cached.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>ttl is associated with the field <a href="/reference/objects/dtc-lbdn/#dtc-lbdn-use-ttl">use_ttl</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "dtc:lbdn/<object-reference>",
  "ttl": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-types">
<span id="types"></span><span id="dtc-lbdn-types"></span><span id="dtc:lbdn.types"></span>

<h3 id="field-types"><code>types</code></h3>

<p>The list of resource record types supported by LBDN.</p>

| Attribute | Value |
|---|---|
| Type | <p>Enum values array.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>A</p></li> <li><p>AAAA</p></li> <li><p>CNAME</p></li> <li><p>NAPTR</p></li> <li><p>SRV</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | [‘A’, ‘AAAA’] |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>[‘A’, ‘AAAA’]</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### types examples

<div class="field-examples" data-field-example="field-types">

Request body example:

```json
{
  "types": ["<types>"]
}
```

Response field example:

```json
{
  "_ref": "dtc:lbdn/<object-reference>",
  "types": ["<types>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ttl">
<span id="use-ttl"></span><span id="dtc-lbdn-use-ttl"></span><span id="dtc:lbdn.use_ttl"></span>

<h3 id="field-use-ttl"><code>use_ttl</code></h3>

<p>Use flag for: ttl</p>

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
  "_ref": "dtc:lbdn/<object-reference>",
  "use_ttl": true
}
```

</div>

</section>

## Search-only fields

Every documented legacy search-only field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`fqdn`](#field-fqdn) | String. | Search-only | No | No | Yes |
| [`status_member`](#field-status-member) | String. | Search-only | No | No | Yes |

<section class="field-detail" aria-labelledby="field-fqdn">
<span id="fqdn"></span><span id="dtc-lbdn-fqdn"></span><span id="dtc:lbdn.fqdn"></span>

<h3 id="field-fqdn"><code>fqdn</code></h3>

<p>The FQDN of the DTC LBDN.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>fqdn is a search-only field.</p></div>

#### fqdn examples

<div class="field-examples" data-field-example="field-fqdn">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/dtc:lbdn?fqdn=%3Cfqdn%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-status-member">
<span id="status-member"></span><span id="dtc-lbdn-status-member"></span><span id="dtc:lbdn.status_member"></span>

<h3 id="field-status-member"><code>status_member</code></h3>

<p>The grid member name to search for.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>status_member is a search-only field.</p></div>

#### status_member examples

<div class="field-examples" data-field-example="field-status-member">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/dtc:lbdn?status_member=%3Cstatus_member%3E
```

</div>

</section>

## Examples

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-131-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-131-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-131-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-131-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-131-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-131-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-131-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-131-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-131-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-131-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-131-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-131-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-131-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-131-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc:lbdn?_return_fields=comment%2Cname&_max_results=25"
```

</div>
<div id="tabs-131-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-131-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc:lbdn?_return_fields=comment%2Cname&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-131-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-131-python-tab" data-language="python">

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
url = f"https://{host}/wapi/v2.13.7/dtc:lbdn"
params = {"_return_fields": "comment,name", "_max_results": 25}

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
<div id="tabs-131-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-131-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/dtc:lbdn?_return_fields=comment%2Cname&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-131-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-131-go-tab" data-language="go">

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

    endpoint := url.URL{Scheme: "https", Host: host, Path: "/wapi/v2.13.7/dtc:lbdn"}
    query := endpoint.Query()
    query.Set("_return_fields", "comment,name")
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
<div id="tabs-131-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-131-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/dtc:lbdn", host);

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

### Create example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-132-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-132-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-132-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-132-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-132-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-132-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-132-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-132-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-132-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-132-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-132-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-132-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-132-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-132-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "lb_method": "<lb_method>",   "name": "<name>",   "pools": "<pools>",   "topology": "<topology>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc:lbdn"
```

</div>
<div id="tabs-132-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-132-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "lb_method": "<lb_method>",   "name": "<name>",   "pools": "<pools>",   "topology": "<topology>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc:lbdn"
```

</div>
<div id="tabs-132-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-132-python-tab" data-language="python">

```python
import os
import requests

# Replace placeholder payload values with valid data for your Grid.
payload = {
  "lb_method": "<lb_method>",
  "name": "<name>",
  "pools": "<pools>",
  "topology": "<topology>"
}

# Create requests target the object collection endpoint.
response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/dtc:lbdn",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-132-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-132-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "lb_method": "<lb_method>",
  "name": "<name>",
  "pools": "<pools>",
  "topology": "<topology>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/dtc:lbdn"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-132-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-132-go-tab" data-language="go">

```go
package main

import (
    "bytes"
    "context"
    "encoding/json"
    "fmt"
    "net/http"
    "os"
    "time"
)

func main() {
    host := os.Getenv("WAPI_HOST")
    username := os.Getenv("WAPI_USERNAME")
    password := os.Getenv("WAPI_PASSWORD")
    payload := []byte(`{
  "lb_method": "<lb_method>",
  "name": "<name>",
  "pools": "<pools>",
  "topology": "<topology>"
}`)

    ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
    defer cancel()

    req, err := http.NewRequestWithContext(ctx, http.MethodPost, "https://"+host+"/wapi/v2.13.7/dtc:lbdn", bytes.NewReader(payload))
    if err != nil {
        panic(err)
    }
    req.SetBasicAuth(username, password)
    req.Header.Set("Accept", "application/json")
    req.Header.Set("Content-Type", "application/json")

    resp, err := http.DefaultClient.Do(req)
    if err != nil {
        panic(err)
    }
    defer resp.Body.Close()
    if resp.StatusCode >= 300 {
        panic(fmt.Sprintf("WAPI request failed: %s", resp.Status))
    }

    var data any
    if err := json.NewDecoder(resp.Body).Decode(&data); err == nil {
        output, _ := json.MarshalIndent(data, "", "  ")
        fmt.Println(string(output))
    }
}
```

</div>
<div id="tabs-132-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-132-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/dtc:lbdn", host);
    let payload: Value = serde_json::from_str(r#"{
  "lb_method": "<lb_method>",
  "name": "<name>",
  "pools": "<pools>",
  "topology": "<topology>"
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
<button id="tabs-133-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-133-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-133-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-133-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-133-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-133-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-133-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-133-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-133-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-133-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-133-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-133-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-133-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-133-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "auth_zones": ["<auth_zones>"],   "auto_consolidated_monitors": true }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-133-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-133-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "auth_zones": ["<auth_zones>"],   "auto_consolidated_monitors": true }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-133-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-133-python-tab" data-language="python">

```python
import os
import requests

# PUT requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search.
payload = {
  "auth_zones": ["<auth_zones>"],
  "auto_consolidated_monitors": True
}

response = requests.put(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/<object-reference>",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-133-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-133-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "auth_zones": ["<auth_zones>"],
  "auto_consolidated_monitors": true
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-133-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-133-go-tab" data-language="go">

```go
package main

import (
    "bytes"
    "context"
    "encoding/json"
    "fmt"
    "net/http"
    "os"
    "time"
)

func main() {
    host := os.Getenv("WAPI_HOST")
    username := os.Getenv("WAPI_USERNAME")
    password := os.Getenv("WAPI_PASSWORD")
    payload := []byte(`{
  "auth_zones": ["<auth_zones>"],
  "auto_consolidated_monitors": true
}`)

    ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
    defer cancel()

    req, err := http.NewRequestWithContext(ctx, http.MethodPut, "https://"+host+"/wapi/v2.13.7/<object-reference>", bytes.NewReader(payload))
    if err != nil {
        panic(err)
    }
    req.SetBasicAuth(username, password)
    req.Header.Set("Accept", "application/json")
    req.Header.Set("Content-Type", "application/json")

    resp, err := http.DefaultClient.Do(req)
    if err != nil {
        panic(err)
    }
    defer resp.Body.Close()
    if resp.StatusCode >= 300 {
        panic(fmt.Sprintf("WAPI request failed: %s", resp.Status))
    }

    var data any
    if err := json.NewDecoder(resp.Body).Decode(&data); err == nil {
        output, _ := json.MarshalIndent(data, "", "  ")
        fmt.Println(string(output))
    }
}
```

</div>
<div id="tabs-133-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-133-rust-tab" data-language="rust">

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
  "auth_zones": ["<auth_zones>"],
  "auto_consolidated_monitors": true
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
<button id="tabs-134-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-134-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-134-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-134-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-134-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-134-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-134-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-134-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-134-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-134-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-134-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-134-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-134-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-134-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-134-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-134-bash-tab" data-language="bash">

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
<div id="tabs-134-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-134-python-tab" data-language="python">

```python
import os
import requests

# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
# Delete only references created or approved for your test workflow.
response = requests.delete(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/<object-reference>",
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    headers={"Accept": "application/json"},
    timeout=30,
)
response.raise_for_status()
print(response.text)
```

</div>
<div id="tabs-134-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-134-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-134-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-134-go-tab" data-language="go">

```go
package main

import (
    "context"
    "fmt"
    "net/http"
    "os"
    "time"
)

func main() {
    host := os.Getenv("WAPI_HOST")
    username := os.Getenv("WAPI_USERNAME")
    password := os.Getenv("WAPI_PASSWORD")

    ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
    defer cancel()

    req, err := http.NewRequestWithContext(ctx, http.MethodDelete, "https://"+host+"/wapi/v2.13.7/<object-reference>", nil)
    if err != nil {
        panic(err)
    }
    req.SetBasicAuth(username, password)

    resp, err := http.DefaultClient.Do(req)
    if err != nil {
        panic(err)
    }
    defer resp.Body.Close()
    if resp.StatusCode >= 300 {
        panic(fmt.Sprintf("WAPI request failed: %s", resp.Status))
    }
}
```

</div>
<div id="tabs-134-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-134-rust-tab" data-language="rust">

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
    "_ref": "dtc:lbdn/<object-reference>",
    "auth_zones": ["<auth_zones>"]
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
<tr class="row-even"><td><p>auth_zones</p></td>
<td><p>[obj]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>auto_consolidated_monitors</p></td>
<td><p>Bool</p></td>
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
<tr class="row-even"><td><p>extattrs</p></td>
<td><p>Extattr</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>ext</p></td>
</tr>
<tr class="row-odd"><td><p>health</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>lb_method</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>patterns</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>persistence</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>pools</p></td>
<td><p>[struct]</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>priority</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>topology</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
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
<tr class="row-even"><td><p>types</p></td>
<td><p>[Enum]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ttl</p></td>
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
<tr class="row-even"><td><p>fqdn</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>status_member</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
