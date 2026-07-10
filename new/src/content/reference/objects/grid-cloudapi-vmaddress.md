---
layout: "layouts/object.njk"
title: "grid:cloudapi:vmaddress : Grid Cloud API VM address object."
objectName: "grid:cloudapi:vmaddress"
objectTitle: "Grid Cloud API VM address object"
description: "VM address is an abstract object that represents a virtual machine running on the Cloud Management Platform."
sourcePath: "current/10.113.21.71/wapidoc/objects/grid.cloudapi.vmaddress.html"
permalink: "/reference/objects/grid-cloudapi-vmaddress/index.html"
---

## Purpose

VM address is an abstract object that represents a virtual machine running on the Cloud Management Platform.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/grid:cloudapi:vmaddress` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/grid:cloudapi:vmaddress` | Not supported for this object. |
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
<button id="tabs-148-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-148-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-148-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-148-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-148-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-148-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-148-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-148-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-148-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-148-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:cloudapi:vmaddress?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-148-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-148-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/grid:cloudapi:vmaddress"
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
<div id="tabs-148-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-148-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:cloudapi:vmaddress?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-148-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-148-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/grid:cloudapi:vmaddress?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "grid:cloudapi:vmaddress/<object-reference>",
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

<section id="grid-cloudapi-vmaddress-grid-cloud-api-vm-address-object">

<p>VM address is an abstract object that represents a virtual machine running on
the Cloud Management Platform.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to grid:cloudapi:vmaddress are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a Grid Cloud API VM address object reference has the
following components:</p>
<blockquote><ul>
<li><p>Name of Grid Cloud API VM address</p></li>
</ul>
</blockquote>
<p>Example: grid:cloudapi:vmaddress/ZGldHdvcmtfdmlldyQxMTk:vnname1</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Modify (update)</p></li>
<li><p>Global search (searches via <a href="#legacy-link-">the search object</a>)</p></li>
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
<p>The basic version of the object contains the field(s): <strong>address, is_ipv4, network_view, port_id, vm_name</strong>.</p>
<section id="address">
<h3>address</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vmaddress.address">
address</dt>
<dd></dd></dl>

<p>The IP address of the interface.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The address is part of the base object.</p>
<p>The address cannot be updated.</p>
<p>address cannot be written.</p>
</section>
<section id="address-type">
<h3>address_type</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vmaddress.address_type">
address_type</dt>
<dd></dd></dl>

<p>IP address type (Public, Private, Elastic, Floating, …).</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The address_type cannot be updated.</p>
<p>address_type cannot be written.</p>
</section>
<section id="associated-ip">
<h3>associated_ip</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vmaddress.associated_ip">
associated_ip</dt>
<dd></dd></dl>

<p>Reference to associated IPv4 or IPv6 address.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The associated_ip cannot be updated.</p>
<p>associated_ip cannot be written.</p>
</section>
<section id="associated-object-types">
<h3>associated_object_types</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vmaddress.associated_object_types">
associated_object_types</dt>
<dd></dd></dl>

<p>Array of string denoting the types of underlying objects
IPv4/IPv6 - “A”, “AAAA”, “PTR”, “HOST”, “FA”, “RESERVATION”,
“UNMANAGED” + (“BULKHOST”, “DHCP_RANGE”, “RESERVED_RANGE”, “LEASE”,
“NETWORK”, “BROADCAST”, “PENDING”),</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The associated_object_types cannot be updated.</p>
<p>associated_object_types cannot be written.</p>
</section>
<section id="associated-objects">
<h3>associated_objects</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vmaddress.associated_objects">
associated_objects</dt>
<dd></dd></dl>

<p>The list of references to the object (Host, Fixed Address, RR, …)
that defines this IP.</p>
<p><strong>Type</strong></p>
<p>An array of the following objects: <a href="#legacy-link-">fixedaddress</a>, <a href="#legacy-link-">ipv6fixedaddress</a>, <a href="#legacy-link-">ipv6range</a>, <a href="#legacy-link-">lease</a>, <a href="#legacy-link-">range</a>, <a href="#legacy-link-">record:a</a>, <a href="#legacy-link-">record:aaaa</a>, <a href="#legacy-link-">record:host</a>, <a href="#legacy-link-">record:host_ipv4addr</a>, <a href="#legacy-link-">record:host_ipv6addr</a>, <a href="#legacy-link-">record:ptr</a>.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The associated_objects cannot be updated.</p>
<p>associated_objects cannot be written.</p>
</section>
<section id="cloud-info">
<h3>cloud_info</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vmaddress.cloud_info">
cloud_info</dt>
<dd></dd></dl>

