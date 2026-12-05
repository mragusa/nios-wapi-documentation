---
layout: "layouts/object.njk"
title: "macfilteraddress : MAC Filter Address object."
objectName: "macfilteraddress"
objectTitle: "MAC Filter Address object"
description: "MAC filter address is part of the MAC filter."
sourcePath: "objects/macfilteraddress.html"
permalink: "/reference/objects/macfilteraddress/index.html"
---

<span id="module-macfilteraddress"></span><span id="macfilteraddress-mac-filter-address-object"></span>

## Object reference

<p>References to macfilteraddress are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of a macfilteraddress object reference has the following
components:</p>
<blockquote><ul>
<li><p>MAC Address</p></li>
<li><p>Name of the MAC filter to which this address belongs</p></li>
</ul>
</blockquote>
<p>Example: macfilteraddress/ZG5OjQ0OjU1OjY2:11%3A22%3A33%3A44%3A55%3A66/macf1</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/macfilteraddress` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/macfilteraddress` | Create operation against the object collection. Request body contains writable fields. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |
| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are omitted from this table.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Permissions</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

- `filter`
- `mac`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`authentication_time`](#field-authentication-time) | Timestamp. | Optional/conditional | Yes | Yes | Yes |
| [`comment`](#field-comment) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`expiration_time`](#field-expiration-time) | Timestamp. | Optional/conditional | Yes | Yes | Yes |
| [`extattrs`](#field-extattrs) | Extensible attributes. This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. | Optional/conditional | Yes | Yes | Yes |
| [`filter`](#field-filter) | String. | Required | Yes | Yes | Yes |
| [`fingerprint`](#field-fingerprint) | String. | Optional/conditional | Yes | No | Yes |
| [`guest_custom_field1`](#field-guest-custom-field1) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`guest_custom_field2`](#field-guest-custom-field2) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`guest_custom_field3`](#field-guest-custom-field3) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`guest_custom_field4`](#field-guest-custom-field4) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`guest_email`](#field-guest-email) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`guest_first_name`](#field-guest-first-name) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`guest_last_name`](#field-guest-last-name) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`guest_middle_name`](#field-guest-middle-name) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`guest_phone`](#field-guest-phone) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`is_registered_user`](#field-is-registered-user) | Bool. | Optional/conditional | Yes | No | No |
| [`mac`](#field-mac) | String. Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`never_expires`](#field-never-expires) | Bool. | Optional/conditional | Yes | Yes | Yes |
| [`reserved_for_infoblox`](#field-reserved-for-infoblox) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`username`](#field-username) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |

<section class="field-detail" aria-labelledby="field-authentication-time">
<span id="authentication-time"></span><span id="macfilteraddress-authentication-time"></span><span id="macfilteraddress.authentication_time"></span>

<h3 id="field-authentication-time"><code>authentication_time</code></h3>

<p>The absolute UNIX time (in seconds) since the address was last
authenticated.</p>

| Attribute | Value |
|---|---|
| Type | Timestamp. |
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
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The authentication_time is part of the base object.</p></div>

#### authentication_time examples

<div class="field-examples" data-field-example="field-authentication-time">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/macfilteraddress?authentication_time=%3Cauthentication_time%3E
```

Request body example:

```json
{
  "authentication_time": "2026-01-01T00:00:00Z"
}
```

Response field example:

```json
{
  "_ref": "macfilteraddress/<object-reference>",
  "authentication_time": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="macfilteraddress-comment"></span><span id="macfilteraddress.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>Comment for the MAC filter address; maximum 256 characters.</p>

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
GET https://<host>/wapi/v2.13.7/macfilteraddress?comment=%3Ccomment%3E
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
  "_ref": "macfilteraddress/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-expiration-time">
<span id="expiration-time"></span><span id="macfilteraddress-expiration-time"></span><span id="macfilteraddress.expiration_time"></span>

<h3 id="field-expiration-time"><code>expiration_time</code></h3>

<p>The absolute UNIX time (in seconds) until the address expires.</p>

| Attribute | Value |
|---|---|
| Type | Timestamp. |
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
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The expiration_time is part of the base object.</p></div>

#### expiration_time examples

<div class="field-examples" data-field-example="field-expiration-time">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/macfilteraddress?expiration_time=%3Cexpiration_time%3E
```

Request body example:

```json
{
  "expiration_time": "2026-01-01T00:00:00Z"
}
```

Response field example:

```json
{
  "_ref": "macfilteraddress/<object-reference>",
  "expiration_time": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-extattrs">
<span id="extattrs"></span><span id="macfilteraddress-extattrs"></span><span id="macfilteraddress.extattrs"></span>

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
GET https://<host>/wapi/v2.13.7/macfilteraddress?extattrs=%3Cextattrs%3E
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
  "_ref": "macfilteraddress/<object-reference>",
  "extattrs": {"<attribute-name>": {"value": "<value>"}}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-filter">
<span id="filter"></span><span id="macfilteraddress-filter"></span><span id="macfilteraddress.filter"></span>

<h3 id="field-filter"><code>filter</code></h3>

<p>Name of the MAC filter to which this address belongs.</p>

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

<p>The filter is part of the base object.</p></div>

#### filter examples

<div class="field-examples" data-field-example="field-filter">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/macfilteraddress?filter=%3Cfilter%3E
```

Request body example:

```json
{
  "filter": "<filter>"
}
```

Response field example:

```json
{
  "_ref": "macfilteraddress/<object-reference>",
  "filter": "<filter>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-fingerprint">
<span id="fingerprint"></span><span id="macfilteraddress-fingerprint"></span><span id="macfilteraddress.fingerprint"></span>

<h3 id="field-fingerprint"><code>fingerprint</code></h3>

<p>DHCP fingerprint for the address.</p>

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

<p>The fingerprint cannot be updated.</p>
<p>fingerprint cannot be written.</p></div>

#### fingerprint examples

<div class="field-examples" data-field-example="field-fingerprint">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/macfilteraddress?fingerprint=%3Cfingerprint%3E
```

Response field example:

```json
{
  "_ref": "macfilteraddress/<object-reference>",
  "fingerprint": "<fingerprint>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-guest-custom-field1">
<span id="guest-custom-field1"></span><span id="macfilteraddress-guest-custom-field1"></span><span id="macfilteraddress.guest_custom_field1"></span>

<h3 id="field-guest-custom-field1"><code>guest_custom_field1</code></h3>

<p>Guest custom field 1.</p>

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

<p>The guest_custom_field1 is part of the base object.</p></div>

#### guest_custom_field1 examples

<div class="field-examples" data-field-example="field-guest-custom-field1">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/macfilteraddress?guest_custom_field1=%3Cguest_custom_field1%3E
```

Request body example:

```json
{
  "guest_custom_field1": "<guest_custom_field1>"
}
```

Response field example:

```json
{
  "_ref": "macfilteraddress/<object-reference>",
  "guest_custom_field1": "<guest_custom_field1>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-guest-custom-field2">
<span id="guest-custom-field2"></span><span id="macfilteraddress-guest-custom-field2"></span><span id="macfilteraddress.guest_custom_field2"></span>

<h3 id="field-guest-custom-field2"><code>guest_custom_field2</code></h3>

<p>Guest custom field 2.</p>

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

<p>The guest_custom_field2 is part of the base object.</p></div>

#### guest_custom_field2 examples

<div class="field-examples" data-field-example="field-guest-custom-field2">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/macfilteraddress?guest_custom_field2=%3Cguest_custom_field2%3E
```

Request body example:

```json
{
  "guest_custom_field2": "<guest_custom_field2>"
}
```

Response field example:

```json
{
  "_ref": "macfilteraddress/<object-reference>",
  "guest_custom_field2": "<guest_custom_field2>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-guest-custom-field3">
<span id="guest-custom-field3"></span><span id="macfilteraddress-guest-custom-field3"></span><span id="macfilteraddress.guest_custom_field3"></span>

<h3 id="field-guest-custom-field3"><code>guest_custom_field3</code></h3>

<p>Guest custom field 3.</p>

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

<p>The guest_custom_field3 is part of the base object.</p></div>

#### guest_custom_field3 examples

<div class="field-examples" data-field-example="field-guest-custom-field3">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/macfilteraddress?guest_custom_field3=%3Cguest_custom_field3%3E
```

Request body example:

```json
{
  "guest_custom_field3": "<guest_custom_field3>"
}
```

Response field example:

```json
{
  "_ref": "macfilteraddress/<object-reference>",
  "guest_custom_field3": "<guest_custom_field3>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-guest-custom-field4">
<span id="guest-custom-field4"></span><span id="macfilteraddress-guest-custom-field4"></span><span id="macfilteraddress.guest_custom_field4"></span>

<h3 id="field-guest-custom-field4"><code>guest_custom_field4</code></h3>

<p>Guest custom field 4.</p>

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

<p>The guest_custom_field4 is part of the base object.</p></div>

#### guest_custom_field4 examples

<div class="field-examples" data-field-example="field-guest-custom-field4">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/macfilteraddress?guest_custom_field4=%3Cguest_custom_field4%3E
```

Request body example:

```json
{
  "guest_custom_field4": "<guest_custom_field4>"
}
```

Response field example:

```json
{
  "_ref": "macfilteraddress/<object-reference>",
  "guest_custom_field4": "<guest_custom_field4>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-guest-email">
<span id="guest-email"></span><span id="macfilteraddress-guest-email"></span><span id="macfilteraddress.guest_email"></span>

<h3 id="field-guest-email"><code>guest_email</code></h3>

<p>Guest e-mail.</p>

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

<p>The guest_email is part of the base object.</p></div>

#### guest_email examples

<div class="field-examples" data-field-example="field-guest-email">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/macfilteraddress?guest_email=%3Cguest_email%3E
```

Request body example:

```json
{
  "guest_email": "<guest_email>"
}
```

Response field example:

```json
{
  "_ref": "macfilteraddress/<object-reference>",
  "guest_email": "<guest_email>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-guest-first-name">
<span id="guest-first-name"></span><span id="macfilteraddress-guest-first-name"></span><span id="macfilteraddress.guest_first_name"></span>

<h3 id="field-guest-first-name"><code>guest_first_name</code></h3>

<p>Guest first name.</p>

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

<p>The guest_first_name is part of the base object.</p></div>

#### guest_first_name examples

<div class="field-examples" data-field-example="field-guest-first-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/macfilteraddress?guest_first_name=%3Cguest_first_name%3E
```

Request body example:

```json
{
  "guest_first_name": "<guest_first_name>"
}
```

Response field example:

```json
{
  "_ref": "macfilteraddress/<object-reference>",
  "guest_first_name": "<guest_first_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-guest-last-name">
<span id="guest-last-name"></span><span id="macfilteraddress-guest-last-name"></span><span id="macfilteraddress.guest_last_name"></span>

<h3 id="field-guest-last-name"><code>guest_last_name</code></h3>

<p>Guest last name.</p>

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

<p>The guest_last_name is part of the base object.</p></div>

#### guest_last_name examples

<div class="field-examples" data-field-example="field-guest-last-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/macfilteraddress?guest_last_name=%3Cguest_last_name%3E
```

Request body example:

```json
{
  "guest_last_name": "<guest_last_name>"
}
```

Response field example:

```json
{
  "_ref": "macfilteraddress/<object-reference>",
  "guest_last_name": "<guest_last_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-guest-middle-name">
<span id="guest-middle-name"></span><span id="macfilteraddress-guest-middle-name"></span><span id="macfilteraddress.guest_middle_name"></span>

<h3 id="field-guest-middle-name"><code>guest_middle_name</code></h3>

<p>Guest middle name.</p>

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

<p>The guest_middle_name is part of the base object.</p></div>

#### guest_middle_name examples

<div class="field-examples" data-field-example="field-guest-middle-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/macfilteraddress?guest_middle_name=%3Cguest_middle_name%3E
```

Request body example:

```json
{
  "guest_middle_name": "<guest_middle_name>"
}
```

Response field example:

```json
{
  "_ref": "macfilteraddress/<object-reference>",
  "guest_middle_name": "<guest_middle_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-guest-phone">
<span id="guest-phone"></span><span id="macfilteraddress-guest-phone"></span><span id="macfilteraddress.guest_phone"></span>

<h3 id="field-guest-phone"><code>guest_phone</code></h3>

<p>Guest phone number.</p>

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

<p>The guest_phone is part of the base object.</p></div>

#### guest_phone examples

<div class="field-examples" data-field-example="field-guest-phone">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/macfilteraddress?guest_phone=%3Cguest_phone%3E
```

Request body example:

```json
{
  "guest_phone": "<guest_phone>"
}
```

Response field example:

```json
{
  "_ref": "macfilteraddress/<object-reference>",
  "guest_phone": "<guest_phone>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-is-registered-user">
<span id="is-registered-user"></span><span id="macfilteraddress-is-registered-user"></span><span id="macfilteraddress.is_registered_user"></span>

<h3 id="field-is-registered-user"><code>is_registered_user</code></h3>

<p>Determines if the user has been authenticated or not.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The is_registered_user is part of the base object.</p>
<p>The is_registered_user cannot be updated.</p>
<p>is_registered_user cannot be written.</p></div>

#### is_registered_user examples

<div class="field-examples" data-field-example="field-is-registered-user">

Response field example:

```json
{
  "_ref": "macfilteraddress/<object-reference>",
  "is_registered_user": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-mac">
<span id="mac"></span><span id="macfilteraddress-mac"></span><span id="macfilteraddress.mac"></span>

<h3 id="field-mac"><code>mac</code></h3>

<p>MAC Address.</p>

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
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The mac is part of the base object.</p></div>

#### mac examples

<div class="field-examples" data-field-example="field-mac">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/macfilteraddress?mac=%3Cmac%3E
```

Request body example:

```json
{
  "mac": "<mac>"
}
```

Response field example:

```json
{
  "_ref": "macfilteraddress/<object-reference>",
  "mac": "<mac>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-never-expires">
<span id="never-expires"></span><span id="macfilteraddress-never-expires"></span><span id="macfilteraddress.never_expires"></span>

<h3 id="field-never-expires"><code>never_expires</code></h3>

<p>Determines if MAC address expiration is enabled or disabled.</p>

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

<p>The never_expires is part of the base object.</p></div>

#### never_expires examples

<div class="field-examples" data-field-example="field-never-expires">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/macfilteraddress?never_expires=%3Cnever_expires%3E
```

Request body example:

```json
{
  "never_expires": true
}
```

Response field example:

```json
{
  "_ref": "macfilteraddress/<object-reference>",
  "never_expires": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-reserved-for-infoblox">
<span id="reserved-for-infoblox"></span><span id="macfilteraddress-reserved-for-infoblox"></span><span id="macfilteraddress.reserved_for_infoblox"></span>

<h3 id="field-reserved-for-infoblox"><code>reserved_for_infoblox</code></h3>

<p>Reserved for future use.</p>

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

<p>The reserved_for_infoblox is part of the base object.</p></div>

#### reserved_for_infoblox examples

<div class="field-examples" data-field-example="field-reserved-for-infoblox">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/macfilteraddress?reserved_for_infoblox=%3Creserved_for_infoblox%3E
```

Request body example:

```json
{
  "reserved_for_infoblox": "<reserved_for_infoblox>"
}
```

Response field example:

```json
{
  "_ref": "macfilteraddress/<object-reference>",
  "reserved_for_infoblox": "<reserved_for_infoblox>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-username">
<span id="username"></span><span id="macfilteraddress-username"></span><span id="macfilteraddress.username"></span>

<h3 id="field-username"><code>username</code></h3>

<p>Username for authenticated DHCP purposes.</p>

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

<p>The username is part of the base object.</p></div>

#### username examples

<div class="field-examples" data-field-example="field-username">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/macfilteraddress?username=%3Cusername%3E
```

Request body example:

```json
{
  "username": "<username>"
}
```

Response field example:

```json
{
  "_ref": "macfilteraddress/<object-reference>",
  "username": "<username>"
}
```

</div>

</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-369-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-369-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-369-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-369-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-369-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-369-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-369-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-369-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-369-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-369-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-369-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-369-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-369-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-369-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/macfilteraddress?_return_fields=authentication_time%2Ccomment%2Cexpiration_time%2Cfilter&_max_results=25"
```

</div>
<div id="tabs-369-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-369-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/macfilteraddress?_return_fields=authentication_time%2Ccomment%2Cexpiration_time%2Cfilter&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-369-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-369-python-tab" data-language="python">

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
    "macfilteraddress",
    params={"_return_fields": "authentication_time,comment,expiration_time,filter", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-369-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-369-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/macfilteraddress?_return_fields=authentication_time%2Ccomment%2Cexpiration_time%2Cfilter&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-369-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-369-go-tab" data-language="go">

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

    object := newWAPIObject("macfilteraddress", []string{"authentication_time", "comment", "expiration_time", "filter"}, nil)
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
<div id="tabs-369-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-369-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/macfilteraddress", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "authentication_time,comment,expiration_time,filter"), ("_max_results", "25")])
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
https://GRID_HOST/wapi/v2.13.7/macfilteraddress?comment%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

### Create example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-370-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-370-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-370-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-370-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-370-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-370-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-370-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-370-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-370-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-370-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-370-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-370-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-370-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-370-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "filter": "<filter>",   "mac": "<mac>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/macfilteraddress"
```

</div>
<div id="tabs-370-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-370-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "filter": "<filter>",   "mac": "<mac>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/macfilteraddress"
```

</div>
<div id="tabs-370-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-370-python-tab" data-language="python">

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
  "filter": "<filter>",
  "mac": "<mac>"
}

# Create operations target the object collection endpoint.
response = wapi.post("macfilteraddress", json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-370-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-370-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "filter": "<filter>",
  "mac": "<mac>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/macfilteraddress"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-370-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-370-go-tab" data-language="go">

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
  "filter": "<filter>",
  "mac": "<mac>"
}`
    payload := map[string]interface{}{}
    if err := json.Unmarshal([]byte(payloadJSON), &payload); err != nil {
        panic(err)
    }

    object := newWAPIObject("macfilteraddress", nil, payload)
    ref, err := conn.CreateObject(object)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-370-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-370-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/macfilteraddress", host);
    let payload: Value = serde_json::from_str(r#"{
  "filter": "<filter>",
  "mac": "<mac>"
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
<button id="tabs-371-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-371-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-371-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-371-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-371-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-371-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-371-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-371-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-371-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-371-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-371-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-371-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-371-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-371-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "authentication_time": "2026-01-01T00:00:00Z",   "comment": "<comment>" }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-371-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-371-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "authentication_time": "2026-01-01T00:00:00Z",   "comment": "<comment>" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-371-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-371-python-tab" data-language="python">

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
  "authentication_time": "2026-01-01T00:00:00Z",
  "comment": "<comment>"
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-371-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-371-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "authentication_time": "2026-01-01T00:00:00Z",
  "comment": "<comment>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-371-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-371-go-tab" data-language="go">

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
  "authentication_time": "2026-01-01T00:00:00Z",
  "comment": "<comment>"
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
<div id="tabs-371-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-371-rust-tab" data-language="rust">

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
  "authentication_time": "2026-01-01T00:00:00Z",
  "comment": "<comment>"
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
<button id="tabs-372-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-372-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-372-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-372-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-372-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-372-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-372-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-372-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-372-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-372-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-372-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-372-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-372-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-372-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-372-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-372-bash-tab" data-language="bash">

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
<div id="tabs-372-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-372-python-tab" data-language="python">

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
<div id="tabs-372-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-372-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-372-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-372-go-tab" data-language="go">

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
<div id="tabs-372-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-372-rust-tab" data-language="rust">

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
    "_ref": "macfilteraddress/<object-reference>",
    "authentication_time": "2026-01-01T00:00:00Z"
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
<tr class="row-even"><td><p>authentication_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-odd"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>expiration_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-odd"><td><p>extattrs</p></td>
<td><p>Extattr</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>ext</p></td>
</tr>
<tr class="row-even"><td><p>filter</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-odd"><td><p>fingerprint</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>guest_custom_field1</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>guest_custom_field2</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>guest_custom_field3</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>guest_custom_field4</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>guest_email</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>guest_first_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>guest_last_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>guest_middle_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>guest_phone</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>is_registered_user</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>mac</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-odd"><td><p>never_expires</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>reserved_for_infoblox</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>username</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
</tbody>
</table>
</section>
