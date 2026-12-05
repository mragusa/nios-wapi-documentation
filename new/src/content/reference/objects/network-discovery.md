---
layout: "layouts/object.njk"
title: "network_discovery : Network discovery object."
objectName: "network_discovery"
objectTitle: "Network discovery object"
description: "This object can be used to control the network discovery process."
sourcePath: "objects/network_discovery.html"
permalink: "/reference/objects/network-discovery/index.html"
---

<span id="module-network_discovery"></span><span id="network-discovery-network-discovery-object"></span>

## Object reference

<p>This object cannot be retrieved from the appliance, hence it does not
support references.</p>

## Endpoints

The legacy reference does not document standard REST operations for this object. Use the object-specific Function Calls section or the parent-object response that returns this object.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Read (retrieve)</p></li>
<li><p>Modify (update)</p></li>
<li><p>Permissions</p></li>
<li><p>Global search (searches via <a href="#legacy-link">the search object</a>)</p></li>
<li><p>Scheduling</p></li>
<li><p>CSV export</p></li>
</ul>

## Required fields for create

This object has no required create fields documented in the source reference, or creation is not supported.

## Fields

The legacy reference does not document object member fields for this object.

<div class="callout info"><strong>Function calls:</strong> Call object functions with <code>POST</code> and the method-specific <code>_function</code> option. Supply documented input fields either as query arguments or in the request body, but not both. See the <a href="/getting-started/methods/#function-calls">function-call method guide</a> for the general request pattern; the function sections below remain the authoritative source for object-specific inputs, outputs, and restrictions.</div>

<section id="function-calls">
<h2>Function Calls</h2>
<section id="clear-discovery-data">
<a id="network-discovery-clear-discovery-data"></a><h3>clear_discovery_data</h3>
<dl>
<dt>Reset the discovery data on all discovered or converted</dt><dd><p>objects.</p>
</dd>
</dl>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>ip_address</strong> ( String. )
IP address to be cleared. This parameter is mandatory if scope is
‘IP_ADDRESS’.</p>
<p><strong>network</strong> ( String. )
Network containing IP objects to be cleared. This parameter is
mandatory if scope is ‘NETWORK’ or ‘IP_ADDRESS’.</p>
<p><strong>network_view</strong> ( String. )
Network view name containing IP objects to be cleared. This
parameter is optional (‘default’ network view is used by default).</p>
<p><strong>scope</strong> ( String. Valid values are: “GLOBAL”, “TENANT”, “NETWORK”, “IP_ADDRESS”, “VDISCOVERY_TASK” ). This parameter is mandatory.
Discovery data scope to clear.</p>
<p><strong>tenant</strong> ( String. )
Tenant containing the IP objects to be cleared. This parameter is
mandatory if scope is ‘TENANT’.</p>
<p><strong>usage</strong> ( String. Valid values are: “UNMANAGED”, “MANAGED”, “ALL” )
Discovery data usage to clear. The value ‘ALL’ is allowed only
for the ‘VDISCOVERY_TASK’ scope.
The default value is “MANAGED”.</p>
<p><strong>vdiscovery_task</strong> ( String. )
VDiscoveryTask containing the IP objects to be cleared. This
parameter is mandatory if scope is ‘VDISCOVERY_TASK’.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
</section>

## Examples


### Read or search example

This object does not support standard read/search operations in the legacy reference.

### Regular-expression search

Field capability evidence here is from the **WAPI 2.13.7 legacy source snapshot**; migration to 2.14 has not yet been validated. Per-field documented search modifiers are authoritative.

See [Search and inheritance](/getting-started/search-and-inheritance/) for shared guidance. A search may return multiple instances of this object type; it is not a cross-object-type search.

Never use regex as an unchecked mutation target. Review all results, verify each intended object's identity and permissions, and use its explicit `_ref` only for separately approved changes.

No regex-capable search field is established by this source snapshot.

Use only the read operations explicitly documented for this object; no executable regex request is inferred.

### Create example

This object is documented as not supporting create operations in the current WAPI reference.

### Update example

This object is documented as not supporting update operations in the current WAPI reference.

### Delete example

