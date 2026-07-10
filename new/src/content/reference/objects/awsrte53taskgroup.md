---
layout: "layouts/object.njk"
title: "awsrte53taskgroup : AWS Route53 task group object."
objectName: "awsrte53taskgroup"
objectTitle: "AWS Route53 task group object"
description: "An AWS Route53 task group is a collection of one or more tasks allowing you to specify various zone filters to retrieve DNS zone data from AWS Route53 service using specified AWS user credentials. Grouping these tasks together helps organize related groups of sync data, enable/disable these and manage the grid member these run on."
sourcePath: "current/10.113.21.71/wapidoc/objects/awsrte53taskgroup.html"
permalink: "/reference/objects/awsrte53taskgroup/index.html"
---

## Purpose

An AWS Route53 task group is a collection of one or more tasks allowing you to specify various zone filters to retrieve DNS zone data from AWS Route53 service using specified AWS user credentials. Grouping these tasks together helps organize related groups of sync data, enable/disable these and manage the grid member these run on.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/awsrte53taskgroup` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/awsrte53taskgroup` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `aws_account_ids_file_token`
- `consolidated_view`
- `grid_member`
- `name`
- `network_view`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-21-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-21-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-21-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-21-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-21-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-21-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-21-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-21-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-21-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-21-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/awsrte53taskgroup?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-21-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-21-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/awsrte53taskgroup"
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
<div id="tabs-21-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-21-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/awsrte53taskgroup?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-21-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-21-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/awsrte53taskgroup?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-22-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-22-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-22-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-22-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-22-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-22-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-22-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-22-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-22-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-22-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "aws_account_ids_file_token": "<aws_account_ids_file_token>",   "consolidated_view": "<consolidated_view>",   "grid_member": "<grid_member>",   "name": "<name>",   "network_view": "<network_view>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/awsrte53taskgroup"
```

</div>
<div id="tabs-22-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-22-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "aws_account_ids_file_token": "<aws_account_ids_file_token>",
  "consolidated_view": "<consolidated_view>",
  "grid_member": "<grid_member>",
  "name": "<name>",
  "network_view": "<network_view>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/awsrte53taskgroup",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-22-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-22-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "aws_account_ids_file_token": "<aws_account_ids_file_token>",   "consolidated_view": "<consolidated_view>",   "grid_member": "<grid_member>",   "name": "<name>",   "network_view": "<network_view>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/awsrte53taskgroup"
```

</div>
<div id="tabs-22-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-22-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "aws_account_ids_file_token": "<aws_account_ids_file_token>",
  "consolidated_view": "<consolidated_view>",
  "grid_member": "<grid_member>",
  "name": "<name>",
  "network_view": "<network_view>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/awsrte53taskgroup"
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
    "_ref": "awsrte53taskgroup/<object-reference>",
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

<section id="awsrte53taskgroup-aws-route53-task-group-object">

<p>An AWS Route53 task group is a collection of one or more tasks
allowing you to specify various zone filters to retrieve DNS
zone data from AWS Route53 service using specified AWS user
credentials. Grouping these tasks together helps organize
related groups of sync data, enable/disable these and manage
the grid member these run on.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to awsrte53taskgroup are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the name server group object reference has the
following components:</p>
<blockquote><ul>
<li><p>Name of the AWS Route53 task group</p></li>
</ul>
</blockquote>
<p>Example: awsrte53taskgroup/ZG5zLmJpbmRfY25h:extdatagroup</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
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
<p>The basic version of the object contains the field(s): <strong>account_id, comment, disabled, name, sync_child_accounts, sync_status</strong>.</p>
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
<tr class="row-even"><td><p>aws_account_ids_file_token</p></td>
<td><p>See the field description for more information</p></td>
</tr>
<tr class="row-odd"><td><p>consolidated_view</p></td>
<td><p>See the field description for more information</p></td>
</tr>
<tr class="row-even"><td><p>grid_member</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td></td>
</tr>
<tr class="row-even"><td><p>network_view</p></td>
<td><p>See the field description for more information</p></td>
</tr>
</tbody>
</table>
<section id="account-id">
<h3>account_id</h3>
<dl class="wapi attribute">
<dt id="awsrte53taskgroup.account_id">
account_id</dt>
<dd></dd></dl>

<p>The AWS Account ID associated with this task group.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The account_id is part of the base object.</p>
<p>The account_id cannot be updated.</p>
<p>account_id cannot be written.</p>
</section>
<section id="accounts-list">
<h3>accounts_list</h3>
<dl class="wapi attribute">
<dt id="awsrte53taskgroup.accounts_list">
accounts_list</dt>
<dd></dd></dl>

<p>The AWS Account IDs list associated with this task group.</p>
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
<section id="aws-account-ids-file-token">
<h3>aws_account_ids_file_token</h3>
<dl class="wapi attribute">
<dt id="awsrte53taskgroup.aws_account_ids_file_token">
aws_account_ids_file_token</dt>
<dd></dd></dl>

<p>The AWS account IDs file’s token.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The aws_account_ids_file_token is required if multiple_accounts_sync_policy is set to UPLOAD_CHILDREN</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="awsrte53taskgroup.comment">
comment</dt>
<dd></dd></dl>

