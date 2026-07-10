---
layout: "layouts/object.njk"
title: "discovery:device : Discovery Device object."
objectName: "discovery:device"
objectTitle: "Discovery Device object"
description: "The devices discovered by Network Automation"
sourcePath: "current/10.113.21.71/wapidoc/objects/discovery.device.html"
permalink: "/reference/objects/discovery-device/index.html"
---

## Purpose

The devices discovered by Network Automation

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/discovery:device` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/discovery:device` | Not supported for this object. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Not supported for this object. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

This object has no required create fields documented in the source reference, or creation is not supported.

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-59-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-59-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-59-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-59-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-59-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-59-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-59-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-59-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-59-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-59-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/discovery:device?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-59-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-59-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/discovery:device"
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
<div id="tabs-59-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-59-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/discovery:device?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-59-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-59-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/discovery:device?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "discovery:device/<object-reference>",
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

<section id="discovery-device-discovery-device-object">

<p>The devices discovered by Network Automation</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to discovery:device are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a Discovery Device object reference has the following
components:</p>
<blockquote><ul>
<li><p>Name of the device</p></li>
<li><p>Name of the network view</p></li>
</ul>
</blockquote>
<p>Example: discovery:device/ZG5zLmJpbmRfY25h:somedevice/mynview</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Scheduling</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>
</section>
<section id="fields">
<h2>Fields</h2>
<p>These fields are actual members of the object;
thus, they can be requested by using _return_fields,
if the fields are readable.</p>
<p>The basic version of the object contains the field(s): <strong>address, name, network_view</strong>.</p>
<section id="address">
<h3>address</h3>
<dl class="wapi attribute">
<dt id="discovery:device.address">
address</dt>
<dd></dd></dl>

<p>The <a href="/reference/glossary/">IPv4 Address</a> or <a href="/reference/glossary/">IPv6 Address</a> of the device.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The address is part of the base object.</p>
<p>The address cannot be updated.</p>
<p>address cannot be written.</p>
</section>
<section id="address-ref">
<h3>address_ref</h3>
<dl class="wapi attribute">
<dt id="discovery:device.address_ref">
address_ref</dt>
<dd></dd></dl>

<p>The ref to management IP address of the device.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The address_ref cannot be updated.</p>
<p>address_ref cannot be written.</p>
</section>
<section id="available-mgmt-ips">
<h3>available_mgmt_ips</h3>
<dl class="wapi attribute">
<dt id="discovery:device.available_mgmt_ips">
available_mgmt_ips</dt>
<dd></dd></dl>

<p>The list of available management IPs for the device.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The available_mgmt_ips cannot be updated.</p>
<p>available_mgmt_ips cannot be written.</p>
</section>
<section id="cap-admin-status-ind">
<h3>cap_admin_status_ind</h3>
<dl class="wapi attribute">
<dt id="discovery:device.cap_admin_status_ind">
cap_admin_status_ind</dt>
<dd></dd></dl>

<p>Determines whether to modify the admin status of an interface
of the device.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The cap_admin_status_ind cannot be updated.</p>
<p>cap_admin_status_ind cannot be written.</p>
</section>
<section id="cap-admin-status-na-reason">
<h3>cap_admin_status_na_reason</h3>
<dl class="wapi attribute">
<dt id="discovery:device.cap_admin_status_na_reason">
cap_admin_status_na_reason</dt>
<dd></dd></dl>

<p>The reason that the edit admin status action is not available.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The cap_admin_status_na_reason cannot be updated.</p>
<p>cap_admin_status_na_reason cannot be written.</p>
</section>
<section id="cap-description-ind">
<h3>cap_description_ind</h3>
<dl class="wapi attribute">
<dt id="discovery:device.cap_description_ind">
cap_description_ind</dt>
<dd></dd></dl>

<p>Determines whether to modify the description of an interface
on the device.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The cap_description_ind cannot be updated.</p>
<p>cap_description_ind cannot be written.</p>
</section>
<section id="cap-description-na-reason">
<h3>cap_description_na_reason</h3>
<dl class="wapi attribute">
<dt id="discovery:device.cap_description_na_reason">
cap_description_na_reason</dt>
<dd></dd></dl>

<p>The reason that the edit description action is not available.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The cap_description_na_reason cannot be updated.</p>
<p>cap_description_na_reason cannot be written.</p>
</section>
<section id="cap-net-deprovisioning-ind">
<h3>cap_net_deprovisioning_ind</h3>
<dl class="wapi attribute">
<dt id="discovery:device.cap_net_deprovisioning_ind">
cap_net_deprovisioning_ind</dt>
<dd></dd></dl>

