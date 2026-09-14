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

members = wapi.get(
    "member",
    params={"_return_fields": "_ref,host_name,service_status", "_max_results": 10},
)
members.raise_for_status()
print(members.json())

status_request = wapi.post(
    "grid",
    params={"_function": "requestrestartservicestatus"},
    json={"service": "ALL"},
)
status_request.raise_for_status()
print(status_request.json())

status = wapi.get(
    "restartservicestatus",
    params={"_return_fields": "_ref,member,service,status"},
)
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

    object := newWAPIObject("restartservicestatus", []string{"_ref", "member", "service", "status"}, nil)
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
