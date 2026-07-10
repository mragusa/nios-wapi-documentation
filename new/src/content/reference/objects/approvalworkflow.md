---
layout: "layouts/object.njk"
title: "approvalworkflow : The approval workflow object."
objectName: "approvalworkflow"
objectTitle: "The approval workflow object"
description: "The approval workflow object supports routing certain core network service tasks submitted by an admin group to another approval. You can add an admin group to an approval workflow and define the group as a submitter or an approver group. You can also define when and to whom e-mail notifications must be sent, and configure options such as whether the submitters or approvers must enter a comment or a ticket number when they submit tasks for approval. Approval workflows are useful when you want to control tasks that require reviews."
sourcePath: "current/10.113.21.71/wapidoc/objects/approvalworkflow.html"
permalink: "/reference/objects/approvalworkflow/index.html"
---

## Purpose

The approval workflow object supports routing certain core network service tasks submitted by an admin group to another approval. You can add an admin group to an approval workflow and define the group as a submitter or an approver group. You can also define when and to whom e-mail notifications must be sent, and configure options such as whether the submitters or approvers must enter a comment or a ticket number when they submit tasks for approval. Approval workflows are useful when you want to control tasks that require reviews.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/approvalworkflow` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/approvalworkflow` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `approval_group`
- `submitter_group`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-18-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-18-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-18-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-18-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-18-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-18-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-18-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-18-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-18-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-18-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/approvalworkflow?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-18-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-18-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/approvalworkflow"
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
<div id="tabs-18-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-18-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/approvalworkflow?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-18-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-18-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/approvalworkflow?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-19-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-19-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-19-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-19-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-19-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-19-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-19-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-19-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-19-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-19-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "approval_group": "<approval_group>",   "submitter_group": "<submitter_group>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/approvalworkflow"
```

</div>
<div id="tabs-19-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-19-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "approval_group": "<approval_group>",
  "submitter_group": "<submitter_group>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/approvalworkflow",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-19-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-19-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "approval_group": "<approval_group>",   "submitter_group": "<submitter_group>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/approvalworkflow"
```

</div>
<div id="tabs-19-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-19-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "approval_group": "<approval_group>",
  "submitter_group": "<submitter_group>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/approvalworkflow"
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
    "_ref": "approvalworkflow/<object-reference>",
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

<section id="approvalworkflow-the-approval-workflow-object">

<p>The approval workflow object supports routing certain core network service
tasks submitted by an admin group to another approval. You can add an
admin group to an approval workflow and define the group as a submitter
or an approver group. You can also define when and to whom e-mail
notifications must be sent, and configure options such as whether the
submitters or approvers must enter a comment or a ticket number when they
submit tasks for approval. Approval workflows are useful when you want to
control tasks that require reviews.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to approvalworkflow are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the approval workflow object reference has the
following components:</p>
<blockquote><ul>
<li><p>Submitter group name</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>approvalworkflow/
ZG5zLm9wdGlvbl9kZWZpbml0aW9uJGluZm8uLmZhbHNlLjI1Mg:group-1</p>
</dd>
</dl>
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
<p>The basic version of the object contains the field(s): <strong>approval_group, submitter_group</strong>.</p>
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
<tr class="row-even"><td><p>approval_group</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>submitter_group</p></td>
<td></td>
</tr>
</tbody>
</table>
<section id="approval-group">
<h3>approval_group</h3>
<dl class="wapi attribute">
<dt id="approvalworkflow.approval_group">
approval_group</dt>
<dd></dd></dl>

<p>The approval administration group.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The approval_group is part of the base object.</p>
</section>
<section id="approval-notify-to">
<h3>approval_notify_to</h3>
<dl class="wapi attribute">
<dt id="approvalworkflow.approval_notify_to">
approval_notify_to</dt>
<dd></dd></dl>

<p>The destination for approval task notifications.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>APPROVER</p></li>
<li><p>BOTH</p></li>
<li><p>SUBMITTER</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>BOTH</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="approved-notify-to">
<h3>approved_notify_to</h3>
<dl class="wapi attribute">
<dt id="approvalworkflow.approved_notify_to">
approved_notify_to</dt>
<dd></dd></dl>

<p>The destination for approved task notifications.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>APPROVER</p></li>
<li><p>BOTH</p></li>
<li><p>SUBMITTER</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>BOTH</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="approver-comment">
<h3>approver_comment</h3>
<dl class="wapi attribute">
<dt id="approvalworkflow.approver_comment">
approver_comment</dt>
<dd></dd></dl>

<p>The requirement for the comment when an approver approves a submitted
task.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>OPTIONAL</p></li>
<li><p>REQUIRED</p></li>
<li><p>UNUSED</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>UNUSED</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-approval-notify">
<h3>enable_approval_notify</h3>
<dl class="wapi attribute">
<dt id="approvalworkflow.enable_approval_notify">
enable_approval_notify</dt>
<dd></dd></dl>

<p>Determines whether approval task notifications are enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-approved-notify">
<h3>enable_approved_notify</h3>
<dl class="wapi attribute">
<dt id="approvalworkflow.enable_approved_notify">
enable_approved_notify</dt>
<dd></dd></dl>

