---
layout: "layouts/object.njk"
title: "syslog:endpoint : The syslog endpoint object."
objectName: "syslog:endpoint"
objectTitle: "The syslog endpoint object"
description: "The name part of the syslog:endpoint object reference has the following components:"
sourcePath: "objects/syslog.endpoint.html"
permalink: "/reference/objects/syslog-endpoint/index.html"
---

<span id="module-syslog:endpoint"></span><span id="syslog-endpoint-the-syslog-endpoint-object"></span>

## Object reference

<p>References to syslog:endpoint are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/syslog:endpoint` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/syslog:endpoint` | Create operation against the object collection. Request body contains writable fields. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |
| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are omitted from this table.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Global search (searches via <a href="#legacy-link">the search object</a>)</p></li>
<li><p>Scheduling</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

- `name`
- `outbound_member_type`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`extattrs`](#field-extattrs) | Extensible attributes. This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. | Optional/conditional | Yes | Yes | Yes |
| [`log_level`](#field-log-level) | String. Valid values are: DEBUG ERROR INFO WARNING | Optional/conditional | Yes | Yes | Yes |
| [`name`](#field-name) | String. Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`outbound_member_type`](#field-outbound-member-type) | String. Valid values are: GM MEMBER | Required | Yes | Yes | Yes |
| [`outbound_members`](#field-outbound-members) | String array. | Optional/conditional | Yes | Yes | No |
| [`syslog_servers`](#field-syslog-servers) | A <a href="/reference/structs/#struct-syslog-endpoint-servers">Syslog server structure</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`template_instance`](#field-template-instance) | A <a href="/reference/structs/#struct-notification-rest-templateinstance">Notification REST template instance</a> struct. | Optional/conditional | Yes | Yes | No |
| [`timeout`](#field-timeout) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`vendor_identifier`](#field-vendor-identifier) | String. | Optional/conditional | Yes | Yes | Yes |
| [`wapi_user_name`](#field-wapi-user-name) | String. | Optional/conditional | Yes | Yes | No |
| [`wapi_user_password`](#field-wapi-user-password) | String. | Optional/conditional | No | Yes | No |

<section class="field-detail" aria-labelledby="field-extattrs">
<span id="extattrs"></span><span id="syslog-endpoint-extattrs"></span><span id="syslog:endpoint.extattrs"></span>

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
GET https://<host>/wapi/v2.13.7/syslog:endpoint?extattrs=%3Cextattrs%3E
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
  "_ref": "syslog:endpoint/<object-reference>",
  "extattrs": {"<attribute-name>": {"value": "<value>"}}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-log-level">
<span id="log-level"></span><span id="syslog-endpoint-log-level"></span><span id="syslog:endpoint.log_level"></span>

<h3 id="field-log-level"><code>log_level</code></h3>

<p>The log level for a notification REST endpoint.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: DEBUG ERROR INFO WARNING |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | WARNING |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>WARNING</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### log_level examples

<div class="field-examples" data-field-example="field-log-level">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/syslog:endpoint?log_level=%3Clog_level%3E
```

Request body example:

```json
{
  "log_level": "<log_level>"
}
```

Response field example:

```json
{
  "_ref": "syslog:endpoint/<object-reference>",
  "log_level": "<log_level>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="syslog-endpoint-name"></span><span id="syslog:endpoint.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The name of a Syslog endpoint.</p>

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
GET https://<host>/wapi/v2.13.7/syslog:endpoint?name=%3Cname%3E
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
  "_ref": "syslog:endpoint/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-outbound-member-type">
<span id="outbound-member-type"></span><span id="syslog-endpoint-outbound-member-type"></span><span id="syslog:endpoint.outbound_member_type"></span>

<h3 id="field-outbound-member-type"><code>outbound_member_type</code></h3>

<p>The outbound member that will generate events.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: GM MEMBER |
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

<p>The outbound_member_type is part of the base object.</p></div>

#### outbound_member_type examples

<div class="field-examples" data-field-example="field-outbound-member-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/syslog:endpoint?outbound_member_type=%3Coutbound_member_type%3E
```

Request body example:

```json
{
  "outbound_member_type": "<outbound_member_type>"
}
```

Response field example:

```json
{
  "_ref": "syslog:endpoint/<object-reference>",
  "outbound_member_type": "<outbound_member_type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-outbound-members">
<span id="outbound-members"></span><span id="syslog-endpoint-outbound-members"></span><span id="syslog:endpoint.outbound_members"></span>

<h3 id="field-outbound-members"><code>outbound_members</code></h3>

<p>The list of members for outbound events.</p>

| Attribute | Value |
|---|---|
| Type | String array. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### outbound_members examples

<div class="field-examples" data-field-example="field-outbound-members">

Request body example:

```json
{
  "outbound_members": ["<outbound_members>"]
}
```

Response field example:

```json
{
  "_ref": "syslog:endpoint/<object-reference>",
  "outbound_members": ["<outbound_members>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-syslog-servers">
<span id="syslog-servers"></span><span id="syslog-endpoint-syslog-servers"></span><span id="syslog:endpoint.syslog_servers"></span>

<h3 id="field-syslog-servers"><code>syslog_servers</code></h3>

<p>List of syslog servers</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-syslog-endpoint-servers">Syslog server structure</a> struct array. |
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



#### syslog_servers examples

<div class="field-examples" data-field-example="field-syslog-servers">

Request body example:

```json
{
  "syslog_servers": ["<syslog_servers>"]
}
```

Response field example:

```json
{
  "_ref": "syslog:endpoint/<object-reference>",
  "syslog_servers": ["<syslog_servers>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-template-instance">
<span id="template-instance"></span><span id="syslog-endpoint-template-instance"></span><span id="syslog:endpoint.template_instance"></span>

<h3 id="field-template-instance"><code>template_instance</code></h3>

<p>The Syslog template instance. You cannot change the parameters of the
Syslog endpoint template instance.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-notification-rest-templateinstance">Notification REST template instance</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### template_instance examples

<div class="field-examples" data-field-example="field-template-instance">

Request body example:

```json
{
  "template_instance": {"value":"<template_instance>"}
}
```

Response field example:

```json
{
  "_ref": "syslog:endpoint/<object-reference>",
  "template_instance": {"value":"<template_instance>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-timeout">
<span id="timeout"></span><span id="syslog-endpoint-timeout"></span><span id="syslog:endpoint.timeout"></span>

<h3 id="field-timeout"><code>timeout</code></h3>

<p>The timeout of session management (in seconds).</p>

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
  "_ref": "syslog:endpoint/<object-reference>",
  "timeout": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vendor-identifier">
<span id="vendor-identifier"></span><span id="syslog-endpoint-vendor-identifier"></span><span id="syslog:endpoint.vendor_identifier"></span>

<h3 id="field-vendor-identifier"><code>vendor_identifier</code></h3>

<p>The vendor identifier.</p>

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



#### vendor_identifier examples

<div class="field-examples" data-field-example="field-vendor-identifier">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/syslog:endpoint?vendor_identifier=%3Cvendor_identifier%3E
```

Request body example:

```json
{
  "vendor_identifier": "<vendor_identifier>"
}
```

Response field example:

```json
{
  "_ref": "syslog:endpoint/<object-reference>",
  "vendor_identifier": "<vendor_identifier>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-wapi-user-name">
<span id="wapi-user-name"></span><span id="syslog-endpoint-wapi-user-name"></span><span id="syslog:endpoint.wapi_user_name"></span>

<h3 id="field-wapi-user-name"><code>wapi_user_name</code></h3>

<p>The user name for WAPI integration.</p>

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



#### wapi_user_name examples

<div class="field-examples" data-field-example="field-wapi-user-name">

Request body example:

```json
{
  "wapi_user_name": "<wapi_user_name>"
}
```

Response field example:

```json
{
  "_ref": "syslog:endpoint/<object-reference>",
  "wapi_user_name": "<wapi_user_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-wapi-user-password">
<span id="wapi-user-password"></span><span id="syslog-endpoint-wapi-user-password"></span><span id="syslog:endpoint.wapi_user_password"></span>

<h3 id="field-wapi-user-password"><code>wapi_user_password</code></h3>

<p>The user password for WAPI integration.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | No |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>wapi_user_password is not readable.</p></div>

#### wapi_user_password examples

<div class="field-examples" data-field-example="field-wapi-user-password">

Request body example:

```json
{
  "wapi_user_password": "<wapi_user_password>"
}
```

</div>

</section>

<div class="callout info"><strong>Function calls:</strong> Call object functions with <code>POST</code> and the method-specific <code>_function</code> option. Supply documented input fields either as query arguments or in the request body, but not both. See the <a href="/getting-started/methods/#function-calls">function-call method guide</a> for the general request pattern; the function sections below remain the authoritative source for object-specific inputs, outputs, and restrictions.</div>

<section id="function-calls">
<h2>Function Calls</h2>
<section id="test-syslog-connection">
<a id="syslog-endpoint-test-syslog-connection"></a><h3>test_syslog_connection</h3>
<p>Function to test a connection to the syslog endpoint server.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>syslog_server</strong> ( A/An <a href="/reference/structs/#struct-syslog-endpoint-servers">Syslog server structure</a> struct. ). This parameter is mandatory.
The syslog server for testing the connection.</p>
<p><strong>Output fields</strong></p>
<p><strong>result</strong> ( String. Valid values are: “CANNOT_CONNECT”, “TEST_OK”, “CERTIFICATE_IS_NOT_VALID” )
The result of connection testing to the endpoint syslog server.</p>
</section>
</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-749-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-749-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-749-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-749-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-749-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-749-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-749-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-749-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-749-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-749-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-749-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-749-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-749-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-749-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/syslog:endpoint?_return_fields=name%2Coutbound_member_type&_max_results=25"
```

</div>
<div id="tabs-749-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-749-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/syslog:endpoint?_return_fields=name%2Coutbound_member_type&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-749-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-749-python-tab" data-language="python">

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
    "syslog:endpoint",
    params={"_return_fields": "name,outbound_member_type", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-749-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-749-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/syslog:endpoint?_return_fields=name%2Coutbound_member_type&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-749-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-749-go-tab" data-language="go">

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

    object := newWAPIObject("syslog:endpoint", []string{"name", "outbound_member_type"}, nil)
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
<div id="tabs-749-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-749-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/syslog:endpoint", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "name,outbound_member_type"), ("_max_results", "25")])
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

The Search section for `name` documents regex support. The pattern `^(example1|example2)$` selects either complete value, not a literal list: replace these illustrative values with appropriate data. Matches depend on actual Grid data and may be empty.

Read-only GET URL template (replace the host; the WAPI version matches the legacy capability evidence):

```text
https://GRID_HOST/wapi/v2.13.7/syslog:endpoint?name%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

### Create example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-750-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-750-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-750-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-750-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-750-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-750-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-750-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-750-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-750-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-750-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-750-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-750-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-750-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-750-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "name": "<name>",   "outbound_member_type": "<outbound_member_type>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/syslog:endpoint"
```

</div>
<div id="tabs-750-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-750-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "name": "<name>",   "outbound_member_type": "<outbound_member_type>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/syslog:endpoint"
```

</div>
<div id="tabs-750-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-750-python-tab" data-language="python">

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
  "name": "<name>",
  "outbound_member_type": "<outbound_member_type>"
}

# Create operations target the object collection endpoint.
response = wapi.post("syslog:endpoint", json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-750-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-750-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "name": "<name>",
  "outbound_member_type": "<outbound_member_type>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/syslog:endpoint"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-750-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-750-go-tab" data-language="go">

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
  "name": "<name>",
  "outbound_member_type": "<outbound_member_type>"
}`
    payload := map[string]interface{}{}
    if err := json.Unmarshal([]byte(payloadJSON), &payload); err != nil {
        panic(err)
    }

    object := newWAPIObject("syslog:endpoint", nil, payload)
    ref, err := conn.CreateObject(object)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-750-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-750-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/syslog:endpoint", host);
    let payload: Value = serde_json::from_str(r#"{
  "name": "<name>",
  "outbound_member_type": "<outbound_member_type>"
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
<button id="tabs-751-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-751-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-751-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-751-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-751-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-751-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-751-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-751-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-751-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-751-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-751-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-751-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-751-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-751-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "extattrs": {"<attribute-name>": {"value": "<value>"}},   "log_level": "<log_level>" }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-751-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-751-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "extattrs": {"<attribute-name>": {"value": "<value>"}},   "log_level": "<log_level>" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-751-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-751-python-tab" data-language="python">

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
  "extattrs": {"<attribute-name>": {"value": "<value>"}},
  "log_level": "<log_level>"
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-751-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-751-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "extattrs": {"<attribute-name>": {"value": "<value>"}},
  "log_level": "<log_level>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-751-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-751-go-tab" data-language="go">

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
  "extattrs": {"<attribute-name>": {"value": "<value>"}},
  "log_level": "<log_level>"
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
<div id="tabs-751-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-751-rust-tab" data-language="rust">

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
  "extattrs": {"<attribute-name>": {"value": "<value>"}},
  "log_level": "<log_level>"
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
<button id="tabs-752-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-752-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-752-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-752-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-752-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-752-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-752-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-752-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-752-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-752-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-752-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-752-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-752-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-752-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-752-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-752-bash-tab" data-language="bash">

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
<div id="tabs-752-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-752-python-tab" data-language="python">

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
<div id="tabs-752-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-752-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-752-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-752-go-tab" data-language="go">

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
<div id="tabs-752-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-752-rust-tab" data-language="rust">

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
    "_ref": "syslog:endpoint/<object-reference>",
    "extattrs": {"<attribute-name>": {"value": "<value>"}}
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
<tr class="row-even"><td><p>extattrs</p></td>
<td><p>Extattr</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>ext</p></td>
</tr>
<tr class="row-odd"><td><p>log_level</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>outbound_member_type</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>outbound_members</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>syslog_servers</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>template_instance</p></td>
<td><p>struct</p></td>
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
<tr class="row-even"><td><p>vendor_identifier</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>wapi_user_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>wapi_user_password</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
