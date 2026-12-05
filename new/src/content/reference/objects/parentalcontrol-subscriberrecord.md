---
layout: "layouts/object.njk"
title: "parentalcontrol:subscriberrecord : Parental control subscriber record object."
objectName: "parentalcontrol:subscriberrecord"
objectTitle: "Parental control subscriber record object"
description: "This object represents a set of parental control properties for subscriber record."
sourcePath: "objects/parentalcontrol.subscriberrecord.html"
permalink: "/reference/objects/parentalcontrol-subscriberrecord/index.html"
---

<span id="module-parentalcontrol:subscriberrecord"></span><span id="parentalcontrol-subscriberrecord-parental-control-subscriber-record-object"></span>

## Object reference

<p>References to parentalcontrol:subscriberrecord are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>IP/Prefix/LocalId/IPSD</em> part of the subscriberrecord object
reference has the following components:</p>
<blockquote><ul>
<li><p>IP: IP Address of the subscriberrecord.</p></li>
<li><p>Prefix: Prefix length for IP Address of the subscriberrecord.</p></li>
<li><p>LocalId: Local Id of the subscriberrecord.</p></li>
<li><p>IPSD: IP Address Space Discriminator of the subscriberrecord.</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><dl>
<dt>“parentalcontrol:subscriberrecord/</dt><dd><dl>
<dt>MTAuMTAuMTAuMTAkMzIkYTBiMGMwZDBlMGYwJEJMUg:10.10.10.10/32/</dt><dd><p>a0b0c0d0e0f0/BLR”</p>
</dd>
</dl>
</dd>
</dl>
</dd>
</dl>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/parentalcontrol:subscriberrecord` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/parentalcontrol:subscriberrecord` | Create operation against the object collection. Request body contains writable fields. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |
| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are omitted from this table.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Global search (searches via <a href="#legacy-link">the search object</a>)</p></li>
<li><p>Scheduling</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

