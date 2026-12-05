---
layout: "layouts/object.njk"
title: "hsm:entrustnshieldgroup : The Entrust nShield Harware Security Module group object."
objectName: "hsm:entrustnshieldgroup"
objectTitle: "The Entrust nShield Harware Security Module group object"
description: "You can integrate a Grid with a third-party, network-attached Hardware Security Modules (HSMs) for secure private key storage and generation, and zone-signing offloading. Infoblox appliances support integration with either Thales Luna HSMs or Entrust nShield HSMs. When using a network-attached HSM, you can provide tight physical access control, allowing only selected security personnel to physically access the HSM that stores the DNSSEC keys."
sourcePath: "objects/hsm.entrustnshieldgroup.html"
permalink: "/reference/objects/hsm-entrustnshieldgroup/index.html"
---

<span id="module-hsm:entrustnshieldgroup"></span><span id="hsm-entrustnshieldgroup-the-entrust-nshield-harware-security-module-group-object"></span>

## Object reference

<p>References to hsm:entrustnshieldgroup are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the Entrust nShield HSM object reference has the following
components:</p>
<blockquote><ul>
<li><p>The Entrust nShield HSM group name</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>hsm:entrustnshieldgroup/
ZG5zLm9wdGlvbl9kZWZpbml0aW9uJGluZm8uLmZhbHNlLjI1Mg:group1</p>
</dd>
</dl>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/hsm:entrustnshieldgroup` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/hsm:entrustnshieldgroup` | Create operation against the object collection. Request body contains writable fields. |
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

