---
layout: "layouts/object.njk"
title: "discovery:deviceneighbor : Device Neighbor object."
objectName: "discovery:deviceneighbor"
objectTitle: "Device Neighbor object"
description: "The neighbor associated with the device discovered by Network Automation."
sourcePath: "objects/discovery.deviceneighbor.html"
permalink: "/reference/objects/discovery-deviceneighbor/index.html"
---

<span id="module-discovery:deviceneighbor"></span><span id="discovery-deviceneighbor-device-neighbor-object"></span>

<section id="note">
<h2>Note</h2>
<p>Only reference searches are supported for retrieving a single
discovery:deviceneighbor object. If no search parameters and references are
passed, the appliance returns an empty list.</p>
<p>NOTE: Currently, reference searches DO NOT return all the values
for the object’s fields. For example, ‘mac’ and ‘vlan_infos’ will not be
returned. These values can be retrieved by fetching the discovery:device
object and using nested return fields for the ‘neighbors’ field.</p>
</section>

## Object reference

<p>References to discovery:deviceneighbor are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of a Discovery Device Neighbor object reference has the
following components:</p>
<blockquote><ul>
<li><p>Name of the device neighbor</p></li>
<li><p>Name of the network view</p></li>
</ul>
</blockquote>
<p>Example: discovery:deviceneighbor/ZG5zLmJpbmRfY25h:deviceneighbor/myview</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/discovery:deviceneighbor` | Collection query. Returns matching objects; request body is not used. |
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
| [`address`](#field-address) | String. | Optional/conditional | Yes | No | No |
| [`address_ref`](#field-address-ref) | String.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | No | No |
| [`device`](#field-device) | String.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | No | Yes |
| [`interface`](#field-interface) | String.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | No | No |
| [`mac`](#field-mac) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`name`](#field-name) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`vlan_infos`](#field-vlan-infos) | A/An <a href="/reference/structs/#struct-discovery-vlaninfo">VLAN information</a> struct array. | Optional/conditional | Yes | No | No |

<section class="field-detail" aria-labelledby="field-address">
<span id="address"></span><span id="discovery-deviceneighbor-address"></span><span id="discovery:deviceneighbor.address"></span>

<h3 id="field-address"><code>address</code></h3>

<p>The <a href="/reference/glossary/#glossary-ipv4addr">IPv4 Address</a> or <a href="/reference/glossary/#glossary-ipv6addr">IPv6 Address</a> of the device
neighbor.</p>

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

<p>The address is part of the base object.</p>
<p>The address cannot be updated.</p>
<p>address cannot be written.</p></div>

#### address examples

<div class="field-examples" data-field-example="field-address">

Response field example:

```json
{
  "_ref": "discovery:deviceneighbor/<object-reference>",
  "address": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-address-ref">
<span id="address-ref"></span><span id="discovery-deviceneighbor-address-ref"></span><span id="discovery:deviceneighbor.address_ref"></span>

<h3 id="field-address-ref"><code>address_ref</code></h3>

<p>The ref to the management IP address of the device neighbor.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The address_ref is part of the base object.</p>
<p>The address_ref cannot be updated.</p>
<p>address_ref cannot be written.</p></div>

#### address_ref examples

<div class="field-examples" data-field-example="field-address-ref">

Response field example:

```json
{
  "_ref": "discovery:deviceneighbor/<object-reference>",
  "address_ref": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-device">
<span id="device"></span><span id="discovery-deviceneighbor-device"></span><span id="discovery:deviceneighbor.device"></span>

<h3 id="field-device"><code>device</code></h3>

<p>The ref to the device to which the device neighbor belongs.</p>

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

<p>The device cannot be updated.</p>
<p>device cannot be written.</p></div>

#### device examples

<div class="field-examples" data-field-example="field-device">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/discovery:deviceneighbor?device=%3Cdevice%3E
```

Response field example:

```json
{
  "_ref": "discovery:deviceneighbor/<object-reference>",
  "device": "<device>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-interface">
<span id="interface"></span><span id="discovery-deviceneighbor-interface"></span><span id="discovery:deviceneighbor.interface"></span>

<h3 id="field-interface"><code>interface</code></h3>

<p>The ref to the interface to which the device neighbor belongs.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The interface cannot be updated.</p>
<p>interface cannot be written.</p></div>

#### interface examples

<div class="field-examples" data-field-example="field-interface">

Response field example:

```json
{
  "_ref": "discovery:deviceneighbor/<object-reference>",
  "interface": "<interface>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-mac">
<span id="mac"></span><span id="discovery-deviceneighbor-mac"></span><span id="discovery:deviceneighbor.mac"></span>

<h3 id="field-mac"><code>mac</code></h3>

<p>The MAC address of the device neighbor.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The mac is part of the base object.</p>
<p>The mac cannot be updated.</p>
<p>mac cannot be written.</p></div>

#### mac examples

<div class="field-examples" data-field-example="field-mac">

Response field example:

```json
{
  "_ref": "discovery:deviceneighbor/<object-reference>",
  "mac": "<mac>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="discovery-deviceneighbor-name"></span><span id="discovery:deviceneighbor.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The name of the device neighbor.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The name is part of the base object.</p>
<p>The name cannot be updated.</p>
<p>name cannot be written.</p></div>

#### name examples

<div class="field-examples" data-field-example="field-name">

Response field example:

```json
{
  "_ref": "discovery:deviceneighbor/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vlan-infos">
<span id="vlan-infos"></span><span id="discovery-deviceneighbor-vlan-infos"></span><span id="discovery:deviceneighbor.vlan_infos"></span>

<h3 id="field-vlan-infos"><code>vlan_infos</code></h3>

<p>The list of VLAN information associated with the device neighbor.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-discovery-vlaninfo">VLAN information</a> struct array. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The vlan_infos cannot be updated.</p>
<p>vlan_infos cannot be written.</p></div>

#### vlan_infos examples

<div class="field-examples" data-field-example="field-vlan-infos">

Response field example:

```json
{
  "_ref": "discovery:deviceneighbor/<object-reference>",
  "vlan_infos": ["<vlan_infos>"]
}
```

</div>

</section>

## Examples

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-108-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-108-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-108-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-108-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-108-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-108-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-108-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-108-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-108-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-108-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-108-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-108-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-108-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-108-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/discovery:deviceneighbor?_return_fields=address%2Caddress_ref%2Cmac%2Cname&_max_results=25"
```

</div>
<div id="tabs-108-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-108-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/discovery:deviceneighbor?_return_fields=address%2Caddress_ref%2Cmac%2Cname&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-108-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-108-python-tab" data-language="python">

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
url = f"https://{host}/wapi/v2.13.7/discovery:deviceneighbor"
params = {"_return_fields": "address,address_ref,mac,name", "_max_results": 25}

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
<div id="tabs-108-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-108-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/discovery:deviceneighbor?_return_fields=address%2Caddress_ref%2Cmac%2Cname&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-108-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-108-go-tab" data-language="go">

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

    endpoint := url.URL{Scheme: "https", Host: host, Path: "/wapi/v2.13.7/discovery:deviceneighbor"}
    query := endpoint.Query()
    query.Set("_return_fields", "address,address_ref,mac,name")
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
<div id="tabs-108-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-108-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/discovery:deviceneighbor", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "address,address_ref,mac,name"), ("_max_results", "25")])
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
    "_ref": "discovery:deviceneighbor/<object-reference>",
    "address": "192.0.2.10"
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
<tr class="row-even"><td><p>address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>address_ref</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>device</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>interface</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>mac</p></td>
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
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>vlan_infos</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
