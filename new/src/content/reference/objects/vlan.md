---
layout: "layouts/object.njk"
title: "vlan : VLAN object."
objectName: "vlan"
objectTitle: "VLAN object"
description: "WAPI object reference and examples."
sourcePath: "objects/vlan.html"
permalink: "/reference/objects/vlan/index.html"
---

<span id="module-vlan"></span><span id="vlan-vlan-object"></span>

## Object reference

<p>References to vlan are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the vlan object reference has the
following components:</p>
<blockquote><ul>
<li><p>Name of VLAN View or/and VLAN Range to which this VLAN belongs.</p></li>
<li><p>Name of the VLAN.</p></li>
<li><p>Id of the VLAN.</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>vlan/ZG5zLnZsYW4kLmNvbS5pbmZvYmxveC5kbn:vl_view1/vlan1/1
vlan/ZG5zLnZsYW4kLmNvbS5pbmZvYmxveC5kbn:vl_view1/vl_range1/vlan1/1</p>
</dd>
</dl>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/vlan` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/vlan` | Create operation against the object collection. Request body contains writable fields. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |
| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are omitted from this table.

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

- `id`
- `name`
- `parent`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`assigned_to`](#field-assigned-to) | An array of the following objects: <a href="#legacy-link">network</a>, <a href="#legacy-link">ipv6network</a>. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | No | Yes |
| [`comment`](#field-comment) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`contact`](#field-contact) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`department`](#field-department) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`description`](#field-description) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`extattrs`](#field-extattrs) | Extensible attributes. This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. | Optional/conditional | Yes | Yes | Yes |
| [`id`](#field-id) | Unsigned integer. <blockquote><blockquote> The field also supports automatic selection of the next available VLAN ID in the specified vlanview or vlanrange. You can specify the vlanview or vlanrange in the following way: Using a vlanview or vlanrange WAPI reference: func:nextavailablevlanid:&lt;reference&gt; Scheduled and approval operations are not supported when using the automatic VLAN ID selection. When you specify a vlanview/vlanrange for automatic VLAN ID selection, you should also add a parent field in the object to be inserted with the same vlanview/vlanrange because the vlanview/vlanrange for automatic VLAN ID selection is not used for the actual object insertion. NOTE: Automatic selection is supported only for JSON and XML requests. Examples: func:nextavailablevlanid:vlanview/ZG5zLnZsYW5fdmlldyRW:vl_view1/1/100 func:nextavailablevlanid:vlanrange/ZG5zLm5ldHdvcmskMTAu:vl_view1/vl_range1/1/10 </blockquote> This field can also be retrieved from a function call as part of an object insertion. The supported function calls for this field are: <blockquote> <a href="/reference/objects/vlanview/#vlanview-next-available-vlan-id">the next_available_vlan_id function call in object vlanview</a> (default parameters: <strong>{‘num’: 1}</strong>) <a href="/reference/objects/vlanrange/#vlanrange-next-available-vlan-id">the next_available_vlan_id function call in object vlanrange</a> (default parameters: <strong>{‘num’: 1}</strong>) </blockquote> To find out if the function can be called when _object_parameters matches multiple objects, see the function documentation. The default parameters are passed to the specified function call and can be overridden by passing different values for the same parameter in _parameters. To execute the function call, a dictionary must be set in this field with the following parameters: <blockquote> <colgroup> <col /> <col /> <col /> </colgroup> Mandatory Name Comment Y <strong>_object_function</strong> The name of the function. Y <strong>_result_field</strong> The field in which the function returns its result. See comment <strong>_object</strong> The WAPI object type on which the function calls. Either _object or _object_ref must be set. See comment <strong>_object_ref</strong> A WAPI object reference on which the function calls. Either _object or _object_ref must be set. N <strong>_parameters</strong> The parameters to be passed to the function. See comment <strong>_object_parameters</strong> The parameters used for the object search, mandatory if _object is set. </blockquote> As part of the insertion, the object identified by _object and _object_parameters will be fetched, and the function identified by _object_function will be called with the parameters specified in _parameters. The result of this function will be retrieved and the field of this function specified in _result_field will be extracted and used as the value for this field. Note that if the function call returns a list, and the field requires a single value, the first value on the list will be used. The following example uses a value for the ‘next_available_ip’ field in the 9.0.0.0/8 network, excluding IP addresses 9.0.0.1 and 9.0.0.2: <pre class="code-block"><code>{ &#39;_object_function&#39;: &#39;next_available_ip&#39;, &#39;_parameters&#39;: { &#39;exclude&#39;: [&#39;9.0.0.1&#39;, &#39;9.0.0.2&#39;], }, &#39;_result_field&#39;: &#39;ips&#39;, &#39;_object&#39;: &#39;network&#39;, &#39;_object_parameters&#39;: { &#39;network&#39;: &#39;9.0.0.0/8&#39;, &#39;network_view&#39;: &#39;newdefaultnv&#39;, } } </code></pre> Note this function call might not be valid for this particular field, this is just an example. </blockquote> | Required | Yes | Yes | Yes |
| [`name`](#field-name) | String. Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`parent`](#field-parent) | String. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Required | Yes | Yes | Yes |
| [`reserved`](#field-reserved) | Bool. | Optional/conditional | Yes | Yes | Yes |
| [`status`](#field-status) | String. Valid values are: ASSIGNED RESERVED UNASSIGNED | Optional/conditional | Yes | No | Yes |

<section class="field-detail" aria-labelledby="field-assigned-to">
<span id="assigned-to"></span><span id="vlan-assigned-to"></span><span id="vlan.assigned_to"></span>

<h3 id="field-assigned-to"><code>assigned_to</code></h3>

<p>List of objects VLAN is assigned to.</p>

| Attribute | Value |
|---|---|
| Type | An array of the following objects: <a href="#legacy-link">network</a>, <a href="#legacy-link">ipv6network</a>. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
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

<p>The assigned_to cannot be updated.</p>
<p>assigned_to cannot be written.</p></div>

#### assigned_to examples

<div class="field-examples" data-field-example="field-assigned-to">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/vlan?assigned_to=%3Cassigned_to%3E
```

Response field example:

```json
{
  "_ref": "vlan/<object-reference>",
  "assigned_to": ["<assigned_to>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="vlan-comment"></span><span id="vlan.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>A descriptive comment for this VLAN.</p>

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
GET https://<host>/wapi/v2.13.7/vlan?comment=%3Ccomment%3E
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
  "_ref": "vlan/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-contact">
<span id="contact"></span><span id="vlan-contact"></span><span id="vlan.contact"></span>

<h3 id="field-contact"><code>contact</code></h3>

<p>Contact information for person/team managing or using VLAN.</p>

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



#### contact examples

<div class="field-examples" data-field-example="field-contact">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/vlan?contact=%3Ccontact%3E
```

Request body example:

```json
{
  "contact": "<contact>"
}
```

Response field example:

```json
{
  "_ref": "vlan/<object-reference>",
  "contact": "<contact>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-department">
<span id="department"></span><span id="vlan-department"></span><span id="vlan.department"></span>

<h3 id="field-department"><code>department</code></h3>

<p>Department where VLAN is used.</p>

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



#### department examples

<div class="field-examples" data-field-example="field-department">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/vlan?department=%3Cdepartment%3E
```

Request body example:

```json
{
  "department": "<department>"
}
```

Response field example:

```json
{
  "_ref": "vlan/<object-reference>",
  "department": "<department>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-description">
<span id="description"></span><span id="vlan-description"></span><span id="vlan.description"></span>

<h3 id="field-description"><code>description</code></h3>

<p>Description for the VLAN object, may be potentially used
for longer VLAN names.</p>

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



#### description examples

<div class="field-examples" data-field-example="field-description">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/vlan?description=%3Cdescription%3E
```

Request body example:

```json
{
  "description": "<description>"
}
```

Response field example:

```json
{
  "_ref": "vlan/<object-reference>",
  "description": "<description>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-extattrs">
<span id="extattrs"></span><span id="vlan-extattrs"></span><span id="vlan.extattrs"></span>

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
GET https://<host>/wapi/v2.13.7/vlan?extattrs=%3Cextattrs%3E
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
  "_ref": "vlan/<object-reference>",
  "extattrs": {"<attribute-name>": {"value": "<value>"}}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-id">
<span id="id"></span><span id="vlan-id"></span><span id="vlan.id"></span>

<h3 id="field-id"><code>id</code></h3>

<p>VLAN ID value.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. <blockquote><blockquote> The field also supports automatic selection of the next available VLAN ID in the specified vlanview or vlanrange. You can specify the vlanview or vlanrange in the following way: Using a vlanview or vlanrange WAPI reference: func:nextavailablevlanid:&lt;reference&gt; Scheduled and approval operations are not supported when using the automatic VLAN ID selection. When you specify a vlanview/vlanrange for automatic VLAN ID selection, you should also add a parent field in the object to be inserted with the same vlanview/vlanrange because the vlanview/vlanrange for automatic VLAN ID selection is not used for the actual object insertion. NOTE: Automatic selection is supported only for JSON and XML requests. Examples: func:nextavailablevlanid:vlanview/ZG5zLnZsYW5fdmlldyRW:vl_view1/1/100 func:nextavailablevlanid:vlanrange/ZG5zLm5ldHdvcmskMTAu:vl_view1/vl_range1/1/10 </blockquote> This field can also be retrieved from a function call as part of an object insertion. The supported function calls for this field are: <blockquote> <a href="/reference/objects/vlanview/#vlanview-next-available-vlan-id">the next_available_vlan_id function call in object vlanview</a> (default parameters: <strong>{‘num’: 1}</strong>) <a href="/reference/objects/vlanrange/#vlanrange-next-available-vlan-id">the next_available_vlan_id function call in object vlanrange</a> (default parameters: <strong>{‘num’: 1}</strong>) </blockquote> To find out if the function can be called when _object_parameters matches multiple objects, see the function documentation. The default parameters are passed to the specified function call and can be overridden by passing different values for the same parameter in _parameters. To execute the function call, a dictionary must be set in this field with the following parameters: <blockquote> <colgroup> <col /> <col /> <col /> </colgroup> Mandatory Name Comment Y <strong>_object_function</strong> The name of the function. Y <strong>_result_field</strong> The field in which the function returns its result. See comment <strong>_object</strong> The WAPI object type on which the function calls. Either _object or _object_ref must be set. See comment <strong>_object_ref</strong> A WAPI object reference on which the function calls. Either _object or _object_ref must be set. N <strong>_parameters</strong> The parameters to be passed to the function. See comment <strong>_object_parameters</strong> The parameters used for the object search, mandatory if _object is set. </blockquote> As part of the insertion, the object identified by _object and _object_parameters will be fetched, and the function identified by _object_function will be called with the parameters specified in _parameters. The result of this function will be retrieved and the field of this function specified in _result_field will be extracted and used as the value for this field. Note that if the function call returns a list, and the field requires a single value, the first value on the list will be used. The following example uses a value for the ‘next_available_ip’ field in the 9.0.0.0/8 network, excluding IP addresses 9.0.0.1 and 9.0.0.2: <pre class="code-block"><code>{ &#39;_object_function&#39;: &#39;next_available_ip&#39;, &#39;_parameters&#39;: { &#39;exclude&#39;: [&#39;9.0.0.1&#39;, &#39;9.0.0.2&#39;], }, &#39;_result_field&#39;: &#39;ips&#39;, &#39;_object&#39;: &#39;network&#39;, &#39;_object_parameters&#39;: { &#39;network&#39;: &#39;9.0.0.0/8&#39;, &#39;network_view&#39;: &#39;newdefaultnv&#39;, } } </code></pre> Note this function call might not be valid for this particular field, this is just an example. </blockquote> |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The id is part of the base object.</p></div>

#### id examples

<div class="field-examples" data-field-example="field-id">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/vlan?id=%3Cid%3E
```

Request body example:

```json
{
  "id": 10
}
```

Response field example:

```json
{
  "_ref": "vlan/<object-reference>",
  "id": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="vlan-name"></span><span id="vlan.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>Name of the VLAN.</p>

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
GET https://<host>/wapi/v2.13.7/vlan?name=%3Cname%3E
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
  "_ref": "vlan/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-parent">
<span id="parent"></span><span id="vlan-parent"></span><span id="vlan.parent"></span>

<h3 id="field-parent"><code>parent</code></h3>

<p>The VLAN View or VLAN Range to which this VLAN belongs.</p>

| Attribute | Value |
|---|---|
| Type | String. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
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

<p>The parent is part of the base object.</p></div>

#### parent examples

<div class="field-examples" data-field-example="field-parent">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/vlan?parent=%3Cparent%3E
```

Request body example:

```json
{
  "parent": "<parent>"
}
```

Response field example:

```json
{
  "_ref": "vlan/<object-reference>",
  "parent": "<parent>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-reserved">
<span id="reserved"></span><span id="vlan-reserved"></span><span id="vlan.reserved"></span>

<h3 id="field-reserved"><code>reserved</code></h3>

<p>When set VLAN can only be assigned to IPAM object manually.</p>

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



#### reserved examples

<div class="field-examples" data-field-example="field-reserved">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/vlan?reserved=%3Creserved%3E
```

Request body example:

```json
{
  "reserved": true
}
```

Response field example:

```json
{
  "_ref": "vlan/<object-reference>",
  "reserved": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-status">
<span id="status"></span><span id="vlan-status"></span><span id="vlan.status"></span>

<h3 id="field-status"><code>status</code></h3>

<p>Status of VLAN object. Can be Assigned, Unassigned, Reserved.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: ASSIGNED RESERVED UNASSIGNED |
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

<p>The status cannot be updated.</p>
<p>status cannot be written.</p></div>

#### status examples

<div class="field-examples" data-field-example="field-status">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/vlan?status=%3Cstatus%3E
```

Response field example:

```json
{
  "_ref": "vlan/<object-reference>",
  "status": "<status>"
}
```

</div>

</section>

## Search-only fields

Every documented legacy search-only field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`get_associations`](#field-get-associations) | Bool. | Search-only | No | No | Yes |

<section class="field-detail" aria-labelledby="field-get-associations">
<span id="get-associations"></span><span id="vlan-get-associations"></span><span id="vlan.get_associations"></span>

<h3 id="field-get-associations"><code>get_associations</code></h3>

<p>Option to return all associated VLANs from other VLAN Ranges.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable on update | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>get_associations is a search-only field.</p></div>

#### get_associations examples

<div class="field-examples" data-field-example="field-get-associations">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/vlan?get_associations=%3Cget_associations%3E
```

</div>

</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-804-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-804-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-804-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-804-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-804-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-804-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-804-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-804-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-804-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-804-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-804-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-804-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-804-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-804-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/vlan?_return_fields=id%2Cname%2Cparent&_max_results=25"
```

</div>
<div id="tabs-804-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-804-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/vlan?_return_fields=id%2Cname%2Cparent&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-804-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-804-python-tab" data-language="python">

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
    "vlan",
    params={"_return_fields": "id,name,parent", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-804-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-804-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/vlan?_return_fields=id%2Cname%2Cparent&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-804-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-804-go-tab" data-language="go">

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

    object := newWAPIObject("vlan", []string{"id", "name", "parent"}, nil)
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
<div id="tabs-804-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-804-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/vlan", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "id,name,parent"), ("_max_results", "25")])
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

The Search section for `assigned_to` documents regex support. The pattern `^(example1|example2)$` selects either complete value, not a literal list: replace these illustrative values with appropriate data. Matches depend on actual Grid data and may be empty.

Read-only GET URL template (replace the host; the WAPI version matches the legacy capability evidence):

```text
https://GRID_HOST/wapi/v2.13.7/vlan?assigned_to%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

### Create example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-805-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-805-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-805-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-805-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-805-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-805-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-805-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-805-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-805-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-805-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-805-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-805-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-805-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-805-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "id": "<id>",   "name": "<name>",   "parent": "<parent>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/vlan"
```

</div>
<div id="tabs-805-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-805-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "id": "<id>",   "name": "<name>",   "parent": "<parent>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/vlan"
```

</div>
<div id="tabs-805-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-805-python-tab" data-language="python">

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
  "id": "<id>",
  "name": "<name>",
  "parent": "<parent>"
}

# Create operations target the object collection endpoint.
response = wapi.post("vlan", json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-805-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-805-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "id": "<id>",
  "name": "<name>",
  "parent": "<parent>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/vlan"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-805-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-805-go-tab" data-language="go">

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
  "id": "<id>",
  "name": "<name>",
  "parent": "<parent>"
}`
    payload := map[string]interface{}{}
    if err := json.Unmarshal([]byte(payloadJSON), &payload); err != nil {
        panic(err)
    }

    object := newWAPIObject("vlan", nil, payload)
    ref, err := conn.CreateObject(object)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-805-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-805-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/vlan", host);
    let payload: Value = serde_json::from_str(r#"{
  "id": "<id>",
  "name": "<name>",
  "parent": "<parent>"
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
<button id="tabs-806-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-806-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-806-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-806-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-806-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-806-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-806-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-806-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-806-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-806-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-806-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-806-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-806-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-806-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "comment": "<comment>",   "contact": "<contact>" }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-806-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-806-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "comment": "<comment>",   "contact": "<contact>" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-806-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-806-python-tab" data-language="python">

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
  "contact": "<contact>"
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-806-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-806-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "comment": "<comment>",
  "contact": "<contact>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-806-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-806-go-tab" data-language="go">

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
  "contact": "<contact>"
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
<div id="tabs-806-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-806-rust-tab" data-language="rust">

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
  "contact": "<contact>"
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
<button id="tabs-807-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-807-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-807-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-807-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-807-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-807-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-807-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-807-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-807-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-807-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-807-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-807-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-807-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-807-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-807-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-807-bash-tab" data-language="bash">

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
<div id="tabs-807-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-807-python-tab" data-language="python">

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
<div id="tabs-807-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-807-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-807-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-807-go-tab" data-language="go">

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
<div id="tabs-807-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-807-rust-tab" data-language="rust">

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
    "_ref": "vlan/<object-reference>",
    "assigned_to": ["<assigned_to>"]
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
<tr class="row-even"><td><p>assigned_to</p></td>
<td><p>obj</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>contact</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>department</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>description</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>extattrs</p></td>
<td><p>Extattr</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>ext</p></td>
</tr>
<tr class="row-even"><td><p>id</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>parent</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>reserved</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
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
<tr class="row-even"><td><p>get_associations</p></td>
<td><p>Bool</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