<p>Structure containing all the cloud API related information.
Only management platform “mgmt_platform” is updated
for this object.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Cloud Information</a> struct.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The cloud_info cannot be updated.</p>
<p>cloud_info cannot be written.</p>
</section>
<section id="dns-names">
<h3>dns_names</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vmaddress.dns_names">
dns_names</dt>
<dd></dd></dl>

<p>The list of all FQDNs associated with the IP address.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The dns_names cannot be updated.</p>
<p>dns_names cannot be written.</p>
</section>
<section id="elastic-address">
<h3>elastic_address</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vmaddress.elastic_address">
elastic_address</dt>
<dd></dd></dl>

<p>Elastic IP address associated with this private address,
if this address is a private address; otherwise empty.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The elastic_address cannot be updated.</p>
<p>elastic_address cannot be written.</p>
</section>
<section id="interface-name">
<h3>interface_name</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vmaddress.interface_name">
interface_name</dt>
<dd></dd></dl>

<p>Name of the interface associated with this IP address.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The interface_name cannot be updated.</p>
<p>interface_name cannot be written.</p>
</section>
<section id="is-ipv4">
<h3>is_ipv4</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vmaddress.is_ipv4">
is_ipv4</dt>
<dd></dd></dl>

<p>Indicates whether the address is IPv4 or IPv6.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The is_ipv4 is part of the base object.</p>
<p>The is_ipv4 cannot be updated.</p>
<p>is_ipv4 cannot be written.</p>
</section>
<section id="mac-address">
<h3>mac_address</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vmaddress.mac_address">
mac_address</dt>
<dd></dd></dl>

<p>The MAC address of the interface.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The mac_address cannot be updated.</p>
<p>mac_address cannot be written.</p>
</section>
<section id="ms-ad-user-data">
<h3>ms_ad_user_data</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vmaddress.ms_ad_user_data">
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
<section id="network">
<h3>network</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vmaddress.network">
network</dt>
<dd></dd></dl>

<p>The network to which this address belongs, in
<a href="/reference/glossary/">IPv4 Address</a>/<a href="/reference/glossary/">CIDR</a> format.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The network cannot be updated.</p>
<p>network cannot be written.</p>
</section>
<section id="network-view">
<h3>network_view</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vmaddress.network_view">
network_view</dt>
<dd></dd></dl>

<p>Network view name of the delegated object.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The network_view is part of the base object.</p>
<p>The network_view cannot be updated.</p>
<p>network_view cannot be written.</p>
</section>
<section id="port-id">
<h3>port_id</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vmaddress.port_id">
port_id</dt>
<dd></dd></dl>

<p>Port identifier of the interface.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The port_id is part of the base object.</p>
<p>The port_id cannot be updated.</p>
<p>port_id cannot be written.</p>
</section>
<section id="private-address">
<h3>private_address</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vmaddress.private_address">
private_address</dt>
<dd></dd></dl>

<p>Private IP address associated with this public
(or elastic or floating) address, if this address is a
public address; otherwise empty.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The private_address cannot be updated.</p>
<p>private_address cannot be written.</p>
</section>
<section id="private-hostname">
<h3>private_hostname</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vmaddress.private_hostname">
private_hostname</dt>
<dd></dd></dl>

<p>Host part of the FQDN of this address if this address
is a private address; otherwise empty</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The private_hostname cannot be updated.</p>
<p>private_hostname cannot be written.</p>
</section>
<section id="public-address">
<h3>public_address</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vmaddress.public_address">
public_address</dt>
<dd></dd></dl>

