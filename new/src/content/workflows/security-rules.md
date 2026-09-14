---
layout: "layouts/page.njk"
title: "Security Rules"
description: "Inspect threat protection rules, rulesets, profiles, and update workflows."
section: "Guide"
---
Security-rule automation in this WAPI version is represented by `threatprotection:*` objects and `fileop` functions for staged rule updates. Avoid assuming direct ADP rule creation unless the target object's method support confirms it.

## Goal

Inspect rulesets and rules, identify grid/member overrides, stage approved rule-update files, and verify profile/member assignment.

## Before you start

Threat protection rule changes can affect production traffic handling. Use read-only inspection unless the update file, maintenance window, and rollback process are approved.

Required environment variables:

| Variable | Purpose |
| --- | --- |
| `WAPI_HOST` | Appliance host name or address. |
| `WAPI_USERNAME` | WAPI user name. |
| `WAPI_PASSWORD` | WAPI password. |
| `WAPI_RULESET_NAME` | Optional ruleset name for targeted searches. |
| `WAPI_TP_UPDATE_FILE` | Optional approved update file for `update_atp_ruleset`. |

## Step 1: Inspect Rulesets

Read `threatprotection:ruleset` to understand which rulesets exist and which one should be reviewed.

## Step 2: Inspect Rules And Overrides

Read `threatprotection:rule` and `threatprotection:grid:rule` for rule metadata and Grid-level behavior.

## Step 3: Stage Approved Updates

Use `fileop?_function=uploadinit` and `update_atp_ruleset` only with an approved update bundle.

## Step 4: Verify Profiles And Member Assignment

Read `threatprotection:profile` and `member:threatprotection` to confirm applied policy scope.

## Complete example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-11-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-11-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-11-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-11-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-11-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-11-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-11-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-11-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-11-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-11-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-11-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-11-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-11-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-11-curl-tab" data-language="curl">

```bash
set -euo pipefail

: "$WAPI_HOST"
: "$WAPI_USERNAME"
: "$WAPI_PASSWORD"

curl --fail-with-body --show-error --silent --get   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --header "Accept: application/json"   --data-urlencode "_return_fields=_ref,name,comment,is_factory_reset_enabled"   --data-urlencode "_max_results=10"   "https://$WAPI_HOST/wapi/v2.13.7/threatprotection:ruleset"
```

</div>
<div id="tabs-11-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-11-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

: "$WAPI_HOST"
: "$WAPI_USERNAME"
: "$WAPI_PASSWORD"

base_url="https://$WAPI_HOST/wapi/v2.13.7"
curl --fail-with-body --show-error --silent   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --header "Accept: application/json"   "$base_url/threatprotection:ruleset?_return_fields=_ref%2Cname%2Ccomment%2Cis_factory_reset_enabled&_max_results=10"
```

</div>
<div id="tabs-11-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-11-python-tab" data-language="python">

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
    "threatprotection:ruleset",
    params={"_return_fields": "_ref,name,comment,is_factory_reset_enabled", "_max_results": 10},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-11-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-11-powershell-tab" data-language="powershell">

```powershell
$HostName = $env:WAPI_HOST
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)
$Uri = "https://$HostName/wapi/v2.13.7/threatprotection:ruleset?_return_fields=_ref%2Cname%2Ccomment%2Cis_factory_reset_enabled&_max_results=10"
Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' }
```

</div>
<div id="tabs-11-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-11-go-tab" data-language="go">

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

    object := newWAPIObject("threatprotection:ruleset", []string{"_ref", "name", "comment", "is_factory_reset_enabled"}, nil)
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
<div id="tabs-11-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-11-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/threatprotection:ruleset", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "_ref,name,comment,is_factory_reset_enabled"), ("_max_results", "25")])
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

The read query returns ruleset metadata. Approved update workflows should be validated through ruleset/profile/member reads after the file operation completes.

## Troubleshooting

If rule data is absent, confirm that the Grid has the relevant security features licensed and enabled. If an update file is rejected, verify the bundle version and use the exact function fields documented under `fileop`.

Related references: [threatprotection:ruleset](/reference/objects/threatprotection-ruleset/), [threatprotection:rule](/reference/objects/threatprotection-rule/), [threatprotection:grid:rule](/reference/objects/threatprotection-grid-rule/), [threatprotection:profile](/reference/objects/threatprotection-profile/), [member:threatprotection](/reference/objects/member-threatprotection/), and [fileop](/reference/objects/fileop/).
