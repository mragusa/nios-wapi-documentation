---
layout: "layouts/page.njk"
title: "Extensible Attributes"
description: "Search and update extensible attributes."
section: "Guide"
---
<a id="extensible-attributes"></a>

Extensible attributes are name/value metadata attached to objects through the `extattrs` field. Object types that support extensible attributes can return them by including `extattrs` in `_return_fields`.

Extensible attribute values can be lists when the attribute definition allows multiple values. Search extensible attributes by prefixing the attribute name with `*`; supported search suffixes depend on the attribute value type.

## Goal

Find a network, search by the `Building` extensible attribute, add or update that attribute with `extattrs+`, and remove it with `extattrs-`.

## Before you start

An extensible attribute definition named `Building` must already exist. The examples update an existing test network and then remove the `Building` value from that network.

Required environment variables:

| Variable | Purpose |
| --- | --- |
| `WAPI_HOST` | Appliance host name or address. |
| `WAPI_USERNAME` | WAPI user name. |
| `WAPI_PASSWORD` | WAPI password. |
| `WAPI_NETWORK_CIDR` | Required existing test network CIDR. |
| `WAPI_NETWORK_VIEW` | Optional network view. Defaults to `default`. |
| `WAPI_EA_VALUE` | Optional `Building` value. Defaults to `Data Center`. |

## Step 1: Fetch The Target Object

Search the network by `network` and `network_view`, returning `_ref,network,extattrs`. Keep the returned `_ref` for updates.

## Step 2: Search By Extensible Attribute

Search extensible attributes by prefixing the attribute name with `*`. For a case-insensitive string match on `Building`, send `*Building:=<value>` as a query parameter.

## Step 3: Add Or Update With extattrs+

Use a JSON `PUT` body with `extattrs+` to add the value or update the existing value.

## Step 4: Remove With extattrs-

Use a JSON `PUT` body with `extattrs-` to remove the value. If you include a specific value under `extattrs-`, the appliance rejects the request when the current value differs.

## Complete example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-5-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-5-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-5-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-5-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-5-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-5-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-5-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-5-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-5-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-5-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-5-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-5-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-5-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-5-curl-tab" data-language="curl">

```bash
set -euo pipefail

: "$WAPI_HOST"
: "$WAPI_USERNAME"
: "$WAPI_PASSWORD"
: "$WAPI_NETWORK_CIDR"

WAPI_NETWORK_VIEW="${WAPI_NETWORK_VIEW:-default}"
WAPI_EA_VALUE="${WAPI_EA_VALUE:-Data Center}"
base_url="https://$WAPI_HOST/wapi/v2.13.7"

search_response=$(curl --fail-with-body --show-error --silent --get   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --header "Accept: application/json"   --data-urlencode "network=$WAPI_NETWORK_CIDR"   --data-urlencode "network_view=$WAPI_NETWORK_VIEW"   --data-urlencode "_return_fields=_ref,network,extattrs"   "$base_url/network")
network_ref=$(printf '%s' "$search_response" | python3 -c 'import json,sys; data=json.load(sys.stdin); print(data[0]["_ref"] if data else "")')
test -n "$network_ref"

curl --fail-with-body --show-error --silent --get   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --header "Accept: application/json"   --data-urlencode "*Building:=$WAPI_EA_VALUE"   --data-urlencode "_return_fields=network,extattrs"   "$base_url/network"

update_body=$(printf '{"extattrs+":{"Building":{"value":"%s"}}}' "$WAPI_EA_VALUE")
curl --fail-with-body --show-error --silent   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --header "Content-Type: application/json"   --request PUT   --data "$update_body"   "$base_url/$network_ref?_return_fields=network,extattrs"

remove_body='{"extattrs-":{"Building":{}}}'
curl --fail-with-body --show-error --silent   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --header "Content-Type: application/json"   --request PUT   --data "$remove_body"   "$base_url/$network_ref?_return_fields=network,extattrs"
```

</div>
<div id="tabs-5-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-5-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

: "$WAPI_HOST"
: "$WAPI_USERNAME"
: "$WAPI_PASSWORD"
: "$WAPI_NETWORK_CIDR"

WAPI_NETWORK_VIEW="${WAPI_NETWORK_VIEW:-default}"
WAPI_EA_VALUE="${WAPI_EA_VALUE:-Data Center}"
base_url="https://$WAPI_HOST/wapi/v2.13.7"

