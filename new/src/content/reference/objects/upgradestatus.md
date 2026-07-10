---
layout: "layouts/object.njk"
title: "upgradestatus : The upgrade status object."
objectName: "upgradestatus"
objectTitle: "The upgrade status object"
description: "The Upgrade Status object is used to view the upgrade status of Infoblox Grid elements."
sourcePath: "current/10.113.21.71/wapidoc/objects/upgradestatus.html"
permalink: "/reference/objects/upgradestatus/index.html"
---

## Purpose

The Upgrade Status object is used to view the upgrade status of Infoblox Grid elements.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/upgradestatus` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/upgradestatus` | Not supported for this object. |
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
<button id="tabs-432-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-432-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-432-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-432-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-432-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-432-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-432-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-432-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-432-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-432-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/upgradestatus?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-432-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-432-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/upgradestatus"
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
<div id="tabs-432-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-432-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/upgradestatus?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-432-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-432-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/upgradestatus?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "upgradestatus/<object-reference>",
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

<section id="upgradestatus-the-upgrade-status-object">

<p>The Upgrade Status object is used to view the upgrade status
of Infoblox Grid elements.</p>
<section id="note">
<h2>Note</h2>
<p>Parameter type is required for object searches.</p>
</section>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to upgradestatus are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the upgradestatus object reference has the
following components:</p>
<blockquote><ul>
<li><p>Name of the element of the Grid</p></li>
<li><p>Upgrade status of which was requested.</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>upgradestatus/Li51c2VyX3Byb2ZpbGUkMjI:Infoblox</p>
</dd>
</dl>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Modify (update)</p></li>
<li><p>Read by object reference</p></li>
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
<p>The basic version of the object contains the field(s): <strong>alternate_version, comment, current_version, distribution_version, element_status, grid_state, group_state, ha_status, hotfixes, ipv4_address, ipv6_address, member, message, pnode_role, reverted, status_value, status_value_update_time, steps, steps_completed, steps_total, type, upgrade_group, upgrade_state, upgrade_test_status, upload_version</strong>.</p>
<section id="allow-distribution">
<h3>allow_distribution</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.allow_distribution">
allow_distribution</dt>
<dd></dd></dl>

<p>Determines if distribution is allowed for the Grid.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The allow_distribution cannot be updated.</p>
<p>allow_distribution cannot be written.</p>
</section>
<section id="allow-distribution-scheduling">
<h3>allow_distribution_scheduling</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.allow_distribution_scheduling">
allow_distribution_scheduling</dt>
<dd></dd></dl>

<p>Determines if distribution scheduling is allowed.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The allow_distribution_scheduling cannot be updated.</p>
<p>allow_distribution_scheduling cannot be written.</p>
</section>
<section id="allow-upgrade">
<h3>allow_upgrade</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.allow_upgrade">
allow_upgrade</dt>
<dd></dd></dl>

<p>Determines if upgrade is allowed for the Grid.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The allow_upgrade cannot be updated.</p>
<p>allow_upgrade cannot be written.</p>
</section>
<section id="allow-upgrade-cancel">
<h3>allow_upgrade_cancel</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.allow_upgrade_cancel">
allow_upgrade_cancel</dt>
<dd></dd></dl>

<p>Determines if the Grid is allowed to cancel an upgrade.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The allow_upgrade_cancel cannot be updated.</p>
<p>allow_upgrade_cancel cannot be written.</p>
</section>
<section id="allow-upgrade-pause">
<h3>allow_upgrade_pause</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.allow_upgrade_pause">
allow_upgrade_pause</dt>
<dd></dd></dl>

<p>Determines if the Grid is allowed to pause an upgrade.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The allow_upgrade_pause cannot be updated.</p>
<p>allow_upgrade_pause cannot be written.</p>
</section>
<section id="allow-upgrade-resume">
<h3>allow_upgrade_resume</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.allow_upgrade_resume">
allow_upgrade_resume</dt>
<dd></dd></dl>

<p>Determines if the Grid is allowed to resume an upgrade.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The allow_upgrade_resume cannot be updated.</p>
<p>allow_upgrade_resume cannot be written.</p>
</section>
<section id="allow-upgrade-scheduling">
<h3>allow_upgrade_scheduling</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.allow_upgrade_scheduling">
allow_upgrade_scheduling</dt>
<dd></dd></dl>

