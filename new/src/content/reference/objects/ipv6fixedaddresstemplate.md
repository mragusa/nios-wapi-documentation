---
layout: "layouts/object.njk"
title: "ipv6fixedaddresstemplate : The IPv6 fixed address template object."
objectName: "ipv6fixedaddresstemplate"
objectTitle: "The IPv6 fixed address template object"
description: "The IPv6 fixed address template used to create IPv6 fixed address objects in a quick and consistent way. An IPv6 fixed address object created from an IPv6 fixed address template will inherit most properties defined in the IPv6 fixed address template object; therefor, most of the IPv6 fixed address template properties are the same as the fixed address object properties."
sourcePath: "objects/ipv6fixedaddresstemplate.html"
permalink: "/reference/objects/ipv6fixedaddresstemplate/index.html"
---

<span id="module-ipv6fixedaddresstemplate"></span><span id="ipv6fixedaddresstemplate-the-ipv6-fixed-address-template-object"></span>

## Object reference

<p>References to ipv6fixedaddresstemplate are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of an IPv6 DHCP Fixed Address template object reference has
the following components:</p>
<blockquote><ul>
<li><p>Name of the IPv6 fixed address template</p></li>
</ul>
</blockquote>
<p>Example: ipv6fixedaddresstemplate/ZG5zLmJpbmRfY25h:template_name</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/ipv6fixedaddresstemplate` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/ipv6fixedaddresstemplate` | Create operation against the object collection. Request body contains writable fields. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |
| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Scheduling</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