- `card_name`
- `entrustnshield_hsm`
- `key_server_ip`
- `name`
- `pass_phrase`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`card_name`](#field-card-name) | String. | Required | Yes | Yes | No |
| [`comment`](#field-comment) | String. | Optional/conditional | Yes | Yes | Yes |
| [`entrustnshield_hsm`](#field-entrustnshield-hsm) | An <a href="/reference/structs/#struct-hsm-entrustnshield">Entrust nShield Hardware Security Module</a> struct array. | Required | Yes | Yes | No |
| [`key_server_ip`](#field-key-server-ip) | String. | Required | Yes | Yes | No |
| [`key_server_port`](#field-key-server-port) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`name`](#field-name) | String. Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`pass_phrase`](#field-pass-phrase) | String. | Required | No | Yes | No |
| [`protection`](#field-protection) | String. Valid values are: MODULE SOFTCARD | Optional/conditional | Yes | Yes | No |
| [`status`](#field-status) | String. Valid values are: DOWN UP | Optional/conditional | Yes | No | No |

<section class="field-detail" aria-labelledby="field-card-name">
<span id="card-name"></span><span id="hsm-entrustnshieldgroup-card-name"></span><span id="hsm:entrustnshieldgroup.card_name"></span>

<h3 id="field-card-name"><code>card_name</code></h3>

<p>The Entrust nShield HSM softcard name.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>You must specify card_name when protection is set to ‘SOFTCARD’.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### card_name examples

<div class="field-examples" data-field-example="field-card-name">

Request body example:

```json
{
  "card_name": "<card_name>"
}
```

Response field example:

```json
{
  "_ref": "hsm:entrustnshieldgroup/<object-reference>",
  "card_name": "<card_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="hsm-entrustnshieldgroup-comment"></span><span id="hsm:entrustnshieldgroup.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>The Entrust nShield HSM group comment.</p>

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
GET https://<host>/wapi/v2.13.7/hsm:entrustnshieldgroup?comment=%3Ccomment%3E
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
  "_ref": "hsm:entrustnshieldgroup/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-entrustnshield-hsm">
<span id="entrustnshield-hsm"></span><span id="hsm-entrustnshieldgroup-entrustnshield-hsm"></span><span id="hsm:entrustnshieldgroup.entrustnshield_hsm"></span>

<h3 id="field-entrustnshield-hsm"><code>entrustnshield_hsm</code></h3>

<p>The list of Entrust nShield HSM devices.</p>

| Attribute | Value |
|---|---|
| Type | An <a href="/reference/structs/#struct-hsm-entrustnshield">Entrust nShield Hardware Security Module</a> struct array. |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### entrustnshield_hsm examples

<div class="field-examples" data-field-example="field-entrustnshield-hsm">

Request body example:

```json
{
  "entrustnshield_hsm": ["<entrustnshield_hsm>"]
}
```

Response field example:

```json
{
  "_ref": "hsm:entrustnshieldgroup/<object-reference>",
  "entrustnshield_hsm": ["<entrustnshield_hsm>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-key-server-ip">
<span id="key-server-ip"></span><span id="hsm-entrustnshieldgroup-key-server-ip"></span><span id="hsm:entrustnshieldgroup.key_server_ip"></span>

<h3 id="field-key-server-ip"><code>key_server_ip</code></h3>

<p>The remote file server (RFS) <a href="/reference/glossary/#glossary-ipv4addr">IPv4 Address</a>.</p>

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

<p>The key_server_ip is part of the base object.</p></div>

#### key_server_ip examples

<div class="field-examples" data-field-example="field-key-server-ip">

Request body example:

```json
{
  "key_server_ip": "<key_server_ip>"
}
```

Response field example:

```json
{
  "_ref": "hsm:entrustnshieldgroup/<object-reference>",
  "key_server_ip": "<key_server_ip>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-key-server-port">
<span id="key-server-port"></span><span id="hsm-entrustnshieldgroup-key-server-port"></span><span id="hsm:entrustnshieldgroup.key_server_port"></span>

<h3 id="field-key-server-port"><code>key_server_port</code></h3>

<p>The remote file server (RFS) port.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 9004 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>9004</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### key_server_port examples

<div class="field-examples" data-field-example="field-key-server-port">

Request body example:

```json
{
  "key_server_port": 10
}
```

Response field example:

```json
{
  "_ref": "hsm:entrustnshieldgroup/<object-reference>",
  "key_server_port": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="hsm-entrustnshieldgroup-name"></span><span id="hsm:entrustnshieldgroup.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The Entrust nShield HSM group name.</p>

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
GET https://<host>/wapi/v2.13.7/hsm:entrustnshieldgroup?name=%3Cname%3E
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
  "_ref": "hsm:entrustnshieldgroup/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-pass-phrase">
<span id="pass-phrase"></span><span id="hsm-entrustnshieldgroup-pass-phrase"></span><span id="hsm:entrustnshieldgroup.pass_phrase"></span>

<h3 id="field-pass-phrase"><code>pass_phrase</code></h3>

<p>The password phrase used to unlock the Entrust nShield HSM keystore.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Required on create |
| Readable | No |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>You must specify pass_phrase when protection is set to ‘SOFTCARD’.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>pass_phrase is not readable.</p></div>

#### pass_phrase examples

<div class="field-examples" data-field-example="field-pass-phrase">

Request body example:

```json
{
  "pass_phrase": "<pass_phrase>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-protection">
<span id="protection"></span><span id="hsm-entrustnshieldgroup-protection"></span><span id="hsm:entrustnshieldgroup.protection"></span>

<h3 id="field-protection"><code>protection</code></h3>

<p>The level of protection that the HSM group uses for the DNSSEC
key data.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: MODULE SOFTCARD |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | MODULE |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>MODULE</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### protection examples

<div class="field-examples" data-field-example="field-protection">

Request body example:

```json
{
  "protection": "<protection>"
}
```

Response field example:

```json
{
  "_ref": "hsm:entrustnshieldgroup/<object-reference>",
  "protection": "<protection>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-status">
<span id="status"></span><span id="hsm-entrustnshieldgroup-status"></span><span id="hsm:entrustnshieldgroup.status"></span>

<h3 id="field-status"><code>status</code></h3>

<p>The status of all Entrust nShield HSM devices in the group.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: DOWN UP |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The status cannot be updated.</p>
<p>status cannot be written.</p></div>

#### status examples

<div class="field-examples" data-field-example="field-status">

Response field example:

```json
{
  "_ref": "hsm:entrustnshieldgroup/<object-reference>",
  "status": "<status>"
}
```

</div>

</section>

<div class="callout info"><strong>Function calls:</strong> Call object functions with <code>POST</code> and the method-specific <code>_function</code> option. Supply documented input fields either as query arguments or in the request body, but not both. See the <a href="/getting-started/methods/#function-calls">function-call method guide</a> for the general request pattern; the function sections below remain the authoritative source for object-specific inputs, outputs, and restrictions.</div>

<section id="function-calls">
<h2>Function Calls</h2>
<section id="refresh-hsm">
<a id="hsm-entrustnshieldgroup-refresh-hsm"></a><h3>refresh_hsm</h3>
<p>This function is used to synchronize the HSM Entrust nShield configuration
of HSM Entrust nShield devices.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>results</strong> ( String. Valid values are: “PASSED”, “INACTIVE”, “FAILED” )
The result of the HSM synchronization operation.</p>
</section>
<section id="test-hsm-status">
<a id="hsm-entrustnshieldgroup-test-hsm-status"></a><h3>test_hsm_status</h3>
<p>This function is used to test and verify HSM Entrust nShield functionallity
(key pair request, predefined blob signing) via the utilities
of the vendor.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>results</strong> ( String. Valid values are: “PASSED”, “INACTIVE”, “KEY_GEN”, “SIGNING” )
The result of the HSM status test operation.</p>
</section>
</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-293-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-293-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-293-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-293-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-293-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-293-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-293-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-293-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-293-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-293-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-293-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-293-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-293-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-293-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/hsm:entrustnshieldgroup?_return_fields=comment%2Ckey_server_ip%2Cname&_max_results=25"
```

</div>
<div id="tabs-293-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-293-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/hsm:entrustnshieldgroup?_return_fields=comment%2Ckey_server_ip%2Cname&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-293-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-293-python-tab" data-language="python">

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
    "hsm:entrustnshieldgroup",
    params={"_return_fields": "comment,key_server_ip,name", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-293-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-293-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/hsm:entrustnshieldgroup?_return_fields=comment%2Ckey_server_ip%2Cname&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-293-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-293-go-tab" data-language="go">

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

    object := newWAPIObject("hsm:entrustnshieldgroup", []string{"comment", "key_server_ip", "name"}, nil)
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
<div id="tabs-293-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-293-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/hsm:entrustnshieldgroup", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "comment,key_server_ip,name"), ("_max_results", "25")])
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
https://GRID_HOST/wapi/v2.13.7/hsm:entrustnshieldgroup?comment%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

### Create example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-294-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-294-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-294-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-294-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-294-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-294-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-294-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-294-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-294-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-294-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-294-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-294-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-294-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-294-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "card_name": "<card_name>",   "entrustnshield_hsm": "<entrustnshield_hsm>",   "key_server_ip": "<key_server_ip>",   "name": "<name>",   "pass_phrase": "<pass_phrase>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/hsm:entrustnshieldgroup"
```

</div>
<div id="tabs-294-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-294-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "card_name": "<card_name>",   "entrustnshield_hsm": "<entrustnshield_hsm>",   "key_server_ip": "<key_server_ip>",   "name": "<name>",   "pass_phrase": "<pass_phrase>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/hsm:entrustnshieldgroup"
```

</div>
<div id="tabs-294-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-294-python-tab" data-language="python">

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
  "card_name": "<card_name>",
  "entrustnshield_hsm": "<entrustnshield_hsm>",
  "key_server_ip": "<key_server_ip>",
  "name": "<name>",
  "pass_phrase": "<pass_phrase>"
}

# Create operations target the object collection endpoint.
response = wapi.post("hsm:entrustnshieldgroup", json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-294-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-294-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "card_name": "<card_name>",
  "entrustnshield_hsm": "<entrustnshield_hsm>",
  "key_server_ip": "<key_server_ip>",
  "name": "<name>",
  "pass_phrase": "<pass_phrase>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/hsm:entrustnshieldgroup"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-294-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-294-go-tab" data-language="go">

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
  "card_name": "<card_name>",
  "entrustnshield_hsm": "<entrustnshield_hsm>",
  "key_server_ip": "<key_server_ip>",
  "name": "<name>",
  "pass_phrase": "<pass_phrase>"
}`
    payload := map[string]interface{}{}
    if err := json.Unmarshal([]byte(payloadJSON), &payload); err != nil {
        panic(err)
    }

    object := newWAPIObject("hsm:entrustnshieldgroup", nil, payload)
    ref, err := conn.CreateObject(object)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-294-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-294-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/hsm:entrustnshieldgroup", host);
    let payload: Value = serde_json::from_str(r#"{
  "card_name": "<card_name>",
  "entrustnshield_hsm": "<entrustnshield_hsm>",
  "key_server_ip": "<key_server_ip>",
  "name": "<name>",
  "pass_phrase": "<pass_phrase>"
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
<button id="tabs-295-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-295-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-295-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-295-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-295-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-295-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-295-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-295-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-295-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-295-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-295-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-295-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-295-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-295-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "card_name": "<card_name>",   "comment": "<comment>" }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-295-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-295-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "card_name": "<card_name>",   "comment": "<comment>" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-295-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-295-python-tab" data-language="python">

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
  "card_name": "<card_name>",
  "comment": "<comment>"
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-295-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-295-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "card_name": "<card_name>",
  "comment": "<comment>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-295-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-295-go-tab" data-language="go">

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
  "card_name": "<card_name>",
  "comment": "<comment>"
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
<div id="tabs-295-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-295-rust-tab" data-language="rust">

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
  "card_name": "<card_name>",
  "comment": "<comment>"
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
<button id="tabs-296-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-296-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-296-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-296-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-296-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-296-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-296-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-296-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-296-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-296-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-296-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-296-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-296-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-296-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-296-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-296-bash-tab" data-language="bash">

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
<div id="tabs-296-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-296-python-tab" data-language="python">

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
<div id="tabs-296-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-296-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-296-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-296-go-tab" data-language="go">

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
<div id="tabs-296-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-296-rust-tab" data-language="rust">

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
    "_ref": "hsm:entrustnshieldgroup/<object-reference>",
    "card_name": "<card_name>"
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
<tr class="row-even"><td><p>card_name</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>entrustnshield_hsm</p></td>
<td><p>[struct]</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>key_server_ip</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>key_server_port</p></td>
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
<tr class="row-even"><td><p>pass_phrase</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>protection</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
<p>* Required in some cases, see detailed field description above.</p>
</section>
