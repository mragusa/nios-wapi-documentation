---
layout: "layouts/page.njk"
title: "Network Workflow"
description: "Create, search, update, and delete network objects safely."
section: "Guide"
---
Use this workflow to validate the full lifecycle for a temporary network object: search, create, verify, update, and delete. Run it only with a test CIDR that is safe to remove.

## Goal

Create a temporary `network` object, update its comment through the returned `_ref`, and delete it when validation is complete.

## Before you start

Use a non-production network view and a CIDR reserved for testing. The examples default to `192.0.2.0/24`; override that value if your Grid already uses it.

Required environment variables:

| Variable | Purpose |
| --- | --- |
| `WAPI_HOST` | Appliance host name or address. |
| `WAPI_USERNAME` | WAPI user name. |
| `WAPI_PASSWORD` | WAPI password. |
| `WAPI_NETWORK_CIDR` | Optional test CIDR. Defaults to `192.0.2.0/24`. |
| `WAPI_NETWORK_VIEW` | Optional network view. Defaults to `default`. |

## Step 1: Search For An Existing Network

Search by `network` and `network_view` before creating anything. If the search returns an object you did not create for this test, choose a different CIDR.

## Step 2: Create The Temporary Network

Create the network with a clear comment that identifies it as workflow test data. The create response commonly returns the new object reference string.

## Step 3: Update By Object Reference

Use the returned `_ref` as the path suffix for `PUT`. Do not send updates to the collection endpoint.

## Step 4: Delete The Temporary Network

Delete only the `_ref` created by the workflow. The Bash, Python, and PowerShell examples clean up in a finalization path after the update attempt.

## Complete example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-3-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-3-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-3-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-3-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-3-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-3-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-3-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-3-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-3-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-3-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-3-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-3-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-3-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-3-curl-tab" data-language="curl">

```bash
set -euo pipefail

: "$WAPI_HOST"
: "$WAPI_USERNAME"
: "$WAPI_PASSWORD"

WAPI_NETWORK_CIDR="${WAPI_NETWORK_CIDR:-192.0.2.0/24}"
WAPI_NETWORK_VIEW="${WAPI_NETWORK_VIEW:-default}"
base_url="https://$WAPI_HOST/wapi/v2.13.7"

curl --fail-with-body --show-error --silent --get   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --header "Accept: application/json"   --data-urlencode "network=$WAPI_NETWORK_CIDR"   --data-urlencode "network_view=$WAPI_NETWORK_VIEW"   --data-urlencode "_return_fields=_ref,network,network_view,comment"   "$base_url/network"

create_body=$(printf '{"network":"%s","network_view":"%s","comment":"WAPI workflow temporary network"}' "$WAPI_NETWORK_CIDR" "$WAPI_NETWORK_VIEW")
created_response=$(curl --fail-with-body --show-error --silent   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request POST   --data "$create_body"   "$base_url/network")
network_ref=$(printf '%s' "$created_response" | python3 -c 'import json,sys; value=json.load(sys.stdin); print(value if isinstance(value, str) else value["_ref"])')

update_body='{"comment":"WAPI workflow temporary network - verified"}'
curl --fail-with-body --show-error --silent   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data "$update_body"   "$base_url/$network_ref?_return_fields=network,comment"

curl --fail-with-body --show-error --silent   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --request DELETE   "$base_url/$network_ref"
```

</div>
<div id="tabs-3-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-3-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

: "$WAPI_HOST"
: "$WAPI_USERNAME"
: "$WAPI_PASSWORD"

WAPI_NETWORK_CIDR="${WAPI_NETWORK_CIDR:-192.0.2.0/24}"
WAPI_NETWORK_VIEW="${WAPI_NETWORK_VIEW:-default}"
base_url="https://$WAPI_HOST/wapi/v2.13.7"

parse_ref() {
  python3 -c 'import json,sys; value=json.load(sys.stdin); print(value if isinstance(value, str) else value["_ref"])'
}

search_response=$(curl --fail-with-body --show-error --silent --get   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --header "Accept: application/json"   --data-urlencode "network=$WAPI_NETWORK_CIDR"   --data-urlencode "network_view=$WAPI_NETWORK_VIEW"   --data-urlencode "_return_fields=_ref,network,network_view,comment"   "$base_url/network")
printf 'Existing matches: %s
' "$search_response"

create_body=$(printf '{"network":"%s","network_view":"%s","comment":"WAPI workflow temporary network"}' "$WAPI_NETWORK_CIDR" "$WAPI_NETWORK_VIEW")
created_response=$(curl --fail-with-body --show-error --silent   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --header "Content-Type: application/json"   --request POST   --data "$create_body"   "$base_url/network")
network_ref=$(printf '%s' "$created_response" | parse_ref)

cleanup() {
  curl --fail-with-body --show-error --silent     --user "$WAPI_USERNAME:$WAPI_PASSWORD"     --request DELETE     "$base_url/$network_ref" >/dev/null || true
}
trap cleanup EXIT

