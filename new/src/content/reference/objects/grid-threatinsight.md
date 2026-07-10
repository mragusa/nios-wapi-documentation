---
layout: "layouts/object.njk"
title: "grid:threatinsight : Grid threat insight object."
objectName: "grid:threatinsight"
objectTitle: "Grid threat insight object"
description: "To mitigate DNS data exfiltration, Infoblox DNS threat insight employs analytics algorithms that analyze incoming DNS queries and responses to detect DNS tunneling traffic."
sourcePath: "current/10.113.21.71/wapidoc/objects/grid.threatinsight.html"
permalink: "/reference/objects/grid-threatinsight/index.html"
---

## Purpose

To mitigate DNS data exfiltration, Infoblox DNS threat insight employs analytics algorithms that analyze incoming DNS queries and responses to detect DNS tunneling traffic.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/grid:threatinsight` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/grid:threatinsight` | Not supported for this object. |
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
<button id="tabs-165-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-165-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-165-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-165-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-165-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-165-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-165-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-165-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-165-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-165-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:threatinsight?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-165-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-165-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/grid:threatinsight"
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
<div id="tabs-165-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-165-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:threatinsight?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-165-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-165-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/grid:threatinsight?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "grid:threatinsight/<object-reference>",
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

<section id="grid-threatinsight-grid-threat-insight-object">

<p>To mitigate DNS data exfiltration, Infoblox DNS threat insight employs
analytics algorithms that analyze incoming DNS queries and responses to
detect DNS tunneling traffic.</p>
<p>The Grid threat insight object contains settings and information about
updates download, and mitigation response policy zone to which queries on
blocklisted domains are transfered.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to grid:threatinsight are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the Grid threat insight object reference has the
following components:</p>
<blockquote><ul>
<li><p>The name of the Grid</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>grid:threatinsight/
ZG5zLm9wdGlvbl9kZWZpbml0aW9uJGluZm8uLmZhbHNlLjI1Mg:Infoblox</p>
</dd>
</dl>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>
</section>
<section id="fields">
<h2>Fields</h2>
<p>These fields are actual members of the object;
thus, they can be requested by using _return_fields,
if the fields are readable.</p>
<p>The basic version of the object contains the field(s): <strong>enable_auto_download, enable_scheduled_download, module_update_policy, name</strong>.</p>
<section id="allowlist-update-policy">
<h3>allowlist_update_policy</h3>
<dl class="wapi attribute">
<dt id="grid:threatinsight.allowlist_update_policy">
allowlist_update_policy</dt>
<dd></dd></dl>

<p>allowlist update policy (manual or automatic)</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>AUTOMATIC</p></li>
<li><p>MANUAL</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>AUTOMATIC</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="configure-domain-collapsing">
<h3>configure_domain_collapsing</h3>
<dl class="wapi attribute">
<dt id="grid:threatinsight.configure_domain_collapsing">
configure_domain_collapsing</dt>
<dd></dd></dl>

<p>Disable domain collapsing at grid level</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="current-allowlist">
<h3>current_allowlist</h3>
<dl class="wapi attribute">
<dt id="grid:threatinsight.current_allowlist">
current_allowlist</dt>
<dd></dd></dl>

<p>The Grid allowlist.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The current_allowlist cannot be updated.</p>
<p>current_allowlist cannot be written.</p>
</section>
<section id="current-moduleset">
<h3>current_moduleset</h3>
<dl class="wapi attribute">
<dt id="grid:threatinsight.current_moduleset">
current_moduleset</dt>
<dd></dd></dl>

<p>The current threat insight module set.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The current_moduleset cannot be updated.</p>
<p>current_moduleset cannot be written.</p>
</section>
<section id="dns-tunnel-block-list-rpz-zones">
<h3>dns_tunnel_block_list_rpz_zones</h3>
<dl class="wapi attribute">
<dt id="grid:threatinsight.dns_tunnel_block_list_rpz_zones">
dns_tunnel_block_list_rpz_zones</dt>
<dd></dd></dl>

<p>The list of response policy zones for DNS tunnelling requests.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="#legacy-link-">zone_rp</a> object array.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="domain-collapsing-level">
<h3>domain_collapsing_level</h3>
<dl class="wapi attribute">
<dt id="grid:threatinsight.domain_collapsing_level">
domain_collapsing_level</dt>
<dd></dd></dl>

