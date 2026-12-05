---
layout: "layouts/object.njk"
title: "record:txt : DNS TXT record object."
objectName: "record:txt"
objectTitle: "DNS TXT record object"
description: "A TXT (text record) record contains supplemental information for a host. For example, if you have a sales server that serves only North America, you can create a text record stating this fact. You can create more than one text record for a domain name."
sourcePath: "objects/record.txt.html"
permalink: "/reference/objects/record-txt/index.html"
---

<span id="module-record:txt"></span><span id="record-txt-dns-txt-record-object"></span>

## Object reference

<p>References to record:txt are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of a TXT record object reference has the following
components:</p>
<blockquote><ul>
<li><p>Name of the record</p></li>
<li><p>Name of the view</p></li>
</ul>
</blockquote>
<p>Example: record:txt/ZG5zLmJpbmRfdHh0U2Ig:txt.wtest.foo.bar/external</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/record:txt` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/record:txt` | Create operation against the object collection. Request body contains writable fields. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |
| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are omitted from this table.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

<p>The object does not support the following operations when managed on Cloud Platform members:</p>
<ul>
<li><p>Function calls</p></li>
</ul>

## Required fields for create

- `name`
- `text`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`aws_rte53_record_info`](#field-aws-rte53-record-info) | A <a href="/reference/structs/#struct-awsrte53recordinfo">‘Aws Rte53 Record Info</a> struct. | Optional/conditional | Yes | No | No |
| [`cloud_info`](#field-cloud-info) | A <a href="/reference/structs/#struct-grid-cloudapi-info">Cloud Information</a> struct. | Optional/conditional | Yes | No | No |
| [`comment`](#field-comment) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`creation_time`](#field-creation-time) | Timestamp. | Optional/conditional | Yes | No | No |
| [`creator`](#field-creator) | String. Valid values are: DYNAMIC STATIC SYSTEM | Optional/conditional | Yes | Yes | Yes |
| [`ddns_principal`](#field-ddns-principal) | String. | Optional/conditional | Yes | Yes | Yes |
| [`ddns_protected`](#field-ddns-protected) | Bool. | Optional/conditional | Yes | Yes | No |
| [`disable`](#field-disable) | Bool. | Optional/conditional | Yes | Yes | No |
| [`dns_name`](#field-dns-name) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`extattrs`](#field-extattrs) | Extensible attributes. This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. | Optional/conditional | Yes | Yes | Yes |
| [`forbid_reclamation`](#field-forbid-reclamation) | Bool. | Optional/conditional | Yes | Yes | No |
| [`last_queried`](#field-last-queried) | Timestamp. | Optional/conditional | Yes | No | No |
| [`name`](#field-name) | String. Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`reclaimable`](#field-reclaimable) | Bool. | Optional/conditional | Yes | No | Yes |
| [`shared_record_group`](#field-shared-record-group) | String. | Optional/conditional | Yes | No | No |
| [`text`](#field-text) | String. Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`ttl`](#field-ttl) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`use_ttl`](#field-use-ttl) | Bool. | Optional/conditional | Yes | Yes | No |
| [`view`](#field-view) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`zone`](#field-zone) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |

<section class="field-detail" aria-labelledby="field-aws-rte53-record-info">
<span id="aws-rte53-record-info"></span><span id="record-txt-aws-rte53-record-info"></span><span id="record:txt.aws_rte53_record_info"></span>

<h3 id="field-aws-rte53-record-info"><code>aws_rte53_record_info</code></h3>

<p>Aws Route 53 record information.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-awsrte53recordinfo">‘Aws Rte53 Record Info</a> struct. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The aws_rte53_record_info cannot be updated.</p>
<p>aws_rte53_record_info cannot be written.</p></div>

#### aws_rte53_record_info examples

<div class="field-examples" data-field-example="field-aws-rte53-record-info">

Response field example:

```json
{
  "_ref": "record:txt/<object-reference>",
  "aws_rte53_record_info": {"value":"<aws_rte53_record_info>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cloud-info">
<span id="cloud-info"></span><span id="record-txt-cloud-info"></span><span id="record:txt.cloud_info"></span>

<h3 id="field-cloud-info"><code>cloud_info</code></h3>

<p>Structure containing all cloud API related information for this object.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-grid-cloudapi-info">Cloud Information</a> struct. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The cloud_info cannot be updated.</p>
<p>cloud_info cannot be written.</p></div>

#### cloud_info examples

<div class="field-examples" data-field-example="field-cloud-info">

Response field example:

```json
{
  "_ref": "record:txt/<object-reference>",
  "cloud_info": {"value":"<cloud_info>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="record-txt-comment"></span><span id="record:txt.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>Comment for the record; maximum 256 characters.</p>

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



#### comment examples

<div class="field-examples" data-field-example="field-comment">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/record:txt?comment=%3Ccomment%3E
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
  "_ref": "record:txt/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-creation-time">
<span id="creation-time"></span><span id="record-txt-creation-time"></span><span id="record:txt.creation_time"></span>

<h3 id="field-creation-time"><code>creation_time</code></h3>

<p>The time of the record creation in <a href="/reference/glossary/#glossary-epoch">Epoch seconds</a> format.</p>

| Attribute | Value |
|---|---|
| Type | Timestamp. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The creation_time cannot be updated.</p>
<p>creation_time cannot be written.</p></div>

#### creation_time examples

<div class="field-examples" data-field-example="field-creation-time">

Response field example:

```json
{
  "_ref": "record:txt/<object-reference>",
  "creation_time": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-creator">
<span id="creator"></span><span id="record-txt-creator"></span><span id="record:txt.creator"></span>

<h3 id="field-creator"><code>creator</code></h3>

<p>The record creator.</p>
<p>Note that changing creator from or to ‘SYSTEM’ value is not allowed.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: DYNAMIC STATIC SYSTEM |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | STATIC |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>STATIC</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### creator examples

<div class="field-examples" data-field-example="field-creator">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/record:txt?creator=%3Ccreator%3E
```

Request body example:

```json
{
  "creator": "<creator>"
}
```

Response field example:

```json
{
  "_ref": "record:txt/<object-reference>",
  "creator": "<creator>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-principal">
<span id="ddns-principal"></span><span id="record-txt-ddns-principal"></span><span id="record:txt.ddns_principal"></span>

<h3 id="field-ddns-principal"><code>ddns_principal</code></h3>

<p>The GSS-TSIG principal that owns this record.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>



#### ddns_principal examples

<div class="field-examples" data-field-example="field-ddns-principal">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/record:txt?ddns_principal=%3Cddns_principal%3E
```

Request body example:

```json
{
  "ddns_principal": "<ddns_principal>"
}
```

Response field example:

```json
{
  "_ref": "record:txt/<object-reference>",
  "ddns_principal": "<ddns_principal>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-protected">
<span id="ddns-protected"></span><span id="record-txt-ddns-protected"></span><span id="record:txt.ddns_protected"></span>

<h3 id="field-ddns-protected"><code>ddns_protected</code></h3>

<p>Determines if the DDNS updates for this record are allowed or not.</p>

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



#### ddns_protected examples

<div class="field-examples" data-field-example="field-ddns-protected">

Request body example:

```json
{
  "ddns_protected": true
}
```

Response field example:

```json
{
  "_ref": "record:txt/<object-reference>",
  "ddns_protected": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disable">
<span id="disable"></span><span id="record-txt-disable"></span><span id="record:txt.disable"></span>

<h3 id="field-disable"><code>disable</code></h3>

<p>Determines if the record is disabled or not.
False means that the record is enabled.</p>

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
  "_ref": "record:txt/<object-reference>",
  "disable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-name">
<span id="dns-name"></span><span id="record-txt-dns-name"></span><span id="record:txt.dns_name"></span>

<h3 id="field-dns-name"><code>dns_name</code></h3>

<p>The name for a TXT record in punycode format.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The dns_name cannot be updated.</p>
<p>dns_name cannot be written.</p></div>

#### dns_name examples

<div class="field-examples" data-field-example="field-dns-name">

Response field example:

```json
{
  "_ref": "record:txt/<object-reference>",
  "dns_name": "<dns_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-extattrs">
<span id="extattrs"></span><span id="record-txt-extattrs"></span><span id="record:txt.extattrs"></span>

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
GET https://<host>/wapi/v2.13.7/record:txt?extattrs=%3Cextattrs%3E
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
  "_ref": "record:txt/<object-reference>",
  "extattrs": {"<attribute-name>": {"value": "<value>"}}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-forbid-reclamation">
<span id="forbid-reclamation"></span><span id="record-txt-forbid-reclamation"></span><span id="record:txt.forbid_reclamation"></span>

<h3 id="field-forbid-reclamation"><code>forbid_reclamation</code></h3>

<p>Determines if the reclamation is allowed for the record or not.</p>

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



#### forbid_reclamation examples

<div class="field-examples" data-field-example="field-forbid-reclamation">

Request body example:

```json
{
  "forbid_reclamation": true
}
```

Response field example:

```json
{
  "_ref": "record:txt/<object-reference>",
  "forbid_reclamation": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-last-queried">
<span id="last-queried"></span><span id="record-txt-last-queried"></span><span id="record:txt.last_queried"></span>

<h3 id="field-last-queried"><code>last_queried</code></h3>

<p>The time of the last DNS query in <a href="/reference/glossary/#glossary-epoch">Epoch seconds</a> format.</p>

| Attribute | Value |
|---|---|
| Type | Timestamp. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The last_queried cannot be updated.</p>
<p>last_queried cannot be written.</p></div>

#### last_queried examples

<div class="field-examples" data-field-example="field-last-queried">

Response field example:

```json
{
  "_ref": "record:txt/<object-reference>",
  "last_queried": "<last_queried>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="record-txt-name"></span><span id="record:txt.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>Name for the TXT record in <a href="/reference/glossary/#glossary-fqdn">FQDN</a> format.
This value can be in unicode format.</p>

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
GET https://<host>/wapi/v2.13.7/record:txt?name=%3Cname%3E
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
  "_ref": "record:txt/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-reclaimable">
<span id="reclaimable"></span><span id="record-txt-reclaimable"></span><span id="record:txt.reclaimable"></span>

<h3 id="field-reclaimable"><code>reclaimable</code></h3>

<p>Determines if the record is reclaimable or not.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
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

<p>The reclaimable cannot be updated.</p>
<p>reclaimable cannot be written.</p></div>

#### reclaimable examples

<div class="field-examples" data-field-example="field-reclaimable">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/record:txt?reclaimable=%3Creclaimable%3E
```

Response field example:

```json
{
  "_ref": "record:txt/<object-reference>",
  "reclaimable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-shared-record-group">
<span id="shared-record-group"></span><span id="record-txt-shared-record-group"></span><span id="record:txt.shared_record_group"></span>

<h3 id="field-shared-record-group"><code>shared_record_group</code></h3>

<p>The name of the shared record group in which the record resides.
This field exists only on db_objects if this record is a shared record.</p>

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

<p>The shared_record_group cannot be updated.</p>
<p>shared_record_group cannot be written.</p></div>

#### shared_record_group examples

<div class="field-examples" data-field-example="field-shared-record-group">

Response field example:

```json
{
  "_ref": "record:txt/<object-reference>",
  "shared_record_group": "<shared_record_group>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-text">
<span id="text"></span><span id="record-txt-text"></span><span id="record:txt.text"></span>

<h3 id="field-text"><code>text</code></h3>

<p>Text associated with the record. It can contain up to 255 bytes
per substring, up to a total of 512 bytes. To enter leading,
trailing, or embedded spaces in the text, add double quotes (\” \”) around the text
to preserve the spaces.</p>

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

<p>The text is part of the base object.</p></div>

#### text examples

<div class="field-examples" data-field-example="field-text">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/record:txt?text=%3Ctext%3E
```

Request body example:

```json
{
  "text": "<text>"
}
```

Response field example:

```json
{
  "_ref": "record:txt/<object-reference>",
  "text": "<text>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ttl">
<span id="ttl"></span><span id="record-txt-ttl"></span><span id="record:txt.ttl"></span>

<h3 id="field-ttl"><code>ttl</code></h3>

<p>The Time To Live (TTL) value for the record. A <a href="/reference/glossary/#glossary-uint">32-bit unsigned integer</a> that represents
the duration, in seconds, for which the record is valid (cached). Zero
indicates that the record should not be cached.</p>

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

<p>ttl is associated with the field <a href="/reference/objects/record-txt/#record-txt-use-ttl">use_ttl</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "record:txt/<object-reference>",
  "ttl": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ttl">
<span id="use-ttl"></span><span id="record-txt-use-ttl"></span><span id="record:txt.use_ttl"></span>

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
  "_ref": "record:txt/<object-reference>",
  "use_ttl": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-view">
<span id="view"></span><span id="record-txt-view"></span><span id="record:txt.view"></span>

<h3 id="field-view"><code>view</code></h3>

<p>The name of the DNS view in which the record resides. Example: “external”.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | The default DNS view |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>The default DNS view</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The view is part of the base object.</p></div>

#### view examples

<div class="field-examples" data-field-example="field-view">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/record:txt?view=%3Cview%3E
```

Request body example:

```json
{
  "view": "<view>"
}
```

Response field example:

```json
{
  "_ref": "record:txt/<object-reference>",
  "view": "<view>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-zone">
<span id="zone"></span><span id="record-txt-zone"></span><span id="record:txt.zone"></span>

<h3 id="field-zone"><code>zone</code></h3>

<p>The name of the zone in which the record resides. Example: “zone.com”.
If a view is not specified when searching by zone, the default view is used.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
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

<p>The zone cannot be updated.</p>
<p>zone cannot be written.</p></div>

#### zone examples

<div class="field-examples" data-field-example="field-zone">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/record:txt?zone=%3Czone%3E
```

Response field example:

```json
{
  "_ref": "record:txt/<object-reference>",
  "zone": "<zone>"
}
```

</div>

</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-662-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-662-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-662-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-662-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-662-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-662-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-662-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-662-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-662-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-662-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-662-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-662-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-662-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-662-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/record:txt?_return_fields=name%2Ctext%2Cview&_max_results=25"
```

</div>
<div id="tabs-662-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-662-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/record:txt?_return_fields=name%2Ctext%2Cview&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-662-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-662-python-tab" data-language="python">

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
    "record:txt",
    params={"_return_fields": "name,text,view", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-662-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-662-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/record:txt?_return_fields=name%2Ctext%2Cview&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-662-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-662-go-tab" data-language="go">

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

    object := newWAPIObject("record:txt", []string{"name", "text", "view"}, nil)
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
<div id="tabs-662-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-662-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/record:txt", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "name,text,view"), ("_max_results", "25")])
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
https://GRID_HOST/wapi/v2.13.7/record:txt?comment%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

### Create example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-663-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-663-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-663-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-663-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-663-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-663-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-663-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-663-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-663-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-663-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-663-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-663-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-663-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-663-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "name": "<name>",   "text": "<text>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/record:txt"
```

</div>
<div id="tabs-663-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-663-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "name": "<name>",   "text": "<text>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/record:txt"
```

</div>
<div id="tabs-663-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-663-python-tab" data-language="python">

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
  "name": "<name>",
  "text": "<text>"
}

# Create operations target the object collection endpoint.
response = wapi.post("record:txt", json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-663-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-663-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "name": "<name>",
  "text": "<text>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/record:txt"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-663-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-663-go-tab" data-language="go">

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
  "name": "<name>",
  "text": "<text>"
}`
    payload := map[string]interface{}{}
    if err := json.Unmarshal([]byte(payloadJSON), &payload); err != nil {
        panic(err)
    }

    object := newWAPIObject("record:txt", nil, payload)
    ref, err := conn.CreateObject(object)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-663-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-663-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/record:txt", host);
    let payload: Value = serde_json::from_str(r#"{
  "name": "<name>",
  "text": "<text>"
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
<button id="tabs-664-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-664-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-664-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-664-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-664-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-664-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-664-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-664-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-664-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-664-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-664-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-664-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-664-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-664-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "comment": "<comment>",   "creator": "<creator>" }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-664-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-664-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "comment": "<comment>",   "creator": "<creator>" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-664-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-664-python-tab" data-language="python">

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
  "comment": "<comment>",
  "creator": "<creator>"
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-664-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-664-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "comment": "<comment>",
  "creator": "<creator>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-664-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-664-go-tab" data-language="go">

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
  "comment": "<comment>",
  "creator": "<creator>"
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
<div id="tabs-664-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-664-rust-tab" data-language="rust">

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
  "comment": "<comment>",
  "creator": "<creator>"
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
<button id="tabs-665-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-665-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-665-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-665-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-665-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-665-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-665-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-665-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-665-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-665-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-665-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-665-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-665-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-665-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-665-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-665-bash-tab" data-language="bash">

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
<div id="tabs-665-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-665-python-tab" data-language="python">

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
<div id="tabs-665-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-665-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-665-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-665-go-tab" data-language="go">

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
<div id="tabs-665-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-665-rust-tab" data-language="rust">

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
    "_ref": "record:txt/<object-reference>",
    "aws_rte53_record_info": {"value":"<aws_rte53_record_info>"}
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
<tr class="row-even"><td><p>aws_rte53_record_info</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>cloud_info</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>creation_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>creator</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>ddns_principal</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>ddns_protected</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>disable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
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
<tr class="row-even"><td><p>forbid_reclamation</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>last_queried</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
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
<tr class="row-odd"><td><p>reclaimable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>shared_record_group</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>text</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>ttl</p></td>
<td><p>Unsigned int</p></td>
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
<tr class="row-even"><td><p>view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>zone</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