<p>Determine if the Grid is allowed to schedule an upgrade.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The allow_upgrade_scheduling cannot be updated.</p>
<p>allow_upgrade_scheduling cannot be written.</p>
</section>
<section id="allow-upgrade-test">
<h3>allow_upgrade_test</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.allow_upgrade_test">
allow_upgrade_test</dt>
<dd></dd></dl>

<p>Determines if the Grid is allowed to test an upgrade.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The allow_upgrade_test cannot be updated.</p>
<p>allow_upgrade_test cannot be written.</p>
</section>
<section id="allow-upload">
<h3>allow_upload</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.allow_upload">
allow_upload</dt>
<dd></dd></dl>

<p>Determine if the Grid is allowed to upload a build.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The allow_upload cannot be updated.</p>
<p>allow_upload cannot be written.</p>
</section>
<section id="alternate-version">
<h3>alternate_version</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.alternate_version">
alternate_version</dt>
<dd></dd></dl>

<p>The alternative version.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The alternate_version is part of the base object.</p>
<p>The alternate_version cannot be updated.</p>
<p>alternate_version cannot be written.</p>
</section>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.comment">
comment</dt>
<dd></dd></dl>

<p>Comment in readable format for an upgrade group a or virtual node.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The comment is part of the base object.</p>
<p>The comment cannot be updated.</p>
<p>comment cannot be written.</p>
</section>
<section id="current-version">
<h3>current_version</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.current_version">
current_version</dt>
<dd></dd></dl>

<p>The current version.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The current_version is part of the base object.</p>
<p>The current_version cannot be updated.</p>
<p>current_version cannot be written.</p>
</section>
<section id="current-version-summary">
<h3>current_version_summary</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.current_version_summary">
current_version_summary</dt>
<dd></dd></dl>

<p>Current version summary for the ‘type’ requested.
This field can be requested for the Grid, a certain group that
has virtual nodes as subelements, or for the overall group status.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The current_version_summary cannot be updated.</p>
<p>current_version_summary cannot be written.</p>
</section>
<section id="distribution-schedule-active">
<h3>distribution_schedule_active</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.distribution_schedule_active">
distribution_schedule_active</dt>
<dd></dd></dl>

<p>Determines if the distribution schedule is active for the Grid.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The distribution_schedule_active cannot be updated.</p>
<p>distribution_schedule_active cannot be written.</p>
</section>
<section id="distribution-schedule-time">
<h3>distribution_schedule_time</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.distribution_schedule_time">
distribution_schedule_time</dt>
<dd></dd></dl>

<p>The Grid master distribution schedule time.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The distribution_schedule_time cannot be updated.</p>
<p>distribution_schedule_time cannot be written.</p>
</section>
<section id="distribution-state">
<h3>distribution_state</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.distribution_state">
distribution_state</dt>
<dd></dd></dl>

<p>The current state of distribution process.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>COMPLETED</p></li>
<li><p>NONE</p></li>
<li><p>PROGRESSING</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The distribution_state cannot be updated.</p>
<p>distribution_state cannot be written.</p>
</section>
<section id="distribution-version">
<h3>distribution_version</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.distribution_version">
distribution_version</dt>
<dd></dd></dl>

<p>The version that is distributed.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The distribution_version is part of the base object.</p>
<p>The distribution_version cannot be updated.</p>
<p>distribution_version cannot be written.</p>
</section>
<section id="distribution-version-summary">
<h3>distribution_version_summary</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.distribution_version_summary">
distribution_version_summary</dt>
<dd></dd></dl>

<p>Distribution version summary for the ‘type’ requested.
This field can be requested for the Grid, a certain group that
has virtual nodes as subelements, or for the overall group status.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The distribution_version_summary cannot be updated.</p>
<p>distribution_version_summary cannot be written.</p>
</section>
<section id="element-status">
<h3>element_status</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.element_status">
element_status</dt>
<dd></dd></dl>

