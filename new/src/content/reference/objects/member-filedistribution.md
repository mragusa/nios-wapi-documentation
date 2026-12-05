---
layout: "layouts/object.njk"
title: "member:filedistribution : Grid member file distribution object."
objectName: "member:filedistribution"
objectTitle: "Grid member file distribution object"
description: "The Grid member file distribution object is used to configure file distribution services such as TFTP, FTP and HTTP, and access control lists (ACL) that determine which clients are granted access to the service (TFTP, FTP, HTTP), and which clients are denied access to the service."
sourcePath: "objects/member.filedistribution.html"
permalink: "/reference/objects/member-filedistribution/index.html"
---

<span id="module-member:filedistribution"></span><span id="member-filedistribution-grid-member-file-distribution-object"></span>

## Object reference

<p>References to member:filedistribution are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the Grid member file distribution object reference has
the following components:</p>
<blockquote><ul>
<li><p>The Grid member name</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>member:filedistribution/
ZG5zLm9wdGlvbl9kZWZpbml0aW9uJGluZm8uLmZhbHNlLjI1Mg:hostname.com</p>
</dd>
</dl>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/member:filedistribution` | Collection query. Returns matching objects; request body is not used. |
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
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

This object has no required create fields documented in the source reference, or creation is not supported.

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`allow_uploads`](#field-allow-uploads) | Bool. | Optional/conditional | Yes | Yes | No |
| [`comment`](#field-comment) | String. | Optional/conditional | Yes | No | Yes |
| [`enable_ftp`](#field-enable-ftp) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_ftp_filelist`](#field-enable-ftp-filelist) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_ftp_passive`](#field-enable-ftp-passive) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_http`](#field-enable-http) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_http_acl`](#field-enable-http-acl) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_tftp`](#field-enable-tftp) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ftp_acls`](#field-ftp-acls) | An <a href="/reference/structs/#struct-addressac">Address ac</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`ftp_port`](#field-ftp-port) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`ftp_status`](#field-ftp-status) | String. Valid values are: FAILED INACTIVE UNKNOWN WARNING WORKING | Optional/conditional | Yes | No | No |
| [`host_name`](#field-host-name) | String. | Optional/conditional | Yes | No | Yes |
| [`http_acls`](#field-http-acls) | An <a href="/reference/structs/#struct-addressac">Address ac</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`http_status`](#field-http-status) | String. Valid values are: FAILED INACTIVE UNKNOWN WARNING WORKING | Optional/conditional | Yes | No | No |
| [`ipv4_address`](#field-ipv4-address) | String. | Optional/conditional | Yes | No | Yes |
| [`ipv6_address`](#field-ipv6-address) | String. | Optional/conditional | Yes | No | Yes |
| [`status`](#field-status) | String. Valid values are: FAILED INACTIVE UNKNOWN WARNING WORKING | Optional/conditional | Yes | No | No |
| [`tftp_acls`](#field-tftp-acls) | An <a href="/reference/structs/#struct-addressac">Address ac</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`tftp_port`](#field-tftp-port) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`tftp_status`](#field-tftp-status) | String. Valid values are: FAILED INACTIVE UNKNOWN WARNING WORKING | Optional/conditional | Yes | No | No |
| [`use_allow_uploads`](#field-use-allow-uploads) | Bool. | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-allow-uploads">
<span id="allow-uploads"></span><span id="member-filedistribution-allow-uploads"></span><span id="member:filedistribution.allow_uploads"></span>

<h3 id="field-allow-uploads"><code>allow_uploads</code></h3>

<p>Determines whether uploads to the Grid member are allowed.</p>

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

<p>allow_uploads is associated with the field <a href="/reference/objects/member-filedistribution/#member-filedistribution-use-allow-uploads">use_allow_uploads</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### allow_uploads examples

<div class="field-examples" data-field-example="field-allow-uploads">

Request body example:

```json
{
  "allow_uploads": true
}
```

Response field example:

```json
{
  "_ref": "member:filedistribution/<object-reference>",
  "allow_uploads": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="member-filedistribution-comment"></span><span id="member:filedistribution.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>The Grid member descriptive comment.</p>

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
GET https://<host>/wapi/v2.13.7/member:filedistribution?comment=%3Ccomment%3E
```

Response field example:

```json
{
  "_ref": "member:filedistribution/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-ftp">
<span id="enable-ftp"></span><span id="member-filedistribution-enable-ftp"></span><span id="member:filedistribution.enable_ftp"></span>

<h3 id="field-enable-ftp"><code>enable_ftp</code></h3>

<p>Determines whether the FTP prtocol is enabled for file distribution.</p>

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



#### enable_ftp examples

<div class="field-examples" data-field-example="field-enable-ftp">

Request body example:

```json
{
  "enable_ftp": true
}
```

Response field example:

```json
{
  "_ref": "member:filedistribution/<object-reference>",
  "enable_ftp": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-ftp-filelist">
<span id="enable-ftp-filelist"></span><span id="member-filedistribution-enable-ftp-filelist"></span><span id="member:filedistribution.enable_ftp_filelist"></span>

<h3 id="field-enable-ftp-filelist"><code>enable_ftp_filelist</code></h3>

<p>Determines whether the LIST command for FTP is enabled.</p>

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



#### enable_ftp_filelist examples

<div class="field-examples" data-field-example="field-enable-ftp-filelist">

Request body example:

```json
{
  "enable_ftp_filelist": true
}
```

Response field example:

```json
{
  "_ref": "member:filedistribution/<object-reference>",
  "enable_ftp_filelist": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-ftp-passive">
<span id="enable-ftp-passive"></span><span id="member-filedistribution-enable-ftp-passive"></span><span id="member:filedistribution.enable_ftp_passive"></span>

<h3 id="field-enable-ftp-passive"><code>enable_ftp_passive</code></h3>

<p>Determines whether the passive mode for FTP is enabled.</p>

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



#### enable_ftp_passive examples

<div class="field-examples" data-field-example="field-enable-ftp-passive">

Request body example:

```json
{
  "enable_ftp_passive": true
}
```

Response field example:

```json
{
  "_ref": "member:filedistribution/<object-reference>",
  "enable_ftp_passive": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-http">
<span id="enable-http"></span><span id="member-filedistribution-enable-http"></span><span id="member:filedistribution.enable_http"></span>

<h3 id="field-enable-http"><code>enable_http</code></h3>

<p>Determines whether the HTTP prtocol is enabled for file distribution.</p>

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



#### enable_http examples

<div class="field-examples" data-field-example="field-enable-http">

Request body example:

```json
{
  "enable_http": true
}
```

Response field example:

```json
{
  "_ref": "member:filedistribution/<object-reference>",
  "enable_http": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-http-acl">
<span id="enable-http-acl"></span><span id="member-filedistribution-enable-http-acl"></span><span id="member:filedistribution.enable_http_acl"></span>

<h3 id="field-enable-http-acl"><code>enable_http_acl</code></h3>

<p>Determines whether the HTTP prtocol access control (AC) settings are
enabled.</p>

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



#### enable_http_acl examples

<div class="field-examples" data-field-example="field-enable-http-acl">

Request body example:

```json
{
  "enable_http_acl": true
}
```

Response field example:

```json
{
  "_ref": "member:filedistribution/<object-reference>",
  "enable_http_acl": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-tftp">
<span id="enable-tftp"></span><span id="member-filedistribution-enable-tftp"></span><span id="member:filedistribution.enable_tftp"></span>

<h3 id="field-enable-tftp"><code>enable_tftp</code></h3>

<p>Determines whether the TFTP prtocol is enabled for file distribution.</p>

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



#### enable_tftp examples

<div class="field-examples" data-field-example="field-enable-tftp">

Request body example:

```json
{
  "enable_tftp": true
}
```

Response field example:

```json
{
  "_ref": "member:filedistribution/<object-reference>",
  "enable_tftp": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ftp-acls">
<span id="ftp-acls"></span><span id="member-filedistribution-ftp-acls"></span><span id="member:filedistribution.ftp_acls"></span>

<h3 id="field-ftp-acls"><code>ftp_acls</code></h3>

<p>Access control (AC) settings for the FTP protocol.</p>

| Attribute | Value |
|---|---|
| Type | An <a href="/reference/structs/#struct-addressac">Address ac</a> struct array. |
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



#### ftp_acls examples

<div class="field-examples" data-field-example="field-ftp-acls">

Request body example:

```json
{
  "ftp_acls": ["<ftp_acls>"]
}
```

Response field example:

```json
{
  "_ref": "member:filedistribution/<object-reference>",
  "ftp_acls": ["<ftp_acls>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ftp-port">
<span id="ftp-port"></span><span id="member-filedistribution-ftp-port"></span><span id="member:filedistribution.ftp_port"></span>

<h3 id="field-ftp-port"><code>ftp_port</code></h3>

<p>The network port used by the FTP protocol.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 21 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>21</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ftp_port examples

<div class="field-examples" data-field-example="field-ftp-port">

Request body example:

```json
{
  "ftp_port": 10
}
```

Response field example:

```json
{
  "_ref": "member:filedistribution/<object-reference>",
  "ftp_port": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ftp-status">
<span id="ftp-status"></span><span id="member-filedistribution-ftp-status"></span><span id="member:filedistribution.ftp_status"></span>

<h3 id="field-ftp-status"><code>ftp_status</code></h3>

<p>The FTP protocol status.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: FAILED INACTIVE UNKNOWN WARNING WORKING |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The ftp_status cannot be updated.</p>
<p>ftp_status cannot be written.</p></div>

#### ftp_status examples

<div class="field-examples" data-field-example="field-ftp-status">

Response field example:

```json
{
  "_ref": "member:filedistribution/<object-reference>",
  "ftp_status": "<ftp_status>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-host-name">
<span id="host-name"></span><span id="member-filedistribution-host-name"></span><span id="member:filedistribution.host_name"></span>

<h3 id="field-host-name"><code>host_name</code></h3>

<p>The Grid member host name.</p>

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

<p>The host_name is part of the base object.</p>
<p>The host_name cannot be updated.</p>
<p>host_name cannot be written.</p></div>

#### host_name examples

<div class="field-examples" data-field-example="field-host-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/member:filedistribution?host_name=%3Chost_name%3E
```

Response field example:

```json
{
  "_ref": "member:filedistribution/<object-reference>",
  "host_name": "<host_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-http-acls">
<span id="http-acls"></span><span id="member-filedistribution-http-acls"></span><span id="member:filedistribution.http_acls"></span>

<h3 id="field-http-acls"><code>http_acls</code></h3>

<p>Access control (AC) settings for the HTTP protocol.</p>

| Attribute | Value |
|---|---|
| Type | An <a href="/reference/structs/#struct-addressac">Address ac</a> struct array. |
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



#### http_acls examples

<div class="field-examples" data-field-example="field-http-acls">

Request body example:

```json
{
  "http_acls": ["<http_acls>"]
}
```

Response field example:

```json
{
  "_ref": "member:filedistribution/<object-reference>",
  "http_acls": ["<http_acls>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-http-status">
<span id="http-status"></span><span id="member-filedistribution-http-status"></span><span id="member:filedistribution.http_status"></span>

<h3 id="field-http-status"><code>http_status</code></h3>

<p>The HTTP protocol status.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: FAILED INACTIVE UNKNOWN WARNING WORKING |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The http_status cannot be updated.</p>
<p>http_status cannot be written.</p></div>

#### http_status examples

<div class="field-examples" data-field-example="field-http-status">

Response field example:

```json
{
  "_ref": "member:filedistribution/<object-reference>",
  "http_status": "<http_status>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv4-address">
<span id="ipv4-address"></span><span id="member-filedistribution-ipv4-address"></span><span id="member:filedistribution.ipv4_address"></span>

<h3 id="field-ipv4-address"><code>ipv4_address</code></h3>

<p>The IPv4 address of the Grid member.</p>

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
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The ipv4_address is part of the base object.</p>
<p>The ipv4_address cannot be updated.</p>
<p>ipv4_address cannot be written.</p></div>

#### ipv4_address examples

<div class="field-examples" data-field-example="field-ipv4-address">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/member:filedistribution?ipv4_address=%3Cipv4_address%3E
```

Response field example:

```json
{
  "_ref": "member:filedistribution/<object-reference>",
  "ipv4_address": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv6-address">
<span id="ipv6-address"></span><span id="member-filedistribution-ipv6-address"></span><span id="member:filedistribution.ipv6_address"></span>

<h3 id="field-ipv6-address"><code>ipv6_address</code></h3>

<p>The IPv6 address of the Grid member.</p>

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
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The ipv6_address is part of the base object.</p>
<p>The ipv6_address cannot be updated.</p>
<p>ipv6_address cannot be written.</p></div>

#### ipv6_address examples

<div class="field-examples" data-field-example="field-ipv6-address">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/member:filedistribution?ipv6_address=%3Cipv6_address%3E
```

Response field example:

```json
{
  "_ref": "member:filedistribution/<object-reference>",
  "ipv6_address": "2001:db8::10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-status">
<span id="status"></span><span id="member-filedistribution-status"></span><span id="member:filedistribution.status"></span>

<h3 id="field-status"><code>status</code></h3>

<p>The Grid member file distribution status.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: FAILED INACTIVE UNKNOWN WARNING WORKING |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The status is part of the base object.</p>
<p>The status cannot be updated.</p>
<p>status cannot be written.</p></div>

#### status examples

<div class="field-examples" data-field-example="field-status">

Response field example:

```json
{
  "_ref": "member:filedistribution/<object-reference>",
  "status": "<status>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-tftp-acls">
<span id="tftp-acls"></span><span id="member-filedistribution-tftp-acls"></span><span id="member:filedistribution.tftp_acls"></span>

<h3 id="field-tftp-acls"><code>tftp_acls</code></h3>

<p>The access control (AC) settings for the TFTP protocol.</p>

| Attribute | Value |
|---|---|
| Type | An <a href="/reference/structs/#struct-addressac">Address ac</a> struct array. |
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



#### tftp_acls examples

<div class="field-examples" data-field-example="field-tftp-acls">

Request body example:

```json
{
  "tftp_acls": ["<tftp_acls>"]
}
```

Response field example:

```json
{
  "_ref": "member:filedistribution/<object-reference>",
  "tftp_acls": ["<tftp_acls>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-tftp-port">
<span id="tftp-port"></span><span id="member-filedistribution-tftp-port"></span><span id="member:filedistribution.tftp_port"></span>

<h3 id="field-tftp-port"><code>tftp_port</code></h3>

<p>The network port used by the TFTP protocol.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 69 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>69</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### tftp_port examples

<div class="field-examples" data-field-example="field-tftp-port">

Request body example:

```json
{
  "tftp_port": 10
}
```

Response field example:

```json
{
  "_ref": "member:filedistribution/<object-reference>",
  "tftp_port": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-tftp-status">
<span id="tftp-status"></span><span id="member-filedistribution-tftp-status"></span><span id="member:filedistribution.tftp_status"></span>

<h3 id="field-tftp-status"><code>tftp_status</code></h3>

<p>The TFTP protocol status.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: FAILED INACTIVE UNKNOWN WARNING WORKING |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The tftp_status cannot be updated.</p>
<p>tftp_status cannot be written.</p></div>

#### tftp_status examples

<div class="field-examples" data-field-example="field-tftp-status">

Response field example:

```json
{
  "_ref": "member:filedistribution/<object-reference>",
  "tftp_status": "<tftp_status>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-allow-uploads">
<span id="use-allow-uploads"></span><span id="member-filedistribution-use-allow-uploads"></span><span id="member:filedistribution.use_allow_uploads"></span>

<h3 id="field-use-allow-uploads"><code>use_allow_uploads</code></h3>

<p>Use flag for: allow_uploads</p>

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



#### use_allow_uploads examples

<div class="field-examples" data-field-example="field-use-allow-uploads">

Request body example:

```json
{
  "use_allow_uploads": true
}
```

Response field example:

```json
{
  "_ref": "member:filedistribution/<object-reference>",
  "use_allow_uploads": true
}
```

</div>

</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-378-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-378-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-378-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-378-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-378-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-378-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-378-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-378-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-378-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-378-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-378-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-378-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-378-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-378-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/member:filedistribution?_return_fields=host_name%2Cipv4_address%2Cipv6_address%2Cstatus&_max_results=25"
```

</div>
<div id="tabs-378-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-378-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/member:filedistribution?_return_fields=host_name%2Cipv4_address%2Cipv6_address%2Cstatus&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-378-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-378-python-tab" data-language="python">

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
    "member:filedistribution",
    params={"_return_fields": "host_name,ipv4_address,ipv6_address,status", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-378-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-378-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/member:filedistribution?_return_fields=host_name%2Cipv4_address%2Cipv6_address%2Cstatus&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-378-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-378-go-tab" data-language="go">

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

    object := newWAPIObject("member:filedistribution", []string{"host_name", "ipv4_address", "ipv6_address", "status"}, nil)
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
<div id="tabs-378-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-378-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/member:filedistribution", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "host_name,ipv4_address,ipv6_address,status"), ("_max_results", "25")])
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
https://GRID_HOST/wapi/v2.13.7/member:filedistribution?comment%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

### Create example

This object is documented as not supporting create operations in the current WAPI reference.

### Update example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-379-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-379-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-379-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-379-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-379-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-379-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-379-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-379-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-379-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-379-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-379-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-379-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-379-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-379-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "allow_uploads": true,   "enable_ftp": true }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-379-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-379-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "allow_uploads": true,   "enable_ftp": true }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-379-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-379-python-tab" data-language="python">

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
  "allow_uploads": True,
  "enable_ftp": True
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-379-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-379-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "allow_uploads": true,
  "enable_ftp": true
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-379-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-379-go-tab" data-language="go">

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
  "allow_uploads": true,
  "enable_ftp": true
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
<div id="tabs-379-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-379-rust-tab" data-language="rust">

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
  "allow_uploads": true,
  "enable_ftp": true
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
    "_ref": "member:filedistribution/<object-reference>",
    "allow_uploads": true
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
<tr class="row-even"><td><p>allow_uploads</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>enable_ftp</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_ftp_filelist</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_ftp_passive</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_http</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_http_acl</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_tftp</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ftp_acls</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ftp_port</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ftp_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>host_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>http_acls</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>http_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv4_address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>tftp_acls</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>tftp_port</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>tftp_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_allow_uploads</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
