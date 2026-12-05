---
layout: "layouts/object.njk"
title: "grid:maxminddbinfo : Topology DB Info object."
objectName: "grid:maxminddbinfo"
objectTitle: "Topology DB Info object"
description: "The information about Topology DB."
sourcePath: "objects/grid.maxminddbinfo.html"
permalink: "/reference/objects/grid-maxminddbinfo/index.html"
---

<span id="module-grid:maxminddbinfo"></span><span id="grid-maxminddbinfo-topology-db-info-object"></span>

## Object reference

<p>References to grid:maxminddbinfo are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of a Topology DB Info object reference has the following
components:</p>
<blockquote><ul>
<li><p>The ‘maxminddbinfo’ string</p></li>
<li><p>The topology type</p></li>
</ul>
</blockquote>
<p>Example: grid:maxminddbinfo/ZGldHdvcmtfdmlldyQxMTk:maxminddbinfo/GEOIP</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/grid:maxminddbinfo` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are omitted from this table.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Modify (update)</p></li>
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
| [`binary_major_version`](#field-binary-major-version) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`binary_minor_version`](#field-binary-minor-version) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`build_time`](#field-build-time) | Timestamp. | Optional/conditional | Yes | No | No |
| [`database_type`](#field-database-type) | String. | Optional/conditional | Yes | No | No |
| [`deployment_time`](#field-deployment-time) | Timestamp. | Optional/conditional | Yes | No | No |
| [`member`](#field-member) | String. | Optional/conditional | Yes | No | No |
| [`topology_type`](#field-topology-type) | String. Valid values are: EA GEOIP | Optional/conditional | Yes | No | Yes |

<section class="field-detail" aria-labelledby="field-binary-major-version">
<span id="binary-major-version"></span><span id="grid-maxminddbinfo-binary-major-version"></span><span id="grid:maxminddbinfo.binary_major_version"></span>

<h3 id="field-binary-major-version"><code>binary_major_version</code></h3>

<p>The major version of DB binary format.</p>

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

<p>The binary_major_version is part of the base object.</p>
<p>The binary_major_version cannot be updated.</p>
<p>binary_major_version cannot be written.</p></div>

#### binary_major_version examples

<div class="field-examples" data-field-example="field-binary-major-version">

Response field example:

```json
{
  "_ref": "grid:maxminddbinfo/<object-reference>",
  "binary_major_version": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-binary-minor-version">
<span id="binary-minor-version"></span><span id="grid-maxminddbinfo-binary-minor-version"></span><span id="grid:maxminddbinfo.binary_minor_version"></span>

<h3 id="field-binary-minor-version"><code>binary_minor_version</code></h3>

<p>The minor version of DB binary format.</p>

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

<p>The binary_minor_version is part of the base object.</p>
<p>The binary_minor_version cannot be updated.</p>
<p>binary_minor_version cannot be written.</p></div>

#### binary_minor_version examples

<div class="field-examples" data-field-example="field-binary-minor-version">

Response field example:

```json
{
  "_ref": "grid:maxminddbinfo/<object-reference>",
  "binary_minor_version": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-build-time">
<span id="build-time"></span><span id="grid-maxminddbinfo-build-time"></span><span id="grid:maxminddbinfo.build_time"></span>

<h3 id="field-build-time"><code>build_time</code></h3>

<p>The time at which the DB was built.</p>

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

<p>The build_time is part of the base object.</p>
<p>The build_time cannot be updated.</p>
<p>build_time cannot be written.</p></div>

#### build_time examples

<div class="field-examples" data-field-example="field-build-time">

Response field example:

```json
{
  "_ref": "grid:maxminddbinfo/<object-reference>",
  "build_time": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-database-type">
<span id="database-type"></span><span id="grid-maxminddbinfo-database-type"></span><span id="grid:maxminddbinfo.database_type"></span>

<h3 id="field-database-type"><code>database_type</code></h3>

<p>The structure of data records (“GeoLite2-Country”,
GeoLite2-City”, etc.).</p>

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

<p>The database_type is part of the base object.</p>
<p>The database_type cannot be updated.</p>
<p>database_type cannot be written.</p></div>

#### database_type examples

<div class="field-examples" data-field-example="field-database-type">

Response field example:

```json
{
  "_ref": "grid:maxminddbinfo/<object-reference>",
  "database_type": "<database_type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-deployment-time">
<span id="deployment-time"></span><span id="grid-maxminddbinfo-deployment-time"></span><span id="grid:maxminddbinfo.deployment_time"></span>

<h3 id="field-deployment-time"><code>deployment_time</code></h3>

<p>The time at which the current Topology DB was deployed.</p>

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

<p>The deployment_time is part of the base object.</p>
<p>The deployment_time cannot be updated.</p>
<p>deployment_time cannot be written.</p></div>

#### deployment_time examples

<div class="field-examples" data-field-example="field-deployment-time">

Response field example:

```json
{
  "_ref": "grid:maxminddbinfo/<object-reference>",
  "deployment_time": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-member">
<span id="member"></span><span id="grid-maxminddbinfo-member"></span><span id="grid:maxminddbinfo.member"></span>

<h3 id="field-member"><code>member</code></h3>

<p>The member for testing the connection.</p>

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

<p>The member is part of the base object.</p>
<p>The member cannot be updated.</p>
<p>member cannot be written.</p></div>

#### member examples

<div class="field-examples" data-field-example="field-member">

Response field example:

```json
{
  "_ref": "grid:maxminddbinfo/<object-reference>",
  "member": "<member>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-topology-type">
<span id="topology-type"></span><span id="grid-maxminddbinfo-topology-type"></span><span id="grid:maxminddbinfo.topology_type"></span>

<h3 id="field-topology-type"><code>topology_type</code></h3>

<p>The topology type.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: EA GEOIP |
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

<p>The topology_type is part of the base object.</p>
<p>The topology_type cannot be updated.</p>
<p>topology_type cannot be written.</p></div>

#### topology_type examples

<div class="field-examples" data-field-example="field-topology-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/grid:maxminddbinfo?topology_type=%3Ctopology_type%3E
```

Response field example:

```json
{
  "_ref": "grid:maxminddbinfo/<object-reference>",
  "topology_type": "<topology_type>"
}
```

</div>

</section>

## Examples


### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-275-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-275-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-275-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-275-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-275-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-275-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-275-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-275-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-275-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-275-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-275-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-275-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-275-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-275-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:maxminddbinfo?_return_fields=binary_major_version%2Cbinary_minor_version%2Cbuild_time%2Cdatabase_type&_max_results=25"
```

</div>
<div id="tabs-275-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-275-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:maxminddbinfo?_return_fields=binary_major_version%2Cbinary_minor_version%2Cbuild_time%2Cdatabase_type&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-275-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-275-python-tab" data-language="python">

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
    "grid:maxminddbinfo",
    params={"_return_fields": "binary_major_version,binary_minor_version,build_time,database_type", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-275-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-275-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/grid:maxminddbinfo?_return_fields=binary_major_version%2Cbinary_minor_version%2Cbuild_time%2Cdatabase_type&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-275-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-275-go-tab" data-language="go">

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

    object := newWAPIObject("grid:maxminddbinfo", []string{"binary_major_version", "binary_minor_version", "build_time", "database_type"}, nil)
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
<div id="tabs-275-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-275-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/grid:maxminddbinfo", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "binary_major_version,binary_minor_version,build_time,database_type"), ("_max_results", "25")])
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

This object is documented as not supporting update operations in the current WAPI reference.

### Delete example

This object is documented as not supporting delete operations in the current WAPI reference.



## Usage guidance

### Success response

Successful collection GET requests return matching objects.

```json
[
  {
    "_ref": "grid:maxminddbinfo/<object-reference>",
    "binary_major_version": 10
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
<tr class="row-even"><td><p>binary_major_version</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>binary_minor_version</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>build_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>database_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>deployment_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>member</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>topology_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
