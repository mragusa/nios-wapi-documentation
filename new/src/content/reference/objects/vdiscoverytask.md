---
layout: "layouts/object.njk"
title: "vdiscoverytask : Discovery task object."
objectName: "vdiscoverytask"
objectTitle: "Discovery task object"
description: "This object represents vDiscovery Task."
sourcePath: "current/10.113.21.71/wapidoc/objects/vdiscoverytask.html"
permalink: "/reference/objects/vdiscoverytask/index.html"
---

## Purpose

This object represents vDiscovery Task.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/vdiscoverytask` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/vdiscoverytask` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `auto_consolidate_cloud_ea`
- `auto_consolidate_managed_tenant`
- `auto_consolidate_managed_vm`
- `auto_create_dns_hostname_template`
- `auto_create_dns_record_type`
- `cdiscovery_file_token`
- `dns_view_private_ip`
- `dns_view_public_ip`
- `domain_name`
- `driver_type`
- `identity_version`
- `member`
- `merge_data`
- `name`
- `password`
- `private_network_view_mapping_policy`
- `public_network_view_mapping_policy`
- `selected_regions`
- `service_account_file_token`
- `update_metadata`
- `use_identity`
- `username`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-434-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-434-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-434-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-434-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-434-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-434-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-434-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-434-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-434-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-434-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/vdiscoverytask?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-434-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-434-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/vdiscoverytask"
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
<div id="tabs-434-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-434-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/vdiscoverytask?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-434-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-434-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/vdiscoverytask?_return_fields%2B=comment&_max_results=25"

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

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-435-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-435-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-435-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-435-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-435-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-435-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-435-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-435-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-435-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-435-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "auto_consolidate_cloud_ea": "<auto_consolidate_cloud_ea>",   "auto_consolidate_managed_tenant": "<auto_consolidate_managed_tenant>",   "auto_consolidate_managed_vm": "<auto_consolidate_managed_vm>",   "auto_create_dns_hostname_template": "<auto_create_dns_hostname_template>",   "auto_create_dns_record_type": "<auto_create_dns_record_type>",   "cdiscovery_file_token": "<cdiscovery_file_token>",   "dns_view_private_ip": "<dns_view_private_ip>",   "dns_view_public_ip": "<dns_view_public_ip>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/vdiscoverytask"
```

</div>
<div id="tabs-435-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-435-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "auto_consolidate_cloud_ea": "<auto_consolidate_cloud_ea>",
  "auto_consolidate_managed_tenant": "<auto_consolidate_managed_tenant>",
  "auto_consolidate_managed_vm": "<auto_consolidate_managed_vm>",
  "auto_create_dns_hostname_template": "<auto_create_dns_hostname_template>",
  "auto_create_dns_record_type": "<auto_create_dns_record_type>",
  "cdiscovery_file_token": "<cdiscovery_file_token>",
  "dns_view_private_ip": "<dns_view_private_ip>",
  "dns_view_public_ip": "<dns_view_public_ip>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/vdiscoverytask",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-435-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-435-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "auto_consolidate_cloud_ea": "<auto_consolidate_cloud_ea>",   "auto_consolidate_managed_tenant": "<auto_consolidate_managed_tenant>",   "auto_consolidate_managed_vm": "<auto_consolidate_managed_vm>",   "auto_create_dns_hostname_template": "<auto_create_dns_hostname_template>",   "auto_create_dns_record_type": "<auto_create_dns_record_type>",   "cdiscovery_file_token": "<cdiscovery_file_token>",   "dns_view_private_ip": "<dns_view_private_ip>",   "dns_view_public_ip": "<dns_view_public_ip>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/vdiscoverytask"
```

</div>
<div id="tabs-435-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-435-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "auto_consolidate_cloud_ea": "<auto_consolidate_cloud_ea>",
  "auto_consolidate_managed_tenant": "<auto_consolidate_managed_tenant>",
  "auto_consolidate_managed_vm": "<auto_consolidate_managed_vm>",
  "auto_create_dns_hostname_template": "<auto_create_dns_hostname_template>",
  "auto_create_dns_record_type": "<auto_create_dns_record_type>",
  "cdiscovery_file_token": "<cdiscovery_file_token>",
  "dns_view_private_ip": "<dns_view_private_ip>",
  "dns_view_public_ip": "<dns_view_public_ip>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/vdiscoverytask"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body
