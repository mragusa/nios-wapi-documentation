---
layout: "layouts/object.njk"
title: "grid:cloudapi:cloudstatistics : Grid Cloud Statistics object."
objectName: "grid:cloudapi:cloudstatistics"
objectTitle: "Grid Cloud Statistics object"
description: "Represents the cloud statistics data."
sourcePath: "objects/grid.cloudapi.cloudstatistics.html"
permalink: "/reference/objects/grid-cloudapi-cloudstatistics/index.html"
---

<span id="module-grid:cloudapi:cloudstatistics"></span><span id="grid-cloudapi-cloudstatistics-grid-cloud-statistics-object"></span>

## Object reference

<p>References to grid:cloudapi:cloudstatistics are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of a Grid Cloud Statistics object reference has the following
components:</p>
<blockquote><ul>
<li><p>The “CloudStatistics” string</p></li>
</ul>
</blockquote>
<p>Example: grid:cloudapi:cloudstatistics/ZGldHdvcmtfdmlldyQxMTk:CloudStatistics</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/grid:cloudapi:cloudstatistics` | Collection query. Returns matching objects; request body is not used. |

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
<li><p>Read by object reference</p></li>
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
| [`allocated_available_ratio`](#field-allocated-available-ratio) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`allocated_ip_count`](#field-allocated-ip-count) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`available_ip_count`](#field-available-ip-count) | String. | Optional/conditional | Yes | No | No |
| [`fixed_ip_count`](#field-fixed-ip-count) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`floating_ip_count`](#field-floating-ip-count) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`tenant_count`](#field-tenant-count) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`tenant_ip_count`](#field-tenant-ip-count) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`tenant_vm_count`](#field-tenant-vm-count) | Unsigned integer. | Optional/conditional | Yes | No | No |

<section class="field-detail" aria-labelledby="field-allocated-available-ratio">
<span id="allocated-available-ratio"></span><span id="grid-cloudapi-cloudstatistics-allocated-available-ratio"></span><span id="grid:cloudapi:cloudstatistics.allocated_available_ratio"></span>

<h3 id="field-allocated-available-ratio"><code>allocated_available_ratio</code></h3>

<p>Ratio of allocated vs. available IPs</p>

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

<p>The allocated_available_ratio is part of the base object.</p>
<p>The allocated_available_ratio cannot be updated.</p>
<p>allocated_available_ratio cannot be written.</p></div>

#### allocated_available_ratio examples

<div class="field-examples" data-field-example="field-allocated-available-ratio">

Response field example:

```json
{
  "_ref": "grid:cloudapi:cloudstatistics/<object-reference>",
  "allocated_available_ratio": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-allocated-ip-count">
<span id="allocated-ip-count"></span><span id="grid-cloudapi-cloudstatistics-allocated-ip-count"></span><span id="grid:cloudapi:cloudstatistics.allocated_ip_count"></span>

<h3 id="field-allocated-ip-count"><code>allocated_ip_count</code></h3>

<p>Total number of IPs allocated by tenants.</p>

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

<p>The allocated_ip_count is part of the base object.</p>
<p>The allocated_ip_count cannot be updated.</p>
<p>allocated_ip_count cannot be written.</p></div>

#### allocated_ip_count examples

<div class="field-examples" data-field-example="field-allocated-ip-count">

Response field example:

```json
{
  "_ref": "grid:cloudapi:cloudstatistics/<object-reference>",
  "allocated_ip_count": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-available-ip-count">
<span id="available-ip-count"></span><span id="grid-cloudapi-cloudstatistics-available-ip-count"></span><span id="grid:cloudapi:cloudstatistics.available_ip_count"></span>

<h3 id="field-available-ip-count"><code>available_ip_count</code></h3>

<p>The total number of IP addresses available to tenants. Only IP
addresses in networks that are within a delegation scope are counted.</p>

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

<p>The available_ip_count is part of the base object.</p>
<p>The available_ip_count cannot be updated.</p>
<p>available_ip_count cannot be written.</p></div>

#### available_ip_count examples

<div class="field-examples" data-field-example="field-available-ip-count">

Response field example:

```json
{
  "_ref": "grid:cloudapi:cloudstatistics/<object-reference>",
  "available_ip_count": "<available_ip_count>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-fixed-ip-count">
<span id="fixed-ip-count"></span><span id="grid-cloudapi-cloudstatistics-fixed-ip-count"></span><span id="grid:cloudapi:cloudstatistics.fixed_ip_count"></span>

<h3 id="field-fixed-ip-count"><code>fixed_ip_count</code></h3>

<p>The total number of fixed IP addresses currently in use by all tenants
in the system.</p>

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

<p>The fixed_ip_count is part of the base object.</p>
<p>The fixed_ip_count cannot be updated.</p>
<p>fixed_ip_count cannot be written.</p></div>

#### fixed_ip_count examples

<div class="field-examples" data-field-example="field-fixed-ip-count">

Response field example:

```json
{
  "_ref": "grid:cloudapi:cloudstatistics/<object-reference>",
  "fixed_ip_count": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-floating-ip-count">
<span id="floating-ip-count"></span><span id="grid-cloudapi-cloudstatistics-floating-ip-count"></span><span id="grid:cloudapi:cloudstatistics.floating_ip_count"></span>

<h3 id="field-floating-ip-count"><code>floating_ip_count</code></h3>

<p>The total number of floating IP addresses currently in use by all
tenants in the system.</p>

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

<p>The floating_ip_count is part of the base object.</p>
<p>The floating_ip_count cannot be updated.</p>
<p>floating_ip_count cannot be written.</p></div>

#### floating_ip_count examples

<div class="field-examples" data-field-example="field-floating-ip-count">

Response field example:

```json
{
  "_ref": "grid:cloudapi:cloudstatistics/<object-reference>",
  "floating_ip_count": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-tenant-count">
<span id="tenant-count"></span><span id="grid-cloudapi-cloudstatistics-tenant-count"></span><span id="grid:cloudapi:cloudstatistics.tenant_count"></span>

<h3 id="field-tenant-count"><code>tenant_count</code></h3>

<p>Total number of tenant currently in the system.</p>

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

<p>The tenant_count is part of the base object.</p>
<p>The tenant_count cannot be updated.</p>
<p>tenant_count cannot be written.</p></div>

#### tenant_count examples

<div class="field-examples" data-field-example="field-tenant-count">

Response field example:

```json
{
  "_ref": "grid:cloudapi:cloudstatistics/<object-reference>",
  "tenant_count": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-tenant-ip-count">
<span id="tenant-ip-count"></span><span id="grid-cloudapi-cloudstatistics-tenant-ip-count"></span><span id="grid:cloudapi:cloudstatistics.tenant_ip_count"></span>

<h3 id="field-tenant-ip-count"><code>tenant_ip_count</code></h3>

<p>The total number of IP addresses currently in use by all tenants in
the system.</p>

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

<p>The tenant_ip_count is part of the base object.</p>
<p>The tenant_ip_count cannot be updated.</p>
<p>tenant_ip_count cannot be written.</p></div>

#### tenant_ip_count examples

<div class="field-examples" data-field-example="field-tenant-ip-count">

Response field example:

```json
{
  "_ref": "grid:cloudapi:cloudstatistics/<object-reference>",
  "tenant_ip_count": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-tenant-vm-count">
<span id="tenant-vm-count"></span><span id="grid-cloudapi-cloudstatistics-tenant-vm-count"></span><span id="grid:cloudapi:cloudstatistics.tenant_vm_count"></span>

<h3 id="field-tenant-vm-count"><code>tenant_vm_count</code></h3>

<p>The total number of VMs currently in use by all tenants in the system.</p>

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

<p>The tenant_vm_count is part of the base object.</p>
<p>The tenant_vm_count cannot be updated.</p>
<p>tenant_vm_count cannot be written.</p></div>

#### tenant_vm_count examples

<div class="field-examples" data-field-example="field-tenant-vm-count">

Response field example:

```json
{
  "_ref": "grid:cloudapi:cloudstatistics/<object-reference>",
  "tenant_vm_count": 10
}
```

</div>

</section>

## Examples


### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-257-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-257-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-257-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-257-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-257-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-257-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-257-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-257-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-257-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-257-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-257-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-257-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-257-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-257-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:cloudapi:cloudstatistics?_return_fields=allocated_available_ratio%2Callocated_ip_count%2Cavailable_ip_count%2Cfixed_ip_count&_max_results=25"
```

</div>
<div id="tabs-257-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-257-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:cloudapi:cloudstatistics?_return_fields=allocated_available_ratio%2Callocated_ip_count%2Cavailable_ip_count%2Cfixed_ip_count&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-257-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-257-python-tab" data-language="python">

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
    "grid:cloudapi:cloudstatistics",
    params={"_return_fields": "allocated_available_ratio,allocated_ip_count,available_ip_count,fixed_ip_count", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-257-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-257-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/grid:cloudapi:cloudstatistics?_return_fields=allocated_available_ratio%2Callocated_ip_count%2Cavailable_ip_count%2Cfixed_ip_count&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-257-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-257-go-tab" data-language="go">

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

    object := newWAPIObject("grid:cloudapi:cloudstatistics", []string{"allocated_available_ratio", "allocated_ip_count", "available_ip_count", "fixed_ip_count"}, nil)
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
<div id="tabs-257-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-257-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/grid:cloudapi:cloudstatistics", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "allocated_available_ratio,allocated_ip_count,available_ip_count,fixed_ip_count"), ("_max_results", "25")])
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
    "_ref": "grid:cloudapi:cloudstatistics/<object-reference>",
    "allocated_available_ratio": 10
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

The legacy reference does not support standard object-reference read, update, or delete operations for this object. Use the documented collection query, search-only, or request-body behavior instead.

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
<tr class="row-even"><td><p>allocated_available_ratio</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>allocated_ip_count</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>available_ip_count</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>fixed_ip_count</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>floating_ip_count</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>tenant_count</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>tenant_ip_count</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>tenant_vm_count</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
