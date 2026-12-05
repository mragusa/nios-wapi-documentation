---
layout: "layouts/object.njk"
title: "dtc:topology:rule : DTC Topology Rule object."
objectName: "dtc:topology:rule"
objectTitle: "DTC Topology Rule object"
description: "Topology rules map client IPs to pools or resources. They require the Topology DB and named labels refer to it. Can be created only as part of topology."
sourcePath: "objects/dtc.topology.rule.html"
permalink: "/reference/objects/dtc-topology-rule/index.html"
---

<span id="module-dtc:topology:rule"></span><span id="dtc-topology-rule-dtc-topology-rule-object"></span>

## Object reference

<p>References to dtc:topology:rule are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of a DTC Topology Rule object reference has the following
components:</p>
<blockquote><ul>
<li><p>Name of DTC Topology to which this rule belongs</p></li>
<li><p>Name of destination DTC Server or Pool</p></li>
</ul>
</blockquote>
<p>Example: dtc:topology:rule/ZG5zLm5ldHdvcmtfdmlldyQxMTk:DTCTopology1/Server1</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/dtc:topology:rule` | Collection query. Returns matching objects; request body is not used. |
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
<li><p>Scheduling</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

- `dest_type`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`dest_type`](#field-dest-type) | String. Valid values are: POOL SERVER | Required | Yes | Yes | No |
| [`destination_link`](#field-destination-link) | String. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | Yes | No |
| [`return_type`](#field-return-type) | String. Valid values are: NOERR NXDOMAIN REGULAR | Optional/conditional | Yes | Yes | No |
| [`sources`](#field-sources) | A <a href="/reference/structs/#struct-dtc-topology-rule-source">DTC topology rule source</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`topology`](#field-topology) | String. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | No | Yes |
| [`valid`](#field-valid) | Bool. | Optional/conditional | Yes | No | No |

<section class="field-detail" aria-labelledby="field-dest-type">
<span id="dest-type"></span><span id="dtc-topology-rule-dest-type"></span><span id="dtc:topology:rule.dest_type"></span>

<h3 id="field-dest-type"><code>dest_type</code></h3>

<p>The type of the destination for this DTC Topology rule.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: POOL SERVER |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### dest_type examples

<div class="field-examples" data-field-example="field-dest-type">

Request body example:

```json
{
  "dest_type": "<dest_type>"
}
```

Response field example:

```json
{
  "_ref": "dtc:topology:rule/<object-reference>",
  "dest_type": "<dest_type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-destination-link">
<span id="destination-link"></span><span id="dtc-topology-rule-destination-link"></span><span id="dtc:topology:rule.destination_link"></span>

<h3 id="field-destination-link"><code>destination_link</code></h3>

<p>The reference to the destination DTC pool or DTC server.</p>

| Attribute | Value |
|---|---|
| Type | String. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### destination_link examples

<div class="field-examples" data-field-example="field-destination-link">

Request body example:

```json
{
  "destination_link": "<destination_link>"
}
```

Response field example:

```json
{
  "_ref": "dtc:topology:rule/<object-reference>",
  "destination_link": "<destination_link>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-return-type">
<span id="return-type"></span><span id="dtc-topology-rule-return-type"></span><span id="dtc:topology:rule.return_type"></span>

<h3 id="field-return-type"><code>return_type</code></h3>

<p>Type of the DNS response for rule.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: NOERR NXDOMAIN REGULAR |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | REGULAR |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>REGULAR</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### return_type examples

<div class="field-examples" data-field-example="field-return-type">

Request body example:

```json
{
  "return_type": "<return_type>"
}
```

Response field example:

```json
{
  "_ref": "dtc:topology:rule/<object-reference>",
  "return_type": "<return_type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-sources">
<span id="sources"></span><span id="dtc-topology-rule-sources"></span><span id="dtc:topology:rule.sources"></span>

<h3 id="field-sources"><code>sources</code></h3>

<p>The conditions for matching sources. Should be empty to set rule as
default destination.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-dtc-topology-rule-source">DTC topology rule source</a> struct array. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### sources examples

<div class="field-examples" data-field-example="field-sources">

Request body example:

```json
{
  "sources": ["<sources>"]
}
```

Response field example:

```json
{
  "_ref": "dtc:topology:rule/<object-reference>",
  "sources": ["<sources>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-topology">
<span id="topology"></span><span id="dtc-topology-rule-topology"></span><span id="dtc:topology:rule.topology"></span>

<h3 id="field-topology"><code>topology</code></h3>

<p>The DTC Topology the rule belongs to.</p>

| Attribute | Value |
|---|---|
| Type | String. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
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

<p>The topology cannot be updated.</p>
<p>topology cannot be written.</p></div>

#### topology examples

<div class="field-examples" data-field-example="field-topology">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/dtc:topology:rule?topology=%3Ctopology%3E
```

Response field example:

```json
{
  "_ref": "dtc:topology:rule/<object-reference>",
  "topology": "<topology>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-valid">
<span id="valid"></span><span id="dtc-topology-rule-valid"></span><span id="dtc:topology:rule.valid"></span>

<h3 id="field-valid"><code>valid</code></h3>

<p>True if the label in the rule exists in the current Topology DB. Always
true for SUBNET rules. Rules with non-existent labels may be configured
but will never match.</p>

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

<p>The valid cannot be updated.</p>
<p>valid cannot be written.</p></div>

#### valid examples

<div class="field-examples" data-field-example="field-valid">

Response field example:

```json
{
  "_ref": "dtc:topology:rule/<object-reference>",
  "valid": true
}
```

</div>

</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-194-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-194-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-194-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-194-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-194-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-194-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-194-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-194-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-194-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-194-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-194-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-194-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-194-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-194-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc:topology:rule?_return_fields=dest_type%2Cdestination_link%2Creturn_type%2Csources&_max_results=25"
```

</div>
<div id="tabs-194-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-194-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc:topology:rule?_return_fields=dest_type%2Cdestination_link%2Creturn_type%2Csources&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-194-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-194-python-tab" data-language="python">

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
    "dtc:topology:rule",
    params={"_return_fields": "dest_type,destination_link,return_type,sources", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-194-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-194-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/dtc:topology:rule?_return_fields=dest_type%2Cdestination_link%2Creturn_type%2Csources&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-194-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-194-go-tab" data-language="go">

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

    object := newWAPIObject("dtc:topology:rule", []string{"dest_type", "destination_link", "return_type", "sources"}, nil)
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
<div id="tabs-194-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-194-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/dtc:topology:rule", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "dest_type,destination_link,return_type,sources"), ("_max_results", "25")])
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
<button id="tabs-195-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-195-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-195-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-195-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-195-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-195-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-195-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-195-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-195-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-195-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-195-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-195-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-195-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-195-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "dest_type": "<dest_type>",   "destination_link": "<destination_link>" }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-195-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-195-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "dest_type": "<dest_type>",   "destination_link": "<destination_link>" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-195-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-195-python-tab" data-language="python">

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
  "dest_type": "<dest_type>",
  "destination_link": "<destination_link>"
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-195-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-195-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "dest_type": "<dest_type>",
  "destination_link": "<destination_link>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-195-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-195-go-tab" data-language="go">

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
  "dest_type": "<dest_type>",
  "destination_link": "<destination_link>"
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
<div id="tabs-195-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-195-rust-tab" data-language="rust">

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
  "dest_type": "<dest_type>",
  "destination_link": "<destination_link>"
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
    "_ref": "dtc:topology:rule/<object-reference>",
    "dest_type": "<dest_type>"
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
<tr class="row-even"><td><p>dest_type</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>destination_link</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>return_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>sources</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>topology</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>valid</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
