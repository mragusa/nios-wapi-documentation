---
layout: "layouts/page.njk"
title: "File Upload Workflow"
description: "Upload a file with uploadinit and a purpose-specific fileop function."
section: "Guide"
---
Use this workflow when a WAPI operation requires a staged file upload. The common pattern is `fileop?_function=uploadinit`, upload the file to the returned URL as-is, then call the purpose-specific upload function with the returned token.

## Goal

Initialize an upload, transfer the local file to the appliance-provided URL, and finalize the upload with a safe CSV import dry run.

## Before you start

Use a disposable file and choose the finalization function that matches the file purpose. The examples use `csv_import` with `action=TEST`, `operation=REPLACE`, and `doimport=false` for the documented dry-run combination. Confirm the file format and function-specific parameters before using another upload function.

Required environment variables:

| Variable | Purpose |
| --- | --- |
| `WAPI_HOST` | Appliance host name or address. |
| `WAPI_USERNAME` | WAPI user name. |
| `WAPI_PASSWORD` | WAPI password. |
| `WAPI_UPLOAD_FILE` | Local file to upload. Use a non-production test file. |

## Step 1: Initialize The Upload

Call `fileop?_function=uploadinit` and parse the returned `token` and `url` fields.

## Step 2: Upload To The Returned URL

Send the file to the returned upload URL exactly as provided by the appliance. Do not decode, rewrite, or rebuild the URL.

## Step 3: Finalize With The Target Function

Call the purpose-specific function, such as `csv_import`, `update_licenses`, `uploadcertificate`, `setfiledest`, `setmemberdata`, or `update_atp_ruleset`, and pass the token field expected by that function.

## Step 4: Verify Completion Or Cleanup

For import-style workflows, poll the returned task object when the function returns one. For download-style workflows, call `downloadcomplete` after retrieving the returned file URL.

## Complete example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-7-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-7-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-7-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-7-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-7-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-7-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-7-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-7-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-7-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-7-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-7-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-7-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-7-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-7-curl-tab" data-language="curl">

```bash
set -euo pipefail

: "$WAPI_HOST"
: "$WAPI_USERNAME"
: "$WAPI_PASSWORD"
: "$WAPI_UPLOAD_FILE"

base_url="https://$WAPI_HOST/wapi/v2.13.7"
upload_filename=$(basename "$WAPI_UPLOAD_FILE")
init_body=$(printf '{"filename":"%s"}' "$upload_filename")
init_response=$(curl --fail-with-body --show-error --silent   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --header "Content-Type: application/json"   --request POST   --data "$init_body"   "$base_url/fileop?_function=uploadinit")

upload_url=$(printf '%s' "$init_response" | python3 -c 'import json,sys; print(json.load(sys.stdin)["url"])')
token=$(printf '%s' "$init_response" | python3 -c 'import json,sys; print(json.load(sys.stdin)["token"])')
curl --fail-with-body --show-error --silent --request POST --form "file=@$WAPI_UPLOAD_FILE" "$upload_url"

finalize_body=$(printf '{"token":"%s","action":"TEST","operation":"REPLACE","doimport":false}' "$token")
# Example finalization for CSV dry-run import. Use the purpose-specific upload function for your file type.
curl --fail-with-body --show-error --silent   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --header "Content-Type: application/json"   --request POST   --data "$finalize_body"   "$base_url/fileop?_function=csv_import"
```

</div>
<div id="tabs-7-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-7-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

: "$WAPI_HOST"
: "$WAPI_USERNAME"
: "$WAPI_PASSWORD"
: "$WAPI_UPLOAD_FILE"

base_url="https://$WAPI_HOST/wapi/v2.13.7"
upload_filename=$(basename "$WAPI_UPLOAD_FILE")
init_body=$(printf '{"filename":"%s"}' "$upload_filename")
init_response=$(curl --fail-with-body --show-error --silent   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --header "Content-Type: application/json"   --request POST   --data "$init_body"   "$base_url/fileop?_function=uploadinit")

read_upload_field() {
  python3 -c 'import json,sys; print(json.load(sys.stdin)[sys.argv[1]])' "$1"
}