<p>The status of a certain element with regards to the type requested.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>FAILED</p></li>
<li><p>OFFLINE</p></li>
<li><p>WARNING</p></li>
<li><p>WORKING</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The element_status is part of the base object.</p>
<p>The element_status cannot be updated.</p>
<p>element_status cannot be written.</p>
</section>
<section id="grid-state">
<h3>grid_state</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.grid_state">
grid_state</dt>
<dd></dd></dl>

<p>The state of the Grid.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>DEFAULT</p></li>
<li><p>DISTRIBUTING</p></li>
<li><p>DISTRIBUTING_COMPLETE</p></li>
<li><p>DISTRIBUTING_ENDED</p></li>
<li><p>DISTRIBUTING_FAILED</p></li>
<li><p>DISTRIBUTING_PAUSED</p></li>
<li><p>DOWNGRADING_COMPLETE</p></li>
<li><p>DOWNGRADING_FAILED</p></li>
<li><p>NONE</p></li>
<li><p>REVERTING</p></li>
<li><p>REVERTING_COMPLETE</p></li>
<li><p>REVERTING_FAILED</p></li>
<li><p>TEST_UPGRADING</p></li>
<li><p>UPGRADING</p></li>
<li><p>UPGRADING_COMPLETE</p></li>
<li><p>UPGRADING_FAILED</p></li>
<li><p>UPGRADING_PAUSED</p></li>
<li><p>UPLOADED</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The grid_state is part of the base object.</p>
<p>The grid_state cannot be updated.</p>
<p>grid_state cannot be written.</p>
</section>
<section id="group-state">
<h3>group_state</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.group_state">
group_state</dt>
<dd></dd></dl>

<p>The state of a group.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>GROUP_DISTRIBUTING</p></li>
<li><p>GROUP_DISTRIBUTING_COMPLETE</p></li>
<li><p>GROUP_DISTRIBUTING_FAILED</p></li>
<li><p>GROUP_DISTRIBUTING_WAITING</p></li>
<li><p>GROUP_NONE</p></li>
<li><p>GROUP_UPGRADING</p></li>
<li><p>GROUP_UPGRADING_COMPLETE</p></li>
<li><p>GROUP_UPGRADING_WAITING</p></li>
<li><p>UPGRADE_STARTED</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The group_state is part of the base object.</p>
<p>The group_state cannot be updated.</p>
<p>group_state cannot be written.</p>
</section>
<section id="ha-status">
<h3>ha_status</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.ha_status">
ha_status</dt>
<dd></dd></dl>

<p>Status of the HA pair.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>ACTIVE</p></li>
<li><p>NOT_CONFIGURED</p></li>
<li><p>PASSIVE</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The ha_status is part of the base object.</p>
<p>The ha_status cannot be updated.</p>
<p>ha_status cannot be written.</p>
</section>
<section id="hotfixes">
<h3>hotfixes</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.hotfixes">
hotfixes</dt>
<dd></dd></dl>

<p>The list of hotfixes.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Upgrade process hotfix</a> struct array.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The hotfixes is part of the base object.</p>
<p>The hotfixes cannot be updated.</p>
<p>hotfixes cannot be written.</p>
</section>
<section id="ipv4-address">
<h3>ipv4_address</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.ipv4_address">
ipv4_address</dt>
<dd></dd></dl>

<p>The <a href="/reference/glossary/">IPv4 Address</a> of virtual node or physical one.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The ipv4_address is part of the base object.</p>
<p>The ipv4_address cannot be updated.</p>
<p>ipv4_address cannot be written.</p>
</section>
<section id="ipv6-address">
<h3>ipv6_address</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.ipv6_address">
ipv6_address</dt>
<dd></dd></dl>

<p>The <a href="/reference/glossary/">IPv6 Address</a> of virtual node or physical one.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The ipv6_address is part of the base object.</p>
<p>The ipv6_address cannot be updated.</p>
<p>ipv6_address cannot be written.</p>
</section>
<section id="member">
<h3>member</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.member">
member</dt>
<dd></dd></dl>

<p>Member that participates in the upgrade process.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The member is part of the base object.</p>
<p>The member cannot be updated.</p>
<p>member cannot be written.</p>
</section>
<section id="message">
<h3>message</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.message">
message</dt>
<dd></dd></dl>