```

</div>
</div>

## Success Response

Successful GET searches return a JSON list. Successful POST, PUT, and DELETE operations commonly return an object reference string unless return-field options request an object.

```json
[
  {
    "_ref": "vdiscoverytask/<object-reference>",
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

<section id="vdiscoverytask-discovery-task-object">

<p>This object represents vDiscovery Task.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to vdiscoverytask are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of a vDiscovery Task  object reference has the following
components:</p>
<ul>
<li><p>The name of the Task.</p></li>
</ul>
<p>Example: vdiscoverytask/ZG5zLmNkaXNjb3ZlcnlfdGFzayR0YXNrMTA:task10</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>
</section>
<section id="fields">
<h2>Fields</h2>
<p>These fields are actual members of the object;
thus, they can be requested by using _return_fields,
if the fields are readable.</p>
<p>The basic version of the object contains the field(s): <strong>govcloud_enabled, name, state, sync_child_accounts</strong>.</p>
<p>The following fields are required to create this object:</p>
<table class="docutils align-default">
<colgroup>
<col />
<col />
</colgroup>
<thead>
<tr class="row-odd"><th class="head"><p>Field</p></th>
<th class="head"><p>Notes</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even"><td><p>auto_consolidate_cloud_ea</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>auto_consolidate_managed_tenant</p></td>
<td></td>
</tr>
<tr class="row-even"><td><p>auto_consolidate_managed_vm</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>auto_create_dns_hostname_template</p></td>
<td><p>See the field description for more information</p></td>
</tr>
<tr class="row-even"><td><p>auto_create_dns_record_type</p></td>
<td><p>See the field description for more information</p></td>
</tr>
<tr class="row-odd"><td><p>cdiscovery_file_token</p></td>
<td><p>See the field description for more information</p></td>
</tr>
<tr class="row-even"><td><p>dns_view_private_ip</p></td>
<td><p>See the field description for more information</p></td>
</tr>
<tr class="row-odd"><td><p>dns_view_public_ip</p></td>
<td><p>See the field description for more information</p></td>
</tr>
<tr class="row-even"><td><p>domain_name</p></td>
<td><p>See the field description for more information</p></td>
</tr>
<tr class="row-odd"><td><p>driver_type</p></td>
<td></td>
</tr>
<tr class="row-even"><td><p>identity_version</p></td>
<td><p>The field is required when driver_type is OPENSTACK.</p></td>
</tr>
<tr class="row-odd"><td><p>member</p></td>
<td></td>
</tr>
<tr class="row-even"><td><p>merge_data</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td></td>
</tr>
<tr class="row-even"><td><p>password</p></td>
<td><p>The field is required when credentials_type is DIRECT.</p></td>
</tr>
<tr class="row-odd"><td><p>private_network_view_mapping_policy</p></td>
<td></td>
</tr>
<tr class="row-even"><td><p>public_network_view_mapping_policy</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>selected_regions</p></td>
<td><p>See the field description for more information</p></td>
</tr>
<tr class="row-even"><td><p>service_account_file_token</p></td>
<td><p>See the field description for more information</p></td>
</tr>
<tr class="row-odd"><td><p>update_metadata</p></td>
<td></td>
</tr>
<tr class="row-even"><td><p>use_identity</p></td>
<td><p>See the field description for more information</p></td>
</tr>
<tr class="row-odd"><td><p>username</p></td>
<td><p>The field is required when credentials_type is DIRECT.</p></td>
</tr>
</tbody>
</table>
<section id="accounts-list">
<h3>accounts_list</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.accounts_list">
accounts_list</dt>
<dd></dd></dl>

<p>The AWS Account IDs or GCP Project IDs list associated with this task.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The accounts_list cannot be updated.</p>
<p>accounts_list cannot be written.</p>
</section>
<section id="allow-unsecured-connection">
<h3>allow_unsecured_connection</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.allow_unsecured_connection">
allow_unsecured_connection</dt>
<dd></dd></dl>

<p>Allow unsecured connection over HTTPS and bypass validation
of the remote SSL certificate.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="auto-consolidate-cloud-ea">
<h3>auto_consolidate_cloud_ea</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.auto_consolidate_cloud_ea">
auto_consolidate_cloud_ea</dt>
<dd></dd></dl>

<p>Whether to insert or update cloud EAs with discovery data.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="auto-consolidate-managed-tenant">
<h3>auto_consolidate_managed_tenant</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.auto_consolidate_managed_tenant">
auto_consolidate_managed_tenant</dt>
<dd></dd></dl>

<p>Whether to replace managed tenant with discovery tenant
data.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="auto-consolidate-managed-vm">
<h3>auto_consolidate_managed_vm</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.auto_consolidate_managed_vm">
auto_consolidate_managed_vm</dt>
<dd></dd></dl>

<p>Whether to replace managed virtual machine with discovery vm
data.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="auto-create-dns-hostname-template">
<h3>auto_create_dns_hostname_template</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.auto_create_dns_hostname_template">
auto_create_dns_hostname_template</dt>
<dd></dd></dl>

<p>Template string used to generate host name.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The field is required when auto_create_dns_record is set.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="auto-create-dns-record">
<h3>auto_create_dns_record</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.auto_create_dns_record">
auto_create_dns_record</dt>
<dd></dd></dl>

<p>Control whether to create or update DNS record using
discovered data.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="auto-create-dns-record-type">
<h3>auto_create_dns_record_type</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.auto_create_dns_record_type">
auto_create_dns_record_type</dt>
<dd></dd></dl>

<p>Indicates the type of record to create if the auto create
DNS record is enabled.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>A_PTR_RECORD</p></li>
<li><p>HOST_RECORD</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The field is required when auto_create_dns_record is set.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="cdiscovery-file-token">
<h3>cdiscovery_file_token</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.cdiscovery_file_token">
cdiscovery_file_token</dt>
<dd></dd></dl>

<p>The AWS account IDs or GCP Project IDs file’s token.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The cdiscovery_file_token is required if multiple_accounts_sync_policy is set to UPLOAD</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.comment">
comment</dt>
<dd></dd></dl>

<p>Comment on the task.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="credentials-type">
<h3>credentials_type</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.credentials_type">
credentials_type</dt>
<dd></dd></dl>

<p>Credentials type used for connecting to the cloud management
platform.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>DIRECT</p></li>
<li><p>INDIRECT</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dns-view-private-ip">
<h3>dns_view_private_ip</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.dns_view_private_ip">
dns_view_private_ip</dt>
<dd></dd></dl>

<p>The DNS view name for private IPs.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>If you configure this option, you must also set update_dns_view_private_ip to True. Otherwise, set update_dns_view_private_ip to False.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="dns-view-public-ip">
<h3>dns_view_public_ip</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.dns_view_public_ip">
dns_view_public_ip</dt>
<dd></dd></dl>

<p>The DNS view name for public IPs.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>If you configure this option, you must also set update_dns_view_public_ip to True. Otherwise, set update_dns_view_public_ip to False.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="domain-name">
<h3>domain_name</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.domain_name">
domain_name</dt>
<dd></dd></dl>

<p>The name of the domain to use with keystone v3.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The field is required when identity_version is KEYSTONE_V3.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
</section>
<section id="driver-type">
<h3>driver_type</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.driver_type">
driver_type</dt>
<dd></dd></dl>

<p>Type of discovery driver.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>AWS</p></li>
<li><p>AZURE</p></li>
<li><p>GCP</p></li>
<li><p>OPENSTACK</p></li>
<li><p>VMWARE</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="enable-filter">
<h3>enable_filter</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.enable_filter">
enable_filter</dt>
<dd></dd></dl>

<p>Enable filter for cloud discovery task</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="enabled">
<h3>enabled</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.enabled">
enabled</dt>
<dd></dd></dl>

<p>Whether to enabled the cloud discovery or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="fqdn-or-ip">
<h3>fqdn_or_ip</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.fqdn_or_ip">
fqdn_or_ip</dt>
<dd></dd></dl>

<p>FQDN or IP of the cloud management platform.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
</section>
<section id="govcloud-enabled">
<h3>govcloud_enabled</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.govcloud_enabled">
govcloud_enabled</dt>
<dd></dd></dl>

<p>Indicates if gov cloud is enabled or disabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The govcloud_enabled is part of the base object.</p>
</section>
<section id="identity-version">
<h3>identity_version</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.identity_version">
identity_version</dt>
<dd></dd></dl>

<p>Identity service version.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>KEYSTONE_V2</p></li>
<li><p>KEYSTONE_V3</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The field is required when driver_type is OPENSTACK.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="last-run">
<h3>last_run</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.last_run">
last_run</dt>
<dd></dd></dl>

<p>Timestamp of last run.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The last_run cannot be updated.</p>
<p>last_run cannot be written.</p>
</section>
<section id="member">
<h3>member</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.member">
member</dt>
<dd></dd></dl>

<p>Member on which cloud discovery will be run.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="merge-data">
<h3>merge_data</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.merge_data">
merge_data</dt>
<dd></dd></dl>

<p>Whether to replace the old data with new or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="multiple-accounts-sync-policy">
<h3>multiple_accounts_sync_policy</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.multiple_accounts_sync_policy">
multiple_accounts_sync_policy</dt>
<dd></dd></dl>

<p>Discover all child accounts or Upload child account ids to discover..</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>DISCOVER</p></li>
<li><p>UPLOAD</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>DISCOVER</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.name">
name</dt>
<dd></dd></dl>

<p>Name of this cloud discovery task. Uniquely identify a task.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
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
<section id="network-filter">
<h3>network_filter</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.network_filter">
network_filter</dt>
<dd></dd></dl>

<p>Options to filter the networks in cdiscovery task.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>EXCLUDE</p></li>
<li><p>INCLUDE</p></li>
<li><p>NONE</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>NONE</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="network-list">
<h3>network_list</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.network_list">
network_list</dt>
<dd></dd></dl>

<p>List of networks to filter in cdiscovery task.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="password">
<h3>password</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.password">
password</dt>
<dd></dd></dl>

<p>Password used for connecting to the cloud management platform.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The field is required when credentials_type is DIRECT.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>password is not readable.</p>
</section>
<section id="port">
<h3>port</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.port">
port</dt>
<dd></dd></dl>

<p>Connection port used for connecting to the cloud management
platform.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>443</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul>
</section>
<section id="private-network-view">
<h3>private_network_view</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.private_network_view">
private_network_view</dt>
<dd></dd></dl>

<p>Network view for private IPs.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="private-network-view-mapping-policy">
<h3>private_network_view_mapping_policy</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.private_network_view_mapping_policy">
private_network_view_mapping_policy</dt>
<dd></dd></dl>

<p>Mapping policy for the network view for private IPs in
discovery data.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>AUTO_CREATE</p></li>
<li><p>DIRECT</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="protocol">
<h3>protocol</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.protocol">
protocol</dt>
<dd></dd></dl>

<p>Connection protocol used for connecting to the cloud
management platform.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>HTTP</p></li>
<li><p>HTTPS</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>HTTPS</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="public-network-view">
<h3>public_network_view</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.public_network_view">
public_network_view</dt>
<dd></dd></dl>

<p>Network view for public IPs.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="public-network-view-mapping-policy">
<h3>public_network_view_mapping_policy</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.public_network_view_mapping_policy">
public_network_view_mapping_policy</dt>
<dd></dd></dl>

<p>Mapping policy for the network view for public IPs in
discovery data.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>AUTO_CREATE</p></li>
<li><p>DIRECT</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="role-arn">
<h3>role_arn</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.role_arn">
role_arn</dt>
<dd></dd></dl>

<p>Role ARN for syncing child accounts; maximum 128 characters.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
</section>
<section id="scheduled-run">
<h3>scheduled_run</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.scheduled_run">
scheduled_run</dt>
<dd></dd></dl>

<p>Schedule setting for cloud discovery task.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Schedule Setting</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="selected-regions">
<h3>selected_regions</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.selected_regions">
selected_regions</dt>
<dd></dd></dl>

<p>String containing selected regions for discovery in comma separated format.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>selected_regions is required when the driver_type is AWS.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="service-account-file">
<h3>service_account_file</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.service_account_file">
service_account_file</dt>
<dd></dd></dl>

<p>The service_account_file for GCP.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
</section>
<section id="service-account-file-token">
<h3>service_account_file_token</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.service_account_file_token">
service_account_file_token</dt>
<dd></dd></dl>

<p>Service account file’s token.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The service_account_file token is required for GCP vdiscovery jobs</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="state">
<h3>state</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.state">
state</dt>
<dd></dd></dl>

<p>Current state of this task.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>CANCEL_COMPLETE</p></li>
<li><p>CANCEL_PENDING</p></li>
<li><p>COMPLETE</p></li>
<li><p>ERROR</p></li>
<li><p>IDLE</p></li>
<li><p>READY</p></li>
<li><p>RUNNING</p></li>
<li><p>WARNING</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The state is part of the base object.</p>
<p>The state cannot be updated.</p>
<p>state cannot be written.</p>
</section>
<section id="state-msg">
<h3>state_msg</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.state_msg">
state_msg</dt>
<dd></dd></dl>

<p>State message of the complete discovery process.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The state_msg cannot be updated.</p>
<p>state_msg cannot be written.</p>
</section>
<section id="sync-child-accounts">
<h3>sync_child_accounts</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.sync_child_accounts">
sync_child_accounts</dt>
<dd></dd></dl>

<p>Synchronizing child accounts is enabled or disabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The sync_child_accounts is part of the base object.</p>
</section>
<section id="update-dns-view-private-ip">
<h3>update_dns_view_private_ip</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.update_dns_view_private_ip">
update_dns_view_private_ip</dt>
<dd></dd></dl>

<p>If set to true, the appliance uses a specific DNS view for
private IPs.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="update-dns-view-public-ip">
<h3>update_dns_view_public_ip</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.update_dns_view_public_ip">
update_dns_view_public_ip</dt>
<dd></dd></dl>

<p>If set to true, the appliance uses a specific DNS view for
public IPs.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="update-metadata">
<h3>update_metadata</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.update_metadata">
update_metadata</dt>
<dd></dd></dl>

<p>Whether to update metadata as a result of this network
discovery.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-identity">
<h3>use_identity</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.use_identity">
use_identity</dt>
<dd></dd></dl>

<p>If set true, all keystone connection will use “/identity”
endpoint and port value will be ignored.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The field is required when driver_type is OPENSTACK. The default value is False</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="username">
<h3>username</h3>
<dl class="wapi attribute">
<dt id="vdiscoverytask.username">
username</dt>
<dd></dd></dl>

<p>Username used for connecting to the cloud management platform.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The field is required when credentials_type is DIRECT.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
</section>
</section>
<section id="function-calls">
<h2>Function Calls</h2>
<section id="vdiscovery-control">
<h3>vdiscovery_control</h3>
<p>This function provides the following control to a cloud
discovery task : start a task and cancel a task.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>action</strong> ( String. Valid values are: “START”, “CANCEL” )
Action being requested.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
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
<tr class="row-even"><td><p>accounts_list</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>allow_unsecured_connection</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>auto_consolidate_cloud_ea</p></td>
<td><p>Bool</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>auto_consolidate_managed_tenant</p></td>
<td><p>Bool</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>auto_consolidate_managed_vm</p></td>
<td><p>Bool</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>auto_create_dns_hostname_template</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>auto_create_dns_record</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>auto_create_dns_record_type</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cdiscovery_file_token</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>credentials_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns_view_private_ip</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>dns_view_public_ip</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>domain_name</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>driver_type</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>enable_filter</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>fqdn_or_ip</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>govcloud_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>identity_version</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>last_run</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>member</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>merge_data</p></td>
<td><p>Bool</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>multiple_accounts_sync_policy</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>network_filter</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>network_list</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>password</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>port</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-odd"><td><p>private_network_view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>private_network_view_mapping_policy</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>protocol</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>public_network_view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>public_network_view_mapping_policy</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>role_arn</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>scheduled_run</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>selected_regions</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>service_account_file</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>service_account_file_token</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>state</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>state_msg</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>sync_child_accounts</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>update_dns_view_private_ip</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>update_dns_view_public_ip</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>update_metadata</p></td>
<td><p>Bool</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_identity</p></td>
<td><p>Bool</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>username</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
</tbody>
</table>
<p>* Required in some cases, see detailed field description above.</p>
</section>
</section>