<p>Determines whether to deprovision a network from interfaces
of the device.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The cap_net_deprovisioning_ind cannot be updated.</p>
<p>cap_net_deprovisioning_ind cannot be written.</p>
</section>
<section id="cap-net-deprovisioning-na-reason">
<h3>cap_net_deprovisioning_na_reason</h3>
<dl class="wapi attribute">
<dt id="discovery:device.cap_net_deprovisioning_na_reason">
cap_net_deprovisioning_na_reason</dt>
<dd></dd></dl>

<p>The reason that the deprovision a network from interfaces of this
device is not available.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The cap_net_deprovisioning_na_reason cannot be updated.</p>
<p>cap_net_deprovisioning_na_reason cannot be written.</p>
</section>
<section id="cap-net-provisioning-ind">
<h3>cap_net_provisioning_ind</h3>
<dl class="wapi attribute">
<dt id="discovery:device.cap_net_provisioning_ind">
cap_net_provisioning_ind</dt>
<dd></dd></dl>

<p>Determines whether to modify the network associated to an
interface of the device.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The cap_net_provisioning_ind cannot be updated.</p>
<p>cap_net_provisioning_ind cannot be written.</p>
</section>
<section id="cap-net-provisioning-na-reason">
<h3>cap_net_provisioning_na_reason</h3>
<dl class="wapi attribute">
<dt id="discovery:device.cap_net_provisioning_na_reason">
cap_net_provisioning_na_reason</dt>
<dd></dd></dl>

<p>The reason that network provisioning is not available.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The cap_net_provisioning_na_reason cannot be updated.</p>
<p>cap_net_provisioning_na_reason cannot be written.</p>
</section>
<section id="cap-net-vlan-provisioning-ind">
<h3>cap_net_vlan_provisioning_ind</h3>
<dl class="wapi attribute">
<dt id="discovery:device.cap_net_vlan_provisioning_ind">
cap_net_vlan_provisioning_ind</dt>
<dd></dd></dl>

<p>Determines whether to create a VLAN and then provision a network
to the interface of the device.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The cap_net_vlan_provisioning_ind cannot be updated.</p>
<p>cap_net_vlan_provisioning_ind cannot be written.</p>
</section>
<section id="cap-net-vlan-provisioning-na-reason">
<h3>cap_net_vlan_provisioning_na_reason</h3>
<dl class="wapi attribute">
<dt id="discovery:device.cap_net_vlan_provisioning_na_reason">
cap_net_vlan_provisioning_na_reason</dt>
<dd></dd></dl>

<p>The reason that network provisioning on VLAN is not available.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The cap_net_vlan_provisioning_na_reason cannot be updated.</p>
<p>cap_net_vlan_provisioning_na_reason cannot be written.</p>
</section>
<section id="cap-vlan-assignment-ind">
<h3>cap_vlan_assignment_ind</h3>
<dl class="wapi attribute">
<dt id="discovery:device.cap_vlan_assignment_ind">
cap_vlan_assignment_ind</dt>
<dd></dd></dl>

<p>Determines whether to modify the VLAN assignement of an
interface of the device.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The cap_vlan_assignment_ind cannot be updated.</p>
<p>cap_vlan_assignment_ind cannot be written.</p>
</section>
<section id="cap-vlan-assignment-na-reason">
<h3>cap_vlan_assignment_na_reason</h3>
<dl class="wapi attribute">
<dt id="discovery:device.cap_vlan_assignment_na_reason">
cap_vlan_assignment_na_reason</dt>
<dd></dd></dl>

<p>The reason that VLAN assignment action is not available.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The cap_vlan_assignment_na_reason cannot be updated.</p>
<p>cap_vlan_assignment_na_reason cannot be written.</p>
</section>
<section id="cap-voice-vlan-ind">
<h3>cap_voice_vlan_ind</h3>
<dl class="wapi attribute">
<dt id="discovery:device.cap_voice_vlan_ind">
cap_voice_vlan_ind</dt>
<dd></dd></dl>

<p>Determines whether to modify the voice VLAN assignment of an
interface of the device.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The cap_voice_vlan_ind cannot be updated.</p>
<p>cap_voice_vlan_ind cannot be written.</p>
</section>
<section id="cap-voice-vlan-na-reason">
<h3>cap_voice_vlan_na_reason</h3>
<dl class="wapi attribute">
<dt id="discovery:device.cap_voice_vlan_na_reason">
cap_voice_vlan_na_reason</dt>
<dd></dd></dl>

<p>The reason that voice VLAN assignment action is not available.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The cap_voice_vlan_na_reason cannot be updated.</p>
<p>cap_voice_vlan_na_reason cannot be written.</p>
</section>
<section id="chassis-serial-number">
<h3>chassis_serial_number</h3>
<dl class="wapi attribute">
<dt id="discovery:device.chassis_serial_number">
chassis_serial_number</dt>
<dd></dd></dl>