search_response=$(curl --fail-with-body --show-error --silent --get   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --header "Accept: application/json"   --data-urlencode "network=$WAPI_NETWORK_CIDR"   --data-urlencode "network_view=$WAPI_NETWORK_VIEW"   --data-urlencode "_return_fields=_ref,network,extattrs"   "$base_url/network")
network_ref=$(printf '%s' "$search_response" | python3 -c 'import json,sys; data=json.load(sys.stdin); print(data[0]["_ref"] if data else "")')
test -n "$network_ref"

curl --fail-with-body --show-error --silent --get   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --header "Accept: application/json"   --data-urlencode "*Building:=$WAPI_EA_VALUE"   --data-urlencode "_return_fields=network,extattrs"   "$base_url/network"

update_body=$(printf '{"extattrs+":{"Building":{"value":"%s"}}}' "$WAPI_EA_VALUE")
curl --fail-with-body --show-error --silent   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --header "Content-Type: application/json"   --request PUT   --data "$update_body"   "$base_url/$network_ref?_return_fields=network,extattrs"

remove_body='{"extattrs-":{"Building":{}}}'
curl --fail-with-body --show-error --silent   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --header "Content-Type: application/json"   --request PUT   --data "$remove_body"   "$base_url/$network_ref?_return_fields=network,extattrs"
```

</div>
<div id="tabs-5-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-5-python-tab" data-language="python">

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

network_cidr = os.environ["WAPI_NETWORK_CIDR"]
network_view = os.environ.get("WAPI_NETWORK_VIEW", "default")
ea_value = os.environ.get("WAPI_EA_VALUE", "Data Center")

search = wapi.get(
    "network",
    params={"network": network_cidr, "network_view": network_view, "_return_fields": "_ref,network,extattrs"},
)
search.raise_for_status()
matches = search.json()
if not matches:
    raise SystemExit("No matching network found")
network_ref = matches[0]["_ref"]

ea_search = wapi.get(
    "network",
    params={"*Building:=" : ea_value, "_return_fields": "network,extattrs"},
)
ea_search.raise_for_status()
print("Networks with Building value:", ea_search.json())

update = wapi.put(
    network_ref,
    params={"_return_fields": "network,extattrs"},
    json={"extattrs+": {"Building": {"value": ea_value}}},
)
update.raise_for_status()
print("Updated extattrs:", update.json())

remove = wapi.put(
    network_ref,
    params={"_return_fields": "network,extattrs"},
    json={"extattrs-": {"Building": {}}},
)
remove.raise_for_status()
print("Removed extattr:", remove.json())
```

</div>
<div id="tabs-5-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-5-powershell-tab" data-language="powershell">

```powershell
$HostName = $env:WAPI_HOST
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)
$NetworkCidr = $env:WAPI_NETWORK_CIDR
$NetworkView = if ($env:WAPI_NETWORK_VIEW) { $env:WAPI_NETWORK_VIEW } else { 'default' }
$EaValue = if ($env:WAPI_EA_VALUE) { $env:WAPI_EA_VALUE } else { 'Data Center' }
$BaseUri = "https://$HostName/wapi/v2.13.7"

$SearchUri = "$BaseUri/network?network=$([uri]::EscapeDataString($NetworkCidr))&network_view=$([uri]::EscapeDataString($NetworkView))&_return_fields=_ref,network,extattrs"
$Matches = Invoke-RestMethod -Method Get -Uri $SearchUri -Credential $Credential -Headers @{ Accept = 'application/json' }
if (-not $Matches) { throw 'No matching network found' }
$NetworkRef = $Matches[0]._ref

$EaSearchUri = "$BaseUri/network?*Building:=$([uri]::EscapeDataString($EaValue))&_return_fields=network,extattrs"
Invoke-RestMethod -Method Get -Uri $EaSearchUri -Credential $Credential -Headers @{ Accept = 'application/json' }

$UpdateBody = @{ 'extattrs+' = @{ Building = @{ value = $EaValue } } } | ConvertTo-Json -Depth 5
Invoke-RestMethod -Method Put -Uri "$BaseUri/$NetworkRef?_return_fields=network,extattrs" -Credential $Credential -ContentType 'application/json' -Body $UpdateBody

$RemoveBody = @{ 'extattrs-' = @{ Building = @{} } } | ConvertTo-Json -Depth 5
Invoke-RestMethod -Method Put -Uri "$BaseUri/$NetworkRef?_return_fields=network,extattrs" -Credential $Credential -ContentType 'application/json' -Body $RemoveBody
```