- `ip_addr`
- `ipsd`
- `localid`
- `prefix`
- `site`
- `subscriber_id`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`accounting_session_id`](#field-accounting-session-id) | String. | Optional/conditional | Yes | Yes | No |
| [`alt_ip_addr`](#field-alt-ip-addr) | String. | Optional/conditional | Yes | Yes | No |
| [`ans0`](#field-ans0) | String. | Optional/conditional | Yes | Yes | No |
| [`ans1`](#field-ans1) | String. | Optional/conditional | Yes | Yes | No |
| [`ans2`](#field-ans2) | String. | Optional/conditional | Yes | Yes | No |
| [`ans3`](#field-ans3) | String. | Optional/conditional | Yes | Yes | No |
| [`ans4`](#field-ans4) | String. | Optional/conditional | Yes | Yes | No |
| [`black_list`](#field-black-list) | String. | Optional/conditional | Yes | Yes | No |
| [`bwflag`](#field-bwflag) | Bool. | Optional/conditional | Yes | Yes | No |
| [`dynamic_category_policy`](#field-dynamic-category-policy) | Bool. | Optional/conditional | Yes | Yes | No |
| [`flags`](#field-flags) | String. | Optional/conditional | Yes | Yes | No |
| [`ip_addr`](#field-ip-addr) | String. | Required | Yes | Yes | Yes |
| [`ipsd`](#field-ipsd) | String. | Required | Yes | Yes | Yes |
| [`localid`](#field-localid) | String. | Required | Yes | Yes | Yes |
| [`nas_contextual`](#field-nas-contextual) | String. | Optional/conditional | Yes | Yes | No |
| [`op_code`](#field-op-code) | String. | Optional/conditional | Yes | Yes | No |
| [`parental_control_policy`](#field-parental-control-policy) | String. | Optional/conditional | Yes | Yes | No |
| [`prefix`](#field-prefix) | Unsigned integer. | Required | Yes | Yes | Yes |
| [`proxy_all`](#field-proxy-all) | Bool. | Optional/conditional | Yes | Yes | No |
| [`site`](#field-site) | String. | Required | Yes | Yes | Yes |
| [`subscriber_id`](#field-subscriber-id) | String. | Required | Yes | Yes | Yes |
| [`subscriber_secure_policy`](#field-subscriber-secure-policy) | String. | Optional/conditional | Yes | Yes | No |
| [`unknown_category_policy`](#field-unknown-category-policy) | Bool. | Optional/conditional | Yes | Yes | No |
| [`white_list`](#field-white-list) | String. | Optional/conditional | Yes | Yes | No |
| [`wpc_category_policy`](#field-wpc-category-policy) | String. | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-accounting-session-id">
<span id="accounting-session-id"></span><span id="parentalcontrol-subscriberrecord-accounting-session-id"></span><span id="parentalcontrol:subscriberrecord.accounting_session_id"></span>

<h3 id="field-accounting-session-id"><code>accounting_session_id</code></h3>

<p>accounting_session_id</p>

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

<p>The accounting_session_id is part of the base object.</p></div>

#### accounting_session_id examples

<div class="field-examples" data-field-example="field-accounting-session-id">

Request body example:

```json
{
  "accounting_session_id": "<accounting_session_id>"
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriberrecord/<object-reference>",
  "accounting_session_id": "<accounting_session_id>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-alt-ip-addr">
<span id="alt-ip-addr"></span><span id="parentalcontrol-subscriberrecord-alt-ip-addr"></span><span id="parentalcontrol:subscriberrecord.alt_ip_addr"></span>

<h3 id="field-alt-ip-addr"><code>alt_ip_addr</code></h3>

<p>alt_ip_addr</p>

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



#### alt_ip_addr examples

<div class="field-examples" data-field-example="field-alt-ip-addr">

Request body example:

```json
{
  "alt_ip_addr": "192.0.2.10"
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriberrecord/<object-reference>",
  "alt_ip_addr": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ans0">
<span id="ans0"></span><span id="parentalcontrol-subscriberrecord-ans0"></span><span id="parentalcontrol:subscriberrecord.ans0"></span>

<h3 id="field-ans0"><code>ans0</code></h3>

<p>ans0</p>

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



#### ans0 examples

<div class="field-examples" data-field-example="field-ans0">

Request body example:

```json
{
  "ans0": "<ans0>"
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriberrecord/<object-reference>",
  "ans0": "<ans0>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ans1">
<span id="ans1"></span><span id="parentalcontrol-subscriberrecord-ans1"></span><span id="parentalcontrol:subscriberrecord.ans1"></span>

<h3 id="field-ans1"><code>ans1</code></h3>

<p>ans1</p>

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



#### ans1 examples

<div class="field-examples" data-field-example="field-ans1">

Request body example:

```json
{
  "ans1": "<ans1>"
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriberrecord/<object-reference>",
  "ans1": "<ans1>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ans2">
<span id="ans2"></span><span id="parentalcontrol-subscriberrecord-ans2"></span><span id="parentalcontrol:subscriberrecord.ans2"></span>

<h3 id="field-ans2"><code>ans2</code></h3>

<p>ans2</p>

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



#### ans2 examples

<div class="field-examples" data-field-example="field-ans2">

Request body example:

```json
{
  "ans2": "<ans2>"
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriberrecord/<object-reference>",
  "ans2": "<ans2>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ans3">
<span id="ans3"></span><span id="parentalcontrol-subscriberrecord-ans3"></span><span id="parentalcontrol:subscriberrecord.ans3"></span>

<h3 id="field-ans3"><code>ans3</code></h3>

<p>ans3</p>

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



#### ans3 examples

<div class="field-examples" data-field-example="field-ans3">

Request body example:

```json
{
  "ans3": "<ans3>"
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriberrecord/<object-reference>",
  "ans3": "<ans3>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ans4">
<span id="ans4"></span><span id="parentalcontrol-subscriberrecord-ans4"></span><span id="parentalcontrol:subscriberrecord.ans4"></span>

<h3 id="field-ans4"><code>ans4</code></h3>

<p>ans4</p>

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



#### ans4 examples

<div class="field-examples" data-field-example="field-ans4">

Request body example:

```json
{
  "ans4": "<ans4>"
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriberrecord/<object-reference>",
  "ans4": "<ans4>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-black-list">
<span id="black-list"></span><span id="parentalcontrol-subscriberrecord-black-list"></span><span id="parentalcontrol:subscriberrecord.black_list"></span>

<h3 id="field-black-list"><code>black_list</code></h3>

<p>black_list</p>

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



#### black_list examples

<div class="field-examples" data-field-example="field-black-list">

Request body example:

```json
{
  "black_list": "<black_list>"
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriberrecord/<object-reference>",
  "black_list": "<black_list>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-bwflag">
<span id="bwflag"></span><span id="parentalcontrol-subscriberrecord-bwflag"></span><span id="parentalcontrol:subscriberrecord.bwflag"></span>

<h3 id="field-bwflag"><code>bwflag</code></h3>

<p>bwflag</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### bwflag examples

<div class="field-examples" data-field-example="field-bwflag">

Request body example:

```json
{
  "bwflag": true
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriberrecord/<object-reference>",
  "bwflag": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dynamic-category-policy">
<span id="dynamic-category-policy"></span><span id="parentalcontrol-subscriberrecord-dynamic-category-policy"></span><span id="parentalcontrol:subscriberrecord.dynamic_category_policy"></span>

<h3 id="field-dynamic-category-policy"><code>dynamic_category_policy</code></h3>

<p>dynamic_category_policy</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### dynamic_category_policy examples

<div class="field-examples" data-field-example="field-dynamic-category-policy">

Request body example:

```json
{
  "dynamic_category_policy": true
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriberrecord/<object-reference>",
  "dynamic_category_policy": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-flags">
<span id="flags"></span><span id="parentalcontrol-subscriberrecord-flags"></span><span id="parentalcontrol:subscriberrecord.flags"></span>

<h3 id="field-flags"><code>flags</code></h3>

<p>flags</p>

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



#### flags examples

<div class="field-examples" data-field-example="field-flags">

Request body example:

```json
{
  "flags": "<flags>"
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriberrecord/<object-reference>",
  "flags": "<flags>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ip-addr">
<span id="ip-addr"></span><span id="parentalcontrol-subscriberrecord-ip-addr"></span><span id="parentalcontrol:subscriberrecord.ip_addr"></span>

<h3 id="field-ip-addr"><code>ip_addr</code></h3>

<p>ip_addr</p>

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
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The ip_addr is part of the base object.</p></div>

#### ip_addr examples

<div class="field-examples" data-field-example="field-ip-addr">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/parentalcontrol:subscriberrecord?ip_addr=%3Cip_addr%3E
```

Request body example:

```json
{
  "ip_addr": "192.0.2.10"
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriberrecord/<object-reference>",
  "ip_addr": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipsd">
<span id="ipsd"></span><span id="parentalcontrol-subscriberrecord-ipsd"></span><span id="parentalcontrol:subscriberrecord.ipsd"></span>

<h3 id="field-ipsd"><code>ipsd</code></h3>

<p>ipsd</p>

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
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The ipsd is part of the base object.</p></div>

#### ipsd examples

<div class="field-examples" data-field-example="field-ipsd">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/parentalcontrol:subscriberrecord?ipsd=%3Cipsd%3E
```

Request body example:

```json
{
  "ipsd": "<ipsd>"
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriberrecord/<object-reference>",
  "ipsd": "<ipsd>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-localid">
<span id="localid"></span><span id="parentalcontrol-subscriberrecord-localid"></span><span id="parentalcontrol:subscriberrecord.localid"></span>

<h3 id="field-localid"><code>localid</code></h3>

<p>localid</p>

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
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The localid is part of the base object.</p></div>

#### localid examples

<div class="field-examples" data-field-example="field-localid">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/parentalcontrol:subscriberrecord?localid=%3Clocalid%3E
```

Request body example:

```json
{
  "localid": "<localid>"
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriberrecord/<object-reference>",
  "localid": "<localid>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-nas-contextual">
<span id="nas-contextual"></span><span id="parentalcontrol-subscriberrecord-nas-contextual"></span><span id="parentalcontrol:subscriberrecord.nas_contextual"></span>

<h3 id="field-nas-contextual"><code>nas_contextual</code></h3>

<p>nas_contextual</p>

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



#### nas_contextual examples

<div class="field-examples" data-field-example="field-nas-contextual">

Request body example:

```json
{
  "nas_contextual": "<nas_contextual>"
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriberrecord/<object-reference>",
  "nas_contextual": "<nas_contextual>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-op-code">
<span id="op-code"></span><span id="parentalcontrol-subscriberrecord-op-code"></span><span id="parentalcontrol:subscriberrecord.op_code"></span>

<h3 id="field-op-code"><code>op_code</code></h3>

<p>op_code</p>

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



#### op_code examples

<div class="field-examples" data-field-example="field-op-code">

Request body example:

```json
{
  "op_code": "<op_code>"
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriberrecord/<object-reference>",
  "op_code": "<op_code>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-parental-control-policy">
<span id="parental-control-policy"></span><span id="parentalcontrol-subscriberrecord-parental-control-policy"></span><span id="parentalcontrol:subscriberrecord.parental_control_policy"></span>

<h3 id="field-parental-control-policy"><code>parental_control_policy</code></h3>

<p>parental_control_policy</p>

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



#### parental_control_policy examples

<div class="field-examples" data-field-example="field-parental-control-policy">

Request body example:

```json
{
  "parental_control_policy": "<parental_control_policy>"
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriberrecord/<object-reference>",
  "parental_control_policy": "<parental_control_policy>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-prefix">
<span id="prefix"></span><span id="parentalcontrol-subscriberrecord-prefix"></span><span id="parentalcontrol:subscriberrecord.prefix"></span>

<h3 id="field-prefix"><code>prefix</code></h3>

<p>prefix</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The prefix is part of the base object.</p></div>

#### prefix examples

<div class="field-examples" data-field-example="field-prefix">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/parentalcontrol:subscriberrecord?prefix=%3Cprefix%3E
```

Request body example:

```json
{
  "prefix": 10
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriberrecord/<object-reference>",
  "prefix": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-proxy-all">
<span id="proxy-all"></span><span id="parentalcontrol-subscriberrecord-proxy-all"></span><span id="parentalcontrol:subscriberrecord.proxy_all"></span>

<h3 id="field-proxy-all"><code>proxy_all</code></h3>

<p>proxy_all</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### proxy_all examples

<div class="field-examples" data-field-example="field-proxy-all">

Request body example:

```json
{
  "proxy_all": true
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriberrecord/<object-reference>",
  "proxy_all": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-site">
<span id="site"></span><span id="parentalcontrol-subscriberrecord-site"></span><span id="parentalcontrol:subscriberrecord.site"></span>

<h3 id="field-site"><code>site</code></h3>

<p>site</p>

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
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The site is part of the base object.</p></div>

#### site examples

<div class="field-examples" data-field-example="field-site">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/parentalcontrol:subscriberrecord?site=%3Csite%3E
```

Request body example:

```json
{
  "site": "<site>"
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriberrecord/<object-reference>",
  "site": "<site>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-subscriber-id">
<span id="subscriber-id"></span><span id="parentalcontrol-subscriberrecord-subscriber-id"></span><span id="parentalcontrol:subscriberrecord.subscriber_id"></span>

<h3 id="field-subscriber-id"><code>subscriber_id</code></h3>

<p>subscriber_id</p>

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
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The subscriber_id is part of the base object.</p></div>

#### subscriber_id examples

<div class="field-examples" data-field-example="field-subscriber-id">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/parentalcontrol:subscriberrecord?subscriber_id=%3Csubscriber_id%3E
```

Request body example:

```json
{
  "subscriber_id": "<subscriber_id>"
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriberrecord/<object-reference>",
  "subscriber_id": "<subscriber_id>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-subscriber-secure-policy">
<span id="subscriber-secure-policy"></span><span id="parentalcontrol-subscriberrecord-subscriber-secure-policy"></span><span id="parentalcontrol:subscriberrecord.subscriber_secure_policy"></span>

<h3 id="field-subscriber-secure-policy"><code>subscriber_secure_policy</code></h3>

<p>subscriber_secure_policy</p>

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



#### subscriber_secure_policy examples

<div class="field-examples" data-field-example="field-subscriber-secure-policy">

Request body example:

```json
{
  "subscriber_secure_policy": "<subscriber_secure_policy>"
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriberrecord/<object-reference>",
  "subscriber_secure_policy": "<subscriber_secure_policy>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-unknown-category-policy">
<span id="unknown-category-policy"></span><span id="parentalcontrol-subscriberrecord-unknown-category-policy"></span><span id="parentalcontrol:subscriberrecord.unknown_category_policy"></span>

<h3 id="field-unknown-category-policy"><code>unknown_category_policy</code></h3>

<p>unknown_category_policy</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### unknown_category_policy examples

<div class="field-examples" data-field-example="field-unknown-category-policy">

Request body example:

```json
{
  "unknown_category_policy": true
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriberrecord/<object-reference>",
  "unknown_category_policy": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-white-list">
<span id="white-list"></span><span id="parentalcontrol-subscriberrecord-white-list"></span><span id="parentalcontrol:subscriberrecord.white_list"></span>

<h3 id="field-white-list"><code>white_list</code></h3>

<p>white_list</p>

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



#### white_list examples

<div class="field-examples" data-field-example="field-white-list">

Request body example:

```json
{
  "white_list": "<white_list>"
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriberrecord/<object-reference>",
  "white_list": "<white_list>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-wpc-category-policy">
<span id="wpc-category-policy"></span><span id="parentalcontrol-subscriberrecord-wpc-category-policy"></span><span id="parentalcontrol:subscriberrecord.wpc_category_policy"></span>

<h3 id="field-wpc-category-policy"><code>wpc_category_policy</code></h3>

<p>wpc_category_policy</p>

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



#### wpc_category_policy examples

<div class="field-examples" data-field-example="field-wpc-category-policy">

Request body example:

```json
{
  "wpc_category_policy": "<wpc_category_policy>"
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriberrecord/<object-reference>",
  "wpc_category_policy": "<wpc_category_policy>"
}
```

</div>

</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-496-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-496-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-496-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-496-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-496-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-496-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-496-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-496-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-496-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-496-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-496-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-496-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-496-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-496-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/parentalcontrol:subscriberrecord?_return_fields=accounting_session_id%2Cip_addr%2Cipsd%2Clocalid&_max_results=25"
```

</div>
<div id="tabs-496-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-496-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/parentalcontrol:subscriberrecord?_return_fields=accounting_session_id%2Cip_addr%2Cipsd%2Clocalid&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-496-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-496-python-tab" data-language="python">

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
    "parentalcontrol:subscriberrecord",
    params={"_return_fields": "accounting_session_id,ip_addr,ipsd,localid", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-496-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-496-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/parentalcontrol:subscriberrecord?_return_fields=accounting_session_id%2Cip_addr%2Cipsd%2Clocalid&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-496-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-496-go-tab" data-language="go">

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

    object := newWAPIObject("parentalcontrol:subscriberrecord", []string{"accounting_session_id", "ip_addr", "ipsd", "localid"}, nil)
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
<div id="tabs-496-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-496-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/parentalcontrol:subscriberrecord", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "accounting_session_id,ip_addr,ipsd,localid"), ("_max_results", "25")])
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

The Search section for `ip_addr` documents regex support. The pattern `^(example1|example2)$` selects either complete value, not a literal list: replace these illustrative values with appropriate data. Matches depend on actual Grid data and may be empty.

Read-only GET URL template (replace the host; the WAPI version matches the legacy capability evidence):

```text
https://GRID_HOST/wapi/v2.13.7/parentalcontrol:subscriberrecord?ip_addr%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

### Create example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-497-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-497-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-497-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-497-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-497-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-497-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-497-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-497-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-497-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-497-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-497-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-497-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-497-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-497-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "ip_addr": "<ip_addr>",   "ipsd": "<ipsd>",   "localid": "<localid>",   "prefix": "<prefix>",   "site": "<site>",   "subscriber_id": "<subscriber_id>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/parentalcontrol:subscriberrecord"
```

</div>
<div id="tabs-497-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-497-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "ip_addr": "<ip_addr>",   "ipsd": "<ipsd>",   "localid": "<localid>",   "prefix": "<prefix>",   "site": "<site>",   "subscriber_id": "<subscriber_id>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/parentalcontrol:subscriberrecord"
```

</div>
<div id="tabs-497-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-497-python-tab" data-language="python">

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
  "ip_addr": "<ip_addr>",
  "ipsd": "<ipsd>",
  "localid": "<localid>",
  "prefix": "<prefix>",
  "site": "<site>",
  "subscriber_id": "<subscriber_id>"
}

# Create operations target the object collection endpoint.
response = wapi.post("parentalcontrol:subscriberrecord", json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-497-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-497-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "ip_addr": "<ip_addr>",
  "ipsd": "<ipsd>",
  "localid": "<localid>",
  "prefix": "<prefix>",
  "site": "<site>",
  "subscriber_id": "<subscriber_id>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/parentalcontrol:subscriberrecord"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-497-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-497-go-tab" data-language="go">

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
  "ip_addr": "<ip_addr>",
  "ipsd": "<ipsd>",
  "localid": "<localid>",
  "prefix": "<prefix>",
  "site": "<site>",
  "subscriber_id": "<subscriber_id>"
}`
    payload := map[string]interface{}{}
    if err := json.Unmarshal([]byte(payloadJSON), &payload); err != nil {
        panic(err)
    }

    object := newWAPIObject("parentalcontrol:subscriberrecord", nil, payload)
    ref, err := conn.CreateObject(object)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-497-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-497-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/parentalcontrol:subscriberrecord", host);
    let payload: Value = serde_json::from_str(r#"{
  "ip_addr": "<ip_addr>",
  "ipsd": "<ipsd>",
  "localid": "<localid>",
  "prefix": "<prefix>",
  "site": "<site>",
  "subscriber_id": "<subscriber_id>"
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
<button id="tabs-498-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-498-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-498-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-498-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-498-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-498-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-498-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-498-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-498-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-498-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-498-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-498-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-498-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-498-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "accounting_session_id": "<accounting_session_id>",   "alt_ip_addr": "192.0.2.10" }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-498-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-498-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "accounting_session_id": "<accounting_session_id>",   "alt_ip_addr": "192.0.2.10" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-498-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-498-python-tab" data-language="python">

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
  "accounting_session_id": "<accounting_session_id>",
  "alt_ip_addr": "192.0.2.10"
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-498-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-498-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "accounting_session_id": "<accounting_session_id>",
  "alt_ip_addr": "192.0.2.10"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-498-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-498-go-tab" data-language="go">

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
  "accounting_session_id": "<accounting_session_id>",
  "alt_ip_addr": "192.0.2.10"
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
<div id="tabs-498-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-498-rust-tab" data-language="rust">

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
  "accounting_session_id": "<accounting_session_id>",
  "alt_ip_addr": "192.0.2.10"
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
<button id="tabs-499-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-499-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-499-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-499-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-499-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-499-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-499-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-499-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-499-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-499-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-499-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-499-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-499-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-499-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-499-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-499-bash-tab" data-language="bash">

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
<div id="tabs-499-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-499-python-tab" data-language="python">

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
<div id="tabs-499-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-499-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-499-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-499-go-tab" data-language="go">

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
<div id="tabs-499-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-499-rust-tab" data-language="rust">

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
    "_ref": "parentalcontrol:subscriberrecord/<object-reference>",
    "accounting_session_id": "<accounting_session_id>"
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
<tr class="row-even"><td><p>accounting_session_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>alt_ip_addr</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ans0</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ans1</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ans2</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ans3</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ans4</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>black_list</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>bwflag</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dynamic_category_policy</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>flags</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ip_addr</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>ipsd</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>localid</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>nas_contextual</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>op_code</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>parental_control_policy</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>prefix</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>proxy_all</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>site</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>subscriber_id</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>subscriber_secure_policy</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>unknown_category_policy</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>white_list</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>wpc_category_policy</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
