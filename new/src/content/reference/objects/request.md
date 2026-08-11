---
layout: "layouts/object.njk"
title: "request : WAPI handler object."
objectName: "request"
objectTitle: "WAPI handler object"
description: "This object allows the control of WAPI through a single entry point. The object supports only the POST method and does not support URI arguments."
sourcePath: "objects/request.html"
permalink: "/reference/objects/request/index.html"
---

<span id="module-request"></span><span id="request-wapi-handler-object"></span>

## Object reference

<p>This object does not support references.</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| POST | `https://<host>/wapi/v2.13.7/request` | Submit a request-object body. This object does not create a persistent object reference. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Delete</p></li>
<li><p>Read (retrieve)</p></li>
<li><p>Modify (update)</p></li>
<li><p>Function calls</p></li>
<li><p>Permissions</p></li>
<li><p>Global search (searches via <a href="#legacy-link">the search object</a>)</p></li>
<li><p>Scheduling</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

This object has no required create fields documented in the source reference, or creation is not supported.

## Fields

The legacy reference does not document object member fields for this object.

## Examples

### Read or search example

This object does not support standard read/search operations in the legacy reference.

### Create example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-674-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-674-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-674-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-674-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-674-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-674-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-674-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-674-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-674-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-674-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-674-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-674-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-674-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-674-curl-tab" data-language="curl">

```bash
# The request object batches one or more WAPI operations in one POST.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request POST   --data '[   {     "method": "GET",     "object": "grid",     "args": {       "_return_fields": "name"     }   } ]'   "https://${WAPI_HOST}/wapi/v2.13.7/request"
```

</div>
<div id="tabs-674-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-674-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# The request object body contains the operation list WAPI should execute.
payload='[   {     "method": "GET",     "object": "grid",     "args": {       "_return_fields": "name"     }   } ]'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request POST   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/request"
```

</div>
<div id="tabs-674-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-674-python-tab" data-language="python">

```python
import os
import requests

# The request object body contains the operation list WAPI should execute.
payload = [
    {
        "method": "GET",
        "object": "grid",
        "args": {"_return_fields": "name"},
    }
]

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/request",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    headers={"Accept": "application/json"},
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-674-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-674-powershell-tab" data-language="powershell">

```powershell
# The request object body contains the operation list WAPI should execute.
$Body = @'
[
  {
    "method": "GET",
    "object": "grid",
    "args": {
      "_return_fields": "name"
    }
  }
]
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/request"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-674-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-674-go-tab" data-language="go">

```go
package main

import (
    "bytes"
    "context"
    "encoding/json"
    "fmt"
    "net/http"
    "os"
    "time"
)

func main() {
    host := os.Getenv("WAPI_HOST")
    username := os.Getenv("WAPI_USERNAME")
    password := os.Getenv("WAPI_PASSWORD")
    payload := []byte(`[
  {
    "method": "GET",
    "object": "grid",
    "args": {
      "_return_fields": "name"
    }
  }
]`)

    ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
    defer cancel()

    req, err := http.NewRequestWithContext(ctx, http.MethodPost, "https://"+host+"/wapi/v2.13.7/request", bytes.NewReader(payload))
    if err != nil {
        panic(err)
    }
    req.SetBasicAuth(username, password)
    req.Header.Set("Accept", "application/json")
    req.Header.Set("Content-Type", "application/json")

    resp, err := http.DefaultClient.Do(req)
    if err != nil {
        panic(err)
    }
    defer resp.Body.Close()
    if resp.StatusCode >= 300 {
        panic(fmt.Sprintf("WAPI request failed: %s", resp.Status))
    }

    var data any
    if err := json.NewDecoder(resp.Body).Decode(&data); err == nil {
        output, _ := json.MarshalIndent(data, "", "  ")
        fmt.Println(string(output))
    }
}
```

</div>
<div id="tabs-674-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-674-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/request", host);
    let payload: Value = serde_json::from_str(r#"[
  {
    "method": "GET",
    "object": "grid",
    "args": {
      "_return_fields": "name"
    }
  }
]"#)?;

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .post(url)
        .basic_auth(username, Some(password))
        .header("Accept", "application/json")
        .json(&payload)
        .send()?
        .error_for_status()?;

    let body: Value = response.json().unwrap_or_else(|_| json!({}));
    println!("{}", serde_json::to_string_pretty(&body)?);
    Ok(())
}
```

</div>
</div>

### Update example

This object is documented as not supporting update operations in the current WAPI reference.

### Delete example

This object is documented as not supporting delete operations in the current WAPI reference.



## Usage guidance

### Success response

Successful request-object POST calls return the result for each requested operation. The request object itself does not return a persistent object reference.

```json
[
  {
    "method": "GET",
    "object": "request",
    "data": "<operation-result>"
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
