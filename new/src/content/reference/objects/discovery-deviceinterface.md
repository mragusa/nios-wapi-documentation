---
layout: "layouts/object.njk"
title: "discovery:deviceinterface : Device Interface object."
objectName: "discovery:deviceinterface"
objectTitle: "Device Interface object"
description: "Interfaces on devices discovered by Network Automation"
sourcePath: "current/10.113.21.71/wapidoc/objects/discovery.deviceinterface.html"
permalink: "/reference/objects/discovery-deviceinterface/index.html"
---

## Purpose

Interfaces on devices discovered by Network Automation

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/discovery:deviceinterface` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/discovery:deviceinterface` | Not supported for this object. |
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
<button id="tabs-61-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-61-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-61-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-61-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-61-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-61-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-61-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-61-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-61-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-61-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/discovery:deviceinterface?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-61-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-61-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/discovery:deviceinterface"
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
<div id="tabs-61-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-61-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/discovery:deviceinterface?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-61-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-61-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/discovery:deviceinterface?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "discovery:deviceinterface/<object-reference>",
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

<section id="discovery-deviceinterface-device-interface-object">

<p>Interfaces on devices discovered by Network Automation</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to discovery:deviceinterface are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a Discovery Device Interface object reference has the
following components:</p>
<blockquote><ul>
<li><p>Name of the device interface</p></li>
</ul>
</blockquote>
<p>Example: discovery:deviceinterface/ZG5zLmJpbmRfY25h:deviceinterface</p>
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
<p>The basic version of the object contains the field(s): <strong>name, type</strong>.</p>
<section id="admin-status">
<h3>admin_status</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceinterface.admin_status">
admin_status</dt>
<dd></dd></dl>

<p>Administrative state of the interface.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>DOWN</p></li>
<li><p>UP</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The admin_status cannot be updated.</p>
<p>admin_status cannot be written.</p>
</section>
<section id="admin-status-task-info">
<h3>admin_status_task_info</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceinterface.admin_status_task_info">
admin_status_task_info</dt>
<dd></dd></dl>

<p>The configured admin status task info of the interface.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Port Config Admin Status</a> struct.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The admin_status_task_info cannot be updated.</p>
<p>admin_status_task_info cannot be written.</p>
</section>
<section id="aggr-interface-name">
<h3>aggr_interface_name</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceinterface.aggr_interface_name">
aggr_interface_name</dt>
<dd></dd></dl>

<p>Name of the port channel current interface belongs to.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The aggr_interface_name cannot be updated.</p>
<p>aggr_interface_name cannot be written.</p>
</section>
<section id="cap-if-admin-status-ind">
<h3>cap_if_admin_status_ind</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceinterface.cap_if_admin_status_ind">
cap_if_admin_status_ind</dt>
<dd></dd></dl>

<p>Determines whether to modify the admin status of the interface.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The cap_if_admin_status_ind cannot be updated.</p>
<p>cap_if_admin_status_ind cannot be written.</p>
</section>
<section id="cap-if-admin-status-na-reason">
<h3>cap_if_admin_status_na_reason</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceinterface.cap_if_admin_status_na_reason">
cap_if_admin_status_na_reason</dt>
<dd></dd></dl>

<p>The reason that the edit admin status action is not available.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The cap_if_admin_status_na_reason cannot be updated.</p>
<p>cap_if_admin_status_na_reason cannot be written.</p>
</section>
<section id="cap-if-description-ind">
<h3>cap_if_description_ind</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceinterface.cap_if_description_ind">
cap_if_description_ind</dt>
<dd></dd></dl>

<p>Determines whether to modify the description of the interface.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The cap_if_description_ind cannot be updated.</p>
<p>cap_if_description_ind cannot be written.</p>
</section>
<section id="cap-if-description-na-reason">
<h3>cap_if_description_na_reason</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceinterface.cap_if_description_na_reason">
cap_if_description_na_reason</dt>
<dd></dd></dl>

<p>The reason that the edit description action is not available.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The cap_if_description_na_reason cannot be updated.</p>
<p>cap_if_description_na_reason cannot be written.</p>
</section>
<section id="cap-if-net-deprovisioning-ipv4-ind">
<h3>cap_if_net_deprovisioning_ipv4_ind</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceinterface.cap_if_net_deprovisioning_ipv4_ind">
cap_if_net_deprovisioning_ipv4_ind</dt>
<dd></dd></dl>

<p>Determines whether to deprovision a IPv4 network from the
interfaces.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The cap_if_net_deprovisioning_ipv4_ind cannot be updated.</p>
<p>cap_if_net_deprovisioning_ipv4_ind cannot be written.</p>
</section>
<section id="cap-if-net-deprovisioning-ipv4-na-reason">
<h3>cap_if_net_deprovisioning_ipv4_na_reason</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceinterface.cap_if_net_deprovisioning_ipv4_na_reason">
cap_if_net_deprovisioning_ipv4_na_reason</dt>
<dd></dd></dl>

