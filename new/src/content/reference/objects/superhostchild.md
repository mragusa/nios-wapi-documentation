---
layout: "layouts/object.njk"
title: "superhostchild : Super Host Child object."
objectName: "superhostchild"
objectTitle: "Super Host Child object"
description: "The superhostchild object is a read-only synthetic object used to retrieve records assigned to superhost."
sourcePath: "objects/superhostchild.html"
permalink: "/reference/objects/superhostchild/index.html"
---

<span id="module-superhostchild"></span><span id="superhostchild-super-host-child-object"></span>

## Object reference

<p>References to superhostchild are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of an superhostchild object reference has the following
components:</p>
<blockquote><ul>
<li><p>The name of the record contained in the superhostchild object.</p></li>
</ul>
</blockquote>
<p>Example: superhostchild/Li5zdXBlcl9ob3N0fZGVmYXV:SUPERHOST1/arecord/1.1.1.1</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/superhostchild` | Collection query. Returns matching objects; request body is not used. |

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

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`associated_object`](#field-associated-object) | String.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | No | No |
| [`comment`](#field-comment) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`creation_timestamp`](#field-creation-timestamp) | Timestamp. | Optional/conditional | Yes | No | Yes |
| [`data`](#field-data) | String. | Optional/conditional | Yes | No | Yes |
| [`disabled`](#field-disabled) | Bool. | Optional/conditional | Yes | No | No |
| [`name`](#field-name) | String. | Optional/conditional | Yes | No | Yes |
| [`network_view`](#field-network-view) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`parent`](#field-parent) | String. | Optional/conditional | Yes | No | Yes |
| [`record_parent`](#field-record-parent) | String. | Optional/conditional | Yes | No | Yes |
| [`type`](#field-type) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>ARecord</p></li> <li><p>AaaaRecord</p></li> <li><p>FixedAddress</p></li> <li><p>HostRecord</p></li> <li><p>IPv6FixedAddress</p></li> <li><p>PtrRecord</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | Yes |
| [`view`](#field-view) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |

<section class="field-detail" aria-labelledby="field-associated-object">
<span id="associated-object"></span><span id="superhostchild-associated-object"></span><span id="superhostchild.associated_object"></span>

<h3 id="field-associated-object"><code>associated_object</code></h3>

<p>The record object, if supported by the WAPI. Otherwise, the value is
“None”.</p>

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

<p>The associated_object cannot be updated.</p>
<p>associated_object cannot be written.</p></div>

#### associated_object examples

<div class="field-examples" data-field-example="field-associated-object">

Response field example:

```json
{
  "_ref": "superhostchild/<object-reference>",
  "associated_object": "<associated_object>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="superhostchild-comment"></span><span id="superhostchild.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>The record comment.</p>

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

<p>The comment is part of the base object.</p>
<p>The comment cannot be updated.</p>
<p>comment cannot be written.</p></div>

#### comment examples

<div class="field-examples" data-field-example="field-comment">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/superhostchild?comment=%3Ccomment%3E
```

Response field example:

```json
{
  "_ref": "superhostchild/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-creation-timestamp">
<span id="creation-timestamp"></span><span id="superhostchild-creation-timestamp"></span><span id="superhostchild.creation_timestamp"></span>

<h3 id="field-creation-timestamp"><code>creation_timestamp</code></h3>

<p>Time at which DNS RR was created.</p>

| Attribute | Value |
|---|---|
| Type | Timestamp. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The creation_timestamp cannot be updated.</p>
<p>creation_timestamp cannot be written.</p></div>

#### creation_timestamp examples

<div class="field-examples" data-field-example="field-creation-timestamp">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/superhostchild?creation_timestamp=%3Ccreation_timestamp%3E
```

Response field example:

```json
{
  "_ref": "superhostchild/<object-reference>",
  "creation_timestamp": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-data">
<span id="data"></span><span id="superhostchild-data"></span><span id="superhostchild.data"></span>

<h3 id="field-data"><code>data</code></h3>

<p>Specific data of DNS/DHCP records.</p>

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
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The data is part of the base object.</p>
<p>The data cannot be updated.</p>
<p>data cannot be written.</p></div>

#### data examples

<div class="field-examples" data-field-example="field-data">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/superhostchild?data=%3Cdata%3E
```

Response field example:

```json
{
  "_ref": "superhostchild/<object-reference>",
  "data": "<data>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disabled">
<span id="disabled"></span><span id="superhostchild-disabled"></span><span id="superhostchild.disabled"></span>

<h3 id="field-disabled"><code>disabled</code></h3>

<p>True if the child DNS/DHCP object is disabled.</p>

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

<p>The disabled cannot be updated.</p>
<p>disabled cannot be written.</p></div>

#### disabled examples

<div class="field-examples" data-field-example="field-disabled">

Response field example:

```json
{
  "_ref": "superhostchild/<object-reference>",
  "disabled": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="superhostchild-name"></span><span id="superhostchild.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>Name of the associated DNS/DHCP object.</p>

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
GET https://<host>/wapi/v2.13.7/superhostchild?name=%3Cname%3E
```

Response field example:

```json
{
  "_ref": "superhostchild/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-network-view">
<span id="network-view"></span><span id="superhostchild-network-view"></span><span id="superhostchild.network_view"></span>

<h3 id="field-network-view"><code>network_view</code></h3>

<p>The name of the network view in which this network record resides.</p>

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

<p>The network_view is part of the base object.</p>
<p>The network_view cannot be updated.</p>
<p>network_view cannot be written.</p></div>

#### network_view examples

<div class="field-examples" data-field-example="field-network-view">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/superhostchild?network_view=%3Cnetwork_view%3E
```

Response field example:

```json
{
  "_ref": "superhostchild/<object-reference>",
  "network_view": "<network_view>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-parent">
<span id="parent"></span><span id="superhostchild-parent"></span><span id="superhostchild.parent"></span>

<h3 id="field-parent"><code>parent</code></h3>

<p>Name of the Super Host object in which record resides.</p>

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

<p>The parent is part of the base object.</p>
<p>The parent cannot be updated.</p>
<p>parent cannot be written.</p></div>

#### parent examples

<div class="field-examples" data-field-example="field-parent">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/superhostchild?parent=%3Cparent%3E
```

Response field example:

```json
{
  "_ref": "superhostchild/<object-reference>",
  "parent": "<parent>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-record-parent">
<span id="record-parent"></span><span id="superhostchild-record-parent"></span><span id="superhostchild.record_parent"></span>

<h3 id="field-record-parent"><code>record_parent</code></h3>

<p>Name of a parent zone/network.</p>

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
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The record_parent is part of the base object.</p>
<p>The record_parent cannot be updated.</p>
<p>record_parent cannot be written.</p></div>

#### record_parent examples

<div class="field-examples" data-field-example="field-record-parent">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/superhostchild?record_parent=%3Crecord_parent%3E
```

Response field example:

```json
{
  "_ref": "superhostchild/<object-reference>",
  "record_parent": "<record_parent>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-type">
<span id="type"></span><span id="superhostchild-type"></span><span id="superhostchild.type"></span>

<h3 id="field-type"><code>type</code></h3>

<p>The record type. When searching for an unspecified record type, the
search is performed for all records.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>ARecord</p></li> <li><p>AaaaRecord</p></li> <li><p>FixedAddress</p></li> <li><p>HostRecord</p></li> <li><p>IPv6FixedAddress</p></li> <li><p>PtrRecord</p></li> </ul> </dd> </dl> |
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

<p>The type is part of the base object.</p>
<p>The type cannot be updated.</p>
<p>type cannot be written.</p></div>

#### type examples

<div class="field-examples" data-field-example="field-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/superhostchild?type=%3Ctype%3E
```

Response field example:

```json
{
  "_ref": "superhostchild/<object-reference>",
  "type": "<type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-view">
<span id="view"></span><span id="superhostchild-view"></span><span id="superhostchild.view"></span>

<h3 id="field-view"><code>view</code></h3>

<p>Name of the DNS View in which the record resides.</p>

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

<p>The view is part of the base object.</p>
<p>The view cannot be updated.</p>
<p>view cannot be written.</p></div>

#### view examples

<div class="field-examples" data-field-example="field-view">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/superhostchild?view=%3Cview%3E
```

Response field example:

```json
{
  "_ref": "superhostchild/<object-reference>",
  "view": "<view>"
}
```

</div>

</section>

## Examples

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-748-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-748-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-748-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-748-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-748-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-748-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-748-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-748-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-748-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-748-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-748-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-748-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-748-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-748-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/superhostchild?_return_fields=comment%2Cdata%2Cname%2Cnetwork_view&_max_results=25"
```

</div>
<div id="tabs-748-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-748-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/superhostchild?_return_fields=comment%2Cdata%2Cname%2Cnetwork_view&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-748-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-748-python-tab" data-language="python">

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
url = f"https://{host}/wapi/v2.13.7/superhostchild"
params = {"_return_fields": "comment,data,name,network_view", "_max_results": 25}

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
<div id="tabs-748-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-748-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/superhostchild?_return_fields=comment%2Cdata%2Cname%2Cnetwork_view&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-748-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-748-go-tab" data-language="go">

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

    endpoint := url.URL{Scheme: "https", Host: host, Path: "/wapi/v2.13.7/superhostchild"}
    query := endpoint.Query()
    query.Set("_return_fields", "comment,data,name,network_view")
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
<div id="tabs-748-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-748-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/superhostchild", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "comment,data,name,network_view"), ("_max_results", "25")])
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
    "_ref": "superhostchild/<object-reference>",
    "associated_object": "<associated_object>"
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
<tr class="row-even"><td><p>associated_object</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>creation_timestamp</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>&lt; = &gt;</p></td>
</tr>
<tr class="row-odd"><td><p>data</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>disabled</p></td>
<td><p>Bool</p></td>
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
<tr class="row-odd"><td><p>parent</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>record_parent</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