<p>Comment for the task group; maximum 256 characters.</p>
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
<p><strong>Notes</strong></p>
<p>The comment is part of the base object.</p>
</section>
<section id="consolidate-zones">
<h3>consolidate_zones</h3>
<dl class="wapi attribute">
<dt id="awsrte53taskgroup.consolidate_zones">
consolidate_zones</dt>
<dd></dd></dl>

<p>Indicates if all zones need to be saved into a single view.</p>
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
<p>The consolidate_zones cannot be updated.</p>
</section>
<section id="consolidated-view">
<h3>consolidated_view</h3>
<dl class="wapi attribute">
<dt id="awsrte53taskgroup.consolidated_view">
consolidated_view</dt>
<dd></dd></dl>

<p>The name of the DNS view for consolidating zones.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The consolidated view is required if consolidate_zones is set and network_view_mapping_policy is DIRECT</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The consolidated_view cannot be updated.</p>
</section>
<section id="disabled">
<h3>disabled</h3>
<dl class="wapi attribute">
<dt id="awsrte53taskgroup.disabled">
disabled</dt>
<dd></dd></dl>

<p>Indicates if the task group is enabled or disabled.</p>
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
<p>The disabled is part of the base object.</p>
</section>
<section id="grid-member">
<h3>grid_member</h3>
<dl class="wapi attribute">
<dt id="awsrte53taskgroup.grid_member">
grid_member</dt>
<dd></dd></dl>

<p>Member on which the tasks in this task group will be run.</p>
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
<section id="multiple-accounts-sync-policy">
<h3>multiple_accounts_sync_policy</h3>
<dl class="wapi attribute">
<dt id="awsrte53taskgroup.multiple_accounts_sync_policy">
multiple_accounts_sync_policy</dt>
<dd></dd></dl>

<p>Discover all child accounts or Upload child account ids to discover..</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>DISCOVER_CHILDREN</p></li>
<li><p>NONE</p></li>
<li><p>UPLOAD_CHILDREN</p></li>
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
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="awsrte53taskgroup.name">
name</dt>
<dd></dd></dl>

<p>The name of this AWS Route53 sync task group.</p>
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
<section id="network-view">
<h3>network_view</h3>
<dl class="wapi attribute">
<dt id="awsrte53taskgroup.network_view">
network_view</dt>
<dd></dd></dl>

<p>The name of the tenant’s network view.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The network view required if network_view_mapping_policy is set to DIRECT</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The network_view cannot be updated.</p>
</section>
<section id="network-view-mapping-policy">
<h3>network_view_mapping_policy</h3>
<dl class="wapi attribute">
<dt id="awsrte53taskgroup.network_view_mapping_policy">
network_view_mapping_policy</dt>
<dd></dd></dl>

<p>The network view mapping policy.</p>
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
<p>The default value is <em>AUTO_CREATE</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The network_view_mapping_policy cannot be updated.</p>
</section>
<section id="role-arn">
<h3>role_arn</h3>
<dl class="wapi attribute">
<dt id="awsrte53taskgroup.role_arn">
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
<section id="sync-child-accounts">
<h3>sync_child_accounts</h3>
<dl class="wapi attribute">
<dt id="awsrte53taskgroup.sync_child_accounts">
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
<section id="sync-status">
<h3>sync_status</h3>
<dl class="wapi attribute">
<dt id="awsrte53taskgroup.sync_status">
sync_status</dt>
<dd></dd></dl>

<p>Indicate the overall sync status of this task group.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>ERROR</p></li>
<li><p>NEW</p></li>
<li><p>OK</p></li>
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
<p>The sync_status is part of the base object.</p>
<p>The sync_status cannot be updated.</p>
<p>sync_status cannot be written.</p>
</section>
<section id="task-list">
<h3>task_list</h3>
<dl class="wapi attribute">
<dt id="awsrte53taskgroup.task_list">
task_list</dt>
<dd></dd></dl>

<p>List of AWS Route53 tasks in this group.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">AWS Route53 task</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
</section>
<section id="function-calls">
<h2>Function Calls</h2>
<section id="task-control">
<h3>task_control</h3>
<p>This function performs action on a task. Current support is for
RUN action.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>action</strong> ( String. Valid values are: “RUN” ). This parameter is mandatory.
The task control action to perform. Currently only
start is supported.</p>
<p><strong>cloud_dns_server_type</strong> ( String. Valid values are: “AWS”, “Azure” ). This parameter is mandatory.
This field containes the name of the cloud provider.</p>
<p><strong>task_name</strong> ( String. ). This parameter is mandatory.
This field containes the name of the task to perform
this action on.</p>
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
<tr class="row-even"><td><p>account_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>accounts_list</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>aws_account_ids_file_token</p></td>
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
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>consolidate_zones</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>consolidated_view</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>disabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>grid_member</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>multiple_accounts_sync_policy</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>network_view</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>network_view_mapping_policy</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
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
<tr class="row-odd"><td><p>sync_child_accounts</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>sync_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>task_list</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
<p>* Required in some cases, see detailed field description above.</p>
</section>
</section>
