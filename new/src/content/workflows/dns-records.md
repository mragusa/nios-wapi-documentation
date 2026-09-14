---
layout: "layouts/page.njk"
title: "DNS Record Workflow"
description: "Common DNS record operations with object references."
section: "Guide"
---
DNS record objects such as `record:a`, `record:aaaa`, `record:cname`, and `record:host` are managed as WAPI objects. Search first, create only in a test zone, then reuse the returned `_ref` for updates or deletion.

## Goal

Create a temporary `record:a` object in an existing DNS zone, verify the object reference, update TTL/comment fields, and remove the record.

## Before you start

The target DNS zone and view must already exist. Use a disposable host name in that zone so cleanup is safe.

Required environment variables:

| Variable | Purpose |
| --- | --- |
| `WAPI_HOST` | Appliance host name or address. |
| `WAPI_USERNAME` | WAPI user name. |
| `WAPI_PASSWORD` | WAPI password. |
| `WAPI_DNS_NAME` | Required host name in an existing authoritative zone. |
| `WAPI_DNS_VIEW` | Optional DNS view. Defaults to `default`. |
| `WAPI_RECORD_IPV4` | Optional IPv4 address. Defaults to `192.0.2.10`. |

## Step 1: Confirm The Record Is Disposable

Search for the target `name` and `view`. If an existing production record is returned, do not continue with the create/update/delete sequence.

## Step 2: Create The A Record

Create `record:a` with a short TTL and a comment identifying the record as workflow test data.

## Step 3: Update By Object Reference

Use the returned `_ref` for `PUT` and request `name,ipv4addr,ttl,comment` in the response to verify the update.

## Step 4: Delete The A Record

Delete only the object reference created by this workflow. Do not delete by collection URL.

## Complete example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-4-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-4-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-4-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-4-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-4-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-4-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-4-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-4-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-4-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-4-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-4-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-4-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-4-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-4-curl-tab" data-language="curl">

```bash
set -euo pipefail

: "$WAPI_HOST"
: "$WAPI_USERNAME"
: "$WAPI_PASSWORD"
: "$WAPI_DNS_NAME"

WAPI_DNS_VIEW="${WAPI_DNS_VIEW:-default}"
WAPI_RECORD_IPV4="${WAPI_RECORD_IPV4:-192.0.2.10}"
base_url="https://$WAPI_HOST/wapi/v2.13.7"

curl --fail-with-body --show-error --silent --get   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --header "Accept: application/json"   --data-urlencode "name=$WAPI_DNS_NAME"   --data-urlencode "view=$WAPI_DNS_VIEW"   --data-urlencode "_return_fields=_ref,name,ipv4addr,view,comment"   "$base_url/record:a"

create_body=$(printf '{"name":"%s","ipv4addr":"%s","view":"%s","ttl":300,"use_ttl":true,"comment":"WAPI workflow temporary A record"}' "$WAPI_DNS_NAME" "$WAPI_RECORD_IPV4" "$WAPI_DNS_VIEW")
created_response=$(curl --fail-with-body --show-error --silent   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request POST   --data "$create_body"   "$base_url/record:a")
record_ref=$(printf '%s' "$created_response" | python3 -c 'import json,sys; value=json.load(sys.stdin); print(value if isinstance(value, str) else value["_ref"])')

update_body='{"ttl":600,"use_ttl":true,"comment":"WAPI workflow temporary A record - verified"}'
curl --fail-with-body --show-error --silent   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data "$update_body"   "$base_url/$record_ref?_return_fields=name,ipv4addr,ttl,comment"

curl --fail-with-body --show-error --silent   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --request DELETE   "$base_url/$record_ref"
```

</div>
<div id="tabs-4-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-4-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

: "$WAPI_HOST"
: "$WAPI_USERNAME"
: "$WAPI_PASSWORD"
: "$WAPI_DNS_NAME"

WAPI_DNS_VIEW="${WAPI_DNS_VIEW:-default}"
WAPI_RECORD_IPV4="${WAPI_RECORD_IPV4:-192.0.2.10}"
base_url="https://$WAPI_HOST/wapi/v2.13.7"

parse_ref() {
  python3 -c 'import json,sys; value=json.load(sys.stdin); print(value if isinstance(value, str) else value["_ref"])'
}

