---
layout: "layouts/object.njk"
title: "discovery : Discovery object."
objectName: "discovery"
objectTitle: "Discovery object"
description: "This object can be used to control the Network Insight functionality of the appliance."
sourcePath: "objects/discovery.html"
permalink: "/reference/objects/discovery/index.html"
---

<span id="module-discovery"></span><span id="discovery-discovery-object"></span>

## Object reference

<p>This object cannot be retrieved from the appliance, hence it does not
support references.</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| None documented | Not applicable | The legacy reference does not document standard REST operations for this object. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.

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
<section id="clear-network-port-assignment">
<a id="discovery-clear-network-port-assignment"></a><h3>clear_network_port_assignment</h3>
<p>This function is used to clear a network port assignment on a device.</p>
<p>This function must always be executed as a scheduled task.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>network_deprovision_info</strong> ( A/An <a href="/reference/structs/#struct-discovery-networkdeprovisioninfo">Network Deprovision Info</a> struct array. ). This parameter is mandatory.
The list of Network Deprovision Info structs, which contains
information about interface and network for de-provisioning.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="control-switch-port">
<a id="discovery-control-switch-port"></a><h3>control_switch_port</h3>
<p>This function is used to configure the interface of a given switch
device.</p>
<p>This function is used for both the Port Configuration and Device
Interface Port Control for the IPAM IP Address object.</p>
<p>This function must always be executed as a scheduled task.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>port_configs</strong> ( A/An <a href="/reference/structs/#struct-discovery-port-control-info">Port Control info</a> struct array. ). This parameter is mandatory.
The list of port control configuration information.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="discovery-data-conversion">
<a id="discovery-discovery-data-conversion"></a><h3>discovery_data_conversion</h3>
<p>Use this function to convert multiple unmanaged objects into
managed objects.</p>
<p>You can execute this function as a scheduled task.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>addresses</strong> ( An array of the following objects: <a href="#legacy-link">ipv4address</a>, <a href="#legacy-link">ipv6address</a>. ). This parameter is mandatory.
The list of IPv4 and IPv6 addresses, referring to the
unmanaged Discovery Data.</p>
<p><strong>attributes</strong> ( A/An <a href="/reference/structs/#struct-discovery-conversion-attributes">Discovery Data Conversion attributes</a> struct. )
The set of attributes that will override the
default values of the target objects.
The default value is “{}”.</p>
<p><strong>extensible_attributes</strong> ( String. )
The set of extensible attributes that will be associated
with the target objects.
The default value is “{}”.</p>
<p><strong>type</strong> ( String. Valid values are: “HOST_RECORD”, “FIXED_ADDRESS”, “IPV6_FIXED_ADDRESS”, “A_AND_PTR_RECORD”, “AAAA_AND_PTR_RECORD” ). This parameter is mandatory.
The record type of the target objects.</p>
<p><strong>Output fields</strong></p>
<p><strong>results</strong> ( A/An <a href="/reference/structs/#struct-discovery-discoverydataconversionresult">Discovery Data Conversion result</a> struct array. )
The list of Discovery Data conversion results for each
processed object.</p>
</section>
<section id="get-device-support-info">
<a id="discovery-get-device-support-info"></a><h3>get_device_support_info</h3>
<p>Use this function to get such information about device as device
support statuses and device support info.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>device</strong> ( String. ). This parameter is mandatory.
A reference of the device for which device support information
should be retrieved.</p>
<p><strong>Output fields</strong></p>
<p><strong>device_data_collection_status</strong> ( A/An <a href="/reference/structs/#struct-discovery-devicedatacollectionstatus">Device Data Collection Status struct</a> struct array. )
Array of device data statuses.</p>
<p><strong>device_support_info</strong> ( A/An <a href="/reference/structs/#struct-discovery-devicesupportinfo">Device Support Info struct</a> struct array. )
Array of device support info.</p>
</section>
<section id="get-job-devices">
<a id="discovery-get-job-devices"></a><h3>get_job_devices</h3>
<p>This function is used to get the list of devices on which the Network
Insight job is being processed.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>task</strong> ( String. ). This parameter is mandatory.
The scheduled task reference of the Network Insight job.</p>
<p><strong>Output fields</strong></p>
<p><strong>devices</strong> ( A/An <a href="#legacy-link">discovery:device</a> object array. )
The list of the devices on which jobs are executing.</p>
</section>
<section id="get-job-process-details">
<a id="discovery-get-job-process-details"></a><h3>get_job_process_details</h3>
<p>This function is used to get Network Insight job proecssing logs for a
given task.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>device</strong> ( String. ). This parameter is mandatory.
A reference to a RESTful API Device object.</p>
<p><strong>start_line</strong> ( Unsigned integer. ). This parameter is mandatory.
The start line of the stream.</p>
<p><strong>task</strong> ( String. ). This parameter is mandatory.
The scheduled task reference of the Network Insight job.</p>
<p><strong>Output fields</strong></p>
<p><strong>details</strong> ( A/An <a href="/reference/structs/#struct-discovery-jobprocessdetails">Discovery Job Process Details</a> struct. )
The job process details.</p>
</section>
<section id="import-device-support-bundle">
<a id="discovery-import-device-support-bundle"></a><h3>import_device_support_bundle</h3>
<p>Use this function to import the device support file to the Infoblox
appliance.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>filename</strong> ( String. ). This parameter is mandatory.
Name of the file as displayed to the user.</p>
<p><strong>token</strong> ( String. ). This parameter is mandatory.
The token returned by the uploadinit function call.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="modify-sdn-assignment">
<a id="discovery-modify-sdn-assignment"></a><h3>modify_sdn_assignment</h3>
<p>Use this function to assign a list of SDN networks to the network view.
Can be called only if networks_mapping_policy parameter
of advanced_sdn_polling_settings structure in discovery:gridproperties
object is RULE_BASED</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>mode</strong> ( String. Valid values are: “ASSIGN”, “UNASSIGN” ). This parameter is mandatory.
SDN network membership modification mode.</p>
<p><strong>network_view</strong> ( String. ). This parameter is mandatory.
The name of the network view to which a list of the
SDN networks should be assign (unassign).</p>
<p><strong>sdn_networks</strong> ( A/An <a href="#legacy-link">discovery:sdnnetwork</a> object array. ). This parameter is mandatory.
The list of SDN networks that will be assigned/unassigned
to the network view.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="modify-vrf-assignment">
<a id="discovery-modify-vrf-assignment"></a><h3>modify_vrf_assignment</h3>
<p>Use this function to assign a list of VRFs to the network view.</p>
<p>You can execute this function as a scheduled task.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>mode</strong> ( String. Valid values are: “ASSIGN”, “UNASSIGN” ). This parameter is mandatory.
VRF membership modification mode.</p>
<p><strong>network_view</strong> ( String. ). This parameter is mandatory.
The name of the network view to which a list of the virtual
networks (VRFs) should be assign (unassign).</p>
<p><strong>vrfs</strong> ( A/An <a href="#legacy-link">discovery:vrf</a> object array. ). This parameter is mandatory.
The list of VRFs that will be assigned/unassigned
to the network view.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="provision-network-dhcp-relay">
<a id="discovery-provision-network-dhcp-relay"></a><h3>provision_network_dhcp_relay</h3>
<p>This function is used to provision the network with an interface and to
assign a default router IP address on a device.</p>
<p>This function must always be executed as a scheduled task.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>enable_dhcp_relay</strong> ( Bool. ). This parameter is mandatory.
If set to True, the IP address of the DHCP member that was assigned to
this network will be configured on the device. If set to False, the IP
address will be removed.</p>
<p><strong>interfaces</strong> ( A/An <a href="#legacy-link">discovery:deviceinterface</a> object array. ). This parameter is mandatory.
A list of references to a RESTful API Inteface object of the device to
which the DHCP forwarding information is pushed.</p>
<p><strong>parent</strong> ( String. ). This parameter is mandatory.
A reference to the RESTful API Network object on which the port is
provisioned.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="provision-network-port">
<a id="discovery-provision-network-port"></a><h3>provision_network_port</h3>
<p>This function is used to provision the network with an interface and to
assign default a router ip address on a device.</p>
<p>This function must always be executed as a scheduled task.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>device</strong> ( String. )
A reference to the RESTful API Device object on which the port is
configured.</p>
<p><strong>enable_dhcp_relay</strong> ( Bool. )
Determines whether DHCP member’s IP address assigned to this network
will be configured on device.</p>
<p><strong>interface</strong> ( String. )
A reference to the RESTful API Interface object of the given device.</p>
<p><strong>network</strong> ( String. ). This parameter is mandatory.
The network address, in <a href="/reference/glossary/#glossary-ipv4addr">IPv4 Address</a>/<a href="/reference/glossary/#glossary-cidr">CIDR</a> or
<a href="/reference/glossary/#glossary-ipv6addr">IPv6 Address</a>/<a href="/reference/glossary/#glossary-cidr">CIDR</a> format.</p>
<p><strong>network_view</strong> ( String. ). This parameter is mandatory.
The name of the network view in which this network resides.</p>
<p><strong>router_ip</strong> ( String. ). This parameter is mandatory.
The <a href="/reference/glossary/#glossary-ipv4addr">IPv4 Address</a> or <a href="/reference/glossary/#glossary-ipv6addr">IPv6 Address</a> of the router
to be configured.</p>
<p><strong>vlan_info</strong> ( A/An <a href="/reference/structs/#struct-discovery-vlaninfo">VLAN information</a> struct. )
The VLAN information if the interface object reference is not provided.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
</section>

