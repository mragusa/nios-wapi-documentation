---
layout: "layouts/object.njk"
title: "discovery : Discovery object."
objectName: "discovery"
objectTitle: "Discovery object"
description: "This object can be used to control the Network Insight functionality of the appliance."
sourcePath: "current/10.113.21.71/wapidoc/objects/discovery.html"
permalink: "/reference/objects/discovery/index.html"
---

## Purpose

This object can be used to control the Network Insight functionality of the appliance.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/discovery` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/discovery` | Not supported for this object. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Not supported for this object. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Not supported for this object. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

This object has no required create fields documented in the source reference, or creation is not supported.

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-66-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-66-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-66-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-66-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-66-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-66-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-66-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-66-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-66-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-66-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/discovery?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-66-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-66-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/discovery"
params = {"_return_fields+": "comment", "_max_results": 25}

response = requests.get(
    url,
    params=params,
    auth=(username, password),
    headers={"Accept": "application/json"},
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-66-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-66-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/discovery?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-66-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-66-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/discovery?_return_fields%2B=comment&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' }
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
</div>

## Create Example

This object is documented as not supporting create operations in the current WAPI reference. Use the read/search example to inspect existing objects.

## Success Response

Successful GET searches return a JSON list. Successful POST, PUT, and DELETE operations commonly return an object reference string unless return-field options request an object.

```json
[
  {
    "_ref": "discovery/<object-reference>",
    "comment": "Example object returned by WAPI"
  }
]
```

## Error Guidance

| Status | Common Cause | Action |
|---|---|---|
| 400 | Invalid field, invalid search modifier, malformed JSON, or unsupported operation. | Check field names, required fields, and object restrictions. |
| 401 | Missing or incorrect credentials. | Verify authentication variables and account status. |
| 403 | User lacks permission for this object or operation. | Review WAPI user permissions. |
| 404 | Object reference was not found. | Search again and use the returned `_ref`. |
| 500 | Appliance-side failure. | Retry if safe and collect the returned error body for troubleshooting. |

## Pagination, Filtering, And Return Fields

Use `_return_fields` to restrict fields, `_return_fields+` to add fields, `_max_results` to limit results, and `_paging=1&_return_as_object=1` for large result sets.

## Object Reference Handling

Object references are installation-specific. Search first, store the returned `_ref`, and use that value for read, update, or delete operations.

## Migrated Reference

<section id="discovery-discovery-object">

<p>This object can be used to control the Network Insight functionality of the
appliance.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>This object cannot be retrieved from the appliance, hence it does not
support references.</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Read (retrieve)</p></li>
<li><p>Modify (update)</p></li>
<li><p>Permissions</p></li>
<li><p>Global search (searches via <a href="#legacy-link-">the search object</a>)</p></li>
<li><p>Scheduling</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>
</section>
<section id="fields">
<h2>Fields</h2>
<p>The object does not support any fields.</p>
</section>
<section id="function-calls">
<h2>Function Calls</h2>
<section id="clear-network-port-assignment">
<h3>clear_network_port_assignment</h3>
<p>This function is used to clear a network port assignment on a device.</p>
<p>This function must always be executed as a scheduled task.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>network_deprovision_info</strong> ( A/An <a href="/reference/structs/">Network Deprovision Info</a> struct array. ). This parameter is mandatory.
The list of Network Deprovision Info structs, which contains
information about interface and network for de-provisioning.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="control-switch-port">
<h3>control_switch_port</h3>
<p>This function is used to configure the interface of a given switch
device.</p>
<p>This function is used for both the Port Configuration and Device
Interface Port Control for the IPAM IP Address object.</p>
<p>This function must always be executed as a scheduled task.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>port_configs</strong> ( A/An <a href="/reference/structs/">Port Control info</a> struct array. ). This parameter is mandatory.
The list of port control configuration information.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="discovery-data-conversion">
<h3>discovery_data_conversion</h3>
<p>Use this function to convert multiple unmanaged objects into
managed objects.</p>
<p>You can execute this function as a scheduled task.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>addresses</strong> ( An array of the following objects: <a href="#legacy-link-">ipv4address</a>, <a href="#legacy-link-">ipv6address</a>. ). This parameter is mandatory.
The list of IPv4 and IPv6 addresses, referring to the
unmanaged Discovery Data.</p>
<p><strong>attributes</strong> ( A/An <a href="/reference/structs/">Discovery Data Conversion attributes</a> struct. )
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
<p><strong>results</strong> ( A/An <a href="/reference/structs/">Discovery Data Conversion result</a> struct array. )
The list of Discovery Data conversion results for each
processed object.</p>
</section>
<section id="get-device-support-info">
<h3>get_device_support_info</h3>
<p>Use this function to get such information about device as device
support statuses and device support info.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>device</strong> ( String. ). This parameter is mandatory.
A reference of the device for which device support information
should be retrieved.</p>
<p><strong>Output fields</strong></p>
<p><strong>device_data_collection_status</strong> ( A/An <a href="/reference/structs/">Device Data Collection Status struct</a> struct array. )
Array of device data statuses.</p>
<p><strong>device_support_info</strong> ( A/An <a href="/reference/structs/">Device Support Info struct</a> struct array. )
Array of device support info.</p>
</section>
<section id="get-job-devices">
<h3>get_job_devices</h3>
<p>This function is used to get the list of devices on which the Network
Insight job is being processed.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>task</strong> ( String. ). This parameter is mandatory.
The scheduled task reference of the Network Insight job.</p>
<p><strong>Output fields</strong></p>
<p><strong>devices</strong> ( A/An <a href="#legacy-link-">discovery:device</a> object array. )
The list of the devices on which jobs are executing.</p>
</section>
<section id="get-job-process-details">
<h3>get_job_process_details</h3>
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
<p><strong>details</strong> ( A/An <a href="/reference/structs/">Discovery Job Process Details</a> struct. )
The job process details.</p>
</section>
<section id="import-device-support-bundle">
<h3>import_device_support_bundle</h3>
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
<h3>modify_sdn_assignment</h3>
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
<p><strong>sdn_networks</strong> ( A/An <a href="#legacy-link-">discovery:sdnnetwork</a> object array. ). This parameter is mandatory.
The list of SDN networks that will be assigned/unassigned
to the network view.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="modify-vrf-assignment">
<h3>modify_vrf_assignment</h3>
<p>Use this function to assign a list of VRFs to the network view.</p>
<p>You can execute this function as a scheduled task.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>mode</strong> ( String. Valid values are: “ASSIGN”, “UNASSIGN” ). This parameter is mandatory.
VRF membership modification mode.</p>
<p><strong>network_view</strong> ( String. ). This parameter is mandatory.
The name of the network view to which a list of the virtual
networks (VRFs) should be assign (unassign).</p>
<p><strong>vrfs</strong> ( A/An <a href="#legacy-link-">discovery:vrf</a> object array. ). This parameter is mandatory.
The list of VRFs that will be assigned/unassigned
to the network view.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="provision-network-dhcp-relay">
<h3>provision_network_dhcp_relay</h3>
<p>This function is used to provision the network with an interface and to
assign a default router IP address on a device.</p>
<p>This function must always be executed as a scheduled task.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>enable_dhcp_relay</strong> ( Bool. ). This parameter is mandatory.
If set to True, the IP address of the DHCP member that was assigned to
this network will be configured on the device. If set to False, the IP
address will be removed.</p>
<p><strong>interfaces</strong> ( A/An <a href="#legacy-link-">discovery:deviceinterface</a> object array. ). This parameter is mandatory.
A list of references to a RESTful API Inteface object of the device to
which the DHCP forwarding information is pushed.</p>
<p><strong>parent</strong> ( String. ). This parameter is mandatory.
A reference to the RESTful API Network object on which the port is
provisioned.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="provision-network-port">
<h3>provision_network_port</h3>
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
The network address, in <a href="/reference/glossary/">IPv4 Address</a>/<a href="/reference/glossary/">CIDR</a> or
<a href="/reference/glossary/">IPv6 Address</a>/<a href="/reference/glossary/">CIDR</a> format.</p>
<p><strong>network_view</strong> ( String. ). This parameter is mandatory.
The name of the network view in which this network resides.</p>
<p><strong>router_ip</strong> ( String. ). This parameter is mandatory.
The <a href="/reference/glossary/">IPv4 Address</a> or <a href="/reference/glossary/">IPv6 Address</a> of the router
to be configured.</p>
<p><strong>vlan_info</strong> ( A/An <a href="/reference/structs/">VLAN information</a> struct. )
The VLAN information if the interface object reference is not provided.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
</section>
</section>