<p>Level of domain collapsing</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>2</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-allowlist-auto-download">
<h3>enable_allowlist_auto_download</h3>
<dl class="wapi attribute">
<dt id="grid:threatinsight.enable_allowlist_auto_download">
enable_allowlist_auto_download</dt>
<dd></dd></dl>

<p>Indicates whether auto download service is enabled</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-allowlist-scheduled-download">
<h3>enable_allowlist_scheduled_download</h3>
<dl class="wapi attribute">
<dt id="grid:threatinsight.enable_allowlist_scheduled_download">
enable_allowlist_scheduled_download</dt>
<dd></dd></dl>

<p>Indicates whether the custom scheduled settings for auto download
is enabled. If false then default frequency is once per 24 hours</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-auto-download">
<h3>enable_auto_download</h3>
<dl class="wapi attribute">
<dt id="grid:threatinsight.enable_auto_download">
enable_auto_download</dt>
<dd></dd></dl>

<p>Determines whether the automatic threat insight module set download
is enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The enable_auto_download is part of the base object.</p>
</section>
<section id="enable-scheduled-download">
<h3>enable_scheduled_download</h3>
<dl class="wapi attribute">
<dt id="grid:threatinsight.enable_scheduled_download">
enable_scheduled_download</dt>
<dd></dd></dl>

<p>Determines whether the scheduled download of the threat insight
module set is enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The enable_scheduled_download is part of the base object.</p>
</section>
<section id="last-allowlist-update-time">
<h3>last_allowlist_update_time</h3>
<dl class="wapi attribute">
<dt id="grid:threatinsight.last_allowlist_update_time">
last_allowlist_update_time</dt>
<dd></dd></dl>

<p>The last update time for the threat insight allowlist.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The last_allowlist_update_time cannot be updated.</p>
<p>last_allowlist_update_time cannot be written.</p>
</section>
<section id="last-allowlist-update-version">
<h3>last_allowlist_update_version</h3>
<dl class="wapi attribute">
<dt id="grid:threatinsight.last_allowlist_update_version">
last_allowlist_update_version</dt>
<dd></dd></dl>

<p>The version number of the last updated threat insight allowlist.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The last_allowlist_update_version cannot be updated.</p>
<p>last_allowlist_update_version cannot be written.</p>
</section>
<section id="last-checked-for-allowlist-update">
<h3>last_checked_for_allowlist_update</h3>
<dl class="wapi attribute">
<dt id="grid:threatinsight.last_checked_for_allowlist_update">
last_checked_for_allowlist_update</dt>
<dd></dd></dl>

<p>Timestamp of last checked allowlist</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The last_checked_for_allowlist_update cannot be updated.</p>
<p>last_checked_for_allowlist_update cannot be written.</p>
</section>
<section id="last-checked-for-package-update">
<h3>last_checked_for_package_update</h3>
<dl class="wapi attribute">
<dt id="grid:threatinsight.last_checked_for_package_update">
last_checked_for_package_update</dt>
<dd></dd></dl>

<p>The last update time for the threat analytics moduleset package.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The last_checked_for_package_update cannot be updated.</p>
<p>last_checked_for_package_update cannot be written.</p>
</section>
<section id="last-checked-for-update">
<h3>last_checked_for_update</h3>
<dl class="wapi attribute">
<dt id="grid:threatinsight.last_checked_for_update">
last_checked_for_update</dt>
<dd></dd></dl>

<p>The last time when the threat insight module set was checked for
the update.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The last_checked_for_update cannot be updated.</p>
<p>last_checked_for_update cannot be written.</p>
</section>
<section id="last-module-update-time">
<h3>last_module_update_time</h3>
<dl class="wapi attribute">
<dt id="grid:threatinsight.last_module_update_time">
last_module_update_time</dt>
<dd></dd></dl>

<p>The last update time for the threat insight module set.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The last_module_update_time cannot be updated.</p>
<p>last_module_update_time cannot be written.</p>
</section>
<section id="last-module-update-version">
<h3>last_module_update_version</h3>
<dl class="wapi attribute">
<dt id="grid:threatinsight.last_module_update_version">
last_module_update_version</dt>
<dd></dd></dl>