<p>The device chassis serial number.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The chassis_serial_number cannot be updated.</p>
<p>chassis_serial_number cannot be written.</p>
</section>
<section id="description">
<h3>description</h3>
<dl class="wapi attribute">
<dt id="discovery:device.description">
description</dt>
<dd></dd></dl>

<p>The description of the device.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The description cannot be updated.</p>
<p>description cannot be written.</p>
</section>
<section id="extattrs">
<h3>extattrs</h3>
<dl class="wapi attribute">
<dt id="discovery:device.extattrs">
extattrs</dt>
<dd></dd></dl>

<p>Extensible attributes associated with the object.</p>
<p>For valid values for extensible attributes,
see <a href="/workflows/extensible-attributes/">the following information</a>.</p>
<p><strong>Type</strong></p>
<p>Extensible attributes.</p>
<p>This field allows +/- to be specified as part of the field name when updating the object, see <a href="/workflows/extensible-attributes/">the following information</a>.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>For how to search extensible attributes, see <a href="/workflows/extensible-attributes/">the following information</a>.</p>
</section>
<section id="interfaces">
<h3>interfaces</h3>
<dl class="wapi attribute">
<dt id="discovery:device.interfaces">
interfaces</dt>
<dd></dd></dl>

<p>List of the device interfaces.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="#legacy-link-">discovery:deviceinterface</a> object array.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The interfaces cannot be updated.</p>
<p>interfaces cannot be written.</p>
</section>
<section id="location">
<h3>location</h3>
<dl class="wapi attribute">
<dt id="discovery:device.location">
location</dt>
<dd></dd></dl>

<p>The location of the device.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The location cannot be updated.</p>
<p>location cannot be written.</p>
</section>
<section id="model">
<h3>model</h3>
<dl class="wapi attribute">
<dt id="discovery:device.model">
model</dt>
<dd></dd></dl>

<p>The model name of the device.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The model cannot be updated.</p>
<p>model cannot be written.</p>
</section>
<section id="ms-ad-user-data">
<h3>ms_ad_user_data</h3>
<dl class="wapi attribute">
<dt id="discovery:device.ms_ad_user_data">
ms_ad_user_data</dt>
<dd></dd></dl>

<p>The Microsoft Active Directory user related information.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Active Directory User Data</a> struct.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The ms_ad_user_data cannot be updated.</p>
<p>ms_ad_user_data cannot be written.</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="discovery:device.name">
name</dt>
<dd></dd></dl>

<p>The name of the device.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The name is part of the base object.</p>
<p>The name cannot be updated.</p>
<p>name cannot be written.</p>
</section>
<section id="neighbors">
<h3>neighbors</h3>
<dl class="wapi attribute">
<dt id="discovery:device.neighbors">
neighbors</dt>
<dd></dd></dl>

<p>List of the device neighbors.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="#legacy-link-">discovery:deviceneighbor</a> object array.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The neighbors cannot be updated.</p>
<p>neighbors cannot be written.</p>
</section>
<section id="network">
<h3>network</h3>
<dl class="wapi attribute">
<dt id="discovery:device.network">
network</dt>
<dd></dd></dl>

<p>The ref to the network to which belongs the management IP address
belongs.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The network cannot be updated.</p>
<p>network cannot be written.</p>
</section>
<section id="network-infos">
<h3>network_infos</h3>
<dl class="wapi attribute">
<dt id="discovery:device.network_infos">
network_infos</dt>
<dd></dd></dl>

<p>The list of networks to which the device interfaces belong.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Network info</a> struct array.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The network_infos cannot be updated.</p>
<p>network_infos cannot be written.</p>
</section>
<section id="network-view">
<h3>network_view</h3>
<dl class="wapi attribute">
<dt id="discovery:device.network_view">
network_view</dt>
<dd></dd></dl>

<p>The name of the network view in which this device resides.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The network_view is part of the base object.</p>
<p>The network_view cannot be updated.</p>
<p>network_view cannot be written.</p>
</section>
<section id="networks">
<h3>networks</h3>
<dl class="wapi attribute">
<dt id="discovery:device.networks">
networks</dt>
<dd></dd></dl>

<p>The list of networks to which the device interfaces belong.</p>
<p><strong>Type</strong></p>
<p>An array of the following objects: <a href="#legacy-link-">network</a>, <a href="#legacy-link-">networkcontainer</a>, <a href="#legacy-link-">ipv6network</a>.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The networks cannot be updated.</p>
<p>networks cannot be written.</p>
</section>
<section id="os-version">
<h3>os_version</h3>
<dl class="wapi attribute">
<dt id="discovery:device.os_version">
os_version</dt>
<dd></dd></dl>

