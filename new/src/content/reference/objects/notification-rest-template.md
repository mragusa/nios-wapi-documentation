---
layout: "layouts/object.njk"
title: "notification:rest:template : The notification REST template object."
objectName: "notification:rest:template"
objectTitle: "The notification REST template object"
description: "The notification REST template object represents settings of particular REST API template."
sourcePath: "objects/notification.rest.template.html"
permalink: "/reference/objects/notification-rest-template/index.html"
---

<span id="module-notification:rest:template"></span><span id="notification-rest-template-the-notification-rest-template-object"></span>

## Object reference

<p>References to notification:rest:template are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the notification:rest:template object reference has the
following components:</p>
<blockquote><ul>
<li><p>The name of a template.</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>notification:rest:template/
b25lLnRlbXBsYXRlX3Jlc3RhcGkkc2V0dmVjdG9y:setvector</p>
</dd>
</dl>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/notification:rest:template` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |
| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are omitted from this table.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Global search (searches via <a href="#legacy-link">the search object</a>)</p></li>
<li><p>Scheduling</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

This object has no required create fields documented in the source reference, or creation is not supported.

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`action_name`](#field-action-name) | String. | Optional/conditional | Yes | No | No |
| [`added_on`](#field-added-on) | Timestamp. | Optional/conditional | Yes | No | No |
| [`comment`](#field-comment) | String. | Optional/conditional | Yes | Yes | No |
| [`content`](#field-content) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`event_type`](#field-event-type) | Enum values array. Valid values are: ANALYTICS_DNS_TUNNEL DB_CHANGE_DHCP_FIXED_ADDRESS_IPV4 DB_CHANGE_DHCP_FIXED_ADDRESS_IPV6 DB_CHANGE_DHCP_NETWORK_IPV4 DB_CHANGE_DHCP_NETWORK_IPV6 DB_CHANGE_DHCP_RANGE_IPV4 DB_CHANGE_DHCP_RANGE_IPV6 DB_CHANGE_DNS_DISCOVERY_DATA DB_CHANGE_DNS_HOST_ADDRESS_IPV4 DB_CHANGE_DNS_HOST_ADDRESS_IPV6 DB_CHANGE_DNS_RECORD DB_CHANGE_DNS_ZONE DHCP_LEASE DNS_RPZ DXL_EVENT_SUBSCRIBER SCHEDULE SECURITY_ADP SESSION | Optional/conditional | Yes | No | No |
| [`name`](#field-name) | String. | Optional/conditional | Yes | Yes | Yes |
| [`outbound_type`](#field-outbound-type) | String. Valid values are: DXL REST SYSLOG | Optional/conditional | Yes | No | Yes |
| [`parameters`](#field-parameters) | A <a href="/reference/structs/#struct-notification-rest-templateparameter">Notification REST template parameter</a> struct array. | Optional/conditional | Yes | No | No |
| [`template_type`](#field-template-type) | String. Valid values are: REST_ENDPOINT REST_EVENT | Optional/conditional | Yes | No | No |
| [`vendor_identifier`](#field-vendor-identifier) | String. | Optional/conditional | Yes | No | No |

<section class="field-detail" aria-labelledby="field-action-name">
<span id="action-name"></span><span id="notification-rest-template-action-name"></span><span id="notification:rest:template.action_name"></span>

<h3 id="field-action-name"><code>action_name</code></h3>

<p>The action name.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The action_name cannot be updated.</p>
<p>action_name cannot be written.</p></div>

#### action_name examples

<div class="field-examples" data-field-example="field-action-name">

Response field example:

```json
{
  "_ref": "notification:rest:template/<object-reference>",
  "action_name": "<action_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-added-on">
<span id="added-on"></span><span id="notification-rest-template-added-on"></span><span id="notification:rest:template.added_on"></span>

<h3 id="field-added-on"><code>added_on</code></h3>

<p>The time stamp when a template was added.</p>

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

<p>The added_on cannot be updated.</p>
<p>added_on cannot be written.</p></div>

#### added_on examples

<div class="field-examples" data-field-example="field-added-on">

Response field example:

```json
{
  "_ref": "notification:rest:template/<object-reference>",
  "added_on": "<added_on>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="notification-rest-template-comment"></span><span id="notification:rest:template.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>The comment for this REST API template.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### comment examples

<div class="field-examples" data-field-example="field-comment">

Request body example:

```json
{
  "comment": "<comment>"
}
```

Response field example:

```json
{
  "_ref": "notification:rest:template/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-content">
<span id="content"></span><span id="notification-rest-template-content"></span><span id="notification:rest:template.content"></span>

<h3 id="field-content"><code>content</code></h3>

<p>The JSON formatted content of a template.
The data passed by content creates parameters for a template.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The content is part of the base object.</p></div>

#### content examples

<div class="field-examples" data-field-example="field-content">

Request body example:

```json
{
  "content": "<content>"
}
```

Response field example:

```json
{
  "_ref": "notification:rest:template/<object-reference>",
  "content": "<content>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-event-type">
<span id="event-type"></span><span id="notification-rest-template-event-type"></span><span id="notification:rest:template.event_type"></span>

<h3 id="field-event-type"><code>event_type</code></h3>

<p>The event type.</p>

| Attribute | Value |
|---|---|
| Type | Enum values array. Valid values are: ANALYTICS_DNS_TUNNEL DB_CHANGE_DHCP_FIXED_ADDRESS_IPV4 DB_CHANGE_DHCP_FIXED_ADDRESS_IPV6 DB_CHANGE_DHCP_NETWORK_IPV4 DB_CHANGE_DHCP_NETWORK_IPV6 DB_CHANGE_DHCP_RANGE_IPV4 DB_CHANGE_DHCP_RANGE_IPV6 DB_CHANGE_DNS_DISCOVERY_DATA DB_CHANGE_DNS_HOST_ADDRESS_IPV4 DB_CHANGE_DNS_HOST_ADDRESS_IPV6 DB_CHANGE_DNS_RECORD DB_CHANGE_DNS_ZONE DHCP_LEASE DNS_RPZ DXL_EVENT_SUBSCRIBER SCHEDULE SECURITY_ADP SESSION |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The event_type cannot be updated.</p>
<p>event_type cannot be written.</p></div>

#### event_type examples

<div class="field-examples" data-field-example="field-event-type">

Response field example:

```json
{
  "_ref": "notification:rest:template/<object-reference>",
  "event_type": ["<event_type>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="notification-rest-template-name"></span><span id="notification:rest:template.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The name of a notification REST template.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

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
GET https://<host>/wapi/v2.13.7/notification:rest:template?name=%3Cname%3E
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
  "_ref": "notification:rest:template/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-outbound-type">
<span id="outbound-type"></span><span id="notification-rest-template-outbound-type"></span><span id="notification:rest:template.outbound_type"></span>

<h3 id="field-outbound-type"><code>outbound_type</code></h3>

<p>The outbound type for the template.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: DXL REST SYSLOG |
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

<p>The outbound_type cannot be updated.</p>
<p>outbound_type cannot be written.</p></div>

#### outbound_type examples

<div class="field-examples" data-field-example="field-outbound-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/notification:rest:template?outbound_type=%3Coutbound_type%3E
```

Response field example:

```json
{
  "_ref": "notification:rest:template/<object-reference>",
  "outbound_type": "<outbound_type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-parameters">
<span id="parameters"></span><span id="notification-rest-template-parameters"></span><span id="notification:rest:template.parameters"></span>

<h3 id="field-parameters"><code>parameters</code></h3>

<p>The notification REST template parameters.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-notification-rest-templateparameter">Notification REST template parameter</a> struct array. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The parameters cannot be updated.</p>
<p>parameters cannot be written.</p></div>

#### parameters examples

<div class="field-examples" data-field-example="field-parameters">

Response field example:

```json
{
  "_ref": "notification:rest:template/<object-reference>",
  "parameters": ["<parameters>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-template-type">
<span id="template-type"></span><span id="notification-rest-template-template-type"></span><span id="notification:rest:template.template_type"></span>

<h3 id="field-template-type"><code>template_type</code></h3>

<p>The template type.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: REST_ENDPOINT REST_EVENT |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The template_type cannot be updated.</p>
<p>template_type cannot be written.</p></div>

#### template_type examples

<div class="field-examples" data-field-example="field-template-type">

Response field example:

```json
{
  "_ref": "notification:rest:template/<object-reference>",
  "template_type": "<template_type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vendor-identifier">
<span id="vendor-identifier"></span><span id="notification-rest-template-vendor-identifier"></span><span id="notification:rest:template.vendor_identifier"></span>

<h3 id="field-vendor-identifier"><code>vendor_identifier</code></h3>

<p>The vendor identifier.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The vendor_identifier cannot be updated.</p>
<p>vendor_identifier cannot be written.</p></div>

#### vendor_identifier examples

<div class="field-examples" data-field-example="field-vendor-identifier">

Response field example:

```json
{
  "_ref": "notification:rest:template/<object-reference>",
  "vendor_identifier": "<vendor_identifier>"
}
```

</div>

</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-453-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-453-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-453-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-453-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-453-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-453-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-453-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-453-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-453-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-453-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-453-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-453-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-453-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-453-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/notification:rest:template?_return_fields=content%2Cname&_max_results=25"
```

</div>
<div id="tabs-453-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-453-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/notification:rest:template?_return_fields=content%2Cname&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-453-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-453-python-tab" data-language="python">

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
    "notification:rest:template",
    params={"_return_fields": "content,name", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-453-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-453-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/notification:rest:template?_return_fields=content%2Cname&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-453-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-453-go-tab" data-language="go">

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

    object := newWAPIObject("notification:rest:template", []string{"content", "name"}, nil)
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
<div id="tabs-453-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-453-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/notification:rest:template", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "content,name"), ("_max_results", "25")])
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
https://GRID_HOST/wapi/v2.13.7/notification:rest:template?name%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

### Create example

This object is documented as not supporting create operations in the current WAPI reference.

### Update example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-454-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-454-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-454-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-454-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-454-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-454-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-454-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-454-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-454-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-454-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-454-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-454-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-454-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-454-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "comment": "<comment>",   "content": "<content>" }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-454-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-454-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "comment": "<comment>",   "content": "<content>" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-454-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-454-python-tab" data-language="python">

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
  "content": "<content>"
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-454-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-454-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "comment": "<comment>",
  "content": "<content>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-454-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-454-go-tab" data-language="go">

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
  "content": "<content>"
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
<div id="tabs-454-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-454-rust-tab" data-language="rust">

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
  "content": "<content>"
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
<button id="tabs-455-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-455-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-455-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-455-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-455-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-455-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-455-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-455-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-455-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-455-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-455-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-455-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-455-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-455-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-455-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-455-bash-tab" data-language="bash">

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
<div id="tabs-455-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-455-python-tab" data-language="python">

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
<div id="tabs-455-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-455-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-455-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-455-go-tab" data-language="go">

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
<div id="tabs-455-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-455-rust-tab" data-language="rust">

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

Successful collection GET requests return matching objects. Successful update operations commonly return an object reference string unless return-field options request an object. Successful delete operations commonly return the deleted object reference string.

```json
[
  {
    "_ref": "notification:rest:template/<object-reference>",
    "action_name": "<action_name>"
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
<tr class="row-even"><td><p>action_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>added_on</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>content</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>event_type</p></td>
<td><p>[Enum]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>outbound_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>parameters</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>template_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>vendor_identifier</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
