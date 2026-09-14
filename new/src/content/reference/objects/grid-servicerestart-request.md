---
layout: "layouts/object.njk"
title: "grid:servicerestart:request : Restart Request object."
objectName: "grid:servicerestart:request"
objectTitle: "Restart Request object"
description: "The Restart Request object provides information and statistics about the service restart routine for the Service Restart Group."
sourcePath: "objects/grid.servicerestart.request.html"
permalink: "/reference/objects/grid-servicerestart-request/index.html"
---

<span id="module-grid:servicerestart:request"></span><span id="grid-servicerestart-request-restart-request-object"></span>

## Object reference

<p>References to grid:servicerestart:request are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the name server request object reference has the
following components:</p>
<blockquote><ul>
<li><p>Name of the member to restart</p></li>
</ul>
</blockquote>
<p>Example: grid:servicerestart:request/ZG5zLmJpbmRfY25h:infoblox.com</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/grid:servicerestart:request` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.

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

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`error`](#field-error) | String. | Optional/conditional | Yes | No | No |
| [`forced`](#field-forced) | Bool. | Optional/conditional | Yes | No | No |
| [`group`](#field-group) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`last_updated_time`](#field-last-updated-time) | Timestamp. | Optional/conditional | Yes | No | No |
| [`member`](#field-member) | String. | Optional/conditional | Yes | No | Yes |
| [`needed`](#field-needed) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>CHECKING</p></li> <li><p>FAILURE</p></li> <li><p>NO</p></li> <li><p>UNKNOWN</p></li> <li><p>YES</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | No |
| [`order`](#field-order) | Integer. | Optional/conditional | Yes | No | No |
| [`result`](#field-result) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>FAILURE</p></li> <li><p>NORESTART</p></li> <li><p>SUCCESS</p></li> <li><p>TIMEOUT</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | No |
| [`service`](#field-service) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>DHCPV4</p></li> <li><p>DHCPV6</p></li> <li><p>DNS</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | No |
| [`state`](#field-state) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>FINISHED</p></li> <li><p>NEW</p></li> <li><p>PROCESSING</p></li> <li><p>QUEUED</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | No |

<section class="field-detail" aria-labelledby="field-error">
<span id="error"></span><span id="grid-servicerestart-request-error"></span><span id="grid:servicerestart:request.error"></span>

<h3 id="field-error"><code>error</code></h3>

<p>The error message if restart has failed.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The error is part of the base object.</p>
<p>The error cannot be updated.</p>
<p>error cannot be written.</p></div>

#### error examples

<div class="field-examples" data-field-example="field-error">

Response field example:

```json
{
  "_ref": "grid:servicerestart:request/<object-reference>",
  "error": "<error>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-forced">
<span id="forced"></span><span id="grid-servicerestart-request-forced"></span><span id="grid:servicerestart:request.forced"></span>

<h3 id="field-forced"><code>forced</code></h3>

<p>Indicates if this is a force restart.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The forced cannot be updated.</p>
<p>forced cannot be written.</p></div>

#### forced examples

<div class="field-examples" data-field-example="field-forced">

Response field example:

```json
{
  "_ref": "grid:servicerestart:request/<object-reference>",
  "forced": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-group">
<span id="group"></span><span id="grid-servicerestart-request-group"></span><span id="grid:servicerestart:request.group"></span>

<h3 id="field-group"><code>group</code></h3>

<p>The name of the Restart Group associated with the request.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The group is part of the base object.</p>
<p>The group cannot be updated.</p>
<p>group cannot be written.</p></div>

#### group examples

<div class="field-examples" data-field-example="field-group">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/grid:servicerestart:request?group=%3Cgroup%3E
```

Response field example:

```json
{
  "_ref": "grid:servicerestart:request/<object-reference>",
  "group": "<group>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-last-updated-time">
<span id="last-updated-time"></span><span id="grid-servicerestart-request-last-updated-time"></span><span id="grid:servicerestart:request.last_updated_time"></span>

<h3 id="field-last-updated-time"><code>last_updated_time</code></h3>

<p>The timestamp when the status of the request has changed.</p>

| Attribute | Value |
|---|---|
| Type | Timestamp. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The last_updated_time cannot be updated.</p>
<p>last_updated_time cannot be written.</p></div>

#### last_updated_time examples

<div class="field-examples" data-field-example="field-last-updated-time">

Response field example:

```json
{
  "_ref": "grid:servicerestart:request/<object-reference>",
  "last_updated_time": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-member">
<span id="member"></span><span id="grid-servicerestart-request-member"></span><span id="grid:servicerestart:request.member"></span>

<h3 id="field-member"><code>member</code></h3>

<p>The member to restart.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The member cannot be updated.</p>
<p>member cannot be written.</p></div>

#### member examples

<div class="field-examples" data-field-example="field-member">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/grid:servicerestart:request?member=%3Cmember%3E
```

Response field example:

```json
{
  "_ref": "grid:servicerestart:request/<object-reference>",
  "member": "<member>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-needed">
<span id="needed"></span><span id="grid-servicerestart-request-needed"></span><span id="grid:servicerestart:request.needed"></span>

<h3 id="field-needed"><code>needed</code></h3>

<p>Indicates if restart is needed.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>CHECKING</p></li> <li><p>FAILURE</p></li> <li><p>NO</p></li> <li><p>UNKNOWN</p></li> <li><p>YES</p></li> </ul> </dd> </dl> |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The needed cannot be updated.</p>
<p>needed cannot be written.</p></div>

#### needed examples

<div class="field-examples" data-field-example="field-needed">

Response field example:

```json
{
  "_ref": "grid:servicerestart:request/<object-reference>",
  "needed": "<needed>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-order">
<span id="order"></span><span id="grid-servicerestart-request-order"></span><span id="grid:servicerestart:request.order"></span>

<h3 id="field-order"><code>order</code></h3>

<p>The order to restart.</p>

| Attribute | Value |
|---|---|
| Type | Integer. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The order cannot be updated.</p>
<p>order cannot be written.</p></div>

#### order examples

<div class="field-examples" data-field-example="field-order">

Response field example:

```json
{
  "_ref": "grid:servicerestart:request/<object-reference>",
  "order": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-result">
<span id="result"></span><span id="grid-servicerestart-request-result"></span><span id="grid:servicerestart:request.result"></span>

<h3 id="field-result"><code>result</code></h3>

<p>The result of the restart operation.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>FAILURE</p></li> <li><p>NORESTART</p></li> <li><p>SUCCESS</p></li> <li><p>TIMEOUT</p></li> </ul> </dd> </dl> |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The result is part of the base object.</p>
<p>The result cannot be updated.</p>
<p>result cannot be written.</p></div>

#### result examples

<div class="field-examples" data-field-example="field-result">

Response field example:

```json
{
  "_ref": "grid:servicerestart:request/<object-reference>",
  "result": "<result>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-service">
<span id="service"></span><span id="grid-servicerestart-request-service"></span><span id="grid:servicerestart:request.service"></span>

<h3 id="field-service"><code>service</code></h3>

<p>The service to restart.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>DHCPV4</p></li> <li><p>DHCPV6</p></li> <li><p>DNS</p></li> </ul> </dd> </dl> |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The service cannot be updated.</p>
<p>service cannot be written.</p></div>

#### service examples

<div class="field-examples" data-field-example="field-service">

Response field example:

```json
{
  "_ref": "grid:servicerestart:request/<object-reference>",
  "service": "<service>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-state">
<span id="state"></span><span id="grid-servicerestart-request-state"></span><span id="grid:servicerestart:request.state"></span>

<h3 id="field-state"><code>state</code></h3>

<p>The state of the request.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>FINISHED</p></li> <li><p>NEW</p></li> <li><p>PROCESSING</p></li> <li><p>QUEUED</p></li> </ul> </dd> </dl> |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The state is part of the base object.</p>
<p>The state cannot be updated.</p>
<p>state cannot be written.</p></div>

#### state examples

<div class="field-examples" data-field-example="field-state">

Response field example:

```json
{
  "_ref": "grid:servicerestart:request/<object-reference>",
  "state": "<state>"
}
```

</div>

</section>

## Examples

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-284-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-284-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-284-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-284-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-284-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-284-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-284-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-284-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-284-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-284-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-284-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-284-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-284-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-284-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:servicerestart:request?_return_fields=error%2Cgroup%2Cresult%2Cstate&_max_results=25"
```

</div>
<div id="tabs-284-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-284-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:servicerestart:request?_return_fields=error%2Cgroup%2Cresult%2Cstate&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-284-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-284-python-tab" data-language="python">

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
    "grid:servicerestart:request",
    params={"_return_fields": "error,group,result,state", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-284-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-284-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/grid:servicerestart:request?_return_fields=error%2Cgroup%2Cresult%2Cstate&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-284-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-284-go-tab" data-language="go">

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

    object := newWAPIObject("grid:servicerestart:request", []string{"error", "group", "result", "state"}, nil)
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
<div id="tabs-284-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-284-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/grid:servicerestart:request", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "error,group,result,state"), ("_max_results", "25")])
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

### Create example

This object is documented as not supporting create operations in the current WAPI reference.

### Update example

This object is documented as not supporting update operations in the current WAPI reference.

### Delete example

This object is documented as not supporting delete operations in the current WAPI reference.



## Usage guidance

### Success response

Successful collection GET requests return matching objects. Successful create, update, and delete operations commonly return an object reference string unless return-field options request an object.

```json
[
  {
    "_ref": "grid:servicerestart:request/<object-reference>",
    "error": "<error>"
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
<tr class="row-even"><td><p>error</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>forced</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>group</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>last_updated_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>member</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>needed</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>order</p></td>
<td><p>Integer</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>result</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>service</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>state</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
