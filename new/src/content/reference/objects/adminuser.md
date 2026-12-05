---
layout: "layouts/object.njk"
title: "adminuser : Admin User object."
objectName: "adminuser"
objectTitle: "Admin User object"
description: "An admin account provides access to the Infoblox appliance. An admin account inherits the privileges and properties of the group to which it belongs."
sourcePath: "objects/adminuser.html"
permalink: "/reference/objects/adminuser/index.html"
---

<span id="module-adminuser"></span><span id="adminuser-admin-user-object"></span>

## Object reference

<p>References to adminuser are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of a dmin User properties object reference has the following
components:</p>
<ul>
<li><p>The name of the admin user</p></li>
</ul>
<p>Example: adminuser/ZG5zLm5ldHdvcmtfdmlldyQxMTk:user1</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/adminuser` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/adminuser` | Create operation against the object collection. Request body contains writable fields. |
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

- `admin_groups`
- `name`
- `password`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`admin_groups`](#field-admin-groups) | String array. The array supports a maximum of 1 element(s). | Required | Yes | Yes | Yes |
| [`auth_method`](#field-auth-method) | String. Valid values are: KEYPAIR KEYPAIR_PASSWORD | Optional/conditional | Yes | Yes | No |
| [`auth_type`](#field-auth-type) | String. Valid values are: LOCAL REMOTE SAML SAML_LOCAL | Optional/conditional | Yes | Yes | No |
| [`ca_certificate_issuer`](#field-ca-certificate-issuer) | String. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | Yes | Yes |
| [`client_certificate_serial_number`](#field-client-certificate-serial-number) | String. | Optional/conditional | Yes | Yes | Yes |
| [`comment`](#field-comment) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`disable`](#field-disable) | Bool. | Optional/conditional | Yes | Yes | No |
| [`email`](#field-email) | String. | Optional/conditional | Yes | Yes | No |
| [`enable_certificate_authentication`](#field-enable-certificate-authentication) | Bool. | Optional/conditional | Yes | Yes | No |
| [`extattrs`](#field-extattrs) | Extensible attributes. This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. | Optional/conditional | Yes | Yes | Yes |
| [`name`](#field-name) | String. Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`password`](#field-password) | String. Values with leading or trailing white space are not valid for this field. | Required | No | Yes | No |
| [`ssh_keys`](#field-ssh-keys) | A <a href="/reference/structs/#struct-ssh-key">‘List of ssh keys for a particular user</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`status`](#field-status) | String. Valid values are: ACTIVE DISABLED INACTIVE LOCKED | Optional/conditional | Yes | No | Yes |
| [`time_zone`](#field-time-zone) | String. | Optional/conditional | Yes | Yes | No |
| [`use_ssh_keys`](#field-use-ssh-keys) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_time_zone`](#field-use-time-zone) | Bool. | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-admin-groups">
<span id="admin-groups"></span><span id="adminuser-admin-groups"></span><span id="adminuser.admin_groups"></span>

<h3 id="field-admin-groups"><code>admin_groups</code></h3>

<p>The names of the Admin Groups to which this Admin User belongs.
Currently, this is limited to only one Admin Group.</p>

| Attribute | Value |
|---|---|
| Type | String array. The array supports a maximum of 1 element(s). |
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

<p>The admin_groups is part of the base object.</p></div>

#### admin_groups examples

<div class="field-examples" data-field-example="field-admin-groups">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/adminuser?admin_groups=%3Cadmin_groups%3E
```

Request body example:

```json
{
  "admin_groups": ["<admin_groups>"]
}
```

Response field example:

```json
{
  "_ref": "adminuser/<object-reference>",
  "admin_groups": ["<admin_groups>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-auth-method">
<span id="auth-method"></span><span id="adminuser-auth-method"></span><span id="adminuser.auth_method"></span>

<h3 id="field-auth-method"><code>auth_method</code></h3>

<p>Determines the way of authentication</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: KEYPAIR KEYPAIR_PASSWORD |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | KEYPAIR |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>KEYPAIR</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### auth_method examples

<div class="field-examples" data-field-example="field-auth-method">

Request body example:

```json
{
  "auth_method": "<auth_method>"
}
```

Response field example:

```json
{
  "_ref": "adminuser/<object-reference>",
  "auth_method": "<auth_method>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-auth-type">
<span id="auth-type"></span><span id="adminuser-auth-type"></span><span id="adminuser.auth_type"></span>

<h3 id="field-auth-type"><code>auth_type</code></h3>

<p>The authentication type for the admin user.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: LOCAL REMOTE SAML SAML_LOCAL |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | LOCAL |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>LOCAL</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### auth_type examples

<div class="field-examples" data-field-example="field-auth-type">

Request body example:

```json
{
  "auth_type": "<auth_type>"
}
```

Response field example:

```json
{
  "_ref": "adminuser/<object-reference>",
  "auth_type": "<auth_type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ca-certificate-issuer">
<span id="ca-certificate-issuer"></span><span id="adminuser-ca-certificate-issuer"></span><span id="adminuser.ca_certificate_issuer"></span>

<h3 id="field-ca-certificate-issuer"><code>ca_certificate_issuer</code></h3>

<p>The CA certificate that is used for user lookup
during authentication.</p>

| Attribute | Value |
|---|---|
| Type | String. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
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



#### ca_certificate_issuer examples

<div class="field-examples" data-field-example="field-ca-certificate-issuer">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/adminuser?ca_certificate_issuer=%3Cca_certificate_issuer%3E
```

Request body example:

```json
{
  "ca_certificate_issuer": "<ca_certificate_issuer>"
}
```

Response field example:

```json
{
  "_ref": "adminuser/<object-reference>",
  "ca_certificate_issuer": "<ca_certificate_issuer>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-client-certificate-serial-number">
<span id="client-certificate-serial-number"></span><span id="adminuser-client-certificate-serial-number"></span><span id="adminuser.client_certificate_serial_number"></span>

<h3 id="field-client-certificate-serial-number"><code>client_certificate_serial_number</code></h3>

<p>The serial number of the client certificate.</p>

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



#### client_certificate_serial_number examples

<div class="field-examples" data-field-example="field-client-certificate-serial-number">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/adminuser?client_certificate_serial_number=%3Cclient_certificate_serial_number%3E
```

Request body example:

```json
{
  "client_certificate_serial_number": "<client_certificate_serial_number>"
}
```

Response field example:

```json
{
  "_ref": "adminuser/<object-reference>",
  "client_certificate_serial_number": "<client_certificate_serial_number>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="adminuser-comment"></span><span id="adminuser.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>Comment for the admin user; maximum 256 characters.</p>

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
GET https://<host>/wapi/v2.13.7/adminuser?comment=%3Ccomment%3E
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
  "_ref": "adminuser/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disable">
<span id="disable"></span><span id="adminuser-disable"></span><span id="adminuser.disable"></span>

<h3 id="field-disable"><code>disable</code></h3>

<p>Determines whether the admin user is disabled or not. When this is set
to False, the admin user is enabled.</p>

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
  "_ref": "adminuser/<object-reference>",
  "disable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-email">
<span id="email"></span><span id="adminuser-email"></span><span id="adminuser.email"></span>

<h3 id="field-email"><code>email</code></h3>

<p>The e-mail address for the admin user.</p>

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



#### email examples

<div class="field-examples" data-field-example="field-email">

Request body example:

```json
{
  "email": "<email>"
}
```

Response field example:

```json
{
  "_ref": "adminuser/<object-reference>",
  "email": "<email>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-certificate-authentication">
<span id="enable-certificate-authentication"></span><span id="adminuser-enable-certificate-authentication"></span><span id="adminuser.enable_certificate_authentication"></span>

<h3 id="field-enable-certificate-authentication"><code>enable_certificate_authentication</code></h3>

<p>Determines whether the user is allowed to log in only with the
certificate. Regular username/password authentication will be
disabled for this user.</p>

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



#### enable_certificate_authentication examples

<div class="field-examples" data-field-example="field-enable-certificate-authentication">

Request body example:

```json
{
  "enable_certificate_authentication": true
}
```

Response field example:

```json
{
  "_ref": "adminuser/<object-reference>",
  "enable_certificate_authentication": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-extattrs">
<span id="extattrs"></span><span id="adminuser-extattrs"></span><span id="adminuser.extattrs"></span>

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
GET https://<host>/wapi/v2.13.7/adminuser?extattrs=%3Cextattrs%3E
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
  "_ref": "adminuser/<object-reference>",
  "extattrs": {"<attribute-name>": {"value": "<value>"}}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="adminuser-name"></span><span id="adminuser.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The name of the admin user.</p>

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
GET https://<host>/wapi/v2.13.7/adminuser?name=%3Cname%3E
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
  "_ref": "adminuser/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-password">
<span id="password"></span><span id="adminuser-password"></span><span id="adminuser.password"></span>

<h3 id="field-password"><code>password</code></h3>

<p>The password for the administrator to use when logging in.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | Required on create |
| Readable | No |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The password field is required if auth_type is not REMOTE or SAML.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>password is not readable.</p></div>

#### password examples

<div class="field-examples" data-field-example="field-password">

Request body example:

```json
{
  "password": "<password>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ssh-keys">
<span id="ssh-keys"></span><span id="adminuser-ssh-keys"></span><span id="adminuser.ssh_keys"></span>

<h3 id="field-ssh-keys"><code>ssh_keys</code></h3>

<p>List of ssh keys for a particular user.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-ssh-key">‘List of ssh keys for a particular user</a> struct array. |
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



#### ssh_keys examples

<div class="field-examples" data-field-example="field-ssh-keys">

Request body example:

```json
{
  "ssh_keys": ["<ssh_keys>"]
}
```

Response field example:

```json
{
  "_ref": "adminuser/<object-reference>",
  "ssh_keys": ["<ssh_keys>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-status">
<span id="status"></span><span id="adminuser-status"></span><span id="adminuser.status"></span>

<h3 id="field-status"><code>status</code></h3>

<p>Status of the user account.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: ACTIVE DISABLED INACTIVE LOCKED |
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
GET https://<host>/wapi/v2.13.7/adminuser?status=%3Cstatus%3E
```

Response field example:

```json
{
  "_ref": "adminuser/<object-reference>",
  "status": "<status>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-time-zone">
<span id="time-zone"></span><span id="adminuser-time-zone"></span><span id="adminuser.time_zone"></span>

<h3 id="field-time-zone"><code>time_zone</code></h3>

<p>The time zone for this admin user.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | UTC |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>UTC</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>time_zone is associated with the field <a href="/reference/objects/adminuser/#adminuser-use-time-zone">use_time_zone</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### time_zone examples

<div class="field-examples" data-field-example="field-time-zone">

Request body example:

```json
{
  "time_zone": "2026-01-01T00:00:00Z"
}
```

Response field example:

```json
{
  "_ref": "adminuser/<object-reference>",
  "time_zone": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ssh-keys">
<span id="use-ssh-keys"></span><span id="adminuser-use-ssh-keys"></span><span id="adminuser.use_ssh_keys"></span>

<h3 id="field-use-ssh-keys"><code>use_ssh_keys</code></h3>

<dl>
<dt>,</dt><dd><p>Enable/disable the ssh keypair authentication.</p>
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



#### use_ssh_keys examples

<div class="field-examples" data-field-example="field-use-ssh-keys">

Request body example:

```json
{
  "use_ssh_keys": true
}
```

Response field example:

```json
{
  "_ref": "adminuser/<object-reference>",
  "use_ssh_keys": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-time-zone">
<span id="use-time-zone"></span><span id="adminuser-use-time-zone"></span><span id="adminuser.use_time_zone"></span>

<h3 id="field-use-time-zone"><code>use_time_zone</code></h3>

<p>Use flag for: time_zone</p>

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



#### use_time_zone examples

<div class="field-examples" data-field-example="field-use-time-zone">

Request body example:

```json
{
  "use_time_zone": true
}
```

Response field example:

```json
{
  "_ref": "adminuser/<object-reference>",
  "use_time_zone": true
}
```

</div>

</section>

## Search-only fields

Every documented legacy search-only field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`role`](#field-role) | String. | Search-only | No | No | Yes |

<section class="field-detail" aria-labelledby="field-role">
<span id="role"></span><span id="adminuser-role"></span><span id="adminuser.role"></span>

<h3 id="field-role"><code>role</code></h3>

<p>The Role name to search for.
If an empty string is specified, all users without Roles will be
searched.</p>

| Attribute | Value |
|---|---|
| Type | String. |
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

<p>role is a search-only field.</p></div>

#### role examples

<div class="field-examples" data-field-example="field-role">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/adminuser?role=%3Crole%3E
```

</div>

</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-18-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-18-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-18-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-18-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-18-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-18-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-18-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-18-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-18-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-18-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-18-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-18-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-18-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-18-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/adminuser?_return_fields=admin_groups%2Ccomment%2Cname&_max_results=25"
```

</div>
<div id="tabs-18-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-18-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/adminuser?_return_fields=admin_groups%2Ccomment%2Cname&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-18-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-18-python-tab" data-language="python">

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
    "adminuser",
    params={"_return_fields": "admin_groups,comment,name", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-18-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-18-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/adminuser?_return_fields=admin_groups%2Ccomment%2Cname&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-18-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-18-go-tab" data-language="go">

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

    object := newWAPIObject("adminuser", []string{"admin_groups", "comment", "name"}, nil)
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
<div id="tabs-18-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-18-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/adminuser", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "admin_groups,comment,name"), ("_max_results", "25")])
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

The Search section for `client_certificate_serial_number` documents regex support. The pattern `^(example1|example2)$` selects either complete value, not a literal list: replace these illustrative values with appropriate data. Matches depend on actual Grid data and may be empty.

Read-only GET URL template (replace the host; the WAPI version matches the legacy capability evidence):

```text
https://GRID_HOST/wapi/v2.13.7/adminuser?client_certificate_serial_number%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

### Create example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-19-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-19-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-19-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-19-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-19-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-19-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-19-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-19-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-19-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-19-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-19-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-19-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-19-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-19-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "admin_groups": "<admin_groups>",   "name": "<name>",   "password": "<password>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/adminuser"
```

</div>
<div id="tabs-19-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-19-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "admin_groups": "<admin_groups>",   "name": "<name>",   "password": "<password>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/adminuser"
```

</div>
<div id="tabs-19-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-19-python-tab" data-language="python">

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
  "admin_groups": "<admin_groups>",
  "name": "<name>",
  "password": "<password>"
}

# Create operations target the object collection endpoint.
response = wapi.post("adminuser", json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-19-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-19-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "admin_groups": "<admin_groups>",
  "name": "<name>",
  "password": "<password>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/adminuser"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-19-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-19-go-tab" data-language="go">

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
  "admin_groups": "<admin_groups>",
  "name": "<name>",
  "password": "<password>"
}`
    payload := map[string]interface{}{}
    if err := json.Unmarshal([]byte(payloadJSON), &payload); err != nil {
        panic(err)
    }

    object := newWAPIObject("adminuser", nil, payload)
    ref, err := conn.CreateObject(object)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-19-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-19-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/adminuser", host);
    let payload: Value = serde_json::from_str(r#"{
  "admin_groups": "<admin_groups>",
  "name": "<name>",
  "password": "<password>"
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
<button id="tabs-20-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-20-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-20-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-20-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-20-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-20-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-20-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-20-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-20-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-20-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-20-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-20-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-20-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-20-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "admin_groups": ["<admin_groups>"],   "auth_method": "<auth_method>" }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-20-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-20-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "admin_groups": ["<admin_groups>"],   "auth_method": "<auth_method>" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-20-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-20-python-tab" data-language="python">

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
  "admin_groups": ["<admin_groups>"],
  "auth_method": "<auth_method>"
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-20-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-20-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "admin_groups": ["<admin_groups>"],
  "auth_method": "<auth_method>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-20-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-20-go-tab" data-language="go">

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
  "admin_groups": ["<admin_groups>"],
  "auth_method": "<auth_method>"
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
<div id="tabs-20-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-20-rust-tab" data-language="rust">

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
  "admin_groups": ["<admin_groups>"],
  "auth_method": "<auth_method>"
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
<button id="tabs-21-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-21-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-21-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-21-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-21-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-21-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-21-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-21-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-21-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-21-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-21-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-21-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-21-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-21-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-21-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-21-bash-tab" data-language="bash">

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
<div id="tabs-21-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-21-python-tab" data-language="python">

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
<div id="tabs-21-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-21-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-21-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-21-go-tab" data-language="go">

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
<div id="tabs-21-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-21-rust-tab" data-language="rust">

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
    "_ref": "adminuser/<object-reference>",
    "admin_groups": ["<admin_groups>"]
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
<tr class="row-even"><td><p>admin_groups</p></td>
<td><p>[String]</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>auth_method</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>auth_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ca_certificate_issuer</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>client_certificate_serial_number</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-odd"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>disable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>email</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_certificate_authentication</p></td>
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
<tr class="row-even"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>password</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ssh_keys</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>time_zone</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ssh_keys</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_time_zone</p></td>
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
<tr class="row-even"><td><p>role</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
