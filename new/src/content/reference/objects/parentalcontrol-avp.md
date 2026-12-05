---
layout: "layouts/object.njk"
title: "parentalcontrol:avp : The parental control AVP object."
objectName: "parentalcontrol:avp"
objectTitle: "The parental control AVP object"
description: "The accounting attribute value pair object is used to extract accounting information from accounting protocols logs."
sourcePath: "objects/parentalcontrol.avp.html"
permalink: "/reference/objects/parentalcontrol-avp/index.html"
---

<span id="module-parentalcontrol:avp"></span><span id="parentalcontrol-avp-the-parental-control-avp-object"></span>

## Object reference

<p>References to parentalcontrol:avp are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the parentalcontrol:avp object reference has the
following components:</p>
<blockquote><ul>
<li><p>The name of the AVP.</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>parentalcontrol:avp/
b25lLmltY19hY2NvdW50aW5nX2F2cCR0ZXRyYW5vZGU:tetranode</p>
</dd>
</dl>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/parentalcontrol:avp` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/parentalcontrol:avp` | Create operation against the object collection. Request body contains writable fields. |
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
- `type`
- `value_type`
- `vendor_id`
- `vendor_type`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`comment`](#field-comment) | String. | Optional/conditional | Yes | Yes | Yes |
| [`domain_types`](#field-domain-types) | Enum values array. Valid values are: ANCILLARY IP_SPACE_DIS NAS_CONTEXT SUBS_ID | Optional/conditional | Yes | Yes | No |
| [`is_restricted`](#field-is-restricted) | Bool. | Optional/conditional | Yes | Yes | No |
| [`name`](#field-name) | String. | Required | Yes | Yes | Yes |
| [`type`](#field-type) | Unsigned integer. | Required | Yes | Yes | No |
| [`user_defined`](#field-user-defined) | Bool. | Optional/conditional | Yes | No | No |
| [`value_type`](#field-value-type) | String. Valid values are: BYTE DATE INTEGER INTEGER64 IPADDR IPV6ADDR IPV6IFID IPV6PREFIX OCTETS SHORT STRING | Required | Yes | Yes | No |
| [`vendor_id`](#field-vendor-id) | Unsigned integer. | Required | Yes | Yes | Yes |
| [`vendor_type`](#field-vendor-type) | Unsigned integer. | Required | Yes | Yes | Yes |

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="parentalcontrol-avp-comment"></span><span id="parentalcontrol:avp.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>The comment for the AVP.</p>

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



#### comment examples

<div class="field-examples" data-field-example="field-comment">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/parentalcontrol:avp?comment=%3Ccomment%3E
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
  "_ref": "parentalcontrol:avp/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-domain-types">
<span id="domain-types"></span><span id="parentalcontrol-avp-domain-types"></span><span id="parentalcontrol:avp.domain_types"></span>

<h3 id="field-domain-types"><code>domain_types</code></h3>

<p>The list of domains applicable to AVP.</p>

| Attribute | Value |
|---|---|
| Type | Enum values array. Valid values are: ANCILLARY IP_SPACE_DIS NAS_CONTEXT SUBS_ID |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### domain_types examples

<div class="field-examples" data-field-example="field-domain-types">

Request body example:

```json
{
  "domain_types": ["<domain_types>"]
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:avp/<object-reference>",
  "domain_types": ["<domain_types>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-is-restricted">
<span id="is-restricted"></span><span id="parentalcontrol-avp-is-restricted"></span><span id="parentalcontrol:avp.is_restricted"></span>

<h3 id="field-is-restricted"><code>is_restricted</code></h3>

<p>Determines if AVP is restricted to domains.</p>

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



#### is_restricted examples

<div class="field-examples" data-field-example="field-is-restricted">

Request body example:

```json
{
  "is_restricted": true
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:avp/<object-reference>",
  "is_restricted": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="parentalcontrol-avp-name"></span><span id="parentalcontrol:avp.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The name of AVP.</p>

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
GET https://<host>/wapi/v2.13.7/parentalcontrol:avp?name=%3Cname%3E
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
  "_ref": "parentalcontrol:avp/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-type">
<span id="type"></span><span id="parentalcontrol-avp-type"></span><span id="parentalcontrol:avp.type"></span>

<h3 id="field-type"><code>type</code></h3>

<p>The type of AVP as per RFC 2865/2866.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>The type is part of the base object.</p></div>

#### type examples

<div class="field-examples" data-field-example="field-type">

Request body example:

```json
{
  "type": 10
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:avp/<object-reference>",
  "type": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-user-defined">
<span id="user-defined"></span><span id="parentalcontrol-avp-user-defined"></span><span id="parentalcontrol:avp.user_defined"></span>

<h3 id="field-user-defined"><code>user_defined</code></h3>

<p>Determines if AVP was defined by user.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The user_defined cannot be updated.</p>
<p>user_defined cannot be written.</p></div>

#### user_defined examples

<div class="field-examples" data-field-example="field-user-defined">

Response field example:

```json
{
  "_ref": "parentalcontrol:avp/<object-reference>",
  "user_defined": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-value-type">
<span id="value-type"></span><span id="parentalcontrol-avp-value-type"></span><span id="parentalcontrol:avp.value_type"></span>

<h3 id="field-value-type"><code>value_type</code></h3>

<p>The type of value.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: BYTE DATE INTEGER INTEGER64 IPADDR IPV6ADDR IPV6IFID IPV6PREFIX OCTETS SHORT STRING |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The value_type is part of the base object.</p></div>

#### value_type examples

<div class="field-examples" data-field-example="field-value-type">

Request body example:

```json
{
  "value_type": 10
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:avp/<object-reference>",
  "value_type": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vendor-id">
<span id="vendor-id"></span><span id="parentalcontrol-avp-vendor-id"></span><span id="parentalcontrol:avp.vendor_id"></span>

<h3 id="field-vendor-id"><code>vendor_id</code></h3>

<p>The vendor ID as per RFC 2865/2866.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>You must specify vendor_id when type is 26.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### vendor_id examples

<div class="field-examples" data-field-example="field-vendor-id">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/parentalcontrol:avp?vendor_id=%3Cvendor_id%3E
```

Request body example:

```json
{
  "vendor_id": 10
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:avp/<object-reference>",
  "vendor_id": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vendor-type">
<span id="vendor-type"></span><span id="parentalcontrol-avp-vendor-type"></span><span id="parentalcontrol:avp.vendor_type"></span>

<h3 id="field-vendor-type"><code>vendor_type</code></h3>

<p>The vendor type as per RFC 2865/2866.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>You must specify vendor_type when type is 26.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### vendor_type examples

<div class="field-examples" data-field-example="field-vendor-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/parentalcontrol:avp?vendor_type=%3Cvendor_type%3E
```

Request body example:

```json
{
  "vendor_type": 10
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:avp/<object-reference>",
  "vendor_type": 10
}
```

</div>

</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-486-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-486-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-486-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-486-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-486-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-486-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-486-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-486-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-486-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-486-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-486-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-486-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-486-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-486-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/parentalcontrol:avp?_return_fields=name%2Ctype%2Cvalue_type&_max_results=25"
```

</div>
<div id="tabs-486-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-486-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/parentalcontrol:avp?_return_fields=name%2Ctype%2Cvalue_type&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-486-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-486-python-tab" data-language="python">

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
    "parentalcontrol:avp",
    params={"_return_fields": "name,type,value_type", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-486-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-486-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/parentalcontrol:avp?_return_fields=name%2Ctype%2Cvalue_type&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-486-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-486-go-tab" data-language="go">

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

    object := newWAPIObject("parentalcontrol:avp", []string{"name", "type", "value_type"}, nil)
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
<div id="tabs-486-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-486-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/parentalcontrol:avp", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "name,type,value_type"), ("_max_results", "25")])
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
https://GRID_HOST/wapi/v2.13.7/parentalcontrol:avp?comment%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

### Create example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-487-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-487-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-487-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-487-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-487-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-487-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-487-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-487-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-487-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-487-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-487-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-487-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-487-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-487-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "name": "<name>",   "type": "<type>",   "value_type": "<value_type>",   "vendor_id": "<vendor_id>",   "vendor_type": "<vendor_type>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/parentalcontrol:avp"
```

</div>
<div id="tabs-487-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-487-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "name": "<name>",   "type": "<type>",   "value_type": "<value_type>",   "vendor_id": "<vendor_id>",   "vendor_type": "<vendor_type>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/parentalcontrol:avp"
```

</div>
<div id="tabs-487-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-487-python-tab" data-language="python">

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
  "type": "<type>",
  "value_type": "<value_type>",
  "vendor_id": "<vendor_id>",
  "vendor_type": "<vendor_type>"
}

# Create operations target the object collection endpoint.
response = wapi.post("parentalcontrol:avp", json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-487-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-487-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "name": "<name>",
  "type": "<type>",
  "value_type": "<value_type>",
  "vendor_id": "<vendor_id>",
  "vendor_type": "<vendor_type>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/parentalcontrol:avp"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-487-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-487-go-tab" data-language="go">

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
  "type": "<type>",
  "value_type": "<value_type>",
  "vendor_id": "<vendor_id>",
  "vendor_type": "<vendor_type>"
}`
    payload := map[string]interface{}{}
    if err := json.Unmarshal([]byte(payloadJSON), &payload); err != nil {
        panic(err)
    }

    object := newWAPIObject("parentalcontrol:avp", nil, payload)
    ref, err := conn.CreateObject(object)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-487-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-487-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/parentalcontrol:avp", host);
    let payload: Value = serde_json::from_str(r#"{
  "name": "<name>",
  "type": "<type>",
  "value_type": "<value_type>",
  "vendor_id": "<vendor_id>",
  "vendor_type": "<vendor_type>"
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
<button id="tabs-488-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-488-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-488-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-488-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-488-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-488-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-488-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-488-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-488-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-488-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-488-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-488-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-488-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-488-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "comment": "<comment>",   "domain_types": ["<domain_types>"] }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-488-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-488-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "comment": "<comment>",   "domain_types": ["<domain_types>"] }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-488-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-488-python-tab" data-language="python">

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
  "domain_types": ["<domain_types>"]
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-488-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-488-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "comment": "<comment>",
  "domain_types": ["<domain_types>"]
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-488-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-488-go-tab" data-language="go">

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
  "domain_types": ["<domain_types>"]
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
<div id="tabs-488-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-488-rust-tab" data-language="rust">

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
  "domain_types": ["<domain_types>"]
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
<button id="tabs-489-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-489-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-489-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-489-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-489-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-489-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-489-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-489-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-489-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-489-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-489-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-489-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-489-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-489-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-489-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-489-bash-tab" data-language="bash">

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
<div id="tabs-489-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-489-python-tab" data-language="python">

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
<div id="tabs-489-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-489-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-489-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-489-go-tab" data-language="go">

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
<div id="tabs-489-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-489-rust-tab" data-language="rust">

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
    "_ref": "parentalcontrol:avp/<object-reference>",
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
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>domain_types</p></td>
<td><p>[Enum]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>is_restricted</p></td>
<td><p>Bool</p></td>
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
<tr class="row-even"><td><p>type</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>user_defined</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>value_type</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>vendor_id</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>vendor_type</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
<p>* Required in some cases, see detailed field description above.</p>
</section>
