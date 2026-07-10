---
layout: "layouts/object.njk"
title: "userprofile : User profile object."
objectName: "userprofile"
objectTitle: "User profile object"
description: "The user profile of the admin who has logged in."
sourcePath: "current/10.113.21.71/wapidoc/objects/userprofile.html"
permalink: "/reference/objects/userprofile/index.html"
---

## Purpose

The user profile of the admin who has logged in.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/userprofile` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/userprofile` | Not supported for this object. |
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
<button id="tabs-433-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-433-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-433-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-433-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-433-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-433-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-433-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-433-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-433-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-433-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/userprofile?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-433-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-433-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/userprofile"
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
<div id="tabs-433-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-433-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/userprofile?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-433-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-433-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/userprofile?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "userprofile/<object-reference>",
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

<section id="userprofile-user-profile-object">

<p>The user profile of the admin who has logged in.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to userprofile are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the userprofile object reference has the
following components:</p>
<blockquote><ul>
<li><p>The name of the user who has logged in.</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>userprofile/Li51c2VyX3Byb2ZpbGUkMjI:admin</p>
</dd>
</dl>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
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
<p>The basic version of the object contains the field(s): <strong>name</strong>.</p>
<section id="active-dashboard-type">
<h3>active_dashboard_type</h3>
<dl class="wapi attribute">
<dt id="userprofile.active_dashboard_type">
active_dashboard_type</dt>
<dd></dd></dl>

<p>Determines the active dashboard type.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>INFO</p></li>
<li><p>TASK</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="admin-group">
<h3>admin_group</h3>
<dl class="wapi attribute">
<dt id="userprofile.admin_group">
admin_group</dt>
<dd></dd></dl>

<p>The Admin Group object to which the admin belongs.
An admin user can belong to only one admin group at a time.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The admin_group cannot be updated.</p>
<p>admin_group cannot be written.</p>
</section>
<section id="days-to-expire">
<h3>days_to_expire</h3>
<dl class="wapi attribute">
<dt id="userprofile.days_to_expire">
days_to_expire</dt>
<dd></dd></dl>

<p>The number of days left before the admin’s password expires.</p>
<p><strong>Type</strong></p>
<p>Integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The days_to_expire cannot be updated.</p>
<p>days_to_expire cannot be written.</p>
</section>
<section id="email">
<h3>email</h3>
<dl class="wapi attribute">
<dt id="userprofile.email">
email</dt>
<dd></dd></dl>

<p>The email address of the admin.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="global-search-on-ea">
<h3>global_search_on_ea</h3>
<dl class="wapi attribute">
<dt id="userprofile.global_search_on_ea">
global_search_on_ea</dt>
<dd></dd></dl>

<p>Determines if extensible attribute values will be returned by
global search or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="global-search-on-ni-data">
<h3>global_search_on_ni_data</h3>
<dl class="wapi attribute">
<dt id="userprofile.global_search_on_ni_data">
global_search_on_ni_data</dt>
<dd></dd></dl>

<p>Determines if global search will search for network insight
devices and interfaces or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="grid-admin-groups">
<h3>grid_admin_groups</h3>
<dl class="wapi attribute">
<dt id="userprofile.grid_admin_groups">
grid_admin_groups</dt>
<dd></dd></dl>

<p>List of Admin Group objects that the current user is mapped to.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The grid_admin_groups cannot be updated.</p>
<p>grid_admin_groups cannot be written.</p>
</section>
<section id="last-login">
<h3>last_login</h3>
<dl class="wapi attribute">
<dt id="userprofile.last_login">
last_login</dt>
<dd></dd></dl>

<p>The timestamp when the admin last logged in.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The last_login cannot be updated.</p>
<p>last_login cannot be written.</p>
</section>
<section id="lb-tree-nodes-at-gen-level">
<h3>lb_tree_nodes_at_gen_level</h3>
<dl class="wapi attribute">
<dt id="userprofile.lb_tree_nodes_at_gen_level">
lb_tree_nodes_at_gen_level</dt>
<dd></dd></dl>

<p>Determines how many nodes are displayed at generation levels.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="lb-tree-nodes-at-last-level">
<h3>lb_tree_nodes_at_last_level</h3>
<dl class="wapi attribute">
<dt id="userprofile.lb_tree_nodes_at_last_level">
lb_tree_nodes_at_last_level</dt>
<dd></dd></dl>

<p>Determines how many nodes are displayed at the last level.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="max-count-widgets">
<h3>max_count_widgets</h3>
<dl class="wapi attribute">
<dt id="userprofile.max_count_widgets">
max_count_widgets</dt>
<dd></dd></dl>

<p>The maximum count of widgets that can be added to one dashboard.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="userprofile.name">
name</dt>
<dd></dd></dl>

<p>The admin name.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The name is part of the base object.</p>
<p>The name cannot be updated.</p>
<p>name cannot be written.</p>
</section>
<section id="old-password">
<h3>old_password</h3>
<dl class="wapi attribute">
<dt id="userprofile.old_password">
old_password</dt>
<dd></dd></dl>

<p>The current password that will be replaced by a new password.
To change a password in the database, you must provide both the
current and new password values. This is a write-only attribute.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>old_password is not readable.</p>
</section>
<section id="password">
<h3>password</h3>
<dl class="wapi attribute">
<dt id="userprofile.password">
password</dt>
<dd></dd></dl>

<p>The new password of the admin. To change a password in the database,
you must provide both the current and new password values.
This is a write-only attribute.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>password is not readable.</p>
</section>
<section id="table-size">
<h3>table_size</h3>
<dl class="wapi attribute">
<dt id="userprofile.table_size">
table_size</dt>
<dd></dd></dl>

<p>The number of lines of data a table or a single list view can contain.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="time-zone">
<h3>time_zone</h3>
<dl class="wapi attribute">
<dt id="userprofile.time_zone">
time_zone</dt>
<dd></dd></dl>

<p>The time zone of the admin user.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>Empty value</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>time_zone is associated with the field <a href="#legacy-link-#userprofile-use-time-zone">use_time_zone</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="use-time-zone">
<h3>use_time_zone</h3>
<dl class="wapi attribute">
<dt id="userprofile.use_time_zone">
use_time_zone</dt>
<dd></dd></dl>

<p>Use flag for: time_zone</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="user-type">
<h3>user_type</h3>
<dl class="wapi attribute">
<dt id="userprofile.user_type">
user_type</dt>
<dd></dd></dl>

<p>The admin type.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>LOCAL</p></li>
<li><p>REMOTE</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The user_type cannot be updated.</p>
<p>user_type cannot be written.</p>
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
<tr class="row-even"><td><p>active_dashboard_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>admin_group</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>days_to_expire</p></td>
<td><p>Integer</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>email</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>global_search_on_ea</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>global_search_on_ni_data</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>grid_admin_groups</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>last_login</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>lb_tree_nodes_at_gen_level</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>lb_tree_nodes_at_last_level</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>max_count_widgets</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>old_password</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>password</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>table_size</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>time_zone</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_time_zone</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>user_type</p></td>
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