## Examples

### Read or search example

This object does not support standard read/search operations in the legacy reference.

### Create example

This object is documented as not supporting create operations in the current WAPI reference.

### Update example

This object is documented as not supporting update operations in the current WAPI reference.

### Delete example

This object is documented as not supporting delete operations in the current WAPI reference.

### Function call example

This object exposes function calls rather than standard CRUD operations. The example calls `clear_network_port_assignment`; replace placeholder values with the function-specific input documented below.

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-114-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-114-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-114-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-114-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-114-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-114-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-114-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-114-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-114-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-114-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-114-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-114-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-114-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-114-curl-tab" data-language="curl">

```bash
# Function calls use POST with the _function query option.
# Replace payload values with inputs documented for this function.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request POST   --data '{   "network_deprovision_info": ["<network_deprovision_info>"] }'   "https://${WAPI_HOST}/wapi/v2.13.7/discovery?_function=clear_network_port_assignment"
```

</div>
<div id="tabs-114-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-114-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Function calls use POST with _function in the query string.
payload='{   "network_deprovision_info": ["<network_deprovision_info>"] }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request POST   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/discovery?_function=clear_network_port_assignment"
```

</div>
<div id="tabs-114-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-114-python-tab" data-language="python">

```python
import os
import requests

# Function calls use POST with _function in the query string.
# Replace payload values with inputs documented for this function.
payload = {
  "network_deprovision_info": ["<network_deprovision_info>"]
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/discovery?_function=clear_network_port_assignment",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    headers={"Accept": "application/json"},
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-114-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-114-powershell-tab" data-language="powershell">

```powershell
# Function calls use POST with _function in the query string.
$Body = @'
{
  "network_deprovision_info": ["<network_deprovision_info>"]
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/discovery?_function=clear_network_port_assignment"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-114-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-114-go-tab" data-language="go">

```go
package main

import (
    "bytes"
    "context"
    "encoding/json"
    "fmt"
    "net/http"
    "os"
    "time"
)

func main() {
    host := os.Getenv("WAPI_HOST")
    username := os.Getenv("WAPI_USERNAME")
    password := os.Getenv("WAPI_PASSWORD")
    payload := []byte(`{
  "network_deprovision_info": ["<network_deprovision_info>"]
}`)

    ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
    defer cancel()

    req, err := http.NewRequestWithContext(ctx, http.MethodPost, "https://"+host+"/wapi/v2.13.7/discovery?_function=clear_network_port_assignment", bytes.NewReader(payload))
    if err != nil {
        panic(err)
    }
    req.SetBasicAuth(username, password)
    req.Header.Set("Accept", "application/json")
    req.Header.Set("Content-Type", "application/json")

    resp, err := http.DefaultClient.Do(req)
    if err != nil {
        panic(err)
    }
    defer resp.Body.Close()
    if resp.StatusCode >= 300 {
        panic(fmt.Sprintf("WAPI request failed: %s", resp.Status))
    }

    var data any
    if err := json.NewDecoder(resp.Body).Decode(&data); err == nil {
        output, _ := json.MarshalIndent(data, "", "  ")
        fmt.Println(string(output))
    }
}
```

</div>
<div id="tabs-114-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-114-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/discovery?_function=clear_network_port_assignment", host);
    let payload: Value = serde_json::from_str(r#"{
  "network_deprovision_info": ["<network_deprovision_info>"]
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
