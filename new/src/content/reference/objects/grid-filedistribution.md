---
layout: "layouts/object.njk"
title: "grid:filedistribution : Grid file distribution object."
objectName: "grid:filedistribution"
objectTitle: "Grid file distribution object"
description: "The Grid file distribution object represents the file distribution storage limit configuration and global file distribution statistics."
sourcePath: "objects/grid.filedistribution.html"
permalink: "/reference/objects/grid-filedistribution/index.html"
---

<span id="module-grid:filedistribution"></span><span id="grid-filedistribution-grid-file-distribution-object"></span>

## Object reference

<p>References to grid:filedistribution are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the Grid file distribution object reference has the
following components:</p>
<blockquote><ul>
<li><p>The name of the Grid</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>grid:filedistribution/
ZG5zLm9wdGlvbl9kZWZpbml0aW9uJGluZm8uLmZhbHNlLjI1Mg:Infoblox</p>
</dd>
</dl>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/grid:filedistribution` | Collection query. Returns matching objects; request body is not used. |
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
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

This object has no required create fields documented in the source reference, or creation is not supported.

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`allow_uploads`](#field-allow-uploads) | Bool. | Optional/conditional | Yes | Yes | No |
| [`backup_storage`](#field-backup-storage) | Bool. | Optional/conditional | Yes | Yes | No |
| [`current_usage`](#field-current-usage) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`enable_anonymous_ftp`](#field-enable-anonymous-ftp) | Bool. | Optional/conditional | Yes | Yes | No |
| [`global_status`](#field-global-status) | String. Valid values are: FAILED INACTIVE UNKNOWN WARNING WORKING | Optional/conditional | Yes | No | No |
| [`name`](#field-name) | String. | Optional/conditional | Yes | No | Yes |
| [`storage_limit`](#field-storage-limit) | Unsigned integer. | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-allow-uploads">
<span id="allow-uploads"></span><span id="grid-filedistribution-allow-uploads"></span><span id="grid:filedistribution.allow_uploads"></span>

<h3 id="field-allow-uploads"><code>allow_uploads</code></h3>

<p>Determines whether the uploads to Grid members are allowed.</p>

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

<p>The allow_uploads is part of the base object.</p></div>

#### allow_uploads examples

<div class="field-examples" data-field-example="field-allow-uploads">

Request body example:

```json
{
  "allow_uploads": true
}
```

Response field example:

```json
{
  "_ref": "grid:filedistribution/<object-reference>",
  "allow_uploads": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-backup-storage">
<span id="backup-storage"></span><span id="grid-filedistribution-backup-storage"></span><span id="grid:filedistribution.backup_storage"></span>

<h3 id="field-backup-storage"><code>backup_storage</code></h3>

<p>Determines whether to include distributed files in the backup.</p>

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



#### backup_storage examples

<div class="field-examples" data-field-example="field-backup-storage">

Request body example:

```json
{
  "backup_storage": true
}
```

Response field example:

```json
{
  "_ref": "grid:filedistribution/<object-reference>",
  "backup_storage": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-current-usage">
<span id="current-usage"></span><span id="grid-filedistribution-current-usage"></span><span id="grid:filedistribution.current_usage"></span>

<h3 id="field-current-usage"><code>current_usage</code></h3>

<p>The value is the percentage of the allocated TFTP storage space that
is used, expressed in tenth of a percent. Valid values are
from 0 to 1000.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The current_usage is part of the base object.</p>
<p>The current_usage cannot be updated.</p>
<p>current_usage cannot be written.</p></div>

#### current_usage examples

<div class="field-examples" data-field-example="field-current-usage">

Response field example:

```json
{
  "_ref": "grid:filedistribution/<object-reference>",
  "current_usage": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-anonymous-ftp">
<span id="enable-anonymous-ftp"></span><span id="grid-filedistribution-enable-anonymous-ftp"></span><span id="grid:filedistribution.enable_anonymous_ftp"></span>

<h3 id="field-enable-anonymous-ftp"><code>enable_anonymous_ftp</code></h3>

<p>Determines whether the FTP anonymous login is enabled.</p>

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



#### enable_anonymous_ftp examples

<div class="field-examples" data-field-example="field-enable-anonymous-ftp">

Request body example:

```json
{
  "enable_anonymous_ftp": true
}
```

Response field example:

```json
{
  "_ref": "grid:filedistribution/<object-reference>",
  "enable_anonymous_ftp": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-global-status">
<span id="global-status"></span><span id="grid-filedistribution-global-status"></span><span id="grid:filedistribution.global_status"></span>

<h3 id="field-global-status"><code>global_status</code></h3>

<p>The Grid file distribution global status.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: FAILED INACTIVE UNKNOWN WARNING WORKING |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The global_status is part of the base object.</p>
<p>The global_status cannot be updated.</p>
<p>global_status cannot be written.</p></div>

#### global_status examples

<div class="field-examples" data-field-example="field-global-status">

Response field example:

```json
{
  "_ref": "grid:filedistribution/<object-reference>",
  "global_status": "<global_status>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="grid-filedistribution-name"></span><span id="grid:filedistribution.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The Grid name.</p>

| Attribute | Value |
|---|---|
| Type | String. |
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

<p>The name is part of the base object.</p>
<p>The name cannot be updated.</p>
<p>name cannot be written.</p></div>

#### name examples

<div class="field-examples" data-field-example="field-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/grid:filedistribution?name=%3Cname%3E
```

Response field example:

```json
{
  "_ref": "grid:filedistribution/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-storage-limit">
<span id="storage-limit"></span><span id="grid-filedistribution-storage-limit"></span><span id="grid:filedistribution.storage_limit"></span>

<h3 id="field-storage-limit"><code>storage_limit</code></h3>

<p>Maximum storage in megabytes allowed on the Grid.
The maximum storage space allowed for all file distribution services on
a Grid is equal to the storage space allowed to the Grid member with
the smallest amount of space allowed.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 500 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>500</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The storage_limit is part of the base object.</p></div>

#### storage_limit examples

<div class="field-examples" data-field-example="field-storage-limit">

Request body example:

```json
{
  "storage_limit": 10
}
```

Response field example:

```json
{
  "_ref": "grid:filedistribution/<object-reference>",
  "storage_limit": 10
}
```

</div>

</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-270-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-270-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-270-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-270-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-270-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-270-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-270-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-270-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-270-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-270-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-270-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-270-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-270-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-270-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:filedistribution?_return_fields=allow_uploads%2Ccurrent_usage%2Cglobal_status%2Cname&_max_results=25"
```

</div>
<div id="tabs-270-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-270-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:filedistribution?_return_fields=allow_uploads%2Ccurrent_usage%2Cglobal_status%2Cname&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-270-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-270-python-tab" data-language="python">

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
    "grid:filedistribution",
    params={"_return_fields": "allow_uploads,current_usage,global_status,name", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-270-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-270-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/grid:filedistribution?_return_fields=allow_uploads%2Ccurrent_usage%2Cglobal_status%2Cname&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-270-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-270-go-tab" data-language="go">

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

    object := newWAPIObject("grid:filedistribution", []string{"allow_uploads", "current_usage", "global_status", "name"}, nil)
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
<div id="tabs-270-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-270-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/grid:filedistribution", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "allow_uploads,current_usage,global_status,name"), ("_max_results", "25")])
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
<button id="tabs-271-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-271-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-271-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-271-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-271-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-271-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-271-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-271-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-271-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-271-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-271-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-271-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-271-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-271-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "allow_uploads": true,   "backup_storage": true }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-271-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-271-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "allow_uploads": true,   "backup_storage": true }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-271-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-271-python-tab" data-language="python">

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
  "allow_uploads": True,
  "backup_storage": True
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-271-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-271-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "allow_uploads": true,
  "backup_storage": true
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-271-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-271-go-tab" data-language="go">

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
  "allow_uploads": true,
  "backup_storage": true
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
<div id="tabs-271-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-271-rust-tab" data-language="rust">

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
  "allow_uploads": true,
  "backup_storage": true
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
    "_ref": "grid:filedistribution/<object-reference>",
    "allow_uploads": true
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
<tr class="row-even"><td><p>allow_uploads</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>backup_storage</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>current_usage</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_anonymous_ftp</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>global_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>storage_limit</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
