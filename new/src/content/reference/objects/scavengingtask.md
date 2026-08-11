---
layout: "layouts/object.njk"
title: "scavengingtask : DNS scavenging task object."
objectName: "scavengingtask"
objectTitle: "DNS scavenging task object"
description: "The DNS scavenging task object provides information on scavenging process state."
sourcePath: "objects/scavengingtask.html"
permalink: "/reference/objects/scavengingtask/index.html"
---

<span id="module-scavengingtask"></span><span id="scavengingtask-dns-scavenging-task-object"></span>

## Object reference

<p>References to scavengingtask are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of a DNS scavenging task object reference has the
following components:</p>
<blockquote><ul>
<li><p>Task identifier</p></li>
</ul>
</blockquote>
<p>Example: scavengingtask/ZG5zLm5ldHdvcmtfdmlldyQxMTk:1</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/scavengingtask` | Collection query. Returns matching objects; request body is not used. |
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
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

This object has no required create fields documented in the source reference, or creation is not supported.

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`action`](#field-action) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>ANALYZE</p></li> <li><p>ANALYZE_RECLAIM</p></li> <li><p>RECLAIM</p></li> <li><p>RESET</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | Yes |
| [`associated_object`](#field-associated-object) | String.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | No | Yes |
| [`end_time`](#field-end-time) | Timestamp. | Optional/conditional | Yes | No | No |
| [`processed_records`](#field-processed-records) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`reclaimable_records`](#field-reclaimable-records) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`reclaimed_records`](#field-reclaimed-records) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`start_time`](#field-start-time) | Timestamp. | Optional/conditional | Yes | No | No |
| [`status`](#field-status) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>COMPLETED</p></li> <li><p>CREATED</p></li> <li><p>ERROR</p></li> <li><p>RUNNING</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | Yes |

<section class="field-detail" aria-labelledby="field-action">
<span id="action"></span><span id="scavengingtask-action"></span><span id="scavengingtask.action"></span>

<h3 id="field-action"><code>action</code></h3>

<p>The scavenging action.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>ANALYZE</p></li> <li><p>ANALYZE_RECLAIM</p></li> <li><p>RECLAIM</p></li> <li><p>RESET</p></li> </ul> </dd> </dl> |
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

<p>The action is part of the base object.</p>
<p>The action cannot be updated.</p>
<p>action cannot be written.</p></div>

#### action examples

<div class="field-examples" data-field-example="field-action">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/scavengingtask?action=%3Caction%3E
```

Response field example:

```json
{
  "_ref": "scavengingtask/<object-reference>",
  "action": "<action>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-associated-object">
<span id="associated-object"></span><span id="scavengingtask-associated-object"></span><span id="scavengingtask.associated_object"></span>

<h3 id="field-associated-object"><code>associated_object</code></h3>

<p>The reference to the object associated with the scavenging task.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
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

<p>The associated_object is part of the base object.</p>
<p>The associated_object cannot be updated.</p>
<p>associated_object cannot be written.</p></div>

#### associated_object examples

<div class="field-examples" data-field-example="field-associated-object">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/scavengingtask?associated_object=%3Cassociated_object%3E
```

Response field example:

