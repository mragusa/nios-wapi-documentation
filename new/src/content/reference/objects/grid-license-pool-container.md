---
layout: "layouts/object.njk"
title: "grid:license_pool_container : Grid License Pool Container object."
objectName: "grid:license_pool_container"
objectTitle: "Grid License Pool Container object"
description: "This object represents the Grid license pool container."
sourcePath: "objects/grid.license_pool_container.html"
permalink: "/reference/objects/grid-license-pool-container/index.html"
---

<span id="module-grid:license_pool_container"></span><span id="grid-license-pool-container-grid-license-pool-container-object"></span>

## Object reference

<p>References to grid:license_pool_container are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of a Grid License Pool Container object reference has the
following components:</p>
<blockquote><ul>
<li><p>The “LicensePoolContainer” string</p></li>
</ul>
</blockquote>
<p>Example: grid:license_pool_container/b25lLmxpY2Vuc2VfcG9vbF:LicensePoolContainer</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/grid:license_pool_container` | Collection query. Returns matching objects; request body is not used. |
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
| [`last_entitlement_update`](#field-last-entitlement-update) | Timestamp. | Optional/conditional | Yes | No | No |
| [`lpc_uid`](#field-lpc-uid) | String. | Optional/conditional | Yes | No | No |

<section class="field-detail" aria-labelledby="field-last-entitlement-update">
<span id="last-entitlement-update"></span><span id="grid-license-pool-container-last-entitlement-update"></span><span id="grid:license_pool_container.last_entitlement_update"></span>

<h3 id="field-last-entitlement-update"><code>last_entitlement_update</code></h3>

<p>The timestamp when the last pool licenses were updated.</p>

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

<p>The last_entitlement_update cannot be updated.</p>
<p>last_entitlement_update cannot be written.</p></div>

#### last_entitlement_update examples

<div class="field-examples" data-field-example="field-last-entitlement-update">

Response field example:

```json
{
  "_ref": "grid:license_pool_container/<object-reference>",
  "last_entitlement_update": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-lpc-uid">
<span id="lpc-uid"></span><span id="grid-license-pool-container-lpc-uid"></span><span id="grid:license_pool_container.lpc_uid"></span>

<h3 id="field-lpc-uid"><code>lpc_uid</code></h3>

<p>The world-wide unique ID for the license pool container.</p>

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

<p>The lpc_uid cannot be updated.</p>
<p>lpc_uid cannot be written.</p></div>

#### lpc_uid examples

<div class="field-examples" data-field-example="field-lpc-uid">

Response field example:

```json
{
  "_ref": "grid:license_pool_container/<object-reference>",
  "lpc_uid": "<lpc_uid>"
}
```

</div>

</section>

<div class="callout info"><strong>Function calls:</strong> Call object functions with <code>POST</code> and the method-specific <code>_function</code> option. Supply documented input fields either as query arguments or in the request body, but not both. See the <a href="/getting-started/methods/#function-calls">function-call method guide</a> for the general request pattern; the function sections below remain the authoritative source for object-specific inputs, outputs, and restrictions.</div>

<section id="function-calls">
<h2>Function Calls</h2>
<section id="allocate-licenses">
<a id="grid-license-pool-container-allocate-licenses"></a><h3>allocate_licenses</h3>
<p>Use this function to allocate dynamic licenses to a node.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>hwid</strong> ( String. ). This parameter is mandatory.
The hardware ID of a physical node on which dynamic
licenses will be installed.</p>
<p><strong>license_pools</strong> ( A/An <a href="#legacy-link">grid:license_pool</a> object array. ). This parameter is mandatory.
The license pools from which you allocate dynamic licenses.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
</section>

## Examples


### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-274-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-274-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-274-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-274-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-274-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-274-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-274-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-274-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-274-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-274-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-274-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-274-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-274-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-274-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:license_pool_container?_return_fields=last_entitlement_update%2Clpc_uid&_max_results=25"
```

</div>
<div id="tabs-274-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-274-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:license_pool_container?_return_fields=last_entitlement_update%2Clpc_uid&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-274-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-274-python-tab" data-language="python">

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
    "grid:license_pool_container",
    params={"_return_fields": "last_entitlement_update,lpc_uid", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-274-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-274-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/grid:license_pool_container?_return_fields=last_entitlement_update%2Clpc_uid&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-274-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-274-go-tab" data-language="go">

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

    object := newWAPIObject("grid:license_pool_container", []string{"last_entitlement_update", "lpc_uid"}, nil)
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
<div id="tabs-274-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-274-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/grid:license_pool_container", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "last_entitlement_update,lpc_uid"), ("_max_results", "25")])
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
    "_ref": "grid:license_pool_container/<object-reference>",
    "last_entitlement_update": "2026-01-01T00:00:00Z"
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
<tr class="row-even"><td><p>last_entitlement_update</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>lpc_uid</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
