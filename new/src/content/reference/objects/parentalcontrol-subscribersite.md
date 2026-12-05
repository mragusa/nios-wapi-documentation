---
layout: "layouts/object.njk"
title: "parentalcontrol:subscribersite : Subscriber site parental control properties object."
objectName: "parentalcontrol:subscribersite"
objectTitle: "Subscriber site parental control properties object"
description: "This object represents a set of parental control properties for subscriber site."
sourcePath: "objects/parentalcontrol.subscribersite.html"
permalink: "/reference/objects/parentalcontrol-subscribersite/index.html"
---

<span id="module-parentalcontrol:subscribersite"></span><span id="parentalcontrol-subscribersite-subscriber-site-parental-control-properties-object"></span>

## Object reference

<p>References to parentalcontrol:subscribersite are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the parentalcontrol:subscribersite object reference
has the following components:</p>
<blockquote><ul>
<li><p>The name of the site.</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>parentalcontrol:subscribersite/ZG5zLm5ldHdvcmtfdmlldyQxMTk:wintermute</p>
</dd>
</dl>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/parentalcontrol:subscribersite` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/parentalcontrol:subscribersite` | Create operation against the object collection. Request body contains writable fields. |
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

- `name`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`abss`](#field-abss) | A <a href="/reference/structs/#struct-parentalcontrol-abs">Parental control additional blocking server(ABS)</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`api_members`](#field-api-members) | A <a href="/reference/structs/#struct-parentalcontrol-siteapimember">Site member parental control settings</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`api_port`](#field-api-port) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`block_size`](#field-block-size) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`blocking_ipv4_vip1`](#field-blocking-ipv4-vip1) | String. | Optional/conditional | Yes | Yes | Yes |
| [`blocking_ipv4_vip2`](#field-blocking-ipv4-vip2) | String. | Optional/conditional | Yes | Yes | Yes |
| [`blocking_ipv6_vip1`](#field-blocking-ipv6-vip1) | String. | Optional/conditional | Yes | Yes | Yes |
| [`blocking_ipv6_vip2`](#field-blocking-ipv6-vip2) | String. | Optional/conditional | Yes | Yes | Yes |
| [`comment`](#field-comment) | String. | Optional/conditional | Yes | Yes | Yes |
| [`dca_sub_bw_list`](#field-dca-sub-bw-list) | Bool. | Optional/conditional | Yes | Yes | No |
| [`dca_sub_query_count`](#field-dca-sub-query-count) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_gcp_precedence_over_allowed_list`](#field-enable-gcp-precedence-over-allowed-list) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_global_allow_list_rpz`](#field-enable-global-allow-list-rpz) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_global_content_policy`](#field-enable-global-content-policy) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_rpz_filtering_bypass`](#field-enable-rpz-filtering-bypass) | Bool. | Optional/conditional | Yes | Yes | No |
| [`extattrs`](#field-extattrs) | Extensible attributes. This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. | Optional/conditional | Yes | Yes | Yes |
| [`first_port`](#field-first-port) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`global_allow_list_rpz`](#field-global-allow-list-rpz) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`global_content_policy_bit_numbers`](#field-global-content-policy-bit-numbers) | String. | Optional/conditional | Yes | Yes | Yes |
| [`maximum_subscribers`](#field-maximum-subscribers) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`members`](#field-members) | A <a href="/reference/structs/#struct-parentalcontrol-sitemember">Site member parental control settings</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`msps`](#field-msps) | A <a href="/reference/structs/#struct-parentalcontrol-msp">Parental control managed service provider (MSP) service</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`name`](#field-name) | String. | Required | Yes | Yes | Yes |
| [`nas_gateways`](#field-nas-gateways) | A <a href="/reference/structs/#struct-parentalcontrol-nasgateway">NAS gateway mobile security settings</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`nas_port`](#field-nas-port) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`proxy_rpz_passthru`](#field-proxy-rpz-passthru) | Bool. | Optional/conditional | Yes | Yes | No |
| [`spms`](#field-spms) | A <a href="/reference/structs/#struct-parentalcontrol-spm">Parental control policy management service (SPM)</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`stop_anycast`](#field-stop-anycast) | Bool. | Optional/conditional | Yes | Yes | No |
| [`strict_nat`](#field-strict-nat) | Bool. | Optional/conditional | Yes | Yes | No |
| [`subscriber_collection_type`](#field-subscriber-collection-type) | String. Valid values are: API RADIUS | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-abss">
<span id="abss"></span><span id="parentalcontrol-subscribersite-abss"></span><span id="parentalcontrol:subscribersite.abss"></span>

<h3 id="field-abss"><code>abss</code></h3>

<p>The list of ABS for the site.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-parentalcontrol-abs">Parental control additional blocking server(ABS)</a> struct array. |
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



#### abss examples

<div class="field-examples" data-field-example="field-abss">

Request body example:

```json
{
  "abss": ["<abss>"]
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscribersite/<object-reference>",
  "abss": ["<abss>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-api-members">
<span id="api-members"></span><span id="parentalcontrol-subscribersite-api-members"></span><span id="parentalcontrol:subscribersite.api_members"></span>

<h3 id="field-api-members"><code>api_members</code></h3>

<p>The list of API members for the site.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-parentalcontrol-siteapimember">Site member parental control settings</a> struct array. |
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



#### api_members examples

<div class="field-examples" data-field-example="field-api-members">

Request body example:

```json
{
  "api_members": ["<api_members>"]
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscribersite/<object-reference>",
  "api_members": ["<api_members>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-api-port">
<span id="api-port"></span><span id="parentalcontrol-subscribersite-api-port"></span><span id="parentalcontrol:subscribersite.api_port"></span>

<h3 id="field-api-port"><code>api_port</code></h3>

<p>The port number for gRPC API server.</p>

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

<p>The api_port cannot be updated.</p>
<p>api_port cannot be written.</p></div>

#### api_port examples

<div class="field-examples" data-field-example="field-api-port">

Response field example:

```json
{
  "_ref": "parentalcontrol:subscribersite/<object-reference>",
  "api_port": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-block-size">
<span id="block-size"></span><span id="parentalcontrol-subscribersite-block-size"></span><span id="parentalcontrol:subscribersite.block_size"></span>

<h3 id="field-block-size"><code>block_size</code></h3>

<p>The size of the Deterministic NAT block-size.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>The block_size is part of the base object.</p></div>

#### block_size examples

<div class="field-examples" data-field-example="field-block-size">

Request body example:

```json
{
  "block_size": 10
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscribersite/<object-reference>",
  "block_size": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-blocking-ipv4-vip1">
<span id="blocking-ipv4-vip1"></span><span id="parentalcontrol-subscribersite-blocking-ipv4-vip1"></span><span id="parentalcontrol:subscribersite.blocking_ipv4_vip1"></span>

<h3 id="field-blocking-ipv4-vip1"><code>blocking_ipv4_vip1</code></h3>

<p>The <a href="/reference/glossary/#glossary-ipv4addr">IPv4 Address</a> of the blocking server.</p>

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
</ul></div>



#### blocking_ipv4_vip1 examples

<div class="field-examples" data-field-example="field-blocking-ipv4-vip1">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/parentalcontrol:subscribersite?blocking_ipv4_vip1=%3Cblocking_ipv4_vip1%3E
```

Request body example:

```json
{
  "blocking_ipv4_vip1": "192.0.2.10"
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscribersite/<object-reference>",
  "blocking_ipv4_vip1": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-blocking-ipv4-vip2">
<span id="blocking-ipv4-vip2"></span><span id="parentalcontrol-subscribersite-blocking-ipv4-vip2"></span><span id="parentalcontrol:subscribersite.blocking_ipv4_vip2"></span>

<h3 id="field-blocking-ipv4-vip2"><code>blocking_ipv4_vip2</code></h3>

<p>The <a href="/reference/glossary/#glossary-ipv4addr">IPv4 Address</a> of the blocking server.</p>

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
</ul></div>



#### blocking_ipv4_vip2 examples

<div class="field-examples" data-field-example="field-blocking-ipv4-vip2">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/parentalcontrol:subscribersite?blocking_ipv4_vip2=%3Cblocking_ipv4_vip2%3E
```

Request body example:

```json
{
  "blocking_ipv4_vip2": "192.0.2.10"
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscribersite/<object-reference>",
  "blocking_ipv4_vip2": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-blocking-ipv6-vip1">
<span id="blocking-ipv6-vip1"></span><span id="parentalcontrol-subscribersite-blocking-ipv6-vip1"></span><span id="parentalcontrol:subscribersite.blocking_ipv6_vip1"></span>

<h3 id="field-blocking-ipv6-vip1"><code>blocking_ipv6_vip1</code></h3>

<p>The <a href="/reference/glossary/#glossary-ipv6addr">IPv6 Address</a> of the blocking server.</p>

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
</ul></div>



#### blocking_ipv6_vip1 examples

<div class="field-examples" data-field-example="field-blocking-ipv6-vip1">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/parentalcontrol:subscribersite?blocking_ipv6_vip1=%3Cblocking_ipv6_vip1%3E
```

Request body example:

```json
{
  "blocking_ipv6_vip1": "2001:db8::10"
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscribersite/<object-reference>",
  "blocking_ipv6_vip1": "2001:db8::10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-blocking-ipv6-vip2">
<span id="blocking-ipv6-vip2"></span><span id="parentalcontrol-subscribersite-blocking-ipv6-vip2"></span><span id="parentalcontrol:subscribersite.blocking_ipv6_vip2"></span>

<h3 id="field-blocking-ipv6-vip2"><code>blocking_ipv6_vip2</code></h3>

<p>The <a href="/reference/glossary/#glossary-ipv6addr">IPv6 Address</a> of the blocking server.</p>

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
</ul></div>



#### blocking_ipv6_vip2 examples

<div class="field-examples" data-field-example="field-blocking-ipv6-vip2">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/parentalcontrol:subscribersite?blocking_ipv6_vip2=%3Cblocking_ipv6_vip2%3E
```

Request body example:

```json
{
  "blocking_ipv6_vip2": "2001:db8::10"
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscribersite/<object-reference>",
  "blocking_ipv6_vip2": "2001:db8::10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="parentalcontrol-subscribersite-comment"></span><span id="parentalcontrol:subscribersite.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>The human readable comment for the site.</p>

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



#### comment examples

<div class="field-examples" data-field-example="field-comment">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/parentalcontrol:subscribersite?comment=%3Ccomment%3E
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
  "_ref": "parentalcontrol:subscribersite/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dca-sub-bw-list">
<span id="dca-sub-bw-list"></span><span id="parentalcontrol-subscribersite-dca-sub-bw-list"></span><span id="parentalcontrol:subscribersite.dca_sub_bw_list"></span>

<h3 id="field-dca-sub-bw-list"><code>dca_sub_bw_list</code></h3>

<p>Enable/disable the DCA subscriber B/W list support.</p>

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

<p>The dca_sub_bw_list is part of the base object.</p></div>

#### dca_sub_bw_list examples

<div class="field-examples" data-field-example="field-dca-sub-bw-list">

Request body example:

```json
{
  "dca_sub_bw_list": true
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscribersite/<object-reference>",
  "dca_sub_bw_list": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dca-sub-query-count">
<span id="dca-sub-query-count"></span><span id="parentalcontrol-subscribersite-dca-sub-query-count"></span><span id="parentalcontrol:subscribersite.dca_sub_query_count"></span>

<h3 id="field-dca-sub-query-count"><code>dca_sub_query_count</code></h3>

<p>Enable/disable the DCA subscriber query count.</p>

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

<p>The dca_sub_query_count is part of the base object.</p></div>

#### dca_sub_query_count examples

<div class="field-examples" data-field-example="field-dca-sub-query-count">

Request body example:

```json
{
  "dca_sub_query_count": true
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscribersite/<object-reference>",
  "dca_sub_query_count": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-gcp-precedence-over-allowed-list">
<span id="enable-gcp-precedence-over-allowed-list"></span><span id="parentalcontrol-subscribersite-enable-gcp-precedence-over-allowed-list"></span><span id="parentalcontrol:subscribersite.enable_gcp_precedence_over_allowed_list"></span>

<h3 id="field-enable-gcp-precedence-over-allowed-list"><code>enable_gcp_precedence_over_allowed_list</code></h3>

<p>Enable/disable global content filter policy over allowed list.</p>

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

<p>The enable_gcp_precedence_over_allowed_list is part of the base object.</p></div>

#### enable_gcp_precedence_over_allowed_list examples

<div class="field-examples" data-field-example="field-enable-gcp-precedence-over-allowed-list">

Request body example:

```json
{
  "enable_gcp_precedence_over_allowed_list": true
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscribersite/<object-reference>",
  "enable_gcp_precedence_over_allowed_list": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-global-allow-list-rpz">
<span id="enable-global-allow-list-rpz"></span><span id="parentalcontrol-subscribersite-enable-global-allow-list-rpz"></span><span id="parentalcontrol:subscribersite.enable_global_allow_list_rpz"></span>

<h3 id="field-enable-global-allow-list-rpz"><code>enable_global_allow_list_rpz</code></h3>

<p>Enable/disable global allow list RPZ setting.</p>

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

<p>The enable_global_allow_list_rpz is part of the base object.</p></div>

#### enable_global_allow_list_rpz examples

<div class="field-examples" data-field-example="field-enable-global-allow-list-rpz">

Request body example:

```json
{
  "enable_global_allow_list_rpz": true
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscribersite/<object-reference>",
  "enable_global_allow_list_rpz": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-global-content-policy">
<span id="enable-global-content-policy"></span><span id="parentalcontrol-subscribersite-enable-global-content-policy"></span><span id="parentalcontrol:subscribersite.enable_global_content_policy"></span>

<h3 id="field-enable-global-content-policy"><code>enable_global_content_policy</code></h3>

<p>Enable/disable global content policy setting.</p>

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

<p>The enable_global_content_policy is part of the base object.</p></div>

#### enable_global_content_policy examples

<div class="field-examples" data-field-example="field-enable-global-content-policy">

Request body example:

```json
{
  "enable_global_content_policy": true
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscribersite/<object-reference>",
  "enable_global_content_policy": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-rpz-filtering-bypass">
<span id="enable-rpz-filtering-bypass"></span><span id="parentalcontrol-subscribersite-enable-rpz-filtering-bypass"></span><span id="parentalcontrol:subscribersite.enable_rpz_filtering_bypass"></span>

<h3 id="field-enable-rpz-filtering-bypass"><code>enable_rpz_filtering_bypass</code></h3>

<p>Enable/disable Subscriber Secure Policy Bypass for Allowed list.</p>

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

<p>The enable_rpz_filtering_bypass is part of the base object.</p></div>

#### enable_rpz_filtering_bypass examples

<div class="field-examples" data-field-example="field-enable-rpz-filtering-bypass">

Request body example:

```json
{
  "enable_rpz_filtering_bypass": true
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscribersite/<object-reference>",
  "enable_rpz_filtering_bypass": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-extattrs">
<span id="extattrs"></span><span id="parentalcontrol-subscribersite-extattrs"></span><span id="parentalcontrol:subscribersite.extattrs"></span>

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
GET https://<host>/wapi/v2.13.7/parentalcontrol:subscribersite?extattrs=%3Cextattrs%3E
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
  "_ref": "parentalcontrol:subscribersite/<object-reference>",
  "extattrs": {"<attribute-name>": {"value": "<value>"}}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-first-port">
<span id="first-port"></span><span id="parentalcontrol-subscribersite-first-port"></span><span id="parentalcontrol:subscribersite.first_port"></span>

<h3 id="field-first-port"><code>first_port</code></h3>

<p>The start of the first Deterministic block.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 1024 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>1024</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The first_port is part of the base object.</p></div>

#### first_port examples

<div class="field-examples" data-field-example="field-first-port">

Request body example:

```json
{
  "first_port": 10
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscribersite/<object-reference>",
  "first_port": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-global-allow-list-rpz">
<span id="global-allow-list-rpz"></span><span id="parentalcontrol-subscribersite-global-allow-list-rpz"></span><span id="parentalcontrol:subscribersite.global_allow_list_rpz"></span>

<h3 id="field-global-allow-list-rpz"><code>global_allow_list_rpz</code></h3>

<p>Global allow list RPZ index. Valid values are between 0 and 63.</p>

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

<p>The global_allow_list_rpz is part of the base object.</p></div>

#### global_allow_list_rpz examples

<div class="field-examples" data-field-example="field-global-allow-list-rpz">

Request body example:

```json
{
  "global_allow_list_rpz": 10
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscribersite/<object-reference>",
  "global_allow_list_rpz": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-global-content-policy-bit-numbers">
<span id="global-content-policy-bit-numbers"></span><span id="parentalcontrol-subscribersite-global-content-policy-bit-numbers"></span><span id="parentalcontrol:subscribersite.global_content_policy_bit_numbers"></span>

<h3 id="field-global-content-policy-bit-numbers"><code>global_content_policy_bit_numbers</code></h3>

<p>Global content filter policy bit numbers in range of 0 to 127.</p>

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



#### global_content_policy_bit_numbers examples

<div class="field-examples" data-field-example="field-global-content-policy-bit-numbers">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/parentalcontrol:subscribersite?global_content_policy_bit_numbers=%3Cglobal_content_policy_bit_numbers%3E
```

Request body example:

```json
{
  "global_content_policy_bit_numbers": "<global_content_policy_bit_numbers>"
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscribersite/<object-reference>",
  "global_content_policy_bit_numbers": "<global_content_policy_bit_numbers>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-maximum-subscribers">
<span id="maximum-subscribers"></span><span id="parentalcontrol-subscribersite-maximum-subscribers"></span><span id="parentalcontrol:subscribersite.maximum_subscribers"></span>

<h3 id="field-maximum-subscribers"><code>maximum_subscribers</code></h3>

<p>The max number of subscribers for the site.
It is used to configure the cache size.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 1000000 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>1000000</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### maximum_subscribers examples

<div class="field-examples" data-field-example="field-maximum-subscribers">

Request body example:

```json
{
  "maximum_subscribers": 10
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscribersite/<object-reference>",
  "maximum_subscribers": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-members">
<span id="members"></span><span id="parentalcontrol-subscribersite-members"></span><span id="parentalcontrol:subscribersite.members"></span>

<h3 id="field-members"><code>members</code></h3>

<p>The list of members for the site.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-parentalcontrol-sitemember">Site member parental control settings</a> struct array. |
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



#### members examples

<div class="field-examples" data-field-example="field-members">

Request body example:

```json
{
  "members": ["<members>"]
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscribersite/<object-reference>",
  "members": ["<members>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-msps">
<span id="msps"></span><span id="parentalcontrol-subscribersite-msps"></span><span id="parentalcontrol:subscribersite.msps"></span>

<h3 id="field-msps"><code>msps</code></h3>

<p>The list of MSP for the site.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-parentalcontrol-msp">Parental control managed service provider (MSP) service</a> struct array. |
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



#### msps examples

<div class="field-examples" data-field-example="field-msps">

Request body example:

```json
{
  "msps": ["<msps>"]
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscribersite/<object-reference>",
  "msps": ["<msps>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="parentalcontrol-subscribersite-name"></span><span id="parentalcontrol:subscribersite.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The name of the site.</p>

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

<p>The name is part of the base object.</p>
<p>The name cannot be updated.</p></div>

#### name examples

<div class="field-examples" data-field-example="field-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/parentalcontrol:subscribersite?name=%3Cname%3E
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
  "_ref": "parentalcontrol:subscribersite/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-nas-gateways">
<span id="nas-gateways"></span><span id="parentalcontrol-subscribersite-nas-gateways"></span><span id="parentalcontrol:subscribersite.nas_gateways"></span>

<h3 id="field-nas-gateways"><code>nas_gateways</code></h3>

<p>The list of accounting log servers.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-parentalcontrol-nasgateway">NAS gateway mobile security settings</a> struct array. |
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



#### nas_gateways examples

<div class="field-examples" data-field-example="field-nas-gateways">

Request body example:

```json
{
  "nas_gateways": ["<nas_gateways>"]
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscribersite/<object-reference>",
  "nas_gateways": ["<nas_gateways>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-nas-port">
<span id="nas-port"></span><span id="parentalcontrol-subscribersite-nas-port"></span><span id="parentalcontrol:subscribersite.nas_port"></span>

<h3 id="field-nas-port"><code>nas_port</code></h3>

<p>The port number to reach the collector.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 1813 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>1813</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### nas_port examples

<div class="field-examples" data-field-example="field-nas-port">

Request body example:

```json
{
  "nas_port": 10
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscribersite/<object-reference>",
  "nas_port": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-proxy-rpz-passthru">
<span id="proxy-rpz-passthru"></span><span id="parentalcontrol-subscribersite-proxy-rpz-passthru"></span><span id="parentalcontrol:subscribersite.proxy_rpz_passthru"></span>

<h3 id="field-proxy-rpz-passthru"><code>proxy_rpz_passthru</code></h3>

<p>Enforce the global proxy list.</p>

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



#### proxy_rpz_passthru examples

<div class="field-examples" data-field-example="field-proxy-rpz-passthru">

Request body example:

```json
{
  "proxy_rpz_passthru": true
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscribersite/<object-reference>",
  "proxy_rpz_passthru": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-spms">
<span id="spms"></span><span id="parentalcontrol-subscribersite-spms"></span><span id="parentalcontrol:subscribersite.spms"></span>

<h3 id="field-spms"><code>spms</code></h3>

<p>The list of SPM for the site.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-parentalcontrol-spm">Parental control policy management service (SPM)</a> struct array. |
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



#### spms examples

<div class="field-examples" data-field-example="field-spms">

Request body example:

```json
{
  "spms": ["<spms>"]
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscribersite/<object-reference>",
  "spms": ["<spms>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-stop-anycast">
<span id="stop-anycast"></span><span id="parentalcontrol-subscribersite-stop-anycast"></span><span id="parentalcontrol:subscribersite.stop_anycast"></span>

<h3 id="field-stop-anycast"><code>stop_anycast</code></h3>

<p>Stop the anycast service when the subscriber service is in the interim state.</p>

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

<p>The stop_anycast is part of the base object.</p></div>

#### stop_anycast examples

<div class="field-examples" data-field-example="field-stop-anycast">

Request body example:

```json
{
  "stop_anycast": true
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscribersite/<object-reference>",
  "stop_anycast": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-strict-nat">
<span id="strict-nat"></span><span id="parentalcontrol-subscribersite-strict-nat"></span><span id="parentalcontrol:subscribersite.strict_nat"></span>

<h3 id="field-strict-nat"><code>strict_nat</code></h3>

<p>Restrict subscriber cache entries to NATed clients.</p>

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

<p>The strict_nat is part of the base object.</p></div>

#### strict_nat examples

<div class="field-examples" data-field-example="field-strict-nat">

Request body example:

```json
{
  "strict_nat": true
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscribersite/<object-reference>",
  "strict_nat": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-subscriber-collection-type">
<span id="subscriber-collection-type"></span><span id="parentalcontrol-subscribersite-subscriber-collection-type"></span><span id="parentalcontrol:subscribersite.subscriber_collection_type"></span>

<h3 id="field-subscriber-collection-type"><code>subscriber_collection_type</code></h3>

<p>Subscriber collection type either RADIUS or API.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: API RADIUS |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | RADIUS |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>RADIUS</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### subscriber_collection_type examples

<div class="field-examples" data-field-example="field-subscriber-collection-type">

Request body example:

```json
{
  "subscriber_collection_type": "<subscriber_collection_type>"
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:subscribersite/<object-reference>",
  "subscriber_collection_type": "<subscriber_collection_type>"
}
```

</div>

</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-500-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-500-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-500-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-500-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-500-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-500-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-500-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-500-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-500-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-500-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-500-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-500-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-500-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-500-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/parentalcontrol:subscribersite?_return_fields=block_size%2Cdca_sub_bw_list%2Cdca_sub_query_count%2Cenable_gcp_precedence_over_allowed_list&_max_results=25"
```

</div>
<div id="tabs-500-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-500-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/parentalcontrol:subscribersite?_return_fields=block_size%2Cdca_sub_bw_list%2Cdca_sub_query_count%2Cenable_gcp_precedence_over_allowed_list&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-500-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-500-python-tab" data-language="python">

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
    "parentalcontrol:subscribersite",
    params={"_return_fields": "block_size,dca_sub_bw_list,dca_sub_query_count,enable_gcp_precedence_over_allowed_list", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-500-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-500-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/parentalcontrol:subscribersite?_return_fields=block_size%2Cdca_sub_bw_list%2Cdca_sub_query_count%2Cenable_gcp_precedence_over_allowed_list&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-500-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-500-go-tab" data-language="go">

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

    object := newWAPIObject("parentalcontrol:subscribersite", []string{"block_size", "dca_sub_bw_list", "dca_sub_query_count", "enable_gcp_precedence_over_allowed_list"}, nil)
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
<div id="tabs-500-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-500-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/parentalcontrol:subscribersite", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "block_size,dca_sub_bw_list,dca_sub_query_count,enable_gcp_precedence_over_allowed_list"), ("_max_results", "25")])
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

The Search section for `blocking_ipv4_vip1` documents regex support. The pattern `^(example1|example2)$` selects either complete value, not a literal list: replace these illustrative values with appropriate data. Matches depend on actual Grid data and may be empty.

Read-only GET URL template (replace the host; the WAPI version matches the legacy capability evidence):

```text
https://GRID_HOST/wapi/v2.13.7/parentalcontrol:subscribersite?blocking_ipv4_vip1%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

### Create example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-501-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-501-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-501-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-501-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-501-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-501-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-501-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-501-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-501-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-501-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-501-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-501-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-501-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-501-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "name": "<name>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/parentalcontrol:subscribersite"
```

</div>
<div id="tabs-501-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-501-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "name": "<name>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/parentalcontrol:subscribersite"
```

</div>
<div id="tabs-501-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-501-python-tab" data-language="python">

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
  "name": "<name>"
}

# Create operations target the object collection endpoint.
response = wapi.post("parentalcontrol:subscribersite", json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-501-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-501-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "name": "<name>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/parentalcontrol:subscribersite"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-501-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-501-go-tab" data-language="go">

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
  "name": "<name>"
}`
    payload := map[string]interface{}{}
    if err := json.Unmarshal([]byte(payloadJSON), &payload); err != nil {
        panic(err)
    }

    object := newWAPIObject("parentalcontrol:subscribersite", nil, payload)
    ref, err := conn.CreateObject(object)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-501-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-501-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/parentalcontrol:subscribersite", host);
    let payload: Value = serde_json::from_str(r#"{
  "name": "<name>"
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
<button id="tabs-502-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-502-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-502-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-502-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-502-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-502-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-502-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-502-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-502-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-502-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-502-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-502-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-502-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-502-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "abss": ["<abss>"],   "api_members": ["<api_members>"] }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-502-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-502-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "abss": ["<abss>"],   "api_members": ["<api_members>"] }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-502-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-502-python-tab" data-language="python">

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
  "abss": ["<abss>"],
  "api_members": ["<api_members>"]
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-502-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-502-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "abss": ["<abss>"],
  "api_members": ["<api_members>"]
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-502-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-502-go-tab" data-language="go">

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
  "abss": ["<abss>"],
  "api_members": ["<api_members>"]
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
<div id="tabs-502-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-502-rust-tab" data-language="rust">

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
  "abss": ["<abss>"],
  "api_members": ["<api_members>"]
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
<button id="tabs-503-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-503-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-503-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-503-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-503-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-503-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-503-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-503-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-503-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-503-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-503-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-503-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-503-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-503-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-503-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-503-bash-tab" data-language="bash">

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
<div id="tabs-503-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-503-python-tab" data-language="python">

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
<div id="tabs-503-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-503-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-503-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-503-go-tab" data-language="go">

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
<div id="tabs-503-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-503-rust-tab" data-language="rust">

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
    "_ref": "parentalcontrol:subscribersite/<object-reference>",
    "abss": ["<abss>"]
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
<tr class="row-even"><td><p>abss</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>api_members</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>api_port</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>block_size</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>blocking_ipv4_vip1</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-odd"><td><p>blocking_ipv4_vip2</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>blocking_ipv6_vip1</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-odd"><td><p>blocking_ipv6_vip2</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>dca_sub_bw_list</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dca_sub_query_count</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_gcp_precedence_over_allowed_list</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_global_allow_list_rpz</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_global_content_policy</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_rpz_filtering_bypass</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>extattrs</p></td>
<td><p>Extattr</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>ext</p></td>
</tr>
<tr class="row-even"><td><p>first_port</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>global_allow_list_rpz</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>global_content_policy_bit_numbers</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>maximum_subscribers</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>members</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>msps</p></td>
<td><p>[struct]</p></td>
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
<tr class="row-odd"><td><p>nas_gateways</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>nas_port</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>proxy_rpz_passthru</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>spms</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>stop_anycast</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>strict_nat</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>subscriber_collection_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
