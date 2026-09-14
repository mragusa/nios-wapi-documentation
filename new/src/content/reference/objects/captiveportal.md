---
layout: "layouts/object.njk"
title: "captiveportal : Captive portal object."
objectName: "captiveportal"
objectTitle: "Captive portal object"
description: "This object represents the captive portal configuration."
sourcePath: "objects/captiveportal.html"
permalink: "/reference/objects/captiveportal/index.html"
---

<span id="module-captiveportal"></span><span id="captiveportal-captive-portal-object"></span>

## Object reference

<p>References to captiveportal are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of a captive portal object reference has the following
components:</p>
<ul>
<li><p>The name of the member on which captive portal is located.</p></li>
</ul>
<p>Example: captiveportal/ZG5zLm5ldHdvcmtfdmlldyQxMTk:member.com</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/captiveportal` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Global search (searches via <a href="#legacy-link">the search object</a>)</p></li>
<li><p>Scheduling</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

This object has no required create fields documented in the source reference, or creation is not supported.

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`authn_server_group`](#field-authn-server-group) | String. | Optional/conditional | Yes | Yes | No |
| [`company_name`](#field-company-name) | String. | Optional/conditional | Yes | Yes | No |
| [`enable_syslog_auth_failure`](#field-enable-syslog-auth-failure) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_syslog_auth_success`](#field-enable-syslog-auth-success) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_user_type`](#field-enable-user-type) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>AUTHENTICATED</p></li> <li><p>BOTH</p></li> <li><p>GUEST</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`encryption`](#field-encryption) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>NONE</p></li> <li><p>SSL</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`files`](#field-files) | A/An <a href="/reference/structs/#struct-captiveportal-file">Captive portal file</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`guest_custom_field1_name`](#field-guest-custom-field1-name) | String. | Optional/conditional | Yes | Yes | No |
| [`guest_custom_field1_required`](#field-guest-custom-field1-required) | Bool. | Optional/conditional | Yes | Yes | No |
| [`guest_custom_field2_name`](#field-guest-custom-field2-name) | String. | Optional/conditional | Yes | Yes | No |
| [`guest_custom_field2_required`](#field-guest-custom-field2-required) | Bool. | Optional/conditional | Yes | Yes | No |
| [`guest_custom_field3_name`](#field-guest-custom-field3-name) | String. | Optional/conditional | Yes | Yes | No |
| [`guest_custom_field3_required`](#field-guest-custom-field3-required) | Bool. | Optional/conditional | Yes | Yes | No |
| [`guest_custom_field4_name`](#field-guest-custom-field4-name) | String. | Optional/conditional | Yes | Yes | No |
| [`guest_custom_field4_required`](#field-guest-custom-field4-required) | Bool. | Optional/conditional | Yes | Yes | No |
| [`guest_email_required`](#field-guest-email-required) | Bool. | Optional/conditional | Yes | Yes | No |
| [`guest_first_name_required`](#field-guest-first-name-required) | Bool. | Optional/conditional | Yes | Yes | No |
| [`guest_last_name_required`](#field-guest-last-name-required) | Bool. | Optional/conditional | Yes | Yes | No |
| [`guest_middle_name_required`](#field-guest-middle-name-required) | Bool. | Optional/conditional | Yes | Yes | No |
| [`guest_phone_required`](#field-guest-phone-required) | Bool. | Optional/conditional | Yes | Yes | No |
| [`helpdesk_message`](#field-helpdesk-message) | String. | Optional/conditional | Yes | Yes | No |
| [`listen_address_ip`](#field-listen-address-ip) | String. | Optional/conditional | Yes | Yes | No |
| [`listen_address_type`](#field-listen-address-type) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>IP</p></li> <li><p>LAN2</p></li> <li><p>VIP</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`name`](#field-name) | String. | Optional/conditional | Yes | No | Yes |
| [`network_view`](#field-network-view) | String. | Optional/conditional | Yes | Yes | No |
| [`port`](#field-port) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`service_enabled`](#field-service-enabled) | Bool. | Optional/conditional | Yes | Yes | No |
| [`syslog_auth_failure_level`](#field-syslog-auth-failure-level) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>ALERT</p></li> <li><p>CRIT</p></li> <li><p>DEBUG</p></li> <li><p>EMERG</p></li> <li><p>ERR</p></li> <li><p>INFO</p></li> <li><p>NOTICE</p></li> <li><p>WARNING</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`syslog_auth_success_level`](#field-syslog-auth-success-level) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>ALERT</p></li> <li><p>CRIT</p></li> <li><p>DEBUG</p></li> <li><p>EMERG</p></li> <li><p>ERR</p></li> <li><p>INFO</p></li> <li><p>NOTICE</p></li> <li><p>WARNING</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`welcome_message`](#field-welcome-message) | String. | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-authn-server-group">
<span id="authn-server-group"></span><span id="captiveportal-authn-server-group"></span><span id="captiveportal.authn_server_group"></span>

<h3 id="field-authn-server-group"><code>authn_server_group</code></h3>

<p>The authentication server group assigned to
this captive portal.</p>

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



#### authn_server_group examples

<div class="field-examples" data-field-example="field-authn-server-group">

Request body example:

```json
{
  "authn_server_group": "<authn_server_group>"
}
```

Response field example:

```json
{
  "_ref": "captiveportal/<object-reference>",
  "authn_server_group": "<authn_server_group>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-company-name">
<span id="company-name"></span><span id="captiveportal-company-name"></span><span id="captiveportal.company_name"></span>

<h3 id="field-company-name"><code>company_name</code></h3>

<p>The company name that appears in the guest registration page.</p>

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



#### company_name examples

<div class="field-examples" data-field-example="field-company-name">

Request body example:

```json
{
  "company_name": "<company_name>"
}
```

Response field example:

```json
{
  "_ref": "captiveportal/<object-reference>",
  "company_name": "<company_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-syslog-auth-failure">
<span id="enable-syslog-auth-failure"></span><span id="captiveportal-enable-syslog-auth-failure"></span><span id="captiveportal.enable_syslog_auth_failure"></span>

<h3 id="field-enable-syslog-auth-failure"><code>enable_syslog_auth_failure</code></h3>

<p>Determines if authentication failures are logged to syslog or not.</p>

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



#### enable_syslog_auth_failure examples

<div class="field-examples" data-field-example="field-enable-syslog-auth-failure">

Request body example:

```json
{
  "enable_syslog_auth_failure": true
}
```

Response field example:

```json
{
  "_ref": "captiveportal/<object-reference>",
  "enable_syslog_auth_failure": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-syslog-auth-success">
<span id="enable-syslog-auth-success"></span><span id="captiveportal-enable-syslog-auth-success"></span><span id="captiveportal.enable_syslog_auth_success"></span>

<h3 id="field-enable-syslog-auth-success"><code>enable_syslog_auth_success</code></h3>

<p>Determines if successful authentications are logged to syslog or not.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | True |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>True</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### enable_syslog_auth_success examples

<div class="field-examples" data-field-example="field-enable-syslog-auth-success">

Request body example:

```json
{
  "enable_syslog_auth_success": true
}
```

Response field example:

```json
{
  "_ref": "captiveportal/<object-reference>",
  "enable_syslog_auth_success": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-user-type">
<span id="enable-user-type"></span><span id="captiveportal-enable-user-type"></span><span id="captiveportal.enable_user_type"></span>

<h3 id="field-enable-user-type"><code>enable_user_type</code></h3>

<p>The type of user to be enabled for the captive portal.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>AUTHENTICATED</p></li> <li><p>BOTH</p></li> <li><p>GUEST</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | AUTHENTICATED |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>AUTHENTICATED</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### enable_user_type examples

<div class="field-examples" data-field-example="field-enable-user-type">

Request body example:

```json
{
  "enable_user_type": "<enable_user_type>"
}
```

Response field example:

```json
{
  "_ref": "captiveportal/<object-reference>",
  "enable_user_type": "<enable_user_type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-encryption">
<span id="encryption"></span><span id="captiveportal-encryption"></span><span id="captiveportal.encryption"></span>

<h3 id="field-encryption"><code>encryption</code></h3>

<p>The encryption the captive portal uses.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>NONE</p></li> <li><p>SSL</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | NONE |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>NONE</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### encryption examples

<div class="field-examples" data-field-example="field-encryption">

Request body example:

```json
{
  "encryption": "<encryption>"
}
```

Response field example:

```json
{
  "_ref": "captiveportal/<object-reference>",
  "encryption": "<encryption>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-files">
<span id="files"></span><span id="captiveportal-files"></span><span id="captiveportal.files"></span>

<h3 id="field-files"><code>files</code></h3>

<p>The list of files associated with the captive portal.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-captiveportal-file">Captive portal file</a> struct array. |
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



#### files examples

<div class="field-examples" data-field-example="field-files">

Request body example:

```json
{
  "files": ["<files>"]
}
```

Response field example:

```json
{
  "_ref": "captiveportal/<object-reference>",
  "files": ["<files>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-guest-custom-field1-name">
<span id="guest-custom-field1-name"></span><span id="captiveportal-guest-custom-field1-name"></span><span id="captiveportal.guest_custom_field1_name"></span>

<h3 id="field-guest-custom-field1-name"><code>guest_custom_field1_name</code></h3>

<p>The name of the custom field that you are adding to the
guest registration page.</p>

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



#### guest_custom_field1_name examples

<div class="field-examples" data-field-example="field-guest-custom-field1-name">

Request body example:

```json
{
  "guest_custom_field1_name": "<guest_custom_field1_name>"
}
```

Response field example:

```json
{
  "_ref": "captiveportal/<object-reference>",
  "guest_custom_field1_name": "<guest_custom_field1_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-guest-custom-field1-required">
<span id="guest-custom-field1-required"></span><span id="captiveportal-guest-custom-field1-required"></span><span id="captiveportal.guest_custom_field1_required"></span>

<h3 id="field-guest-custom-field1-required"><code>guest_custom_field1_required</code></h3>

<p>Determines if the custom field is required or not.</p>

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



#### guest_custom_field1_required examples

<div class="field-examples" data-field-example="field-guest-custom-field1-required">

Request body example:

```json
{
  "guest_custom_field1_required": true
}
```

Response field example:

```json
{
  "_ref": "captiveportal/<object-reference>",
  "guest_custom_field1_required": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-guest-custom-field2-name">
<span id="guest-custom-field2-name"></span><span id="captiveportal-guest-custom-field2-name"></span><span id="captiveportal.guest_custom_field2_name"></span>

<h3 id="field-guest-custom-field2-name"><code>guest_custom_field2_name</code></h3>

<p>The name of the custom field that you are adding to
the guest registration page.</p>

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



#### guest_custom_field2_name examples

<div class="field-examples" data-field-example="field-guest-custom-field2-name">

Request body example:

```json
{
  "guest_custom_field2_name": "<guest_custom_field2_name>"
}
```

Response field example:

```json
{
  "_ref": "captiveportal/<object-reference>",
  "guest_custom_field2_name": "<guest_custom_field2_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-guest-custom-field2-required">
<span id="guest-custom-field2-required"></span><span id="captiveportal-guest-custom-field2-required"></span><span id="captiveportal.guest_custom_field2_required"></span>

<h3 id="field-guest-custom-field2-required"><code>guest_custom_field2_required</code></h3>

<p>Determines if the custom field is required or not.</p>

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



#### guest_custom_field2_required examples

<div class="field-examples" data-field-example="field-guest-custom-field2-required">

Request body example:

```json
{
  "guest_custom_field2_required": true
}
```

Response field example:

```json
{
  "_ref": "captiveportal/<object-reference>",
  "guest_custom_field2_required": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-guest-custom-field3-name">
<span id="guest-custom-field3-name"></span><span id="captiveportal-guest-custom-field3-name"></span><span id="captiveportal.guest_custom_field3_name"></span>

<h3 id="field-guest-custom-field3-name"><code>guest_custom_field3_name</code></h3>

<p>The name of the custom field that you are adding
to the guest registration page.</p>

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



#### guest_custom_field3_name examples

<div class="field-examples" data-field-example="field-guest-custom-field3-name">

Request body example:

```json
{
  "guest_custom_field3_name": "<guest_custom_field3_name>"
}
```

Response field example:

```json
{
  "_ref": "captiveportal/<object-reference>",
  "guest_custom_field3_name": "<guest_custom_field3_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-guest-custom-field3-required">
<span id="guest-custom-field3-required"></span><span id="captiveportal-guest-custom-field3-required"></span><span id="captiveportal.guest_custom_field3_required"></span>

<h3 id="field-guest-custom-field3-required"><code>guest_custom_field3_required</code></h3>

<p>Determines if the custom field is required or not.</p>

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



#### guest_custom_field3_required examples

<div class="field-examples" data-field-example="field-guest-custom-field3-required">

Request body example:

```json
{
  "guest_custom_field3_required": true
}
```

Response field example:

```json
{
  "_ref": "captiveportal/<object-reference>",
  "guest_custom_field3_required": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-guest-custom-field4-name">
<span id="guest-custom-field4-name"></span><span id="captiveportal-guest-custom-field4-name"></span><span id="captiveportal.guest_custom_field4_name"></span>

<h3 id="field-guest-custom-field4-name"><code>guest_custom_field4_name</code></h3>

<p>The name of the custom field that you are adding to the
guest registration page.</p>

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



#### guest_custom_field4_name examples

<div class="field-examples" data-field-example="field-guest-custom-field4-name">

Request body example:

```json
{
  "guest_custom_field4_name": "<guest_custom_field4_name>"
}
```

Response field example:

```json
{
  "_ref": "captiveportal/<object-reference>",
  "guest_custom_field4_name": "<guest_custom_field4_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-guest-custom-field4-required">
<span id="guest-custom-field4-required"></span><span id="captiveportal-guest-custom-field4-required"></span><span id="captiveportal.guest_custom_field4_required"></span>

<h3 id="field-guest-custom-field4-required"><code>guest_custom_field4_required</code></h3>

<p>Determines if the custom field is required or not.</p>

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



#### guest_custom_field4_required examples

<div class="field-examples" data-field-example="field-guest-custom-field4-required">

Request body example:

```json
{
  "guest_custom_field4_required": true
}
```

Response field example:

```json
{
  "_ref": "captiveportal/<object-reference>",
  "guest_custom_field4_required": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-guest-email-required">
<span id="guest-email-required"></span><span id="captiveportal-guest-email-required"></span><span id="captiveportal.guest_email_required"></span>

<h3 id="field-guest-email-required"><code>guest_email_required</code></h3>

<p>Determines if the email address of the guest is required or not.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | True |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>True</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### guest_email_required examples

<div class="field-examples" data-field-example="field-guest-email-required">

Request body example:

```json
{
  "guest_email_required": true
}
```

Response field example:

```json
{
  "_ref": "captiveportal/<object-reference>",
  "guest_email_required": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-guest-first-name-required">
<span id="guest-first-name-required"></span><span id="captiveportal-guest-first-name-required"></span><span id="captiveportal.guest_first_name_required"></span>

<h3 id="field-guest-first-name-required"><code>guest_first_name_required</code></h3>

<p>Determines if the first name of the guest is required or not.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | True |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>True</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### guest_first_name_required examples

<div class="field-examples" data-field-example="field-guest-first-name-required">

Request body example:

```json
{
  "guest_first_name_required": true
}
```

Response field example:

```json
{
  "_ref": "captiveportal/<object-reference>",
  "guest_first_name_required": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-guest-last-name-required">
<span id="guest-last-name-required"></span><span id="captiveportal-guest-last-name-required"></span><span id="captiveportal.guest_last_name_required"></span>

<h3 id="field-guest-last-name-required"><code>guest_last_name_required</code></h3>

<p>Determines if the last name of the guest is required or not.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | True |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>True</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### guest_last_name_required examples

<div class="field-examples" data-field-example="field-guest-last-name-required">

Request body example:

```json
{
  "guest_last_name_required": true
}
```

Response field example:

```json
{
  "_ref": "captiveportal/<object-reference>",
  "guest_last_name_required": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-guest-middle-name-required">
<span id="guest-middle-name-required"></span><span id="captiveportal-guest-middle-name-required"></span><span id="captiveportal.guest_middle_name_required"></span>

<h3 id="field-guest-middle-name-required"><code>guest_middle_name_required</code></h3>

<p>Determines if the middle name of the guest is required or not.</p>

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



#### guest_middle_name_required examples

<div class="field-examples" data-field-example="field-guest-middle-name-required">

Request body example:

```json
{
  "guest_middle_name_required": true
}
```

Response field example:

```json
{
  "_ref": "captiveportal/<object-reference>",
  "guest_middle_name_required": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-guest-phone-required">
<span id="guest-phone-required"></span><span id="captiveportal-guest-phone-required"></span><span id="captiveportal.guest_phone_required"></span>

<h3 id="field-guest-phone-required"><code>guest_phone_required</code></h3>

<p>Determines if the phone number of the guest is required or not.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | True |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>True</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### guest_phone_required examples

<div class="field-examples" data-field-example="field-guest-phone-required">

Request body example:

```json
{
  "guest_phone_required": true
}
```

Response field example:

```json
{
  "_ref": "captiveportal/<object-reference>",
  "guest_phone_required": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-helpdesk-message">
<span id="helpdesk-message"></span><span id="captiveportal-helpdesk-message"></span><span id="captiveportal.helpdesk_message"></span>

<h3 id="field-helpdesk-message"><code>helpdesk_message</code></h3>

<p>The helpdesk message that appears in the guest registration page.</p>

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



#### helpdesk_message examples

<div class="field-examples" data-field-example="field-helpdesk-message">

Request body example:

```json
{
  "helpdesk_message": "<helpdesk_message>"
}
```

Response field example:

```json
{
  "_ref": "captiveportal/<object-reference>",
  "helpdesk_message": "<helpdesk_message>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-listen-address-ip">
<span id="listen-address-ip"></span><span id="captiveportal-listen-address-ip"></span><span id="captiveportal.listen_address_ip"></span>

<h3 id="field-listen-address-ip"><code>listen_address_ip</code></h3>

<p>Determines the IP address on which the captive portal listens.
Valid if listen address type is ‘IP’.</p>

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



#### listen_address_ip examples

<div class="field-examples" data-field-example="field-listen-address-ip">

Request body example:

```json
{
  "listen_address_ip": "192.0.2.10"
}
```

Response field example:

```json
{
  "_ref": "captiveportal/<object-reference>",
  "listen_address_ip": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-listen-address-type">
<span id="listen-address-type"></span><span id="captiveportal-listen-address-type"></span><span id="captiveportal.listen_address_type"></span>

<h3 id="field-listen-address-type"><code>listen_address_type</code></h3>

<p>Determines the type of the IP address on which the captive portal
listens.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>IP</p></li> <li><p>LAN2</p></li> <li><p>VIP</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | VIP |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>VIP</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### listen_address_type examples

<div class="field-examples" data-field-example="field-listen-address-type">

Request body example:

```json
{
  "listen_address_type": "192.0.2.10"
}
```

Response field example:

```json
{
  "_ref": "captiveportal/<object-reference>",
  "listen_address_type": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="captiveportal-name"></span><span id="captiveportal.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The hostname of the Grid member that hosts the captive portal.</p>

| Attribute | Value |
|---|---|
| Type | String. |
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

<p>The name is part of the base object.</p>
<p>The name cannot be updated.</p>
<p>name cannot be written.</p></div>

#### name examples

<div class="field-examples" data-field-example="field-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/captiveportal?name=%3Cname%3E
```

Response field example:

```json
{
  "_ref": "captiveportal/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-network-view">
<span id="network-view"></span><span id="captiveportal-network-view"></span><span id="captiveportal.network_view"></span>

<h3 id="field-network-view"><code>network_view</code></h3>

<p>The network view of the captive portal.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | default |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>default</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### network_view examples

<div class="field-examples" data-field-example="field-network-view">

Request body example:

```json
{
  "network_view": "<network_view>"
}
```

Response field example:

```json
{
  "_ref": "captiveportal/<object-reference>",
  "network_view": "<network_view>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-port">
<span id="port"></span><span id="captiveportal-port"></span><span id="captiveportal.port"></span>

<h3 id="field-port"><code>port</code></h3>

<p>The TCP port used by the Captive Portal service. The port is required
when the Captive Portal service is enabled.
Valid values are between 1 and 63999. Please note that setting
the port number to 80 or 443 might impact performance.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 4433 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>4433</em>.</p></div>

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
  "_ref": "captiveportal/<object-reference>",
  "port": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-service-enabled">
<span id="service-enabled"></span><span id="captiveportal-service-enabled"></span><span id="captiveportal.service_enabled"></span>

<h3 id="field-service-enabled"><code>service_enabled</code></h3>

<p>Determines if the captive portal service is enabled or not.</p>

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



#### service_enabled examples

<div class="field-examples" data-field-example="field-service-enabled">

Request body example:

```json
{
  "service_enabled": true
}
```

Response field example:

```json
{
  "_ref": "captiveportal/<object-reference>",
  "service_enabled": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-syslog-auth-failure-level">
<span id="syslog-auth-failure-level"></span><span id="captiveportal-syslog-auth-failure-level"></span><span id="captiveportal.syslog_auth_failure_level"></span>

<h3 id="field-syslog-auth-failure-level"><code>syslog_auth_failure_level</code></h3>

<p>The syslog level at which authentication failures are logged.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>ALERT</p></li> <li><p>CRIT</p></li> <li><p>DEBUG</p></li> <li><p>EMERG</p></li> <li><p>ERR</p></li> <li><p>INFO</p></li> <li><p>NOTICE</p></li> <li><p>WARNING</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | INFO |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>INFO</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### syslog_auth_failure_level examples

<div class="field-examples" data-field-example="field-syslog-auth-failure-level">

Request body example:

```json
{
  "syslog_auth_failure_level": "<syslog_auth_failure_level>"
}
```

Response field example:

```json
{
  "_ref": "captiveportal/<object-reference>",
  "syslog_auth_failure_level": "<syslog_auth_failure_level>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-syslog-auth-success-level">
<span id="syslog-auth-success-level"></span><span id="captiveportal-syslog-auth-success-level"></span><span id="captiveportal.syslog_auth_success_level"></span>

<h3 id="field-syslog-auth-success-level"><code>syslog_auth_success_level</code></h3>

<p>The syslog level at which successful authentications are logged.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>ALERT</p></li> <li><p>CRIT</p></li> <li><p>DEBUG</p></li> <li><p>EMERG</p></li> <li><p>ERR</p></li> <li><p>INFO</p></li> <li><p>NOTICE</p></li> <li><p>WARNING</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | INFO |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>INFO</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### syslog_auth_success_level examples

<div class="field-examples" data-field-example="field-syslog-auth-success-level">

Request body example:

```json
{
  "syslog_auth_success_level": "<syslog_auth_success_level>"
}
```

Response field example:

```json
{
  "_ref": "captiveportal/<object-reference>",
  "syslog_auth_success_level": "<syslog_auth_success_level>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-welcome-message">
<span id="welcome-message"></span><span id="captiveportal-welcome-message"></span><span id="captiveportal.welcome_message"></span>

<h3 id="field-welcome-message"><code>welcome_message</code></h3>

<p>The welcome message that appears in the guest registration page.</p>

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



#### welcome_message examples

<div class="field-examples" data-field-example="field-welcome-message">

Request body example:

```json
{
  "welcome_message": "<welcome_message>"
}
```

Response field example:

```json
{
  "_ref": "captiveportal/<object-reference>",
  "welcome_message": "<welcome_message>"
}
```

</div>

</section>

## Examples

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-63-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-63-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-63-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-63-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-63-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-63-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-63-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-63-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-63-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-63-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-63-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-63-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-63-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-63-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/captiveportal?_return_fields=name&_max_results=25"
```

</div>
<div id="tabs-63-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-63-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/captiveportal?_return_fields=name&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-63-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-63-python-tab" data-language="python">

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
    "captiveportal",
    params={"_return_fields": "name", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-63-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-63-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/captiveportal?_return_fields=name&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-63-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-63-go-tab" data-language="go">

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

    object := newWAPIObject("captiveportal", []string{"name"}, nil)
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
<div id="tabs-63-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-63-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/captiveportal", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "name"), ("_max_results", "25")])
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

This object is documented as not supporting create operations in the current WAPI reference.

### Update example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-64-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-64-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-64-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-64-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-64-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-64-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-64-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-64-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-64-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-64-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-64-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-64-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-64-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-64-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "authn_server_group": "<authn_server_group>",   "company_name": "<company_name>" }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-64-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-64-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "authn_server_group": "<authn_server_group>",   "company_name": "<company_name>" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-64-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-64-python-tab" data-language="python">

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
  "authn_server_group": "<authn_server_group>",
  "company_name": "<company_name>"
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-64-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-64-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "authn_server_group": "<authn_server_group>",
  "company_name": "<company_name>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-64-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-64-go-tab" data-language="go">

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
  "authn_server_group": "<authn_server_group>",
  "company_name": "<company_name>"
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
<div id="tabs-64-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-64-rust-tab" data-language="rust">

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
  "authn_server_group": "<authn_server_group>",
  "company_name": "<company_name>"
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

Successful collection GET requests return matching objects. Successful create, update, and delete operations commonly return an object reference string unless return-field options request an object.

```json
[
  {
    "_ref": "captiveportal/<object-reference>",
    "authn_server_group": "<authn_server_group>"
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
<tr class="row-even"><td><p>authn_server_group</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>company_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_syslog_auth_failure</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_syslog_auth_success</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_user_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>encryption</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>files</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>guest_custom_field1_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>guest_custom_field1_required</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>guest_custom_field2_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>guest_custom_field2_required</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>guest_custom_field3_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>guest_custom_field3_required</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>guest_custom_field4_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>guest_custom_field4_required</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>guest_email_required</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>guest_first_name_required</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>guest_last_name_required</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>guest_middle_name_required</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>guest_phone_required</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>helpdesk_message</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>listen_address_ip</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>listen_address_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>network_view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>port</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>service_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>syslog_auth_failure_level</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>syslog_auth_success_level</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>welcome_message</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
