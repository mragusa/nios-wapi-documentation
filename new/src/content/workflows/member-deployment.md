---
layout: "layouts/page.njk"
title: "Member Deployment"
description: "Stage member deployment data and poll service restart status."
section: "Guide"
---
Member deployment workflows combine `member` object configuration, optional staged file data, and restart-status polling. Treat member creation and service restart calls as service-impacting operations.

## Goal

Review existing members, understand the staged member-create payload shape, request restart service status, and poll `restartservicestatus` safely.

## Before you start

Run read-only checks first. Do not call `restartservices` or create a member unless the maintenance window, target member values, and rollback plan are approved.

Required environment variables:

| Variable | Purpose |
| --- | --- |
| `WAPI_HOST` | Appliance host name or address. |
| `WAPI_USERNAME` | WAPI user name. |
| `WAPI_PASSWORD` | WAPI password. |
| `WAPI_MEMBER_HOST_NAME` | Optional member name when preparing a create payload. |
| `WAPI_MEMBER_MGMT_IP` | Optional member management address for approved deployment tests. |

## Step 1: Inventory Existing Members

Search `member` for `_ref`, `host_name`, address type, and service status before making changes.

## Step 2: Prepare Deployment Data

A deployment payload commonly includes `host_name`, `config_addr_type`, `vip_setting`, `ipv6_setting`, and `pre_provisioning`. Use `fileop` upload helpers when the workflow requires staged member data through `setmemberdata`.

## Step 3: Request Restart Status

Call `grid?_function=requestrestartservicestatus` or `member?_function=requestrestartservicestatus` to refresh restart requirements without restarting services.

## Step 4: Poll restartservicestatus

Poll `restartservicestatus` until the affected services show the expected state. Execute `restartservices` only in a controlled maintenance window.

## Complete example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-8-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-8-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-8-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-8-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-8-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-8-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-8-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-8-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-8-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-8-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-8-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-8-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-8-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-8-curl-tab" data-language="curl">

```bash
set -euo pipefail

: "$WAPI_HOST"
: "$WAPI_USERNAME"
: "$WAPI_PASSWORD"

base_url="https://$WAPI_HOST/wapi/v2.13.7"
curl --fail-with-body --show-error --silent --get   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --header "Accept: application/json"   --data-urlencode "_return_fields=_ref,host_name,config_addr_type,service_status"   --data-urlencode "_max_results=10"   "$base_url/member"

curl --fail-with-body --show-error --silent   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --header "Content-Type: application/json"   --request POST   --data '{"service":"ALL"}'   "$base_url/grid?_function=requestrestartservicestatus"

curl --fail-with-body --show-error --silent --get   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --data-urlencode "_return_fields=_ref,member,service,status"   "$base_url/restartservicestatus"
```

</div>
<div id="tabs-8-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-8-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

: "$WAPI_HOST"
: "$WAPI_USERNAME"
: "$WAPI_PASSWORD"

base_url="https://$WAPI_HOST/wapi/v2.13.7"
curl --fail-with-body --show-error --silent --get   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --header "Accept: application/json"   --data-urlencode "_return_fields=_ref,host_name,service_status"   --data-urlencode "_max_results=10"   "$base_url/member"

curl --fail-with-body --show-error --silent   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --header "Content-Type: application/json"   --request POST   --data '{"service":"ALL"}'   "$base_url/grid?_function=requestrestartservicestatus"

curl --fail-with-body --show-error --silent --get   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --data-urlencode "_return_fields=_ref,member,service,status"   "$base_url/restartservicestatus"
```

</div>
<div id="tabs-8-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-8-python-tab" data-language="python">

```python
import os
import requests

base_url = f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7"
session = requests.Session()
session.auth = (os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"])
session.headers.update({"Accept": "application/json"})

members = session.get(f"{base_url}/member", params={"_return_fields": "_ref,host_name,service_status", "_max_results": 10}, timeout=30)
members.raise_for_status()
print(members.json())

status_request = session.post(f"{base_url}/grid", params={"_function": "requestrestartservicestatus"}, json={"service": "ALL"}, timeout=30)
status_request.raise_for_status()
print(status_request.json())

status = session.get(f"{base_url}/restartservicestatus", params={"_return_fields": "_ref,member,service,status"}, timeout=30)
status.raise_for_status()
print(status.json())
```

</div>
<div id="tabs-8-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-8-powershell-tab" data-language="powershell">

```powershell
$HostName = $env:WAPI_HOST
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)
$BaseUri = "https://$HostName/wapi/v2.13.7"

Invoke-RestMethod -Method Get -Uri "$BaseUri/member?_return_fields=_ref,host_name,service_status&_max_results=10" -Credential $Credential
$Body = @{ service = 'ALL' } | ConvertTo-Json
Invoke-RestMethod -Method Post -Uri "$BaseUri/grid?_function=requestrestartservicestatus" -Credential $Credential -ContentType 'application/json' -Body $Body
Invoke-RestMethod -Method Get -Uri "$BaseUri/restartservicestatus?_return_fields=_ref,member,service,status" -Credential $Credential
```

</div>
<div id="tabs-8-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-8-go-tab" data-language="go">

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

    endpoint := url.URL{Scheme: "https", Host: host, Path: "/wapi/v2.13.7/restartservicestatus"}
    query := endpoint.Query()
    query.Set("_return_fields", "_ref,member,service,status")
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
<div id="tabs-8-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-8-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/restartservicestatus", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "_ref,member,service,status"), ("_max_results", "25")])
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

The read-only member search returns existing Grid members. The restart-status request updates status metadata, and `restartservicestatus` returns service restart requirements without directly restarting services.

## Troubleshooting

If restart status is empty, verify the service argument and member scope. If a member create test is approved, create only one disposable or lab member definition and record the returned `_ref` for cleanup.

Related references: [member](/reference/objects/member/), [grid](/reference/objects/grid/), [restartservicestatus](/reference/objects/restartservicestatus/), and [fileop](/reference/objects/fileop/).
