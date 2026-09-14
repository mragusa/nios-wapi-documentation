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
    "zone_forward",
    params={"_return_fields": "_ref,fqdn,view,forward_to,forwarders_only,ns_group", "_max_results": 10},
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

    object := newWAPIObject("zone_forward", []string{"_ref", "fqdn", "view", "forward_to", "forwarders_only", "ns_group"}, nil)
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