update_body='{"comment":"WAPI workflow temporary network - verified"}'
curl --fail-with-body --show-error --silent   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --header "Content-Type: application/json"   --request PUT   --data "$update_body"   "$base_url/$network_ref?_return_fields=network,comment"
```

</div>
<div id="tabs-3-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-3-python-tab" data-language="python">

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

network_cidr = os.environ.get("WAPI_NETWORK_CIDR", "192.0.2.0/24")
network_view = os.environ.get("WAPI_NETWORK_VIEW", "default")

search = wapi.get(
    "network",
    params={"network": network_cidr, "network_view": network_view, "_return_fields": "_ref,network,network_view,comment"},
)
search.raise_for_status()
print("Existing matches:", search.json())

create = wapi.post(
    "network",
    json={"network": network_cidr, "network_view": network_view, "comment": "WAPI workflow temporary network"},
)
create.raise_for_status()
created = create.json()
network_ref = created if isinstance(created, str) else created["_ref"]

try:
    update = wapi.put(
        network_ref,
        params={"_return_fields": "network,comment"},
        json={"comment": "WAPI workflow temporary network - verified"},
    )
    update.raise_for_status()
    print("Updated object:", update.json())
finally:
    delete = wapi.delete(network_ref)
    delete.raise_for_status()
```

</div>
<div id="tabs-3-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-3-powershell-tab" data-language="powershell">

```powershell
$HostName = $env:WAPI_HOST
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)
$NetworkCidr = if ($env:WAPI_NETWORK_CIDR) { $env:WAPI_NETWORK_CIDR } else { '192.0.2.0/24' }
$NetworkView = if ($env:WAPI_NETWORK_VIEW) { $env:WAPI_NETWORK_VIEW } else { 'default' }
$BaseUri = "https://$HostName/wapi/v2.13.7"

$SearchUri = "$BaseUri/network?network=$([uri]::EscapeDataString($NetworkCidr))&network_view=$([uri]::EscapeDataString($NetworkView))&_return_fields=_ref,network,network_view,comment"
Invoke-RestMethod -Method Get -Uri $SearchUri -Credential $Credential -Headers @{ Accept = 'application/json' }

$CreateBody = @{ network = $NetworkCidr; network_view = $NetworkView; comment = 'WAPI workflow temporary network' } | ConvertTo-Json
$Created = Invoke-RestMethod -Method Post -Uri "$BaseUri/network" -Credential $Credential -ContentType 'application/json' -Body $CreateBody
$NetworkRef = if ($Created -is [string]) { $Created } else { $Created._ref }

try {
    $UpdateBody = @{ comment = 'WAPI workflow temporary network - verified' } | ConvertTo-Json
    Invoke-RestMethod -Method Put -Uri "$BaseUri/$NetworkRef?_return_fields=network,comment" -Credential $Credential -ContentType 'application/json' -Body $UpdateBody
}
finally {
    Invoke-RestMethod -Method Delete -Uri "$BaseUri/$NetworkRef" -Credential $Credential | Out-Null
}
```

</div>
<div id="tabs-3-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-3-go-tab" data-language="go">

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

    networkCIDR := envDefault("WAPI_NETWORK_CIDR", "192.0.2.0/24")
    networkView := envDefault("WAPI_NETWORK_VIEW", "default")
    object := newWAPIObject("network", []string{"_ref", "network", "network_view", "comment"}, nil)

    var matches []map[string]interface{}
    err = conn.GetObject(object, "", ibclient.NewQueryParams(false, map[string]string{"network": networkCIDR, "network_view": networkView}), &matches)
    if err != nil {
        panic(err)
    }
    fmt.Printf("Existing matches: %+v\n", matches)

    create := newWAPIObject("network", nil, map[string]interface{}{"network": networkCIDR, "network_view": networkView, "comment": "WAPI workflow temporary network"})
    networkRef, err := conn.CreateObject(create)
    if err != nil {
        panic(err)
    }
    defer conn.DeleteObject(networkRef)

    update := newWAPIObject("network", nil, map[string]interface{}{"comment": "WAPI workflow temporary network - verified"})
    ref, err := conn.UpdateObject(update, networkRef)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-3-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-3-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let network_cidr = env::var("WAPI_NETWORK_CIDR").unwrap_or_else(|_| "192.0.2.0/24".to_string());
    let network_view = env::var("WAPI_NETWORK_VIEW").unwrap_or_else(|_| "default".to_string());
    let base_url = format!("https://{}/wapi/v2.13.7", host);
    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;

    let matches: Value = client
        .get(format!("{}/network", base_url))
        .basic_auth(&username, Some(&password))
        .query(&[("network", &network_cidr), ("network_view", &network_view), ("_return_fields", &"_ref,network,network_view,comment".to_string())])
        .send()?
        .error_for_status()?
        .json()?;
    println!("{}", serde_json::to_string_pretty(&matches)?);

    let created: Value = client
        .post(format!("{}/network", base_url))
        .basic_auth(&username, Some(&password))
        .json(&json!({"network": network_cidr, "network_view": network_view, "comment": "WAPI workflow temporary network"}))
        .send()?
        .error_for_status()?
        .json()?;
    let network_ref = created.as_str().or_else(|| created.get("_ref").and_then(Value::as_str)).expect("missing _ref");

    let updated: Value = client
        .put(format!("{}/{}?_return_fields=network,comment", base_url, network_ref))
        .basic_auth(&username, Some(&password))
        .json(&json!({"comment": "WAPI workflow temporary network - verified"}))
        .send()?
        .error_for_status()?
        .json()?;
    println!("{}", serde_json::to_string_pretty(&updated)?);

    client.delete(format!("{}/{}", base_url, network_ref)).basic_auth(username, Some(password)).send()?.error_for_status()?;
    Ok(())
}
```

</div>
</div>

## Expected result

The update step returns the network and updated comment when `_return_fields=network,comment` is accepted. The delete step returns a success response with no reusable object body.

## Troubleshooting

If create fails with an already-exists error, repeat Step 1 and choose a different test CIDR. If delete fails, search for the same network and remove only the object reference created by this workflow.

Related reference: [network](/reference/objects/network/).
