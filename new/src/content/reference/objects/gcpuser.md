---
layout: "layouts/object.njk"
title: "gcpuser : GCP User object."
objectName: "gcpuser"
objectTitle: "GCP User object"
description: "An GCP user object represents a specific client id and client secret pair credentials of an GCP user."
sourcePath: "objects/gcpuser.html"
permalink: "/reference/objects/gcpuser/index.html"
---

<span id="module-gcpuser"></span><span id="gcpuser-gcp-user-object"></span>

## Object reference

<p>References to gcpuser are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the name server group object reference has the
following components:</p>
<ul>
<li><p>Client ID of the GCP user</p></li>
</ul>
<p>Example: gcpuser/b25lLmF6dXJlX3VzZXIkMjg5N:289623f5-c9f1-42ab-b458-6f3130b92b01</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/gcpuser` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/gcpuser` | Create operation against the object collection. Request body contains writable fields. |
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

- `user_name`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`auth_provider_x509_cert_url`](#field-auth-provider-x509-cert-url) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`auth_uri`](#field-auth-uri) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`client_email`](#field-client-email) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`client_id`](#field-client-id) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`client_x509_cert_url`](#field-client-x509-cert-url) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`file_name`](#field-file-name) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`last_used`](#field-last-used) | Timestamp. | Optional/conditional | Yes | No | No |
| [`private_key`](#field-private-key) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`private_key_id`](#field-private-key-id) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`project_id`](#field-project-id) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`status`](#field-status) | String. Valid values are: SUCCESSFUL UNSUCCESSFUL UNUSED | Optional/conditional | Yes | No | Yes |
| [`token_uri`](#field-token-uri) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`type`](#field-type) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`user_name`](#field-user-name) | String. | Required | No | Yes | Yes |

<section class="field-detail" aria-labelledby="field-auth-provider-x509-cert-url">
<span id="auth-provider-x509-cert-url"></span><span id="gcpuser-auth-provider-x509-cert-url"></span><span id="gcpuser.auth_provider_x509_cert_url"></span>

<h3 id="field-auth-provider-x509-cert-url"><code>auth_provider_x509_cert_url</code></h3>

<p>The URL where the public key certificates provided by the authentication provider can be retrieved..
Maximum 255 characters.</p>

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

<p>The auth_provider_x509_cert_url is part of the base object.</p>
<p>The auth_provider_x509_cert_url cannot be updated.</p>
<p>auth_provider_x509_cert_url cannot be written.</p></div>

#### auth_provider_x509_cert_url examples

<div class="field-examples" data-field-example="field-auth-provider-x509-cert-url">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/gcpuser?auth_provider_x509_cert_url=%3Cauth_provider_x509_cert_url%3E
```

Response field example:

```json
{
  "_ref": "gcpuser/<object-reference>",
  "auth_provider_x509_cert_url": "<auth_provider_x509_cert_url>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-auth-uri">
<span id="auth-uri"></span><span id="gcpuser-auth-uri"></span><span id="gcpuser.auth_uri"></span>

<h3 id="field-auth-uri"><code>auth_uri</code></h3>

<p>The URI where authentication requests should be directed..
Maximum 255 characters.</p>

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

<p>The auth_uri is part of the base object.</p>
<p>The auth_uri cannot be updated.</p>
<p>auth_uri cannot be written.</p></div>

#### auth_uri examples

<div class="field-examples" data-field-example="field-auth-uri">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/gcpuser?auth_uri=%3Cauth_uri%3E
```

Response field example:

```json
{
  "_ref": "gcpuser/<object-reference>",
  "auth_uri": "<auth_uri>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-client-email">
<span id="client-email"></span><span id="gcpuser-client-email"></span><span id="gcpuser.client_email"></span>

<h3 id="field-client-email"><code>client_email</code></h3>

<p>The email address associated with the service account.
Maximum 255 characters.</p>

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

<p>The client_email is part of the base object.</p>
<p>The client_email cannot be updated.</p>
<p>client_email cannot be written.</p></div>

#### client_email examples

<div class="field-examples" data-field-example="field-client-email">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/gcpuser?client_email=%3Cclient_email%3E
```

Response field example:

```json
{
  "_ref": "gcpuser/<object-reference>",
  "client_email": "<client_email>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-client-id">
<span id="client-id"></span><span id="gcpuser-client-id"></span><span id="gcpuser.client_id"></span>

<h3 id="field-client-id"><code>client_id</code></h3>

<p>The unique identifier for the service account.
Maximum 64 characts.er</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The client_id is part of the base object.</p>
<p>The client_id cannot be updated.</p>
<p>client_id cannot be written.</p></div>

#### client_id examples

<div class="field-examples" data-field-example="field-client-id">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/gcpuser?client_id=%3Cclient_id%3E
```

Response field example:

```json
{
  "_ref": "gcpuser/<object-reference>",
  "client_id": "<client_id>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-client-x509-cert-url">
<span id="client-x509-cert-url"></span><span id="gcpuser-client-x509-cert-url"></span><span id="gcpuser.client_x509_cert_url"></span>

<h3 id="field-client-x509-cert-url"><code>client_x509_cert_url</code></h3>

<p>The URL where the public key certificate for the service account can be retrieved.
Maximum 255 characters.</p>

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

<p>The client_x509_cert_url is part of the base object.</p>
<p>The client_x509_cert_url cannot be updated.</p>
<p>client_x509_cert_url cannot be written.</p></div>

#### client_x509_cert_url examples

<div class="field-examples" data-field-example="field-client-x509-cert-url">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/gcpuser?client_x509_cert_url=%3Cclient_x509_cert_url%3E
```

Response field example:

```json
{
  "_ref": "gcpuser/<object-reference>",
  "client_x509_cert_url": "<client_x509_cert_url>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-file-name">
<span id="file-name"></span><span id="gcpuser-file-name"></span><span id="gcpuser.file_name"></span>

<h3 id="field-file-name"><code>file_name</code></h3>

<p>GCP client credentials file name..
Maximum 255 characters.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The file_name is part of the base object.</p>
<p>The file_name cannot be updated.</p>
<p>file_name cannot be written.</p></div>

#### file_name examples

<div class="field-examples" data-field-example="field-file-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/gcpuser?file_name=%3Cfile_name%3E
```

Response field example:

```json
{
  "_ref": "gcpuser/<object-reference>",
  "file_name": "<file_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-last-used">
<span id="last-used"></span><span id="gcpuser-last-used"></span><span id="gcpuser.last_used"></span>

<h3 id="field-last-used"><code>last_used</code></h3>

<p>The timestamp when this Azure user credentials was last used.</p>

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

<p>The last_used cannot be updated.</p>
<p>last_used cannot be written.</p></div>

#### last_used examples

<div class="field-examples" data-field-example="field-last-used">

Response field example:

```json
{
  "_ref": "gcpuser/<object-reference>",
  "last_used": "<last_used>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-private-key">
<span id="private-key"></span><span id="gcpuser-private-key"></span><span id="gcpuser.private_key"></span>

<h3 id="field-private-key"><code>private_key</code></h3>

<p>The private key used for authentication.
Maximum 255 characters.</p>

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

<p>The private_key cannot be updated.</p>
<p>private_key cannot be written.</p></div>

#### private_key examples

<div class="field-examples" data-field-example="field-private-key">

Response field example:

```json
{
  "_ref": "gcpuser/<object-reference>",
  "private_key": "<private_key>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-private-key-id">
<span id="private-key-id"></span><span id="gcpuser-private-key-id"></span><span id="gcpuser.private_key_id"></span>

<h3 id="field-private-key-id"><code>private_key_id</code></h3>

<p>The identifier for the private key associated with the service account.
Maximum 64 characters.</p>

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

<p>The private_key_id is part of the base object.</p>
<p>The private_key_id cannot be updated.</p>
<p>private_key_id cannot be written.</p></div>

#### private_key_id examples

<div class="field-examples" data-field-example="field-private-key-id">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/gcpuser?private_key_id=%3Cprivate_key_id%3E
```

Response field example:

```json
{
  "_ref": "gcpuser/<object-reference>",
  "private_key_id": "<private_key_id>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-project-id">
<span id="project-id"></span><span id="gcpuser-project-id"></span><span id="gcpuser.project_id"></span>

<h3 id="field-project-id"><code>project_id</code></h3>

<p>The ID of the GCP project associated with the service account.
Maximum 64 characters.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The project_id is part of the base object.</p>
<p>The project_id cannot be updated.</p>
<p>project_id cannot be written.</p></div>

#### project_id examples

<div class="field-examples" data-field-example="field-project-id">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/gcpuser?project_id=%3Cproject_id%3E
```

Response field example:

```json
{
  "_ref": "gcpuser/<object-reference>",
  "project_id": "<project_id>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-status">
<span id="status"></span><span id="gcpuser-status"></span><span id="gcpuser.status"></span>

<h3 id="field-status"><code>status</code></h3>

<p>Indicate the validity status of this GCP user.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: SUCCESSFUL UNSUCCESSFUL UNUSED |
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
GET https://<host>/wapi/v2.13.7/gcpuser?status=%3Cstatus%3E
```

Response field example:

```json
{
  "_ref": "gcpuser/<object-reference>",
  "status": "<status>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-token-uri">
<span id="token-uri"></span><span id="gcpuser-token-uri"></span><span id="gcpuser.token_uri"></span>

<h3 id="field-token-uri"><code>token_uri</code></h3>

<p>The URI where token requests should be directed..
Maximum 255 characters.</p>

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

<p>The token_uri is part of the base object.</p>
<p>The token_uri cannot be updated.</p>
<p>token_uri cannot be written.</p></div>

#### token_uri examples

<div class="field-examples" data-field-example="field-token-uri">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/gcpuser?token_uri=%3Ctoken_uri%3E
```

Response field example:

```json
{
  "_ref": "gcpuser/<object-reference>",
  "token_uri": "<token_uri>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-type">
<span id="type"></span><span id="gcpuser-type"></span><span id="gcpuser.type"></span>

<h3 id="field-type"><code>type</code></h3>

<p>Specifies the type of the credential.
Maximum 255 characters.</p>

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

<p>The type is part of the base object.</p>
<p>The type cannot be updated.</p>
<p>type cannot be written.</p></div>

#### type examples

<div class="field-examples" data-field-example="field-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/gcpuser?type=%3Ctype%3E
```

Response field example:

```json
{
  "_ref": "gcpuser/<object-reference>",
  "type": "<type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-user-name">
<span id="user-name"></span><span id="gcpuser-user-name"></span><span id="gcpuser.user_name"></span>

<h3 id="field-user-name"><code>user_name</code></h3>

<p>The GCP client’s user name.
Maximum 64 characters.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Required on create |
| Readable | No |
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

<p>The user_name is part of the base object.</p>
<p>user_name is not readable.</p></div>

#### user_name examples

<div class="field-examples" data-field-example="field-user-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/gcpuser?user_name=%3Cuser_name%3E
```

Request body example:

```json
{
  "user_name": "<user_name>"
}
```

</div>

</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-247-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-247-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-247-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-247-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-247-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-247-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-247-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-247-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-247-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-247-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-247-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-247-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-247-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-247-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/gcpuser?_return_fields=auth_provider_x509_cert_url%2Cauth_uri%2Cclient_email%2Cclient_id&_max_results=25"
```

</div>
<div id="tabs-247-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-247-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/gcpuser?_return_fields=auth_provider_x509_cert_url%2Cauth_uri%2Cclient_email%2Cclient_id&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-247-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-247-python-tab" data-language="python">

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
    "gcpuser",
    params={"_return_fields": "auth_provider_x509_cert_url,auth_uri,client_email,client_id", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-247-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-247-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/gcpuser?_return_fields=auth_provider_x509_cert_url%2Cauth_uri%2Cclient_email%2Cclient_id&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-247-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-247-go-tab" data-language="go">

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

    object := newWAPIObject("gcpuser", []string{"auth_provider_x509_cert_url", "auth_uri", "client_email", "client_id"}, nil)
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
<div id="tabs-247-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-247-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/gcpuser", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "auth_provider_x509_cert_url,auth_uri,client_email,client_id"), ("_max_results", "25")])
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

The Search section for `client_id` documents regex support. The pattern `^(example1|example2)$` selects either complete value, not a literal list: replace these illustrative values with appropriate data. Matches depend on actual Grid data and may be empty.

Read-only GET URL template (replace the host; the WAPI version matches the legacy capability evidence):

```text
https://GRID_HOST/wapi/v2.13.7/gcpuser?client_id%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

### Create example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-248-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-248-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-248-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-248-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-248-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-248-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-248-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-248-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-248-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-248-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-248-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-248-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-248-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-248-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "user_name": "<user_name>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/gcpuser"
```

</div>
<div id="tabs-248-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-248-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "user_name": "<user_name>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/gcpuser"
```

</div>
<div id="tabs-248-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-248-python-tab" data-language="python">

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
  "user_name": "<user_name>"
}

# Create operations target the object collection endpoint.
response = wapi.post("gcpuser", json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-248-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-248-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "user_name": "<user_name>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/gcpuser"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-248-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-248-go-tab" data-language="go">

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
  "user_name": "<user_name>"
}`
    payload := map[string]interface{}{}
    if err := json.Unmarshal([]byte(payloadJSON), &payload); err != nil {
        panic(err)
    }

    object := newWAPIObject("gcpuser", nil, payload)
    ref, err := conn.CreateObject(object)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-248-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-248-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/gcpuser", host);
    let payload: Value = serde_json::from_str(r#"{
  "user_name": "<user_name>"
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
<button id="tabs-249-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-249-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-249-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-249-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-249-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-249-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-249-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-249-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-249-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-249-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-249-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-249-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-249-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-249-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "user_name": "<user_name>" }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-249-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-249-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "user_name": "<user_name>" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-249-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-249-python-tab" data-language="python">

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
  "user_name": "<user_name>"
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-249-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-249-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "user_name": "<user_name>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-249-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-249-go-tab" data-language="go">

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
  "user_name": "<user_name>"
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
<div id="tabs-249-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-249-rust-tab" data-language="rust">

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
  "user_name": "<user_name>"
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
<button id="tabs-250-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-250-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-250-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-250-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-250-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-250-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-250-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-250-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-250-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-250-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-250-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-250-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-250-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-250-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-250-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-250-bash-tab" data-language="bash">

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
<div id="tabs-250-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-250-python-tab" data-language="python">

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
<div id="tabs-250-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-250-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-250-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-250-go-tab" data-language="go">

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
<div id="tabs-250-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-250-rust-tab" data-language="rust">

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
    "_ref": "gcpuser/<object-reference>",
    "auth_provider_x509_cert_url": "<auth_provider_x509_cert_url>"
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
<tr class="row-even"><td><p>auth_provider_x509_cert_url</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>auth_uri</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>client_email</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>client_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>client_x509_cert_url</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>file_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>last_used</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>private_key</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>private_key_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>project_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>token_uri</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>user_name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
</tbody>
</table>
</section>
