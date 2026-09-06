---
layout: "layouts/page.njk"
title: "Zone Forwarding"
description: "Model delegated and multi-tier forwarding with forwarding zones and name-server groups."
section: "Guide"
---
Forwarding workflows use `zone_forward` with direct `forward_to` servers or a reusable forwarding name-server group through `nsgroup:forwardingmember`.

## Goal

Inspect forwarding members, inspect existing forwarding zones, and model a multi-tier forwarding configuration without deleting production zones.

## Before you start

Create or change forwarding zones only in a lab DNS view unless the DNS forwarding design is approved.

Required environment variables:

| Variable | Purpose |
| --- | --- |
| `WAPI_HOST` | Appliance host name or address. |
| `WAPI_USERNAME` | WAPI user name. |
| `WAPI_PASSWORD` | WAPI password. |
| `WAPI_FORWARD_ZONE` | Optional forwarding zone FQDN for targeted tests. |
| `WAPI_DNS_VIEW` | Optional DNS view. Defaults to `default`. |

## Step 1: Inspect Forwarding Members

Read `nsgroup:forwardingmember` to identify reusable forwarding member groups and forwarding servers.

## Step 2: Inspect zone_forward

Read `zone_forward` with `forward_to`, `forwarders_only`, `forwarding_servers`, and `ns_group` return fields.

## Step 3: Choose Direct Or Grouped Forwarders

Use `forward_to` for direct target servers, or set `ns_group` when the forwarding policy should be shared by multiple zones.

## Step 4: Verify DNS View Behavior

Check `view`, `grid:dns`, and member DNS settings when forwarding differs by view or member tier.

## Complete example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-9-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-9-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-9-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-9-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-9-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-9-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-9-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-9-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-9-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-9-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-9-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-9-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-9-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-9-curl-tab" data-language="curl">

```bash
set -euo pipefail

: "$WAPI_HOST"
: "$WAPI_USERNAME"
: "$WAPI_PASSWORD"

curl --fail-with-body --show-error --silent --get   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --header "Accept: application/json"   --data-urlencode "_return_fields=_ref,fqdn,view,forward_to,forwarders_only,ns_group"   --data-urlencode "_max_results=10"   "https://$WAPI_HOST/wapi/v2.13.7/zone_forward"
```

</div>
<div id="tabs-9-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-9-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

: "$WAPI_HOST"
: "$WAPI_USERNAME"
: "$WAPI_PASSWORD"

base_url="https://$WAPI_HOST/wapi/v2.13.7"
curl --fail-with-body --show-error --silent   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --header "Accept: application/json"   "$base_url/zone_forward?_return_fields=_ref%2Cfqdn%2Cview%2Cforward_to%2Cforwarders_only%2Cns_group&_max_results=10"
```

</div>
<div id="tabs-9-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-9-python-tab" data-language="python">

```python
import os
import requests

response = requests.get(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/zone_forward",
    params={"_return_fields": "_ref,fqdn,view,forward_to,forwarders_only,ns_group", "_max_results": 10},
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    headers={"Accept": "application/json"},
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-9-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-9-powershell-tab" data-language="powershell">

```powershell
$HostName = $env:WAPI_HOST
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)
$Uri = "https://$HostName/wapi/v2.13.7/zone_forward?_return_fields=_ref%2Cfqdn%2Cview%2Cforward_to%2Cforwarders_only%2Cns_group&_max_results=10"
Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' }
```

</div>
<div id="tabs-9-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-9-go-tab" data-language="go">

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

    endpoint := url.URL{Scheme: "https", Host: host, Path: "/wapi/v2.13.7/zone_forward"}
    query := endpoint.Query()
    query.Set("_return_fields", "_ref,fqdn,view,forward_to,forwarders_only,ns_group")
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
<div id="tabs-9-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-9-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/zone_forward", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "_ref,fqdn,view,forward_to,forwarders_only,ns_group"), ("_max_results", "25")])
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

The read query returns existing forwarding zones with direct or grouped forwarding settings. A create or update test should return a `zone_forward` object reference.

## Troubleshooting

If a forwarded zone does not resolve as expected, verify the DNS view, `forwarders_only`, recursion settings, and upstream server reachability from the serving member.

Related references: [zone_forward](/reference/objects/zone-forward/), [nsgroup:forwardingmember](/reference/objects/nsgroup-forwardingmember/), [view](/reference/objects/view/), [grid:dns](/reference/objects/grid-dns/), and [member:dns](/reference/objects/member-dns/).
