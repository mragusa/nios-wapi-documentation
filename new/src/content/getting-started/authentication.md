---
layout: "layouts/page.njk"
title: "Authentication"
description: "Authentication requirements and safe credential handling."
section: "Guide"
---
WAPI supports HTTP Basic authentication and certificate-based authentication. It supports the same underlying username/password authentication methods that NIOS supports. All WAPI users must have permissions that grant access to the API.

<div class="callout security"><strong>Security note:</strong> Store credentials in a password manager or runtime secret store. Use environment variables only for local examples and avoid committing shell history, logs, or generated output that contains credentials.</div>

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-1-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-1-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-1-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-1-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-1-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-1-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-1-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-1-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-1-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-1-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-1-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-1-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-1-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-1-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid?_return_fields=_ref&_max_results=25"
```

</div>
<div id="tabs-1-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-1-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/grid?_return_fields=_ref&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-1-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-1-python-tab" data-language="python">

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
url = f"https://{host}/wapi/v2.13.7/grid"
params = {"_return_fields": "_ref", "_max_results": 25}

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
<div id="tabs-1-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-1-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/grid?_return_fields=_ref&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-1-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-1-go-tab" data-language="go">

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

    endpoint := url.URL{Scheme: "https", Host: host, Path: "/wapi/v2.13.7/grid"}
    query := endpoint.Query()
    query.Set("_return_fields", "_ref")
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
<div id="tabs-1-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-1-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/grid", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "_ref"), ("_max_results", "25")])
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

## Logout

Clients can reuse an authenticated connection by sending the `ibapauth` cookie returned after initial authentication. If your client stores this cookie, invalidate it by sending a POST request to `/wapi/v2.13.7/logout`.
