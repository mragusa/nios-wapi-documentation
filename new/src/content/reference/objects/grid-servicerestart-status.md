---
layout: "layouts/object.njk"
title: "grid:servicerestart:status : Restart Status object."
objectName: "grid:servicerestart:status"
objectTitle: "Restart Status object"
description: "The Restart Status object provides information and statistics about service restart routine for the Grid or Service Restart Group."
sourcePath: "objects/grid.servicerestart.status.html"
permalink: "/reference/objects/grid-servicerestart-status/index.html"
---

<span id="module-grid:servicerestart:status"></span><span id="grid-servicerestart-status-restart-status-object"></span>

## Object reference

<p>References to grid:servicerestart:status are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the name server group status object reference has the
following components:</p>
<blockquote><ul>
<li><p>Name of the Grid or Service Restart Group</p></li>
</ul>
</blockquote>
<p>Example: grid:servicerestart:status/ZG5zLmJpbmRfY25h:restartgroup1</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/grid:servicerestart:status` | Collection query. Returns matching objects; request body is not used. |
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
<li><p>Permissions</p></li>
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
| [`failures`](#field-failures) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`finished`](#field-finished) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`grouped`](#field-grouped) | String. Valid values are: GRID GROUP | Optional/conditional | Yes | No | No |
| [`needed_restart`](#field-needed-restart) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`no_restart`](#field-no-restart) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`parent`](#field-parent) | String. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | No | Yes |
| [`pending`](#field-pending) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`pending_restart`](#field-pending-restart) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`processing`](#field-processing) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`restarting`](#field-restarting) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`success`](#field-success) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`timeouts`](#field-timeouts) | Unsigned integer. | Optional/conditional | Yes | No | No |

<section class="field-detail" aria-labelledby="field-failures">
<span id="failures"></span><span id="grid-servicerestart-status-failures"></span><span id="grid:servicerestart:status.failures"></span>

<h3 id="field-failures"><code>failures</code></h3>

<p>The number of failed requests.</p>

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

<p>The failures is part of the base object.</p>
<p>The failures cannot be updated.</p>
<p>failures cannot be written.</p></div>

#### failures examples

<div class="field-examples" data-field-example="field-failures">

Response field example:

```json
{
  "_ref": "grid:servicerestart:status/<object-reference>",
  "failures": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-finished">
<span id="finished"></span><span id="grid-servicerestart-status-finished"></span><span id="grid:servicerestart:status.finished"></span>

<h3 id="field-finished"><code>finished</code></h3>

<p>The number of finished requests.</p>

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

<p>The finished is part of the base object.</p>
<p>The finished cannot be updated.</p>
<p>finished cannot be written.</p></div>

#### finished examples

<div class="field-examples" data-field-example="field-finished">

Response field example:

```json
{
  "_ref": "grid:servicerestart:status/<object-reference>",
  "finished": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-grouped">
<span id="grouped"></span><span id="grid-servicerestart-status-grouped"></span><span id="grid:servicerestart:status.grouped"></span>

<h3 id="field-grouped"><code>grouped</code></h3>

<p>The type of grouping.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: GRID GROUP |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The grouped is part of the base object.</p>
<p>The grouped cannot be updated.</p>
<p>grouped cannot be written.</p></div>

#### grouped examples

<div class="field-examples" data-field-example="field-grouped">

Response field example:

```json
{
  "_ref": "grid:servicerestart:status/<object-reference>",
  "grouped": "<grouped>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-needed-restart">
<span id="needed-restart"></span><span id="grid-servicerestart-status-needed-restart"></span><span id="grid:servicerestart:status.needed_restart"></span>

<h3 id="field-needed-restart"><code>needed_restart</code></h3>

<p>The number of created yet unprocessed requests for restart.</p>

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

<p>The needed_restart is part of the base object.</p>
<p>The needed_restart cannot be updated.</p>
<p>needed_restart cannot be written.</p></div>

#### needed_restart examples

<div class="field-examples" data-field-example="field-needed-restart">

Response field example:

```json
{
  "_ref": "grid:servicerestart:status/<object-reference>",
  "needed_restart": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-no-restart">
<span id="no-restart"></span><span id="grid-servicerestart-status-no-restart"></span><span id="grid:servicerestart:status.no_restart"></span>

<h3 id="field-no-restart"><code>no_restart</code></h3>

<p>The number of requests that did not require a restart.</p>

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

<p>The no_restart is part of the base object.</p>
<p>The no_restart cannot be updated.</p>
<p>no_restart cannot be written.</p></div>

#### no_restart examples

<div class="field-examples" data-field-example="field-no-restart">

Response field example:

```json
{
  "_ref": "grid:servicerestart:status/<object-reference>",
  "no_restart": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-parent">
<span id="parent"></span><span id="grid-servicerestart-status-parent"></span><span id="grid:servicerestart:status.parent"></span>

<h3 id="field-parent"><code>parent</code></h3>

<p>A reference to the grid or grid:servicerestart:group object associated
with the request.</p>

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

<p>The parent is part of the base object.</p>
<p>The parent cannot be updated.</p>
<p>parent cannot be written.</p></div>

#### parent examples

<div class="field-examples" data-field-example="field-parent">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/grid:servicerestart:status?parent=%3Cparent%3E
```

Response field example:

```json
{
  "_ref": "grid:servicerestart:status/<object-reference>",
  "parent": "<parent>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-pending">
<span id="pending"></span><span id="grid-servicerestart-status-pending"></span><span id="grid:servicerestart:status.pending"></span>

<h3 id="field-pending"><code>pending</code></h3>

<p>The number of requests that are pending a restart.</p>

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

<p>The pending is part of the base object.</p>
<p>The pending cannot be updated.</p>
<p>pending cannot be written.</p></div>

#### pending examples

<div class="field-examples" data-field-example="field-pending">

Response field example:

```json
{
  "_ref": "grid:servicerestart:status/<object-reference>",
  "pending": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-pending-restart">
<span id="pending-restart"></span><span id="grid-servicerestart-status-pending-restart"></span><span id="grid:servicerestart:status.pending_restart"></span>

<h3 id="field-pending-restart"><code>pending_restart</code></h3>

<p>The number of forced or needed requests pending for restart.</p>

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

<p>The pending_restart is part of the base object.</p>
<p>The pending_restart cannot be updated.</p>
<p>pending_restart cannot be written.</p></div>

#### pending_restart examples

<div class="field-examples" data-field-example="field-pending-restart">

Response field example:

```json
{
  "_ref": "grid:servicerestart:status/<object-reference>",
  "pending_restart": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-processing">
<span id="processing"></span><span id="grid-servicerestart-status-processing"></span><span id="grid:servicerestart:status.processing"></span>

<h3 id="field-processing"><code>processing</code></h3>

<p>The number of not forced and not needed requests pending for restart.</p>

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

<p>The processing is part of the base object.</p>
<p>The processing cannot be updated.</p>
<p>processing cannot be written.</p></div>

#### processing examples

<div class="field-examples" data-field-example="field-processing">

Response field example:

```json
{
  "_ref": "grid:servicerestart:status/<object-reference>",
  "processing": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-restarting">
<span id="restarting"></span><span id="grid-servicerestart-status-restarting"></span><span id="grid:servicerestart:status.restarting"></span>

<h3 id="field-restarting"><code>restarting</code></h3>

<p>The number of service restarts for corresponding members.</p>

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

<p>The restarting is part of the base object.</p>
<p>The restarting cannot be updated.</p>
<p>restarting cannot be written.</p></div>

#### restarting examples

<div class="field-examples" data-field-example="field-restarting">

Response field example:

```json
{
  "_ref": "grid:servicerestart:status/<object-reference>",
  "restarting": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-success">
<span id="success"></span><span id="grid-servicerestart-status-success"></span><span id="grid:servicerestart:status.success"></span>

<h3 id="field-success"><code>success</code></h3>

<p>The number of requests associated with successful restarts.</p>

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

<p>The success is part of the base object.</p>
<p>The success cannot be updated.</p>
<p>success cannot be written.</p></div>

#### success examples

<div class="field-examples" data-field-example="field-success">

Response field example:

```json
{
  "_ref": "grid:servicerestart:status/<object-reference>",
  "success": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-timeouts">
<span id="timeouts"></span><span id="grid-servicerestart-status-timeouts"></span><span id="grid:servicerestart:status.timeouts"></span>

<h3 id="field-timeouts"><code>timeouts</code></h3>

<p>The number of timeout requests.</p>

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

<p>The timeouts is part of the base object.</p>
<p>The timeouts cannot be updated.</p>
<p>timeouts cannot be written.</p></div>

#### timeouts examples

<div class="field-examples" data-field-example="field-timeouts">

Response field example:

```json
{
  "_ref": "grid:servicerestart:status/<object-reference>",
  "timeouts": 10
}
```

</div>

</section>

## Examples


### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-285-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-285-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-285-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-285-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-285-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-285-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-285-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-285-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-285-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-285-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-285-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-285-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-285-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-285-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:servicerestart:status?_return_fields=failures%2Cfinished%2Cgrouped%2Cneeded_restart&_max_results=25"
```

</div>
<div id="tabs-285-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-285-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:servicerestart:status?_return_fields=failures%2Cfinished%2Cgrouped%2Cneeded_restart&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-285-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-285-python-tab" data-language="python">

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
    "grid:servicerestart:status",
    params={"_return_fields": "failures,finished,grouped,needed_restart", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-285-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-285-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/grid:servicerestart:status?_return_fields=failures%2Cfinished%2Cgrouped%2Cneeded_restart&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-285-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-285-go-tab" data-language="go">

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

    object := newWAPIObject("grid:servicerestart:status", []string{"failures", "finished", "grouped", "needed_restart"}, nil)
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
<div id="tabs-285-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-285-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/grid:servicerestart:status", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "failures,finished,grouped,needed_restart"), ("_max_results", "25")])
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
    "_ref": "grid:servicerestart:status/<object-reference>",
    "failures": 10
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
<tr class="row-even"><td><p>failures</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>finished</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>grouped</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>needed_restart</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>no_restart</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>parent</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>pending</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>pending_restart</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>processing</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>restarting</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>success</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>timeouts</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