<p>The reason that the deprovision a IPv4 network from the interface.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The cap_if_net_deprovisioning_ipv4_na_reason cannot be updated.</p>
<p>cap_if_net_deprovisioning_ipv4_na_reason cannot be written.</p>
</section>
<section id="cap-if-net-deprovisioning-ipv6-ind">
<h3>cap_if_net_deprovisioning_ipv6_ind</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceinterface.cap_if_net_deprovisioning_ipv6_ind">
cap_if_net_deprovisioning_ipv6_ind</dt>
<dd></dd></dl>

<p>Determines whether to deprovision a IPv6 network from the
interfaces.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The cap_if_net_deprovisioning_ipv6_ind cannot be updated.</p>
<p>cap_if_net_deprovisioning_ipv6_ind cannot be written.</p>
</section>
<section id="cap-if-net-deprovisioning-ipv6-na-reason">
<h3>cap_if_net_deprovisioning_ipv6_na_reason</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceinterface.cap_if_net_deprovisioning_ipv6_na_reason">
cap_if_net_deprovisioning_ipv6_na_reason</dt>
<dd></dd></dl>

<p>The reason that the deprovision a IPv6 network from the interface.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The cap_if_net_deprovisioning_ipv6_na_reason cannot be updated.</p>
<p>cap_if_net_deprovisioning_ipv6_na_reason cannot be written.</p>
</section>
<section id="cap-if-net-provisioning-ipv4-ind">
<h3>cap_if_net_provisioning_ipv4_ind</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceinterface.cap_if_net_provisioning_ipv4_ind">
cap_if_net_provisioning_ipv4_ind</dt>
<dd></dd></dl>

<p>Determines whether to modify the IPv4 network associated to the
interface.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The cap_if_net_provisioning_ipv4_ind cannot be updated.</p>
<p>cap_if_net_provisioning_ipv4_ind cannot be written.</p>
</section>
<section id="cap-if-net-provisioning-ipv4-na-reason">
<h3>cap_if_net_provisioning_ipv4_na_reason</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceinterface.cap_if_net_provisioning_ipv4_na_reason">
cap_if_net_provisioning_ipv4_na_reason</dt>
<dd></dd></dl>

<p>The reason that IPv4 network provisioning is not available.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The cap_if_net_provisioning_ipv4_na_reason cannot be updated.</p>
<p>cap_if_net_provisioning_ipv4_na_reason cannot be written.</p>
</section>
<section id="cap-if-net-provisioning-ipv6-ind">
<h3>cap_if_net_provisioning_ipv6_ind</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceinterface.cap_if_net_provisioning_ipv6_ind">
cap_if_net_provisioning_ipv6_ind</dt>
<dd></dd></dl>

<p>Determines whether to modify the IPv6 network associated to the
interface.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The cap_if_net_provisioning_ipv6_ind cannot be updated.</p>
<p>cap_if_net_provisioning_ipv6_ind cannot be written.</p>
</section>
<section id="cap-if-net-provisioning-ipv6-na-reason">
<h3>cap_if_net_provisioning_ipv6_na_reason</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceinterface.cap_if_net_provisioning_ipv6_na_reason">
cap_if_net_provisioning_ipv6_na_reason</dt>
<dd></dd></dl>

<p>The reason that IPv6 network provisioning is not available.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The cap_if_net_provisioning_ipv6_na_reason cannot be updated.</p>
<p>cap_if_net_provisioning_ipv6_na_reason cannot be written.</p>
</section>
<section id="cap-if-vlan-assignment-ind">
<h3>cap_if_vlan_assignment_ind</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceinterface.cap_if_vlan_assignment_ind">
cap_if_vlan_assignment_ind</dt>
<dd></dd></dl>

<p>Determines whether to modify the VLAN assignement of the
interface.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The cap_if_vlan_assignment_ind cannot be updated.</p>
<p>cap_if_vlan_assignment_ind cannot be written.</p>
</section>
<section id="cap-if-vlan-assignment-na-reason">
<h3>cap_if_vlan_assignment_na_reason</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceinterface.cap_if_vlan_assignment_na_reason">
cap_if_vlan_assignment_na_reason</dt>
<dd></dd></dl>

<p>The reason that VLAN assignment action is not available.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The cap_if_vlan_assignment_na_reason cannot be updated.</p>
<p>cap_if_vlan_assignment_na_reason cannot be written.</p>
</section>
<section id="cap-if-voice-vlan-ind">
<h3>cap_if_voice_vlan_ind</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceinterface.cap_if_voice_vlan_ind">
cap_if_voice_vlan_ind</dt>
<dd></dd></dl>

