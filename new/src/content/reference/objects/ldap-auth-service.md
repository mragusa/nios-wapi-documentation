---
layout: "layouts/object.njk"
title: "ldap_auth_service : The LDAP authentication service object."
objectName: "ldap_auth_service"
objectTitle: "The LDAP authentication service object"
description: "LDAP (Lightweight Directory Access Protocol) is an internet protocol for accessing distributed directory services. The appliance can authenticate admin accounts by verifying user names and passwords against LDAP. This object is used to configure the LDAP authentication service."
sourcePath: "objects/ldap_auth_service.html"
permalink: "/reference/objects/ldap-auth-service/index.html"
---

<span id="module-ldap_auth_service"></span><span id="ldap-auth-service-the-ldap-authentication-service-object"></span>

## Object reference

<p>References to ldap_auth_service are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the LDAP authentication service object has following
components:</p>
<blockquote><ul>
<li><p>The name of the LDAP authentication service</p></li>
</ul>
</blockquote>
<p>Example: ldap_auth_service/ZG5zLm5ldHdvcmtfdmlldyQxMTk:LDAPAuth</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/ldap_auth_service` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/ldap_auth_service` | Create operation against the object collection. Request body contains writable fields. |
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

- `ldap_user_attribute`
- `name`
- `recovery_interval`
- `retries`
- `servers`
- `timeout`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`comment`](#field-comment) | String. | Optional/conditional | Yes | Yes | Yes |
| [`disable`](#field-disable) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ea_mapping`](#field-ea-mapping) | A <a href="/reference/structs/#struct-ldap-eamapping">The LDAP extensible attribute mapping</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`ldap_group_attribute`](#field-ldap-group-attribute) | String. | Optional/conditional | Yes | Yes | No |
| [`ldap_group_authentication_type`](#field-ldap-group-authentication-type) | String. Valid values are: GROUP_ATTRIBUTE POSIX_GROUP | Optional/conditional | Yes | Yes | No |
| [`ldap_user_attribute`](#field-ldap-user-attribute) | String. | Required | Yes | Yes | No |
| [`mode`](#field-mode) | String. Valid values are: ORDERED_LIST ROUND_ROBIN | Optional/conditional | Yes | Yes | Yes |
| [`name`](#field-name) | String. | Required | Yes | Yes | Yes |
| [`recovery_interval`](#field-recovery-interval) | Unsigned integer. | Required | Yes | Yes | No |
| [`retries`](#field-retries) | Unsigned integer. | Required | Yes | Yes | No |
| [`search_scope`](#field-search-scope) | String. Valid values are: BASE ONELEVEL SUBTREE | Optional/conditional | Yes | Yes | Yes |
| [`servers`](#field-servers) | A <a href="/reference/structs/#struct-ldap-server">The LDAP server structure</a> struct array. | Required | Yes | Yes | No |
| [`timeout`](#field-timeout) | Unsigned integer. | Required | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="ldap-auth-service-comment"></span><span id="ldap_auth_service.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>The LDAP descriptive comment.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>The comment is part of the base object.</p></div>

#### comment examples

<div class="field-examples" data-field-example="field-comment">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/ldap_auth_service?comment=%3Ccomment%3E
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
  "_ref": "ldap_auth_service/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disable">
<span id="disable"></span><span id="ldap-auth-service-disable"></span><span id="ldap_auth_service.disable"></span>

<h3 id="field-disable"><code>disable</code></h3>

<p>Determines if the LDAP authentication service is disabled.</p>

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

<p>The disable is part of the base object.</p></div>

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
  "_ref": "ldap_auth_service/<object-reference>",
  "disable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ea-mapping">
<span id="ea-mapping"></span><span id="ldap-auth-service-ea-mapping"></span><span id="ldap_auth_service.ea_mapping"></span>

<h3 id="field-ea-mapping"><code>ea_mapping</code></h3>

<p>The mapping LDAP fields to extensible attributes.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-ldap-eamapping">The LDAP extensible attribute mapping</a> struct array. |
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



#### ea_mapping examples

<div class="field-examples" data-field-example="field-ea-mapping">

Request body example:

```json
{
  "ea_mapping": ["<ea_mapping>"]
}
```

Response field example:

```json
{
  "_ref": "ldap_auth_service/<object-reference>",
  "ea_mapping": ["<ea_mapping>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ldap-group-attribute">
<span id="ldap-group-attribute"></span><span id="ldap-auth-service-ldap-group-attribute"></span><span id="ldap_auth_service.ldap_group_attribute"></span>

<h3 id="field-ldap-group-attribute"><code>ldap_group_attribute</code></h3>

<p>The name of the LDAP attribute that defines group membership.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | memberOf |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>memberOf</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ldap_group_attribute examples

<div class="field-examples" data-field-example="field-ldap-group-attribute">

Request body example:

```json
{
  "ldap_group_attribute": "<ldap_group_attribute>"
}
```

Response field example:

```json
{
  "_ref": "ldap_auth_service/<object-reference>",
  "ldap_group_attribute": "<ldap_group_attribute>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ldap-group-authentication-type">
<span id="ldap-group-authentication-type"></span><span id="ldap-auth-service-ldap-group-authentication-type"></span><span id="ldap_auth_service.ldap_group_authentication_type"></span>

<h3 id="field-ldap-group-authentication-type"><code>ldap_group_authentication_type</code></h3>

<p>The LDAP group authentication type.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: GROUP_ATTRIBUTE POSIX_GROUP |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | GROUP_ATTRIBUTE |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>GROUP_ATTRIBUTE</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ldap_group_authentication_type examples

<div class="field-examples" data-field-example="field-ldap-group-authentication-type">

Request body example:

```json
{
  "ldap_group_authentication_type": "<ldap_group_authentication_type>"
}
```

Response field example:

```json
{
  "_ref": "ldap_auth_service/<object-reference>",
  "ldap_group_authentication_type": "<ldap_group_authentication_type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ldap-user-attribute">
<span id="ldap-user-attribute"></span><span id="ldap-auth-service-ldap-user-attribute"></span><span id="ldap_auth_service.ldap_user_attribute"></span>

<h3 id="field-ldap-user-attribute"><code>ldap_user_attribute</code></h3>

<p>The LDAP userid attribute that is used for search.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The ldap_user_attribute is part of the base object.</p></div>

#### ldap_user_attribute examples

<div class="field-examples" data-field-example="field-ldap-user-attribute">

Request body example:

```json
{
  "ldap_user_attribute": "<ldap_user_attribute>"
}
```

Response field example:

```json
{
  "_ref": "ldap_auth_service/<object-reference>",
  "ldap_user_attribute": "<ldap_user_attribute>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-mode">
<span id="mode"></span><span id="ldap-auth-service-mode"></span><span id="ldap_auth_service.mode"></span>

<h3 id="field-mode"><code>mode</code></h3>

<p>The LDAP authentication mode.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: ORDERED_LIST ROUND_ROBIN |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | ORDERED_LIST |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>ORDERED_LIST</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The mode is part of the base object.</p></div>

#### mode examples

<div class="field-examples" data-field-example="field-mode">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/ldap_auth_service?mode=%3Cmode%3E
```

Request body example:

```json
{
  "mode": ["<mode>"]
}
```

Response field example:

```json
{
  "_ref": "ldap_auth_service/<object-reference>",
  "mode": ["<mode>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="ldap-auth-service-name"></span><span id="ldap_auth_service.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The LDAP authentication service name.</p>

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

<p>The name is part of the base object.</p></div>

#### name examples

<div class="field-examples" data-field-example="field-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/ldap_auth_service?name=%3Cname%3E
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
  "_ref": "ldap_auth_service/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-recovery-interval">
<span id="recovery-interval"></span><span id="ldap-auth-service-recovery-interval"></span><span id="ldap_auth_service.recovery_interval"></span>

<h3 id="field-recovery-interval"><code>recovery_interval</code></h3>

<p>The period of time in seconds to wait before trying to contact a LDAP
server that has been marked as ‘DOWN’.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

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
  "_ref": "ldap_auth_service/<object-reference>",
  "recovery_interval": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-retries">
<span id="retries"></span><span id="ldap-auth-service-retries"></span><span id="ldap_auth_service.retries"></span>

<h3 id="field-retries"><code>retries</code></h3>

<p>The maximum number of LDAP authentication attempts.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### retries examples

<div class="field-examples" data-field-example="field-retries">

Request body example:

```json
{
  "retries": 10
}
```

Response field example:

```json
{
  "_ref": "ldap_auth_service/<object-reference>",
  "retries": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-search-scope">
<span id="search-scope"></span><span id="ldap-auth-service-search-scope"></span><span id="ldap_auth_service.search_scope"></span>

<h3 id="field-search-scope"><code>search_scope</code></h3>

<p>The starting point of the LDAP search.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: BASE ONELEVEL SUBTREE |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | ONELEVEL |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>ONELEVEL</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### search_scope examples

<div class="field-examples" data-field-example="field-search-scope">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/ldap_auth_service?search_scope=%3Csearch_scope%3E
```

Request body example:

```json
{
  "search_scope": "<search_scope>"
}
```

Response field example:

```json
{
  "_ref": "ldap_auth_service/<object-reference>",
  "search_scope": "<search_scope>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-servers">
<span id="servers"></span><span id="ldap-auth-service-servers"></span><span id="ldap_auth_service.servers"></span>

<h3 id="field-servers"><code>servers</code></h3>

<p>The list of LDAP servers used for authentication.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-ldap-server">The LDAP server structure</a> struct array. |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### servers examples

<div class="field-examples" data-field-example="field-servers">

Request body example:

```json
{
  "servers": ["<servers>"]
}
```

Response field example:

```json
{
  "_ref": "ldap_auth_service/<object-reference>",
  "servers": ["<servers>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-timeout">
<span id="timeout"></span><span id="ldap-auth-service-timeout"></span><span id="ldap_auth_service.timeout"></span>

<h3 id="field-timeout"><code>timeout</code></h3>

<p>The LDAP authentication timeout in seconds.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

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
  "_ref": "ldap_auth_service/<object-reference>",
  "timeout": 10
}
```

</div>

</section>

<div class="callout info"><strong>Function calls:</strong> Call object functions with <code>POST</code> and the method-specific <code>_function</code> option. Supply documented input fields either as query arguments or in the request body, but not both. See the <a href="/getting-started/methods/#function-calls">function-call method guide</a> for the general request pattern; the function sections below remain the authoritative source for object-specific inputs, outputs, and restrictions.</div>

<section id="function-calls">
<h2>Function Calls</h2>
<section id="check-ldap-server-settings">
<a id="ldap-auth-service-check-ldap-server-settings"></a><h3>check_ldap_server_settings</h3>
<p>Test connectivity to LDAP server.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>ldap_authservice</strong> ( String. )
The name of the parent LDAP authentication service.</p>
<p><strong>ldap_server</strong> ( A/An <a href="/reference/structs/#struct-ldap-server">The LDAP server structure</a> struct. ). This parameter is mandatory.
The LDAP server which will be tested. The ‘disable’ flag is ignored.</p>
<p><strong>timeout</strong> ( Unsigned integer. )
The timeout in seconds.
The default value is “5”.</p>
<p><strong>Output fields</strong></p>
<p><strong>error_message</strong> ( String. )
The detailed description of failure.</p>
<p><strong>overall_status</strong> ( String. Valid values are: “SUCCESS”, “FAILED” )
The overall status of the test.</p>
</section>
</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-360-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-360-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-360-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-360-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-360-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-360-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-360-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-360-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-360-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-360-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-360-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-360-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-360-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-360-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/ldap_auth_service?_return_fields=comment%2Cdisable%2Cldap_user_attribute%2Cmode&_max_results=25"
```

</div>
<div id="tabs-360-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-360-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/ldap_auth_service?_return_fields=comment%2Cdisable%2Cldap_user_attribute%2Cmode&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-360-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-360-python-tab" data-language="python">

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
    "ldap_auth_service",
    params={"_return_fields": "comment,disable,ldap_user_attribute,mode", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-360-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-360-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/ldap_auth_service?_return_fields=comment%2Cdisable%2Cldap_user_attribute%2Cmode&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-360-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-360-go-tab" data-language="go">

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

    object := newWAPIObject("ldap_auth_service", []string{"comment", "disable", "ldap_user_attribute", "mode"}, nil)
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
<div id="tabs-360-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-360-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/ldap_auth_service", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "comment,disable,ldap_user_attribute,mode"), ("_max_results", "25")])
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
https://GRID_HOST/wapi/v2.13.7/ldap_auth_service?comment%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

### Create example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-361-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-361-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-361-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-361-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-361-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-361-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-361-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-361-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-361-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-361-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-361-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-361-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-361-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-361-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "ldap_user_attribute": "<ldap_user_attribute>",   "name": "<name>",   "recovery_interval": "<recovery_interval>",   "retries": "<retries>",   "servers": "<servers>",   "timeout": "<timeout>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/ldap_auth_service"
```

</div>
<div id="tabs-361-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-361-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "ldap_user_attribute": "<ldap_user_attribute>",   "name": "<name>",   "recovery_interval": "<recovery_interval>",   "retries": "<retries>",   "servers": "<servers>",   "timeout": "<timeout>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/ldap_auth_service"
```

</div>
<div id="tabs-361-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-361-python-tab" data-language="python">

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
  "ldap_user_attribute": "<ldap_user_attribute>",
  "name": "<name>",
  "recovery_interval": "<recovery_interval>",
  "retries": "<retries>",
  "servers": "<servers>",
  "timeout": "<timeout>"
}

# Create operations target the object collection endpoint.
response = wapi.post("ldap_auth_service", json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-361-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-361-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "ldap_user_attribute": "<ldap_user_attribute>",
  "name": "<name>",
  "recovery_interval": "<recovery_interval>",
  "retries": "<retries>",
  "servers": "<servers>",
  "timeout": "<timeout>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/ldap_auth_service"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-361-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-361-go-tab" data-language="go">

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
  "ldap_user_attribute": "<ldap_user_attribute>",
  "name": "<name>",
  "recovery_interval": "<recovery_interval>",
  "retries": "<retries>",
  "servers": "<servers>",
  "timeout": "<timeout>"
}`
    payload := map[string]interface{}{}
    if err := json.Unmarshal([]byte(payloadJSON), &payload); err != nil {
        panic(err)
    }

    object := newWAPIObject("ldap_auth_service", nil, payload)
    ref, err := conn.CreateObject(object)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-361-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-361-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/ldap_auth_service", host);
    let payload: Value = serde_json::from_str(r#"{
  "ldap_user_attribute": "<ldap_user_attribute>",
  "name": "<name>",
  "recovery_interval": "<recovery_interval>",
  "retries": "<retries>",
  "servers": "<servers>",
  "timeout": "<timeout>"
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
<button id="tabs-362-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-362-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-362-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-362-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-362-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-362-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-362-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-362-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-362-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-362-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-362-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-362-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-362-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-362-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "comment": "<comment>",   "disable": true }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-362-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-362-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "comment": "<comment>",   "disable": true }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-362-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-362-python-tab" data-language="python">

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
  "disable": True
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-362-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-362-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "comment": "<comment>",
  "disable": true
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-362-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-362-go-tab" data-language="go">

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
  "disable": true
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
<div id="tabs-362-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-362-rust-tab" data-language="rust">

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
  "disable": true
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
<button id="tabs-363-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-363-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-363-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-363-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-363-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-363-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-363-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-363-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-363-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-363-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-363-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-363-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-363-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-363-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-363-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-363-bash-tab" data-language="bash">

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
<div id="tabs-363-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-363-python-tab" data-language="python">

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
<div id="tabs-363-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-363-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-363-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-363-go-tab" data-language="go">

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
<div id="tabs-363-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-363-rust-tab" data-language="rust">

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
    "_ref": "ldap_auth_service/<object-reference>",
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
<tr class="row-odd"><td><p>disable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ea_mapping</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ldap_group_attribute</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ldap_group_authentication_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ldap_user_attribute</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>mode</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>recovery_interval</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>retries</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>search_scope</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>servers</p></td>
<td><p>[struct]</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>timeout</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
