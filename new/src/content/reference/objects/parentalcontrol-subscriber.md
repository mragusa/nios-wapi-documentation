---
layout: "layouts/object.njk"
title: "parentalcontrol:subscriber : The parental control subscriber object."
objectName: "parentalcontrol:subscriber"
objectTitle: "The parental control subscriber object"
description: "The parental control subscriber properties contains user defined RADIUS subscriber information which will be used by DNS/RPZ for reporting and logging violations."
sourcePath: "objects/parentalcontrol.subscriber.html"
permalink: "/reference/objects/parentalcontrol-subscriber/index.html"
---

<span id="module-parentalcontrol:subscriber"></span><span id="parentalcontrol-subscriber-the-parental-control-subscriber-object"></span>

## Object reference

<p>References to parentalcontrol:subscriber are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the parentalcontrol:subscriber object reference has the
following components:</p>
<blockquote><ul>
<li><p>The name of AVP used as a subscriber.</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>parentalcontrol:subscriber/
b25lLmltY19zdWJzY3JpYmVyX3NlY3VyZV9wcm9wZXJ0aWVzJDA:IMSI</p>
</dd>
</dl>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/parentalcontrol:subscriber` | Collection query. Returns matching objects; request body is not used. |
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
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

This object has no required create fields documented in the source reference, or creation is not supported.

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`alt_subscriber_id`](#field-alt-subscriber-id) | String. | Optional/conditional | Yes | Yes | Yes |
| [`alt_subscriber_id_regexp`](#field-alt-subscriber-id-regexp) | String. | Optional/conditional | Yes | Yes | No |
| [`alt_subscriber_id_subexpression`](#field-alt-subscriber-id-subexpression) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`ancillaries`](#field-ancillaries) | String array. | Optional/conditional | Yes | Yes | No |
| [`cat_acctname`](#field-cat-acctname) | String. | Optional/conditional | Yes | Yes | No |
| [`cat_password`](#field-cat-password) | String. | Optional/conditional | Yes | Yes | No |
| [`cat_update_frequency`](#field-cat-update-frequency) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`category_url`](#field-category-url) | String. | Optional/conditional | Yes | Yes | No |
| [`enable_mgmt_only_nas`](#field-enable-mgmt-only-nas) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_parental_control`](#field-enable-parental-control) | Bool. | Optional/conditional | Yes | Yes | No |
| [`interim_accounting_interval`](#field-interim-accounting-interval) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`ip_anchors`](#field-ip-anchors) | String array. | Optional/conditional | Yes | Yes | No |
| [`ip_space_disc_regexp`](#field-ip-space-disc-regexp) | String. | Optional/conditional | Yes | Yes | No |
| [`ip_space_disc_subexpression`](#field-ip-space-disc-subexpression) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`ip_space_discriminator`](#field-ip-space-discriminator) | String. | Optional/conditional | Yes | Yes | No |
| [`local_id`](#field-local-id) | String. | Optional/conditional | Yes | Yes | Yes |
| [`local_id_regexp`](#field-local-id-regexp) | String. | Optional/conditional | Yes | Yes | No |
| [`local_id_subexpression`](#field-local-id-subexpression) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`log_guest_lookups`](#field-log-guest-lookups) | Bool. | Optional/conditional | Yes | Yes | No |
| [`nas_context_info`](#field-nas-context-info) | String. | Optional/conditional | Yes | Yes | No |
| [`pc_zone_name`](#field-pc-zone-name) | String. | Optional/conditional | Yes | Yes | No |
| [`proxy_password`](#field-proxy-password) | String. | Optional/conditional | Yes | Yes | No |
| [`proxy_url`](#field-proxy-url) | String. | Optional/conditional | Yes | Yes | No |
| [`proxy_username`](#field-proxy-username) | String. | Optional/conditional | Yes | Yes | No |
| [`subscriber_id`](#field-subscriber-id) | String. | Optional/conditional | Yes | Yes | Yes |
| [`subscriber_id_regexp`](#field-subscriber-id-regexp) | String. | Optional/conditional | Yes | Yes | No |
| [`subscriber_id_subexpression`](#field-subscriber-id-subexpression) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`zvelo_update_failure_in_days`](#field-zvelo-update-failure-in-days) | Unsigned integer. | Optional/conditional | Yes | No | No |

<section class="field-detail" aria-labelledby="field-alt-subscriber-id">
<span id="alt-subscriber-id"></span><span id="parentalcontrol-subscriber-alt-subscriber-id"></span><span id="parentalcontrol:subscriber.alt_subscriber_id"></span>

<h3 id="field-alt-subscriber-id"><code>alt_subscriber_id</code></h3>

<p>The name of AVP to be used as an alternate
subscriber ID for fixed lines.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>The alt_subscriber_id is part of the base object.</p></div>

#### alt_subscriber_id examples

<div class="field-examples" data-field-example="field-alt-subscriber-id">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/parentalcontrol:subscriber?alt_subscriber_id=%3Calt_subscriber_id%3E
```

Request body example:

```json
{
  "alt_subscriber_id": "<alt_subscriber_id>"
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriber/<object-reference>",
  "alt_subscriber_id": "<alt_subscriber_id>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-alt-subscriber-id-regexp">
<span id="alt-subscriber-id-regexp"></span><span id="parentalcontrol-subscriber-alt-subscriber-id-regexp"></span><span id="parentalcontrol:subscriber.alt_subscriber_id_regexp"></span>

<h3 id="field-alt-subscriber-id-regexp"><code>alt_subscriber_id_regexp</code></h3>

<p>A character string to control aspects of rewriting of the fields.</p>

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



#### alt_subscriber_id_regexp examples

<div class="field-examples" data-field-example="field-alt-subscriber-id-regexp">

Request body example:

```json
{
  "alt_subscriber_id_regexp": "<alt_subscriber_id_regexp>"
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriber/<object-reference>",
  "alt_subscriber_id_regexp": "<alt_subscriber_id_regexp>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-alt-subscriber-id-subexpression">
<span id="alt-subscriber-id-subexpression"></span><span id="parentalcontrol-subscriber-alt-subscriber-id-subexpression"></span><span id="parentalcontrol:subscriber.alt_subscriber_id_subexpression"></span>

<h3 id="field-alt-subscriber-id-subexpression"><code>alt_subscriber_id_subexpression</code></h3>

<p>The subexpression indicates which subexpression to extract.
If zero, then the text matching the entire regular expression
is extracted. If non-zero, then the regex must contain
at least that many sub-expression groups. It takes values from 0 to 8.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 0 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>0</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### alt_subscriber_id_subexpression examples

<div class="field-examples" data-field-example="field-alt-subscriber-id-subexpression">

Request body example:

```json
{
  "alt_subscriber_id_subexpression": 10
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriber/<object-reference>",
  "alt_subscriber_id_subexpression": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ancillaries">
<span id="ancillaries"></span><span id="parentalcontrol-subscriber-ancillaries"></span><span id="parentalcontrol:subscriber.ancillaries"></span>

<h3 id="field-ancillaries"><code>ancillaries</code></h3>

<p>The list of ordered AVP Ancillary Fields.</p>

| Attribute | Value |
|---|---|
| Type | String array. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ancillaries examples

<div class="field-examples" data-field-example="field-ancillaries">

Request body example:

```json
{
  "ancillaries": ["<ancillaries>"]
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriber/<object-reference>",
  "ancillaries": ["<ancillaries>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cat-acctname">
<span id="cat-acctname"></span><span id="parentalcontrol-subscriber-cat-acctname"></span><span id="parentalcontrol:subscriber.cat_acctname"></span>

<h3 id="field-cat-acctname"><code>cat_acctname</code></h3>

<p>Category content account name using the categorization service.</p>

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



#### cat_acctname examples

<div class="field-examples" data-field-example="field-cat-acctname">

Request body example:

```json
{
  "cat_acctname": "<cat_acctname>"
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriber/<object-reference>",
  "cat_acctname": "<cat_acctname>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cat-password">
<span id="cat-password"></span><span id="parentalcontrol-subscriber-cat-password"></span><span id="parentalcontrol:subscriber.cat_password"></span>

<h3 id="field-cat-password"><code>cat_password</code></h3>

<p>Category content account password to access the categorization service.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | CSg&#64;vBz!rx7A |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>CSg&#64;vBz!rx7A</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### cat_password examples

<div class="field-examples" data-field-example="field-cat-password">

Request body example:

```json
{
  "cat_password": "<cat_password>"
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriber/<object-reference>",
  "cat_password": "<cat_password>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cat-update-frequency">
<span id="cat-update-frequency"></span><span id="parentalcontrol-subscriber-cat-update-frequency"></span><span id="parentalcontrol:subscriber.cat_update_frequency"></span>

<h3 id="field-cat-update-frequency"><code>cat_update_frequency</code></h3>

<p>Category content updates every number of hours.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 24 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>24</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### cat_update_frequency examples

<div class="field-examples" data-field-example="field-cat-update-frequency">

Request body example:

```json
{
  "cat_update_frequency": 10
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriber/<object-reference>",
  "cat_update_frequency": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-category-url">
<span id="category-url"></span><span id="parentalcontrol-subscriber-category-url"></span><span id="parentalcontrol:subscriber.category_url"></span>

<h3 id="field-category-url"><code>category_url</code></h3>

<p>Category content vendor url to download category data from and upload
feedback to, configure for parental control.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | https://dl |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>https://dl.zvelo.com/</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### category_url examples

<div class="field-examples" data-field-example="field-category-url">

Request body example:

```json
{
  "category_url": "<category_url>"
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriber/<object-reference>",
  "category_url": "<category_url>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-mgmt-only-nas">
<span id="enable-mgmt-only-nas"></span><span id="parentalcontrol-subscriber-enable-mgmt-only-nas"></span><span id="parentalcontrol:subscriber.enable_mgmt_only_nas"></span>

<h3 id="field-enable-mgmt-only-nas"><code>enable_mgmt_only_nas</code></h3>

<p>Determines if NAS RADIUS traffic is accepted over MGMT only.</p>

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



#### enable_mgmt_only_nas examples

<div class="field-examples" data-field-example="field-enable-mgmt-only-nas">

Request body example:

```json
{
  "enable_mgmt_only_nas": true
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriber/<object-reference>",
  "enable_mgmt_only_nas": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-parental-control">
<span id="enable-parental-control"></span><span id="parentalcontrol-subscriber-enable-parental-control"></span><span id="parentalcontrol:subscriber.enable_parental_control"></span>

<h3 id="field-enable-parental-control"><code>enable_parental_control</code></h3>

<p>Determines if parental control is enabled.</p>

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



#### enable_parental_control examples

<div class="field-examples" data-field-example="field-enable-parental-control">

Request body example:

```json
{
  "enable_parental_control": true
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriber/<object-reference>",
  "enable_parental_control": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-interim-accounting-interval">
<span id="interim-accounting-interval"></span><span id="parentalcontrol-subscriber-interim-accounting-interval"></span><span id="parentalcontrol:subscriber.interim_accounting_interval"></span>

<h3 id="field-interim-accounting-interval"><code>interim_accounting_interval</code></h3>

<p>The time for collector to be fully populated.</p>
<p>Valid values are from 1 to 65535.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 720 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>720</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### interim_accounting_interval examples

<div class="field-examples" data-field-example="field-interim-accounting-interval">

Request body example:

```json
{
  "interim_accounting_interval": 10
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriber/<object-reference>",
  "interim_accounting_interval": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ip-anchors">
<span id="ip-anchors"></span><span id="parentalcontrol-subscriber-ip-anchors"></span><span id="parentalcontrol:subscriber.ip_anchors"></span>

<h3 id="field-ip-anchors"><code>ip_anchors</code></h3>

<p>The ordered list of IP Anchors AVPs. The list content cannot be
changed, but the order of elements.</p>

| Attribute | Value |
|---|---|
| Type | String array. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | [‘Framed-IPv6-Address’, ‘Framed-IPv6-Prefix’, ‘Delegated-IPv6-Prefix’] |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>[‘Framed-IPv6-Address’, ‘Framed-IPv6-Prefix’, ‘Delegated-IPv6-Prefix’]</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ip_anchors examples

<div class="field-examples" data-field-example="field-ip-anchors">

Request body example:

```json
{
  "ip_anchors": ["<ip_anchors>"]
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriber/<object-reference>",
  "ip_anchors": ["<ip_anchors>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ip-space-disc-regexp">
<span id="ip-space-disc-regexp"></span><span id="parentalcontrol-subscriber-ip-space-disc-regexp"></span><span id="parentalcontrol:subscriber.ip_space_disc_regexp"></span>

<h3 id="field-ip-space-disc-regexp"><code>ip_space_disc_regexp</code></h3>

<p>A character string to control aspects of rewriting of the fields.</p>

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



#### ip_space_disc_regexp examples

<div class="field-examples" data-field-example="field-ip-space-disc-regexp">

Request body example:

```json
{
  "ip_space_disc_regexp": "<ip_space_disc_regexp>"
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriber/<object-reference>",
  "ip_space_disc_regexp": "<ip_space_disc_regexp>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ip-space-disc-subexpression">
<span id="ip-space-disc-subexpression"></span><span id="parentalcontrol-subscriber-ip-space-disc-subexpression"></span><span id="parentalcontrol:subscriber.ip_space_disc_subexpression"></span>

<h3 id="field-ip-space-disc-subexpression"><code>ip_space_disc_subexpression</code></h3>

<p>The subexpression indicates which subexpression to extract.
If zero, then the text matching the entire regular expression
is extracted. If non-zero, then the regex must contain
at least that many sub-expression groups. It takes values from 0 to 8.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 0 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>0</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ip_space_disc_subexpression examples

<div class="field-examples" data-field-example="field-ip-space-disc-subexpression">

Request body example:

```json
{
  "ip_space_disc_subexpression": 10
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriber/<object-reference>",
  "ip_space_disc_subexpression": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ip-space-discriminator">
<span id="ip-space-discriminator"></span><span id="parentalcontrol-subscriber-ip-space-discriminator"></span><span id="parentalcontrol:subscriber.ip_space_discriminator"></span>

<h3 id="field-ip-space-discriminator"><code>ip_space_discriminator</code></h3>

<p>The name of AVP to be used as IP address discriminator.</p>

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



#### ip_space_discriminator examples

<div class="field-examples" data-field-example="field-ip-space-discriminator">

Request body example:

```json
{
  "ip_space_discriminator": "<ip_space_discriminator>"
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriber/<object-reference>",
  "ip_space_discriminator": "<ip_space_discriminator>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-local-id">
<span id="local-id"></span><span id="parentalcontrol-subscriber-local-id"></span><span id="parentalcontrol:subscriber.local_id"></span>

<h3 id="field-local-id"><code>local_id</code></h3>

<p>The name of AVP to be used as local ID.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>The local_id is part of the base object.</p></div>

#### local_id examples

<div class="field-examples" data-field-example="field-local-id">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/parentalcontrol:subscriber?local_id=%3Clocal_id%3E
```

Request body example:

```json
{
  "local_id": "<local_id>"
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriber/<object-reference>",
  "local_id": "<local_id>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-local-id-regexp">
<span id="local-id-regexp"></span><span id="parentalcontrol-subscriber-local-id-regexp"></span><span id="parentalcontrol:subscriber.local_id_regexp"></span>

<h3 id="field-local-id-regexp"><code>local_id_regexp</code></h3>

<p>A character string to control aspects of rewriting of the fields.</p>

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



#### local_id_regexp examples

<div class="field-examples" data-field-example="field-local-id-regexp">

Request body example:

```json
{
  "local_id_regexp": "<local_id_regexp>"
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriber/<object-reference>",
  "local_id_regexp": "<local_id_regexp>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-local-id-subexpression">
<span id="local-id-subexpression"></span><span id="parentalcontrol-subscriber-local-id-subexpression"></span><span id="parentalcontrol:subscriber.local_id_subexpression"></span>

<h3 id="field-local-id-subexpression"><code>local_id_subexpression</code></h3>

<p>The subexpression indicates which subexpression to extract.
If zero, then the text matching the entire regular expression
is extracted. If non-zero, then the regex must contain
at least that many sub-expression groups. It takes values from 0 to 8.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 0 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>0</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### local_id_subexpression examples

<div class="field-examples" data-field-example="field-local-id-subexpression">

Request body example:

```json
{
  "local_id_subexpression": 10
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriber/<object-reference>",
  "local_id_subexpression": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-log-guest-lookups">
<span id="log-guest-lookups"></span><span id="parentalcontrol-subscriber-log-guest-lookups"></span><span id="parentalcontrol:subscriber.log_guest_lookups"></span>

<h3 id="field-log-guest-lookups"><code>log_guest_lookups</code></h3>

<dl>
<dt>CEF log all guest lookups, will produce two logs in</dt><dd><p>case of a violation.</p>
</dd>
</dl>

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



#### log_guest_lookups examples

<div class="field-examples" data-field-example="field-log-guest-lookups">

Request body example:

```json
{
  "log_guest_lookups": true
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriber/<object-reference>",
  "log_guest_lookups": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-nas-context-info">
<span id="nas-context-info"></span><span id="parentalcontrol-subscriber-nas-context-info"></span><span id="parentalcontrol:subscriber.nas_context_info"></span>

<h3 id="field-nas-context-info"><code>nas_context_info</code></h3>

<p>NAS contextual information AVP.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | NAS-PORT |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>NAS-PORT</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### nas_context_info examples

<div class="field-examples" data-field-example="field-nas-context-info">

Request body example:

```json
{
  "nas_context_info": "<nas_context_info>"
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriber/<object-reference>",
  "nas_context_info": "<nas_context_info>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-pc-zone-name">
<span id="pc-zone-name"></span><span id="parentalcontrol-subscriber-pc-zone-name"></span><span id="parentalcontrol:subscriber.pc_zone_name"></span>

<h3 id="field-pc-zone-name"><code>pc_zone_name</code></h3>

<p>The SOA to store parental control records.</p>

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



#### pc_zone_name examples

<div class="field-examples" data-field-example="field-pc-zone-name">

Request body example:

```json
{
  "pc_zone_name": "<pc_zone_name>"
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriber/<object-reference>",
  "pc_zone_name": "<pc_zone_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-proxy-password">
<span id="proxy-password"></span><span id="parentalcontrol-subscriber-proxy-password"></span><span id="parentalcontrol:subscriber.proxy_password"></span>

<h3 id="field-proxy-password"><code>proxy_password</code></h3>

<p>Proxy server password used for authentication.</p>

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



#### proxy_password examples

<div class="field-examples" data-field-example="field-proxy-password">

Request body example:

```json
{
  "proxy_password": "<proxy_password>"
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriber/<object-reference>",
  "proxy_password": "<proxy_password>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-proxy-url">
<span id="proxy-url"></span><span id="parentalcontrol-subscriber-proxy-url"></span><span id="parentalcontrol:subscriber.proxy_url"></span>

<h3 id="field-proxy-url"><code>proxy_url</code></h3>

<p>Proxy url to download category data from and upload
feedback to, configure for parental control. The default value
‘None’ is no longer valid as it match url regex pattern
“^http|https://”. The new default value does not get saved in
database, but rather used for comparision with object created
in unit test cases.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | http://dummyproxy |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>http://dummyproxy.com:4444</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### proxy_url examples

<div class="field-examples" data-field-example="field-proxy-url">

Request body example:

```json
{
  "proxy_url": "<proxy_url>"
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriber/<object-reference>",
  "proxy_url": "<proxy_url>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-proxy-username">
<span id="proxy-username"></span><span id="parentalcontrol-subscriber-proxy-username"></span><span id="parentalcontrol:subscriber.proxy_username"></span>

<h3 id="field-proxy-username"><code>proxy_username</code></h3>

<p>Proxy server username used for authentication.</p>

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



#### proxy_username examples

<div class="field-examples" data-field-example="field-proxy-username">

Request body example:

```json
{
  "proxy_username": "<proxy_username>"
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriber/<object-reference>",
  "proxy_username": "<proxy_username>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-subscriber-id">
<span id="subscriber-id"></span><span id="parentalcontrol-subscriber-subscriber-id"></span><span id="parentalcontrol:subscriber.subscriber_id"></span>

<h3 id="field-subscriber-id"><code>subscriber_id</code></h3>

<p>The name of AVP to be used as a subscriber.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | Calling-Station-Id |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>Calling-Station-Id</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The subscriber_id is part of the base object.</p></div>

#### subscriber_id examples

<div class="field-examples" data-field-example="field-subscriber-id">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/parentalcontrol:subscriber?subscriber_id=%3Csubscriber_id%3E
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
  "_ref": "parentalcontrol:subscriber/<object-reference>",
  "subscriber_id": "<subscriber_id>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-subscriber-id-regexp">
<span id="subscriber-id-regexp"></span><span id="parentalcontrol-subscriber-subscriber-id-regexp"></span><span id="parentalcontrol:subscriber.subscriber_id_regexp"></span>

<h3 id="field-subscriber-id-regexp"><code>subscriber_id_regexp</code></h3>

<p>A character string to control aspects of rewriting of the fields.</p>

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



#### subscriber_id_regexp examples

<div class="field-examples" data-field-example="field-subscriber-id-regexp">

Request body example:

```json
{
  "subscriber_id_regexp": "<subscriber_id_regexp>"
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriber/<object-reference>",
  "subscriber_id_regexp": "<subscriber_id_regexp>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-subscriber-id-subexpression">
<span id="subscriber-id-subexpression"></span><span id="parentalcontrol-subscriber-subscriber-id-subexpression"></span><span id="parentalcontrol:subscriber.subscriber_id_subexpression"></span>

<h3 id="field-subscriber-id-subexpression"><code>subscriber_id_subexpression</code></h3>

<p>The subexpression indicates which subexpression to extract.
If zero, then the text matching the entire regular expression
is extracted. If non-zero, then the regex must contain
at least that many sub-expression groups. It takes values from 0 to 8.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 0 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>0</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### subscriber_id_subexpression examples

<div class="field-examples" data-field-example="field-subscriber-id-subexpression">

Request body example:

```json
{
  "subscriber_id_subexpression": 10
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriber/<object-reference>",
  "subscriber_id_subexpression": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-zvelo-update-failure-in-days">
<span id="zvelo-update-failure-in-days"></span><span id="parentalcontrol-subscriber-zvelo-update-failure-in-days"></span><span id="parentalcontrol:subscriber.zvelo_update_failure_in_days"></span>

<h3 id="field-zvelo-update-failure-in-days"><code>zvelo_update_failure_in_days</code></h3>

<p>Number of days since zvelo DB failed to update.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The zvelo_update_failure_in_days cannot be updated.</p>
<p>zvelo_update_failure_in_days cannot be written.</p></div>

#### zvelo_update_failure_in_days examples

<div class="field-examples" data-field-example="field-zvelo-update-failure-in-days">

Response field example:

```json
{
  "_ref": "parentalcontrol:subscriber/<object-reference>",
  "zvelo_update_failure_in_days": 10
}
```

</div>

</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-494-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-494-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-494-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-494-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-494-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-494-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-494-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-494-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-494-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-494-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-494-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-494-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-494-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-494-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/parentalcontrol:subscriber?_return_fields=alt_subscriber_id%2Clocal_id%2Csubscriber_id&_max_results=25"
```

</div>
<div id="tabs-494-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-494-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/parentalcontrol:subscriber?_return_fields=alt_subscriber_id%2Clocal_id%2Csubscriber_id&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-494-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-494-python-tab" data-language="python">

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
    "parentalcontrol:subscriber",
    params={"_return_fields": "alt_subscriber_id,local_id,subscriber_id", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-494-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-494-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/parentalcontrol:subscriber?_return_fields=alt_subscriber_id%2Clocal_id%2Csubscriber_id&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-494-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-494-go-tab" data-language="go">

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

    object := newWAPIObject("parentalcontrol:subscriber", []string{"alt_subscriber_id", "local_id", "subscriber_id"}, nil)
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
<div id="tabs-494-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-494-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/parentalcontrol:subscriber", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "alt_subscriber_id,local_id,subscriber_id"), ("_max_results", "25")])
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
<button id="tabs-495-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-495-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-495-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-495-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-495-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-495-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-495-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-495-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-495-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-495-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-495-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-495-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-495-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-495-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "alt_subscriber_id": "<alt_subscriber_id>",   "alt_subscriber_id_regexp": "<alt_subscriber_id_regexp>" }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-495-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-495-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "alt_subscriber_id": "<alt_subscriber_id>",   "alt_subscriber_id_regexp": "<alt_subscriber_id_regexp>" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-495-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-495-python-tab" data-language="python">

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
  "alt_subscriber_id": "<alt_subscriber_id>",
  "alt_subscriber_id_regexp": "<alt_subscriber_id_regexp>"
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-495-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-495-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "alt_subscriber_id": "<alt_subscriber_id>",
  "alt_subscriber_id_regexp": "<alt_subscriber_id_regexp>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-495-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-495-go-tab" data-language="go">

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
  "alt_subscriber_id": "<alt_subscriber_id>",
  "alt_subscriber_id_regexp": "<alt_subscriber_id_regexp>"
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
<div id="tabs-495-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-495-rust-tab" data-language="rust">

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
  "alt_subscriber_id": "<alt_subscriber_id>",
  "alt_subscriber_id_regexp": "<alt_subscriber_id_regexp>"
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
    "_ref": "parentalcontrol:subscriber/<object-reference>",
    "alt_subscriber_id": "<alt_subscriber_id>"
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
<tr class="row-even"><td><p>alt_subscriber_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>alt_subscriber_id_regexp</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>alt_subscriber_id_subexpression</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ancillaries</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cat_acctname</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>cat_password</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cat_update_frequency</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>category_url</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_mgmt_only_nas</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_parental_control</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>interim_accounting_interval</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ip_anchors</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ip_space_disc_regexp</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ip_space_disc_subexpression</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ip_space_discriminator</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>local_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>local_id_regexp</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>local_id_subexpression</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>log_guest_lookups</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>nas_context_info</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>pc_zone_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>proxy_password</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>proxy_url</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>proxy_username</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>subscriber_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>subscriber_id_regexp</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>subscriber_id_subexpression</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>zvelo_update_failure_in_days</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