<p>Determines whether to modify the voice VLAN assignement
of the interface.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The cap_if_voice_vlan_ind cannot be updated.</p>
<p>cap_if_voice_vlan_ind cannot be written.</p>
</section>
<section id="cap-if-voice-vlan-na-reason">
<h3>cap_if_voice_vlan_na_reason</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceinterface.cap_if_voice_vlan_na_reason">
cap_if_voice_vlan_na_reason</dt>
<dd></dd></dl>

<p>The reason that voice VLAN assignment action is not available.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The cap_if_voice_vlan_na_reason cannot be updated.</p>
<p>cap_if_voice_vlan_na_reason cannot be written.</p>
</section>
<section id="description">
<h3>description</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceinterface.description">
description</dt>
<dd></dd></dl>

<p>The description of the interface.</p>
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
<p>The description cannot be updated.</p>
<p>description cannot be written.</p>
</section>
<section id="description-task-info">
<h3>description_task_info</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceinterface.description_task_info">
description_task_info</dt>
<dd></dd></dl>

<p>The configured description task info of the interface.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Port Config Descrition</a> struct.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The description_task_info cannot be updated.</p>
<p>description_task_info cannot be written.</p>
</section>
<section id="device">
<h3>device</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceinterface.device">
device</dt>
<dd></dd></dl>

<p>The ref to the device to which the interface belongs.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The device cannot be updated.</p>
<p>device cannot be written.</p>
</section>
<section id="duplex">
<h3>duplex</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceinterface.duplex">
duplex</dt>
<dd></dd></dl>

<p>The duplex state of the interface.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>FULL</p></li>
<li><p>HALF</p></li>
<li><p>UNKNOWN</p></li>
<li><p>UNSUPPORTED</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The duplex cannot be updated.</p>
<p>duplex cannot be written.</p>
</section>
<section id="extattrs">
<h3>extattrs</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceinterface.extattrs">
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
<section id="ifaddr-infos">
<h3>ifaddr_infos</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceinterface.ifaddr_infos">
ifaddr_infos</dt>
<dd></dd></dl>

<p>List of IFaddr information associated with the interface.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">IfAddr information</a> struct array.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The ifaddr_infos cannot be updated.</p>
<p>ifaddr_infos cannot be written.</p>
</section>
<section id="index">
<h3>index</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceinterface.index">
index</dt>
<dd></dd></dl>

<p>The interface index number, as reported by SNMP.</p>
<p><strong>Type</strong></p>
<p>Integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The index cannot be updated.</p>
<p>index cannot be written.</p>
</section>
<section id="last-change">
<h3>last_change</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceinterface.last_change">
last_change</dt>
<dd></dd></dl>

<p>Timestamp of the last interface property change detected.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The last_change cannot be updated.</p>
<p>last_change cannot be written.</p>
</section>
<section id="link-aggregation">
<h3>link_aggregation</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceinterface.link_aggregation">
link_aggregation</dt>
<dd></dd></dl>

<p>This field indicates if this is a link aggregation interface.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The link_aggregation cannot be updated.</p>
<p>link_aggregation cannot be written.</p>
</section>
<section id="mac">
<h3>mac</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceinterface.mac">
mac</dt>
<dd></dd></dl>

<p>The MAC address of the interface.</p>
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
<p>The mac cannot be updated.</p>
<p>mac cannot be written.</p>
</section>
<section id="ms-ad-user-data">
<h3>ms_ad_user_data</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceinterface.ms_ad_user_data">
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
<dt id="discovery:deviceinterface.name">
name</dt>
<dd></dd></dl>

<p>The interface system name.</p>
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
<section id="network-view">
<h3>network_view</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceinterface.network_view">
network_view</dt>
<dd></dd></dl>

<p>Th name of the network view.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The network_view cannot be updated.</p>
<p>network_view cannot be written.</p>
</section>
<section id="oper-status">
<h3>oper_status</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceinterface.oper_status">
oper_status</dt>
<dd></dd></dl>

<p>Operating state of the interface.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>DOWN</p></li>
<li><p>UP</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The oper_status cannot be updated.</p>
<p>oper_status cannot be written.</p>
</section>
<section id="port-fast">
<h3>port_fast</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceinterface.port_fast">
port_fast</dt>
<dd></dd></dl>

<p>The Port Fast status of the interface.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>DISABLED</p></li>
<li><p>ENABLED</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The port_fast cannot be updated.</p>
<p>port_fast cannot be written.</p>
</section>
<section id="reserved-object">
<h3>reserved_object</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceinterface.reserved_object">
reserved_object</dt>
<dd></dd></dl>