<p>Public IP address associated with this private address,
if this address is a private address; otherwise empty.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The public_address cannot be updated.</p>
<p>public_address cannot be written.</p>
</section>
<section id="public-hostname">
<h3>public_hostname</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vmaddress.public_hostname">
public_hostname</dt>
<dd></dd></dl>

<p>Host part of the FQDN of this address if this address
is a public (or elastic or floating) address; otherwise empty</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The public_hostname cannot be updated.</p>
<p>public_hostname cannot be written.</p>
</section>
<section id="subnet-address">
<h3>subnet_address</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vmaddress.subnet_address">
subnet_address</dt>
<dd></dd></dl>

<p>Network address of the subnet that is the container of this address.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The subnet_address cannot be updated.</p>
<p>subnet_address cannot be written.</p>
</section>
<section id="subnet-cidr">
<h3>subnet_cidr</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vmaddress.subnet_cidr">
subnet_cidr</dt>
<dd></dd></dl>

<p>CIDR of the subnet that is the container of this address.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The subnet_cidr cannot be updated.</p>
<p>subnet_cidr cannot be written.</p>
</section>
<section id="subnet-id">
<h3>subnet_id</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vmaddress.subnet_id">
subnet_id</dt>
<dd></dd></dl>

<p>Subnet ID that is the container of this address.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The subnet_id cannot be updated.</p>
<p>subnet_id cannot be written.</p>
</section>
<section id="tenant">
<h3>tenant</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vmaddress.tenant">
tenant</dt>
<dd></dd></dl>

<p>The Cloud API Tenant object.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The tenant cannot be updated.</p>
<p>tenant cannot be written.</p>
</section>
<section id="vm-availability-zone">
<h3>vm_availability_zone</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vmaddress.vm_availability_zone">
vm_availability_zone</dt>
<dd></dd></dl>

<p>Availability zone of the VM.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The vm_availability_zone cannot be updated.</p>
<p>vm_availability_zone cannot be written.</p>
</section>
<section id="vm-comment">
<h3>vm_comment</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vmaddress.vm_comment">
vm_comment</dt>
<dd></dd></dl>

<p>VM comment.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The vm_comment cannot be updated.</p>
<p>vm_comment cannot be written.</p>
</section>
<section id="vm-creation-time">
<h3>vm_creation_time</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vmaddress.vm_creation_time">
vm_creation_time</dt>
<dd></dd></dl>

<p>Date/time the VM was first created as NIOS object.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The vm_creation_time cannot be updated.</p>
<p>vm_creation_time cannot be written.</p>
</section>
<section id="vm-hostname">
<h3>vm_hostname</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vmaddress.vm_hostname">
vm_hostname</dt>
<dd></dd></dl>

<p>Host part of the FQDN of the address attached to the
primary interface.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The vm_hostname cannot be updated.</p>
<p>vm_hostname cannot be written.</p>
</section>
<section id="vm-id">
<h3>vm_id</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vmaddress.vm_id">
vm_id</dt>
<dd></dd></dl>

<p>The UUID of the Virtual Machine.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The vm_id cannot be updated.</p>
<p>vm_id cannot be written.</p>
</section>
<section id="vm-kernel-id">
<h3>vm_kernel_id</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vmaddress.vm_kernel_id">
vm_kernel_id</dt>
<dd></dd></dl>

<p>Kernel ID of the VM that this address is associated with.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The vm_kernel_id cannot be updated.</p>
<p>vm_kernel_id cannot be written.</p>
</section>
<section id="vm-last-update-time">
<h3>vm_last_update_time</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vmaddress.vm_last_update_time">
vm_last_update_time</dt>
<dd></dd></dl>

<p>Last time the VM was updated.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The vm_last_update_time cannot be updated.</p>
<p>vm_last_update_time cannot be written.</p>
</section>
<section id="vm-name">
<h3>vm_name</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vmaddress.vm_name">
vm_name</dt>
<dd></dd></dl>

<p>The name of the Virtual Machine.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The vm_name is part of the base object.</p>
<p>The vm_name cannot be updated.</p>
<p>vm_name cannot be written.</p>
</section>
<section id="vm-network-count">
<h3>vm_network_count</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vmaddress.vm_network_count">
vm_network_count</dt>
<dd></dd></dl>