search_response=$(curl --fail-with-body --show-error --silent --get   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --header "Accept: application/json"   --data-urlencode "name=$WAPI_DNS_NAME"   --data-urlencode "view=$WAPI_DNS_VIEW"   --data-urlencode "_return_fields=_ref,name,ipv4addr,view,comment"   "$base_url/record:a")
printf 'Existing matches: %s
' "$search_response"

create_body=$(printf '{"name":"%s","ipv4addr":"%s","view":"%s","ttl":300,"use_ttl":true,"comment":"WAPI workflow temporary A record"}' "$WAPI_DNS_NAME" "$WAPI_RECORD_IPV4" "$WAPI_DNS_VIEW")
created_response=$(curl --fail-with-body --show-error --silent   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --header "Content-Type: application/json"   --request POST   --data "$create_body"   "$base_url/record:a")
record_ref=$(printf '%s' "$created_response" | parse_ref)

cleanup() {
  curl --fail-with-body --show-error --silent     --user "$WAPI_USERNAME:$WAPI_PASSWORD"     --request DELETE     "$base_url/$record_ref" >/dev/null || true
}
trap cleanup EXIT

update_body='{"ttl":600,"use_ttl":true,"comment":"WAPI workflow temporary A record - verified"}'
curl --fail-with-body --show-error --silent   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --header "Content-Type: application/json"   --request PUT   --data "$update_body"   "$base_url/$record_ref?_return_fields=name,ipv4addr,ttl,comment"
```

</div>
<div id="tabs-4-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-4-python-tab" data-language="python">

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

dns_name = os.environ["WAPI_DNS_NAME"]
dns_view = os.environ.get("WAPI_DNS_VIEW", "default")
ipv4addr = os.environ.get("WAPI_RECORD_IPV4", "192.0.2.10")

search = wapi.get(
    "record:a",
    params={"name": dns_name, "view": dns_view, "_return_fields": "_ref,name,ipv4addr,view,comment"},
)
search.raise_for_status()
print("Existing matches:", search.json())

create = wapi.post(
    "record:a",
    json={"name": dns_name, "ipv4addr": ipv4addr, "view": dns_view, "ttl": 300, "use_ttl": True, "comment": "WAPI workflow temporary A record"},
)
create.raise_for_status()
created = create.json()
record_ref = created if isinstance(created, str) else created["_ref"]

try:
    update = wapi.put(
        record_ref,
        params={"_return_fields": "name,ipv4addr,ttl,comment"},
        json={"ttl": 600, "use_ttl": True, "comment": "WAPI workflow temporary A record - verified"},
    )
    update.raise_for_status()
    print("Updated object:", update.json())
finally:
    delete = wapi.delete(record_ref)
    delete.raise_for_status()
```

</div>
<div id="tabs-4-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-4-powershell-tab" data-language="powershell">

```powershell
$HostName = $env:WAPI_HOST
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)
$DnsName = $env:WAPI_DNS_NAME
$DnsView = if ($env:WAPI_DNS_VIEW) { $env:WAPI_DNS_VIEW } else { 'default' }
$Ipv4Addr = if ($env:WAPI_RECORD_IPV4) { $env:WAPI_RECORD_IPV4 } else { '192.0.2.10' }
$BaseUri = "https://$HostName/wapi/v2.13.7"

$SearchUri = "$BaseUri/record:a?name=$([uri]::EscapeDataString($DnsName))&view=$([uri]::EscapeDataString($DnsView))&_return_fields=_ref,name,ipv4addr,view,comment"
Invoke-RestMethod -Method Get -Uri $SearchUri -Credential $Credential -Headers @{ Accept = 'application/json' }

$CreateBody = @{ name = $DnsName; ipv4addr = $Ipv4Addr; view = $DnsView; ttl = 300; use_ttl = $true; comment = 'WAPI workflow temporary A record' } | ConvertTo-Json
$Created = Invoke-RestMethod -Method Post -Uri "$BaseUri/record:a" -Credential $Credential -ContentType 'application/json' -Body $CreateBody
$RecordRef = if ($Created -is [string]) { $Created } else { $Created._ref }

try {
    $UpdateBody = @{ ttl = 600; use_ttl = $true; comment = 'WAPI workflow temporary A record - verified' } | ConvertTo-Json
    Invoke-RestMethod -Method Put -Uri "$BaseUri/$RecordRef?_return_fields=name,ipv4addr,ttl,comment" -Credential $Credential -ContentType 'application/json' -Body $UpdateBody
}
finally {
    Invoke-RestMethod -Method Delete -Uri "$BaseUri/$RecordRef" -Credential $Credential | Out-Null
}
```