<p>The reference to object(Host/FixedAddress/GridMember) to which this
port is reserved.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The reserved_object cannot be updated.</p>
<p>reserved_object cannot be written.</p>
</section>
<section id="speed">
<h3>speed</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceinterface.speed">
speed</dt>
<dd></dd></dl>

<p>The interface speed in bps.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The speed cannot be updated.</p>
<p>speed cannot be written.</p>
</section>
<section id="trunk-status">
<h3>trunk_status</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceinterface.trunk_status">
trunk_status</dt>
<dd></dd></dl>

<p>Indicates if the interface is tagged as a VLAN trunk or not.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>OFF</p></li>
<li><p>ON</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The trunk_status cannot be updated.</p>
<p>trunk_status cannot be written.</p>
</section>
<section id="type">
<h3>type</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceinterface.type">
type</dt>
<dd></dd></dl>

<p>The type of interface.</p>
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
<p>The type is part of the base object.</p>
<p>The type cannot be updated.</p>
<p>type cannot be written.</p>
</section>
<section id="vlan-info-task-info">
<h3>vlan_info_task_info</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceinterface.vlan_info_task_info">
vlan_info_task_info</dt>
<dd></dd></dl>

<p>The configured VLAN status task info of the interface.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Port Config VLAN info</a> struct.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The vlan_info_task_info cannot be updated.</p>
<p>vlan_info_task_info cannot be written.</p>
</section>
<section id="vlan-infos">
<h3>vlan_infos</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceinterface.vlan_infos">
vlan_infos</dt>
<dd></dd></dl>

<p>The list of VLAN information associated with the interface.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">VLAN information</a> struct array.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The vlan_infos cannot be updated.</p>
<p>vlan_infos cannot be written.</p>
</section>
<section id="vpc-peer">
<h3>vpc_peer</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceinterface.vpc_peer">
vpc_peer</dt>
<dd></dd></dl>

<p>Aggregated interface name of vPC peer device current port is connected to.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The vpc_peer cannot be updated.</p>
<p>vpc_peer cannot be written.</p>
</section>
<section id="vpc-peer-device">
<h3>vpc_peer_device</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceinterface.vpc_peer_device">
vpc_peer_device</dt>
<dd></dd></dl>

<p>The reference to vPC peer device.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The vpc_peer_device cannot be updated.</p>
<p>vpc_peer_device cannot be written.</p>
</section>
<section id="vrf-description">
<h3>vrf_description</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceinterface.vrf_description">
vrf_description</dt>
<dd></dd></dl>

<p>The description of the Virtual Routing and Forwarding (VRF) associated
with the interface.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The vrf_description cannot be updated.</p>
<p>vrf_description cannot be written.</p>
</section>
<section id="vrf-name">
<h3>vrf_name</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceinterface.vrf_name">
vrf_name</dt>
<dd></dd></dl>

<p>The name of the Virtual Routing and Forwarding (VRF) associated with
the interface.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The vrf_name cannot be updated.</p>
<p>vrf_name cannot be written.</p>
</section>
<section id="vrf-rd">
<h3>vrf_rd</h3>
<dl class="wapi attribute">
<dt id="discovery:deviceinterface.vrf_rd">
vrf_rd</dt>
<dd></dd></dl>

<p>The route distinguisher of the Virtual Routing and Forwarding (VRF)
associated with the interface.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The vrf_rd cannot be updated.</p>
<p>vrf_rd cannot be written.</p>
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
<tr class="row-even"><td><p>admin_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>admin_status_task_info</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>aggr_interface_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>cap_if_admin_status_ind</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cap_if_admin_status_na_reason</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>cap_if_description_ind</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cap_if_description_na_reason</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>cap_if_net_deprovisioning_ipv4_ind</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cap_if_net_deprovisioning_ipv4_na_reason</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>cap_if_net_deprovisioning_ipv6_ind</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cap_if_net_deprovisioning_ipv6_na_reason</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>cap_if_net_provisioning_ipv4_ind</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cap_if_net_provisioning_ipv4_na_reason</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>cap_if_net_provisioning_ipv6_ind</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cap_if_net_provisioning_ipv6_na_reason</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>cap_if_vlan_assignment_ind</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cap_if_vlan_assignment_na_reason</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>cap_if_voice_vlan_ind</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cap_if_voice_vlan_na_reason</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>description</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>description_task_info</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>device</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>duplex</p></td>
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
<tr class="row-even"><td><p>ifaddr_infos</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>index</p></td>
<td><p>Integer</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>last_change</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>link_aggregation</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>mac</p></td>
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
<tr class="row-odd"><td><p>network_view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>oper_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>port_fast</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>reserved_object</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>speed</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-even"><td><p>trunk_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>vlan_info_task_info</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>vlan_infos</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>vpc_peer</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>vpc_peer_device</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>vrf_description</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>vrf_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>vrf_rd</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
</section>