This object is documented as not supporting delete operations in the current WAPI reference.

### Function call example

This object exposes function calls rather than standard CRUD operations. The example calls `clear_discovery_data`; replace placeholder values with the function-specific input documented below.

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-432-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-432-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-432-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-432-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-432-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-432-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-432-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-432-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-432-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-432-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-432-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-432-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-432-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-432-curl-tab" data-language="curl">

```bash
# Function calls use POST with the _function query option.
# Replace payload values with inputs documented for this function.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request POST   --data '{   "ip_address": "<ip_address>",   "network": "<network>",   "network_view": "<network_view>",   "scope": "<scope>" }'   "https://${WAPI_HOST}/wapi/v2.13.7/network_discovery?_function=clear_discovery_data"
```

</div>
<div id="tabs-432-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-432-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Function calls use POST with _function in the query string.
payload='{   "ip_address": "<ip_address>",   "network": "<network>",   "network_view": "<network_view>",   "scope": "<scope>" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request POST   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/network_discovery?_function=clear_discovery_data"
```

</div>
<div id="tabs-432-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-432-python-tab" data-language="python">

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

# Function calls use POST with _function in the query string.
# Replace payload values with inputs documented for this function.
payload = {
  "ip_address": "<ip_address>",
  "network": "<network>",
  "network_view": "<network_view>",
  "scope": "<scope>"
}

response = wapi.post(
    "network_discovery",
    params={"_function": "clear_discovery_data"},
    json=payload,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-432-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-432-powershell-tab" data-language="powershell">

```powershell
# Function calls use POST with _function in the query string.
$Body = @'
{
  "ip_address": "<ip_address>",
  "network": "<network>",
  "network_view": "<network_view>",
  "scope": "<scope>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/network_discovery?_function=clear_discovery_data"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-432-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-432-go-tab" data-language="go">

<div class="callout warning"><strong>Go client limitation:</strong> This Go tab is intentionally not a code block for function call clear_discovery_data. The documented <code>github.com/infobloxopen/infoblox-go-client/v2</code> connector supports object CRUD, but the reviewed v2.12.0 client does not expose a verified helper for this WAPI pattern in the target WAPI <code>v2.13.7</code> documentation set. Use one of the executable non-Go examples, the OpenAPI Explorer, or add and compile-check a verified v2-client mapping before publishing executable Go code for this case.</div>

</div>
<div id="tabs-432-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-432-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/network_discovery?_function=clear_discovery_data", host);
    let payload: Value = serde_json::from_str(r#"{
  "ip_address": "<ip_address>",
  "network": "<network>",
  "network_view": "<network_view>",
  "scope": "<scope>"
}"#)?;

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .post(url)
        .basic_auth(username, Some(password))
        .header("Accept", "application/json")
        .json(&payload)
        .send()?
        .error_for_status()?;

    let body: Value = response.json().unwrap_or_else(|_| json!({}));
    println!("{}", serde_json::to_string_pretty(&body)?);
    Ok(())
}
```

</div>
</div>


## Usage guidance

### Success response

The legacy reference does not document standard CRUD responses for this object. Function-only objects return the object-specific function response documented in the Function Calls section. Objects that are returned only as nested data use the response format of the parent object that returns them.

### Error guidance

| Status | Common Cause | Action |
|---|---|---|
| 400 | Invalid field, invalid search modifier, malformed JSON, or unsupported operation. | Check field names, required fields, and object restrictions. |
| 401 | Missing or incorrect credentials. | Verify authentication variables and account status. |
| 403 | User lacks permission for this object or operation. | Review WAPI user permissions. |
| 404 | Object reference was not found. | Search again and use the returned `_ref`. |
| 500 | Appliance-side failure. | Retry if safe and collect the returned error body for troubleshooting. |

### Pagination, filtering, and return fields

Use `_return_fields` to restrict fields, `_return_fields+` to add fields, `_max_results` to limit results, and `_paging=1&_return_as_object=1` for large result sets.

### Object reference handling

The legacy reference does not support standard object-reference read, update, or delete operations for this object. Use the documented collection query, search-only, or request-body behavior instead.