<p>The Grid message.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The message is part of the base object.</p>
<p>The message cannot be updated.</p>
<p>message cannot be written.</p>
</section>
<section id="pnode-role">
<h3>pnode_role</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.pnode_role">
pnode_role</dt>
<dd></dd></dl>

<p>Status of the physical node in the HA pair.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The pnode_role is part of the base object.</p>
<p>The pnode_role cannot be updated.</p>
<p>pnode_role cannot be written.</p>
</section>
<section id="reverted">
<h3>reverted</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.reverted">
reverted</dt>
<dd></dd></dl>

<p>Determines if the upgrade process is reverted.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The reverted is part of the base object.</p>
<p>The reverted cannot be updated.</p>
<p>reverted cannot be written.</p>
</section>
<section id="status-time">
<h3>status_time</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.status_time">
status_time</dt>
<dd></dd></dl>

<p>The status time.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The status_time cannot be updated.</p>
<p>status_time cannot be written.</p>
</section>
<section id="status-value">
<h3>status_value</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.status_value">
status_value</dt>
<dd></dd></dl>

<p>Status of a certain group, virtual node or physical node.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>COMPLETED</p></li>
<li><p>FAILURE</p></li>
<li><p>NOT_CONNECTED</p></li>
<li><p>NO_STATUS</p></li>
<li><p>PROGRESSING</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The status_value is part of the base object.</p>
<p>The status_value cannot be updated.</p>
<p>status_value cannot be written.</p>
</section>
<section id="status-value-update-time">
<h3>status_value_update_time</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.status_value_update_time">
status_value_update_time</dt>
<dd></dd></dl>

<p>Timestamp of when the status was updated.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The status_value_update_time is part of the base object.</p>
<p>The status_value_update_time cannot be updated.</p>
<p>status_value_update_time cannot be written.</p>
</section>
<section id="steps">
<h3>steps</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.steps">
steps</dt>
<dd></dd></dl>

<p>The list of upgrade process steps.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Upgrade process step</a> struct array.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The steps is part of the base object.</p>
<p>The steps cannot be updated.</p>
<p>steps cannot be written.</p>
</section>
<section id="steps-completed">
<h3>steps_completed</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.steps_completed">
steps_completed</dt>
<dd></dd></dl>

<p>The number of steps done.</p>
<p><strong>Type</strong></p>
<p>Integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The steps_completed is part of the base object.</p>
<p>The steps_completed cannot be updated.</p>
<p>steps_completed cannot be written.</p>
</section>
<section id="steps-total">
<h3>steps_total</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.steps_total">
steps_total</dt>
<dd></dd></dl>

<p>Total number steps in the upgrade process.</p>
<p><strong>Type</strong></p>
<p>Integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The steps_total is part of the base object.</p>
<p>The steps_total cannot be updated.</p>
<p>steps_total cannot be written.</p>
</section>
<section id="subelement-type">
<h3>subelement_type</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.subelement_type">
subelement_type</dt>
<dd></dd></dl>

<p>The type of subelements to be requested. If ‘type’ is ‘GROUP’, or
‘VNODE’, then ‘upgrade_group’ or ‘member’ should have proper values for
an operation to return data specific for the values passed.
Otherwise, overall data is returned for every group or physical node.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>GROUP</p></li>
<li><p>PNODE</p></li>
<li><p>VNODE</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The subelement_type cannot be updated.</p>
<p>subelement_type cannot be written.</p>
</section>
<section id="subelements-completed">
<h3>subelements_completed</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.subelements_completed">
subelements_completed</dt>
<dd></dd></dl>

<p>Number of subelements that have accomplished an upgrade.</p>
<p><strong>Type</strong></p>
<p>Integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The subelements_completed cannot be updated.</p>
<p>subelements_completed cannot be written.</p>
</section>
<section id="subelements-status">
<h3>subelements_status</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.subelements_status">
subelements_status</dt>
<dd></dd></dl>

<p>The upgrade process information of subelements.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="#legacy-link-#">upgradestatus</a> object array.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="subelements-total">
<h3>subelements_total</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.subelements_total">
subelements_total</dt>
<dd></dd></dl>