- `name`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`comment`](#field-comment) | String. | Optional/conditional | Yes | Yes | Yes |
| [`domain_name`](#field-domain-name) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`domain_name_servers`](#field-domain-name-servers) | String array.</p> <p>This field allows +/- to be specified as part of the field name when updating the object that adds or removes the specified value(s) to the list. An error will be returned if you add already existing value(s) or if you remove non-existent values(s). Note that this is supported only if you use JSON to access the WAPI. | Optional/conditional | Yes | Yes | No |
| [`extattrs`](#field-extattrs) | Extensible attributes.</p> <p>This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. | Optional/conditional | Yes | Yes | Yes |
| [`logic_filter_rules`](#field-logic-filter-rules) | A/An <a href="/reference/structs/#struct-logicfilterrule">Logic Filter rule</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`name`](#field-name) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`number_of_addresses`](#field-number-of-addresses) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`offset`](#field-offset) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`options`](#field-options) | A/An <a href="/reference/structs/#struct-dhcpoption">DHCP option</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`preferred_lifetime`](#field-preferred-lifetime) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`use_domain_name`](#field-use-domain-name) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_domain_name_servers`](#field-use-domain-name-servers) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_logic_filter_rules`](#field-use-logic-filter-rules) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_options`](#field-use-options) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_preferred_lifetime`](#field-use-preferred-lifetime) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_valid_lifetime`](#field-use-valid-lifetime) | Bool. | Optional/conditional | Yes | Yes | No |
| [`valid_lifetime`](#field-valid-lifetime) | Unsigned integer. | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="ipv6fixedaddresstemplate-comment"></span><span id="ipv6fixedaddresstemplate.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>A descriptive comment of an IPv6 fixed address template object.</p>

| Attribute | Value |
|---|---|
| Type | String. |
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
GET https://<host>/wapi/v2.13.7/ipv6fixedaddresstemplate?comment=%3Ccomment%3E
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
  "_ref": "ipv6fixedaddresstemplate/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-domain-name">
<span id="domain-name"></span><span id="ipv6fixedaddresstemplate-domain-name"></span><span id="ipv6fixedaddresstemplate.domain_name"></span>

<h3 id="field-domain-name"><code>domain_name</code></h3>

<p>Domain name of the IPv6 fixed address template object.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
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

<p>domain_name is associated with the field <a href="/reference/objects/ipv6fixedaddresstemplate/#ipv6fixedaddresstemplate-use-domain-name">use_domain_name</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### domain_name examples

<div class="field-examples" data-field-example="field-domain-name">

Request body example:

```json
{
  "domain_name": "<domain_name>"
}
```

Response field example:

```json
{
  "_ref": "ipv6fixedaddresstemplate/<object-reference>",
  "domain_name": "<domain_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-domain-name-servers">
<span id="domain-name-servers"></span><span id="ipv6fixedaddresstemplate-domain-name-servers"></span><span id="ipv6fixedaddresstemplate.domain_name_servers"></span>

<h3 id="field-domain-name-servers"><code>domain_name_servers</code></h3>

<p>The IPv6 addresses of DNS recursive name servers to which the DHCP
client can send name resolution requests. The DHCP server includes
this information in the DNS Recursive Name Server option in Advertise,
Rebind, Information-Request, and Reply messages.</p>

| Attribute | Value |
|---|---|
| Type | String array.</p> <p>This field allows +/- to be specified as part of the field name when updating the object that adds or removes the specified value(s) to the list. An error will be returned if you add already existing value(s) or if you remove non-existent values(s). Note that this is supported only if you use JSON to access the WAPI. |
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

<p>domain_name_servers is associated with the field <a href="/reference/objects/ipv6fixedaddresstemplate/#ipv6fixedaddresstemplate-use-domain-name-servers">use_domain_name_servers</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### domain_name_servers examples

<div class="field-examples" data-field-example="field-domain-name-servers">

Request body example:

```json
{
  "domain_name_servers": ["<domain_name_servers>"]
}
```

Response field example:

```json
{
  "_ref": "ipv6fixedaddresstemplate/<object-reference>",
  "domain_name_servers": ["<domain_name_servers>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-extattrs">
<span id="extattrs"></span><span id="ipv6fixedaddresstemplate-extattrs"></span><span id="ipv6fixedaddresstemplate.extattrs"></span>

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
GET https://<host>/wapi/v2.13.7/ipv6fixedaddresstemplate?extattrs=%3Cextattrs%3E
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
  "_ref": "ipv6fixedaddresstemplate/<object-reference>",
  "extattrs": "<extattrs>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-logic-filter-rules">
<span id="logic-filter-rules"></span><span id="ipv6fixedaddresstemplate-logic-filter-rules"></span><span id="ipv6fixedaddresstemplate.logic_filter_rules"></span>

<h3 id="field-logic-filter-rules"><code>logic_filter_rules</code></h3>

<p>This field contains the logic filters to be applied to
this IPv6 fixed address.</p>
<p>This list corresponds to the match rules
that are written to the DHCPv6 configuration file.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-logicfilterrule">Logic Filter rule</a> struct array. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>logic_filter_rules is associated with the field <a href="/reference/objects/ipv6fixedaddresstemplate/#ipv6fixedaddresstemplate-use-logic-filter-rules">use_logic_filter_rules</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### logic_filter_rules examples

<div class="field-examples" data-field-example="field-logic-filter-rules">

Request body example:

```json
{
  "logic_filter_rules": ["<logic_filter_rules>"]
}
```

Response field example:

```json
{
  "_ref": "ipv6fixedaddresstemplate/<object-reference>",
  "logic_filter_rules": ["<logic_filter_rules>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="ipv6fixedaddresstemplate-name"></span><span id="ipv6fixedaddresstemplate.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>Name of an IPv6 fixed address template object.</p>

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
GET https://<host>/wapi/v2.13.7/ipv6fixedaddresstemplate?name=%3Cname%3E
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
  "_ref": "ipv6fixedaddresstemplate/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-number-of-addresses">
<span id="number-of-addresses"></span><span id="ipv6fixedaddresstemplate-number-of-addresses"></span><span id="ipv6fixedaddresstemplate.number_of_addresses"></span>

<h3 id="field-number-of-addresses"><code>number_of_addresses</code></h3>

<p>The number of IPv6 addresses for this fixed address.</p>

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



#### number_of_addresses examples

<div class="field-examples" data-field-example="field-number-of-addresses">

Request body example:

```json
{
  "number_of_addresses": 10
}
```

Response field example:

```json
{
  "_ref": "ipv6fixedaddresstemplate/<object-reference>",
  "number_of_addresses": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-offset">
<span id="offset"></span><span id="ipv6fixedaddresstemplate-offset"></span><span id="ipv6fixedaddresstemplate.offset"></span>

<h3 id="field-offset"><code>offset</code></h3>

<p>The start address offset for this IPv6 fixed address.</p>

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



#### offset examples

<div class="field-examples" data-field-example="field-offset">

Request body example:

```json
{
  "offset": 10
}
```

Response field example:

```json
{
  "_ref": "ipv6fixedaddresstemplate/<object-reference>",
  "offset": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-options">
<span id="options"></span><span id="ipv6fixedaddresstemplate-options"></span><span id="ipv6fixedaddresstemplate.options"></span>

<h3 id="field-options"><code>options</code></h3>

<p>An array of <a href="/reference/structs/#struct-dhcpoption">DHCP option</a> structs
that lists the DHCP options associated with the object.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-dhcpoption">DHCP option</a> struct array. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>[ { &#39;name&#39;: &#39;dhcp-lease-time&#39;,
&#39;num&#39;: 51,
&#39;use_option&#39;: False,
&#39;value&#39;: &#39;43200&#39;,
&#39;vendor_class&#39;: &#39;DHCP&#39;}]
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>options is associated with the field <a href="/reference/objects/ipv6fixedaddresstemplate/#ipv6fixedaddresstemplate-use-options">use_options</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### options examples

<div class="field-examples" data-field-example="field-options">

Request body example:

```json
{
  "options": ["<options>"]
}
```

Response field example:

```json
{
  "_ref": "ipv6fixedaddresstemplate/<object-reference>",
  "options": ["<options>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-preferred-lifetime">
<span id="preferred-lifetime"></span><span id="ipv6fixedaddresstemplate-preferred-lifetime"></span><span id="ipv6fixedaddresstemplate.preferred_lifetime"></span>

<h3 id="field-preferred-lifetime"><code>preferred_lifetime</code></h3>

<p>The preferred lifetime value for this
DHCP IPv6 fixed address template object.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 27000 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>27000</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>preferred_lifetime is associated with the field <a href="/reference/objects/ipv6fixedaddresstemplate/#ipv6fixedaddresstemplate-use-preferred-lifetime">use_preferred_lifetime</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### preferred_lifetime examples

<div class="field-examples" data-field-example="field-preferred-lifetime">

Request body example:

```json
{
  "preferred_lifetime": 10
}
```

Response field example:

```json
{
  "_ref": "ipv6fixedaddresstemplate/<object-reference>",
  "preferred_lifetime": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-domain-name">
<span id="use-domain-name"></span><span id="ipv6fixedaddresstemplate-use-domain-name"></span><span id="ipv6fixedaddresstemplate.use_domain_name"></span>

<h3 id="field-use-domain-name"><code>use_domain_name</code></h3>

<p>Use flag for: domain_name</p>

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



#### use_domain_name examples

<div class="field-examples" data-field-example="field-use-domain-name">

Request body example:

```json
{
  "use_domain_name": true
}
```

Response field example:

```json
{
  "_ref": "ipv6fixedaddresstemplate/<object-reference>",
  "use_domain_name": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-domain-name-servers">
<span id="use-domain-name-servers"></span><span id="ipv6fixedaddresstemplate-use-domain-name-servers"></span><span id="ipv6fixedaddresstemplate.use_domain_name_servers"></span>

<h3 id="field-use-domain-name-servers"><code>use_domain_name_servers</code></h3>

<p>Use flag for: domain_name_servers</p>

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



#### use_domain_name_servers examples

<div class="field-examples" data-field-example="field-use-domain-name-servers">

Request body example:

```json
{
  "use_domain_name_servers": true
}
```

Response field example:

```json
{
  "_ref": "ipv6fixedaddresstemplate/<object-reference>",
  "use_domain_name_servers": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-logic-filter-rules">
<span id="use-logic-filter-rules"></span><span id="ipv6fixedaddresstemplate-use-logic-filter-rules"></span><span id="ipv6fixedaddresstemplate.use_logic_filter_rules"></span>

<h3 id="field-use-logic-filter-rules"><code>use_logic_filter_rules</code></h3>

<p>Use flag for: logic_filter_rules</p>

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



#### use_logic_filter_rules examples

<div class="field-examples" data-field-example="field-use-logic-filter-rules">

Request body example:

```json
{
  "use_logic_filter_rules": true
}
```

Response field example:

```json
{
  "_ref": "ipv6fixedaddresstemplate/<object-reference>",
  "use_logic_filter_rules": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-options">
<span id="use-options"></span><span id="ipv6fixedaddresstemplate-use-options"></span><span id="ipv6fixedaddresstemplate.use_options"></span>

<h3 id="field-use-options"><code>use_options</code></h3>

<p>Use flag for: options</p>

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



#### use_options examples

<div class="field-examples" data-field-example="field-use-options">

Request body example:

```json
{
  "use_options": true
}
```

Response field example:

```json
{
  "_ref": "ipv6fixedaddresstemplate/<object-reference>",
  "use_options": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-preferred-lifetime">
<span id="use-preferred-lifetime"></span><span id="ipv6fixedaddresstemplate-use-preferred-lifetime"></span><span id="ipv6fixedaddresstemplate.use_preferred_lifetime"></span>

<h3 id="field-use-preferred-lifetime"><code>use_preferred_lifetime</code></h3>

<p>Use flag for: preferred_lifetime</p>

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



#### use_preferred_lifetime examples

<div class="field-examples" data-field-example="field-use-preferred-lifetime">

Request body example:

```json
{
  "use_preferred_lifetime": true
}
```

Response field example:

```json
{
  "_ref": "ipv6fixedaddresstemplate/<object-reference>",
  "use_preferred_lifetime": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-valid-lifetime">
<span id="use-valid-lifetime"></span><span id="ipv6fixedaddresstemplate-use-valid-lifetime"></span><span id="ipv6fixedaddresstemplate.use_valid_lifetime"></span>

<h3 id="field-use-valid-lifetime"><code>use_valid_lifetime</code></h3>

<p>Use flag for: valid_lifetime</p>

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



#### use_valid_lifetime examples

<div class="field-examples" data-field-example="field-use-valid-lifetime">

Request body example:

```json
{
  "use_valid_lifetime": true
}
```

Response field example:

```json
{
  "_ref": "ipv6fixedaddresstemplate/<object-reference>",
  "use_valid_lifetime": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-valid-lifetime">
<span id="valid-lifetime"></span><span id="ipv6fixedaddresstemplate-valid-lifetime"></span><span id="ipv6fixedaddresstemplate.valid_lifetime"></span>

<h3 id="field-valid-lifetime"><code>valid_lifetime</code></h3>

<p>The valid lifetime value for this
DHCP IPv6 fixed address template object.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 43200 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>43200</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>valid_lifetime is associated with the field <a href="/reference/objects/ipv6fixedaddresstemplate/#ipv6fixedaddresstemplate-use-valid-lifetime">use_valid_lifetime</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### valid_lifetime examples

<div class="field-examples" data-field-example="field-valid-lifetime">

Request body example:

```json
{
  "valid_lifetime": 10
}
```

Response field example:

```json
{
  "_ref": "ipv6fixedaddresstemplate/<object-reference>",
  "valid_lifetime": 10
}
```

</div>

</section>

## Examples

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-330-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-330-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-330-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-330-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-330-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-330-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-330-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-330-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-330-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-330-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-330-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-330-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-330-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-330-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/ipv6fixedaddresstemplate?_return_fields=comment%2Cname&_max_results=25"
```

</div>
<div id="tabs-330-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-330-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/ipv6fixedaddresstemplate?_return_fields=comment%2Cname&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-330-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-330-python-tab" data-language="python">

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
url = f"https://{host}/wapi/v2.13.7/ipv6fixedaddresstemplate"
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
<div id="tabs-330-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-330-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/ipv6fixedaddresstemplate?_return_fields=comment%2Cname&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-330-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-330-go-tab" data-language="go">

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

    endpoint := url.URL{Scheme: "https", Host: host, Path: "/wapi/v2.13.7/ipv6fixedaddresstemplate"}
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
<div id="tabs-330-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-330-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/ipv6fixedaddresstemplate", host);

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
<button id="tabs-331-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-331-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-331-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-331-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-331-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-331-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-331-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-331-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-331-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-331-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-331-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-331-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-331-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-331-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "name": "<name>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/ipv6fixedaddresstemplate"
```

</div>
<div id="tabs-331-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-331-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/ipv6fixedaddresstemplate"
```

</div>
<div id="tabs-331-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-331-python-tab" data-language="python">

```python
import os
import requests

# Replace placeholder payload values with valid data for your Grid.
payload = {
  "name": "<name>"
}

# Create requests target the object collection endpoint.
response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/ipv6fixedaddresstemplate",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-331-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-331-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "name": "<name>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/ipv6fixedaddresstemplate"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-331-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-331-go-tab" data-language="go">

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
  "name": "<name>"
}`)

    ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
    defer cancel()

    req, err := http.NewRequestWithContext(ctx, http.MethodPost, "https://"+host+"/wapi/v2.13.7/ipv6fixedaddresstemplate", bytes.NewReader(payload))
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
<div id="tabs-331-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-331-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/ipv6fixedaddresstemplate", host);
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
<button id="tabs-332-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-332-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-332-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-332-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-332-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-332-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-332-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-332-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-332-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-332-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-332-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-332-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-332-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-332-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "comment": "<comment>",   "domain_name": "<domain_name>" }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-332-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-332-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "comment": "<comment>",   "domain_name": "<domain_name>" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-332-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-332-python-tab" data-language="python">

```python
import os
import requests

# PUT requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search.
payload = {
  "comment": "<comment>",
  "domain_name": "<domain_name>"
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
<div id="tabs-332-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-332-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "comment": "<comment>",
  "domain_name": "<domain_name>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-332-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-332-go-tab" data-language="go">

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
  "comment": "<comment>",
  "domain_name": "<domain_name>"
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
<div id="tabs-332-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-332-rust-tab" data-language="rust">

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
  "domain_name": "<domain_name>"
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
<button id="tabs-333-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-333-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-333-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-333-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-333-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-333-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-333-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-333-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-333-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-333-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-333-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-333-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-333-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-333-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-333-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-333-bash-tab" data-language="bash">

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
<div id="tabs-333-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-333-python-tab" data-language="python">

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
<div id="tabs-333-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-333-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-333-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-333-go-tab" data-language="go">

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
<div id="tabs-333-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-333-rust-tab" data-language="rust">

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
    "_ref": "ipv6fixedaddresstemplate/<object-reference>",
    "comment": "<comment>"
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
<tr class="row-even"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>domain_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>domain_name_servers</p></td>
<td><p>[String]</p></td>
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
<tr class="row-even"><td><p>logic_filter_rules</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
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
<tr class="row-even"><td><p>number_of_addresses</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>offset</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>options</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>preferred_lifetime</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_domain_name</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_domain_name_servers</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_logic_filter_rules</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_options</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_preferred_lifetime</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_valid_lifetime</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>valid_lifetime</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