</div>
<div id="tabs-5-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-5-go-tab" data-language="go">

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

    networkCIDR := os.Getenv("WAPI_NETWORK_CIDR")
    networkView := envDefault("WAPI_NETWORK_VIEW", "default")
    eaValue := envDefault("WAPI_EA_VALUE", "Data Center")
    object := newWAPIObject("network", []string{"_ref", "network", "extattrs"}, nil)

    var matches []map[string]interface{}
    err = conn.GetObject(object, "", ibclient.NewQueryParams(false, map[string]string{"network": networkCIDR, "network_view": networkView}), &matches)
    if err != nil {
        panic(err)
    }
    if len(matches) == 0 {
        panic("no matching network found")
    }
    networkRef, _ := matches[0]["_ref"].(string)

    var eaMatches []map[string]interface{}
    err = conn.GetObject(object, "", ibclient.NewQueryParams(false, map[string]string{"*Building:=": eaValue}), &eaMatches)
    if err != nil {
        panic(err)
    }
    fmt.Printf("Networks with Building value: %+v\n", eaMatches)

    add := newWAPIObject("network", nil, map[string]interface{}{"extattrs+": map[string]interface{}{"Building": map[string]interface{}{"value": eaValue}}})
    if _, err := conn.UpdateObject(add, networkRef); err != nil {
        panic(err)
    }

    remove := newWAPIObject("network", nil, map[string]interface{}{"extattrs-": map[string]interface{}{"Building": map[string]interface{}{}}})
    ref, err := conn.UpdateObject(remove, networkRef)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-5-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-5-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let network_cidr = env::var("WAPI_NETWORK_CIDR")?;
    let network_view = env::var("WAPI_NETWORK_VIEW").unwrap_or_else(|_| "default".to_string());
    let ea_value = env::var("WAPI_EA_VALUE").unwrap_or_else(|_| "Data Center".to_string());
    let base_url = format!("https://{}/wapi/v2.13.7", host);
    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;

    let matches: Value = client.get(format!("{}/network", base_url))
        .basic_auth(&username, Some(&password))
        .query(&[("network", &network_cidr), ("network_view", &network_view), ("_return_fields", &"_ref,network,extattrs".to_string())])
        .send()?.error_for_status()?.json()?;
    let network_ref = matches.as_array().and_then(|items| items.first()).and_then(|item| item.get("_ref")).and_then(Value::as_str).expect("missing network _ref");

    let ea_matches: Value = client.get(format!("{}/network", base_url))
        .basic_auth(&username, Some(&password))
        .query(&[("*Building:=", &ea_value), ("_return_fields", &"network,extattrs".to_string())])
        .send()?.error_for_status()?.json()?;
    println!("{}", serde_json::to_string_pretty(&ea_matches)?);

    let updated: Value = client.put(format!("{}/{}?_return_fields=network,extattrs", base_url, network_ref))
        .basic_auth(&username, Some(&password))
        .json(&json!({"extattrs+": {"Building": {"value": ea_value}}}))
        .send()?.error_for_status()?.json()?;
    println!("{}", serde_json::to_string_pretty(&updated)?);

    let removed: Value = client.put(format!("{}/{}?_return_fields=network,extattrs", base_url, network_ref))
        .basic_auth(username, Some(password))
        .json(&json!({"extattrs-": {"Building": {}}}))
        .send()?.error_for_status()?.json()?;
    println!("{}", serde_json::to_string_pretty(&removed)?);
    Ok(())
}
```

</div>
</div>

Use JSON field suffixes such as `extattrs+` and `extattrs-` to add/update or remove values when supported. The appliance returns an error when the specified extensible attribute definition does not exist. Extensible attribute add/remove suffixes are supported only when using JSON.

## Expected result

The update step returns the network with `extattrs` including `Building`. The remove step returns the same network without that value.

## Troubleshooting

If the appliance returns an extensible-attribute definition error, create the `Building` definition before running this workflow. If the search returns no network, verify `WAPI_NETWORK_CIDR` and `WAPI_NETWORK_VIEW`.

See [Extensible Attribute Reference](/reference/extensible-attribute-reference/) for value formats, inheritance behavior, and update examples.