```json
{
  "_ref": "scavengingtask/<object-reference>",
  "associated_object": "<associated_object>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-end-time">
<span id="end-time"></span><span id="scavengingtask-end-time"></span><span id="scavengingtask.end_time"></span>

<h3 id="field-end-time"><code>end_time</code></h3>

<p>The scavenging process end time.</p>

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

<p>The end_time cannot be updated.</p>
<p>end_time cannot be written.</p></div>

#### end_time examples

<div class="field-examples" data-field-example="field-end-time">

Response field example:

```json
{
  "_ref": "scavengingtask/<object-reference>",
  "end_time": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-processed-records">
<span id="processed-records"></span><span id="scavengingtask-processed-records"></span><span id="scavengingtask.processed_records"></span>

<h3 id="field-processed-records"><code>processed_records</code></h3>

<p>The number of processed during scavenging
resource records.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The processed_records cannot be updated.</p>
<p>processed_records cannot be written.</p></div>

#### processed_records examples

<div class="field-examples" data-field-example="field-processed-records">

Response field example:

```json
{
  "_ref": "scavengingtask/<object-reference>",
  "processed_records": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-reclaimable-records">
<span id="reclaimable-records"></span><span id="scavengingtask-reclaimable-records"></span><span id="scavengingtask.reclaimable_records"></span>

<h3 id="field-reclaimable-records"><code>reclaimable_records</code></h3>

<p>The number of resource records that are allowed to be
reclaimed during the scavenging process.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The reclaimable_records cannot be updated.</p>
<p>reclaimable_records cannot be written.</p></div>

#### reclaimable_records examples

<div class="field-examples" data-field-example="field-reclaimable-records">

Response field example:

```json
{
  "_ref": "scavengingtask/<object-reference>",
  "reclaimable_records": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-reclaimed-records">
<span id="reclaimed-records"></span><span id="scavengingtask-reclaimed-records"></span><span id="scavengingtask.reclaimed_records"></span>

<h3 id="field-reclaimed-records"><code>reclaimed_records</code></h3>

<p>The number of reclaimed during the scavenging process
resource records.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The reclaimed_records cannot be updated.</p>
<p>reclaimed_records cannot be written.</p></div>

#### reclaimed_records examples

<div class="field-examples" data-field-example="field-reclaimed-records">

Response field example:

```json
{
  "_ref": "scavengingtask/<object-reference>",
  "reclaimed_records": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-start-time">
<span id="start-time"></span><span id="scavengingtask-start-time"></span><span id="scavengingtask.start_time"></span>

<h3 id="field-start-time"><code>start_time</code></h3>

<p>The scavenging process start time.</p>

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

<p>The start_time cannot be updated.</p>
<p>start_time cannot be written.</p></div>

#### start_time examples

<div class="field-examples" data-field-example="field-start-time">

Response field example:

```json
{
  "_ref": "scavengingtask/<object-reference>",
  "start_time": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-status">
<span id="status"></span><span id="scavengingtask-status"></span><span id="scavengingtask.status"></span>

<h3 id="field-status"><code>status</code></h3>

<p>The scavenging process status. This is a read-only attribute.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>COMPLETED</p></li> <li><p>CREATED</p></li> <li><p>ERROR</p></li> <li><p>RUNNING</p></li> </ul> </dd> </dl> |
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

<p>The status is part of the base object.</p>
<p>The status cannot be updated.</p>
<p>status cannot be written.</p></div>

#### status examples

<div class="field-examples" data-field-example="field-status">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/scavengingtask?status=%3Cstatus%3E
```

Response field example:

```json
{
  "_ref": "scavengingtask/<object-reference>",
  "status": "<status>"
}
```

</div>

</section>

## Examples

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-694-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-694-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-694-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-694-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-694-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-694-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-694-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-694-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-694-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-694-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-694-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-694-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-694-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-694-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/scavengingtask?_return_fields=action%2Cassociated_object%2Cstatus&_max_results=25"
```

</div>
<div id="tabs-694-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-694-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/scavengingtask?_return_fields=action%2Cassociated_object%2Cstatus&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-694-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-694-python-tab" data-language="python">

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
url = f"https://{host}/wapi/v2.13.7/scavengingtask"
params = {"_return_fields": "action,associated_object,status", "_max_results": 25}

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
<div id="tabs-694-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-694-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/scavengingtask?_return_fields=action%2Cassociated_object%2Cstatus&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-694-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-694-go-tab" data-language="go">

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

    endpoint := url.URL{Scheme: "https", Host: host, Path: "/wapi/v2.13.7/scavengingtask"}
    query := endpoint.Query()
    query.Set("_return_fields", "action,associated_object,status")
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
<div id="tabs-694-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-694-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/scavengingtask", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "action,associated_object,status"), ("_max_results", "25")])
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
    "_ref": "scavengingtask/<object-reference>",
    "action": "<action>"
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
<tr class="row-even"><td><p>action</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>associated_object</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>end_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>processed_records</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>reclaimable_records</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>reclaimed_records</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>start_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
