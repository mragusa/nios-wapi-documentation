---
layout: "layouts/object.njk"
title: "ipam:statistics : IPAM statistics object."
objectName: "ipam:statistics"
objectTitle: "IPAM statistics object"
description: "A synthetic object used to view the IPAM statistics of the network or network container in an Infoblox appliance"
sourcePath: "objects/ipam.statistics.html"
permalink: "/reference/objects/ipam-statistics/index.html"
---

<span id="module-ipam:statistics"></span><span id="ipam-statistics-ipam-statistics-object"></span>

## Object reference

<p>References to ipam:statistics are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the ipamstatistics object reference has the
following components:</p>
<blockquote><ul>
<li><p>The name of the network view associated with an ipamstatistics object.</p></li>
<li><p>IP address of the network.</p></li>
<li><p>CIDR of the network.</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>ipam:statistics/ZG5zLm5ldHdvcmskMTEuMC4wLjAvOC8xMQ:external1/11.0.0.0/8</p>
</dd>
</dl>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/ipam:statistics` | Collection query. Returns matching objects; request body is not used. |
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
| [`cidr`](#field-cidr) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`conflict_count`](#field-conflict-count) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`ms_ad_user_data`](#field-ms-ad-user-data) | A/An <a href="/reference/structs/#struct-msserver-aduser-data">Active Directory User Data</a> struct. | Optional/conditional | Yes | No | No |
| [`network`](#field-network) | String. | Optional/conditional | Yes | No | Yes |
| [`network_view`](#field-network-view) | String. | Optional/conditional | Yes | No | Yes |
| [`unmanaged_count`](#field-unmanaged-count) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`utilization`](#field-utilization) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`utilization_update`](#field-utilization-update) | Timestamp. | Optional/conditional | Yes | No | No |

<section class="field-detail" aria-labelledby="field-cidr">
<span id="cidr"></span><span id="ipam-statistics-cidr"></span><span id="ipam:statistics.cidr"></span>

<h3 id="field-cidr"><code>cidr</code></h3>

<p>The network CIDR.</p>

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

<p>The cidr is part of the base object.</p>
<p>The cidr cannot be updated.</p>
<p>cidr cannot be written.</p></div>

#### cidr examples

<div class="field-examples" data-field-example="field-cidr">

Response field example:

```json
{
  "_ref": "ipam:statistics/<object-reference>",
  "cidr": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-conflict-count">
<span id="conflict-count"></span><span id="ipam-statistics-conflict-count"></span><span id="ipam:statistics.conflict_count"></span>

<h3 id="field-conflict-count"><code>conflict_count</code></h3>

<p>The number of conflicts discovered via network discovery.
This attribute is only valid for a Network object.</p>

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

<p>The conflict_count cannot be updated.</p>
<p>conflict_count cannot be written.</p></div>

#### conflict_count examples

<div class="field-examples" data-field-example="field-conflict-count">

Response field example:

```json
{
  "_ref": "ipam:statistics/<object-reference>",
  "conflict_count": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-ad-user-data">
<span id="ms-ad-user-data"></span><span id="ipam-statistics-ms-ad-user-data"></span><span id="ipam:statistics.ms_ad_user_data"></span>

<h3 id="field-ms-ad-user-data"><code>ms_ad_user_data</code></h3>

<p>The Microsoft Active Directory user related information.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-msserver-aduser-data">Active Directory User Data</a> struct. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The ms_ad_user_data cannot be updated.</p>
<p>ms_ad_user_data cannot be written.</p></div>

#### ms_ad_user_data examples

<div class="field-examples" data-field-example="field-ms-ad-user-data">

Response field example:

```json
{
  "_ref": "ipam:statistics/<object-reference>",
  "ms_ad_user_data": {"value":"<ms_ad_user_data>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-network">
<span id="network"></span><span id="ipam-statistics-network"></span><span id="ipam:statistics.network"></span>

<h3 id="field-network"><code>network</code></h3>

<p>The network address.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The network is part of the base object.</p>
<p>The network cannot be updated.</p>
<p>network cannot be written.</p></div>

#### network examples

<div class="field-examples" data-field-example="field-network">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/ipam:statistics?network=%3Cnetwork%3E
```

Response field example:

```json
{
  "_ref": "ipam:statistics/<object-reference>",
  "network": "192.0.2.0/24"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-network-view">
<span id="network-view"></span><span id="ipam-statistics-network-view"></span><span id="ipam:statistics.network_view"></span>

<h3 id="field-network-view"><code>network_view</code></h3>

<p>The network view.</p>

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
GET https://<host>/wapi/v2.13.7/ipam:statistics?network_view=%3Cnetwork_view%3E
```

Response field example:

```json
{
  "_ref": "ipam:statistics/<object-reference>",
  "network_view": "<network_view>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-unmanaged-count">
<span id="unmanaged-count"></span><span id="ipam-statistics-unmanaged-count"></span><span id="ipam:statistics.unmanaged_count"></span>

<h3 id="field-unmanaged-count"><code>unmanaged_count</code></h3>

<p>The number of unmanaged IP addresses as discovered by network
discovery. This attribute is only valid for a Network object.</p>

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

<p>The unmanaged_count cannot be updated.</p>
<p>unmanaged_count cannot be written.</p></div>

#### unmanaged_count examples

<div class="field-examples" data-field-example="field-unmanaged-count">

Response field example:

```json
{
  "_ref": "ipam:statistics/<object-reference>",
  "unmanaged_count": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-utilization">
<span id="utilization"></span><span id="ipam-statistics-utilization"></span><span id="ipam:statistics.utilization"></span>

<h3 id="field-utilization"><code>utilization</code></h3>

<p>The network utilization in percentage.</p>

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

<p>The utilization cannot be updated.</p>
<p>utilization cannot be written.</p></div>

#### utilization examples

<div class="field-examples" data-field-example="field-utilization">

Response field example:

```json
{
  "_ref": "ipam:statistics/<object-reference>",
  "utilization": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-utilization-update">
<span id="utilization-update"></span><span id="ipam-statistics-utilization-update"></span><span id="ipam:statistics.utilization_update"></span>

<h3 id="field-utilization-update"><code>utilization_update</code></h3>

<p>The time that the utilization statistics were updated last. This
attribute is only valid for a Network object. For a Network
Container object, the return value is undefined.</p>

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

<p>The utilization_update cannot be updated.</p>
<p>utilization_update cannot be written.</p></div>

#### utilization_update examples

<div class="field-examples" data-field-example="field-utilization-update">

Response field example:

```json
{
  "_ref": "ipam:statistics/<object-reference>",
  "utilization_update": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

## Examples

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-309-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-309-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-309-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-309-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-309-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-309-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-309-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-309-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-309-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-309-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-309-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-309-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-309-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-309-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/ipam:statistics?_return_fields=cidr%2Cnetwork%2Cnetwork_view&_max_results=25"
```

</div>
<div id="tabs-309-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-309-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/ipam:statistics?_return_fields=cidr%2Cnetwork%2Cnetwork_view&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-309-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-309-python-tab" data-language="python">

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
url = f"https://{host}/wapi/v2.13.7/ipam:statistics"
params = {"_return_fields": "cidr,network,network_view", "_max_results": 25}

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
<div id="tabs-309-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-309-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/ipam:statistics?_return_fields=cidr%2Cnetwork%2Cnetwork_view&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-309-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-309-go-tab" data-language="go">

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

    endpoint := url.URL{Scheme: "https", Host: host, Path: "/wapi/v2.13.7/ipam:statistics"}
    query := endpoint.Query()
    query.Set("_return_fields", "cidr,network,network_view")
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
<div id="tabs-309-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-309-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/ipam:statistics", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "cidr,network,network_view"), ("_max_results", "25")])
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
    "_ref": "ipam:statistics/<object-reference>",
    "cidr": 10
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
<tr class="row-even"><td><p>cidr</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>conflict_count</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ms_ad_user_data</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>network</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>network_view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>unmanaged_count</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>utilization</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>utilization_update</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
