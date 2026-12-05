---
layout: "layouts/object.njk"
title: "threatinsight:cloudclient : Threat Insight Cloud Client object."
objectName: "threatinsight:cloudclient"
objectTitle: "Threat Insight Cloud Client object"
description: "You can use the Threat Insight Cloud Client object to configure the detection and authentication of domains in the Cloud, and then apply them to on-premises DNS firewall RPZ zones within a configurable time frame."
sourcePath: "objects/threatinsight.cloudclient.html"
permalink: "/reference/objects/threatinsight-cloudclient/index.html"
---

<span id="module-threatinsight:cloudclient"></span><span id="threatinsight-cloudclient-threat-insight-cloud-client-object"></span>

## Object reference

<p>References to threatinsight:cloudclient are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the threatinsight:cloudclient object reference has the
following components:</p>
<blockquote><ul>
<li><p>The ‘cloudclient’ string</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>threatinsight:cloudclient/
ZG5zLm9wdGlvbl9kZWZpbml0aW9uJGluZm8uLmZhbHNlLjI1Mg:cloudclient</p>
</dd>
</dl>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/threatinsight:cloudclient` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are omitted from this table.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Global search (searches via <a href="#legacy-link">the search object</a>)</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

This object has no required create fields documented in the source reference, or creation is not supported.

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`blacklist_rpz_list`](#field-blacklist-rpz-list) | A <a href="#legacy-link">zone_rp</a> object array. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | Yes | No |
| [`enable`](#field-enable) | Bool. | Optional/conditional | Yes | Yes | No |
| [`force_refresh`](#field-force-refresh) | Bool. | Optional/conditional | No | Yes | No |
| [`interval`](#field-interval) | Unsigned integer. | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-blacklist-rpz-list">
<span id="blacklist-rpz-list"></span><span id="threatinsight-cloudclient-blacklist-rpz-list"></span><span id="threatinsight:cloudclient.blacklist_rpz_list"></span>

<h3 id="field-blacklist-rpz-list"><code>blacklist_rpz_list</code></h3>

<p>The RPZs to which you apply newly detected domains through the
Infoblox Threat Insight Cloud Client.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="#legacy-link">zone_rp</a> object array. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### blacklist_rpz_list examples

<div class="field-examples" data-field-example="field-blacklist-rpz-list">

Request body example:

```json
{
  "blacklist_rpz_list": ["<blacklist_rpz_list>"]
}
```

Response field example:

```json
{
  "_ref": "threatinsight:cloudclient/<object-reference>",
  "blacklist_rpz_list": ["<blacklist_rpz_list>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable">
<span id="enable"></span><span id="threatinsight-cloudclient-enable"></span><span id="threatinsight:cloudclient.enable"></span>

<h3 id="field-enable"><code>enable</code></h3>

<p>Determines whether the Threat Insight in Cloud Client is enabled.</p>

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

<p>The enable is part of the base object.</p></div>

#### enable examples

<div class="field-examples" data-field-example="field-enable">

Request body example:

```json
{
  "enable": true
}
```

Response field example:

```json
{
  "_ref": "threatinsight:cloudclient/<object-reference>",
  "enable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-force-refresh">
<span id="force-refresh"></span><span id="threatinsight-cloudclient-force-refresh"></span><span id="threatinsight:cloudclient.force_refresh"></span>

<h3 id="field-force-refresh"><code>force_refresh</code></h3>

<p>Force a refresh if at least one RPZ is configured.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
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

<p>force_refresh is not readable.</p></div>

#### force_refresh examples

<div class="field-examples" data-field-example="field-force-refresh">

Request body example:

```json
{
  "force_refresh": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-interval">
<span id="interval"></span><span id="threatinsight-cloudclient-interval"></span><span id="threatinsight:cloudclient.interval"></span>

<h3 id="field-interval"><code>interval</code></h3>

<p>The time interval (in seconds) for requesting newly detected domains
by the Infoblox Threat Insight Cloud Client and applying them to the
list of configured RPZs.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 600 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>600</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The interval is part of the base object.</p></div>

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
  "_ref": "threatinsight:cloudclient/<object-reference>",
  "interval": 10
}
```

</div>

</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-767-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-767-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-767-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-767-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-767-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-767-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-767-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-767-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-767-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-767-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-767-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-767-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-767-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-767-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/threatinsight:cloudclient?_return_fields=enable%2Cinterval&_max_results=25"
```

</div>
<div id="tabs-767-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-767-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/threatinsight:cloudclient?_return_fields=enable%2Cinterval&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-767-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-767-python-tab" data-language="python">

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
    "threatinsight:cloudclient",
    params={"_return_fields": "enable,interval", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-767-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-767-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/threatinsight:cloudclient?_return_fields=enable%2Cinterval&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-767-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-767-go-tab" data-language="go">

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

    object := newWAPIObject("threatinsight:cloudclient", []string{"enable", "interval"}, nil)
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
<div id="tabs-767-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-767-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/threatinsight:cloudclient", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "enable,interval"), ("_max_results", "25")])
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

No regex-capable search field is established by this source snapshot.

Use the documented read/list example above to inspect this collection; no executable regex request is inferred.

### Create example

This object is documented as not supporting create operations in the current WAPI reference.

### Update example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-768-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-768-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-768-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-768-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-768-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-768-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-768-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-768-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-768-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-768-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-768-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-768-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-768-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-768-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "blacklist_rpz_list": ["<blacklist_rpz_list>"],   "enable": true }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-768-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-768-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "blacklist_rpz_list": ["<blacklist_rpz_list>"],   "enable": true }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-768-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-768-python-tab" data-language="python">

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
  "blacklist_rpz_list": ["<blacklist_rpz_list>"],
  "enable": True
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-768-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-768-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "blacklist_rpz_list": ["<blacklist_rpz_list>"],
  "enable": true
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-768-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-768-go-tab" data-language="go">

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
  "blacklist_rpz_list": ["<blacklist_rpz_list>"],
  "enable": true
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
<div id="tabs-768-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-768-rust-tab" data-language="rust">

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
  "blacklist_rpz_list": ["<blacklist_rpz_list>"],
  "enable": true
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

Successful collection GET requests return matching objects. Successful update operations commonly return an object reference string unless return-field options request an object.

```json
[
  {
    "_ref": "threatinsight:cloudclient/<object-reference>",
    "blacklist_rpz_list": ["<blacklist_rpz_list>"]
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
<tr class="row-even"><td><p>blacklist_rpz_list</p></td>
<td><p>[obj]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>force_refresh</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>interval</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
