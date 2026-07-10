---
layout: "layouts/object.njk"
title: "grid:cloudapi:vm : Grid Cloud API vm object."
objectName: "grid:cloudapi:vm"
objectTitle: "Grid Cloud API vm object"
description: "A vm object represents a virtual machine which encompasses network elements such as IP addresses (fixed and floating, private and public), DNS names and all related extensive attributes."
sourcePath: "current/10.113.21.71/wapidoc/objects/grid.cloudapi.vm.html"
permalink: "/reference/objects/grid-cloudapi-vm/index.html"
---

## Purpose

A vm object represents a virtual machine which encompasses network elements such as IP addresses (fixed and floating, private and public), DNS names and all related extensive attributes.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/grid:cloudapi:vm` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/grid:cloudapi:vm` | Not supported for this object. |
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
<button id="tabs-147-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-147-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-147-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-147-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-147-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-147-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-147-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-147-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-147-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-147-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:cloudapi:vm?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-147-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-147-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/grid:cloudapi:vm"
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
<div id="tabs-147-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-147-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:cloudapi:vm?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-147-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-147-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/grid:cloudapi:vm?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "grid:cloudapi:vm/<object-reference>",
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

<section id="grid-cloudapi-vm-grid-cloud-api-vm-object">

<p>A vm object represents a virtual machine which encompasses network elements
such as IP addresses (fixed and floating, private and public), DNS names and
all related extensive attributes.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to grid:cloudapi:vm are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a vm object reference has the following
components:</p>
<blockquote><ul>
<li><p>ID of the VM</p></li>
<li><p>Name of the VM</p></li>
</ul>
</blockquote>
<p>Example: grid:cloudapi:vm/ZGldHdvcmtfdmlldyQxMTk:i-bfc15674/vm1</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Permissions</p></li>
<li><p>Global search (searches via <a href="#legacy-link-">the search object</a>)</p></li>
<li><p>Scheduling</p></li>
<li><p>CSV export</p></li>
</ul>
</section>
<section id="fields">
<h2>Fields</h2>
<p>These fields are actual members of the object;
thus, they can be requested by using _return_fields,
if the fields are readable.</p>
<p>The basic version of the object contains the field(s): <strong>comment, id, name</strong>.</p>
<section id="availability-zone">
<h3>availability_zone</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vm.availability_zone">
availability_zone</dt>
<dd></dd></dl>

<p>Availability zone of the VM.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The availability_zone cannot be updated.</p>
<p>availability_zone cannot be written.</p>
</section>
<section id="cloud-info">
<h3>cloud_info</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vm.cloud_info">
cloud_info</dt>
<dd></dd></dl>

<p>Structure containing all the cloud API related information
for this object.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Cloud Information</a> struct.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The cloud_info cannot be updated.</p>
<p>cloud_info cannot be written.</p>
</section>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vm.comment">
comment</dt>
<dd></dd></dl>

<p>Comment for the vm object; maximum 1024 characters.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The comment is part of the base object.</p>
</section>
<section id="elastic-ip-address">
<h3>elastic_ip_address</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vm.elastic_ip_address">
elastic_ip_address</dt>
<dd></dd></dl>

<p>Elastic IP address associated with the VM’s primary interface.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The elastic_ip_address cannot be updated.</p>
<p>elastic_ip_address cannot be written.</p>
</section>
<section id="extattrs">
<h3>extattrs</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vm.extattrs">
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
<section id="first-seen">
<h3>first_seen</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vm.first_seen">
first_seen</dt>
<dd></dd></dl>

<p>The timestamp when the VM was first seen in the system.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The first_seen cannot be updated.</p>
<p>first_seen cannot be written.</p>
</section>
<section id="hostname">
<h3>hostname</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vm.hostname">
hostname</dt>
<dd></dd></dl>

<p>Hostname part of the FQDN for the address associated with the VM’s
primary interface.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The hostname cannot be updated.</p>
<p>hostname cannot be written.</p>
</section>
<section id="id">
<h3>id</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vm.id">
id</dt>
<dd></dd></dl>

<p>Unique ID associated with the VM. This is set only when the VM
is first created.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The id is part of the base object.</p>
<p>The id cannot be updated.</p>
<p>id cannot be written.</p>
</section>
<section id="kernel-id">
<h3>kernel_id</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vm.kernel_id">
kernel_id</dt>
<dd></dd></dl>