<p>Count of networks containing all the addresses of the VM.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The vm_network_count cannot be updated.</p>
<p>vm_network_count cannot be written.</p>
</section>
<section id="vm-operating-system">
<h3>vm_operating_system</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vmaddress.vm_operating_system">
vm_operating_system</dt>
<dd></dd></dl>

<p>Operating system that the VM is running.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The vm_operating_system cannot be updated.</p>
<p>vm_operating_system cannot be written.</p>
</section>
<section id="vm-type">
<h3>vm_type</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vmaddress.vm_type">
vm_type</dt>
<dd></dd></dl>

<p>Type of the VM this address is associated with.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The vm_type cannot be updated.</p>
<p>vm_type cannot be written.</p>
</section>
<section id="vm-vpc-address">
<h3>vm_vpc_address</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vmaddress.vm_vpc_address">
vm_vpc_address</dt>
<dd></dd></dl>

<p>Network address of the VPC of the VM that this address is
associated with.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The vm_vpc_address cannot be updated.</p>
<p>vm_vpc_address cannot be written.</p>
</section>
<section id="vm-vpc-cidr">
<h3>vm_vpc_cidr</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vmaddress.vm_vpc_cidr">
vm_vpc_cidr</dt>
<dd></dd></dl>

<p>CIDR of the VPC of the VM that this address is
associated with.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The vm_vpc_cidr cannot be updated.</p>
<p>vm_vpc_cidr cannot be written.</p>
</section>
<section id="vm-vpc-id">
<h3>vm_vpc_id</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vmaddress.vm_vpc_id">
vm_vpc_id</dt>
<dd></dd></dl>

<p>Identifier of the VPC where the VM is defined.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The vm_vpc_id cannot be updated.</p>
<p>vm_vpc_id cannot be written.</p>
</section>
<section id="vm-vpc-name">
<h3>vm_vpc_name</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vmaddress.vm_vpc_name">
vm_vpc_name</dt>
<dd></dd></dl>

<p>Name of the VPC where the VM is defined.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The vm_vpc_name cannot be updated.</p>
<p>vm_vpc_name cannot be written.</p>
</section>
<section id="vm-vpc-ref">
<h3>vm_vpc_ref</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vmaddress.vm_vpc_ref">
vm_vpc_ref</dt>
<dd></dd></dl>

<p>Reference to the VPC where the VM is defined.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The vm_vpc_ref cannot be updated.</p>
<p>vm_vpc_ref cannot be written.</p>
</section>
</section>
<section id="search-only-fields">
<h2>Search-only Fields</h2>
<p>These fields are used only for searching. They are not actual members of the object and therefore the server does not return these fields with this name unless they are nested return fields.</p>
<section id="tenant-name">
<h3>tenant_name</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vmaddress.tenant_name">
tenant_name</dt>
<dd></dd></dl>

<p>The name of the tenant associated with the VM.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>tenant_name is a search-only field.</p>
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
<td><p>= ~</p></td>
</tr>
<tr class="row-odd"><td><p>address_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>associated_ip</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>associated_object_types</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>associated_objects</p></td>
<td><p>obj</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>cloud_info</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns_names</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>elastic_address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>interface_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>is_ipv4</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>mac_address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-odd"><td><p>ms_ad_user_data</p></td>
<td><p>struct</p></td>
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
<tr class="row-odd"><td><p>network_view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>port_id</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>private_address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>private_hostname</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>public_address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>public_hostname</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>subnet_address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>subnet_cidr</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>subnet_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>tenant</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>vm_availability_zone</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>vm_comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>vm_creation_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>vm_hostname</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>vm_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>vm_kernel_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>vm_last_update_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>vm_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-odd"><td><p>vm_network_count</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>vm_operating_system</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>vm_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>vm_vpc_address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>vm_vpc_cidr</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>vm_vpc_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>vm_vpc_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>vm_vpc_ref</p></td>
<td><p>String</p></td>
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
<tr class="row-even"><td><p>tenant_name</p></td>
<td><p>String</p></td>
<td><p>= ~</p></td>
</tr>
</tbody>
</table>
</section>
</section>
