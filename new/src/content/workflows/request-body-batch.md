---
layout: "layouts/page.njk"
title: "Batch Requests"
description: "Use the request object for multi-step workflows."
section: "Guide"
---
The `request` object can execute a sequence of WAPI operations and pass state between steps. Use it when a workflow needs to find a reference and then update that object in one POST to `/request`.

## Goal

Use `STATE:ASSIGN`, `GET`, `assign_state`, `PUT`, and `STATE:DISPLAY` to update the comment on a test `record:host` object.

## Before you start

Use a host record that is safe to modify. This workflow updates the record comment and does not delete or restore the previous value.

Required environment variables:

| Variable | Purpose |
| --- | --- |
| `WAPI_HOST` | Appliance host name or address. |
| `WAPI_USERNAME` | WAPI user name. |
| `WAPI_PASSWORD` | WAPI password. |
| `WAPI_HOST_RECORD_NAME` | Required existing `record:host` name to update. |

## Step 1: Seed Request State

The first request item uses `STATE:ASSIGN` to store the host name once. Later items read it with `##STATE:host_name:##`.

## Step 2: Find The Host Reference

The `GET` item searches `record:host`, enables substitution, and copies the returned `_ref` into `host_ref` with `assign_state`. The item uses `discard: true` so the intermediate search result does not appear in the final response.

## Step 3: Update Using The Saved Reference

The `PUT` item sets `object` to `##STATE:host_ref:##`, updates the comment, and stores the returned comment in `updated_comment`.

## Step 4: Display Final State

The final `STATE:DISPLAY` item returns the state object so clients can verify which record was updated.

## Complete example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-6-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-6-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-6-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-6-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-6-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-6-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-6-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-6-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-6-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-6-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-6-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-6-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-6-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-6-curl-tab" data-language="curl">

```bash
set -euo pipefail

: "$WAPI_HOST"
: "$WAPI_USERNAME"
: "$WAPI_PASSWORD"
: "$WAPI_HOST_RECORD_NAME"

payload=$(cat <<JSON
[
  {
    "method": "STATE:ASSIGN",
    "data": {
      "host_name": "$WAPI_HOST_RECORD_NAME"
    }
  },
  {
    "method": "GET",
    "object": "record:host",
    "data": {
      "name": "##STATE:host_name:##"
    },
    "args": {
      "_return_fields": "_ref,name,comment"
    },
    "assign_state": {
      "host_ref": "_ref"
    },
    "enable_substitution": true,
    "discard": true
  },
  {
    "method": "PUT",
    "object": "##STATE:host_ref:##",
    "data": {
      "comment": "Updated by WAPI batch workflow"
    },
    "args": {
      "_return_fields": "comment"
    },
    "assign_state": {
      "updated_comment": "comment"
    },
    "enable_substitution": true,
    "discard": true
  },
  {
    "method": "STATE:DISPLAY"
  }
]
JSON
)

curl --fail-with-body --show-error --silent   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request POST   --data "$payload"   "https://$WAPI_HOST/wapi/v2.13.7/request"
```

</div>
<div id="tabs-6-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-6-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

: "$WAPI_HOST"
: "$WAPI_USERNAME"
: "$WAPI_PASSWORD"
: "$WAPI_HOST_RECORD_NAME"

payload=$(cat <<JSON
[
  {
    "method": "STATE:ASSIGN",
    "data": {
      "host_name": "$WAPI_HOST_RECORD_NAME"
    }
  },
  {
    "method": "GET",
    "object": "record:host",
    "data": {
      "name": "##STATE:host_name:##"
    },
    "args": {
      "_return_fields": "_ref,name,comment"
    },
    "assign_state": {
      "host_ref": "_ref"
    },
    "enable_substitution": true,
    "discard": true
  },
  {
    "method": "PUT",
    "object": "##STATE:host_ref:##",
    "data": {
      "comment": "Updated by WAPI batch workflow"
    },
    "args": {
      "_return_fields": "comment"
    },
    "assign_state": {
      "updated_comment": "comment"
    },
    "enable_substitution": true,
    "discard": true
  },
  {
    "method": "STATE:DISPLAY"
  }
]
JSON
)

curl --fail-with-body --show-error --silent   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --header "Content-Type: application/json"   --request POST   --data "$payload"   "https://$WAPI_HOST/wapi/v2.13.7/request"
```

</div>
<div id="tabs-6-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-6-python-tab" data-language="python">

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

payload = [
  {
    "method": "STATE:ASSIGN",
    "data": {
      "host_name": os.environ["WAPI_HOST_RECORD_NAME"]
    }
  },
  {
    "method": "GET",
    "object": "record:host",
    "data": {
      "name": "##STATE:host_name:##"
    },
    "args": {
      "_return_fields": "_ref,name,comment"
    },
    "assign_state": {
      "host_ref": "_ref"
    },
    "enable_substitution": True,
    "discard": True
  },
  {
    "method": "PUT",
    "object": "##STATE:host_ref:##",
    "data": {
      "comment": "Updated by WAPI batch workflow"
    },
    "args": {
      "_return_fields": "comment"
    },
    "assign_state": {
      "updated_comment": "comment"
    },
    "enable_substitution": True,
    "discard": True
  },
  {
    "method": "STATE:DISPLAY"
  }
]

response = wapi.post("request", json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-6-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-6-powershell-tab" data-language="powershell">

```powershell
$HostName = $env:WAPI_HOST
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)
$HostRecordName = $env:WAPI_HOST_RECORD_NAME