upload_url=$(printf '%s' "$init_response" | read_upload_field url)
token=$(printf '%s' "$init_response" | read_upload_field token)
curl --fail-with-body --show-error --silent --request POST --form "file=@$WAPI_UPLOAD_FILE" "$upload_url"

finalize_body=$(printf '{"token":"%s","action":"TEST","operation":"REPLACE","doimport":false}' "$token")
curl --fail-with-body --show-error --silent   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --header "Content-Type: application/json"   --request POST   --data "$finalize_body"   "$base_url/fileop?_function=csv_import"
```

</div>
<div id="tabs-7-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-7-python-tab" data-language="python">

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

# file_upload wraps uploadinit, upload transfer, and token retrieval.
token = wapi.file_upload(os.environ["WAPI_UPLOAD_FILE"])
if not token:
    raise SystemExit("File upload did not return a token")

# Example finalization for CSV dry-run import. Use the purpose-specific upload
# function for your file type.
finalize = wapi.post(
    "fileop",
    params={"_function": "csv_import"},
    json={"token": token, "action": "TEST", "operation": "REPLACE", "doimport": False},
)
finalize.raise_for_status()
print(finalize.json())
```

</div>
<div id="tabs-7-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-7-powershell-tab" data-language="powershell">

```powershell
$HostName = $env:WAPI_HOST
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)
$UploadFile = $env:WAPI_UPLOAD_FILE
$BaseUri = "https://$HostName/wapi/v2.13.7"

$InitBody = @{ filename = [IO.Path]::GetFileName($UploadFile) } | ConvertTo-Json
$Init = Invoke-RestMethod -Method Post -Uri "$BaseUri/fileop?_function=uploadinit" -Credential $Credential -ContentType 'application/json' -Body $InitBody
Invoke-RestMethod -Method Post -Uri $Init.url -Form @{ file = Get-Item $UploadFile }

$FinalizeBody = @{ token = $Init.token; action = 'TEST'; operation = 'REPLACE'; doimport = $false } | ConvertTo-Json
Invoke-RestMethod -Method Post -Uri "$BaseUri/fileop?_function=csv_import" -Credential $Credential -ContentType 'application/json' -Body $FinalizeBody
```

</div>
<div id="tabs-7-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-7-go-tab" data-language="go">

<div class="callout warning"><strong>Go client limitation:</strong> This Go tab is intentionally not a code block for fileop uploadinit and upload finalization workflow. The documented <code>github.com/infobloxopen/infoblox-go-client/v2</code> connector supports object CRUD, but the reviewed v2.12.0 client does not expose a verified helper for this WAPI pattern in the target WAPI <code>v2.13.7</code> documentation set. Use one of the executable non-Go examples, the OpenAPI Explorer, or add and compile-check a verified v2-client mapping before publishing executable Go code for this case.</div>

</div>
<div id="tabs-7-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-7-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::json;
use std::env;
use std::path::Path;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let upload_file = env::var("WAPI_UPLOAD_FILE")?;
    let filename = Path::new(&upload_file).file_name().and_then(|v| v.to_str()).unwrap_or("import_file");

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let upload: serde_json::Value = client
        .post(format!("https://{}/wapi/v2.13.7/fileop", host))
        .basic_auth(username, Some(password))
        .query(&[("_function", "uploadinit")])
        .json(&json!({"filename": filename}))
        .send()?
        .error_for_status()?
        .json()?;
    println!("Upload URL: {}", upload["url"]);
    println!("Finalize with token: {}", upload["token"]);
    Ok(())
}
```

</div>
</div>

## Expected result

The initialization call returns a temporary upload URL and token. The final function consumes the token; upload functions do not reuse the token after completion.

## Troubleshooting

If finalization fails, confirm that the uploaded file type matches the selected function and that the token field name matches that function's documentation. Some functions use names other than `token`, such as `client_credentials_token`.

Related references: [fileop](/reference/objects/fileop/), [csvimporttask](/reference/objects/csvimporttask/), and [Legacy cURL Samples](/reference/legacy-curl-samples/#samplecode-upload).
