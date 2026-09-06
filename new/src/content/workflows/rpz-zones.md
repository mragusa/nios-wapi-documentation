---
layout: "layouts/page.njk"
title: "RPZ Zones"
description: "Inspect response policy zones and RPZ record objects."
section: "Guide"
---
Response Policy Zone workflows use `zone_rp` for the policy zone and `record:rpz:*` objects for policy entries.

## Goal

Inspect existing RPZ zones, identify policy behavior, choose the appropriate `record:rpz:*` type, and verify the resulting zone state.

## Before you start

Create RPZ records only in a test RPZ zone. RPZ entries can intentionally alter DNS answers for clients.

Required environment variables:

| Variable | Purpose |
| --- | --- |
| `WAPI_HOST` | Appliance host name or address. |
| `WAPI_USERNAME` | WAPI user name. |
| `WAPI_PASSWORD` | WAPI password. |
| `WAPI_RPZ_ZONE` | Optional RPZ zone FQDN for targeted tests. |
| `WAPI_DNS_VIEW` | Optional DNS view. Defaults to `default`. |

## Step 1: Inspect zone_rp

Read `zone_rp` and return policy fields such as `rpz_policy`, `substitute_name`, and `ns_group`.

## Step 2: Choose The RPZ Record Type

Select the `record:rpz:*` object that matches the trigger type, such as name, IP address, client IP address, or CNAME response.

## Step 3: Create Or Update A Test Rule

Create a disposable RPZ record with a clear comment and keep the returned `_ref` for cleanup.

## Step 4: Verify And Remove Test Entries

Search `allrpzrecords` or the specific `record:rpz:*` type, then delete only the test object reference.

## Complete example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-10-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-10-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-10-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-10-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-10-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-10-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-10-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-10-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-10-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-10-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-10-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-10-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-10-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-10-curl-tab" data-language="curl">

```bash
set -euo pipefail

: "$WAPI_HOST"
: "$WAPI_USERNAME"
: "$WAPI_PASSWORD"

curl --fail-with-body --show-error --silent --get   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --header "Accept: application/json"   --data-urlencode "_return_fields=_ref,fqdn,view,rpz_policy,substitute_name,ns_group"   --data-urlencode "_max_results=10"   "https://$WAPI_HOST/wapi/v2.13.7/zone_rp"
```

</div>
<div id="tabs-10-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-10-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

: "$WAPI_HOST"
: "$WAPI_USERNAME"
: "$WAPI_PASSWORD"

base_url="https://$WAPI_HOST/wapi/v2.13.7"
curl --fail-with-body --show-error --silent   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --header "Accept: application/json"   "$base_url/zone_rp?_return_fields=_ref%2Cfqdn%2Cview%2Crpz_policy%2Csubstitute_name%2Cns_group&_max_results=10"
```

</div>
<div id="tabs-10-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-10-python-tab" data-language="python">

```python
import os
import requests

response = requests.get(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/zone_rp",
    params={"_return_fields": "_ref,fqdn,view,rpz_policy,substitute_name,ns_group", "_max_results": 10},
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    headers={"Accept": "application/json"},
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-10-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-10-powershell-tab" data-language="powershell">

```powershell
$HostName = $env:WAPI_HOST
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)
$Uri = "https://$HostName/wapi/v2.13.7/zone_rp?_return_fields=_ref%2Cfqdn%2Cview%2Crpz_policy%2Csubstitute_name%2Cns_group&_max_results=10"
Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' }
```

</div>
<div id="tabs-10-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-10-go-tab" data-language="go">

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

    endpoint := url.URL{Scheme: "https", Host: host, Path: "/wapi/v2.13.7/zone_rp"}
    query := endpoint.Query()
    query.Set("_return_fields", "_ref,fqdn,view,rpz_policy,substitute_name,ns_group")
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
<div id="tabs-10-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-10-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/zone_rp", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "_ref,fqdn,view,rpz_policy,substitute_name,ns_group"), ("_max_results", "25")])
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

The read query returns configured response policy zones. Test RPZ record changes return object references under the selected `record:rpz:*` type.

## Troubleshooting

If a policy is not applied, verify zone ordering, DNS view selection, member assignment, and whether the client is using a resolver covered by the RPZ policy.

Related references: [zone_rp](/reference/objects/zone-rp/), [allrpzrecords](/reference/objects/allrpzrecords/), [record:rpz:a:ipaddress](/reference/objects/record-rpz-a-ipaddress/), and [record:rpz:cname:clientipaddressdn](/reference/objects/record-rpz-cname-clientipaddressdn/).