</div>
<div id="tabs-4-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-4-go-tab" data-language="go">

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

    dnsName := os.Getenv("WAPI_DNS_NAME")
    dnsView := envDefault("WAPI_DNS_VIEW", "default")
    ipv4addr := envDefault("WAPI_RECORD_IPV4", "192.0.2.10")
    object := newWAPIObject("record:a", []string{"_ref", "name", "ipv4addr", "view", "comment"}, nil)

    var matches []map[string]interface{}
    err = conn.GetObject(object, "", ibclient.NewQueryParams(false, map[string]string{"name": dnsName, "view": dnsView}), &matches)
    if err != nil {
        panic(err)
    }
    fmt.Printf("Existing matches: %+v\n", matches)

    create := newWAPIObject("record:a", nil, map[string]interface{}{"name": dnsName, "ipv4addr": ipv4addr, "view": dnsView, "ttl": 300, "use_ttl": true, "comment": "WAPI workflow temporary A record"})
    recordRef, err := conn.CreateObject(create)
    if err != nil {
        panic(err)
    }
    defer conn.DeleteObject(recordRef)

    update := newWAPIObject("record:a", nil, map[string]interface{}{"ttl": 600, "use_ttl": true, "comment": "WAPI workflow temporary A record - verified"})
    ref, err := conn.UpdateObject(update, recordRef)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-4-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-4-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let dns_name = env::var("WAPI_DNS_NAME")?;
    let dns_view = env::var("WAPI_DNS_VIEW").unwrap_or_else(|_| "default".to_string());
    let ipv4addr = env::var("WAPI_RECORD_IPV4").unwrap_or_else(|_| "192.0.2.10".to_string());
    let base_url = format!("https://{}/wapi/v2.13.7", host);
    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;

    let matches: Value = client.get(format!("{}/record:a", base_url))
        .basic_auth(&username, Some(&password))
        .query(&[("name", &dns_name), ("view", &dns_view), ("_return_fields", &"_ref,name,ipv4addr,view,comment".to_string())])
        .send()?.error_for_status()?.json()?;
    println!("{}", serde_json::to_string_pretty(&matches)?);

    let created: Value = client.post(format!("{}/record:a", base_url))
        .basic_auth(&username, Some(&password))
        .json(&json!({"name": dns_name, "ipv4addr": ipv4addr, "view": dns_view, "ttl": 300, "use_ttl": true, "comment": "WAPI workflow temporary A record"}))
        .send()?.error_for_status()?.json()?;
    let record_ref = created.as_str().or_else(|| created.get("_ref").and_then(Value::as_str)).expect("missing _ref");

    let updated: Value = client.put(format!("{}/{}?_return_fields=name,ipv4addr,ttl,comment", base_url, record_ref))
        .basic_auth(&username, Some(&password))
        .json(&json!({"ttl": 600, "use_ttl": true, "comment": "WAPI workflow temporary A record - verified"}))
        .send()?.error_for_status()?.json()?;
    println!("{}", serde_json::to_string_pretty(&updated)?);

    client.delete(format!("{}/{}", base_url, record_ref)).basic_auth(username, Some(password)).send()?.error_for_status()?;
    Ok(())
}
```

</div>
</div>

## Expected result

The create step returns an object reference for the new `record:a`. The update step returns the requested fields, including the changed TTL/comment. The cleanup step deletes the temporary record.

## Troubleshooting

If create fails because the zone does not exist, set `WAPI_DNS_NAME` to a host name under an authoritative zone already configured in the Grid. If the record already exists, choose a disposable name or stop before Step 2.

Related references: [record:a](/reference/objects/record-a/), [record:aaaa](/reference/objects/record-aaaa/), [record:cname](/reference/objects/record-cname/), and [record:host](/reference/objects/record-host/).
