---
layout: "layouts/object.njk"
title: "dtc : DTC object."
objectName: "dtc"
objectTitle: "DTC object"
description: "This object can be used to control the DTC functionality of the appliance."
sourcePath: "objects/dtc.html"
permalink: "/reference/objects/dtc/index.html"
---

<span id="module-dtc"></span><span id="dtc-dtc-object"></span>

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
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

This object has no required create fields documented in the source reference, or creation is not supported.

## Fields

The legacy reference does not document object member fields for this object.

<div class="callout info"><strong>Function calls:</strong> Call object functions with <code>POST</code> and the method-specific <code>_function</code> option. Supply documented input fields either as query arguments or in the request body, but not both. See the <a href="/getting-started/methods/#function-calls">function-call method guide</a> for the general request pattern; the function sections below remain the authoritative source for object-specific inputs, outputs, and restrictions.</div>

<section id="function-calls">
<h2>Function Calls</h2>
<section id="add-certificate">
<a id="dtc-add-certificate"></a><h3>add_certificate</h3>
<p>This function is used to upload a DTC certificate.
See the file uploading sample code in the manual
<a href="/reference/legacy-curl-samples/#samplecode-upload">here</a> and <a href="#legacy-link">the fileop object</a> for more information.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>token</strong> ( String. ). This parameter is mandatory.
The token returned by <a href="/reference/objects/fileop/#fileop-uploadinit">the uploadinit function call in object fileop</a>.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="dtc-get-object-grid-state">
<a id="dtc-dtc-get-object-grid-state"></a><h3>dtc_get_object_grid_state</h3>
<p>As we need to get the information about availability status
per DTC grid members this function helps to get such data
by DTC object reference link.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>dtc_object</strong> ( String. ). This parameter is mandatory.
Displays the list of enabled/disabled grid members for specified object.</p>
<p><strong>Output fields</strong></p>
<p><strong>disabled_on</strong> ( String array. )
List of DTC grid members where specified DTC object is disabled.
The default value is “[]”.</p>
<p><strong>enabled_on</strong> ( String array. )
List of DTC grid members where specified DTC object is enabled.
The default value is “[]”.</p>
</section>
<section id="dtc-object-disable">
<a id="dtc-dtc-object-disable"></a><h3>dtc_object_disable</h3>
<p>Handles the Disable button action separately instead of
updating the DTC object</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>delayed_disable</strong> ( Bool. ). This parameter is mandatory.
Flag for postponing disable action after some time.</p>
<p><strong>delayed_disable_time</strong> ( Unsigned integer. ). This parameter is mandatory.
Time delay in seconds which will disable for given/specified time.</p>
<p><strong>disable_health_monitoring</strong> ( Bool. ). This parameter is mandatory.
Flag for disabling health monitoring activities for
DTC object related health checks during the disable action</p>
<p><strong>disable_on</strong> ( String array. ). This parameter is mandatory.
List of DTC grid members where to perform the
disable action for specified DTC object
The default value is “[]”.</p>
<p><strong>disable_timeframe</strong> ( String. Valid values are: “UNTIL_MANUAL_ENABLING”, “UNTIL_DNS_RESTART”, “FOR_SPECIFIED_TIME” ). This parameter is mandatory.
Options for how to perform disable action/operation.</p>
<p><strong>dtc_object</strong> ( String. ). This parameter is mandatory.
The specified LBDN or DTC pool or DTC server for disabling</p>
<p><strong>specific_time_disable</strong> ( Unsigned integer. ). This parameter is mandatory.
Time value to disable for specific period and get the object
back online after it</p>
<p><strong>Output fields</strong></p>
<p><strong>failback_status</strong> ( String. Valid values are: “FAILED”, “SUCCESS” )
The overall status</p>
</section>
<section id="dtc-object-enable">
<a id="dtc-dtc-object-enable"></a><h3>dtc_object_enable</h3>
<p>Handles the Enable button action separately instead of
updating the DTC object</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>dtc_object</strong> ( String. ). This parameter is mandatory.
The specified LBDN or DTC pool or DTC server for enabling.</p>
<p><strong>enable_on</strong> ( String array. ). This parameter is mandatory.
List of DTC grid members where to perform the enable action
for specified DTC object.
The default value is “[]”.</p>
<p><strong>Output fields</strong></p>
<p><strong>failback_status</strong> ( String. Valid values are: “FAILED”, “SUCCESS” )
The overall status</p>
</section>
<section id="generate-ea-topology-db">
<a id="dtc-generate-ea-topology-db"></a><h3>generate_ea_topology_db</h3>
<p>This function is used to generate Topology database
using Infoblox extensible attributes attached to DHCP
object (Network Container, Network, Range).</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="import-maxminddb">
<a id="dtc-import-maxminddb"></a><h3>import_maxminddb</h3>
<p>This function is used to upload a new Topology DB to Grid Master.
See the file uploading sample code in the manual
<a href="/reference/legacy-curl-samples/#samplecode-upload">here</a> and <a href="#legacy-link">the fileop object</a> for more information.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>token</strong> ( String. ). This parameter is mandatory.
The token returned by <a href="/reference/objects/fileop/#fileop-uploadinit">the uploadinit function call in object fileop</a>.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="query">
<a id="dtc-query"></a><h3>query</h3>
<p>Performs a DTC query on a member as though it had come in through DNS
and returns the results. DNS service must be running on the target
member for this function to succeed.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>address</strong> ( String. ). This parameter is mandatory.
An ostensible source address, IPv4 or IPv6.</p>
<p><strong>lbdn</strong> ( String. ). This parameter is mandatory.
The specific LBDN to query.</p>
<p><strong>member</strong> ( String. ). This parameter is mandatory.
The member to query on.</p>
<p><strong>qname</strong> ( String. ). This parameter is mandatory.
Fully-qualified DNS query name..</p>
<p><strong>type</strong> ( String. Valid values are: “A”, “AAAA”, “NAPTR”, “CNAME”, “SRV” ). This parameter is mandatory.
The type of desired results.</p>
<p><strong>Output fields</strong></p>
<p><strong>records</strong> ( A/An <a href="/reference/structs/#struct-dtc-query-result">Query records</a> struct array. )
The records array with result of a query call.</p>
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

