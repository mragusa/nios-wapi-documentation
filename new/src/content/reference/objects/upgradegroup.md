---
layout: "layouts/object.njk"
title: "upgradegroup : Upgrade group object."
objectName: "upgradegroup"
objectTitle: "Upgrade group object"
description: "To minimize the impact of Grid upgrades on system operations, you can organize members into upgrade groups and schedule their software distributions. The upgrade group object provides configuration of upgrade and software distribution for members included in the upgrade group."
sourcePath: "current/10.113.21.71/wapidoc/objects/upgradegroup.html"
permalink: "/reference/objects/upgradegroup/index.html"
---

## Purpose

To minimize the impact of Grid upgrades on system operations, you can organize members into upgrade groups and schedule their software distributions. The upgrade group object provides configuration of upgrade and software distribution for members included in the upgrade group.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/upgradegroup` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/upgradegroup` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `name`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-429-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-429-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-429-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-429-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-429-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-429-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-429-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-429-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-429-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-429-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/upgradegroup?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-429-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-429-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/upgradegroup"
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
<div id="tabs-429-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-429-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/upgradegroup?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-429-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-429-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/upgradegroup?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-430-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-430-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-430-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-430-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-430-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-430-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-430-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-430-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-430-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-430-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "name": "<name>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/upgradegroup"
```

</div>
<div id="tabs-430-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-430-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "name": "<name>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/upgradegroup",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-430-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-430-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "name": "<name>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/upgradegroup"
```

</div>
<div id="tabs-430-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-430-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "name": "<name>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/upgradegroup"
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
    "_ref": "upgradegroup/<object-reference>",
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

<section id="upgradegroup-upgrade-group-object">

<p>To minimize the impact of Grid upgrades on system operations, you can
organize members into upgrade groups and schedule their software
distributions. The upgrade group object provides configuration of
upgrade and software distribution for members included in the
upgrade group.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to upgradegroup are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the upgrade group object reference has
the following components:</p>
<blockquote><ul>
<li><p>The upgrade group name</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>upgradegroup/
ZG5zLm9wdGlvbl9kZWZpbml0aW9uJGluZm8uLmZhbHNlLjI1Mg:group1</p>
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
<p>The basic version of the object contains the field(s): <strong>comment, name</strong>.</p>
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
<tr class="row-even"><td><p>name</p></td>
<td></td>
</tr>
</tbody>
</table>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="upgradegroup.comment">
comment</dt>
<dd></dd></dl>

<p>The upgrade group descriptive comment.</p>
<p><strong>Type</strong></p>
<p>String.</p>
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
<section id="distribution-dependent-group">
<h3>distribution_dependent_group</h3>
<dl class="wapi attribute">
<dt id="upgradegroup.distribution_dependent_group">
distribution_dependent_group</dt>
<dd></dd></dl>

<p>The distribution dependent group name.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="distribution-policy">
<h3>distribution_policy</h3>
<dl class="wapi attribute">
<dt id="upgradegroup.distribution_policy">
distribution_policy</dt>
<dd></dd></dl>

<p>The distribution scheduling policy.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>SEQUENTIALLY</p></li>
<li><p>SIMULTANEOUSLY</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>SIMULTANEOUSLY</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="distribution-time">
<h3>distribution_time</h3>
<dl class="wapi attribute">
<dt id="upgradegroup.distribution_time">
distribution_time</dt>
<dd></dd></dl>

<p>The time of the next scheduled distribution.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="members">
<h3>members</h3>
<dl class="wapi attribute">
<dt id="upgradegroup.members">
members</dt>
<dd></dd></dl>

<p>The upgrade group members.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Upgrade group member structure</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="upgradegroup.name">
name</dt>
<dd></dd></dl>

<p>The upgrade group name.</p>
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
<section id="time-zone">
<h3>time_zone</h3>
<dl class="wapi attribute">
<dt id="upgradegroup.time_zone">
time_zone</dt>
<dd></dd></dl>

<p>The time zone for scheduling operations.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The time_zone cannot be updated.</p>
<p>time_zone cannot be written.</p>
</section>
<section id="upgrade-dependent-group">
<h3>upgrade_dependent_group</h3>
<dl class="wapi attribute">
<dt id="upgradegroup.upgrade_dependent_group">
upgrade_dependent_group</dt>
<dd></dd></dl>

<p>The upgrade dependent group name.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="upgrade-policy">
<h3>upgrade_policy</h3>
<dl class="wapi attribute">
<dt id="upgradegroup.upgrade_policy">
upgrade_policy</dt>
<dd></dd></dl>

<p>The upgrade scheduling policy.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>SEQUENTIALLY</p></li>
<li><p>SIMULTANEOUSLY</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>SEQUENTIALLY</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="upgrade-time">
<h3>upgrade_time</h3>
<dl class="wapi attribute">
<dt id="upgradegroup.upgrade_time">
upgrade_time</dt>
<dd></dd></dl>

<p>The time of the next scheduled upgrade.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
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
<tr class="row-even"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>distribution_dependent_group</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>distribution_policy</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>distribution_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>members</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>time_zone</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>upgrade_dependent_group</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>upgrade_policy</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>upgrade_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
</section>
