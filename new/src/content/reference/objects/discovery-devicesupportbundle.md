---
layout: "layouts/object.njk"
title: "discovery:devicesupportbundle : Device support bundle object."
objectName: "discovery:devicesupportbundle"
objectTitle: "Device support bundle object"
description: "Infoblox frequently provides support files for additional network devices that may not have previously been supported by discovery, and updates to support new operating system versions of existing devices."
sourcePath: "objects/discovery.devicesupportbundle.html"
permalink: "/reference/objects/discovery-devicesupportbundle/index.html"
---

<span id="module-discovery:devicesupportbundle"></span><span id="discovery-devicesupportbundle-device-support-bundle-object"></span>

## Object reference

<p>References to discovery:devicesupportbundle are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of a device support bundle object reference has the
following components:</p>
<blockquote><ul>
<li><p>The descriptive device name for the device support bundle</p></li>
</ul>
</blockquote>
<p>Example: discovery:devicesupportbundle/ZG5zLmJpbmRfY25h:switch</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/discovery:devicesupportbundle` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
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
| [`author`](#field-author) | String. | Optional/conditional | Yes | No | No |
| [`integrated_ind`](#field-integrated-ind) | Bool. | Optional/conditional | Yes | No | No |
| [`name`](#field-name) | String. | Optional/conditional | Yes | No | Yes |
| [`version`](#field-version) | String. | Optional/conditional | Yes | No | No |

<section class="field-detail" aria-labelledby="field-author">
<span id="author"></span><span id="discovery-devicesupportbundle-author"></span><span id="discovery:devicesupportbundle.author"></span>

<h3 id="field-author"><code>author</code></h3>

<p>The developer of the device support bundle.</p>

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

<p>The author is part of the base object.</p>
<p>The author cannot be updated.</p>
<p>author cannot be written.</p></div>

#### author examples

<div class="field-examples" data-field-example="field-author">

Response field example:

```json
{
  "_ref": "discovery:devicesupportbundle/<object-reference>",
  "author": "<author>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-integrated-ind">
<span id="integrated-ind"></span><span id="discovery-devicesupportbundle-integrated-ind"></span><span id="discovery:devicesupportbundle.integrated_ind"></span>

<h3 id="field-integrated-ind"><code>integrated_ind</code></h3>

<p>Determines whether the device support bundle is integrated or imported.
Note that integrated support bundles cannot be removed.</p>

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

<p>The integrated_ind is part of the base object.</p>
<p>The integrated_ind cannot be updated.</p>
<p>integrated_ind cannot be written.</p></div>

#### integrated_ind examples

<div class="field-examples" data-field-example="field-integrated-ind">

Response field example:

```json
{
  "_ref": "discovery:devicesupportbundle/<object-reference>",
  "integrated_ind": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="discovery-devicesupportbundle-name"></span><span id="discovery:devicesupportbundle.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The descriptive device name for the device support bundle.</p>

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
GET https://<host>/wapi/v2.13.7/discovery:devicesupportbundle?name=%3Cname%3E
```

Response field example:

```json
{
  "_ref": "discovery:devicesupportbundle/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-version">
<span id="version"></span><span id="discovery-devicesupportbundle-version"></span><span id="discovery:devicesupportbundle.version"></span>

<h3 id="field-version"><code>version</code></h3>

<p>The version of the currently active device support bundle.</p>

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

<p>The version is part of the base object.</p>
<p>The version cannot be updated.</p>
<p>version cannot be written.</p></div>

#### version examples

<div class="field-examples" data-field-example="field-version">

Response field example:

```json
{
  "_ref": "discovery:devicesupportbundle/<object-reference>",
  "version": "<version>"
}
```

</div>

</section>

## Examples

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-109-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-109-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-109-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-109-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-109-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-109-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-109-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-109-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-109-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-109-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-109-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-109-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-109-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-109-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/discovery:devicesupportbundle?_return_fields=author%2Cintegrated_ind%2Cname%2Cversion&_max_results=25"
```

</div>
<div id="tabs-109-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-109-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/discovery:devicesupportbundle?_return_fields=author%2Cintegrated_ind%2Cname%2Cversion&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-109-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-109-python-tab" data-language="python">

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
url = f"https://{host}/wapi/v2.13.7/discovery:devicesupportbundle"
params = {"_return_fields": "author,integrated_ind,name,version", "_max_results": 25}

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
<div id="tabs-109-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-109-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/discovery:devicesupportbundle?_return_fields=author%2Cintegrated_ind%2Cname%2Cversion&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-109-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-109-go-tab" data-language="go">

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

    endpoint := url.URL{Scheme: "https", Host: host, Path: "/wapi/v2.13.7/discovery:devicesupportbundle"}
    query := endpoint.Query()
    query.Set("_return_fields", "author,integrated_ind,name,version")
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
<div id="tabs-109-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-109-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/discovery:devicesupportbundle", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "author,integrated_ind,name,version"), ("_max_results", "25")])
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

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-110-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-110-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-110-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-110-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-110-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-110-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-110-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-110-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-110-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-110-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-110-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-110-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-110-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-110-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-110-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-110-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-110-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-110-python-tab" data-language="python">

```python
import os
import requests

# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
# Delete only references created or approved for your test workflow.
response = requests.delete(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/<object-reference>",
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    headers={"Accept": "application/json"},
    timeout=30,
)
response.raise_for_status()
print(response.text)
```

</div>
<div id="tabs-110-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-110-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-110-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-110-go-tab" data-language="go">

```go
package main

import (
    "context"
    "fmt"
    "net/http"
    "os"
    "time"
)

func main() {
    host := os.Getenv("WAPI_HOST")
    username := os.Getenv("WAPI_USERNAME")
    password := os.Getenv("WAPI_PASSWORD")

    ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
    defer cancel()

    req, err := http.NewRequestWithContext(ctx, http.MethodDelete, "https://"+host+"/wapi/v2.13.7/<object-reference>", nil)
    if err != nil {
        panic(err)
    }
    req.SetBasicAuth(username, password)

    resp, err := http.DefaultClient.Do(req)
    if err != nil {
        panic(err)
    }
    defer resp.Body.Close()
    if resp.StatusCode >= 300 {
        panic(fmt.Sprintf("WAPI request failed: %s", resp.Status))
    }
}
```

</div>
<div id="tabs-110-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-110-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/<object-reference>", host);

    Client::builder()
        .timeout(Duration::from_secs(30))
        .build()?
        .delete(url)
        .basic_auth(username, Some(password))
        .send()?
        .error_for_status()?;

    Ok(())
}
```

</div>
</div>



## Usage guidance

### Success response

Successful collection GET requests return matching objects. Successful create, update, and delete operations commonly return an object reference string unless return-field options request an object.

```json
[
  {
    "_ref": "discovery:devicesupportbundle/<object-reference>",
    "author": "<author>"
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
<tr class="row-even"><td><p>author</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>integrated_ind</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>version</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