<p>Determines whether approved task notifications are enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-failed-notify">
<h3>enable_failed_notify</h3>
<dl class="wapi attribute">
<dt id="approvalworkflow.enable_failed_notify">
enable_failed_notify</dt>
<dd></dd></dl>

<p>Determines whether failed task notifications are enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-notify-group">
<h3>enable_notify_group</h3>
<dl class="wapi attribute">
<dt id="approvalworkflow.enable_notify_group">
enable_notify_group</dt>
<dd></dd></dl>

<p>Determines whether e-mail notifications to admin group’s e-mail
address are enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-notify-user">
<h3>enable_notify_user</h3>
<dl class="wapi attribute">
<dt id="approvalworkflow.enable_notify_user">
enable_notify_user</dt>
<dd></dd></dl>

<p>Determines whether e-mail notifications to an admin member’s e-mail
address are enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-rejected-notify">
<h3>enable_rejected_notify</h3>
<dl class="wapi attribute">
<dt id="approvalworkflow.enable_rejected_notify">
enable_rejected_notify</dt>
<dd></dd></dl>

<p>Determines whether rejected task notifications are enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-rescheduled-notify">
<h3>enable_rescheduled_notify</h3>
<dl class="wapi attribute">
<dt id="approvalworkflow.enable_rescheduled_notify">
enable_rescheduled_notify</dt>
<dd></dd></dl>

<p>Determines whether rescheduled task notifications are enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-succeeded-notify">
<h3>enable_succeeded_notify</h3>
<dl class="wapi attribute">
<dt id="approvalworkflow.enable_succeeded_notify">
enable_succeeded_notify</dt>
<dd></dd></dl>

<p>Determines whether succeeded task notifications are enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="extattrs">
<h3>extattrs</h3>
<dl class="wapi attribute">
<dt id="approvalworkflow.extattrs">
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
<section id="failed-notify-to">
<h3>failed_notify_to</h3>
<dl class="wapi attribute">
<dt id="approvalworkflow.failed_notify_to">
failed_notify_to</dt>
<dd></dd></dl>

<p>The destination for failed task notifications.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>APPROVER</p></li>
<li><p>BOTH</p></li>
<li><p>SUBMITTER</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>BOTH</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="rejected-notify-to">
<h3>rejected_notify_to</h3>
<dl class="wapi attribute">
<dt id="approvalworkflow.rejected_notify_to">
rejected_notify_to</dt>
<dd></dd></dl>

<p>The destination for rejected task notifications.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>APPROVER</p></li>
<li><p>BOTH</p></li>
<li><p>SUBMITTER</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>BOTH</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="rescheduled-notify-to">
<h3>rescheduled_notify_to</h3>
<dl class="wapi attribute">
<dt id="approvalworkflow.rescheduled_notify_to">
rescheduled_notify_to</dt>
<dd></dd></dl>

<p>The destination for rescheduled task notifications.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>APPROVER</p></li>
<li><p>BOTH</p></li>
<li><p>SUBMITTER</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>BOTH</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="submitter-comment">
<h3>submitter_comment</h3>
<dl class="wapi attribute">
<dt id="approvalworkflow.submitter_comment">
submitter_comment</dt>
<dd></dd></dl>

<p>The requirement for the comment when a submitter submits a task
for approval.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>OPTIONAL</p></li>
<li><p>REQUIRED</p></li>
<li><p>UNUSED</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>UNUSED</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="submitter-group">
<h3>submitter_group</h3>
<dl class="wapi attribute">
<dt id="approvalworkflow.submitter_group">
submitter_group</dt>
<dd></dd></dl>

<p>The submitter admininstration group.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The submitter_group is part of the base object.</p>
<p>The submitter_group cannot be updated.</p>
</section>
<section id="succeeded-notify-to">
<h3>succeeded_notify_to</h3>
<dl class="wapi attribute">
<dt id="approvalworkflow.succeeded_notify_to">
succeeded_notify_to</dt>
<dd></dd></dl>

<p>The destination for succeeded task notifications.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>APPROVER</p></li>
<li><p>BOTH</p></li>
<li><p>SUBMITTER</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>BOTH</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ticket-number">
<h3>ticket_number</h3>
<dl class="wapi attribute">
<dt id="approvalworkflow.ticket_number">
ticket_number</dt>
<dd></dd></dl>

<p>The requirement for the ticket number when a submitter submits a task
for approval.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>OPTIONAL</p></li>
<li><p>REQUIRED</p></li>
<li><p>UNUSED</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>UNUSED</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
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
<tr class="row-even"><td><p>approval_group</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>approval_notify_to</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>approved_notify_to</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>approver_comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_approval_notify</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_approved_notify</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_failed_notify</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_notify_group</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_notify_user</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_rejected_notify</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_rescheduled_notify</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_succeeded_notify</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>extattrs</p></td>
<td><p>Extattr</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>ext</p></td>
</tr>
<tr class="row-odd"><td><p>failed_notify_to</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>rejected_notify_to</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>rescheduled_notify_to</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>submitter_comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>submitter_group</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>succeeded_notify_to</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ticket_number</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
</section>