<p>The Operating System version running on the device.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The os_version cannot be updated.</p>
<p>os_version cannot be written.</p>
</section>
<section id="port-stats">
<h3>port_stats</h3>
<dl class="wapi attribute">
<dt id="discovery:device.port_stats">
port_stats</dt>
<dd></dd></dl>

<p>The port statistics of the device.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Port statistics</a> struct.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The port_stats cannot be updated.</p>
<p>port_stats cannot be written.</p>
</section>
<section id="privileged-polling">
<h3>privileged_polling</h3>
<dl class="wapi attribute">
<dt id="discovery:device.privileged_polling">
privileged_polling</dt>
<dd></dd></dl>

<p>A flag indicated that NI should send enable command
when interacting with device.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="type">
<h3>type</h3>
<dl class="wapi attribute">
<dt id="discovery:device.type">
type</dt>
<dd></dd></dl>

<p>The type of the device.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The type cannot be updated.</p>
<p>type cannot be written.</p>
</section>
<section id="user-defined-mgmt-ip">
<h3>user_defined_mgmt_ip</h3>
<dl class="wapi attribute">
<dt id="discovery:device.user_defined_mgmt_ip">
user_defined_mgmt_ip</dt>
<dd></dd></dl>

<p>User-defined management IP address of the device.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="vendor">
<h3>vendor</h3>
<dl class="wapi attribute">
<dt id="discovery:device.vendor">
vendor</dt>
<dd></dd></dl>

<p>The vendor name of the device.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The vendor cannot be updated.</p>
<p>vendor cannot be written.</p>
</section>
<section id="vlan-infos">
<h3>vlan_infos</h3>
<dl class="wapi attribute">
<dt id="discovery:device.vlan_infos">
vlan_infos</dt>
<dd></dd></dl>

<p>The list of VLAN information associated with the device.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">VLAN information</a> struct array.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The vlan_infos cannot be updated.</p>
<p>vlan_infos cannot be written.</p>
</section>
</section>
<section id="search-only-fields">
<h2>Search-only Fields</h2>
<p>These fields are used only for searching. They are not actual members of the object and therefore the server does not return these fields with this name unless they are nested return fields.</p>
<section id="discovery-member">
<h3>discovery_member</h3>
<dl class="wapi attribute">
<dt id="discovery:device.discovery_member">
discovery_member</dt>
<dd></dd></dl>

<p>The member that will run discovery for this Device.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovery_member is a search-only field.</p>
</section>
</section>
<section id="fields-list">
<h2>Fields List</h2>
<table class="docutils align-default">
<colgroup>
<col />
<col />
<col />
<col />
<col />
<col />
</colgroup>
<thead>
<tr class="row-odd"><th class="head"><p>Field</p></th>
<th class="head"><p>Type</p></th>
<th class="head"><p>Req</p></th>
<th class="head"><p>R/O</p></th>
<th class="head"><p>Base</p></th>
<th class="head"><p>Search</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even"><td><p>address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>address_ref</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>available_mgmt_ips</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>cap_admin_status_ind</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cap_admin_status_na_reason</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>cap_description_ind</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cap_description_na_reason</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>cap_net_deprovisioning_ind</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cap_net_deprovisioning_na_reason</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>cap_net_provisioning_ind</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cap_net_provisioning_na_reason</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>cap_net_vlan_provisioning_ind</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cap_net_vlan_provisioning_na_reason</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>cap_vlan_assignment_ind</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cap_vlan_assignment_na_reason</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>cap_voice_vlan_ind</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cap_voice_vlan_na_reason</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>chassis_serial_number</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>description</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>extattrs</p></td>
<td><p>Extattr</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>ext</p></td>
</tr>
<tr class="row-even"><td><p>interfaces</p></td>
<td><p>[obj]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>location</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>model</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>ms_ad_user_data</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>neighbors</p></td>
<td><p>[obj]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>network</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>network_infos</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>network_view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>networks</p></td>
<td><p>obj</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>os_version</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>port_stats</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>privileged_polling</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>user_defined_mgmt_ip</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>vendor</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>vlan_infos</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
<section id="search-only-fields-list">
<h2>Search-only Fields List</h2>
<table class="docutils align-default">
<colgroup>
<col />
<col />
<col />
</colgroup>
<thead>
<tr class="row-odd"><th class="head"><p>Field</p></th>
<th class="head"><p>Type</p></th>
<th class="head"><p>Search</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even"><td><p>discovery_member</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
</section>