$Body = @'
[
  {
    "method": "STATE:ASSIGN",
    "data": {
      "host_name": "wapi-workflow.example.com"
    }
  },
  {
    "method": "GET",
    "object": "record:host",
    "data": {
      "name": "##STATE:host_name:##"
    },
    "args": {
      "_return_fields": "_ref,name,comment"
    },
    "assign_state": {
      "host_ref": "_ref"
    },
    "enable_substitution": true,
    "discard": true
  },
  {
    "method": "PUT",
    "object": "##STATE:host_ref:##",
    "data": {
      "comment": "Updated by WAPI batch workflow"
    },
    "args": {
      "_return_fields": "comment"
    },
    "assign_state": {
      "updated_comment": "comment"
    },
    "enable_substitution": true,
    "discard": true
  },
  {
    "method": "STATE:DISPLAY"
  }
]
'@ -replace 'wapi-workflow.example.com', $HostRecordName

Invoke-RestMethod -Method Post -Uri "https://$HostName/wapi/v2.13.7/request" -Credential $Credential -ContentType 'application/json' -Body $Body
```

</div>
<div id="tabs-6-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-6-go-tab" data-language="go">

```go
package main

import (
    "fmt"
    "os"
    "strings"

    ibclient "github.com/infobloxopen/infoblox-go-client/v2"
)

func envDefault(name, fallback string) string {
    if value := strings.TrimSpace(os.Getenv(name)); value != "" {
        return value
    }
    return fallback
}

func newConnector() (*ibclient.Connector, error) {
    hostConfig := ibclient.HostConfig{Scheme: envDefault("WAPI_SCHEME", "https"), Host: os.Getenv("WAPI_HOST"), Version: envDefault("WAPI_VERSION", "2.13.7"), Port: envDefault("WAPI_PORT", "443")}
    authConfig := ibclient.AuthConfig{Username: os.Getenv("WAPI_USERNAME"), Password: os.Getenv("WAPI_PASSWORD")}
    transportConfig := ibclient.NewTransportConfig(envDefault("WAPI_SSL_VERIFY", "true"), 30, 10)
    return ibclient.NewConnector(hostConfig, authConfig, transportConfig, &ibclient.WapiRequestBuilder{}, &ibclient.WapiHttpRequestor{})
}

func main() {
    conn, err := newConnector()
    if err != nil {
        panic(err)
    }
    defer conn.Logout()

    req := ibclient.NewMultiRequest([]*ibclient.RequestBody{
        {
            Method: "GET",
            Object: "grid",
            Args:   map[string]string{"_return_fields": "name"},
        },
    })
    objMgr := ibclient.NewObjectManager(conn, "wapi-docs-example", "")
    result, err := objMgr.(*ibclient.ObjectManager).CreateMultiObject(req)
    if err != nil {
        panic(err)
    }
    fmt.Printf("%+v\n", result)
}
```

</div>
<div id="tabs-6-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-6-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let host_record_name = env::var("WAPI_HOST_RECORD_NAME")?;
    let payload = json!([
        {"method": "STATE:ASSIGN", "data": {"host_name": host_record_name}},
        {"method": "GET", "object": "record:host", "data": {"name": "##STATE:host_name:##"}, "args": {"_return_fields": "_ref,name,comment"}, "assign_state": {"host_ref": "_ref"}, "enable_substitution": true, "discard": true},
        {"method": "PUT", "object": "##STATE:host_ref:##", "data": {"comment": "Updated by WAPI batch workflow"}, "args": {"_return_fields": "comment"}, "assign_state": {"updated_comment": "comment"}, "enable_substitution": true, "discard": true},
        {"method": "STATE:DISPLAY"}
    ]);

    let result: Value = Client::builder().timeout(Duration::from_secs(30)).build()?
        .post(format!("https://{}/wapi/v2.13.7/request", host))
        .basic_auth(username, Some(password))
        .header("Accept", "application/json")
        .json(&payload)
        .send()?.error_for_status()?.json()?;
    println!("{}", serde_json::to_string_pretty(&result)?);
    Ok(())
}
```

</div>
</div>

## Expected result

The response contains the state object, including `host_name`, `host_ref`, and `updated_comment`. Intermediate items marked with `discard: true` are not returned separately.

## Troubleshooting

If the batch fails at the `GET` item, verify `WAPI_HOST_RECORD_NAME` exactly matches an existing host record. If substitution does not occur, confirm `enable_substitution: true` is present on each item that uses `##STATE:...:##` tokens.

Related references: [request](/reference/objects/request/) and [Request Body Samples](/reference/request-body-samples/).
