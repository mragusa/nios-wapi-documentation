---
layout: "layouts/object.njk"
title: "deleted_objects : The Deleted Objects object."
objectName: "deleted_objects"
objectTitle: "The Deleted Objects object"
description: "The Deleted Objects object is used to display information about deleted objects. You can retrieve it from the appliance only as a part of DB Objects response."
sourcePath: "objects/deleted_objects.html"
permalink: "/reference/objects/deleted-objects/index.html"
---

<span id="module-deleted_objects"></span><span id="deleted-objects-the-deleted-objects-object"></span>

## Object reference

<p>This object does not support references.</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| None documented | Not applicable | The legacy reference does not document standard REST operations for this object. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Read (retrieve)</p></li>
<li><p>Modify (update)</p></li>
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
| [`object_type`](#field-object-type) | String. | Optional/conditional | Yes | No | No |

<section class="field-detail" aria-labelledby="field-object-type">
<span id="object-type"></span><span id="deleted-objects-object-type"></span><span id="deleted_objects.object_type"></span>

<h3 id="field-object-type"><code>object_type</code></h3>

<p>The object type of the deleted object. This is undefined if the object
is not supported.</p>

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

<p>The object_type is part of the base object.</p>
<p>The object_type cannot be updated.</p>
<p>object_type cannot be written.</p></div>

#### object_type examples

<div class="field-examples" data-field-example="field-object-type">

Response field example:

```json
{
  "_ref": "deleted_objects/<object-reference>",
  "object_type": "<object_type>"
}
```

</div>

</section>

## Examples

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-85-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-85-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-85-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-85-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-85-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-85-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-85-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-85-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-85-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-85-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-85-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-85-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-85-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-85-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   "https://${WAPI_HOST}/wapi/v2.13.7/db_objects?exclude_deleted=false&_return_fields=object_type%2Cobject%2Clast_sequence_id&_max_results=25"
```

</div>
<div id="tabs-85-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-85-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   "https://${WAPI_HOST}/wapi/v2.13.7/db_objects?exclude_deleted=false&_return_fields=object_type%2Cobject%2Clast_sequence_id&_max_results=25"
```

</div>
<div id="tabs-85-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-85-python-tab" data-language="python">

```python
import os
import requests

response = requests.get(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/db_objects",
    params={"exclude_deleted": "false", "_return_fields": "object_type,object,last_sequence_id", "_max_results": 25},
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    headers={"Accept": "application/json"},
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-85-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-85-powershell-tab" data-language="powershell">

```powershell
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/db_objects?exclude_deleted=false&_return_fields=object_type%2Cobject%2Clast_sequence_id&_max_results=25"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' }
```

</div>
<div id="tabs-85-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-85-go-tab" data-language="go">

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

    endpoint := url.URL{Scheme: "https", Host: host, Path: "/wapi/v2.13.7/db_objects"}
    query := endpoint.Query()
    query.Set("_return_fields", "object_type,object,last_sequence_id")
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
<div id="tabs-85-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-85-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/db_objects", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "object_type,object,last_sequence_id"), ("_max_results", "25")])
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

The legacy reference does not document standard CRUD responses for this object. Function-only objects return the object-specific function response documented in the Function Calls section. Objects that are returned only as nested data use the response format of the parent object that returns them.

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
<tr class="row-even"><td><p>object_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
