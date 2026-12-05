---
layout: "layouts/object.njk"
title: "dtc:monitor:http : DTC HTTP monitor object."
objectName: "dtc:monitor:http"
objectTitle: "DTC HTTP monitor object"
description: "The DTC HTTP monitor object is used to determine the health of a HTTP service by first sending a specific http message to a server and then examining the response received from the server. The validation is successful if the received response matches the expected message."
sourcePath: "objects/dtc.monitor.http.html"
permalink: "/reference/objects/dtc-monitor-http/index.html"
---

<span id="module-dtc:monitor:http"></span><span id="dtc-monitor-http-dtc-http-monitor-object"></span>

## Object reference

<p>References to dtc:monitor:http are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of a DTC HTTP monitor object reference has the following
components:</p>
<blockquote><ul>
<li><p>Name of DTC HTTP monitor</p></li>
</ul>
</blockquote>
<p>Example: dtc:monitor:http/ZG5zLm5ldHdvcmtfdmlldyQxMTk:DTCHttp1</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/dtc:monitor:http` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/dtc:monitor:http` | Create operation against the object collection. Request body contains writable fields. |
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
| [`ciphers`](#field-ciphers) | String. | Optional/conditional | Yes | Yes | No |
| [`client_cert`](#field-client-cert) | String. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | Yes | No |
| [`comment`](#field-comment) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`content_check`](#field-content-check) | String. Valid values are: EXTRACT MATCH NONE | Optional/conditional | Yes | Yes | No |
| [`content_check_input`](#field-content-check-input) | String. Valid values are: ALL BODY HEADERS | Optional/conditional | Yes | Yes | No |
| [`content_check_op`](#field-content-check-op) | String. Valid values are: EQ GEQ LEQ NEQ | Optional/conditional | Yes | Yes | No |
| [`content_check_regex`](#field-content-check-regex) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`content_extract_group`](#field-content-extract-group) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`content_extract_type`](#field-content-extract-type) | String. Valid values are: INTEGER STRING | Optional/conditional | Yes | Yes | No |
| [`content_extract_value`](#field-content-extract-value) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`enable_sni`](#field-enable-sni) | Bool. | Optional/conditional | Yes | Yes | No |
| [`extattrs`](#field-extattrs) | Extensible attributes. This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. | Optional/conditional | Yes | Yes | Yes |
| [`interval`](#field-interval) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`name`](#field-name) | String. Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`port`](#field-port) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`request`](#field-request) | String. | Optional/conditional | Yes | Yes | No |
| [`result`](#field-result) | String. Valid values are: ANY CODE_IS CODE_IS_NOT | Optional/conditional | Yes | Yes | No |
| [`result_code`](#field-result-code) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`retry_down`](#field-retry-down) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`retry_up`](#field-retry-up) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`secure`](#field-secure) | Bool. | Optional/conditional | Yes | Yes | No |
| [`timeout`](#field-timeout) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`validate_cert`](#field-validate-cert) | Bool. | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-ciphers">
<span id="ciphers"></span><span id="dtc-monitor-http-ciphers"></span><span id="dtc:monitor:http.ciphers"></span>

<h3 id="field-ciphers"><code>ciphers</code></h3>

<p>An optional cipher list for a secure HTTP/S connection.</p>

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



#### ciphers examples

<div class="field-examples" data-field-example="field-ciphers">

Request body example:

```json
{
  "ciphers": "<ciphers>"
}
```

Response field example:

```json
{
  "_ref": "dtc:monitor:http/<object-reference>",
  "ciphers": "<ciphers>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-client-cert">
<span id="client-cert"></span><span id="dtc-monitor-http-client-cert"></span><span id="dtc:monitor:http.client_cert"></span>

<h3 id="field-client-cert"><code>client_cert</code></h3>

<p>An optional client certificate, supplied in a secure HTTP/S mode
if present.</p>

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



#### client_cert examples

<div class="field-examples" data-field-example="field-client-cert">

Request body example:

```json
{
  "client_cert": "<client_cert>"
}
```

Response field example:

```json
{
  "_ref": "dtc:monitor:http/<object-reference>",
  "client_cert": "<client_cert>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="dtc-monitor-http-comment"></span><span id="dtc:monitor:http.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>Comment for this DTC monitor; maximum 256 characters.</p>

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
GET https://<host>/wapi/v2.13.7/dtc:monitor:http?comment=%3Ccomment%3E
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
  "_ref": "dtc:monitor:http/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-content-check">
<span id="content-check"></span><span id="dtc-monitor-http-content-check"></span><span id="dtc:monitor:http.content_check"></span>

<h3 id="field-content-check"><code>content_check</code></h3>

<p>The content check type.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: EXTRACT MATCH NONE |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | NONE |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>NONE</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### content_check examples

<div class="field-examples" data-field-example="field-content-check">

Request body example:

```json
{
  "content_check": "<content_check>"
}
```

Response field example:

```json
{
  "_ref": "dtc:monitor:http/<object-reference>",
  "content_check": "<content_check>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-content-check-input">
<span id="content-check-input"></span><span id="dtc-monitor-http-content-check-input"></span><span id="dtc:monitor:http.content_check_input"></span>

<h3 id="field-content-check-input"><code>content_check_input</code></h3>

<p>A portion of response to use as input for content check.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: ALL BODY HEADERS |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | ALL |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>ALL</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### content_check_input examples

<div class="field-examples" data-field-example="field-content-check-input">

Request body example:

```json
{
  "content_check_input": "<content_check_input>"
}
```

Response field example:

```json
{
  "_ref": "dtc:monitor:http/<object-reference>",
  "content_check_input": "<content_check_input>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-content-check-op">
<span id="content-check-op"></span><span id="dtc-monitor-http-content-check-op"></span><span id="dtc:monitor:http.content_check_op"></span>

<h3 id="field-content-check-op"><code>content_check_op</code></h3>

<p>A content check success criteria operator.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: EQ GEQ LEQ NEQ |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### content_check_op examples

<div class="field-examples" data-field-example="field-content-check-op">

Request body example:

```json
{
  "content_check_op": "<content_check_op>"
}
```

Response field example:

```json
{
  "_ref": "dtc:monitor:http/<object-reference>",
  "content_check_op": "<content_check_op>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-content-check-regex">
<span id="content-check-regex"></span><span id="dtc-monitor-http-content-check-regex"></span><span id="dtc:monitor:http.content_check_regex"></span>

<h3 id="field-content-check-regex"><code>content_check_regex</code></h3>

<p>A content check regular expression.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### content_check_regex examples

<div class="field-examples" data-field-example="field-content-check-regex">

Request body example:

```json
{
  "content_check_regex": "<content_check_regex>"
}
```

Response field example:

```json
{
  "_ref": "dtc:monitor:http/<object-reference>",
  "content_check_regex": "<content_check_regex>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-content-extract-group">
<span id="content-extract-group"></span><span id="dtc-monitor-http-content-extract-group"></span><span id="dtc:monitor:http.content_extract_group"></span>

<h3 id="field-content-extract-group"><code>content_extract_group</code></h3>

<p>A content extraction sub-expression to extract.</p>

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



#### content_extract_group examples

<div class="field-examples" data-field-example="field-content-extract-group">

Request body example:

```json
{
  "content_extract_group": 10
}
```

Response field example:

```json
{
  "_ref": "dtc:monitor:http/<object-reference>",
  "content_extract_group": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-content-extract-type">
<span id="content-extract-type"></span><span id="dtc-monitor-http-content-extract-type"></span><span id="dtc:monitor:http.content_extract_type"></span>

<h3 id="field-content-extract-type"><code>content_extract_type</code></h3>

<p>A content extraction expected type for the extracted data.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: INTEGER STRING |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | STRING |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>STRING</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### content_extract_type examples

<div class="field-examples" data-field-example="field-content-extract-type">

Request body example:

```json
{
  "content_extract_type": 10
}
```

Response field example:

```json
{
  "_ref": "dtc:monitor:http/<object-reference>",
  "content_extract_type": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-content-extract-value">
<span id="content-extract-value"></span><span id="dtc-monitor-http-content-extract-value"></span><span id="dtc:monitor:http.content_extract_value"></span>

<h3 id="field-content-extract-value"><code>content_extract_value</code></h3>

<p>A content extraction value to compare with extracted result.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### content_extract_value examples

<div class="field-examples" data-field-example="field-content-extract-value">

Request body example:

```json
{
  "content_extract_value": "<content_extract_value>"
}
```

Response field example:

```json
{
  "_ref": "dtc:monitor:http/<object-reference>",
  "content_extract_value": "<content_extract_value>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-sni">
<span id="enable-sni"></span><span id="dtc-monitor-http-enable-sni"></span><span id="dtc:monitor:http.enable_sni"></span>

<h3 id="field-enable-sni"><code>enable_sni</code></h3>

<p>Determines whether the Server Name Indication (SNI) for HTTPS monitor
is enabled.</p>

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



#### enable_sni examples

<div class="field-examples" data-field-example="field-enable-sni">

Request body example:

```json
{
  "enable_sni": true
}
```

Response field example:

```json
{
  "_ref": "dtc:monitor:http/<object-reference>",
  "enable_sni": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-extattrs">
<span id="extattrs"></span><span id="dtc-monitor-http-extattrs"></span><span id="dtc:monitor:http.extattrs"></span>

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
GET https://<host>/wapi/v2.13.7/dtc:monitor:http?extattrs=%3Cextattrs%3E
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
  "_ref": "dtc:monitor:http/<object-reference>",
  "extattrs": {"<attribute-name>": {"value": "<value>"}}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-interval">
<span id="interval"></span><span id="dtc-monitor-http-interval"></span><span id="dtc:monitor:http.interval"></span>

<h3 id="field-interval"><code>interval</code></h3>

<p>The interval for TCP health check.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 5 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>5</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### interval examples

<div class="field-examples" data-field-example="field-interval">

Request body example:

```json
{
  "interval": 10
}
```

Response field example:

```json
{
  "_ref": "dtc:monitor:http/<object-reference>",
  "interval": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="dtc-monitor-http-name"></span><span id="dtc:monitor:http.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The display name for this DTC monitor.</p>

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
GET https://<host>/wapi/v2.13.7/dtc:monitor:http?name=%3Cname%3E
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
  "_ref": "dtc:monitor:http/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-port">
<span id="port"></span><span id="dtc-monitor-http-port"></span><span id="dtc:monitor:http.port"></span>

<h3 id="field-port"><code>port</code></h3>

<p>Port for TCP requests.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 80 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>80</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### port examples

<div class="field-examples" data-field-example="field-port">

Request body example:

```json
{
  "port": 10
}
```

Response field example:

```json
{
  "_ref": "dtc:monitor:http/<object-reference>",
  "port": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-request">
<span id="request"></span><span id="dtc-monitor-http-request"></span><span id="dtc:monitor:http.request"></span>

<h3 id="field-request"><code>request</code></h3>

<p>An HTTP request to send.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | GET / |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>GET /</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### request examples

<div class="field-examples" data-field-example="field-request">

Request body example:

```json
{
  "request": "<request>"
}
```

Response field example:

```json
{
  "_ref": "dtc:monitor:http/<object-reference>",
  "request": "<request>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-result">
<span id="result"></span><span id="dtc-monitor-http-result"></span><span id="dtc:monitor:http.result"></span>

<h3 id="field-result"><code>result</code></h3>

<p>The type of an expected result.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: ANY CODE_IS CODE_IS_NOT |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | ANY |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>ANY</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### result examples

<div class="field-examples" data-field-example="field-result">

Request body example:

```json
{
  "result": "<result>"
}
```

Response field example:

```json
{
  "_ref": "dtc:monitor:http/<object-reference>",
  "result": "<result>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-result-code">
<span id="result-code"></span><span id="dtc-monitor-http-result-code"></span><span id="dtc:monitor:http.result_code"></span>

<h3 id="field-result-code"><code>result_code</code></h3>

<p>The expected return code.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 200 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>200</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### result_code examples

<div class="field-examples" data-field-example="field-result-code">

Request body example:

```json
{
  "result_code": 10
}
```

Response field example:

```json
{
  "_ref": "dtc:monitor:http/<object-reference>",
  "result_code": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-retry-down">
<span id="retry-down"></span><span id="dtc-monitor-http-retry-down"></span><span id="dtc:monitor:http.retry_down"></span>

<h3 id="field-retry-down"><code>retry_down</code></h3>

<p>The value of how many times the server should appear as down
to be treated as dead after it was alive.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 1 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>1</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### retry_down examples

<div class="field-examples" data-field-example="field-retry-down">

Request body example:

```json
{
  "retry_down": 10
}
```

Response field example:

```json
{
  "_ref": "dtc:monitor:http/<object-reference>",
  "retry_down": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-retry-up">
<span id="retry-up"></span><span id="dtc-monitor-http-retry-up"></span><span id="dtc:monitor:http.retry_up"></span>

<h3 id="field-retry-up"><code>retry_up</code></h3>

<p>The value of how many times the server should appear as up
to be treated as alive after it was dead.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 1 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>1</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### retry_up examples

<div class="field-examples" data-field-example="field-retry-up">

Request body example:

```json
{
  "retry_up": 10
}
```

Response field example:

```json
{
  "_ref": "dtc:monitor:http/<object-reference>",
  "retry_up": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-secure">
<span id="secure"></span><span id="dtc-monitor-http-secure"></span><span id="dtc:monitor:http.secure"></span>

<h3 id="field-secure"><code>secure</code></h3>

<p>The connection security status.</p>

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



#### secure examples

<div class="field-examples" data-field-example="field-secure">

Request body example:

```json
{
  "secure": true
}
```

Response field example:

```json
{
  "_ref": "dtc:monitor:http/<object-reference>",
  "secure": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-timeout">
<span id="timeout"></span><span id="dtc-monitor-http-timeout"></span><span id="dtc:monitor:http.timeout"></span>

<h3 id="field-timeout"><code>timeout</code></h3>

<p>The timeout for TCP health check in seconds.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 15 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>15</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### timeout examples

<div class="field-examples" data-field-example="field-timeout">

Request body example:

```json
{
  "timeout": 10
}
```

Response field example:

```json
{
  "_ref": "dtc:monitor:http/<object-reference>",
  "timeout": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-validate-cert">
<span id="validate-cert"></span><span id="dtc-monitor-http-validate-cert"></span><span id="dtc:monitor:http.validate_cert"></span>

<h3 id="field-validate-cert"><code>validate_cert</code></h3>

<p>Determines whether the validation of the remote server’s certificate
is enabled.</p>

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



#### validate_cert examples

<div class="field-examples" data-field-example="field-validate-cert">

Request body example:

```json
{
  "validate_cert": true
}
```

Response field example:

```json
{
  "_ref": "dtc:monitor:http/<object-reference>",
  "validate_cert": true
}
```

</div>

</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-136-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-136-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-136-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-136-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-136-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-136-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-136-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-136-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-136-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-136-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-136-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-136-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-136-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-136-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc:monitor:http?_return_fields=comment%2Cname&_max_results=25"
```

</div>
<div id="tabs-136-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-136-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc:monitor:http?_return_fields=comment%2Cname&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-136-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-136-python-tab" data-language="python">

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
    "dtc:monitor:http",
    params={"_return_fields": "comment,name", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-136-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-136-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/dtc:monitor:http?_return_fields=comment%2Cname&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-136-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-136-go-tab" data-language="go">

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

    object := newWAPIObject("dtc:monitor:http", []string{"comment", "name"}, nil)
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
<div id="tabs-136-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-136-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/dtc:monitor:http", host);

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
https://GRID_HOST/wapi/v2.13.7/dtc:monitor:http?comment%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

### Create example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-137-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-137-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-137-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-137-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-137-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-137-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-137-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-137-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-137-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-137-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-137-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-137-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-137-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-137-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "name": "<name>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc:monitor:http"
```

</div>
<div id="tabs-137-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-137-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc:monitor:http"
```

</div>
<div id="tabs-137-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-137-python-tab" data-language="python">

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
response = wapi.post("dtc:monitor:http", json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-137-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-137-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "name": "<name>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/dtc:monitor:http"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-137-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-137-go-tab" data-language="go">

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

    object := newWAPIObject("dtc:monitor:http", nil, payload)
    ref, err := conn.CreateObject(object)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-137-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-137-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/dtc:monitor:http", host);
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
<button id="tabs-138-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-138-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-138-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-138-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-138-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-138-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-138-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-138-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-138-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-138-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-138-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-138-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-138-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-138-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "ciphers": "<ciphers>",   "client_cert": "<client_cert>" }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-138-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-138-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "ciphers": "<ciphers>",   "client_cert": "<client_cert>" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-138-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-138-python-tab" data-language="python">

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
  "ciphers": "<ciphers>",
  "client_cert": "<client_cert>"
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-138-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-138-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "ciphers": "<ciphers>",
  "client_cert": "<client_cert>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-138-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-138-go-tab" data-language="go">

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
  "ciphers": "<ciphers>",
  "client_cert": "<client_cert>"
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
<div id="tabs-138-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-138-rust-tab" data-language="rust">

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
  "ciphers": "<ciphers>",
  "client_cert": "<client_cert>"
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
<button id="tabs-139-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-139-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-139-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-139-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-139-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-139-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-139-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-139-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-139-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-139-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-139-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-139-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-139-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-139-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-139-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-139-bash-tab" data-language="bash">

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
<div id="tabs-139-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-139-python-tab" data-language="python">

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
<div id="tabs-139-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-139-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-139-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-139-go-tab" data-language="go">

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
<div id="tabs-139-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-139-rust-tab" data-language="rust">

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
    "_ref": "dtc:monitor:http/<object-reference>",
    "ciphers": "<ciphers>"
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
<tr class="row-even"><td><p>ciphers</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>client_cert</p></td>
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
<tr class="row-odd"><td><p>content_check</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>content_check_input</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>content_check_op</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>content_check_regex</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>content_extract_group</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>content_extract_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>content_extract_value</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_sni</p></td>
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
<tr class="row-even"><td><p>interval</p></td>
<td><p>Unsigned int</p></td>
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
<tr class="row-even"><td><p>port</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>request</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>result</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>result_code</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>retry_down</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>retry_up</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>secure</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>timeout</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>validate_cert</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
