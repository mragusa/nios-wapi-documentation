---
layout: "layouts/object.njk"
title: "certificate:authservice : Certificate authentication service object."
objectName: "certificate:authservice"
objectTitle: "Certificate authentication service object"
description: "This object represents an certificate authentication service."
sourcePath: "objects/certificate.authservice.html"
permalink: "/reference/objects/certificate-authservice/index.html"
---

<span id="module-certificate:authservice"></span><span id="certificate-authservice-certificate-authentication-service-object"></span>

## Object reference

<p>References to certificate:authservice are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of the Certificate authentication service object reference
has the following components:</p>
<ul>
<li><p>The name of the certificate authentication service object.</p></li>
</ul>
<p>Example: certificate:authservice/ZG5zLm5ldHdvcmtfdmlldyQxMTk:Infoblox</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/certificate:authservice` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/certificate:authservice` | Create operation against the object collection. Request body contains writable fields. |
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

- `ca_certificates`
- `name`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`auto_populate_login`](#field-auto-populate-login) | String. Valid values are: AD_SUBJECT_ISSUER SAN_EMAIL SAN_UPN SERIAL_NUMBER S_DN_CN S_DN_EMAIL | Optional/conditional | Yes | Yes | No |
| [`ca_certificates`](#field-ca-certificates) | A <a href="#legacy-link">cacertificate</a> object array. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Required | Yes | Yes | No |
| [`comment`](#field-comment) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`disabled`](#field-disabled) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_password_request`](#field-enable-password-request) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_remote_lookup`](#field-enable-remote-lookup) | Bool. | Optional/conditional | Yes | Yes | No |
| [`max_retries`](#field-max-retries) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`name`](#field-name) | String. Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`ocsp_check`](#field-ocsp-check) | String. Valid values are: AIA_AND_MANUAL AIA_ONLY DISABLED MANUAL | Optional/conditional | Yes | Yes | No |
| [`ocsp_responders`](#field-ocsp-responders) | An <a href="/reference/structs/#struct-ocsp-responder">OCSP Responder</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`recovery_interval`](#field-recovery-interval) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`remote_lookup_password`](#field-remote-lookup-password) | String. | Optional/conditional | No | Yes | No |
| [`remote_lookup_service`](#field-remote-lookup-service) | String. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | Yes | No |
| [`remote_lookup_username`](#field-remote-lookup-username) | String. | Optional/conditional | Yes | Yes | No |
| [`response_timeout`](#field-response-timeout) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`trust_model`](#field-trust-model) | String. Valid values are: DELEGATED DIRECT | Optional/conditional | Yes | Yes | No |
| [`user_match_type`](#field-user-match-type) | String. Valid values are: AUTO_MATCH DIRECT_MATCH | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-auto-populate-login">
<span id="auto-populate-login"></span><span id="certificate-authservice-auto-populate-login"></span><span id="certificate:authservice.auto_populate_login"></span>

<h3 id="field-auto-populate-login"><code>auto_populate_login</code></h3>

<p>Specifies the value of the client certificate for automatically
populating the NIOS login name.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: AD_SUBJECT_ISSUER SAN_EMAIL SAN_UPN SERIAL_NUMBER S_DN_CN S_DN_EMAIL |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | S_DN_CN |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>S_DN_CN</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### auto_populate_login examples

<div class="field-examples" data-field-example="field-auto-populate-login">

Request body example:

```json
{
  "auto_populate_login": "<auto_populate_login>"
}
```

Response field example:

```json
{
  "_ref": "certificate:authservice/<object-reference>",
  "auto_populate_login": "<auto_populate_login>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ca-certificates">
<span id="ca-certificates"></span><span id="certificate-authservice-ca-certificates"></span><span id="certificate:authservice.ca_certificates"></span>

<h3 id="field-ca-certificates"><code>ca_certificates</code></h3>

<p>The list of CA certificates.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="#legacy-link">cacertificate</a> object array. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ca_certificates examples

<div class="field-examples" data-field-example="field-ca-certificates">

Request body example:

```json
{
  "ca_certificates": ["<ca_certificates>"]
}
```

Response field example:

```json
{
  "_ref": "certificate:authservice/<object-reference>",
  "ca_certificates": ["<ca_certificates>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="certificate-authservice-comment"></span><span id="certificate:authservice.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>The descriptive comment for the certificate authentication
service.</p>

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
GET https://<host>/wapi/v2.13.7/certificate:authservice?comment=%3Ccomment%3E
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
  "_ref": "certificate:authservice/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disabled">
<span id="disabled"></span><span id="certificate-authservice-disabled"></span><span id="certificate:authservice.disabled"></span>

<h3 id="field-disabled"><code>disabled</code></h3>

<p>Determines if this certificate authentication service is enabled
or disabled.</p>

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



#### disabled examples

<div class="field-examples" data-field-example="field-disabled">

Request body example:

```json
{
  "disabled": true
}
```

Response field example:

```json
{
  "_ref": "certificate:authservice/<object-reference>",
  "disabled": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-password-request">
<span id="enable-password-request"></span><span id="certificate-authservice-enable-password-request"></span><span id="certificate:authservice.enable_password_request"></span>

<h3 id="field-enable-password-request"><code>enable_password_request</code></h3>

<p>Determines if username/password authentication together with
client certificate authentication is enabled or disabled.</p>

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



#### enable_password_request examples

<div class="field-examples" data-field-example="field-enable-password-request">

Request body example:

```json
{
  "enable_password_request": true
}
```

Response field example:

```json
{
  "_ref": "certificate:authservice/<object-reference>",
  "enable_password_request": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-remote-lookup">
<span id="enable-remote-lookup"></span><span id="certificate-authservice-enable-remote-lookup"></span><span id="certificate:authservice.enable_remote_lookup"></span>

<h3 id="field-enable-remote-lookup"><code>enable_remote_lookup</code></h3>

<p>Determines if the lookup for user group membership information
on remote services is enabled or disabled.</p>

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



#### enable_remote_lookup examples

<div class="field-examples" data-field-example="field-enable-remote-lookup">

Request body example:

```json
{
  "enable_remote_lookup": true
}
```

Response field example:

```json
{
  "_ref": "certificate:authservice/<object-reference>",
  "enable_remote_lookup": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-max-retries">
<span id="max-retries"></span><span id="certificate-authservice-max-retries"></span><span id="certificate:authservice.max_retries"></span>

<h3 id="field-max-retries"><code>max_retries</code></h3>

<p>The number of validation attempts before the appliance contacts
the next responder.</p>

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



#### max_retries examples

<div class="field-examples" data-field-example="field-max-retries">

Request body example:

```json
{
  "max_retries": 10
}
```

Response field example:

```json
{
  "_ref": "certificate:authservice/<object-reference>",
  "max_retries": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="certificate-authservice-name"></span><span id="certificate:authservice.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The name of the certificate authentication service.</p>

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
GET https://<host>/wapi/v2.13.7/certificate:authservice?name=%3Cname%3E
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
  "_ref": "certificate:authservice/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ocsp-check">
<span id="ocsp-check"></span><span id="certificate-authservice-ocsp-check"></span><span id="certificate:authservice.ocsp_check"></span>

<h3 id="field-ocsp-check"><code>ocsp_check</code></h3>

<p>Specifies the source of OCSP settings.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: AIA_AND_MANUAL AIA_ONLY DISABLED MANUAL |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | MANUAL |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>MANUAL</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ocsp_check examples

<div class="field-examples" data-field-example="field-ocsp-check">

Request body example:

```json
{
  "ocsp_check": "<ocsp_check>"
}
```

Response field example:

```json
{
  "_ref": "certificate:authservice/<object-reference>",
  "ocsp_check": "<ocsp_check>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ocsp-responders">
<span id="ocsp-responders"></span><span id="certificate-authservice-ocsp-responders"></span><span id="certificate:authservice.ocsp_responders"></span>

<h3 id="field-ocsp-responders"><code>ocsp_responders</code></h3>

<p>An ordered list of OCSP responders that are part of the
certificate authentication service.</p>

| Attribute | Value |
|---|---|
| Type | An <a href="/reference/structs/#struct-ocsp-responder">OCSP Responder</a> struct array. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ocsp_responders examples

<div class="field-examples" data-field-example="field-ocsp-responders">

Request body example:

```json
{
  "ocsp_responders": ["<ocsp_responders>"]
}
```

Response field example:

```json
{
  "_ref": "certificate:authservice/<object-reference>",
  "ocsp_responders": ["<ocsp_responders>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-recovery-interval">
<span id="recovery-interval"></span><span id="certificate-authservice-recovery-interval"></span><span id="certificate:authservice.recovery_interval"></span>

<h3 id="field-recovery-interval"><code>recovery_interval</code></h3>

<p>The period of time the appliance waits before it attempts
to contact a responder that is out of service again.
The value must be between 1 and 600 seconds.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 30 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>30</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### recovery_interval examples

<div class="field-examples" data-field-example="field-recovery-interval">

Request body example:

```json
{
  "recovery_interval": 10
}
```

Response field example:

```json
{
  "_ref": "certificate:authservice/<object-reference>",
  "recovery_interval": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-remote-lookup-password">
<span id="remote-lookup-password"></span><span id="certificate-authservice-remote-lookup-password"></span><span id="certificate:authservice.remote_lookup_password"></span>

<h3 id="field-remote-lookup-password"><code>remote_lookup_password</code></h3>

<p>The password for the service account.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | No |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>remote_lookup_password is not readable.</p></div>

#### remote_lookup_password examples

<div class="field-examples" data-field-example="field-remote-lookup-password">

Request body example:

```json
{
  "remote_lookup_password": "<remote_lookup_password>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-remote-lookup-service">
<span id="remote-lookup-service"></span><span id="certificate-authservice-remote-lookup-service"></span><span id="certificate:authservice.remote_lookup_service"></span>

<h3 id="field-remote-lookup-service"><code>remote_lookup_service</code></h3>

<p>The service that will be used for remote lookup.</p>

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



#### remote_lookup_service examples

<div class="field-examples" data-field-example="field-remote-lookup-service">

Request body example:

```json
{
  "remote_lookup_service": "<remote_lookup_service>"
}
```

Response field example:

```json
{
  "_ref": "certificate:authservice/<object-reference>",
  "remote_lookup_service": "<remote_lookup_service>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-remote-lookup-username">
<span id="remote-lookup-username"></span><span id="certificate-authservice-remote-lookup-username"></span><span id="certificate:authservice.remote_lookup_username"></span>

<h3 id="field-remote-lookup-username"><code>remote_lookup_username</code></h3>

<p>The username for the service account.</p>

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



#### remote_lookup_username examples

<div class="field-examples" data-field-example="field-remote-lookup-username">

Request body example:

```json
{
  "remote_lookup_username": "<remote_lookup_username>"
}
```

Response field example:

```json
{
  "_ref": "certificate:authservice/<object-reference>",
  "remote_lookup_username": "<remote_lookup_username>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-response-timeout">
<span id="response-timeout"></span><span id="certificate-authservice-response-timeout"></span><span id="certificate:authservice.response_timeout"></span>

<h3 id="field-response-timeout"><code>response_timeout</code></h3>

<p>The validation timeout period in milliseconds.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 1000 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>1000</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### response_timeout examples

<div class="field-examples" data-field-example="field-response-timeout">

Request body example:

```json
{
  "response_timeout": 10
}
```

Response field example:

```json
{
  "_ref": "certificate:authservice/<object-reference>",
  "response_timeout": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-trust-model">
<span id="trust-model"></span><span id="certificate-authservice-trust-model"></span><span id="certificate:authservice.trust_model"></span>

<h3 id="field-trust-model"><code>trust_model</code></h3>

<p>The OCSP trust model.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: DELEGATED DIRECT |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | DIRECT |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>DIRECT</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### trust_model examples

<div class="field-examples" data-field-example="field-trust-model">

Request body example:

```json
{
  "trust_model": "<trust_model>"
}
```

Response field example:

```json
{
  "_ref": "certificate:authservice/<object-reference>",
  "trust_model": "<trust_model>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-user-match-type">
<span id="user-match-type"></span><span id="certificate-authservice-user-match-type"></span><span id="certificate:authservice.user_match_type"></span>

<h3 id="field-user-match-type"><code>user_match_type</code></h3>

<p>Specifies how to search for a user.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: AUTO_MATCH DIRECT_MATCH |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | AUTO_MATCH |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>AUTO_MATCH</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### user_match_type examples

<div class="field-examples" data-field-example="field-user-match-type">

Request body example:

```json
{
  "user_match_type": "<user_match_type>"
}
```

Response field example:

```json
{
  "_ref": "certificate:authservice/<object-reference>",
  "user_match_type": "<user_match_type>"
}
```

</div>

</section>

<div class="callout info"><strong>Function calls:</strong> Call object functions with <code>POST</code> and the method-specific <code>_function</code> option. Supply documented input fields either as query arguments or in the request body, but not both. See the <a href="/getting-started/methods/#function-calls">function-call method guide</a> for the general request pattern; the function sections below remain the authoritative source for object-specific inputs, outputs, and restrictions.</div>

<section id="function-calls">
<h2>Function Calls</h2>
<section id="test-ocsp-responder-settings">
<a id="certificate-authservice-test-ocsp-responder-settings"></a><h3>test_ocsp_responder_settings</h3>
<p>Use this function to test OCSP responder configuration.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>certificate_auth_service</strong> ( String. )
The certificate authentication service name.</p>
<p><strong>ocsp_responder</strong> ( A/An <a href="/reference/structs/#struct-ocsp-responder">OCSP Responder</a> struct. ). This parameter is mandatory.
The OCSP responder to test.</p>
<p><strong>Output fields</strong></p>
<p><strong>result</strong> ( String. Valid values are: “CANNOT_RESOLVE_FQDN”, “CANNOT_CONNECT”, “FAILED_TEST”, “TEST_OK” )
The result of the OCSP responder settings testing.</p>
</section>
</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-65-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-65-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-65-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-65-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-65-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-65-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-65-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-65-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-65-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-65-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-65-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-65-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-65-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-65-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/certificate:authservice?_return_fields=name&_max_results=25"
```

</div>
<div id="tabs-65-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-65-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/certificate:authservice?_return_fields=name&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-65-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-65-python-tab" data-language="python">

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
    "certificate:authservice",
    params={"_return_fields": "name", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-65-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-65-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/certificate:authservice?_return_fields=name&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-65-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-65-go-tab" data-language="go">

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

    object := newWAPIObject("certificate:authservice", []string{"name"}, nil)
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
<div id="tabs-65-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-65-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/certificate:authservice", host);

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

### Regular-expression search

Field capability evidence here is from the **WAPI 2.13.7 legacy source snapshot**; migration to 2.14 has not yet been validated. Per-field documented search modifiers are authoritative.

See [Search and inheritance](/getting-started/search-and-inheritance/) for shared guidance. A search may return multiple instances of this object type; it is not a cross-object-type search.

Never use regex as an unchecked mutation target. Review all results, verify each intended object's identity and permissions, and use its explicit `_ref` only for separately approved changes.

The Search section for `comment` documents regex support. The pattern `^(example1|example2)$` selects either complete value, not a literal list: replace these illustrative values with appropriate data. Matches depend on actual Grid data and may be empty.

Read-only GET URL template (replace the host; the WAPI version matches the legacy capability evidence):

```text
https://GRID_HOST/wapi/v2.13.7/certificate:authservice?comment%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

### Create example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-66-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-66-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-66-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-66-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-66-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-66-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-66-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-66-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-66-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-66-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-66-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-66-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-66-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-66-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "ca_certificates": "<ca_certificates>",   "name": "<name>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/certificate:authservice"
```

</div>
<div id="tabs-66-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-66-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "ca_certificates": "<ca_certificates>",   "name": "<name>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/certificate:authservice"
```

</div>
<div id="tabs-66-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-66-python-tab" data-language="python">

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
  "ca_certificates": "<ca_certificates>",
  "name": "<name>"
}

# Create operations target the object collection endpoint.
response = wapi.post("certificate:authservice", json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-66-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-66-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "ca_certificates": "<ca_certificates>",
  "name": "<name>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/certificate:authservice"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-66-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-66-go-tab" data-language="go">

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
  "ca_certificates": "<ca_certificates>",
  "name": "<name>"
}`
    payload := map[string]interface{}{}
    if err := json.Unmarshal([]byte(payloadJSON), &payload); err != nil {
        panic(err)
    }

    object := newWAPIObject("certificate:authservice", nil, payload)
    ref, err := conn.CreateObject(object)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-66-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-66-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/certificate:authservice", host);
    let payload: Value = serde_json::from_str(r#"{
  "ca_certificates": "<ca_certificates>",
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
<button id="tabs-67-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-67-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-67-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-67-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-67-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-67-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-67-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-67-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-67-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-67-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-67-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-67-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-67-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-67-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "auto_populate_login": "<auto_populate_login>",   "ca_certificates": ["<ca_certificates>"] }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-67-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-67-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "auto_populate_login": "<auto_populate_login>",   "ca_certificates": ["<ca_certificates>"] }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-67-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-67-python-tab" data-language="python">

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
  "auto_populate_login": "<auto_populate_login>",
  "ca_certificates": ["<ca_certificates>"]
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-67-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-67-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "auto_populate_login": "<auto_populate_login>",
  "ca_certificates": ["<ca_certificates>"]
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-67-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-67-go-tab" data-language="go">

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
  "auto_populate_login": "<auto_populate_login>",
  "ca_certificates": ["<ca_certificates>"]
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
<div id="tabs-67-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-67-rust-tab" data-language="rust">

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
  "auto_populate_login": "<auto_populate_login>",
  "ca_certificates": ["<ca_certificates>"]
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
<button id="tabs-68-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-68-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-68-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-68-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-68-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-68-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-68-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-68-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-68-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-68-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-68-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-68-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-68-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-68-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-68-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-68-bash-tab" data-language="bash">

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
<div id="tabs-68-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-68-python-tab" data-language="python">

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
<div id="tabs-68-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-68-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-68-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-68-go-tab" data-language="go">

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
<div id="tabs-68-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-68-rust-tab" data-language="rust">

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
    "_ref": "certificate:authservice/<object-reference>",
    "auto_populate_login": "<auto_populate_login>"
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
<tr class="row-even"><td><p>auto_populate_login</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ca_certificates</p></td>
<td><p>[obj]</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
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
<tr class="row-odd"><td><p>disabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_password_request</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_remote_lookup</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>max_retries</p></td>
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
<tr class="row-even"><td><p>ocsp_check</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ocsp_responders</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>recovery_interval</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>remote_lookup_password</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>remote_lookup_service</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>remote_lookup_username</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>response_timeout</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>trust_model</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>user_match_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