This object exposes function calls rather than standard CRUD operations. The example calls `add_certificate`; replace placeholder values with the function-specific input documented below.

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-130-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-130-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-130-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-130-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-130-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-130-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-130-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-130-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-130-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-130-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-130-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-130-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-130-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-130-curl-tab" data-language="curl">

```bash
# Function calls use POST with the _function query option.
# Replace payload values with inputs documented for this function.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request POST   --data '{   "token": "<token>" }'   "https://${WAPI_HOST}/wapi/v2.13.7/dtc?_function=add_certificate"
```

</div>
<div id="tabs-130-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-130-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Function calls use POST with _function in the query string.
payload='{   "token": "<token>" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request POST   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/dtc?_function=add_certificate"
```

</div>
<div id="tabs-130-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-130-python-tab" data-language="python">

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
  "token": "<token>"
}

response = wapi.post(
    "dtc",
    params={"_function": "add_certificate"},
    json=payload,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-130-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-130-powershell-tab" data-language="powershell">

```powershell
# Function calls use POST with _function in the query string.
$Body = @'
{
  "token": "<token>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/dtc?_function=add_certificate"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-130-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-130-go-tab" data-language="go">

<div class="callout warning"><strong>Go client limitation:</strong> This Go tab is intentionally not a code block for function call add_certificate. The documented <code>github.com/infobloxopen/infoblox-go-client/v2</code> connector supports object CRUD, but the reviewed v2.12.0 client does not expose a verified helper for this WAPI pattern in the target WAPI <code>v2.13.7</code> documentation set. Use one of the executable non-Go examples, the OpenAPI Explorer, or add and compile-check a verified v2-client mapping before publishing executable Go code for this case.</div>

</div>
<div id="tabs-130-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-130-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/dtc?_function=add_certificate", host);
    let payload: Value = serde_json::from_str(r#"{
  "token": "<token>"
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
