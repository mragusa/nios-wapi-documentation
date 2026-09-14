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
    "zone_rp",
    params={"_return_fields": "_ref,fqdn,view,rpz_policy,substitute_name,ns_group", "_max_results": 10},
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

    object := newWAPIObject("zone_rp", []string{"_ref", "fqdn", "view", "rpz_policy", "substitute_name", "ns_group"}, nil)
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
