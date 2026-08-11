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

- `admin_groups`
- `name`
- `password`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`admin_groups`](#field-admin-groups) | String array. The array supports a maximum of 1 element(s). | Required | Yes | Yes | Yes |
| [`auth_method`](#field-auth-method) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>KEYPAIR</p></li> <li><p>KEYPAIR_PASSWORD</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`auth_type`](#field-auth-type) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>LOCAL</p></li> <li><p>REMOTE</p></li> <li><p>SAML</p></li> <li><p>SAML_LOCAL</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`ca_certificate_issuer`](#field-ca-certificate-issuer) | String.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | Yes | Yes |
| [`client_certificate_serial_number`](#field-client-certificate-serial-number) | String. | Optional/conditional | Yes | Yes | Yes |
| [`comment`](#field-comment) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`disable`](#field-disable) | Bool. | Optional/conditional | Yes | Yes | No |
| [`email`](#field-email) | String. | Optional/conditional | Yes | Yes | No |
| [`enable_certificate_authentication`](#field-enable-certificate-authentication) | Bool. | Optional/conditional | Yes | Yes | No |
| [`extattrs`](#field-extattrs) | Extensible attributes.</p> <p>This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. | Optional/conditional | Yes | Yes | Yes |
| [`name`](#field-name) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`password`](#field-password) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Required | No | Yes | No |
| [`ssh_keys`](#field-ssh-keys) | A/An <a href="/reference/structs/#struct-ssh-key">‘List of ssh keys for a particular user</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`status`](#field-status) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>ACTIVE</p></li> <li><p>DISABLED</p></li> <li><p>INACTIVE</p></li> <li><p>LOCKED</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | Yes |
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
| Writable/updateable | Yes, when operation restrictions allow it |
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
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>KEYPAIR</p></li> <li><p>KEYPAIR_PASSWORD</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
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
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>LOCAL</p></li> <li><p>REMOTE</p></li> <li><p>SAML</p></li> <li><p>SAML_LOCAL</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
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
| Type | String.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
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
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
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
| Writable/updateable | Yes, when operation restrictions allow it |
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
| Writable/updateable | Yes, when operation restrictions allow it |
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
| Writable/updateable | Yes, when operation restrictions allow it |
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
GET https://<host>/wapi/v2.13.7/adminuser?extattrs=%3Cextattrs%3E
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
  "_ref": "adminuser/<object-reference>",
  "extattrs": "<extattrs>"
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
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | Required on create |
| Readable | No |
| Writable/updateable | Yes, when operation restrictions allow it |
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
| Type | A/An <a href="/reference/structs/#struct-ssh-key">‘List of ssh keys for a particular user</a> struct array. |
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
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>ACTIVE</p></li> <li><p>DISABLED</p></li> <li><p>INACTIVE</p></li> <li><p>LOCKED</p></li> </ul> </dd> </dl> |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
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
| Writable/updateable | Yes, when operation restrictions allow it |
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
| Writable/updateable | Yes, when operation restrictions allow it |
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
| Writable/updateable | Yes, when operation restrictions allow it |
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

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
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
| Writable/updateable | No |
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
import requests

# Read connection settings from the environment so credentials are not stored
# in the script. WAPI_HOST should be the Grid Manager hostname or IP address.
host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

# Use the object collection endpoint for searches and request only fields the
# example needs. Replace the WAPI version in the path if your Grid requires it.
url = f"https://{host}/wapi/v2.13.7/adminuser"
params = {"_return_fields": "admin_groups,comment,name", "_max_results": 25}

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

    endpoint := url.URL{Scheme: "https", Host: host, Path: "/wapi/v2.13.7/adminuser"}
    query := endpoint.Query()
    query.Set("_return_fields", "admin_groups,comment,name")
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
import requests

# Replace placeholder payload values with valid data for your Grid.
payload = {
  "admin_groups": "<admin_groups>",
  "name": "<name>",
  "password": "<password>"
}

# Create requests target the object collection endpoint.
response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/adminuser",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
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
  "admin_groups": "<admin_groups>",
  "name": "<name>",
  "password": "<password>"
}`)

    ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
    defer cancel()

    req, err := http.NewRequestWithContext(ctx, http.MethodPost, "https://"+host+"/wapi/v2.13.7/adminuser", bytes.NewReader(payload))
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
import requests

# PUT requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search.
payload = {
  "admin_groups": ["<admin_groups>"],
  "auth_method": "<auth_method>"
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
  "admin_groups": ["<admin_groups>"],
  "auth_method": "<auth_method>"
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

Successful collection GET requests return matching objects. Successful create, update, and delete operations commonly return an object reference string unless return-field options request an object.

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
