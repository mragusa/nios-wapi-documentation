---
layout: "layouts/page.njk"
title: "Pagination, Filtering, and Sorting"
description: "How to control large WAPI result sets."
section: "Guide"
---
Use search parameters and return-field controls to limit response size. For complete GET semantics, see [Methods](/getting-started/methods/#get).

| Option | Purpose |
|---|---|
| `_return_fields` | Return only specific fields. |
| `_return_fields+` | Return additional fields beyond the default set. |
| `_max_results` | Limit returned objects. Negative values request an error if exceeded. |
| `_paging=1` | Enable paged results. |
| `_return_as_object=1` | Return an object containing `result` and optional `next_page_id`. |
| `_page_id` | Fetch the next page using the previous `next_page_id`. |

Repeated `_return_fields` options are equivalent to one comma-separated list. Search conditions are combined with AND. Search modifiers are documented on [Methods](/getting-started/methods/#search-conditions).

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-2-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-2-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-2-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-2-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-2-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-2-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-2-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-2-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-2-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-2-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-2-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-2-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-2-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-2-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/record:a?_return_fields=_ref&_max_results=25"
```

</div>
<div id="tabs-2-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-2-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/record:a?_return_fields=_ref&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-2-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-2-python-tab" data-language="python">

```python
import os

from ibx_sdk.nios.gift import Gift

# Keep connection settings in the environment so credentials are not stored in
# the example. WAPI_HOST should be the Grid Manager hostname or IP address.
wapi = Gift(
    grid_mgr=os.environ["WAPI_HOST"],
    wapi_ver=os.environ.get("WAPI_VERSION", "2.13.7"),
    ssl_verify=os.environ.get("WAPI_CA_BUNDLE", True),
    timeout=30,
)
wapi.connect(username=os.environ["WAPI_USERNAME"], password=os.environ["WAPI_PASSWORD"])

# Query the object collection and request only fields used by this example.
response = wapi.get(
    "record:a",
    params={"_return_fields": "_ref", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-2-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-2-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/record:a?_return_fields=_ref&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-2-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-2-go-tab" data-language="go">

```go
package main

import (
    "encoding/json"
    "fmt"
    "os"
    "strings"

    ibclient "github.com/infobloxopen/infoblox-go-client/v2"
)

type wapiObject struct {
    objectType   string
    returnFields []string
    eaSearch     ibclient.EASearch
    payload      map[string]interface{}
}

func newWAPIObject(objectType string, returnFields []string, payload map[string]interface{}) *wapiObject {
    return &wapiObject{objectType: objectType, returnFields: returnFields, payload: payload}
}

func (obj *wapiObject) ObjectType() string { return obj.objectType }
func (obj *wapiObject) ReturnFields() []string { return obj.returnFields }
func (obj *wapiObject) EaSearch() ibclient.EASearch { return obj.eaSearch }
func (obj *wapiObject) SetReturnFields(fields []string) { obj.returnFields = fields }
func (obj *wapiObject) MarshalJSON() ([]byte, error) { return json.Marshal(obj.payload) }

func envDefault(name, fallback string) string {
    if value := strings.TrimSpace(os.Getenv(name)); value != "" {
        return value
    }
    return fallback
}

func newConnector() (*ibclient.Connector, error) {
    hostConfig := ibclient.HostConfig{
        Scheme:  envDefault("WAPI_SCHEME", "https"),
        Host:    os.Getenv("WAPI_HOST"),
        Version: envDefault("WAPI_VERSION", "2.13.7"),
        Port:    envDefault("WAPI_PORT", "443"),
    }
    authConfig := ibclient.AuthConfig{
        Username: os.Getenv("WAPI_USERNAME"),
        Password: os.Getenv("WAPI_PASSWORD"),
    }
    transportConfig := ibclient.NewTransportConfig(envDefault("WAPI_SSL_VERIFY", "true"), 30, 10)
    return ibclient.NewConnector(hostConfig, authConfig, transportConfig, &ibclient.WapiRequestBuilder{}, &ibclient.WapiHttpRequestor{})
}

func main() {
    conn, err := newConnector()
    if err != nil {
        panic(err)
    }
    defer conn.Logout()

    object := newWAPIObject("record:a", []string{"_ref"}, nil)
    query := ibclient.NewQueryParams(false, map[string]string{"_max_results": "25"})

    var result []map[string]interface{}
    err = conn.GetObject(object, "", query, &result)
    if err != nil {
        panic(err)
    }
    fmt.Printf("%+v\n", result)
}
```

</div>
<div id="tabs-2-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-2-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/record:a", host);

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