<p>Number of subelements number in a certain group, virtual node,
or the Grid.</p>
<p><strong>Type</strong></p>
<p>Integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The subelements_total cannot be updated.</p>
<p>subelements_total cannot be written.</p>
</section>
<section id="type">
<h3>type</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.type">
type</dt>
<dd></dd></dl>

<p>The type of upper level elements to be requested.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>GRID</p></li>
<li><p>GROUP</p></li>
<li><p>PNODE</p></li>
<li><p>VNODE</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The type is part of the base object.</p>
<p>The type cannot be updated.</p>
<p>type cannot be written.</p>
</section>
<section id="upgrade-group">
<h3>upgrade_group</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.upgrade_group">
upgrade_group</dt>
<dd></dd></dl>

<p>Upgrade group that participates in the upgrade process.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The upgrade_group is part of the base object.</p>
<p>The upgrade_group cannot be updated.</p>
<p>upgrade_group cannot be written.</p>
</section>
<section id="upgrade-schedule-active">
<h3>upgrade_schedule_active</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.upgrade_schedule_active">
upgrade_schedule_active</dt>
<dd></dd></dl>

<p>Determines if the upgrade schedule is active.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The upgrade_schedule_active cannot be updated.</p>
<p>upgrade_schedule_active cannot be written.</p>
</section>
<section id="upgrade-state">
<h3>upgrade_state</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.upgrade_state">
upgrade_state</dt>
<dd></dd></dl>

<p>The upgrade state of the Grid.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>NONE</p></li>
<li><p>PROGRESSING</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The upgrade_state is part of the base object.</p>
<p>The upgrade_state cannot be updated.</p>
<p>upgrade_state cannot be written.</p>
</section>
<section id="upgrade-test-status">
<h3>upgrade_test_status</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.upgrade_test_status">
upgrade_test_status</dt>
<dd></dd></dl>

<p>The upgrade test status of the Grid.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>COMPLETED</p></li>
<li><p>FAILED</p></li>
<li><p>NONE</p></li>
<li><p>PROGRESSING</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The upgrade_test_status is part of the base object.</p>
<p>The upgrade_test_status cannot be updated.</p>
<p>upgrade_test_status cannot be written.</p>
</section>
<section id="upload-version">
<h3>upload_version</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.upload_version">
upload_version</dt>
<dd></dd></dl>

<p>The version that is uploaded.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The upload_version is part of the base object.</p>
<p>The upload_version cannot be updated.</p>
<p>upload_version cannot be written.</p>
</section>
<section id="upload-version-summary">
<h3>upload_version_summary</h3>
<dl class="wapi attribute">
<dt id="upgradestatus.upload_version_summary">
upload_version_summary</dt>
<dd></dd></dl>

<p>Upload version summary for the ‘type’ requested.
This field can be requested for the Grid, a certain group that
has virtual nodes as subelements, or overall group status.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The upload_version_summary cannot be updated.</p>
<p>upload_version_summary cannot be written.</p>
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
<tr class="row-even"><td><p>allow_distribution</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>allow_distribution_scheduling</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>allow_upgrade</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>allow_upgrade_cancel</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>allow_upgrade_pause</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>allow_upgrade_resume</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>allow_upgrade_scheduling</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>allow_upgrade_test</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>allow_upload</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>alternate_version</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>current_version</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>current_version_summary</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>distribution_schedule_active</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>distribution_schedule_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>distribution_state</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>distribution_version</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>distribution_version_summary</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>element_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>grid_state</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>group_state</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ha_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>hotfixes</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv4_address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>member</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>message</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>pnode_role</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>reverted</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>status_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>status_value</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>status_value_update_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>steps</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>steps_completed</p></td>
<td><p>Integer</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>steps_total</p></td>
<td><p>Integer</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>subelement_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>subelements_completed</p></td>
<td><p>Integer</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>subelements_status</p></td>
<td><p>[obj]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>subelements_total</p></td>
<td><p>Integer</p></td>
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
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>upgrade_group</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>upgrade_schedule_active</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>upgrade_state</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>upgrade_test_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>upload_version</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>upload_version_summary</p></td>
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
