---
layout: "layouts/object.njk"
title: "restartservicestatus : Restart service status object."
objectName: "restartservicestatus"
objectTitle: "Restart service status object"
description: "This object represents the service status. Use the the requestrestartservicestatus function call in object grid or the requestrestartservicestatus function call in object member to refresh the status."
sourcePath: "objects/restartservicestatus.html"
permalink: "/reference/objects/restartservicestatus/index.html"
---

<span id="module-restartservicestatus"></span><span id="restartservicestatus-restart-service-status-object"></span>

## Object reference

<p>This object does not support references.</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/restartservicestatus` | Collection query. Returns matching objects; request body is not used. |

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
| [`dhcp_status`](#field-dhcp-status) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>CONFIG_ERROR</p></li> <li><p>DISABLED</p></li> <li><p>NO</p></li> <li><p>NO_PERMISSION</p></li> <li><p>NO_REQUEST</p></li> <li><p>OFFLINE</p></li> <li><p>REQUESTING</p></li> <li><p>RESTART_PENDING</p></li> <li><p>YES</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | No |
| [`dns_status`](#field-dns-status) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>CONFIG_ERROR</p></li> <li><p>DISABLED</p></li> <li><p>NO</p></li> <li><p>NO_PERMISSION</p></li> <li><p>NO_REQUEST</p></li> <li><p>OFFLINE</p></li> <li><p>REQUESTING</p></li> <li><p>RESTART_PENDING</p></li> <li><p>YES</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | No |
| [`member`](#field-member) | String. | Optional/conditional | Yes | No | Yes |
| [`reporting_status`](#field-reporting-status) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>CONFIG_ERROR</p></li> <li><p>DISABLED</p></li> <li><p>NO</p></li> <li><p>NO_PERMISSION</p></li> <li><p>NO_REQUEST</p></li> <li><p>OFFLINE</p></li> <li><p>REQUESTING</p></li> <li><p>RESTART_PENDING</p></li> <li><p>YES</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | No |

<section class="field-detail" aria-labelledby="field-dhcp-status">
<span id="dhcp-status"></span><span id="restartservicestatus-dhcp-status"></span><span id="restartservicestatus.dhcp_status"></span>

<h3 id="field-dhcp-status"><code>dhcp_status</code></h3>

<p>The status of the DHCP service.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>CONFIG_ERROR</p></li> <li><p>DISABLED</p></li> <li><p>NO</p></li> <li><p>NO_PERMISSION</p></li> <li><p>NO_REQUEST</p></li> <li><p>OFFLINE</p></li> <li><p>REQUESTING</p></li> <li><p>RESTART_PENDING</p></li> <li><p>YES</p></li> </ul> </dd> </dl> |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The dhcp_status is part of the base object.</p>
<p>The dhcp_status cannot be updated.</p>
<p>dhcp_status cannot be written.</p></div>

#### dhcp_status examples

<div class="field-examples" data-field-example="field-dhcp-status">

Response field example:

```json
{
  "_ref": "restartservicestatus/<object-reference>",
  "dhcp_status": "<dhcp_status>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-status">
<span id="dns-status"></span><span id="restartservicestatus-dns-status"></span><span id="restartservicestatus.dns_status"></span>

<h3 id="field-dns-status"><code>dns_status</code></h3>

<p>The status of the DNS service.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>CONFIG_ERROR</p></li> <li><p>DISABLED</p></li> <li><p>NO</p></li> <li><p>NO_PERMISSION</p></li> <li><p>NO_REQUEST</p></li> <li><p>OFFLINE</p></li> <li><p>REQUESTING</p></li> <li><p>RESTART_PENDING</p></li> <li><p>YES</p></li> </ul> </dd> </dl> |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The dns_status is part of the base object.</p>
<p>The dns_status cannot be updated.</p>
<p>dns_status cannot be written.</p></div>

#### dns_status examples

<div class="field-examples" data-field-example="field-dns-status">

Response field example:

```json
{
  "_ref": "restartservicestatus/<object-reference>",
  "dns_status": "<dns_status>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-member">
<span id="member"></span><span id="restartservicestatus-member"></span><span id="restartservicestatus.member"></span>

<h3 id="field-member"><code>member</code></h3>

<p>The name of this Grid member in
<a href="/reference/glossary/#glossary-fqdn">FQDN</a> format.</p>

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

<p>The member is part of the base object.</p>
<p>The member cannot be updated.</p>
<p>member cannot be written.</p></div>

#### member examples

<div class="field-examples" data-field-example="field-member">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/restartservicestatus?member=%3Cmember%3E
```

Response field example:

```json
{
  "_ref": "restartservicestatus/<object-reference>",
  "member": "<member>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-reporting-status">
<span id="reporting-status"></span><span id="restartservicestatus-reporting-status"></span><span id="restartservicestatus.reporting_status"></span>

<h3 id="field-reporting-status"><code>reporting_status</code></h3>

<p>The status of the reporting service.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>CONFIG_ERROR</p></li> <li><p>DISABLED</p></li> <li><p>NO</p></li> <li><p>NO_PERMISSION</p></li> <li><p>NO_REQUEST</p></li> <li><p>OFFLINE</p></li> <li><p>REQUESTING</p></li> <li><p>RESTART_PENDING</p></li> <li><p>YES</p></li> </ul> </dd> </dl> |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The reporting_status is part of the base object.</p>
<p>The reporting_status cannot be updated.</p>
<p>reporting_status cannot be written.</p></div>

#### reporting_status examples

<div class="field-examples" data-field-example="field-reporting-status">

Response field example:

```json
{
  "_ref": "restartservicestatus/<object-reference>",
  "reporting_status": "<reporting_status>"
}
```

</div>

</section>

## Examples

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-675-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-675-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-675-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-675-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-675-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-675-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-675-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-675-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-675-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-675-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-675-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-675-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-675-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-675-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/restartservicestatus?_return_fields=dhcp_status%2Cdns_status%2Cmember%2Creporting_status&_max_results=25"
```

</div>
<div id="tabs-675-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-675-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/restartservicestatus?_return_fields=dhcp_status%2Cdns_status%2Cmember%2Creporting_status&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-675-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-675-python-tab" data-language="python">

```python
import os
import requests

# Read connection settings from the environment so credentials are not stored
# in the script. WAPI_HOST should be the Grid Manager hostname or IP address.
host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

# Use the object collection endpoint for searches and request only fields the
# example needs. Replace the WAPI version in the path if your Grid requires it.
url = f"https://{host}/wapi/v2.13.7/restartservicestatus"
params = {"_return_fields": "dhcp_status,dns_status,member,reporting_status", "_max_results": 25}

response = requests.get(
    url,
    params=params,
    auth=(username, password),
    headers={"Accept": "application/json"},
    timeout=30,
)
# Raise an exception for HTTP errors before parsing the JSON response.
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-675-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-675-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/restartservicestatus?_return_fields=dhcp_status%2Cdns_status%2Cmember%2Creporting_status&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-675-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-675-go-tab" data-language="go">

```go
package main

import (
    "context"
    "encoding/json"
    "fmt"
    "net/http"
    "net/url"
    "os"
    "time"
)

func main() {
    host := os.Getenv("WAPI_HOST")
    username := os.Getenv("WAPI_USERNAME")
    password := os.Getenv("WAPI_PASSWORD")

    endpoint := url.URL{Scheme: "https", Host: host, Path: "/wapi/v2.13.7/restartservicestatus"}
    query := endpoint.Query()
    query.Set("_return_fields", "dhcp_status,dns_status,member,reporting_status")
    query.Set("_max_results", "25")
    endpoint.RawQuery = query.Encode()

    ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
    defer cancel()

    req, err := http.NewRequestWithContext(ctx, http.MethodGet, endpoint.String(), nil)
    if err != nil {
        panic(err)
    }
    req.SetBasicAuth(username, password)
    req.Header.Set("Accept", "application/json")

    resp, err := http.DefaultClient.Do(req)
    if err != nil {
        panic(err)
    }
    defer resp.Body.Close()
    if resp.StatusCode >= 300 {
        panic(fmt.Sprintf("WAPI request failed: %s", resp.Status))
    }

    var data any
    if err := json.NewDecoder(resp.Body).Decode(&data); err != nil {
        panic(err)
    }
    output, _ := json.MarshalIndent(data, "", "  ")
    fmt.Println(string(output))
}
```

</div>
<div id="tabs-675-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-675-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/restartservicestatus", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "dhcp_status,dns_status,member,reporting_status"), ("_max_results", "25")])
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
    "_ref": "restartservicestatus/<object-reference>",
    "dhcp_status": "<dhcp_status>"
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
<tr class="row-even"><td><p>dhcp_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>member</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>reporting_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