<p>Identifier of the kernel that this VM is running;
maximum 128 characters.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="last-seen">
<h3>last_seen</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vm.last_seen">
last_seen</dt>
<dd></dd></dl>

<p>The timestamp when the last event associated with the VM happened.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The last_seen cannot be updated.</p>
<p>last_seen cannot be written.</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vm.name">
name</dt>
<dd></dd></dl>

<p>Name of the VM.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The name is part of the base object.</p>
</section>
<section id="network-count">
<h3>network_count</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vm.network_count">
network_count</dt>
<dd></dd></dl>

<p>Number of Networks containing any address associated with this VM.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The network_count cannot be updated.</p>
<p>network_count cannot be written.</p>
</section>
<section id="operating-system">
<h3>operating_system</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vm.operating_system">
operating_system</dt>
<dd></dd></dl>

<p>Guest Operating system that this VM is running; maximum 128 characters.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="primary-mac-address">
<h3>primary_mac_address</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vm.primary_mac_address">
primary_mac_address</dt>
<dd></dd></dl>

<p>MAC address associated with the VM’s primary interface.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The primary_mac_address cannot be updated.</p>
<p>primary_mac_address cannot be written.</p>
</section>
<section id="subnet-address">
<h3>subnet_address</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vm.subnet_address">
subnet_address</dt>
<dd></dd></dl>

<p>Address of the network that is the container of the address
associated with the VM’s primary interface.</p>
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
<dt id="grid:cloudapi:vm.subnet_cidr">
subnet_cidr</dt>
<dd></dd></dl>

<p>CIDR of the network that is the container of the address
associated with the VM’s primary interface.</p>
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
<dt id="grid:cloudapi:vm.subnet_id">
subnet_id</dt>
<dd></dd></dl>

<p>Subnet ID of the network that is the container of the address
associated with the VM’s primary interface.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The subnet_id cannot be updated.</p>
<p>subnet_id cannot be written.</p>
</section>
<section id="tenant-name">
<h3>tenant_name</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vm.tenant_name">
tenant_name</dt>
<dd></dd></dl>

<p>Name of the tenant associated with the VM.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The tenant_name cannot be updated.</p>
<p>tenant_name cannot be written.</p>
</section>
<section id="vm-type">
<h3>vm_type</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vm.vm_type">
vm_type</dt>
<dd></dd></dl>

<p>VM type; maximum 64 characters.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="vpc-address">
<h3>vpc_address</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vm.vpc_address">
vpc_address</dt>
<dd></dd></dl>

<p>Network address of the parent VPC.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The vpc_address cannot be updated.</p>
<p>vpc_address cannot be written.</p>
</section>
<section id="vpc-cidr">
<h3>vpc_cidr</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vm.vpc_cidr">
vpc_cidr</dt>
<dd></dd></dl>

<p>Network CIDR of the parent VPC.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The vpc_cidr cannot be updated.</p>
<p>vpc_cidr cannot be written.</p>
</section>
<section id="vpc-id">
<h3>vpc_id</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vm.vpc_id">
vpc_id</dt>
<dd></dd></dl>

<p>Identifier of the parent VPC.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The vpc_id cannot be updated.</p>
<p>vpc_id cannot be written.</p>
</section>
<section id="vpc-name">
<h3>vpc_name</h3>
<dl class="wapi attribute">
<dt id="grid:cloudapi:vm.vpc_name">
vpc_name</dt>
<dd></dd></dl>

<p>Name of the parent VPC.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The vpc_name cannot be updated.</p>
<p>vpc_name cannot be written.</p>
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
<tr class="row-even"><td><p>availability_zone</p></td>
<td><p>String</p></td>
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
<tr class="row-even"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>elastic_ip_address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>extattrs</p></td>
<td><p>Extattr</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>ext</p></td>
</tr>
<tr class="row-odd"><td><p>first_seen</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>hostname</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>kernel_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>last_seen</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>network_count</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>operating_system</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>primary_mac_address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>subnet_address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>subnet_cidr</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>subnet_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>tenant_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>vm_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>vpc_address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>vpc_cidr</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>vpc_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>vpc_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
</section>
