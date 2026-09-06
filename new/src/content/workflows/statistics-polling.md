---
layout: "layouts/page.njk"
title: "Statistics Polling"
description: "Poll DHCP, IPAM, and threat protection statistics safely."
section: "Guide"
---
Statistics workflows are read-only polling patterns. This documentation set includes `dhcp:statistics`, `ipam:statistics`, and `threatprotection:statistics`; use `member:dns` and `grid:dns` for DNS service configuration/health context when a dedicated DNS statistics object is not available.

## Goal

Poll documented statistics objects with bounded result sizes and stable return handling.

## Before you start

Statistics objects may be empty when the related service or feature is disabled. Keep polling intervals conservative to avoid unnecessary appliance load.

Required environment variables:

| Variable | Purpose |
| --- | --- |
| `WAPI_HOST` | Appliance host name or address. |
| `WAPI_USERNAME` | WAPI user name. |
| `WAPI_PASSWORD` | WAPI password. |

## Step 1: Poll dhcp:statistics

Use a small `_max_results` value and request only the fields required by the monitoring system.

## Step 2: Poll ipam:statistics

Read IPAM statistics on the same cadence as address-management reporting needs.

## Step 3: Poll threatprotection:statistics

Poll threat protection statistics only when the feature is enabled and monitored.

## Step 4: Add DNS Context When Needed

Use `grid:dns` and `member:dns` for DNS service state context if no dedicated `dns:statistics` object is present in the appliance schema.

## Complete example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-12-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-12-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-12-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-12-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-12-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-12-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-12-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-12-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-12-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-12-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-12-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-12-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-12-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-12-curl-tab" data-language="curl">

```bash
set -euo pipefail

: "$WAPI_HOST"
: "$WAPI_USERNAME"
: "$WAPI_PASSWORD"

base_url="https://$WAPI_HOST/wapi/v2.13.7"
for object in dhcp:statistics ipam:statistics threatprotection:statistics; do
  curl --fail-with-body --show-error --silent --get     --user "$WAPI_USERNAME:$WAPI_PASSWORD"     --header "Accept: application/json"     --data-urlencode "_max_results=10"     "$base_url/$object"
done
```

</div>
<div id="tabs-12-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-12-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

: "$WAPI_HOST"
: "$WAPI_USERNAME"
: "$WAPI_PASSWORD"

base_url="https://$WAPI_HOST/wapi/v2.13.7"
for object in dhcp:statistics ipam:statistics threatprotection:statistics; do
  printf 'Polling %s
' "$object"
  curl --fail-with-body --show-error --silent --get     --user "$WAPI_USERNAME:$WAPI_PASSWORD"     --header "Accept: application/json"     --data-urlencode "_max_results=10"     "$base_url/$object"
done
```

</div>
<div id="tabs-12-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-12-python-tab" data-language="python">

```python
import os
import requests

base_url = f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7"
session = requests.Session()
session.auth = (os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"])

for object_name in ["dhcp:statistics", "ipam:statistics", "threatprotection:statistics"]:
    response = session.get(f"{base_url}/{object_name}", params={"_max_results": 10}, timeout=30)
    response.raise_for_status()
    print(object_name, response.json())
```

</div>
<div id="tabs-12-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-12-powershell-tab" data-language="powershell">

```powershell
$HostName = $env:WAPI_HOST
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)
$BaseUri = "https://$HostName/wapi/v2.13.7"

foreach ($ObjectName in @('dhcp:statistics', 'ipam:statistics', 'threatprotection:statistics')) {
    Invoke-RestMethod -Method Get -Uri "$BaseUri/$ObjectName?_max_results=10" -Credential $Credential -Headers @{ Accept = 'application/json' }
}
```

</div>
<div id="tabs-12-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-12-go-tab" data-language="go">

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

    endpoint := url.URL{Scheme: "https", Host: host, Path: "/wapi/v2.13.7/dhcp:statistics"}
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
<div id="tabs-12-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-12-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/dhcp:statistics", host);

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

## Expected result

Each supported statistics object returns zero or more records. Empty arrays are valid when the feature has no data or is not enabled.

## Troubleshooting

If a statistics object returns an unsupported-object error, confirm the appliance WAPI schema and feature licensing. Prefer schema discovery before adding polling to production monitoring.

Related references: [dhcp:statistics](/reference/objects/dhcp-statistics/), [ipam:statistics](/reference/objects/ipam-statistics/), [threatprotection:statistics](/reference/objects/threatprotection-statistics/), [grid:dns](/reference/objects/grid-dns/), and [member:dns](/reference/objects/member-dns/).
