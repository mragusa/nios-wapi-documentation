---
layout: "layouts/object.njk"
title: "discovery:sdnnetwork : The SDN network object."
objectName: "discovery:sdnnetwork"
objectTitle: "The SDN network object"
description: "This object provides information about the SDN networks. They are the elements of address space hierarchy discovered on SDN/SDWAN controllers"
sourcePath: "objects/discovery.sdnnetwork.html"
permalink: "/reference/objects/discovery-sdnnetwork/index.html"
---

<span id="module-discovery:sdnnetwork"></span><span id="discovery-sdnnetwork-the-sdn-network-object"></span>

## Object reference

<p>References to discovery:sdnnetwork are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the discovery:sdnnetwork object reference has the
following components:</p>
<blockquote><ul>
<li><p>Name of the SDN network</p></li>
</ul>
</blockquote>
<p>Example: discovery:sdnnetwork/Li5zZG5fbmV0d29yayQyMTQzOQ:DeLab%2FLyoli</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/discovery:sdnnetwork` | Collection query. Returns matching objects; request body is not used. |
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
| [`first_seen`](#field-first-seen) | Timestamp. | Optional/conditional | Yes | No | No |
| [`name`](#field-name) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`network_view`](#field-network-view) | String. | Optional/conditional | Yes | No | Yes |
| [`source_sdn_config`](#field-source-sdn-config) | String. | Optional/conditional | Yes | No | Yes |

<section class="field-detail" aria-labelledby="field-first-seen">
<span id="first-seen"></span><span id="discovery-sdnnetwork-first-seen"></span><span id="discovery:sdnnetwork.first_seen"></span>

<h3 id="field-first-seen"><code>first_seen</code></h3>

<p>Timestamp when this SDN network was first discovered.</p>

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

<p>The first_seen cannot be updated.</p>
<p>first_seen cannot be written.</p></div>

#### first_seen examples

<div class="field-examples" data-field-example="field-first-seen">

Response field example:

```json
{
  "_ref": "discovery:sdnnetwork/<object-reference>",
  "first_seen": "<first_seen>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="discovery-sdnnetwork-name"></span><span id="discovery:sdnnetwork.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The name of the SDN network.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The name is part of the base object.</p>
<p>The name cannot be updated.</p>
<p>name cannot be written.</p></div>

#### name examples

<div class="field-examples" data-field-example="field-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/discovery:sdnnetwork?name=%3Cname%3E
```

Response field example:

```json
{
  "_ref": "discovery:sdnnetwork/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-network-view">
<span id="network-view"></span><span id="discovery-sdnnetwork-network-view"></span><span id="discovery:sdnnetwork.network_view"></span>

<h3 id="field-network-view"><code>network_view</code></h3>

<p>The name of the network view assigned to this SDN network.</p>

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

<p>The network_view is part of the base object.</p>
<p>The network_view cannot be updated.</p>
<p>network_view cannot be written.</p></div>

#### network_view examples

<div class="field-examples" data-field-example="field-network-view">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/discovery:sdnnetwork?network_view=%3Cnetwork_view%3E
```

Response field example:

```json
{
  "_ref": "discovery:sdnnetwork/<object-reference>",
  "network_view": "<network_view>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-source-sdn-config">
<span id="source-sdn-config"></span><span id="discovery-sdnnetwork-source-sdn-config"></span><span id="discovery:sdnnetwork.source_sdn_config"></span>

<h3 id="field-source-sdn-config"><code>source_sdn_config</code></h3>

<p>Name of SDN configuration this network belongs to.</p>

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

<p>The source_sdn_config is part of the base object.</p>
<p>The source_sdn_config cannot be updated.</p>
<p>source_sdn_config cannot be written.</p></div>

#### source_sdn_config examples

<div class="field-examples" data-field-example="field-source-sdn-config">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/discovery:sdnnetwork?source_sdn_config=%3Csource_sdn_config%3E
```

Response field example:

```json
{
  "_ref": "discovery:sdnnetwork/<object-reference>",
  "source_sdn_config": "<source_sdn_config>"
}
```

</div>

</section>

## Examples

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-117-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-117-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-117-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-117-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-117-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-117-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-117-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-117-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-117-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-117-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-117-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-117-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-117-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-117-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/discovery:sdnnetwork?_return_fields=name%2Cnetwork_view%2Csource_sdn_config&_max_results=25"
```

</div>
<div id="tabs-117-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-117-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/discovery:sdnnetwork?_return_fields=name%2Cnetwork_view%2Csource_sdn_config&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-117-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-117-python-tab" data-language="python">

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
url = f"https://{host}/wapi/v2.13.7/discovery:sdnnetwork"
params = {"_return_fields": "name,network_view,source_sdn_config", "_max_results": 25}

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
<div id="tabs-117-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-117-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/discovery:sdnnetwork?_return_fields=name%2Cnetwork_view%2Csource_sdn_config&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-117-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-117-go-tab" data-language="go">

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

    endpoint := url.URL{Scheme: "https", Host: host, Path: "/wapi/v2.13.7/discovery:sdnnetwork"}
    query := endpoint.Query()
    query.Set("_return_fields", "name,network_view,source_sdn_config")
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
<div id="tabs-117-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-117-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/discovery:sdnnetwork", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "name,network_view,source_sdn_config"), ("_max_results", "25")])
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
    "_ref": "discovery:sdnnetwork/<object-reference>",
    "first_seen": "<first_seen>"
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
<tr class="row-even"><td><p>first_seen</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>network_view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>source_sdn_config</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