<p>The version number of the last updated threat insight module set.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The last_module_update_version cannot be updated.</p>
<p>last_module_update_version cannot be written.</p>
</section>
<section id="last-updated-package-version">
<h3>last_updated_package_version</h3>
<dl class="wapi attribute">
<dt id="grid:threatinsight.last_updated_package_version">
last_updated_package_version</dt>
<dd></dd></dl>

<p>The version number of the last updated Moduleset package.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The last_updated_package_version cannot be updated.</p>
<p>last_updated_package_version cannot be written.</p>
</section>
<section id="module-update-policy">
<h3>module_update_policy</h3>
<dl class="wapi attribute">
<dt id="grid:threatinsight.module_update_policy">
module_update_policy</dt>
<dd></dd></dl>

<p>The update policy for the threat insight module set.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>AUTOMATIC</p></li>
<li><p>MANUAL</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>AUTOMATIC</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The module_update_policy is part of the base object.</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="grid:threatinsight.name">
name</dt>
<dd></dd></dl>

<p>The Grid name.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The name is part of the base object.</p>
<p>The name cannot be updated.</p>
<p>name cannot be written.</p>
</section>
<section id="scheduled-allowlist-download">
<h3>scheduled_allowlist_download</h3>
<dl class="wapi attribute">
<dt id="grid:threatinsight.scheduled_allowlist_download">
scheduled_allowlist_download</dt>
<dd></dd></dl>

<p>Schedule setting for automatic allowlist update run</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Schedule Setting</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="scheduled-download">
<h3>scheduled_download</h3>
<dl class="wapi attribute">
<dt id="grid:threatinsight.scheduled_download">
scheduled_download</dt>
<dd></dd></dl>

<p>The schedule settings for the threat insight module set download.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Schedule Setting</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
</section>
<section id="function-calls">
<h2>Function Calls</h2>
<section id="download-threat-insight-allowlist-update">
<h3>download_threat_insight_allowlist_update</h3>
<p>Use this method to download and apply update for the threat insight
allowlist.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>is_allowlist</strong> ( Bool. ). This parameter is mandatory.
Parameter to differentiate whether it is allowlist or moduleset</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="download-threat-insight-moduleset-update">
<h3>download_threat_insight_moduleset_update</h3>
<p>Use this method to download and apply update for the threat insight
moduleset.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="move-blocklist-rpz-to-allow-list">
<h3>move_blocklist_rpz_to_allow_list</h3>
<p>Use this function to replace blocklist RPZ with threat insight Allow lists.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>rpz_cnames</strong> ( A/An <a href="#legacy-link-">record:rpz:cname</a> object array. ). This parameter is mandatory.
The list of RPZ CNAME records to be replaced with threat insight
allowlists.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="set-last-uploaded-threat-insight-moduleset">
<h3>set_last_uploaded_threat_insight_moduleset</h3>
<p>Use this method to set last uploaded threat insight moduleset
and allowlist.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>moduleset_token</strong> ( String. ). This parameter is mandatory.
The token returned by <a href="#legacy-link-#fileop-uploadinit">the uploadinit function call in object fileop</a>.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="test-threat-insight-server-connectivity">
<h3>test_threat_insight_server_connectivity</h3>
<p>Use this method to test threat insight server connectivity.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>error_messages</strong> ( String array. )
The list of error messages for failed connectivty test.</p>
<p><strong>overall_status</strong> ( String. Valid values are: “FAILED”, “SUCCESS” )
The overall connectivity test status.</p>
</section>
<section id="update-threat-insight-moduleset">
<h3>update_threat_insight_moduleset</h3>
<p>Use this method to update threat insight moduleset
and allowlist.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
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
<tr class="row-even"><td><p>allowlist_update_policy</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>configure_domain_collapsing</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>current_allowlist</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>current_moduleset</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns_tunnel_block_list_rpz_zones</p></td>
<td><p>[obj]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>domain_collapsing_level</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_allowlist_auto_download</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_allowlist_scheduled_download</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_auto_download</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_scheduled_download</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>last_allowlist_update_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>last_allowlist_update_version</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>last_checked_for_allowlist_update</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>last_checked_for_package_update</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>last_checked_for_update</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>last_module_update_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>last_module_update_version</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>last_updated_package_version</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>module_update_policy</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>scheduled_allowlist_download</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>scheduled_download</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
</section>
